#!/usr/bin/env python3
"""Replay the finite checks for registered Chair44 hull equality.

Usage: python3 chair44-hull-equality-replay.py CERTIFICATE.json

Use a regular local file for the certificate. Download the raw bytes of
certificates/candidate_certificate.json from the pinned author commit using
GitHub's Raw button or this command:

    curl -fL 'https://raw.githubusercontent.com/ioannist/six-birds-tiles/d90313a717994936f254990f88d2624bbcce5bcd/certificates/candidate_certificate.json' -o candidate_certificate.json

Source: Ioannis Tsiokos, A Strongly Aperiodic Monotile in Three Dimensions,
https://arxiv.org/abs/2609.19214v1, Table 1, Figure 7 and Appendix A Table 5.
The replay uses the certificate's orientation_group, children and
legal_contacts arrays as data. The manuscript combines these checks with
the paper's registration, admissibility and intrinsic hierarchy results.
"""

import argparse
from collections import Counter
from hashlib import sha256
from itertools import combinations, permutations, product
import json
import os
from pathlib import Path
import stat

CERTIFICATE_BYTES = 141294
CERTIFICATE_SHA256 = "44e9b3f6048497de02d1be72d0c80ddc94aaaf235382138c7468ffdbc5de5ff2"
# Hashes of the independently transcribed paper poses, sorted as nested
# (permutation, signs, offset) data and serialized as compact JSON below.
TABLE_1_SHA256 = "722a07790a41c36bd497ff5ba861e645b0e2f51aa5a83158e8e5a1e3066c57c2"
FIGURE_7_SHA256 = "c2fbedc7649fb23d6feadc088a6157b07f495db7007fb1e89f8dd88f075a3d88"

DIGITS = tuple(product(range(2), repeat=3))
NATIVE_CELLS = DIGITS[:-1]  # The native chair omits (1, 1, 1).
DIGIT_INDEX = {digit: i for i, digit in enumerate(DIGITS)}
CENTER = tuple(product((-1, 0), repeat=3))
ZERO, ONE = DIGITS[0], DIGITS[-1]
IDENTITY = ((0, 1, 2), ONE)
AXES = ((1, 0, 0), (0, 1, 0), (0, 0, 1))
FACE_STEPS = AXES + ((-1, 0, 0), (0, -1, 0), (0, 0, -1))
CUBE_CENSUS = (168, 600, 1278, 1398, 1410, 1410)


class ReplayError(ValueError):
    """A finite check failed."""


def require(condition, message):
    if not condition:
        raise ReplayError(message)


def add(left, right):
    return tuple(a + b for a, b in zip(left, right))


def subtract(left, right):
    return tuple(a - b for a, b in zip(left, right))


def act(frame, vector):
    permutation, signs = frame
    return tuple(sign * vector[axis] for axis, sign in zip(permutation, signs))


def compose(outer, inner):
    p, s = outer
    q, t = inner
    return tuple(q[i] for i in p), tuple(s[j] * t[i] for j, i in enumerate(p))


def cell_lower(frame, cell):
    # A negative sign sends the upper endpoint to the lower endpoint.
    return tuple(x + min(0, sign) for x, sign in zip(act(frame, cell), frame[1]))


def split_site(site):
    parent, digit = zip(*(divmod(x, 2) for x in site))
    return parent, DIGIT_INDEX[digit]


def read_frame(row):
    permutation, signs = row
    return tuple(permutation), tuple(signs)


def read_poses(rows):
    return tuple((read_frame(frame), tuple(origin)) for frame, origin in rows)


def pose_digest(poses):
    return sha256(json.dumps(sorted(poses), separators=(",", ":")).encode("ascii")).hexdigest()


