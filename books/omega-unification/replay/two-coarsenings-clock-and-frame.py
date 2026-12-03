"""Check the transported frame angles of both one-corner coarsenings."""

from fractions import Fraction

from flint import acb, arb, arb_mat, ctx


def dot(left, right):
    return (left.transpose()*right)[0,0]


def rotate_along_leg(first, second, identity):
    skew = second*first.transpose()-first*second.transpose()
    return identity+skew+(skew*skew)/(1+dot(first,second))


def verify_angles(angles, tilt=0, *, squared_overlap=False):
    identity = arb_mat([[int(i==j) for j in range(4)] for i in range(4)])
    basis = [arb_mat([[int(i==j)] for i in range(4)]) for j in range(4)]
    a,b,c = angles
    tilt = arb(tilt)
    p0 = basis[0]
    p1 = p0*a.cos()+basis[1]*a.sin()
    p2 = p1*b.cos()+basis[2]*b.sin()
    normal = -basis[0]*a.sin()+basis[1]*a.cos()
    last_tangent = normal*tilt.sin()+basis[3]*tilt.cos()
    p3 = p2*c.cos()+last_tangent*c.sin()

    def along(first, second):
        return rotate_along_leg(first,second,identity)

    last = along(p2,p3)
    fine = last*along(p1,p2)*along(p0,p1)
    coarse_through_first = along(p1,p3)*along(p0,p1)
    coarse_through_second = last*along(p0,p2)
    tail_rotation = fine*coarse_through_first.transpose()
    head_rotation = fine*coarse_through_second.transpose()

    tail_axis = normal*tilt.cos()-basis[3]*tilt.sin()
    head_axis = last*basis[3]
    residual = dot(p0,p3)-a.cos()*b.cos()*c.cos()
    axis_overlap = residual/(a.sin()*c.sin())
    assert axis_overlap.overlaps(-tilt.sin())
    assert dot(tail_axis,head_axis).overlaps(axis_overlap)
    for rotation,axis in ((tail_rotation,tail_axis),(head_rotation,head_axis)):
        assert all(entry.contains(0) for entry in (rotation*axis-axis).entries())

    def overlap_squared(rotation):
        return sum(rotation[i,i] for i in range(4))/4

    h_head = (a/2).tan()*(b/2).tan()
    h_tail = (b/2).tan()*(c/2).tan()
    assert overlap_squared(head_rotation).overlaps(1/(1+h_head**2))
    assert overlap_squared(tail_rotation).overlaps(1/(1+h_tail**2))
    coarse_relative = coarse_through_second*coarse_through_first.transpose()
    expected = (1+axis_overlap*h_head*h_tail)**2/((1+h_head**2)*(1+h_tail**2))
    assert overlap_squared(coarse_relative).overlaps(expected)
    if squared_overlap:
        return overlap_squared(coarse_relative)
    return expected.sqrt().acos()


def verify_fixed_outer_domain():
    outer = arb.pi()/3
    t = arb(3)/5
    middle = t.acos()
    side = (t/2).acos()
    speed1,speed2 = arb(3)/5,arb(5)/13
    wait = arb(1)/7

    def clocks(lengths, speeds):
        arrival = wait+sum(length/speed for length,speed in zip(lengths,speeds,strict=True))
        proper = wait+sum(length*(1-speed**2).sqrt()/speed
                          for length,speed in zip(lengths,speeds,strict=True))
        return arrival,proper

    for direct,reverse in zip(clocks((outer,side),(speed1,speed2)),
                              clocks((side,outer),(speed2,speed1)),strict=True):
        assert direct.overlaps(reverse)

    for mu in (t,arb(1),(2+5*t)/(3*(1+2*t))):
        coarse_squared = verify_angles((outer,middle,outer),-mu.asin(),squared_overlap=True)
        expected_cosine = 1-(1-mu)*(1-t)/(4+2*t)
        assert coarse_squared.overlaps(expected_cosine**2)
    print("Verified reversed physical clocks and all three fixed-outer frame branches.")


