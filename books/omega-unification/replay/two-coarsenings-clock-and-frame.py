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



def main():
    ctx.prec = 280
    verify_fixed_outer_domain()
    verify_branch_resolution()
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