def read_certificate(path):
    # On POSIX, opening a FIFO must not wait for a writer before fstat.
    with open(path, "rb", opener=lambda name, flags: os.open(
            name, flags | getattr(os, "O_NONBLOCK", 0))) as handle:
        require(stat.S_ISREG(os.fstat(handle.fileno()).st_mode), "certificate must be a regular file")
        raw = handle.read(CERTIFICATE_BYTES + 1)
    require(len(raw) <= CERTIFICATE_BYTES, f"certificate exceeds {CERTIFICATE_BYTES} bytes")
    require(sha256(raw).hexdigest() == CERTIFICATE_SHA256, "certificate SHA-256 mismatch")
    certificate = json.loads(raw)
    frames = tuple(map(read_frame, certificate["orientation_group"]))
    children = read_poses(certificate["children"])
    contacts = read_poses(certificate["legal_contacts"])

    proper_frames = {
        (p, s)
        for p in permutations(range(3))
        for s in product((-1, 1), repeat=3)
        if s[0] * s[1] * s[2] == (-1) ** sum(p[i] > p[j] for i, j in combinations(range(3), 2))
    }
    require(len(frames) == 24 and set(frames) == proper_frames, "proper frame census")
    require(len(set(children)) == 8 and pose_digest(children) == TABLE_1_SHA256,
            "child poses differ from Table 1")
    require(len(set(contacts)) == 44 and pose_digest(contacts) == FIGURE_7_SHA256,
            "contact poses differ from Figure 7")
    require(all(frame in proper_frames for frame, _ in children + contacts),
            "pose uses a frame outside the proper cubic group")
    return frames, children, frozenset(contacts)


def pose_support(pose, cell_labels):
    frame, origin = pose
    return frozenset(add(origin, cell) for cell in cell_labels[frame])


def face_halo(support):
    return {add(cell, step) for cell in support for step in FACE_STEPS} - support


def relative_pose(first, second, inverses):
    frame, origin = first
    other_frame, other_origin = second
    inverse = inverses[frame]
    return compose(inverse, other_frame), act(inverse, subtract(other_origin, origin))


def check_atlas(atlas, cell_labels, inverses):
    native = (IDENTITY, ZERO)
    support = pose_support(native, cell_labels)
    halo = face_halo(support)
    for pose in sorted(atlas):
        other = pose_support(pose, cell_labels)
        require(support.isdisjoint(other) and not halo.isdisjoint(other),
                f"atlas pose fails carrier face contact {pose!r}")
        require(relative_pose(pose, native, inverses) in atlas,
                f"atlas pose lacks its inverse {pose!r}")


def refine_pose(pose, children):
    frame, origin = pose
    for child_frame, offset in children:
        yield compose(frame, child_frame), add(add(origin, origin), act(frame, offset))


def directed_contact_types(pairs, inverses):
    """Normalize each contact in both directions, omitting same-owner pairs."""
    contacts = set()
    for first, second in pairs:
        if first != second:
            contacts.add(relative_pose(first, second, inverses))
            contacts.add(relative_pose(second, first, inverses))
    return contacts


def refined_contact_types(children, atlas, cell_labels, inverses):
    """Find child contacts inside one parent and across each atlas parent pair."""
    reference = {pose: pose_support(pose, cell_labels)
                 for pose in refine_pose((IDENTITY, ZERO), children)}
    halos = {pose: face_halo(cells) for pose, cells in reference.items()}
    internal = directed_contact_types(
        ((a, b) for a, b in combinations(reference, 2) if not halos[a].isdisjoint(reference[b])),
        inverses,
    )
    crossing = set()
    for parent in sorted(atlas):
        other = {pose: pose_support(pose, cell_labels)
                 for pose in refine_pose(parent, children)}
        pairs = []
        for first, cells in reference.items():
            for second, other_cells in other.items():
                require(cells.isdisjoint(other_cells), f"refined children overlap across {parent!r}")
                if not halos[first].isdisjoint(other_cells):
                    pairs.append((first, second))
        require(pairs, f"no child contact across atlas parent pose {parent!r}")
        crossing.update(directed_contact_types(pairs, inverses))

    common, union = internal & crossing, internal | crossing
    census = (len(atlas), len(internal), len(crossing), len(common), len(union))
    require(census == (44, 21, 11, 2, 30) and union <= atlas,
            f"refined contact census or atlas inclusion failed: {census!r}")
    print(f"Refined {len(atlas)} parent pairs: directed contacts internal {len(internal)}, "
          f"crossing {len(crossing)}, shared {len(common)}, union {len(union)}")
    return union