def verify_height(height, *, transport=False):
    z = 1 / (2 * height)
    t = (1 - z * z) / (1 + z * z)
    s = z / (3 + z * z).sqrt()
    weak_axis = (2 + 5 * t) / (3 * (1 + 2 * t))
    axes = (arb(-1), -t, -weak_axis, weak_axis, t, arb(1))
    angles = [4 * (s * ((1 - axis) / 2).sqrt()).asin() for axis in axes]
    gaps = [left - right for left, right in zip(angles[:-1], angles[1:], strict=True)]
    assert arb(19) / 20 < t
    assert all(gap > 0 for gap in gaps)
    assert all(gaps[0] < gap for gap in gaps[1:])
    assert gaps[4] < gaps[3]
    if transport:
        for axis, angle in zip(axes, angles, strict=True):
            overlap_squared = verify_angles(
                (arb.pi() / 3, t.acos(), arb.pi() / 3),
                -axis.asin(),
                squared_overlap=True,
            )
            assert overlap_squared.overlaps((angle / 2).cos()**2)

    acute_radius = gaps[4] / 2
    signed_radius = gaps[0] / 2
    assert acute_radius.overlaps(2 * (s * z / (1 + z * z).sqrt()).asin())
    assert signed_radius.overlaps(
        2 * (s.asin() - (s / (1 + z * z).sqrt()).asin())
    )
    return acute_radius, signed_radius


def verify_branch_resolution():
    assert arb(14).zeta_nzeros() == 0
    for index in (1, 16, 128):
        height = acb.zeta_zero(index).imag
        acute_radius, signed_radius = verify_height(height, transport=True)
        print(f"zero {index}: acute {acute_radius.str(14)}, signed {signed_radius.str(14)}")

    for height in (arb(100), arb(1000), arb(10000)):
        acute_radius, signed_radius = verify_height(height)
        acute_scaled = (2 * arb(3).sqrt() * height**2 * acute_radius - 1) * height**2
        signed_scaled = (8 * arb(3).sqrt() * height**3 * signed_radius - 1) * height**2
        assert abs(acute_scaled + arb(1) / 6) < 1 / height**2
        assert abs(signed_scaled + arb(3) / 16) < 1 / height**2
    print("Arb checked the six transport outputs and both asymptotic corrections.")



def transport_arguments(u):
    same_denominator = ((3 + u * u) * (1 + u * u)).sqrt()
    mixed_denominator = (3 * (9 - u**4)).sqrt()
    return (
        u / (3 + u * u).sqrt(),
        u / same_denominator,
        u * (8 - 3 * u * u).sqrt() / mixed_denominator,
        u / mixed_denominator,
        u * u / same_denominator,
        arb(0),
    )


def calibration_angle_gaps(z, tolerance):
    low = transport_arguments(z / (1 + tolerance))
    high = transport_arguments(z / (1 - tolerance))
    return [4 * (left.asin() - right.asin()) for left, right in zip(low[:-1], high[1:], strict=True)]


def enclose_transport_touch(high, gap_at):
    low = arb(0)
    assert gap_at(low) > 0
    assert gap_at(high) < 0
    for _ in range(150):
        midpoint = ((low + high) / 2).mid()
        sign = gap_at(midpoint)
        if sign > 0:
            low = midpoint
        else:
            assert sign < 0
            high = midpoint
    return low.union(high)


def verify_transport_thresholds(gamma):
    z = 1 / (2 * gamma)
    signed = enclose_transport_touch((z * z / 2).mid(), lambda tau: calibration_angle_gaps(z, tau)[0])
    acute = enclose_transport_touch((1 - 7 * z).mid(), lambda tau: calibration_angle_gaps(z, tau)[3])
    assert (12 * signed - 3 * z * z - z**4 / (1 - signed)**2).contains(0)
    assert z / (1 - acute) < arb(1) / 7
    assert all(gap > 2 * z * z for gap in calibration_angle_gaps(z, signed)[1:])
    assert calibration_angle_gaps(z, acute)[4] > 0
    return signed, acute


