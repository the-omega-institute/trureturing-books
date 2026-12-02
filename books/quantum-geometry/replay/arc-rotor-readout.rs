use vstd::prelude::*;

verus! {

type Point = (int, int, int);

spec fn dot(p: Point) -> int {
    3*p.0 + 4*p.1 + 12*p.2
}

// GEN5 acts on numerators over the next denominator, five times the
// previous denominator. Letter 6 pads a shorter word with the identity.
spec fn turn5(p: Point, g: nat) -> Point {
    let (x,y,z) = p;
    if g == 0 { (5*x, -3*y-4*z, 4*y-3*z) }
    else if g == 1 { (5*x, -3*y+4*z, -4*y-3*z) }
    else if g == 2 { (-3*x+4*z, 5*y, -4*x-3*z) }
    else if g == 3 { (-3*x-4*z, 5*y, 4*x-3*z) }
    else if g == 4 { (-3*x-4*y, 4*x-3*y, 5*z) }
    else if g == 5 { (-3*x+4*y, -4*x-3*y, 5*z) }
    else { (5*x,5*y,5*z) }
}

// Algebraic binding to the actual integer quaternion rotations.
type Quaternion = (int,int,int,int);

spec fn mul(a: Quaternion, b: Quaternion) -> Quaternion {
    (a.0*b.0-a.1*b.1-a.2*b.2-a.3*b.3,
     a.0*b.1+a.1*b.0+a.2*b.3-a.3*b.2,
     a.0*b.2-a.1*b.3+a.2*b.0+a.3*b.1,
     a.0*b.3+a.1*b.2-a.2*b.1+a.3*b.0)
}

spec fn generator(g: nat, t: int) -> Quaternion {
    if g == 0 { (1,t,0,0) }
    else if g == 1 { (1,-t,0,0) }
    else if g == 2 { (1,0,t,0) }
    else if g == 3 { (1,0,-t,0) }
    else if g == 4 { (1,0,0,t) }
    else { (1,0,0,-t) }
}

spec fn conjugate(q: Quaternion) -> Quaternion { (q.0,-q.1,-q.2,-q.3) }

spec fn conjugated_point(q: Quaternion, p: Point) -> Quaternion {
    mul(mul(q,(0,p.0,p.1,p.2)),conjugate(q))
}

proof fn quaternion_binding(p: Point, g: nat)
    requires g < 6
    ensures
        mul(generator(g,2),conjugate(generator(g,2))) == (5,0,0,0),
        mul(generator(g,1),conjugate(generator(g,1))) == (2,0,0,0),
        conjugated_point(generator(g,2),p) == (0,turn5(p,g).0,turn5(p,g).1,turn5(p,g).2),
        conjugated_point(generator(g,1),p) == (0,2*turn2(p,g).0,2*turn2(p,g).1,2*turn2(p,g).2),
{
    if g == 0 {
        assert(mul(generator(0,1),conjugate(generator(0,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(0,2),conjugate(generator(0,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(0,1),p) == (0,2*turn2(p,0).0,2*turn2(p,0).1,2*turn2(p,0).2)) by(compute);
        assert(conjugated_point(generator(0,2),p) == (0,turn5(p,0).0,turn5(p,0).1,turn5(p,0).2)) by(compute);
    }
    else if g == 1 {
        assert(mul(generator(1,1),conjugate(generator(1,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(1,2),conjugate(generator(1,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(1,1),p) == (0,2*turn2(p,1).0,2*turn2(p,1).1,2*turn2(p,1).2)) by(compute);
        assert(conjugated_point(generator(1,2),p) == (0,turn5(p,1).0,turn5(p,1).1,turn5(p,1).2)) by(compute);
    }
    else if g == 2 {
        assert(mul(generator(2,1),conjugate(generator(2,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(2,2),conjugate(generator(2,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(2,1),p) == (0,2*turn2(p,2).0,2*turn2(p,2).1,2*turn2(p,2).2)) by(compute);
        assert(conjugated_point(generator(2,2),p) == (0,turn5(p,2).0,turn5(p,2).1,turn5(p,2).2)) by(compute);
    }
    else if g == 3 {
        assert(mul(generator(3,1),conjugate(generator(3,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(3,2),conjugate(generator(3,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(3,1),p) == (0,2*turn2(p,3).0,2*turn2(p,3).1,2*turn2(p,3).2)) by(compute);
        assert(conjugated_point(generator(3,2),p) == (0,turn5(p,3).0,turn5(p,3).1,turn5(p,3).2)) by(compute);
    }
    else if g == 4 {
        assert(mul(generator(4,1),conjugate(generator(4,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(4,2),conjugate(generator(4,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(4,1),p) == (0,2*turn2(p,4).0,2*turn2(p,4).1,2*turn2(p,4).2)) by(compute);
        assert(conjugated_point(generator(4,2),p) == (0,turn5(p,4).0,turn5(p,4).1,turn5(p,4).2)) by(compute);
    }
    else if g == 5 {
        assert(mul(generator(5,1),conjugate(generator(5,1))) == (2,0,0,0)) by(compute);
        assert(mul(generator(5,2),conjugate(generator(5,2))) == (5,0,0,0)) by(compute);
        assert(conjugated_point(generator(5,1),p) == (0,2*turn2(p,5).0,2*turn2(p,5).1,2*turn2(p,5).2)) by(compute);
        assert(conjugated_point(generator(5,2),p) == (0,turn5(p,5).0,turn5(p,5).1,turn5(p,5).2)) by(compute);
    }
}

spec fn max2(a: int, b: int) -> int { if a >= b { a } else { b } }

// The common-denominator maximum over all padded words of exactly n
// letters is also the maximum over words of length at most n.
spec fn max5(p: Point, n: nat) -> int
    decreases n
{
    if n == 0 { dot(p) } else {
        let m = (n-1) as nat;
        max2(max2(max2(max5(turn5(p,0),m),max5(turn5(p,1),m)),
                  max2(max5(turn5(p,2),m),max5(turn5(p,3),m))),
             max2(max2(max5(turn5(p,4),m),max5(turn5(p,5),m)),
                  max5(turn5(p,6),m)))
    }
}

spec fn walk5(p: Point, w: Seq<nat>) -> Point
    decreases w.len()
{
    if w.len() == 0 { p } else { walk5(turn5(p,w[0]),w.drop_first()) }
}

proof fn pad5(p: Point, w: Seq<nat>)
    ensures walk5(p,w.push(6nat)) == (5*walk5(p,w).0,5*walk5(p,w).1,5*walk5(p,w).2)
    decreases w.len()
{
    reveal_with_fuel(walk5, 2);
    if w.len() > 0 {
        assert(w.push(6nat)[0] == w[0]);
        assert(w.push(6nat).drop_first() =~= w.drop_first().push(6nat));
        pad5(turn5(p,w[0]),w.drop_first());
    } else {
        assert(w.push(6nat) =~= seq![6nat]);
        assert(w.push(6nat).drop_first() =~= Seq::<nat>::empty());
        assert(walk5(p,w.push(6nat)) == turn5(p,6));
    }
}

proof fn bound5(p: Point, w: Seq<nat>)
    requires forall|i: int| 0 <= i < w.len() ==> w[i] <= 6
    ensures dot(walk5(p,w)) <= max5(p,w.len())
    decreases w.len()
{
    if w.len() > 0 {
        assert forall|i: int| 0 <= i < w.drop_first().len() implies w.drop_first()[i] <= 6 by {
            assert(w.drop_first()[i] == w[i+1]);
        }
        bound5(turn5(p,w[0]),w.drop_first());
        let n = (w.len()-1) as nat;
        assert(max5(turn5(p,w[0]),n) <= max5(p,w.len())) by {
            reveal(max5);
            reveal(max2);
            if w[0] == 0 {} else if w[0] == 1 {} else if w[0] == 2 {}
            else if w[0] == 3 {} else if w[0] == 4 {} else if w[0] == 5 {}
            else { assert(w[0] == 6); }
        }
    }
}

proof fn fill_maxima()
    ensures
        max5((1,0,0),0) == 3,
        max5((1,0,0),1) == 39,
        max5((1,0,0),2) == 315,
        max5((1,0,0),3) == 1615,
        dot(walk5((1,0,0),seq![3nat])) == 39,
        dot(walk5((1,0,0),seq![3nat,5nat])) == 315,
        dot(walk5((1,0,0),seq![2nat,2nat,5nat])) == 1615,
{
    assert(max5((1,0,0),0) == 3) by(compute);
    assert(max5((1,0,0),1) == 39) by(compute);
    assert(max5((1,0,0),2) == 315) by(compute);
    assert(max5((1,0,0),3) == 1615) by(compute);
    assert(dot(walk5((1,0,0),seq![3nat])) == 39) by(compute);
    assert(dot(walk5((1,0,0),seq![3nat,5nat])) == 315) by(compute);
    assert(dot(walk5((1,0,0),seq![2nat,2nat,5nat])) == 1615) by(compute);
}

// GEN2 acts on the fixed numerator by signed coordinate permutations.
spec fn turn2(p: Point, g: nat) -> Point {
    let (x,y,z) = p;
    if g == 0 { (x,-z,y) }
    else if g == 1 { (x,z,-y) }
    else if g == 2 { (z,y,-x) }
    else if g == 3 { (-z,y,x) }
    else if g == 4 { (-y,x,z) }
    else if g == 5 { (y,-x,z) }
    else { p }
}

spec fn abs(x: int) -> int { if x < 0 { -x } else { x } }

spec fn orbit(p: Point, a: int, b: int, c: int) -> bool {
    let (x,y,z) = (abs(p.0),abs(p.1),abs(p.2));
    (x==a && y==b && z==c) || (x==a && y==c && z==b)
    || (x==b && y==a && z==c) || (x==b && y==c && z==a)
    || (x==c && y==a && z==b) || (x==c && y==b && z==a)
}

spec fn walk2(p: Point, w: Seq<nat>) -> Point
    decreases w.len()
{
    if w.len() == 0 { p } else { walk2(turn2(p,w[0]),w.drop_first()) }
}

proof fn cage_closure(p: Point, w: Seq<nat>, a: int, b: int, c: int)
    requires orbit(p,a,b,c)
    ensures orbit(walk2(p,w),a,b,c)
    decreases w.len()
{
    if w.len() > 0 {
        assert(orbit(turn2(p,w[0]),a,b,c)) by {
            reveal(orbit);
            reveal(turn2);
            reveal(abs);
            if w[0] == 0 {} else if w[0] == 1 {} else if w[0] == 2 {}
            else if w[0] == 3 {} else if w[0] == 4 {} else if w[0] == 5 {}
            else {}
        }
        cage_closure(turn2(p,w[0]),w.drop_first(),a,b,c);
    }
}

proof fn cage_bound(p: Point, w: Seq<nat>)
    requires p == (1,0,0) || p == (2,3,6)
    ensures
        p == (1,0,0) ==> dot(walk2(p,w)) <= 12,
        p == (2,3,6) ==> dot(walk2(p,w)) <= 90,
{
    let q = walk2(p,w);
    if p == (1,0,0) {
        assert(orbit(p,0,0,1));
        cage_closure(p,w,0,0,1);
        assert(dot(q) <= 12);
    } else {
        assert(orbit(p,2,3,6));
        cage_closure(p,w,2,3,6);
        assert(dot(q) <= 90);
    }
}

// The two bounds are attained by a single quarter turn and by the
// identity respectively, so every later completed layer has that maximum.
proof fn cage_attainment()
    ensures dot(walk2((1,0,0),seq![3nat])) == 12,
            dot(walk2((2,3,6),Seq::<nat>::empty())) == 90,
            dot(walk2((1,0,0),Seq::<nat>::empty())) == 3,
{
    assert(dot(walk2((1,0,0),seq![3nat])) == 12) by(compute);
    assert(dot(walk2((2,3,6),Seq::<nat>::empty())) == 90) by(compute);
    assert(dot(walk2((1,0,0),Seq::<nat>::empty())) == 3) by(compute);
}

fn fill_row(depth: u8) -> (r: (i32,i32))
    requires depth <= 3
    ensures
        r.0 as int == max5((1,0,0),depth as nat),
        forall|w: Seq<nat>| w.len() == depth && (forall|i: int| 0 <= i < w.len() ==> w[i] <= 6)
            ==> dot(#[trigger] walk5((1,0,0),w)) <= r.0,
        r.1 as int == if depth == 0 {13int} else if depth == 1 {65int}
               else if depth == 2 {325int} else {1625int},
{
    proof {
        fill_maxima();
        assert forall|w: Seq<nat>| w.len() == depth && (forall|i: int| 0 <= i < w.len() ==> w[i] <= 6)
            implies dot(#[trigger] walk5((1,0,0),w)) <= max5((1,0,0),depth as nat) by {
            bound5((1,0,0),w);
        }
    }
    match depth {
        0 => (3,13),
        1 => (39,65),
        2 => (315,325),
        _ => (1615,1625),
    }
}

fn cage_row(generic_seed: bool, depth: u8) -> (r: (i32,i32))
    requires depth <= 5
    ensures
        r.0 as int == if generic_seed {90int} else if depth == 0 {3int} else {12int},
        r.1 as int == if generic_seed {91int} else {13int},
        0 < r.0 < r.1,
        forall|w: Seq<nat>| generic_seed && w.len() <= depth
            ==> dot(#[trigger] walk2((2,3,6),w)) <= r.0,
        forall|w: Seq<nat>| !generic_seed && w.len() <= depth
            ==> dot(#[trigger] walk2((1,0,0),w)) <= r.0,
        !generic_seed && depth > 0 ==> r.0 as int == dot(walk2((1,0,0),seq![3nat])),
        generic_seed ==> r.0 as int == dot(walk2((2,3,6),Seq::<nat>::empty())),
        !generic_seed && depth == 0 ==> r.0 as int == dot(walk2((1,0,0),Seq::<nat>::empty())),
{
    proof {
        cage_attainment();
        assert forall|w: Seq<nat>| generic_seed && w.len() <= depth implies
            dot(#[trigger] walk2((2,3,6),w)) <= 90 by {
            cage_bound((2,3,6),w);
        }
        assert forall|w: Seq<nat>| !generic_seed && w.len() <= depth implies
            dot(#[trigger] walk2((1,0,0),w)) <= if depth == 0 {3int} else {12int} by {
            if depth == 0 { assert(w.len() == 0); }
            else { cage_bound((1,0,0),w); }
        }
    }
    if generic_seed { (90,91) } else if depth == 0 { (3,13) } else { (12,13) }
}
}

// The renderer consumes exact numerator/denominator pairs. This small
// embedding formats the proved executable results and checks live inputs.
const MAIN: &str = "books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js";
const BEGIN: &str = "  // BEGIN ROTOR READOUT (generated by replay/arc-rotor-readout.rs)\n";
const END: &str = "  // END ROTOR READOUT";

#[verifier::external]
fn rows(depth: u8, row: impl Fn(u8) -> (i32,i32)) -> String {
    let values = (0..=depth).map(|k| {
        let (n,d) = row(k);
        format!("[{n},{d}]")
    }).collect::<Vec<_>>();
    format!("[{}]", values.join(","))
}

#[verifier::external]
fn projection() -> String {
    format!("  const FILL_COSINES = {};\n  const CAGE_COSINES = {{ e1: {}, g236: {} }};\n",
        rows(3,fill_row),
        rows(5,|k| cage_row(false,k)),
        rows(5,|k| cage_row(true,k)))
}

#[verifier::external]
fn main() {
    let sources: [(&str,&[u8]);4] = [
        (MAIN, include_bytes!("../viz/arc-completeness-missing-gap-sandbox/main.js")),
        ("books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/index.html",
            include_bytes!("../viz/arc-completeness-missing-gap-sandbox/index.html")),
        ("books/quantum-geometry/viz/visualizations.json",
            include_bytes!("../viz/visualizations.json")),
        ("books/quantum-geometry/viz/tests/arc-completeness-missing-gap-sandbox.test.mjs",
            include_bytes!("../viz/tests/arc-completeness-missing-gap-sandbox.test.mjs")),
    ];
    for (path, bytes) in sources {
        assert_eq!(std::fs::read(path).expect(path).as_slice(), bytes, "{path} differs from the compiled input");
    }
    let source = std::str::from_utf8(sources[0].1).unwrap();
    let (_, rest) = source.split_once(BEGIN).expect("rotor readout start");
    let (actual, _) = rest.split_once(END).expect("rotor readout end");
    assert_eq!(actual, projection(), "rotor readout differs from proved projection");
    println!("Rotor cosine projection matches all 16 completed-layer rows.");
}
