"""Check the transported frame angles of both one-corner coarsenings."""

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



def main():
    ctx.prec = 280
    verify_fixed_outer_domain()
    verify_branch_resolution()
    verify_transport_calibration()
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