def verify_transport_transition(gamma, signed, acute):
    z = 1 / (2 * gamma)

    def changeover_gap(tolerance):
        gaps = calibration_angle_gaps(z, tolerance)
        return gaps[3] - gaps[4]

    crossing = enclose_transport_touch(acute.mid(), changeover_gap)
    width = acute - crossing
    assert width > 0
    assert changeover_gap(crossing).contains(0)

    for numerator in (1, 2, 3):
        fraction = arb(numerator) / 4
        tolerance = acute - width * fraction
        gaps = calibration_angle_gaps(z, tolerance)
        assert 0 < gaps[3] < gaps[4]
        expected = fraction * z**2 / arb(3).sqrt()
        assert abs(gaps[3] / expected - 1) < 4 * z.sqrt()

    coefficient = 3 * arb(3).sqrt() / 8
    if gamma >= 100:
        assert abs(width * gamma.sqrt()**3 - coefficient) < 1 / gamma.sqrt()

    base_gap = calibration_angle_gaps(z, arb(0))[0]
    for numerator, denominator in ((1, 100), (1, 4), (1, 2), (3, 4), (99, 100)):
        fraction = arb(numerator) / denominator
        exact = calibration_angle_gaps(z, fraction * signed)[0] / base_gap
        excess = 1 - fraction - exact
        expected = fraction * (1 - fraction) * (5 - fraction) * z**4 / 16
        assert excess > 0
        assert abs(excess / expected - 1) < 2 * z * z
    return width



def middle_overlap(parameter):
    return (1 - parameter * parameter) / (1 + parameter * parameter)


def endpoint_overlaps(middle):
    weak = (2 + 5 * middle) / (4 * (1 + 2 * middle))
    return ((middle - 3) / 4, -middle / 2, middle / 4 - weak,
            middle / 4 + weak, middle, (middle + 3) / 4)


def endpoint_readout_gaps(parameter, tolerance):
    small = parameter / (1 + tolerance)
    large = parameter / (1 - tolerance)
    low = endpoint_overlaps(middle_overlap(large))
    high = endpoint_overlaps(middle_overlap(small))
    lower = [low[0], high[1], *low[2:]]
    upper = [high[0], low[1], *high[2:]]
    raw = [left - right for left, right in zip(lower[1:], upper[:-1], strict=True)]
    lengths = [right.acos() - left.acos()
               for left, right in zip(lower[1:], upper[:-1], strict=True)]
    return raw, lengths


def verify_direct_endpoint_calibration(height):
    z = 1 / (2 * height)
    cutoff = (5 - (16 - 9 * z * z).sqrt()) / 3
    raw, lengths = endpoint_readout_gaps(z, cutoff)
    assert raw[4].contains(0) and lengths[4].contains(0)
    assert all(gap > arb(13) / 100 for gap in raw[1:4])
    assert lengths[0] > 0

    def signed_switch(tolerance):
        raw_gaps, arc_gaps = endpoint_readout_gaps(z, tolerance)
        assert all(gap > arb(13) / 100 for gap in raw_gaps[1:4])
        return arc_gaps[4] - arc_gaps[0]

    switch = enclose_transport_touch(cutoff.mid(), signed_switch)
    assert signed_switch(switch).contains(0)
    width = cutoff - switch
    assert width > 0
    if height >= 100:
        assert abs(width * height - arb(3).sqrt() / 12) < 1 / height
    return cutoff, width



def verify_transport_calibration():
    assert arb(14).zeta_nzeros() == 0
    for index in (1, 16, 128):
        gamma = acb.zeta_zero(index).imag
        signed, acute = verify_transport_thresholds(gamma)
        transition = verify_transport_transition(gamma, signed, acute)
        print(f"zero {index}: acute pair transition width {transition.str(15)}")
        cutoff, arc_width = verify_direct_endpoint_calibration(gamma)
        print(f"zero {index}: endpoint cutoff {cutoff.str(14)}, arc width {arc_width.str(14)}")
        print(f"zero {index}: signed {signed.str(15)}, acute {acute.str(15)}")
    for gamma in (arb(100), arb(1000), arb(10000)):
        signed, acute = verify_transport_thresholds(gamma)
        verify_transport_transition(gamma, signed, acute)
        verify_direct_endpoint_calibration(gamma)
        signed_next = (signed - 1 / (16 * gamma**2)) * gamma**4
        acute_next = (acute - 1 + (3 / gamma).sqrt() - 3 / (4 * gamma)) * gamma.sqrt()**3
        assert abs(signed_next - arb(1) / 192) < 1 / gamma**2
        assert abs(acute_next + 19 / (96 * arb(3).sqrt())) < 1 / gamma.sqrt()
    print("Arb enclosed the sharp pure-calibration boundaries and next coefficients.")
    print("Arb enclosed the acute changeover and the signed interpolation excess.")
    print("Arb certified the common cutoff and the signed direct S-arc transition.")