def reconstruct_images(frames, children):
    labels = tuple(product(frames, NATIVE_CELLS))
    cell_labels = {frame: {} for frame in frames}
    for label, (frame, cell) in enumerate(labels):
        cell_labels[frame][cell_lower(frame, cell)] = label

    images = [None] * len(labels)
    for frame in frames:
        cover = {}
        for child_frame, offset in refine_pose((frame, ZERO), children):
            for local, label in cell_labels[child_frame].items():
                site = add(offset, local)
                require(site not in cover, f"child carriers overlap at {site!r}")
                cover[site] = label
        inflated = {
            add(add(lower, lower), digit) for lower in cell_labels[frame] for digit in DIGITS
        }
        require(cover.keys() == inflated and len(cover) == 56,
                f"children fail to partition the inflated carrier in frame {frame!r}")
        for lower, label in cell_labels[frame].items():
            images[label] = tuple(cover[add(add(lower, lower), digit)] for digit in DIGITS)
    require(len(images) == 168 and len(set(images)) == 168, "label map census")
    return labels, cell_labels, tuple(images)


def check_primitivity(images):
    alphabet = set(range(len(images)))
    supports = [{label} for label in range(len(images))]
    census = []
    for _ in range(3):
        supports = [{child for label in row for child in images[label]} for row in supports]
        sizes = [len(row) for row in supports]
        census.append((min(sizes), max(sizes)))
    missing = [label for label, row in enumerate(supports) if row != alphabet]
    require(not missing and census == [(7, 8), (49, 50), (168, 168)],
            f"substitution support census {census!r}, incomplete depth-three rows {missing!r}")
    print(f"Substitution support min/max by depth {tuple(census)}")


def window_lookup(shape, origin):
    """For each site of a child window, find its parent index and digit."""
    parent_index = {site: i for i, site in enumerate(shape)}
    entries = []
    for site in shape:
        parent, digit = split_site(add(origin, site))
        entries.append((parent_index[parent], digit))
    return tuple(entries)


def read_window(word, images, lookup):
    return tuple(images[word[parent]][digit] for parent, digit in lookup)


def language(shape, images, expected):
    """Close the language of a rectangular word in single-label iterates."""
    width = tuple(max(site[i] for site in shape) + 1 for i in range(3))
    # A child window of this shape has a parent footprint contained in
    # a translated window of the same shape. The parent block can be
    # extended to that shape inside the parent iterate.
    windows = tuple(window_lookup(shape, origin)
                    for origin in product(*(range(w + 1) for w in width)))
    first_windows = [
        tuple(DIGIT_INDEX[add(site, origin)] for site in shape)
        for origin in product(*(range(3 - w) for w in width))
    ]
    seen = {tuple(image[d] for d in window) for image in images for window in first_windows}
    frontier = seen.copy()
    census = [len(seen)]
    require(census[0] == expected[0], f"initial language census for {shape!r}")
    for size in expected[1:]:
        frontier = {
            read_window(word, images, lookup) for word in frontier for lookup in windows
        } - seen
        seen.update(frontier)
        census.append(len(seen))
        require(len(seen) == size, f"language census for {shape!r}, got {census!r}")
    require(not frontier, f"language for {shape!r} failed to reach closure")
    return seen, tuple(census)