def compare_coarse_routes(waypoints, identity):
    q0, q1, q2, q3 = waypoints

    coarse_left = rotate_along_leg(q2, q3, identity) * rotate_along_leg(q0, q2, identity)
    coarse_right = rotate_along_leg(q1, q3, identity) * rotate_along_leg(q0, q1, identity)
    return coarse_left * coarse_right.transpose()


def verify_near_right_collision(height):
    z = 1 / (2 * height)
    t = (1 - z * z) / (1 + z * z)
    s = 2 * z / (1 + z * z)
    eta = z / arb(3).sqrt()
    square = eta**2
    beta = 4 * eta * (1 - 2 * square) * (1 + 4 * square - 3 * square**2) / (1 + square)**3
    axis = (t - eta * (1 + t) * beta) / (1 - beta**2).sqrt()
    assert 0 < axis < 1

    identity = arb_mat([[int(row == column) for column in range(4)] for row in range(4)])
    q1, middle, first_tangent, perpendicular = (
        arb_mat([[int(row == column)] for row in range(4)]) for column in range(4)
    )
    q2 = t * q1 + s * middle
    sin_outer = arb(3).sqrt() / 2
    q0 = q1 / 2 + sin_outer * first_tangent
    backward = (q1 - t * q2) / s

    def terminal(corner_cosine, axis_dot):
        tangent = corner_cosine * backward + (1 - corner_cosine**2).sqrt() * (
            axis_dot * first_tangent + (1 - axis_dot**2).sqrt() * perpendicular
        )
        return q2 / 2 + sin_outer * tangent

    reference = terminal(arb(0), t)
    perturbed = terminal(beta, axis)
    terminal_pair = (reference, perturbed)
    rotations = [compare_coarse_routes((q0, q1, q2, q3), identity) for q3 in terminal_pair]
    traces = [sum(rotation[index, index] for index in range(4)) for rotation in rotations]
    assert traces[0].overlaps(traces[1])
    assert all(dot(q0, q3).overlaps(t) and dot(q2, q3).overlaps(arb(1) / 2)
               for q3 in (reference, perturbed))
    exact = (1 + square * t) / (1 + square)
    assert traces[0].overlaps(4 * exact**2)
    grouped = dot(q1, perturbed)
    assert grouped > t / 2
    raw = grouped - t / 2
    assert raw.overlaps(sin_outer * s * beta)
    assert abs(raw * height**2 - 1) < 1 / height**2
    clock = (grouped / (t / 2)).log()
    arc_time = (t / 2).acos() - grouped.acos()
    assert abs(clock * height**2 - 2) < 3 / height**2
    assert abs(arc_time * height**2 - 2 / arb(3).sqrt()) < 3 / height**2

    scalar_base = (1 + square * t) / (1 + square)
    scalar_slope = -eta * (1 - t) * (1 - 2 * square) / (3 * (1 + square)**2)
    angular_slope = -2 * scalar_slope / (1 - scalar_base**2).sqrt()
    assert abs(-scalar_slope / (2 * eta**3) - 1) < 8 * square
    assert abs(angular_slope * arb(3).sqrt() / (2 * eta) - 1) < 8 * square

    numerator = 1 + square * t
    linear = eta * (1 + t / 2) / (arb(3) / 2)
    turning_corner = (numerator * eta - linear * (1 + square)) / (linear * eta)
    assert 0 < turning_corner < beta
    assert abs(turning_corner / (2 * eta) - 1) < 10 * square
    scalar_turn = (numerator + linear * turning_corner) / (
        (1 + square) * (1 + square + 2 * eta * turning_corner)
    ).sqrt()
    assert abs((scalar_base - scalar_turn) / (2 * square**2) - 1) < 20 * square
    angle_increase = 2 * (scalar_turn.acos() - scalar_base.acos())
    assert abs(angle_increase / ((8 - 4 * arb(3).sqrt()) * square) - 1) < 30 * square

    residual_axis = t - eta * (1 + t) * beta
    transverse_component = (1 - beta**2 - residual_axis**2).sqrt()
    projected_axis = (arb(8) / 9 - square).sqrt()

    direct_components = []
    for q3, rotation, corner in zip(terminal_pair, rotations, (arb(0), beta), strict=True):
        direct = (q0 - t * q3) / s
        rotated_dot = dot(direct, rotation * direct)
        normal_gram = 1 - corner**2 - (t - eta * (1 + t) * corner)**2
        vector_square = (1 - t)**2 * normal_gram / (
            16 * (1 + t / 2) * (1 + t / 2 + sin_outer * s * corner)
        )
        assert rotated_dot.overlaps(2 * exact**2 - 1 + 2 * vector_square)
        direct_components.append((rotated_dot, (vector_square / (1 - exact**2)).sqrt()))
    direct_gap = direct_components[0][0] - direct_components[1][0]
    axis_gap = direct_components[0][1] - direct_components[1][1]
    assert direct_gap > 0 and axis_gap > 0
    assert abs(direct_gap / (576 * square**4) - 1) < 100 * square
    assert abs(axis_gap / (12 * eta**3) - 1) < 100 * square

    denominator = 1 + square
    sigma = 2 * eta * numerator / linear - denominator
    frame_scale = linear**2 / (4 * square * denominator)
    tangent_scale = (1 - t)**2 * denominator / (16 * (1 + t / 2)**2)
    quadratic_gram = -(1 + (eta * (1 + t))**2)
    linear_gram = 2 * t * eta * (1 + t)
    leading = quadratic_gram / (4 * square)
    shifted_middle = linear_gram / (2 * eta) - quadratic_gram * denominator / (2 * square)
    shifted_constant = (
        1 - t**2 - linear_gram * denominator / (2 * eta)
        + quadratic_gram * denominator**2 / (4 * square)
    )
    determinant = shifted_constant - leading * sigma**2
    assert determinant > 0
    assert abs(determinant / (36 * square) - 1) < 100 * square
    frame_gain = shifted_constant / (2 * eta * frame_scale * determinant)
    tangent_gain = -sigma**2 / (2 * eta * tangent_scale * determinant)
    assert abs(-72 * eta**5 * frame_gain - 1) < 100 * square
    assert abs(-72 * eta**7 * tangent_gain - 1) < 100 * square
    for corner in (arb(0), beta / 4, beta / 2, beta, -beta / 4):
        shifted = denominator + 2 * eta * corner
        frame_square = (numerator + linear * corner)**2 / (denominator * shifted)
        normal_gram = 1 - corner**2 - (t - eta * (1 + t) * corner)**2
        direct_vector_square = tangent_scale * normal_gram / shifted
        inferred = (
            shifted_constant * (frame_square / frame_scale - 2 * sigma)
            - sigma**2 * (direct_vector_square / tangent_scale - shifted_middle)
        ) / determinant
        assert ((inferred - denominator) / (2 * eta)).overlaps(corner)

    for numerator in (-1, 1):
        indicated_dot = arb(numerator) / 3
        for orientation in (-1, 1):
            actual_dot = (
                indicated_dot * residual_axis
                + orientation * projected_axis * transverse_component
                - eta * beta
            )
            distance = abs(actual_dot - indicated_dot)
            assert 5 * eta / 2 < distance < arb(1) / 6
    return beta, clock