def native_cube_language(children, cell_labels):
    """Locate the 1,410 words in literal whole-chair iterates."""
    poses = ((IDENTITY, ZERO),)
    census = []
    for depth in range(1, 5):
        poses = tuple(child for pose in poses for child in refine_pose(pose, children))
        side = 2 ** (depth + 1)
        half = side // 2
        empty = 255
        grid = bytearray([empty]) * (side ** 3)
        for frame, origin in poses:
            for lower, label in cell_labels[frame].items():
                x, y, z = add(origin, lower)
                require(0 <= min(x, y, z) < half and max(x, y, z) < side,
                        "native refinement leaves the inflated carrier")
                i = (x * side + y) * side + z
                require(grid[i] == empty, "native refinement overlaps")
                grid[i] = label
        require(len(poses) == 8 ** depth, "native child pose census")
        offsets = tuple((x * side + y) * side + z for x, y, z in DIGITS)
        words = set()
        for x, y, z in product(range(side - 1), repeat=3):
            if min(x, y, z) + 1 < half:
                i = (x * side + y) * side + z
                word = tuple(grid[i + offset] for offset in offsets)
                require(empty not in word, "native carrier has an uncovered window")
                words.add(word)
        census.append(len(words))
    require(census == [19, 253, 1002, 1410], f"native refinement census {census!r}")
    return words, tuple(census)


def owner_poses(site, labels):
    """The owner pose implied by each possible label at a site."""
    return tuple((frame, subtract(site, cell_lower(frame, cell))) for frame, cell in labels)


def compatible(first, second, support, halo, inverses, atlas):
    if first == second:
        return True
    return support[first].isdisjoint(support[second]) and (
        halo[first].isdisjoint(support[second])
        or relative_pose(first, second, inverses) in atlas
    )


def local_pair_rows(step, labels, cell_labels, inverses, atlas):
    """Rows of X via all whole-owner pairs at (0, step)."""
    left, right = owner_poses(ZERO, labels), owner_poses(step, labels)
    support = {pose: pose_support(pose, cell_labels) for pose in set(left + right)}
    halo = {pose: face_halo(support[pose]) for pose in set(left)}
    return tuple({
        b for b, second in enumerate(right)
        if compatible(first, second, support, halo, inverses, atlas)
    } for first in left)


def atlas_face_rows(step, labels, cell_labels, atlas):
    """Generate the same face rows by placing atlas neighbors directly."""
    rows = []
    neighbours = sorted(atlas | {(IDENTITY, ZERO)})
    for frame, origin in owner_poses(ZERO, labels):
        row = set()
        for other_frame, offset in neighbours:
            placed_frame = compose(frame, other_frame)
            placed_origin = add(origin, act(frame, offset))
            label = cell_labels[placed_frame].get(subtract(step, placed_origin))
            if label is not None:
                row.add(label)
        rows.append(row)
    return tuple(rows)


def square_words(shape, tables):
    """Join the four edges, then check all whole-owner diagonal constraints."""
    joins = 0
    words = set()
    across, down, diagonal, other_diagonal = (
        tables[subtract(shape[j], shape[i])] for i, j in ((0, 1), (0, 2), (0, 3), (1, 2))
    )
    # The lexicographic site order is 0, across, down, across + down.
    for a, row in enumerate(across):
        for b in row:
            for c in down[a]:
                opposite = down[b] & across[c]
                joins += len(opposite)
                if c in other_diagonal[b]:
                    words.update((a, b, c, d) for d in opposite & diagonal[a])
    return joins, words


def project(shape, cube_language):
    """Collect every translated copy of the shape contained in a label cube."""
    width = tuple(max(site[i] for site in shape) + 1 for i in range(3))
    selectors = [
        tuple(DIGIT_INDEX[add(site, origin)] for site in shape)
        for origin in product(*(range(3 - w) for w in width))
    ]
    return {tuple(word[i] for i in selector) for word in cube_language for selector in selectors}