def verify_uniform_native_bounds():
    p_max = Fraction(1, 2000)
    t_low = Fraction(99, 100)
    lambda_low = Fraction(199, 100)
    beta_low = Fraction(39, 10)
    beta_high = Fraction(41, 10)
    assert (1 - 3 * p_max) / (1 + 3 * p_max) > t_low
    assert 12 / (1 + 3 * p_max)**2 > 11
    assert 2 / (1 + 3 * p_max) > lambda_low
    assert 4 * (1 - 2 * p_max) / (1 + p_max)**3 > beta_low
    assert 4 * (1 + 4 * p_max) < beta_high
    assert 2 * t_low * lambda_low * beta_low > 15
    assert (1 + 4 * p_max) * beta_high**2 < 17
    assert 12 + 4 * beta_high < 29
    assert (6 + 2 * beta_high) / 3 + beta_high < 9
    assert 9 * (Fraction(8, 9) - p_max) > Fraction(14, 5)**2
    assert Fraction(14, 5) - Fraction(9, 40) > Fraction(5, 2)
    assert Fraction(29, 2000) < (Fraction(1, 6) - 9 * p_max)**2
    assert 12 * p_max < Fraction(1, 10)**2


def verify_readout_worst_case_constants():
    maximum = Fraction(1, 2000)
    middle_lower = (1 - 3 * maximum) / (1 + 3 * maximum) - maximum / 48
    assert middle_lower > Fraction(99, 100)
    assert 12 / (1 + 3 * maximum)**2 - Fraction(1, 24) - maximum / 48**2 > 10
    assert 12 + Fraction(1, 24) < 13
    assert 2 * middle_lower * Fraction(199, 100) * Fraction(31, 8) > 15
    assert (1 + 4 * maximum) * Fraction(33, 8)**2 < 18
    assert 4 * Fraction(33, 8) < 17
    assert (6 + Fraction(1, 48) + 2 * Fraction(33, 8)) / 3 + Fraction(33, 8) < 9
    assert 7 * (Fraction(8, 9) - maximum) > Fraction(12, 5)**2
    assert Fraction(30, 2000) < (Fraction(1, 6) - 9 * maximum)**2
    assert 4 * (1 - 2 * maximum) > Fraction(399, 100)
    assert 4 - Fraction(3, 64) / Fraction(9, 10) - Fraction(1, 100) > Fraction(31, 8)
    assert 4 + Fraction(3, 64) / Fraction(9, 10) < Fraction(33, 8)
    assert (1 + 3 * maximum)**2 * (1 + maximum + Fraction(1, 20)) < Fraction(10, 9)
    small = Fraction(3, 32)
    assert 10 - 4 * small - (1 + 4 * maximum) * small**2 > 9
    assert 13 + 4 * small < 14
    assert (6 + Fraction(1, 48) + 2 * small) / 3 + small < 3
    assert Fraction(14, 2000) < (Fraction(1, 6) - 3 * maximum)**2


def verify_native_readout_stability(height):
    eta = 1 / (2 * arb(3).sqrt() * height)
    p = eta**2
    t = (1 - 3 * p) / (1 + 3 * p)
    denominator = 1 + p
    lam = eta * (1 + t)
    linear = eta - p * lam
    constant = 1 + p * t
    nominal = (constant / denominator)**2
    second_root = 4 * eta * (1 - 2 * p) * (1 + 4 * p - 3 * p**2) / denominator**3
    signed_projection = (arb(8) / 9 - p).sqrt()
    for numerator in (-1, 0, 1):
        endpoint_error = numerator * p / 64
        bands = (((arb(31) / 8, arb(4), arb(33) / 8), 7, 30),
                 ((-arb(3) / 32, arb(0), arb(3) / 32), 9, 14))
        for scales, lower, upper in bands:
            for scale in scales:
                corner = scale * eta
                axis = t + 4 * endpoint_error / 3 - lam * corner
                remaining = 1 - corner**2 - axis**2
                assert lower * p < remaining < upper * p
                for first_sign in (-1, 1):
                    for last_sign in (-1, 1):
                        dot_error = (
                            first_sign * (axis - 1) / 3
                            + last_sign * signed_projection * remaining.sqrt()
                            - eta * corner
                        )
                        assert 2 * eta < abs(dot_error) < arb(1) / 6

        endpoint_error /= 16
        for numerator in (-2, -1, 1, 2):
            corner = numerator * eta / 1000
            shifted = denominator + 2 * eta * corner
            reference_frame = (constant + linear * corner)**2 / (denominator * shifted)
            frame_square = (constant + 4 * p * endpoint_error / 3 + linear * corner)**2 / (
                denominator * shifted
            )
            factor = linear**2 * corner * (corner - second_root) / (denominator * shifted)
            assert (reference_frame - nominal).overlaps(factor)
            assert abs(frame_square - nominal) < p**2 / 64
            budget = abs(frame_square - nominal) + 5 * p * abs(endpoint_error)
            assert abs(corner) < budget / (p * eta)