def crossing_images(shape, images, possible, legal):
    """Check every X word and every crossing origin, retaining image sizes."""
    # Origin 1 straddles an integer boundary on each width-two axis.
    # The width-one axes have arbitrary within-cell digits 0 and 1.
    sizes = []
    choices = tuple((1,) if any(site[i] for site in shape) else (0, 1) for i in range(3))
    for origin in product(*choices):
        lookup = window_lookup(shape, origin)
        image = {read_window(word, images, lookup) for word in possible}
        outside = image - legal
        if outside:
            raise ReplayError(
                f"forward-image inclusion failed for {shape!r}, origin {origin!r}, "
                f"first illegal word {min(outside)!r}"
            )
        sizes.append(len(image))
    return tuple(sizes)


def center_seeds(frames, children, atlas, inverses, labels, cell_labels, images, cubes):
    residue_maps = tuple(tuple(image[digit] for image in images) for digit in range(8))
    for digit, mapping in zip(DIGITS, residue_maps):
        require(all(mapping[mapping[a]] == mapping[mapping[mapping[a]]]
                    for a in range(len(labels))), f"f^2 != f^3 at residue {digit!r}")

    # In the zero-phase hierarchy each x in CENTER is its own parent.
    # By f^2 = f^3, two ancestors force its label to be fixed by f.
    digits = tuple(split_site(site)[1] for site in CENTER)
    fixed = [{a for a, b in enumerate(residue_maps[d]) if a == b} for d in digits]
    require(all(len(domain) == 24 for domain in fixed), "center-site fixed label census")

    # The same-frame child at offset u repeats the whole pose exactly
    # if its parent origin t satisfies 2t + G u = t.
    offsets = {offset for frame, offset in children if frame == IDENTITY}
    require(offsets == {ZERO, ONE}, "same-frame child offsets")
    poses = {(frame, subtract(ZERO, act(frame, offset)))
             for frame, offset in product(frames, offsets)}
    support = {pose: pose_support(pose, cell_labels) for pose in poses}
    halo = {pose: face_halo(support[pose]) for pose in poses}
    center = set(CENTER)
    require(Counter(len(cells & center) for cells in support.values()) == {1: 24, 7: 24},
            "whole self-child pose census")

    domains = []
    for site, fixed_labels in zip(CENTER, fixed):
        owners = owner_poses(site, labels)
        domain = {owners[a]: a for a in sorted(fixed_labels)}
        require(len(domain) == len(fixed_labels), f"duplicate owner for center site {site!r}")
        require(domain.keys() == {pose for pose in poses if site in support[pose]},
                f"site fixed labels differ from whole self-child poses at {site!r}")
        domains.append(domain)

    local = {}

    def cover_center(owners, uncovered):
        if not uncovered:
            word = tuple(next(domain[pose] for pose in owners if pose in domain)
                         for domain in domains)
            require(word not in local, "duplicate center seed")
            local[word] = frozenset(owners)
            return
        site = min(uncovered)
        for pose in domains[CENTER.index(site)]:
            if all(compatible(other, pose, support, halo, inverses, atlas) for other in owners):
                cover_center(owners + (pose,), uncovered - support[pose])

    cover_center((), center)
    true_seeds = {word for word in cubes if all(a in domain for a, domain in zip(word, fixed))}
    require(len(true_seeds) == 27 and local.keys() == true_seeds,
            "local and language center seed sets differ")
    owner_counts = Counter(map(len, local.values()))
    require(owner_counts == {2: 24, 8: 3}, f"center owner census {owner_counts!r}")

    orbit_sizes = {}
    for count, size in sorted(owner_counts.items()):
        seed_class = {poses for poses in local.values() if len(poses) == count}
        seed = min(seed_class, key=lambda poses: tuple(sorted(poses)))
        # The origin is fixed. Rotating a seed rotates both frames and anchors.
        orbit = {frozenset((compose(g, frame), act(g, origin)) for frame, origin in seed)
                 for g in frames}
        require(len(orbit) == size and orbit == seed_class,
                f"center rotation orbit for {count} owners differs from its seed class")
        orbit_sizes[count] = len(orbit)
    return len(true_seeds), dict(sorted(owner_counts.items())), orbit_sizes