def verify_three_readout_constants():
    cap = Fraction(1, 2000)
    first = Fraction(1, 1024)
    assert 6 + Fraction(1, 48) + 2 * first < Fraction(13, 2)
    assert 2 + first < Fraction(5, 2)
    assert 7**2 > 13 + 5 * 7
    assert 7 + first < Fraction(7001, 1000)
    assert 14 * (1 + cap + first * cap) < Fraction(1402, 100)
    assert (1 - 2 * first * cap)**3 * (1 - 14 * cap) > Fraction(99, 100)**2
    derivative_bound = Fraction(11, 5) * (
        2 + cap / 48 + Fraction(7001, 1000) + Fraction(1402, 100)
    ) / Fraction(99, 100)
    assert derivative_bound < 55
    assert (Fraction(6, 64) + 55 * first) / Fraction(9, 5) < Fraction(9, 100)
    assert Fraction(25, 4) * first + 2 * first**2 < Fraction(1, 128)
    assert first + first**2 < Fraction(1, 1000)
    assert 6 * (1 - cap - Fraction(334, 1000)**2) > Fraction(23, 10)**2
    assert Fraction(31, 2000) < (Fraction(1, 6) - 10 * cap)**2
    small = Fraction(3, 20)
    assert Fraction(151, 1024) < small
    assert 10 - 4 * small - (1 + 4 * cap) * small**2 - Fraction(3, 128) > 9
    assert 13 + 4 * small + Fraction(3, 128) < 14
    assert (6 + Fraction(1, 48) + 2 * small + Fraction(1, 128)) / 3 + Fraction(1, 1000) + small < 3
    assert 9 * (1 - cap - Fraction(334, 1000)**2) > 4
    assert Fraction(14, 2000) < (Fraction(1, 6) - 3 * cap)**2


def verify_three_readout_stability(height):
    eta = 1 / (2 * arb(3).sqrt() * height)
    p = eta**2
    t = (1 - 3 * p) / (1 + 3 * p)
    D = 1 + p
    lam = eta * (1 + t)
    A = 1 + p * t
    B = eta - p * lam
    nominal = (A / D)**2

    def square_frame(alpha, beta, rho):
        numerator = A + 4 * p * rho / 3 + B * (alpha + beta) + p * (1 + t) * alpha * beta
        return numerator**2 / ((D + 2 * eta * alpha) * (D + 2 * eta * beta))

    for first_sign in (-1, 1):
        alpha = first_sign * eta / 1024
        for overlap_sign in (-1, 1):
            rho = overlap_sign * p / 64
            bands = (((arb(31) / 8, arb(4), arb(33) / 8), 6, 31),
                     ((-arb(3) / 20, arb(0), arb(3) / 20), 9, 14))
            for scales, lower, upper in bands:
                for scale in scales:
                    beta = scale * eta
                    normalizer = (1 - alpha**2).sqrt()
                    axis = (t + 4 * rho / 3 - lam * (alpha + beta) + t * alpha * beta) / normalizer
                    axis_without_alpha = t + 4 * rho / 3 - lam * beta
                    remaining = 1 - beta**2 - axis**2
                    assert abs(axis - axis_without_alpha) < p / 128
                    assert lower * p < remaining < upper * p
                    for old_sign in (-1, 1):
                        original_dot = arb(old_sign) / 3
                        projected_dot = (original_dot + alpha * eta) / normalizer
                        azimuth = (1 - p - projected_dot**2).sqrt()
                        assert abs(projected_dot - original_dot) < p / 1000
                        for final_sign in (-1, 1):
                            native_displacement = (
                                projected_dot * axis + final_sign * azimuth * remaining.sqrt()
                                - eta * beta - original_dot
                            )
                            assert 2 * eta < abs(native_displacement) < arb(1) / 6

            for corner_sign in (-1, 1):
                beta = corner_sign * eta / 1024
                frame = square_frame(alpha, beta, rho / 16)
                fixed_first = square_frame(arb(0), beta, rho / 16)
                assert abs(frame - fixed_first) < 55 * eta**3 * abs(alpha)
                assert abs(frame - nominal) < p**2 / 64
                combined = abs(frame - nominal) + 5 * p * abs(rho) / 16 + 55 * eta**3 * abs(alpha)
                assert abs(beta) < combined / (p * eta)


def continuous_outer_candidate(x, middle, outer_cosine):
    m = outer_cosine
    eta = ((1 - m) / (1 + m)).sqrt() * x
    p = eta**2
    D = 1 + p
    A = 1 + p * middle
    B = eta * (1 + m * middle) / (1 + m)
    second = 2 * A * (1 - middle) * (m - p) * (1 + m) / (eta * (1 + m * middle)**2 * D)
    return eta, p, D, A, B, second