def replay(frames, children, atlas):
    inverses = {frame: next(g for g in frames if compose(frame, g) == IDENTITY) for frame in frames}
    labels, cell_labels, images = reconstruct_images(frames, children)
    check_atlas(atlas, cell_labels, inverses)
    refined = refined_contact_types(children, atlas, cell_labels, inverses)
    cubes, closure_census = language(DIGITS, images, CUBE_CENSUS)
    native, native_census = native_cube_language(children, cell_labels)
    require(cubes == native, "label closure and native cube sets differ")
    print(f"Label maps {len(images)} x {len(DIGITS)}")
    check_primitivity(images)
    print(f"Cube language closure {closure_census}")
    print(f"Native cube language by depth {native_census}")

    tables = {}
    for axis, step in enumerate(AXES):
        rows = local_pair_rows(step, labels, cell_labels, inverses, atlas)
        require(rows == atlas_face_rows(step, labels, cell_labels, atlas),
                f"axis {axis} face pair enumerators disagree")
        tables[step] = rows
        possible = {(a, b) for a, row in enumerate(rows) for b in row}
        shape = (ZERO, step)
        legal, _ = language(shape, images, (240, 396, 444, 444))
        require(len(possible) == 612, f"axis {axis} X pair census {len(possible)} instead of 612")
        require(legal == project(shape, cubes) and legal <= possible,
                f"axis {axis} face pair projection or L subset X failed")
        left, right = owner_poses(ZERO, labels), owner_poses(step, labels)
        local_contacts = directed_contact_types(((left[a], right[b]) for a, b in possible), inverses)
        language_contacts = directed_contact_types(((left[a], right[b]) for a, b in legal), inverses)
        require(local_contacts == atlas, f"axis {axis} local contact projection differs from Figure 7")
        require(language_contacts == refined,
                f"axis {axis} native contact projection differs from refined contact union")
        single_owner = sum(left[a] == right[b] for a, b in possible)
        require(single_owner == 72, f"axis {axis} common owner pair census {single_owner}")
        sizes = crossing_images(shape, images, possible, legal)
        require(sizes == (75,) * 4, f"axis {axis} pair crossing image census {sizes!r}")
        print(f"Pair axis {axis} X {len(possible)} L {len(legal)} crossing image sizes {sizes}")

    print(f"Directed face projections on every axis: local {len(atlas)}, native {len(refined)}")

    for axis in range(3):
        shape = tuple(site for site in DIGITS if site[axis] == 0)
        for i, j in ((0, 3), (1, 2)):
            step = subtract(shape[j], shape[i])
            tables[step] = local_pair_rows(step, labels, cell_labels, inverses, atlas)
        joins, possible = square_words(shape, tables)
        legal, _ = language(shape, images, (192, 536, 812, 860, 860))
        require((joins, len(possible)) == (4102, 4098)
                and legal == project(shape, cubes) and legal <= possible,
                f"normal {axis} square census or projection failed")
        sizes = crossing_images(shape, images, possible, legal)
        require(sizes == (186, 186), f"normal {axis} square crossing image census {sizes!r}")
        print(f"Square normal {axis} edge join {joins} X {len(possible)} L {len(legal)} "
              f"crossing image sizes {sizes}")

    seeds, owner_counts, orbit_sizes = center_seeds(
        frames, children, atlas, inverses, labels, cell_labels, images, cubes
    )
    print(f"Zero phase seeds {seeds}, by whole owner count {owner_counts}")
    print(f"Zero phase proper rotation orbit sizes by owner count {orbit_sizes}")
    print("PASS finite checks for registered Chair44 hull equality")


def main():
    parser = argparse.ArgumentParser(description="Replay the finite checks for Chair44 hull equality.")
    parser.add_argument("certificate", type=Path,
                        help="pinned author certificate JSON in a regular local file")
    args = parser.parse_args()
    try:
        replay(*read_certificate(args.certificate))
    except (OSError, ReplayError, json.JSONDecodeError) as error:
        parser.exit(1, f"FAIL {error}\n")


if __name__ == "__main__":
    main()