def verify_continuous_outer_transition(height):
    x = 1 / (2 * height)
    t = (1 - x**2) / (1 + x**2)
    sine = 2 * x / (1 + x**2)
    coalescence = 2 * x**2 / (((1 + x**2)**2 + 4 * x**2).sqrt() + 1 + x**2)
    assert 0 < coalescence < 1
    assert abs((coalescence - x**2) / x**4 + 2) < 10 * x**2
    eta, p, D, A, B, secondary = continuous_outer_candidate(x, t, coalescence)
    assert (coalescence - p).contains(0) and secondary.contains(0)
    square_reference = (A / D)**2
    angle_reference = 2 * square_reference.sqrt().acos()
    assert abs(angle_reference / (4 * x**2) - 1) < 10 * x**2
    beta = x**3
    square_offset = (A + B * beta)**2 / (D * (D + 2 * eta * beta))
    angle_offset = 2 * square_offset.sqrt().acos()
    assert (square_offset - square_reference).overlaps(B**2 * beta**2 / (D * (D + 2 * eta * beta)))
    assert abs(2 * (angle_reference - angle_offset) / beta**2 - 1) < 20 * x**2

    for m, sign in ((x**8, -1), (x**2 / 2, -1), (2 * x**2, 1),
                    (arb(1) / 2, 1), (arb(3) / 4, 1)):
        eta, p, D, A, B, secondary = continuous_outer_candidate(x, t, m)
        assert sign * secondary > 0
        outer_sine = (1 - m**2).sqrt()
        lambda_value = m * sine / outer_sine
        remaining = 1 - secondary**2 - (t - lambda_value * secondary)**2
        assert remaining > arb(18) * x**2 / 5
        matched = (A + B * secondary) / (D * (D + 2 * eta * secondary)).sqrt()
        assert matched.overlaps(A / D)
        expected = 4 * x * (m - p) / outer_sine
        assert abs(secondary / expected - 1) < 20 * x**2


def verify_continuous_outer_constants():
    y_max = Fraction(1, 784)
    sine_min = Fraction(33, 50)
    assert 1 - Fraction(3, 4)**2 > sine_min**2
    assert 2 + 2 * y_max + 2 * y_max**2 < 3
    assert 4 * (Fraction(9, 4) + 1 + 3 * y_max) / sine_min < 20
    assert Fraction(3, 2) / sine_min < Fraction(23, 10)
    assert Fraction(46, 10) + 20 * y_max < 5
    assert 5 * (20 + 4 * Fraction(23, 10) + 5 * Fraction(23, 10)**2) < 279
    assert 4 / (1 + y_max)**2 > Fraction(398, 100)
    assert Fraction(398, 100) - 279 * y_max > Fraction(18, 5)


def verify_near_right_readouts():
    verify_uniform_native_bounds()
    verify_readout_worst_case_constants()
    verify_three_readout_constants()
    verify_continuous_outer_constants()
    for index in (1, 16, 128):
        height = acb.zeta_zero(index).imag
        beta, clock = verify_near_right_collision(height)
        verify_native_readout_stability(height)
        verify_three_readout_stability(height)
        verify_continuous_outer_transition(height)
        print(f"zero {index}: corner discrepancy {beta.str(14)}, coarse log gap {clock.str(14)}")
    for height in (arb(100), arb(1000), arb(10000)):
        verify_near_right_collision(height)
        verify_native_readout_stability(height)
        verify_three_readout_stability(height)
        verify_continuous_outer_transition(height)
    print("Arb checked the continuous collision, inverse sensitivity and clocks. Rational bounds exclude its native realization.")
    print("Rational and Arb bounds verify native stability under the two readout errors.")
    print("Rational constants and Arb confirm the three-error native exclusion and inverse bound.")
    print("Arb confirmed the feasible continuous roots and the exact double-root transition.")


def main():
    ctx.prec = 280
    verify_fixed_outer_domain()
    verify_branch_resolution()
    verify_transport_calibration()
    verify_near_right_readouts()
    verify_angles((arb(1)/5,arb(3)/8,arb(2)/7))
    verify_angles((arb(1)/7,arb(3)/10,arb(1)/7))
    for orientation in (-1,1):
        verify_angles((arb(1)/5,arb(3)/8,arb(2)/7),arb(orientation)/6)
    for exponent in (4,8,12,16):
        height = arb(2)**exponent
        angle = 2*(1/(2*height)).atan()
        separation = verify_angles((angle,arb(2).sqrt()*angle,angle))
        assert abs(separation*height**2-arb(1)/2) < 1/height**2
        tilted = verify_angles((angle,arb(2).sqrt()*angle,angle),angle)
        assert abs((tilted-separation)*height**3-arb(1)/4) < 1/height
        print("Coarse-frame angular separation times height squared",exponent,separation*height**2)


if __name__ == "__main__":
    main()
