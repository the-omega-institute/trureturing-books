# G.7.1 Native Gate Frame Return Tests

## The best native laboratory frame across the entire quarter-turn allocation {#ou-fiber-native-all-frame-quarter-turn}

`ARGUED` Fix $\alpha=\pi/4$ and the native transverse probes $j,k$. Take one rotation from each of the rotation-angle balls of radii $\pi/4-t$ and $3\pi/4-t$ about the identity and the half-turn about $i$. A laboratory frame reports both rotated probes in its three orthogonal coordinates. Minimize the maximum absolute difference of these six coordinates over the pair of rotations, then maximize this distance over frames. For every $0<t\le\pi/4$, the planar frame turned by $\pi/4$ about $i$ attains this maximum.

Write $h=\sin(\pi/4-t)$, $\beta=(1-h)/2$, $B=\sqrt\beta$, $m=\sqrt{1-h^2}-h$, and $\kappa=1+1/\sqrt2$. Put

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

The maximum distance is $\min(2\sin t,F)$. The planar aligned calculation proves that this value is attained. The geodesic witnesses bound all frames by $2\sin t$. To bound them by $F$ above the finite threshold $t_*$, the certificate below covers $0\le h\le1/4$. Indeed, at $h=1/4$ the expression $\sqrt2\cos t-(\sqrt2-1)\sin t$ exceeds one because $\sqrt{15}>1+2\sqrt2$. Its strict monotonicity in $t$ gives $h_*=\sin(\pi/4-t_*)<1/4$. For $t\ge t_*$, the strict witness bounds off the aligned frame give uniqueness up to signs and coordinate permutations. Left multiplication by the half-turn exchanges the balls and transfers the result to $\alpha=3\pi/4$. [Exact aligned-frame distance](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [Balanced-witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Reducing the space of frames {#ou-fiber-native-frame-cover-chart}

A sign change makes a laboratory frame positively oriented while preserving the box norm. Relative to the aligned frame, lift its rotation to a unit quaternion. Among the proper signed laboratory coordinate permutations, choose one maximizing the absolute scalar part $q_0$ of that quaternion and choose its lift with $q_0>0$. Multiplication by signed quarter turns about each coordinate axis cannot increase $q_0$. Hence $|q_0\pm q_j|/\sqrt2\le q_0$ for each imaginary coordinate $q_j$. It follows that the chart

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

satisfies $|r_j|\le\sqrt2-1$. Conjugating by a half-turn about $j$ or quarter turns about $i$ preserves both candidate balls and sends the two probes and the aligned laboratory axes to signed permutations of themselves. It rotates $r$ by the same spatial rotation. The half-turn lets us take $r_3\ge0$, and quarter turns put the first two components in the first quadrant. The replay covers the larger cube $0\le r_j\le27/64$.

### Interval witnesses away from the aligned frame {#ou-fiber-native-frame-cover-outer}

Each accepted box in the four variables $h,r_1,r_2,r_3$ uses one witness family. The first rotor is an axial boundary rotation with a fixed sign. The second has axial component $B$ and real part $\xi\sqrt{1-\beta}$, with a stored binary fraction $\xi\in[-1,1]$. Its transverse radius is $\sqrt{(1-\beta)(1-\xi^2)}$, with direction given by the normalization of two stored binary fractions. These choices produce exact admissible lifts for every $h$ in the box.

Candidate discovery chooses the constants using ordinary floating-point arithmetic. Acceptance encloses the six report differences and $F$ with outward intervals. Each difference must stay strictly between minus the interval lower bound for $F$ and that lower bound. The report rotation in chart coordinates is exact as a rational function of $r$. For a canonical vector $v$ its coordinates in the perturbed frame are

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

Bisection retains both closed halves. Every outer box is accepted by these tests or lies wholly inside the local cube $|r_j|\le1/512$.

### A derivative bound on the local cube {#ou-fiber-native-frame-cover-local}

The positive balanced witness at $r=0$ has planar report difference $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its two off-diagonal entries and its lower-right entry saturate the norm, with axial entries strictly slack. Let $L'$ be the common derivative of the two off-diagonal absolute entries in the second lift's real part, and $H'$ the derivative of the lower-right absolute entry. They have opposite signs, $L'>0>H'$. A change of the squared transverse phase gives opposite derivatives to the two off-diagonal entries, with magnitude $S>0$.

Use the linear changes in the real part and squared transverse phase that equalize the three active derivatives at zero. If the desired phase change is $\delta\theta$, the replay rotates the transverse lift by the exact complex factor $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ with $\tau=\delta\theta/4$. This has the prescribed first derivative for the squared phase and keeps the transverse factor unit. The three common gradients in chart coordinates are $2\ell$ at zero, where $\ell$ denotes the derivative in physical rotation-vector coordinates.

The conjugation orbit rotates $\ell_\perp$ through four quarter turns and can reverse $\ell_3$. Consequently for each $r$ there is an orbit copy for which the linear change is bounded above by $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$, using $\ell_3>0$ for the positive witness. The replay verifies this positive coefficient and bounds the Euclidean norm of the gradient error for each of the three active entries by a strictly smaller number on each of 1024 intervals in $h$. It also verifies positive transverse mass and strict slack for all three other entries throughout the local cube. Integrating the enclosed gradients along the segment from zero to the chosen chart point then gives a witness of distance at most $F$.

The replay uses binary64 round-to-nearest followed by outward `nextafter` on each arithmetic operation. The acceptance tests use no trigonometric library values beyond the stored constants that define feasible witness directions. The checked run has 446,554 accepted outer boxes, 9,081 inner boxes and an empty pending list. The local gradient comparison has margin above $0.1982$. Run from the repository root with a binary64 C++17 toolchain.

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  books/omega-unification/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

## Finite-precision return tests {#ou-app-native-finite-precision}

`ARGUED` How tightly do three finite-precision return readings constrain a frame already calibrated near its reference? Suppose an independent calibration places the principal angle of $R$ in $\beta\in[0,\pi/2]$. Write $E$ for the largest signed spinor chord residual on [the three four-gate circuits from native-gate calibration](appendix-a-native-gate-calibration-and-clocks.md#ou-native-left-frame-four-gate-circuits). Over all rotations with this fixed angle,

$$
\min E=\tfrac12\sqrt{9-(1+2\cos\beta)^2}.
$$

For rotation axis $a$ and tested diagonal $n$, Rodrigues' formula gives $n\cdot Rn=\cos\beta+(1-\cos\beta)(a\cdot n)^2$. The three diagonal projectors sum to $(4/3)I-n_4n_4^\mathsf T$, where $n_4$ is the omitted unit body diagonal. In fact every $a$ has $|a\cdot n|\le1/\sqrt3$ on at least one tested line. To see why three larger projections are impossible, order the absolute coordinates of $a$ as $x\ge y\ge z\ge0$. The four unnormalized absolute diagonal projections are $x+y+z,x+y-z,x-y+z,|x-y-z|$. The last two are at most $x\le1$, so any three lines include a value at most $1$. Since $\cos\beta\ge0$, the corresponding circuit supplies the displayed lower bound. A rotation around any cube coordinate axis gives squared projection $1/3$ on every diagonal and attains it.

Let $\widehat E$ be the largest of the three reported residuals. If each reported residual has absolute measurement error at most $\delta$, then every true residual is at most $e=\widehat E+\delta$. For exact measurements take $\delta=0$. When $e\le\sqrt2$, the small-angle prior gives $\beta\le\arccos((\sqrt{9-4e^2}-1)/2)$. Its first-order term at small error is $\sqrt{2/3}\,e$. Large angles can reverse the axes. Rotating through $\pi$ about the omitted fourth body diagonal, for example, gives $n\cdot Rn=-7/9$ on all three tested lines and hence $E=2\sqrt2/3$. Using the small-angle inversion on this reading would underestimate the actual rotation.

<a id="ou-native-bilateral-conjugation-example"></a>

`CERT` A bilateral frame $W(q)=uq\bar v$ on the negative component can make all three circuits appear to close on the same input. Take $u=i,v=j$ and keep the original calibration on the positive component. Multiplying the addressed gates gives net left and right factors $(j,j),(-j,-j),(j,j)$ for the three circuits in order. Each acts on every input by conjugation $q\mapsto jq\bar j$. On the ordered basis $1,i,j,k$ the outputs are $1,-i,j,-k$. Testing the two preparations $1,j$ passes every circuit. Adding input $i$ gives chord distance $2$ on each return.

`ARGUED` For arbitrary unit $u,v$ it suffices to test each circuit on three real-linearly independent signed unit inputs. A circuit is an orientation-preserving orthogonal transformation of real four-space. If it fixes three independent inputs, it must also act by the positive sign on their one-dimensional orthogonal complement. Hence the circuit is the identity. Let $K_L,K_R$ be its net left and right factors. Evaluation at $1$ gives $K_L=K_R$. The common factor must commute with every input, so it is $\pm1$.

Write $[A,B]=ABA^{-1}B^{-1}$. Multiplying the same four addressed gates gives $K_L=[A,uA\bar u]$ and $K_R=[A,v\bar A\bar v]$. Both factors have chord distance at most $3/2$ from $1$, since both imaginary parts in each commutator have length $\sqrt3/2$. The common factor must therefore be $+1$. Each trivial commutator requires the corresponding frame rotation to preserve the unoriented body diagonal. Applying the preceding diagonal criterion to the three circuits gives $u,v\in\{1,-1\}$, which restores the original action of every gate in the negative component.

`ARGUED` What uniform guarantee follows from finite-precision tests on a few inputs? Let the net action of a mixed circuit be an orientation-preserving linear isometry $T$ of real four-space. Measure the signed endpoint chord $\|Tq-q\|$ relative to an ideal return. If three mutually orthogonal unit inputs each give a chord at most $\delta$, then every unit input gives a chord at most $\min(2,\sqrt3\,\delta)$. Testing all four vectors of an orthonormal basis improves this to $\min(2,\sqrt2\,\delta)$. Both coefficients are optimal over the class of such isometries.

Decompose $T$ into rotations of two orthogonal planes. The singular values of $T-I$ on the planes are $a,a$ and $b,b$ with $0\le b\le a\le2$. The squared return chords of four orthonormal basis vectors sum to $2a^2+2b^2$. If the fourth direction is omitted, its contribution is at most $a^2$, leaving a sum of at least $a^2$ on the other three. With all four readings the sum is at least $2a^2$. This gives both guarantees. For three inputs $e_1,e_2,e_3$, rotate the plane spanned by $e_4$ and $(e_1+e_2+e_3)/\sqrt3$ while fixing its orthogonal complement. Each tested chord is exactly $a/\sqrt3$. For four inputs take the rotation plane spanned by $(e_1+e_2)/\sqrt2$ and $(e_3+e_4)/\sqrt2$. Each tested chord is then $a/\sqrt2$. These readings bound the action of a given circuit over its inputs. Attributing a discrepancy to a specific stage also requires a model of the gate sequence.

Let $R_1,R_2\in SO(3)$ transport an oriented spatial frame along two paths. Suppose $Q=R_1^{-1}R_2$ has angle $\beta>0$ and unit axis $a$. Comparing the two output vectors on a unit input $w$ gives the chord $d(w)=\|R_1w-R_2w\|=D\sqrt{1-(a\cdot w)^2}$, with maximum $D=2\sin(\beta/2)$. By the [two-axis chord bound for four-leg routes](ch03-s04-s02-four-leg-orthogonal-routes.md), the probes $u=(1,0,0)$ and $v=(3/5,4/5,0)$ give a chord of at least $D/\sqrt5$ on one of the two inputs. The axis $(2,1,0)/\sqrt5$ gives equality on both. If the instrument records only unoriented output lines, a half-turn about the normal to the probe plane reverses both probes and reproduces the two identity readings.

For a fixed relative rotation, one can also choose $k$ oriented unit probes independently and uniformly on the sphere. Since $|a\cdot w|$ is uniform on $[0,1]$, the probability that all chords are at most $\varepsilon$ equals $[1-\sqrt{1-(\varepsilon/D)^2}]^k$ for $0\le\varepsilon\le D$. At $\varepsilon/D=3/5$ three probes miss the discrepancy with probability $1/125$. The randomness here comes from the choice of input directions.

A finite set of unoriented lines can also detect frame rotation. Give each coordinate axis weight $2/15$ and each of the four body diagonals weight $3/20$. For either unit representative $v$ of each line, measure the squared sine $1-(v\cdot Qv)^2$ of the angle between its two unoriented outputs. With $c=\cos\beta$ the weighted average is
$$
L=\sum_v w_v[1-(v\cdot Qv)^2]=\frac{4(1-c)(2c+3)}{15}.
$$
Indeed, write $z=(a\cdot v)^2$. In each set of lines the mean of $z$ is $1/3$. The coordinate axes contribute $(2/15)\sum_i a_i^4$ to $\sum_v w_v z^2$. The four body diagonals contribute $[\sum_i a_i^4+6\sum_{i<j}a_i^2a_j^2]/15$ because terms odd in any coordinate cancel. The total is $(\sum_i a_i^2)^2/5=1/5$. Substitution into $v\cdot Qv=c+(1-c)z$ gives the formula. For $c\in[-1,1)$ the mean is positive, so the seven lines detect every nonidentity relative rotation. A single mean gives only partial information about the angle. For example, rotations through $\pi$ and $\pi/3$ both give $L=8/15$.

Can repetitions of the same relative rotation $Q$ distinguish all rotation angles? Write $L_n=L(\cos n\beta)$ for the seven-ray mean on $Q^n$. If two different principal angles with cosines $c,d$ give equal $L_1$, factoring the difference of the two quadratic values yields $c+d=-1/2$. Their double-angle cosines $2c^2-1$ and $2d^2-1$ are distinct, since $c^2=d^2$ would force $c=-d$. If $L_2$ also agrees, the double-angle cosines must likewise sum to $-1/2$. Thus $c^2+d^2=3/4$ and $cd=-1/4$, giving $c,d=(-1\pm\sqrt5)/4$, the cosines of $2\pi/5$ and $4\pi/5$. Conversely, for both angles $L_n=0$ when $5\mid n$. For every other $n$ the cosine stays in the same two-element set and $L_n=2/3$. The first two means therefore distinguish all remaining principal angles, while the pair of order-five angles has the same sequence of means at every positive power.

`ARGUED` Higher moments from a single transport distinguish the two order-five angles. Draw a unit input $v$ uniformly on the sphere and put $U=a\cdot v$ and $C=v\cdot Qv=c+(1-c)U^2$. Unoriented outputs give $|C|$, so every even moment $M_{2j}=\mathbb E[C^{2j}]$ is observable. The variable $U$ is uniform on $[-1,1]$. Since the integrand is even, the integral for $M_r$ reduces to $u\in[0,1]$. Integrating the derivative of $u[c+(1-c)u^2]^r$ gives $(2r+1)M_r=1+2rcM_{r-1}$ with $M_0=1$. Substituting $c_\pm=(-1\pm\sqrt5)/4$ into the recurrence yields
$$
M_2=\frac13,\qquad M_4=\frac{11}{63},\qquad M_6(c_\pm)=\frac{111}{1001}\pm\frac{8\sqrt5}{3003}.
$$
Six is therefore the lowest positive even order that distinguishes the two angles. This measurement uses uniform spherical preparation or quadrature exact through degree twelve in the input coordinates. The seven-ray formula above uses exactness through degree four.

`ARGUED` An individual unoriented reading can distinguish these two rotations with a one-sided threshold. Write $a=c_+$, $b=c_-$ and $Y=|v\cdot Qv|$. Suppose each reported value $X$ satisfies $|X-Y|\le\delta$, with $0\le\delta<a/2$. Record a hit when $X<a-\delta$. At cosine $a$ we have $Y\ge a$, so a hit is impossible. At cosine $b$, every $Y<t=a-2\delta$ guarantees a hit. Reporting $X=Y+\delta$ attains this worst case. Since $U^2$ has distribution function $z\mapsto\sqrt z$ on $[0,1]$, the single-trial worst-case hit probability is
$$
p(t)=\sqrt{\frac{t-b}{1-b}}-\sqrt{\frac{-t-b}{1-b}}.
$$
For independent uniform input directions the worst-case probability of missing all $N$ times is $(1-p(t))^N$, even when the measurement errors are dependent. The least $N$ making that probability less than $1\%$ is $16,17,19,25$ for $\delta=0,1/100,1/40,1/20$, respectively. For instance, at $\delta=1/20$ the miss probabilities at $24$ and $25$ trials are about $0.010098$ and $0.008338$. With exact readings, using the fixed cutoff $1/4$ in place of $a$ gives $p(1/4)\approx0.209228$ and requires $20$ trials. These counts use a fresh uniform input for every trial.

`ARGUED` Can three fixed orthogonal directions distinguish the same rotations? Suppose the axis is unknown and the three readings are exact. For an orthonormal basis $e_i$, write $d_i=e_i\cdot Qe_i$ and $y_i=|d_i|$. At cosine $c$, the possible signed triples are exactly those with $d_i\ge c$ and $\sum_i d_i=1+2c$. Indeed, the squared coordinates of a unit rotation axis are $(d_i-c)/(1-c)$. This also constructs an axis for every such triple.

The two angles can produce the same ordered unsigned readings precisely at the permutations of
$$
\left(\tfrac12,r,\tfrac{\sqrt5}{2}-r\right),\qquad a\le r\le -b.
$$
At cosine $a$, every reading is positive. At $b$, matching the unsigned sum $1+2a$ and the signed sum $1+2b$ requires the negative entries to have total magnitude $a-b=\sqrt5/2$ and the positive entries to sum to $1+a+b=1/2$. One negative entry has magnitude at most $-b<\sqrt5/2$, so there are exactly two. Their magnitudes each lie in $[a,-b]$, and any pair in this interval with the required sum realizes both angles by the axis formula. For example, $(1/2,\sqrt5/4,\sqrt5/4)$ occurs for both. If a sign-sensitive measurement is available, choose any entry of a shared triple whose magnitude differs from $1/2$. Such an entry exists since $1+2a\ne3/2$. Its sign is positive at $a$ and negative at $b$. Thus one adaptively chosen sign resolves every ambiguity of this exact three-direction measurement.

`ARGUED` The collision above allows each candidate to fit its own unknown axis. What if two transports act about the same physical axis $n$ and we can read both? Put $x_i=(e_i\cdot n)^2$, so $\sum_i x_i=1$. The absolute difference of the two unsigned reports on a direction with squared projection $x$ is
$$
f(x)=
\begin{cases}
|5x-1|/2,&0\le x\le 1/\sqrt5,\\
\sqrt5(1-x)/2,&1/\sqrt5\le x\le1.
\end{cases}
$$
The smallest possible value of $\max_i f(x_i)$ over common axes is $\sqrt5-2$. To see the lower bound, suppose every difference is at most $m<\sqrt5-2$. The first branch requires $(1-2m)/5\le x_i\le(1+2m)/5<1/3$. The second requires $x_i\ge1-2m/\sqrt5>1/2$. Exactly one coordinate must use the second branch because the three coordinates sum to one. Adding their three lower bounds gives $1\ge1-2m/\sqrt5+2(1-2m)/5$, which forces $m\ge\sqrt5-2$. For equality take $m=\sqrt5-2$, set two coordinates to $(1-2m)/5$ and the third to $1-2m/\sqrt5$. All three differences then equal $m$. Thus a fixed orthogonal triad always distinguishes these paired, common-axis transports in at least one direction. The shared-axis condition must be established for the comparison.

Let $M=\sqrt5-2$. If the two reports on each labelled direction can each move by at most $\delta$, the smallest possible maximum difference between reported triples is $\max(M-2\delta,0)$. Each pair of entries can be moved toward its midpoint, attaining this bound on an axis that realizes $M$. Hence a difference must remain visible when $\delta<M/2$. To rule out a single arbitrary noiseless triple compatible with both reports at that same tolerance requires their maximum difference to exceed $2\delta$. For smaller or equal differences their midpoint fits both. The sharp uniform guarantee for that test is $\delta<M/4$. Both thresholds assume errors on the two reports can take any values within the stated bounds.

`ARGUED` A fixed set of probes on two great circles can identify a single transport promised to have one of the two order-five angles. Choose orthogonal coordinates. In both the $xy$ and $xz$ planes take directions at angles $j\pi/12$ from the $x$-axis for integers $0\le j<12$. The planes share the $x$-axis, giving $23$ distinct unoriented rays. For an unknown unit rotation axis $n$, the two squared projection lengths are $1-n_z^2$ and $1-n_y^2$. At least one of these, say $A^2$, is at least $1/2$. Along that plane's great circle the squared projection onto a probe is $(n\cdot v(\theta))^2=A^2\cos^2(\theta-\phi)$, where $\phi$ is the direction of the projected axis. At cosine $b$, the squared projection needed for $C=v\cdot Qv$ to vanish is $-b/(1-b)=1/\sqrt5<1/2$, so a zero occurs on this circle.

The nearest grid ray lies within $\pi/24$ of that zero. Using $|\cos^2 s-\cos^2 t|=|\sin(s+t)\sin(s-t)|$, the smallest unsigned reading at $b$ is at most $B=(1-b)\sin(\pi/24)<1/4$. The strict inequality also follows from $\sin x<x$, $\pi<22/7$ and $\sqrt5<9/4$. At cosine $a$ every reading is at least $a>1/4$. Testing whether any reading falls below $1/4$ therefore identifies the angle for every rotation axis. If each report has absolute error at most $\delta$, the threshold $(a+B)/2$ still separates the angles whenever $\delta<(a-B)/2$. This construction gives an upper bound on the number of fixed probes required.

The earlier seven quadrature rays can miss an event at this threshold. For angle cosine $b$ take $n=(2,1,1)/\sqrt6$. The three coordinate axes and four body diagonals give squared projections in $\{0,1/6,2/9,2/3,8/9\}$. Substitution into $|b+(1-b)(n\cdot v)^2|$ gives the smallest value at $2/3$, namely $(7-\sqrt5)/12>1/4$.

`ARGUED` Suppose the instrument reports the exact unsigned value $|v\cdot Qv|$ and the fourth direction can depend on the first three readings. The three coordinate axes and at most one additional ray suffice to identify which order-five angle occurred. If the three magnitudes $y_i$ fit only one angle, stop. When both fit, all signed diagonal readings at cosine $a$ are positive. At cosine $b$ exactly one is positive and equals $1/2$. If only one magnitude equals $1/2$, choose its coordinate $i$ and any other coordinate $j$. If two equal $1/2$, choose those two. Every candidate at $b$ then has opposite signs on the selected coordinates.

Probe the coordinate plane with $v(t)=(e_i+t e_j)/\sqrt{1+t^2}$. For each cosine $c$ and feasible pair of signed diagonal readings $d_i,d_j$, the unsigned response has the form $|P(t)|/(1+t^2)$ with
$$
P(t)=d_i+2ht+d_jt^2,\qquad h=\pm\sqrt{(d_i-c)(d_j-c)}.
$$
This quadratic form comes from restricting $cI+(1-c)nn^\mathsf T$ to the chosen plane. There are at most two polynomials at $a$ and four at $b$, where at most two choices exist for the positive coordinate. For any pair $P_a,P_b$ from opposite angles, the constant and quadratic coefficients have the same sign at $a$ and opposite signs at $b$. Thus $P_a\ne\pm P_b$, and $P_a^2-P_b^2$ is a nonzero polynomial of degree at most four. Across at most eight pairs there are at most $32$ distinct real slopes to avoid. Test the integers $1,\ldots,33$ in order and take the first for which the two sets of predicted magnitudes are disjoint. One reading in this direction identifies the angle. The shared triples above show that an additional observation is necessary in the worst case when the three coordinate measurements come first. Choosing the slope uses their exact values.

`ARGUED` For a rotation whose angle cosine is promised to be $a=(\sqrt5-1)/4$ or $b=-(1+\sqrt5)/4$, nine predetermined ray magnitudes identify the branch for any unknown axis. In each of the $xy$ and $xz$ planes measure the rays at angles $k\pi/5$, $k=0,\ldots,4$, using the shared $x$-axis reading once. Write $q(v)=v\cdot Qv=c+(1-c)(n\cdot v)^2$ for unit rotation axis $n$. In each plane $q$ is a trigonometric polynomial of degree at most one in $u=2\theta$, so $q^2$ has degree at most two. The five equally spaced squared magnitudes determine $q^2$ on the entire circle. Take the minimum of the two reconstructed functions over their circles. At $c=a$ every $q\ge a$, giving a minimum of at least $a^2$. At $c=b$ the squared lengths of the two projections of the axis sum to $1+n_x^2$. In at least one plane the squared length $r^2$ is at least $1/2$. There $q$ ranges from $b<0$ to $b+(1-b)r^2\ge(1+b)/2>0$, giving a minimum squared value of zero.

Suppose each reported unsigned magnitude differs from its true value by at most $\delta$. Clipping each report to $[0,1]$ and squaring gives sample errors of at most $2\delta$. For nodes $u_k=2\pi k/5$ the interpolation weights are $L_k(u)=(1+2\cos(u-u_k)+2\cos(2(u-u_k)))/5$. Orthogonality of the fifth roots of unity gives $\sum_k L_k(u)^2=1$, hence $\sum_k|L_k(u)|\le\sqrt5$. Both the uniform reconstruction error and the error in the minimum over the two circles are at most $2\sqrt5\,\delta$. When $\delta<a^2/(4\sqrt5)$, a reconstructed minimum above $a^2/2$ identifies $a$, and one below it identifies $b$. If the prepared unit vector $w$ deviates from the prescribed ray by $\min_{s=\pm1}\|w-sv\|\le\eta$, norm preservation by $Q$ gives $|q(w)-q(v)|\le2\eta$. The same test then uses $\delta+2\eta$ in the error condition, with $\delta$ measured relative to the prepared ray.

`ARGUED` A pair of explicit axes gives equal magnitudes throughout an entire measurement plane. Take that plane as $xy$. At $c=a$ choose an axis whose projection points along $x$ and has squared length $s_a=1/[2(1-a)]$. At $c=b$ point the projection along $y$ with squared length $s_b=1/[2(1-b)]$. Both lie in $(0,1)$ since $a<1/2$ and $b<0$. Normal components $\sqrt{1-s_a}$ and $\sqrt{1-s_b}$ complete the unit axes. For any planar unit vector $(x,y,0)$ the signed readings are $q_a=a+x^2/2$ and $q_b=b+y^2/2=-a-x^2/2$, using $a+b=-1/2$. Thus any number of unsigned measurements confined to one plane admits this ambiguity, even when each new ray in the plane is chosen from previous readings.

`ARGUED` In the model that recalibrates the negative component by one left multiplication, adding the fourth body diagonal gives an error bound at arbitrary rotation angles. Add the word $(78,462,385,65)$ to the three calibration circuits. For each word measure the return chord $d_j$ on any known signed unit spinor, and put $E^2=\sum_{j=1}^4 d_j^2/4$. Write $0\le\beta\le\pi$ for the spatial rotation angle of the frame and $t=1-\cos\beta$. Then

$$
3t-\tfrac43t^2\ \le E^2\le\ 3t-t^2 .
$$

Indeed, for unit rotation axis $v$ and unit body diagonal $n_j$, put $x_j=(v\cdot n_j)^2$. Rodrigues' formula gives $n_j\cdot Rn_j=1-t(1-x_j)$, and the four-gate commutator has chord $\tfrac32\sqrt{1-(n_j\cdot Rn_j)^2}$. Expanding over the four sign directions gives $\langle x_j\rangle=1/3$ and $\langle x_j^2\rangle=(3-2\sum_i v_i^4)/9$. The range of $\sum_i v_i^4$ is $[1/3,1]$. A body-diagonal rotation axis attains the lower bound and a coordinate axis attains the upper bound. Continuity as the axis moves realizes every mean square between the bounds.

In particular, suppose the reported root mean square of the four chords is $\widehat E$ and the root mean square reporting error is at most $\delta$. Put $e=\widehat E+\delta$. If $e<\sqrt{2/3}$, then even without a small-angle prior,

$$
1-\cos\beta\le\frac{9-\sqrt{81-48e^2}}8 .
$$

The lower envelope is a concave quadratic in $t$ and takes the value $2/3$ at $t=2$. At $e=\sqrt{2/3}$ a half-turn about a body diagonal attains this root mean square. Thus at the threshold the readings admit a large frame rotation that respects the original gate composition identities. Attributing the chords to a single left frame is the calibration assumption in this inversion.

<a id="ou-native-four-word-bilateral-bound"></a>

`ARGUED` If both frames change, readings on different inputs can prevent cancellation between the two sides. For each of the four words above, measure return chords on the four signed spinors of a real orthonormal basis. Let $D$ be the root mean square of all $16$ chords. The fixed left and right frames have spatial angles $\beta_L,\beta_R\in[0,\pi]$ and act only on the negative component as above. If $D<\sqrt{2/3}$, then for $i=L,R$,

$$
1-\cos\beta_i\le\frac{9-\sqrt{81-48D^2}}8 .
$$

For noisy observations the reported root mean square plus an upper bound on the root mean square error may replace $D$, provided their sum stays below the threshold.

For word $j$ write $K_L,K_R$ for its commutator factors and put $a=\Re K_L,\ b=\Re K_R$. Each unit factor has chord at most $3/2$ from $1$, so $-1/8\le a,b\le1$. The map $q\mapsto K_L q\overline{K_R}$ has real trace $4ab$. Indeed, averaging conjugations over the quaternion basis $1,i,j,k$ cancels each imaginary component and retains the real part of the right factor. The mean squared chord on any real orthonormal basis is consequently exactly $2(1-ab)$.

In this scalar range $1-ab\ge(7/8)(1-a)$, and the inequality holds upon exchanging the sides. Write $E_i$ for the four-word root mean square with only side $i$ present. Then $D^2\ge(7/8)E_i^2$. If both real parts are nonnegative in every word, then $ab\le\min(a,b)$, so $D^2\ge E_i^2$. The preceding one-sided angle bound now applies to each side. A half-turn about a body diagonal on one side with the other side fixed attains $D=\sqrt{2/3}$.

`CERT` Why must all real parts be nonnegative below the threshold? Suppose one side has a nonpositive real part on some word. Let $x$ be the squared projection of its rotation axis $v$ on the corresponding diagonal and put $t=1-\cos\beta_i$. The commutator formula gives $|1-t(1-x)|\le1/3$. The reproducible bound below gives $E_i^2>16/21$ on this region, hence $D^2>2/3$.

Put $K=\sum_l v_l^4$. The four-diagonal average gives $E_i^2=3t-(3-K)t^2/2$. Coordinate signs can be chosen to align the chosen diagonal with $(1,1,1)$, and the axis can be written $v_l=\sqrt{x/3}+b_l$, with $\sum_l b_l=0$ and $\sum_l b_l^2=1-x$. On this plane $\sum_l b_l^4=(1-x)^2/2$ and $|\sum_l b_l^3|\le(1-x)^{3/2}/\sqrt6$, with equality in the latter bound when two components coincide. Hence

$$
K\ge \max\left\{1/3,\ x^2/3+2x(1-x)+(1-x)^2/2-\sqrt{8x(1-x)^3}/3\right\}.
$$

Start with the $(t,x)$ rectangle $[0,2]\times[0,1]$. Discard a rectangle if the range of $1-t(1-x)$ misses $[-1/3,1/3]$. On the remaining rectangles bound $K$ below by lower endpoints of its positive terms, using upper endpoints of the positive factors under the radical and rounding the square root up to a multiple of $10^{-7}$. For $2x(1-x)$ take the smaller endpoint value. Substitute the lower bound for $K$ in $E_i^2$. Concavity in $t$ leaves just the two endpoints to check. If the lower bound does not yet exceed $16/21$, bisect both coordinates. All $39$ retained terminal rectangles have lower bound greater than $16/21$.

### Recovering the Common Conjugacy Class from Traces {#frame-ou-s3-native-common-conjugacy}

`ARGUED` The two relative rotations $d,e$ share one frame and obey $e=g^{-1}dg$, so their rotation angles agree. Consider an ordered pair $(r_1,r_2)$ with common rotation angle $0<\theta<\pi/2$ and separation $0<\alpha<\pi$ between its oriented axes. The bisector and the oriented normal to the plane of the axes define a frame. When two pairs have the same $\theta$ and $\alpha$, aligning these two frame axes aligns both rotation axes at once. Thus $\theta,\alpha$ determine the common conjugacy class.

Put $c=\cos(\theta/2)$ and $s=\sin(\theta/2)$. The inner product of the two positive-scalar quaternion lifts is $b=c^2+s^2\cos\alpha\ge\cos\theta>0$. This is also the scalar part of the positive-scalar lift of the relative product $r_1^{-1}r_2$. The trace $4c^2-1$ of a single rotation and the relative-product trace $T=4b^2-1$ therefore determine $\theta$ and $\alpha$. The axis overlap is

$$
\cos\alpha=\frac{b-c^2}{s^2}.
$$

The rational loops give $c=562/625$ and $b=14302/15625$, hence $\cos\alpha=662/1187$. At fixed $\theta$, two allowed product traces $T,T'$ and their corresponding axis overlaps give the exact error gain

$$
\frac{|\cos\alpha-\cos\alpha'|}{|T-T'|}
=\frac{1}{4(b+b')s^2}\qquad (T\ne T').
$$

As $\theta\to0$, the gain is uniformly asymptotic to $1/(2\theta^2)$ because $b,b'$ tend uniformly to one. The axis overlap is a recoverable invariant whose contribution to the trace is suppressed to second order as the rotation arc shrinks.

The two traces identify all nonparallel axis pairs precisely for $0<\theta\le\pi/2$. For $\theta>\pi/2$, the value $b$ ranges over $(\cos\theta,1)$. When $0<|b|<-\cos\theta$, both signs give valid axis overlaps and the same product trace. At $\theta=2\pi/3$, for example, the overlaps $-1/6$ and $-1/2$ both give $T=-15/16$. An additional reading $T_+=\operatorname{tr}(r_1r_2)$ uses the forward product, whose lifted scalar part is $c^2-s^2\cos\alpha$. Subtracting the two product traces gives, for any $0<\theta<\pi$,

$$
\cos\alpha=\frac{T-T_+}{4\sin^2\theta}.
$$

Once the single-rotation trace gives $\theta$, this signed trace difference recovers the common conjugacy class over the full angle range.

`ARGUED` Suppose the single-rotation trace is exact and the relative-product trace has absolute error at most $\epsilon\ge0$. These two readings give an exact worst-case error for recovering the axis overlap. Set $a=c^2\in(0,1)$, $x=\cos\alpha\in[-1,1]$, $z=a+(1-a)x$, and $L=2a-1$. The single-rotation trace gives $a$, and the exact relative-product trace is $4z^2-1$ with $z\in[L,1]$. This range includes parallel axes. Restricting to nonparallel axes gives the same worst-case error by approaching the endpoints. The smallest worst-case absolute error over all estimators is

$$
R(a,\epsilon)=\frac{\min\{1,\sqrt{L^2+\epsilon/2}\}-L}{1-L}.
$$

Two candidates $z,z'$ can produce the same report exactly when $|z^2-z'^2|\le\epsilon/2$, since their trace error intervals must intersect. For each report, the midpoint of the smallest and largest compatible overlaps has worst-case error equal to half their separation. Every estimate incurs at least that much error at one of these two endpoints. It therefore suffices to find the largest separation between compatible candidates.

If $L\ge0$, write the pair as $z,z+g$ with $g\ge0$. The difference of squares $g(2z+g)$ is nondecreasing in $z$, so the lower endpoint can move down to $L$ while preserving the gap. The largest gap is attained with endpoints $L$ and $\min\{1,\sqrt{L^2+\epsilon/2}\}$. If $L<0$, take a pair with a negative endpoint $-u$ and a nonnegative endpoint. At fixed $u$, the largest gap is $u+\min\{1,\sqrt{u^2+\epsilon/2}\}$, which is nondecreasing in $u$ and hence maximal at $u=-L$. For a same-sign pair, the absolute difference of squares is at least the square of the gap, and the gap is at most $1$. Such a gap is therefore at most $\min\{1,\sqrt{\epsilon/2}\}$ and cannot exceed the largest opposite-sign gap. In both cases, dividing the largest gap in $z$ by $2(1-a)=1-L$ gives the claimed error. [Derivation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7290312912)

**Keeping only the signed trace difference.** Write $a=\cos^2(\theta/2)\in[A,B]\subset(0,1)$ and $x=\cos\alpha\in[-1,1]$. Divide the signed difference by $16$ to obtain $a(1-a)x$. Suppose the single-rotation trace has error at most $\varepsilon_s$ and each product trace has error at most $\varepsilon$. Set $\eta=\varepsilon_s/2$ and $\nu=\varepsilon/4$. Let $r_0,r_1$ be the smallest and largest values of $|a-1/2|$ on $[A,B]$. Set $m=1/4-r_1^2$ and $M=1/4-\max(r_0,r_1-\eta)^2$. For the single trace and the compressed difference, the exact minimax error in $x$ is

$$
\begin{cases}
\tfrac12\!\left(1-\dfrac{m-\nu}{M}\right), & \nu\le m,\\[4pt]
\min\!\left(1,\dfrac{\nu}{2m}\right), & \nu\ge m.
\end{cases}
$$

Two states can share a report exactly when their angle parameters differ by at most $\eta$ and their normalized differences differ by at most $\nu$. For fixed weights $q\le Q$ of the form $a(1-a)$, the widest compatible pair puts overlap one on the smaller weight and gives the other overlap $\max(-1,(q-\nu)/Q)$. When $\nu\le m$, the optimal smaller weight is $m$, paired with the largest accessible weight $M$. When $\nu\ge m$, a pair at the same angle with weight $m$ attains the bound. The midpoint of the feasible overlap range attains half the widest gap. Even with exact product traces, angle uncertainty gives positive error for the compressed difference whenever $M>m$. [Exact risk and attaining pairs](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7288409481)

Suppose the two pairs have common angles $\theta,\theta'$ with $\theta+\theta'<\pi$. Under any common registration, the separations $\eta_1,\eta_2$ between corresponding axes satisfy $\eta_1+\eta_2\ge|\alpha-\alpha'|$. Aligning the bisectors and oriented normals gives $\eta_1=\eta_2=|\alpha-\alpha'|/2$. The angular distance $\delta$ between corresponding rotations satisfies $\sin^2(\delta/4)=\sin^2((\theta-\theta')/4)+ss'\sin^2(\eta/2)$, with $s'=\sin(\theta'/2)$. This follows from the inner product of the lifts, which is at least $\cos((\theta+\theta')/2)>0$. Hence $\delta$ increases with $\eta$, and the bisector registration minimizes the larger of the two angular distances. Its minimum is

$$
4\arcsin\sqrt{\sin^2((\theta-\theta')/4)+ss'\sin^2((\alpha-\alpha')/4)}.
$$

In particular, for equal rotation angles and two fixed, distinct axis separations, the registered angular distance is of order $\theta$, while the difference of product traces is of order $\theta^2$. The same pair of loops thus gives a direct comparison between geometric displacement and its attenuation in the trace projection.

Suppose the common angle is known only to lie in an interval $0<\theta_-\le\theta\le\theta_+<\pi/2$. Write $u=\sin^2(\theta/2)\in[u_-,u_+]$ and $v=1-\cos\alpha\in[0,2]$. The single-rotation trace is $3-4u$ and the relative-product trace is $4(1-uv)^2-1$, with raw error bounds $\varepsilon_s,\varepsilon_r$, respectively. Put $\eta=\varepsilon_s/2$, $\kappa=\varepsilon_r/2$, $F(z)=(1-\sqrt{(1-z)^2+\kappa})_+$ and $M(u)=\min(u+\eta,u_+)$. With $u_0=\max(u_-,u_+-\eta)$, the exact minimax error for the axis overlap is

$$
1-\frac12\min\left\{\frac{F(2u_-)}{M(u_-)},\,\frac{F(2u_0)}{u_+}\right\}.
$$

Two models can share a report when their $u$ values differ by at most $\eta$ and their squared relative quaternion scalar parts differ by at most $\kappa$. For the model with the larger $v$ and angle parameter $u$, the least compatible $v'$ in the other model is $F(uv)/M(u)$. Monotonicity and the Lipschitz bound for $F$ let the worst difference reach $v=2$. The remaining ratio attains its minimum at an endpoint where the denominator is affine, and is nondecreasing where the denominator is constant. The two endpoints give the formula above. The midpoint of the compatible overlap extremes achieves the error bound. Two models with a shared report give the matching lower bound. Nonparallel axes can approach the same supremum.

By [@thm-ou-ch03-imported-rh], each nontrivial zero has the form $1/2+i\gamma$. Use the Cayley calibration $u(\gamma)=1/(4\gamma^2+1)$ on the height window $[H,rH]$ with $r>1$. Let $\varepsilon_s=A/H^2$ and $\varepsilon_r=B/H^2$. As $H$ increases, the expression tends to

$$
1-\frac{(1/(2r^2)-B/4)_+}{2\min(1/(4r^2)+A/2,\,1/4)}.
$$

The limit is the same when the heights are restricted to actual zeros in the window and the axes remain continuously preparable. The zero count makes the scaled height grid dense in the limit. Approaching the two heights from the feasible side and recomputing the smaller axis difference at their actual calibrated values preserves both trace error bounds. [Exact interval, matching pair, and zero-window limit](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287992745)

### From one directed axis to a common change of frame {#ou-body-holonomy-common-frame}

`MODEL / ARGUED` When two routes show the same elapsed time, how can we tell whether their full transports differ only by the choice of frame? Use the one-join route $AKD$ and the two-join route $ABCD$ from the waist construction, both returning along $DA$. Choose a temporary identity in any fixed AXIOM-Ω carrier and write its ternary operation as $xy^{-1}z$. Noncommutativity guarantees some $g^2\ne1$, since if every element were its own inverse, inverting any product would give commutativity. Along the short route use successive left multiplications by $g,g^{-1}$ or by $g,g$, and label the long route and the return with identities. For every starting state $x$, symmetry and invariance of fidelity under both translations give $\kappa(x,gx)=\kappa(x,g^{-1}x)$. Yet in the second installation the short route takes $x$ to $g^2x$. By separation its fidelity to the long-route endpoint is strictly below one. The carrier and all the geometric clocks are common to both installations.

Even if the endpoints give the same reading against a common reference, a single directed axis can miss a difference. Take the native rotors $g=(1+i+j+k)/2$, $b=(1+i+j-k)/2$, $c=(1+i-j+k)/2$, and $d=(1-i-j+k)/2$. In edge order $AK,KD,AB,BC,CD,AD$, assign $(g,g,g,b,c,g)$ in the first installation and replace only the first entry by $d$ in the second. Later crossings multiply on the left. Use the signed spinor fidelity $\kappa(x,y)=(1+x\cdot y)/2$. Each edge gives fidelity $3/4$ between its input and output for every input state, and each route gives fidelity $3/4$ to the direct reference. All four outbound transports send probe $i$ to $k$. With a transverse probe $j$, both routes in the first installation give $i$, while those in the second give $-i$ and $i$. The commutator of the two fundamental loops is respectively $1$ and $-i$, giving the identity and a half-turn in three dimensions. Changing the vertex frames only conjugates the two loops together at their common base, so this difference persists. Conversely, align the frames along a spanning tree. Each remaining edge is then determined by the fundamental loop it closes. A consistent group-valued change of frame therefore exists exactly when the two sets of fundamental loops are simultaneously conjugate at the base. When the frame at each vertex may be any unit quaternion, the three signed half-traces from Chapter 2, $(\operatorname{Re}U,\operatorname{Re}V,\operatorname{Re}(UV^{-1}))$, decide this test for two loops. They determine the Gram matrix of the two imaginary vectors. The vectors span at most a plane, and an isometry between their spans extends to a proper three-dimensional rotation. The loop pairs $(g,g)$ and $(d,g)$ agree at $1/2$ on the first two half-traces, while their third readings are $1$ and $0$, respectively. Reading each loop alone misses the difference, and the relative-product reading detects it. The edge labels here specify an additional transport law. [The three half-traces in Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1) [Mother-law derivation and rational check of the native labels](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344604755)

### Optimal Common Registration Near a Half-Turn {#frame-ou-s3-native-full-angle-registration}

`ARGUED` When $\theta+\theta'$ exceeds $\pi$, the quaternion lifts of corresponding rotations can have a negative inner product. The rotation distance uses the absolute value of that product. Let the two ordered pairs still have common angles $\theta,\theta'\in(0,\pi]$ and oriented axis separations $\alpha,\alpha'\in(0,\pi)$. A half-turn axis can be given either orientation. Put $a=\cos(\theta/2)\cos(\theta'/2)$, $b=\sin(\theta/2)\sin(\theta'/2)$ and $\gamma=|\alpha+\alpha'-\pi|$. The smallest possible maximum rotation distance under a common registration is $2\arccos(\max(m_{\mathrm{same}},m_{\mathrm{mixed}}))$, where

$$
\begin{aligned}
m_{\mathrm{same}}&=a+b\cos(|\alpha-\alpha'|/2),\\
m_{\mathrm{mixed}}&=
\begin{cases}
b-a, & a\ge b\sin^2(\gamma/2),\\
b\cos(\gamma/2)\sqrt{1-\dfrac{a^2}{b^2\sin^2(\gamma/2)}},
& a<b\sin^2(\gamma/2).
\end{cases}
\end{aligned}
$$

Let $u_i$ and $v_i$ be the axes in the first and second pairs, and write $U$ for their common registration. Minimizing the larger rotation distance amounts to maximizing the smaller of the two absolute quaternion inner products $\min_i|a+b\,u_i\cdot Uv_i|$. Each absolute value is the greater of its two signed values. We can fix the two signs, maximize over registrations, and then compare the four sign choices.

With two positive signs, aligning the bisectors attains $m_{\mathrm{same}}$. With two negative signs, reversing both axes in the second pair preserves their separation $\alpha'$. This gives the same cosine term with offset $-a$, yielding a value at most $m_{\mathrm{same}}$. With one negative sign, reverse only its corresponding axis, giving a separation of $\pi-\alpha'$. Let $t,s$ be the resulting axis mismatches for the negative and positive terms. The spherical triangle inequality gives $t+s\ge\gamma$. Placing both axis pairs on the same oriented great circle realizes any nonnegative split with $t+s=\gamma$. If the sum is larger, there is a split on this boundary with both mismatches weakly decreased. It therefore suffices to maximize

$$
\min\{ -a+b\cos t,\ a+b\cos(\gamma-t)\},
\qquad 0\le t\le\gamma .
$$

The first term decreases and the second increases. If $a\ge b\sin^2(\gamma/2)$, the first term is already at most the second at $t=0$, and the maximum is $b-a$. Otherwise the terms meet at the maximum, where $\sin(\gamma/2-t)=a/(b\sin(\gamma/2))$. Substitution into the first term gives the second case above. Exchanging the negative and positive labels leaves the maximum unchanged.

For example, take $2\arccos(1/5)$ as the common angle in both pairs, with axis separations $\pi/3$ and $2\pi/3$. Then $m_{\mathrm{same}}=(1+12\sqrt3)/25$ and $m_{\mathrm{mixed}}=23/25$, so the optimal maximum distance is $2\arccos(23/25)$. When the two common angles sum to less than $\pi$, $a>b$ gives a negative mixed-sign score, and the formula recovers the bisector registration.

If either common angle is a half-turn, $a=0$. Reversing either axis in that pair exchanges the two scores and preserves the optimal distance. When $\theta=\theta'=\pi$, the distance reduces to $\min\{|\alpha-\alpha'|,|\alpha+\alpha'-\pi|\}$. The common conjugacy class of an ordered pair of half-turns therefore retains only the smaller angle between the unoriented axes.

### Reading both product traces {#frame-ou-s3-native-two-product-traces}

`ARGUED` Put $u=\sin^2(\theta/2)$, $x=\cos\alpha$ and $h=ux$. The relative and forward product traces are $T_\pm=4(1-u\pm h)^2-1$. If $0<u_-\le u\le u_+<1/2$ and each product trace has absolute error $\varepsilon$, the exact minimax error for $x$ is

$$
\min\!\left\{1,\frac{\varepsilon}{8u_-(1-u_-)}\right\}.
$$

Factoring the trace differences at the midpoints of two model states gives a weighted bound for $\Delta h-(\bar h/\bar u)\Delta u$. Recovering the ratio $h/u$ introduces the harmonic mean of the two angle parameters in the denominator. Its product with $1-\bar u$ is at least $u_-(1-u_-)$, yielding the global bound. At $u=u_-$, opposite axis overlaps can share the midpoint of both product traces, and their single-rotation traces agree exactly. This gives the same worst-case error with an exact angle calibration. Using the zero locations from [@thm-ou-ch03-imported-rh], calibrate $u(\gamma)$ to the actual zeros in $[H,rH]$ and set $\varepsilon=B_0/H^2$. The error tends to $\min(1,B_0r^2/2)$. The attaining pair uses just the common calibrated angle of the largest actual ordinate in the window. [Matching pair and actual-zero limit](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7288125390)

For general $0<\theta<\pi$, write $a=\cos^2(\theta/2)\in[A,B]\subset(0,1)$. The two exact product traces give $ah$ and $a^2+h^2$. They determine the sign of $h$ and the unordered pair $\{a,|h|\}$. If $a$ and $p=|h|$ both belong to the allowed interval and $a+p\le1$, interchanging them gives a second candidate, with absolute axis overlap changing from $p/(1-a)$ to $a/(1-p)$. If a single-rotation trace has error bound $\varepsilon_s$, the two candidates can share a report only if $|p-a|\le\varepsilon_s/2$. Use $\varepsilon_s=+\infty$ when only the product traces are read. When $A\ge1/2$ the error is zero. When $A<1/2$, the largest ambiguity occurs at $a=A$ and

$$
p_*=\min\!\left(B,A+\varepsilon_s/2,1-\sqrt{A(1-A)}\right),
$$

giving exact minimax error $\tfrac12[p_* /(1-A)-A/(1-p_*)]$. Holding $p-a$ fixed makes the overlap gap decrease with $a$. At $a=A$, a one-variable stationary point and the interval endpoints determine the largest gap. [Interchange ambiguity and midpoint witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7288254371)

## What can squared traces of bilateral gates recover? {#ou-native-bilateral-squared-trace}

`MODEL / ARGUED` Two routes can share endpoints and clock duration while carrying different transports in the same oriented frame. Write the calibrated map as $T(x)=a x\bar b$ for unit quaternions $a,b$. Use the bilateral gates of *Quantum Geometry* `38.18, $G_{\sigma,\tau}(x)=u_\sigma x\bar u_\tau$, where $u_\sigma=(1,\sigma_1,\sigma_2,\sigma_3)/2$. Expansion on the quaternion basis shows that only the scalar term on each side contributes to the trace, so $\operatorname{tr}(G_{\sigma,\tau}T)=4\operatorname{Re}(u_\sigma a)\operatorname{Re}(u_\tau b)$.

Put $K_{\sigma,\tau}=(\operatorname{tr}(G_{\sigma,\tau}T)/4)^2$ and $v_\sigma=\bar u_\sigma$. Since $\sum_\sigma v_\sigma v_\sigma^{\mathsf T}=2I$, halving the row and column sums gives the eight readings $f_\sigma(a)=(v_\sigma\cdot a)^2$ on each side. On one side six Walsh coefficients give the six pairwise coordinate products. With at least three nonzero coordinates, $a_i^2=(a_i a_j)(a_i a_k)/(a_j a_k)$ recovers the ray. With exactly two, their locations and signed product are fixed and their squares can be exchanged. With one, all four coordinate axes give the same readings. In particular, the identity and $x\mapsto i x\bar i$ both fix $1$ and give identical squared-trace tables.

Take a second exposure after appending one known gate. Use the same factor $u=(1,1,1,1)/2$ on both sides, so each side is multiplied by the orthogonal matrix $H=L_u$, whose entries all have magnitude $1/2$. To compare one pair of candidates $a,a'$, put $X=aa^{\mathsf T}-a'a'^{\mathsf T}$. Let $E$ be the sum of the mean squared marginal discrepancies in the two exposures. Orthogonality of the six Walsh characters gives
$$
8E=\|\operatorname{off}X\|_F^2+\|\operatorname{off}(HXH^{\mathsf T})\|_F^2 .
$$
Here $\operatorname{off}$ retains only off-diagonal entries. Let $D$ be the traceless diagonal subspace. Since $H_{ij}^2=1/4$, $D$ and $H^{\mathsf T}DH$ are orthogonal. The two removed diagonal projections thus account for at most $\|X\|_F^2$, giving
$$
\|X\|_F^2\le8E\le2\|X\|_F^2 .
$$
The pair $a=1,a'=i$ attains the lower bound. The pair $a=(1,1,1,1)/2$, $a'=(1,1,-1,-1)/2$ attains the upper bound because their squared coordinates agree both before and after multiplication by $H$.

Two exposures recover both factor rays and determine the map up to its overall sign. A registered signed endpoint $Tq=q'$ with $q\ne0$ determines that sign. Alternatively, retain one signed reading at an address maximizing the absolute trace in the first table. The mean square of the raw signed traces over all addresses is one, so the two sign candidates at that address differ by at least two. The identity map attains this uniform lower bound.

For a schedule in which actual positive zeros choose the six prime address bits, use the [depth-one gate frequencies](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words). That estimate uses the frozen classical RH, prime phase smoothing and cutoff remainder control. At height $T$, the labeled frequencies $P_T$ counted with analytic multiplicity satisfy $|64P_T-1|\le\varepsilon_T=O(1/\log T)$. At sufficiently large heights every address occurs, so the labels give the original row and column marginals. If the same squared marginal discrepancies in the two exposures are averaged with the schedule frequencies, each summand is nonnegative. The resulting energy obeys $(1-\varepsilon_T)E\le E_T\le(1+\varepsilon_T)E$. Quaternion recovery uses the common frame, and the zero frequencies supply the arithmetic schedule.

### A sharp bound of six adaptive supplemental readings {#ou-native-six-adaptive-squared-traces}

Six more native bilateral squared traces suffice to complete the original table of 64. Choose a largest right marginal $m_b=(v_\tau\cdot b)^2\ge1/4$. Hold that probe fixed on the right and use three distinct coordinate axes on the left. Each new reading is $m_b a_i^2$. Dividing by $m_b$ gives three coordinate squares, and the unit norm gives the fourth. Use a largest left marginal to make the three corresponding measurements on the right. The original off-diagonal entries and the recovered diagonals give both ray projectors. The axes and the original probes are Hurwitz units obtainable by composing native trigrams.

Even with adaptive choices, six is the minimum in the worst case when the probe choices and ray reconstruction use the initial table and earlier squared traces alone. Take a coordinate ray on each side. All sixteen pairs share the same initial table. On the four-by-four table of candidates, a probe using an axis tests a row, a column or one cell, and a pair of flat probes gives a constant. Follow a zero-response branch whenever it exists. If all surviving candidates give the same nonzero response, keep them all. After removing $r$ rows, $c$ columns and $k$ individual cells, with $r,c\le3$, at least $(4-r)(4-c)-k\ge7-r-c-k$ candidates survive. After five measurements at least two remain. A known signed endpoint or an additional signed reading still determines the overall sign.

Suppose the absolute error of every normalized squared trace is at most $\eta<1/16$. A half-row or half-column sum from the initial table has error at most $4\eta$, so the largest measured marginal satisfies $\widehat m\ge1/4-4\eta$. Write $\widehat k$ for the new axis reading. Since $k=ma_i^2$ and $a_i^2\le1$, each directly recovered coordinate square satisfies
$$
\left|\frac{\widehat k}{\widehat m}-a_i^2\right|\le
\frac{5\eta}{1/4-4\eta}.
$$
The same bound holds on the right, and the fourth square inferred from unit norm has at most three times this error.

For the six-prime schedule, estimate the original 64 readings separately by address, then assign the six supplemental gates to six distinct addresses in a second exposure. When both exposures have the depth-one frequency coverage above, every required address occurs at a sufficiently large cutoff. Averaging within each address preserves the displayed error bound. The frozen classical RH and the book's smoothing and remainder estimates supply address coverage. The measurement count and stability bound follow from the finite calibrated transport model.

### Calibration error at a signed endpoint {#ou-native-squared-trace-endpoint-error}

In the registered frame, let $q,q'$ be the reported signed unit endpoints and put $W(x)=\overline{q'}xq$. For $T(x)=ax\bar b$, the endpoint residual $\|Tq-q'\|$ equals $\|b-Wa\|$ because $Tq-q'=q'(Wa-b)\bar b$. Exact endpoints give $b=Wa$. If two pairs of factor rays give the same initial squared table, then both $X=aa^{\mathsf T}-cc^{\mathsf T}$ and $WXW^{\mathsf T}$ are diagonal. For $X\ne0$, trace zero and rank at most two force $X=\lambda(E_{ii}-E_{jj})$, where $E_{ii}=e_i e_i^{\mathsf T}$. The two distinct nonzero eigenvalues of the right-hand matrix have eigenlines $We_i,We_j$, so both must be coordinate axes.

Write $\gamma_W=\min_{i<j}\|\operatorname{off}(W(E_{ii}-E_{jj})W^{\mathsf T})\|_F$. When $W$ sends at most one input axis to a coordinate axis, $\gamma_W>0$ and exact endpoints and the initial table determine the signed transport. If $r$ input axes have coordinate-axis images, the minimum worst-case number of native supplemental measurements is $\max(0,r-1)$. The $r$ coordinate candidates share one initial table, and each native measurement picks out at most one of them. Testing left axes one by one reduces that list to a single candidate. A ray with exactly two nonzero coordinates has at most one rival, formed by exchanging the coordinate squares. This ambiguity occurs only when both support axes map to coordinate axes. A single left axis distinguishes the two, using a positive right marginal from the initial table for normalization.

For candidate transports $T(x)=ax\bar b$ and $S(x)=cx\bar d$, let $\rho=\|Tq-q'\|+\|Sq-q'\|$ be the sum of their endpoint residuals. Write $s=\|\operatorname{off}(aa^{\mathsf T}-cc^{\mathsf T})\|_F$ and $t=\|\operatorname{off}(bb^{\mathsf T}-dd^{\mathsf T})\|_F$, which the marginal differences in the initial table determine. The inequality $\|uu^{\mathsf T}-vv^{\mathsf T}\|_F\le\sqrt2\|u-v\|$ for unit vectors gives $\|\operatorname{off}(WXW^{\mathsf T})\|_F\le t+\sqrt2\rho$. For $\gamma_W>0$,
$$
\|X\|_F\le\sqrt3\,s+\frac{\sqrt2}{\gamma_W}(t+\sqrt3\,s+\sqrt2\rho),
\qquad
\|T-S\|_F\le2\|X\|_F+2\rho .
$$
Choose the two largest diagonal magnitudes of $X$ and set $D_0=(X_{ii}-X_{jj})(E_{ii}-E_{jj})/2$. On two orthonormal vectors in the kernel of $X$, the squared norms of the diagonal part sum to at most $s^2$ and at least the sum of its two smallest squared entries. Trace zero now gives $\|X-D_0\|_F\le\sqrt3s$. Applying $W$ to $D_0$ and using $\gamma_W$ gives the first bound. For the second, replace the right factors by $Wa,Wc$. These replacements cost at most $2\rho$ in total. The bilateral trace identity gives exactly $2\|X\|_F$ for the distance between the resulting transports.

If the two initial tables differ entrywise by at most $\epsilon$, the half-row and half-column sums differ by at most $4\epsilon$, and Walsh orthogonality gives $s,t\le8\sqrt2\,\epsilon$. With exact endpoints, a coordinate pair minimizing $\gamma_W$ gives $s=0,t=\gamma_W$, a transport distance $2\sqrt2$, and a root-mean-square discrepancy of $\gamma_W/(8\sqrt2)$ over the normalized squared table. Thus inverse error amplification can reach $32/\gamma_W$ as a calibration approaches $\gamma_W=0$. For the two transport signs associated with one pair of factor rays, the squared endpoint residuals sum to $4$. A common residual limit below $\sqrt2$ admits at most one sign, and orthogonal endpoints attain the threshold. These bounds use the finite model in one frame. The frozen classical RH, smoothing and remainder estimates supply six-prime address coverage.

### First-order correction of six-prime frequencies {#ou-native-prime-frequency-calibration}

An instrument that keeps a weighted moment for each address can correct the table frequency bias using the prime terms. Sample positive zero ordinates $0<\gamma\le H$ uniformly by analytic multiplicity, with total multiplicity $N(H)$. Use the [independent phase offsets in D.8](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-repeated-arc-parity). At each $p\in\{2,3,5,7,11,13\}$, add an independent offset of circle density $1+\cos(2\pi v)$ to $\gamma\log p/(2\pi)$, then take the cosine sign. Conditional on $\gamma$, the probability of address $\omega=(\omega_p)_p$ is
$$
2^{-6}\prod_p\left(1+\frac{2}{\pi}\omega_p\cos(\gamma\log p)\right).
$$
Integrating the density on the two half-circles and multiplying gives this identity. Expanding the product labels frequencies by prime exponents $m_p\in\{-1,0,1\}$. One nonzero exponent gives $\pm\log p$. With several nonzero exponents, unique factorization gives a nonzero logarithm of a rational that is neither a prime power nor the reciprocal of one. The frozen classical RH converts the [sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) into a phase average. With $L_H=H/(2\pi N(H))$, the mean of $\cos(\gamma\log p)$ is $-L_H\log p/\sqrt p$ with remainder $O(\log^2(3H)/N(H))$. Each mixed term has only a remainder of the same order. Hence the address probability $P_H$ satisfies
$$
64P_H(\omega)=w_\omega+O\!\left(\frac{\log^2(3H)}{N(H)}\right),\qquad
w_\omega=1-\sum_p\omega_p\beta_p,\qquad
\beta_p=\frac{2L_H}{\pi}\frac{\log p}{\sqrt p}.
$$
The remainder is uniform over addresses. For large enough $H$, $w_\omega\ge1/2$. Suppose the recorded $Y_\omega$ measures the weighted moment $64P_H(\omega)K_\omega$ with entrywise error at most $\eta$, and put $R_H=\max_\omega|64P_H(\omega)-w_\omega|$. Since $0\le K_\omega\le1$, dividing each entry by $w_\omega$ gives a squared trace to within $2(\eta+R_H)$. Two candidate tables that meet this corrected error budget differ by at most $4(\eta+R_H)$. Using that value as $\epsilon$ in the preceding section propagates the arithmetic cutoff and recording errors to the endpoint recovery bound. When the instrument records per-address counts and conditional means separately, the conditional mean gives the squared trace at that address directly.

For the identity transport the squared trace is $1/16$ at every address. Taking half-row sums from the uncorrected weighted moments with no recording error gives Walsh coefficient $-\beta_p/4+O(R_H)$ for each left prime sign $\omega_p$. Half-column sums give the corresponding right coefficients. The uncorrected readings therefore have a bias of order $1/\log H$. The corrected arithmetic error is $O(\log^2(3H)/N(H))$ and enters the finite quaternion bound in the same calibrated frame.

### Finite-sample bounds for complementary addresses {#ou-native-paired-sample-bound}

Each independent trial draws one zero and its six offsets to obtain address $A$, then separately prepares $A$ and $-A$ on the same registered transport. Write $Q_\omega=P_H(\omega)+P_H(-\omega)$ for the probability that a trial visits address $\omega$. Equal-weight pairing multiplies each Walsh character by $(1+(-1)^{|S|})/2$ and cancels all the one-prime main terms from the preceding section. Consequently
$$
B_H=\max_\omega|32Q_\omega-1|=O\!\left(\frac{\log^2(3H)}{N(H)}\right).
$$
The arithmetic input is the frozen classical RH and the same sharp-cutoff Landau remainder. Put $Q_*=\min_\omega Q_\omega$. For $B_H<1$, we have $Q_*\ge(1-B_H)/32$.

Suppose trials are independent given their addresses, with readouts in $[0,1]$ and conditional mean equal to the normalized squared trace $K_\omega$ at each address. The two readouts within a trial may be correlated. After $n$ trials, compute a separate conditional sample mean $\widehat K_\omega$ for each address. The visit count $M_\omega$ has law $\operatorname{Bin}(n,Q_\omega)$. Given the addresses, readouts at that address are independent across trials. Including unvisited addresses, Hoeffding's inequality and the binomial moment formula give
$$
\Pr\bigl(\text{an address is missing or an entry error exceeds }\varepsilon\bigr)
\le128\left[1-Q_*(1-e^{-2\varepsilon^2})\right]^n .
$$
For one address, the conditional failure probability is bounded by $2e^{-2M_\omega\varepsilon^2}$, including $M_\omega=0$. Average over the count and sum over 64 addresses. Thus $n\ge\log(128/\alpha)/[Q_*(1-e^{-2\varepsilon^2})]$ suffices for failure probability at most $\alpha$. Each trial uses two preparations. The frequency law controls visit counts, and the conditional means target $K_\omega$. Two candidate tables fitting the estimates to entrywise accuracy $\varepsilon$ differ by at most $2\varepsilon$, so the preceding signed endpoint bound controls the transport error.

With conditionally independent Bernoulli readouts at each address, the trial count can grow as $\gamma_W^{-2}$ when the calibration gap is small. Take exact endpoint frames $W$ tending to the identity and the coordinate pair attaining the positive minimum $\gamma_W$. The transports have distance $2\sqrt2$, with $\sum_\omega(K_\omega-K'_\omega)^2=\gamma_W^2/2$. Near the identity both tables have entries in $[1/32,1/8]$. The relative entropy of the two Bernoulli laws at one address is at most $(256/7)(K_\omega-K'_\omega)^2$ by $\log x\le x-1$. Apply the entropy chain rule to the recorded address and both outcomes. The per-trial relative entropy is at most $4(1+B_H)\gamma_W^2/7$. A test that succeeds with probability at least $3/4$ under each transport requires total variation distance at least $1/2$ between the two $n$-trial laws. Pinsker's inequality then gives $n\ge7/[8(1+B_H)\gamma_W^2]$. For fixed confidence and an address coverage lower bound, the upper estimate has the same inverse-square order when the entrywise precision is a sufficiently small fixed multiple of $\gamma_W$.

### First-order directions and second-order loss of the calibration gap {#ou-native-gap-directional-order}

Let the orthogonal calibration curve be $W(h)=I+hA+h^2 C+o(h^2)$ as $h$ tends to zero. Orthogonality makes both $A$ and $B=C-A^2/2$ skew-symmetric. Put $D_{ij}=E_{ii}-E_{jj}$ and $r_i=\sum_k A_{ik}^2$. The first-order off-diagonal term of $W(h)D_{ij}W(h)^{\mathsf T}$ is $h[A,D_{ij}]$, with
$$
c_{ij}^2=\|[A,D_{ij}]\|_F^2
=2(r_i+r_j)+4 A_{ij}^2,\qquad
\lim_{h\to0}\frac{\gamma_{W(h)}}{|h|}=\min_{i<j}c_{ij}.
$$
The $i,j$ entry has a diagonal difference of $2$, and the other entries incident to either index have differences of absolute value $1$. Each off-diagonal entry counts twice in the squared Frobenius norm. The first-order gap vanishes exactly when two coordinate axes satisfy $Ae_i=Ae_j=0$.

At fixed $\|A\|_F$, the greatest first-order gap coefficient is $2\|A\|_F/\sqrt3$. The six $c_{ij}^2$ sum to $8\|A\|_F^2$, so their minimum is at most their mean. If all six are equal, comparing complementary pairs gives $A_{ij}^2=A_{kl}^2$ because $r_i+r_j-r_k-r_l=2(A_{ij}^2-A_{kl}^2)$. The four row sums of squares then agree, so all six $A_{ij}^2$ must agree. That condition also attains the upper bound. Left multiplication by the pure imaginary quaternion $i+j+k$ gives an attaining velocity.

When $A\ne0$ and the first-order gap vanishes, $A$ rotates only the remaining coordinate plane. For the unique stationary pair $i,j$, the commutation relation $[A,D_{ij}]=0$ leaves only $[B,D_{ij}]$ at second order. Thus
$$
\lim_{h\to0}\frac{\gamma_{W(h)}}{h^2}=\|[B,D_{ij}]\|_F.
$$
If this limit is positive, the paired Bernoulli model requires $\Theta(h^{-4})$ trials at fixed confidence and with visitation probabilities bounded below. This applies the preceding sample bounds to the minimizing coordinate pair. For example, let $u_h=(1-h^2+2hi)/(1+h^2)$ and $W(h)(x)=u_hu_{h^2}\,x\,u_h\overline{u_{h^2}}$. The two coordinate-plane angles are $4\arctan h$ and $4\arctan h^2$, giving $\gamma_{W(h)}\sim8\sqrt2\,h^2$. This curve comes from signed rational endpoints. The quaternion calibration controls the order of rotation, and the frozen classical RH and sharp-cutoff remainder supply six-prime address coverage.

### Gap orders along analytic calibration curves {#ou-native-gap-analytic-orders}

Let $W$ be a real-analytic orthogonal calibration curve with $W(0)=I$. Write $v_i(h)=(I-E_{ii})W(h)e_i$ for the off-axis part of column $i$ and let $k_i$ be its order of vanishing, with $k_i=\infty$ when it vanishes identically. Unit norm gives $1-W_{ii}=\|v_i\|^2/(1+W_{ii})$, so the axial change starts at least twice as late as the off-axis change. For a pair of indices with $k=\min(k_i,k_j)<\infty$, let $a,b$ be the two off-axis coefficients of $h^k$, with at least one nonzero. Column orthogonality gives $a_j+b_i=0$. Subtracting the column projectors gives the leading off-diagonal coefficient $e_i a^{\mathsf T}+a e_i^{\mathsf T}-e_j b^{\mathsf T}-b e_j^{\mathsf T}$, whose squared Frobenius norm is
$$
2(\|a\|^2+\|b\|^2)-4a_j b_i
=2(\|a\|^2+\|b\|^2)+4a_j^2>0 .
$$
The gap for that coordinate pair therefore has order exactly $k$. If at most one column stays on its axis, the total gap has order $m$ equal to the second largest of the four $k_i$. Its leading coefficient is the smallest positive coefficient among the pairs of order $m$. If two columns stay on their axes, the gap vanishes identically.

For rotations through $\theta,\phi$ on two orthogonal coordinate planes, put $x=|\sin(2\theta)|$ and $y=|\sin(2\phi)|$. Within one plane the projector difference gives squared gap $2x^2$ or $2y^2$. Across planes, the two off-diagonal parts are orthogonal and have total square $(x^2+y^2)/2$. Thus
$$
\gamma_W^2=\min\{2x^2,\,2y^2,\,(x^2+y^2)/2\}.
$$
For $x,y>0$, a cross-plane pair attains the minimum exactly when $\max(x,y)\le\sqrt3\min(x,y)$. In the preceding rational quaternion curve, replacing the second parameter $h^2$ by $h^m$ gives angles $4\arctan h$ and $4\arctan(h^m)$. Every integer $m\ge2$ then gives $\gamma_W\sim8\sqrt2\,|h|^m$ with the same nonzero first-order velocity at the identity. The case $m=1$ gives $\gamma_W\sim8|h|$. At fixed confidence and with visitation probabilities bounded below, the minimizing coordinate pair requires $\Theta(|h|^{-2m})$ paired Bernoulli trials. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) locates the zeros used in sampling. The depth-one frequency estimate gives six-prime address coverage, and the quaternion calibration determines the gap order and leading coefficient.

### Transporting probes and reinstalling the native register {#ou-native-square-table-frame-covariance}

For orthogonal $U,V$, under the factor-coordinate change $a'=Ua$, $b'=Vb$, the signed endpoint equation $b=Wa$ takes the form $b'=W'a'$ with $W'=VWU^{\mathsf T}$. Carrying the probes to $Uv_\sigma,Vv_\tau$ preserves every squared trace. Computing the off-diagonal part relative to the carried axes also preserves the gap, since both the column-projector difference and the off-diagonal projection are conjugated by $V$, which preserves the Frobenius norm.

If the new frame receives the standard eight flat probes, the factor-coordinate changes preserving squared-trace equivalence for all factor pairs are precisely independent signed coordinate permutations on the two sides. The original table gives necessity. The four coordinate rays on one side share a marginal record, and any other marginal record has at most two rays. Hold the other factor fixed and apply the same change to the four coordinate rays. If their images remain equivalent, the four distinct image rays must again be the coordinate rays. Apply the argument to the other side to obtain both necessary restrictions. Conversely, signed coordinate permutations permute the eight flat probe rays, so they only permute rows and columns of the table and preserve $\gamma_W$ computed with the standard axes.

A rational example shows how reinstalling the probes changes the observation at a common signed endpoint. Let $T(x)=x$ and $S(x)=ix\bar i$, both sending $1$ to $1$. In the original frame both factor pairs are coordinate rays, so all entries of their squared tables are $1/16$, and the gap at $W=I$ is zero. Let $r=(1+2i+2j+4k)/5$ and conjugate both transports by the frame change $P(x)=x\bar r$. The factors become $a'=a,\ b'=r b\bar r$, the common signed endpoint becomes $\bar r$, and its calibration matrix becomes $W'=C_r$, where $C_r(x)=rx\bar r$. The real axis is the sole coordinate axis sent to a coordinate axis by $C_r$, and
$$
C_r(i)=(-15i+16j+12k)/25,\qquad \gamma_{C_r}^2=288/625 .
$$
After reinstalling the register, the right probe $(1+i+j+k)/2$ gives table entry $169/10000$ for the transformed $S$ and $1/16$ for $T$. The signed endpoint and operators have moved together in the coordinate change. The reinstalled probes change their squared-trace equivalence. The finite quaternion calculation determines this difference. For samples from the zeros located by the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), six-prime address coverage follows from the depth-one frequency estimate.

### The relabeling gap for unpaired prime main terms {#ou-native-prime-relabeling-gap}

For the original six-prime schedule, put $c_p=\log p/\sqrt p$ and $C(\omega)=\sum_p c_p\omega_p$, so the frequency weight is $w_\omega=1-(2L_H/\pi)C(\omega)$. Let $F$ be the projective address permutation induced by independent signed coordinate permutations on the two factors. On one side, the three prime signs are the characters $\chi_{0i}=s_0s_i$, where the four $s_i$ are the coordinate signs of a flat probe. A signed coordinate permutation maps each edge character $\chi_{ij}=s_is_j$ to another edge character with a possible sign.

Moving the real axis changes the three edges incident to it into the three incident to a different axis. The sets share exactly one edge, so the difference contains at least four distinct Walsh coefficients of absolute value at least $\min_p c_p$. Taking the uniform mean square and bounding its square root by the maximum norm gives $\|C-C\circ F^{-1}\|_\infty\ge2\min_p c_p$. The other factor uses its own nonconstant characters and cannot cancel these four.

When the real axis is preserved, the relabeling only permutes and flips the three prime signs on each side. The maximum norm is then the sum of the six absolute coefficient differences. In prime order the six $c_p$ lie in millionth-wide intervals with left endpoints $490129,634284,719762,735484,722992,711388$ in units of a millionth. To certify them, put $z=(p-1)/(p+1)$, take the first 64 terms of $\log p=2\sum_{j\ge0}z^{2j+1}/(2j+1)$, and bound its tail by $2z^{129}/[129(1-z^2)]$. Rational bounds verified by squaring enclose $\sqrt p$.

The coefficients are positive and distinct, so only the identity address relabeling preserves $C$. Flipping a sign gives maximum-norm discrepancy at least $2\min_p c_p$. A nontrivial permutation without sign changes moves at least two coordinates, each by at least the smallest same-side coefficient gap $c_{11}-c_{13}$. Swapping the two right primes $11,13$ attains this bound. Thus the smallest nonzero separation of the unpaired main terms is
$$
\min_{F\ne I}\|C-C\circ F^{-1}\|_\infty=2(c_{11}-c_{13}) .
$$
For the actual unpaired frequencies normalized by $64$, the minimum differs from $(4L_H/\pi)(c_{11}-c_{13})$ by at most $2R_H$, since each frequency table has remainder at most $R_H$. The finite six-prime phase expansion above uses frozen classical RH and the sharp-cutoff Landau estimate to give $R_H=O(\log^2(3H)/N(H))=o(L_H)$. [First-order correction of six-prime frequencies](#ou-native-prime-frequency-calibration) Thus for large enough $H$ the actual frequencies also admit only the identity address relabeling. The prime order and offset scheme here are fixed.

### Trial counts for distinguishing unpaired prime relabelings {#ou-native-prime-relabeling-trial-count}

Each independent draw records one unpaired address. Use the known $P_H$ and its relabeling $P_H\circ F^{-1}$ as the two candidate distributions. Write $\lambda_H=2L_H/\pi$, $\Delta=c_{11}-c_{13}$, and define
$$
I_F=64^{-1}\sum_{\omega}\bigl(C(\omega)-C(F^{-1}\omega)\bigr)^2,
\qquad \min_{F\ne I}I_F=2\Delta^2.
$$
Uniform Walsh orthogonality expresses $I_F$ as a sum of squared coefficient differences. Moving the real axis gives at least four unmatched coefficients of magnitude at least $\min_p c_p$. A sign reversal gives a difference of magnitude at least $2\min_p c_p$. Each remaining nontrivial permutation moves at least two coefficients, each by at least $\Delta$. The right-hand swap of $11,13$ attains the lower bound. A common permutation reduces any two different relabelings to this relative comparison.

The six-prime correction gives $64P_H=1-\lambda_H C+o(\lambda_H)$ uniformly on the finite address set. The single-draw log likelihood ratio is the logarithm of the ratio of the two candidate probabilities. Taylor expansion gives means $\pm\lambda_H^2 I_F/2+o(\lambda_H^2)$ under the two respective candidates and variance $\lambda_H^2 I_F+o(\lambda_H^2)$. The linear term in the mean cancels because each law sums to one, and the quadratic term uses the squared difference around the uniform probability $1/64$. Each increment is $O(\lambda_H)$, so when $n\lambda_H^2\to a>0$, the independent sum converges under the two candidates to normals with means $\pm aI_F/2$ and variance $aI_F$. The likelihood-ratio test at threshold zero has limiting success $\Phi(\sqrt{aI_F}/2)$ under both, where $\Phi$ is the standard normal distribution function. The optimal equal-prior average success gives the same limiting upper bound. Thus the minimum number of trials for success at least $75\%$ under each candidate in the hardest binary comparison satisfies
$$
n_{0.75}\lambda_H^2\ \longrightarrow\ \frac{2(\Phi^{-1}(3/4))^2}{(c_{11}-c_{13})^2}.
$$

To identify a label from the whole finite family, let $\mathcal G$ be the set of its address permutations. The affinity $\sum_\omega\sqrt{p_\omega q_\omega}$ for two candidate laws equals $1-\lambda_H^2 I_F/8+o(\lambda_H^2)$. Apply Markov's inequality to the square root of each competing likelihood ratio under the true law and sum over competitors. For sufficiently large $H$, the error of maximum likelihood is at most $(|\mathcal G|-1)\exp(-n\lambda_H^2\Delta^2/8)$. At fixed confidence, identifying the whole family therefore also takes order $\lambda_H^{-2}$ trials. The frozen classical RH and the sharp-cutoff Landau estimate give the uniform remainder used here. [First-order correction of six-prime frequencies](#ou-native-prime-frequency-calibration)

### Walsh counts and merging individual addresses {#ou-native-prime-walsh-compression}

For independent draws with bounded $n\lambda_H^2$, **12 fixed Walsh counts** retain the local likelihood comparisons for every native relabeling. Use the six coordinate-pair characters $s_i s_j$ on each side. The leading terms $C_1,C_2$ of any two relabelings have equal mean squares, and their difference $d=C_1-C_2$ belongs to the span of these characters. In the uniform address inner product, $\langle d,C_1\rangle=\|d\|_2^2/2$ and $\langle d,C_2\rangle=-\|d\|_2^2/2$. Replacing the single-draw log likelihood ratio by $-\lambda_H d$ preserves its mean to order $\lambda_H^2$ under either candidate. The pointwise difference is $o(\lambda_H)$, so the replacement error for the independent sum converges to zero in mean square. The recorded counts supply every such replacement score.

The span of leading differences has dimension exactly 12. Move a prime's edge character to a chosen coordinate pair by a signed permutation. Compare this leading term with the term that only reverses that prime sign before the same permutation. Their difference is a nonzero multiple of the chosen edge character, and the other factor cancels. This works for every edge. The 12 characters are orthogonal under the uniform law, so linear combinations of fewer fixed features cannot represent all leading differences.

A fixed deterministic map $f$ applied to each draw can merge distinct addresses into one label. The leading difference then becomes the conditional mean $\mathbb E[d\mid f]$ under the uniform address law. The squared separation in the likelihood expansion becomes
$$
I_f=\|\mathbb E[d\mid f]\|_2^2,\qquad
I-I_f=64^{-1}\sum_\omega\bigl(d(\omega)-\mathbb E[d\mid f]\bigl(\omega\bigr)\bigr)^2 .
$$
This follows by summing candidate probabilities in each fiber before taking the same quadratic expansion. If two addresses merge, choose a prime bit whose signs differ between them. Compare the candidates that differ by flipping just that bit. The contrast is $d=2c_p\omega_p$, giving $I=4c_p^2$. The two merged values differ by $4c_p$. Against any common mean, these entries alone incur a loss of at least $(4c_p)^2/(2\cdot64)=I/32$. A per-draw map retaining all leading binary information must therefore distinguish all 64 addresses. The result uses the registered native relabelings, independent sampling, and a fixed label map. The sharp-cutoff Landau estimate in the six-prime phase expansion gives the uniform address remainder. [First-order correction of six-prime frequencies](#ou-native-prime-frequency-calibration)

#### Worst-direction loss with 56 report labels {#ou-native-walsh-span-loss}

`MODEL` Under the uniform address law, let $W$ be the vector of the 12 orthonormal Walsh characters from the two arms. A fixed channel $K(y\mid x)$ reports each address $x$ as a label $Y$, with the same channel applied under every candidate. For a leading difference $d=b^\top W$, passing candidate probabilities through the channel before expanding gives the fractional loss

$$
\frac{I-I_K}{I}=\frac{b^\top B b}{b^\top b},\qquad B=\mathbb E\bigl[\operatorname{Cov}(W\mid Y)\bigr].
$$

This is the law of total variance applied in every direction. The diagonal entries give the individual character losses, and the largest eigenvalue gives the worst loss over linear combinations. Each character direction is realized by a pair of native relabelings. Linear combinations test the stability of the entire readout space. A specific candidate pair uses its own coefficient vector $b$.

`ARGUED` **With 56 labels, the optimal deterministic worst-direction loss is $1/8$.** View the six characters of each arm as edges of a complete graph on four vertices, with vertex 0 fixed at sign $+1$. Putting two addresses with four or more differing edge signs in one fiber contributes an eigenvalue of at least $4\cdot4/(2\cdot64)=1/8$. Adding addresses to a fiber increases its scatter matrix because the minimum sum of squared deviations from a common center in any direction can only increase. Exactly three differing edges arise from a singleton cut on one arm, which flips one or three bits and reverses the parity of the six bits. Every triple therefore contains a pair differing on at least four edges. If all nonsingleton fibers are pairs differing on three edges, 56 labels require eight such pairs, so at least two cut the same arm. Their Walsh half-differences $u,v$ each have three entries of magnitude 1. Distinct singleton cuts share one edge. For repeated cuts the inner product is the sum of three signs. Both cases give $|u^\top v|\ge1$, so these two pairs alone give top eigenvalue $(3+|u^\top v|)/32\ge1/8$.

Write each three-bit word as an integer from 0 to 7, starting with vertex 1 at the least significant bit. On each arm use the four pairs $(0,7),(7,6),(6,4),(4,0)$. Fix the right words of the left-arm pairs to $0,1,2,3$ respectively, and the left words of the right-arm pairs to $1,2,3,5$. Give each pair and remaining singleton its own label. The eight pairs are disjoint. On each arm their half-differences form the rows of an oriented incidence matrix of the complete graph on four vertices. Its row Gram matrix is $4I_4-J_4$, where every entry of $J_4$ is 1. Each arm therefore has largest covariance eigenvalue $4/32=1/8$, and each individual edge loses $1/16$.

**A randomized readout reduces the loss in every direction to $1/10$.** Give every off-diagonal address $(u,v)$ a label and let it report itself. For a diagonal input $(t,t)$, choose two of the XOR masks $7,1,2,4$. A word of even parity uses $7,1$, and a word of odd parity uses $2,4$. Choose uniformly from the four combinations of a selected mask and an arm, then report the resulting address. If $u$ and $v$ have opposite parity, $(u,v)$ receives weight $1/4$ from exactly one diagonal input, alongside its own weight 1. Same-parity labels receive only their own input.

A two-address output with weights $1,1/4$ contributes the outer product of its Walsh difference with factor $1/(5\cdot64)$ to $B$. On each arm, each cut occurs four times, all within one parity class. The product of two distinct edge characters on a cut is another edge character and sums to zero within that parity class. Each edge belongs to two cuts, giving variance $8\cdot4/(5\cdot64)=1/10$. The off-diagonal entries cancel, giving $B=I_{12}/10$.

Every channel with at most 56 labels satisfies $\operatorname{tr}B\ge3/4$. At one label write $a_x=K(y\mid x)$, $S=\sum_xa_x$, and $m=\max_xa_x$. Each distinct pair differs on at least three edges, so the label contributes at least $6(S-m)/64$ to the trace. This follows from the sum of weighted squared differences over unordered pairs and $\sum_xa_x^2\le mS$. The values of $S$ sum to 64 over the labels, and $m\le1$. Equality in the trace bound requires all 56 maxima to be 1 and every positive weight at a label to equal its maximum. This gives a deterministic channel. A top eigenvalue of $1/16$ would force trace equality, yet the deterministic lower bound is $1/8$. The channel simplex is compact, and a label contributes vanishing covariance as its output probability tends to zero. Thus the optimal randomized worst-direction loss lies strictly above $1/16$ and at most $1/10$.

The comparison concerns a fixed readout applied after address registration. If a specified arc observation cut gives the same channel, its leading loss is given by the same $B$. The uniform remainder before address registration comes from the sharp-cutoff Landau estimate in the six-prime phase expansion. [First-order correction of six-prime frequencies](#ou-native-prime-frequency-calibration)

#### Quadratic prime terms at the projective endpoint of the unit seed {#ou-native-projective-quadratic}

Apply the bilateral rotors of §38.18 to the unit seed and report $g=[(1,a)\overline{(1,b)}/4]$, with $a,b\in\{-1,1\}^3$. The report takes 12 values in the tetrahedral rotation group $A_4$. Let $V_4$ consist of the identity and the three coordinate half turns. On each arm the two parities of the three-bit word give the two nonidentity cosets of $V_4$, with four words per coset. For fixed $g$, the left coset is $g$ times the right coset. This gives eight pairs for each $g\in V_4$ and four for each other endpoint, so the uniform baseline $p_0(g)$ is $1/8$ and $1/16$, respectively. Every sign character of degree one or two sums to zero within each parity class. Thus the twelve single-arm Walsh characters have zero conditional mean at every endpoint.

Write $\lambda_H=2L_H/\pi$, $R_H=\log^2(3H)/N(H)$, and take $c_i=\log p_i/\sqrt{p_i}$ and $d_j=\log q_j/\sqrt{q_j}$ in the two registered prime orders. When the arms **share one zero ordinate**, frozen classical RH and the sharp-cutoff Landau estimate give $64P_H(a,b)=1-\lambda_H(c^\top a+d^\top b)+O(R_H)$. Every mixed frequency involves at least two distinct primes and has no prime-power main term. The projective fibers erase the single-arm terms, leaving $p_H(g)=p_0(g)+O(R_H)$. Zero counting gives $R_H=o(\lambda_H^k)$ for every fixed positive integer $k$.

When the arms **draw their zero ordinates independently**, use the same height window and offset law on each arm. The address probability is then the product of the two three-bit marginals. Their first-order terms multiply to give the quadratic endpoint term. Let $M_g$ be the rotation matrix of $g$ and put $s=c^\top d$. Then

$$
p_H(g)=p_0(g)+\frac{\lambda_H^2}{16}\operatorname{tr}\bigl((sI_3-dc^\top)M_g^\top\bigr)+O(R_H).
$$

To compute the coefficient, write $J_v(w)=v\times w$. The uniform mean of a single-arm rotation is zero. Its mean weighted by $c^\top a$ is $J_c/2$, since the rotation's linear term is $J_a/2$ and the other terms have zero weighted mean. Inverting the right rotation gives its transpose. The product has weighted mean $J_cJ_d^\top/4=(sI_3-dc^\top)/4$. The quadratic weight sums to zero on each $V_4$ coset. The nine entry functions $(M_g)_{ij}$ are orthogonal on the 12 endpoints, each with squared sum 4, and span the functions with zero sum on each coset. Dividing the weighted mean by 4 therefore gives the displayed coefficient.

The quadratic coefficients of the full projective report determine $sI_3-dc^\top$. Its trace is $2s$, which gives the outer product $dc^\top$. With magnitudes fixed at the registered prime weights, the outer product determines the six signs up to simultaneous reversal of both arms. Reporting only seed fidelity groups the endpoints into the identity, the three half turns, and the other eight rotations. Their quadratic probability increments are $\lambda_H^2(s,-s,0)/8$. The mod-four divisibility flag merges the first two classes and cancels the quadratic term. More precisely, if $\mu_L,\mu_R$ are the means of the products of the three signs on each arm, independence gives pass probability $(1+\mu_L\mu_R)/2=1/2+O(R_H^2)$. These comparisons use the fixed unit-seed readout. The arithmetic remainder comes from frozen classical RH and the Landau estimate. [First-order correction of six-prime frequencies](#ou-native-prime-frequency-calibration)

#### Sample size for the quadratic endpoint signal {#ou-native-projective-quadratic-testing}

With independent zero-ordinate preparation and a fixed sign orientation on each arm, there are 32 leading classes. Simultaneously reversing the two triples leaves the outer product unchanged. For a pair of candidates write $X=dc^\top-d'c'^\top$ and $A=(\operatorname{tr}X)I-X$. Their leading probability difference is $\lambda_H^2\operatorname{tr}(AM_g^\top)/16$. Weighting the squared coefficient by the reciprocal baseline gives
$$
I(X)=\sum_g\frac{\bigl(\operatorname{tr}(AM_g^\top)/16\bigr)^2}{p_0(g)}
=\frac{2\|X\|_F^2-\|\operatorname{diag}X\|_2^2+(\operatorname{tr}X)^2}{8}.
$$
The matrix entries have squared sum $4$ on $A_4$. On $V_4$ only the diagonal entries survive, also with squared sum $4$. Thus the weighted sum is $(2\|A\|_F^2-\|\operatorname{diag}A\|_2^2)/8$. The trace transformation adds $(\operatorname{tr}X)^2$ to the diagonal norm square and leaves the off-diagonal squares fixed.

The sharp minimum over distinct classes is
$$
I_*=\frac{\log^2 2}{2}\sum_{q\in\{7,11,13\}}\frac{\log^2 q}{q}.
$$
Equality holds precisely for flipping the prime-$2$ bit, modulo simultaneous reversal. A single flip changes one row or column of the outer product. Its trace-square term cancels the diagonal subtraction, giving $c_i^2\|d\|_2^2$ for a left flip and $d_j^2\|c\|_2^2$ for a right flip.

For multiple flips choose the representative of the relative mask with at most three bits. Each matrix entry with one of its two bits flipped changes by twice its magnitude. The first two terms of $I$ contribute $d_i^2c_j^2$ for each changed off-diagonal entry and half that for each changed diagonal entry. With at least five changed entries, use $I\ge(5-3/2)(0.490\cdot0.710)^2$. The remaining case flips one bit on each arm. Four entries change, at most two on the diagonal, and at least one changed off-diagonal entry lies outside the first column. If the flipped column is the first, use the two other columns of the flipped row. Otherwise use the two other rows of the flipped column. Thus $I\ge(2\cdot0.490^2+0.630^2)0.710^2$. Both bounds and the right-flip bound $0.710^2(0.490^2+0.630^2+0.710^2)$ exceed $3(0.491\cdot0.736)^2$, which bounds $I_*$ from above. The decimals follow from the positive series for $\log p$ with ratio $(p-1)/(p+1)$ and a geometric tail bound.

For two distinct leading classes the affinity is
$$
\sum_g\sqrt{P(g)Q(g)}=1-\frac{\lambda_H^4}{8}I(X)+o(\lambda_H^4).
$$
This follows from the squared difference of the square roots and $R_H=o(\lambda_H^k)$ for each fixed $k$. Let $A_{\max}$ be the largest affinity across classes. Maximum likelihood over the 64 oriented laws returns a wrong class with probability at most $62A_{\max}^n$, by the square-root likelihood ratio bound. The closest pair gives a minimax lower bound $A_{\max}^{2n}/4$. For large $H$ and $0<\varepsilon\le1/8$, the required number of trials therefore has order $(\log H)^4\log(1/\varepsilon)$.

For shared-ordinate preparation the difference between candidates is $O(R_H)$ on the positive baseline. The corresponding affinity deficit is $O(R_H^2)$. Distinguishing such a pair at error $\varepsilon$ requires at least order $R_H^{-2}\log(1/\varepsilon)$ samples whenever the pair is distinguishable. The same lower bound applies to simultaneous reversal within one class under independent preparation. These estimates use the fixed unit-seed readout, with classical RH and the sharp-cutoff Landau bound only for the upstream arithmetic remainder.

## Four independent relative phases suffice to distinguish twelve frames {#frame-ou-native-character-visibility}

`MODEL` Let $\theta$ list the phases before the gate offsets, with the left primes $p=(2,3,5)$ followed by the right primes $q=(7,11,13)$. For a prime $\ell$, the phase at zero ordinate $\gamma$ is $\gamma\log\ell\bmod 2\pi$. Sample uniformly from the positive zero ordinates $0<\gamma\le T$, counted with analytic multiplicity. The critical-line theorem [@thm-ou-ch03-imported-rh], Landau's formula and Weyl's criterion give Haar probability on the six-torus in the limit $T\to\infty$. [Six-prime equidistribution argument](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-word-fixed-height-offset) [Six-prime orthogonality calibration](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-orthogonal-triples)

Fix one of the twelve Hurwitz ray frames and write $O$ for its signed matrix. On each trial draw a single set of offsets $(v,w)$ independently of $\theta$ and retain it for both applications of the same depth-one word. Use the same correlated density for every frame, with respect to normalized Haar measure,

$$
1+\frac19\sum_{i,j=0}^{2}\cos(v_i-w_j-a_i+b_j),
\qquad a=(0,18,57)\pi/32,\quad b=(14,43,13)\pi/32 .
$$

Let $Y$ record whether the starting ray and its next two arrivals are mutually orthogonal. The conditional probability is

$$
\Pr(Y=1\mid\theta,O)=\frac38-\frac{1}{18\pi^2}
\sum_{i,j=0}^{2} O_{ji}\cos(\theta_i-\theta_{3+j}+a_i-b_j).
$$

Every occupied entry of $O$ gives a nonzero Fourier coefficient. Which linear measurements $H=A\theta\pmod{2\pi}$, with $A$ an integer matrix, preserve a distinct joint law of $(H,Y)$ for every frame? [Six-prime preparation and derivation of the conditional probability](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301666970)

`ARGUED` The least rank is **four**. At rank four the six possibilities for the integer row lattice are obtained by dropping one of the six phases and retaining all integer differences among the other five. For example, a sender can record four differences relative to one of these five clocks.

To see the criterion, let $\Lambda=A^\top\mathbb Z^m$, where $m$ is the number of rows. A torus character survives averaging on the fibers of $H$ exactly when its index belongs to $\Lambda$. A character that is nontrivial on the kernel averages to zero by translation invariance. At rank four the kernel's identity component is a two-torus. The finite component group is the character dual of $\Lambda_{\mathrm{sat}}/\Lambda$, where $\Lambda_{\mathrm{sat}}=(\operatorname{span}_{\mathbb Q}\Lambda)\cap\mathbb Z^6$. For example, doubling the four reference differences gives the component group $(\mathbb Z/2\mathbb Z)^4$ and removes all nine harmonics from the conditional response. For the depth-one event, the only frame-dependent terms are cosines with the nine frequency vectors $e_i-e_{3+j}$, $0\le i,j<3$. Distinct pairs have different frequencies even up to sign. The conditional probabilities thus distinguish frames exactly by the surviving entries of their signed matrices.

Put two phase coordinates in the same block if their difference belongs to $\Lambda$. A left-right pair is visible within a block. Each frame has a cyclic support $j=i+k\pmod3$ with three signs whose product is one. At least two visible pairs on **each** of the three supports are necessary and sufficient. Two signs determine the third. With only one, two frames on that support have identical joint laws. A block containing $a$ left and $b$ right coordinates contributes $ab$ pairs. The within-block differences have rank $r_0=6-\#\{\text{blocks}\}\le\operatorname{rank}A$. Taking differences from one reference coordinate in each block realizes that partition at rank $r_0$. For $r_0\le3$ there are at most four visible pairs. At $r_0=4$, the partitions $4+2$ and $3+3$ allow at most five and four pairs respectively. A $5+1$ partition leaves two pairs on each support. Its internal differences generate the saturated rank-four sum-zero lattice on those five coordinates. Any rank-four row lattice containing it equals it, which proves the classification.

`CERT` Enumeration of the 203 partitions gives the maximum distinguishable frame counts **1, 3, 5, 8, 12** at measurement ranks zero through four. If the decoder can use arbitrarily many independent trials, the best limiting worst-frame success probabilities at those ranks are $1/12,1/8,1/4,1/2,1$. The upper bounds for measurement rank $r$ come from all partitions with $r_0\le r$. Both optima are attained at $r_0=r$. These two statistics measure different properties of the partition into equal laws. In particular, eight distinct laws at rank three still leave a pair of frames indistinguishable. The scope is the Haar experiment. A finite list of exact heights can allow additional recovery by lookup. [Proof, rank table and exhaustive comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301940809)

## How far apart can twelve signed frame readings be? {#ou-signed-frame-gap-readout}

`MODEL` In the two-common-carrier preparation, let $A$ be real, with input axes indexing rows. The joint offset density is $1+\operatorname{Re}(u^*Az)$ on two phase triples. Write $N(A)=\max_{|z_j|=1}\|Az\|_1$. Choosing the three phases of $u$ independently shows that the density is nonnegative exactly when $N(A)\le1$. For cyclic shift $k=0,1,2$ and $s$ in $S=\{(+,+,+),(+,−,−),(−,+,−),(−,−,+)\}$, the frame score is $f_{k,s}=\sum_{i=0}^2s_i A_{i,i+k}$, with indices modulo three. Let $\Delta$ be the minimum pairwise score gap. At odd depth the corresponding probability gap is $B_d|C_7|\Delta$ with the calibrated moment and coefficient of the paired-axis law. [Orthogonality event and the feasible $8/69$ construction](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-orthogonal-triples)

`ARGUED` The norm ball $N(A)\le1$ is compact, and the minimum of the finitely many pairwise score distances is continuous in $A$. Its maximum satisfies $46800/403619<\Delta_{\rm opt}<2/(11\sqrt2-3)$. For the lower bound, the integer matrix $M_0$ below has spacing two. In its tangent bound for $N(M_0)$, equality of the second and third square-root terms would require $x=19/96$ and $x=7/32$, respectively. By compactness $N(M_0)<403619/23400$, so $M_0/N(M_0)$ gives spacing strictly greater than $46800/403619$. For the upper bound take $\Delta>0$, scale to $M=2A/\Delta$, and sort its scores $x_1<\cdots<x_{12}$. The four signs on each cyclic support give sum zero and sum of squares four times that support's squared Euclidean norm. Hence $\sum x_i=0$ and $\sum x_i^2=4\|M\|_F^2\le4N(M)^2$, since independent uniform phases give $\mathbb E\|Mz\|_2^2=\|M\|_F^2$. Equality $N(M)=\|M\|_F$ requires at most one nonzero entry. Indeed equality forces $\|Mz\|_1=\|Mz\|_2$ for every $z$ by continuity. Two nonzero rows are simultaneously nonzero on a dense open set of phases, and for a single row its $\ell^1$ and $\ell^2$ norms agree only when it has at most one nonzero entry.

`ARGUED` Put $q_i=2i-13$, $e_i=x_i-q_i$, $d_j=e_{j+1}-e_j\ge0$. Then $\sum e_i=0$ and $D=\sum q_i e_i=\sum_{j=1}^{11}j(12-j)d_j$. A single nonzero entry would give repeated scores, so $\|M\|_F<N(M)$. Expanding the sum of squares gives $D<2(N(M)^2-143)$. If $J$ has size $r=3$ or $4$ and $a_j=|J\cap\{1,\ldots,j\}|$, then $\sum_{i\in J}e_i=\sum_j(rj/12-a_j)d_j$. At the endpoints of $\max(0,r+j-12)\le a_j\le\min(r,j)$ one obtains $|rj-12a_j|\le j(12-j)$ for $1\le j\le11$. Thus the absolute value of the sum of any three or four errors is at most $D/12$.

`ARGUED` Suppose $N(M)\le11\sqrt2-3$. Then $D/12<4$. Replace each actual score by the odd integer at the same rank. Each of the three quadruples on a support had sum zero. Its new sum is even and has magnitude less than four. Since the total is zero, the three sums sort to $(0,0,0)$ or $(-2,0,2)$. For $u,v\in S$, the real test $u^TMv$ is a sum of three scores, using the label $s_i=u_i v_{i+k}$ on support $k$. Its difference from the corresponding integer sum has magnitude at most $D/12$.

`CERT` Partition $\{-11,-9,\ldots,11\}$ into three unordered quadruples with either sum pattern. Taking the least unused integer in the next quadruple counts 32 and 155 partitions respectively. For each partition assign its three sets to the supports, then permute each set among the four labels in the displayed order of $S$. Column shifts and simultaneous reversal of rows and columns realize all permutations of the supports. Row and column sign changes act transitively on the first two support labels because $(u,v)\mapsto((u_i v_i)_i,(u_i v_{i+1})_i)$ is a bijection on $S^2$ (its kernel is trivial). Thus the first two quadruples may each put their minimum at the first label. For each of the resulting $6\cdot6\cdot24$ assignments per partition, take the maximum absolute sum of the three assigned integers over the 16 tests $(u,v)\in S^2$. The minimum of these maxima is 15 in each pattern. Consequently $N(M)\ge15-D/12>15-(N(M)^2-143)/6$, hence $(N(M)+3)^2>242$. This contradicts the supposition and gives the stated bound. In an arithmetic progression $e_i=0$ throughout, so the same tests give $N(M)\ge15$ and $\Delta\le2/15$. `OPEN` The sharp unrestricted signed spacing remains undetermined. [Exact spacing certificate](https://github.com/the-omega-institute/trureturing-books/blob/39c7a04ebcce1f8200bb569592b5f5fb29eab037/books/omega-unification/replay/signed-frame-spacing.py)

### Equal spacing and repeated binary observations {#ou-signed-frame-chernoff}

`CERT` Complex phase tests sharpen the arithmetic-progression bound to $\Delta<2000/17247$. For each of the 32 zero-sum partitions and its label assignments above, reconstruct $M_{i,i+k}=(v_0+v_{i+1})/2$ from each quadruple's ordered scores $(v_0,v_1,v_2,v_3)$. Keeping the assignments with real-test maximum at most 17 leaves 540. For each surviving matrix, test it and its transpose at $z=(1,(x+iy)/u,(v+iw)/t)$, using independently the unit rational points given by $(1,0,1),(3,4,5),(5,12,13),(9,40,41),(273,136,305)$ with coordinate swaps and independent signs in the first two entries. With $L=ut$ and $Q_i=|(LMz)_i|^2$, each matrix has a test satisfying $1000\sum_i\lfloor\sqrt{4096^2Q_i}\rfloor>17247\cdot4096L$. Transposition preserves the norm by its bilinear phase formula. The discarded integer maxima are at least 18. Thus every equal-grid shape has $N(M)>17.247$. [Exact spacing certificate](https://github.com/the-omega-institute/trureturing-books/blob/39c7a04ebcce1f8200bb569592b5f5fb29eab037/books/omega-unification/replay/signed-frame-spacing.py)

`MODEL` At depth one sample uniformly among the first 128 positive zero occurrences, counting analytic multiplicity. Across trials independently redraw the ordinate and all six offsets, retaining the draw across both applications of the word. For $A=4M_0/69$ with rows of $M_0$ equal to $(-10,-3,1),(0,0,0),(-4,4,-1)$, the Bernoulli probabilities are $P+hm$ for the twelve odd integers $m$ above, where $P=3/8$ and $h=-2C_7/(69\pi^2)>0$. `ARGUED` Under positive fixed class priors the worst-pair Chernoff information is the asymptotic error exponent of the finite-class test. A binary restriction gives the upper bound on the exponent and a union bound on the maximum-likelihood comparisons gives the lower bound. For $p<q$ put $a=\log(q/p)$, $b=\log((1-p)/(1-q))$ and $r=b/(a+b)$. The log likelihood ratio vanishes at frequency $r$, giving $C(p,q)=r\log(r/p)+(1-r)\log((1-r)/(1-p))$. [Chernoff’s binary error exponent](https://doi.org/10.1214/aoms/1177729330)

`CERT` At 160-bit Arb precision, take the imaginary parts $\gamma_n$ returned by `acb.zeta_zeros(1,128)` in python-flint 0.9.0. Form $C_7=\frac1{128}\sum_{n=1}^{128}\cos(\gamma_n\log7)$, compute $P+hm$ for each score, and evaluate $C(p,q)$ for all 66 unordered pairs with $p<q$. Comparing the interval endpoints gives the unique minimum at scores $(9,11)$, between $1.21291473$ and $1.21291475$ in units of $10^{-6}$ nats per trial. Add $1/2000$ to $(M_0)_{00}$ and subtract $1/2000$ from $(M_0)_{22}$. The norm of the perturbed matrix is at most $403619/23400+1/1000<69/4$ by the signed-density certificate. Its minimum probability gap falls from $2h$ to $1.999h$, while its minimum exponent, at $(7,8.999)$, lies between $1.21354110$ and $1.21354111$ in those units. Every equal-grid design has probabilities $P+h'm$ with $0\le h'<h\,17250/17247$. Passing each bit through a channel that sometimes replaces it by an independent $\operatorname{Ber}(P)$ contracts $h'$ and cannot increase Chernoff information. Evaluating just the pair $(9,11)$ at the upper endpoint gives less than $1.21333515$ in the same units. The perturbed design therefore exceeds the worst-pair exponent of every equal-grid design. [Signed density and finite zero sample](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-orthogonal-triples) [Arb probability certificate](https://github.com/the-omega-institute/trureturing-books/blob/39c7a04ebcce1f8200bb569592b5f5fb29eab037/books/omega-unification/replay/signed-frame-readouts.py)

### Two probability readings with an unknown carrier phase {#ou-signed-frame-two-quadratures}

`MODEL` Keep depth one. In radians let the common left and right carriers be $\gamma\log2$ and $\gamma\log14+\phi$, with calibrated amplitude and phase orientation and one unknown fixed $\phi$. Both labeled preparations draw the ordinate from the same known law. Their offset densities are $1+\sum W_{ji}\cos(v_i-w_j)$ and $1+\sum W_{ji}\sin(v_i-w_j)$ respectively. The rows of $45W$ are $(4,2,1),(12,2,1),(20,2,1)$, with right axes indexing rows. These nonnegative weights sum to one, so each density is nonnegative with unit mass and uniform single offsets. Draw the offsets independently of the ordinate and retain them through the repeated gate.

`ARGUED` Write $M_7=\mathbb E e^{i\gamma\log7}$ and $s_W=\sum_{ji}W_{ji}O_{ji}$. The mixed first mode of the sign of the cosine contributes $(2/\pi)^2$ to either quadrature. Shifting offsets to the incoming phases gives $Z=(P-p_{\cos})+i(P-p_{\sin})=s_W M_7 e^{i\phi}/(2\pi^2)$. On support $k$, the integer $45s_W$ is $(4+8k)s_0+2s_1+s_2$ with $s_0s_1s_2=1$. The twelve absolute values are $1,3,\ldots,23$. Thus for known $M_7\ne0$ the radius identifies the projective frame, and $2\pi^2Z/(s_WM_7)$ recovers $e^{i\phi}$. A single fixed preparation's continuous real event probability cannot inject the phase circle, even for a known frame. Two therefore suffice and are necessary for these population probability readings. The earlier weights with absolute-score collisions can identify a frame with known phase, while a sign reversal and a phase shift of $\pi$ yield the same two quadratures for opposite scores.

`CERT` For the first two positive ordinates with equal weight, $0.9139<|M_7|<0.9140$. The radial gap is $|M_7|/(45\pi^2)>0.00204$. Euclidean error below $0.00102$ in the two reported probabilities guarantees recovery of the frame. Given the correct radius $R$, error $E<R$ bounds the circular phase error by $\arcsin(E/R)$, from the tangent to the radius-$E$ error disk. [Certified first two ordinate intervals](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) [Arb probability certificate](https://github.com/the-omega-institute/trureturing-books/blob/39c7a04ebcce1f8200bb569592b5f5fb29eab037/books/omega-unification/replay/signed-frame-readouts.py)

## Independent calibration errors and a shared axial drift {#frame-ou-native-independent-and-shared-calibration}

The zero and small-error comparisons use the native transverse probes $j,k$. The nominal preparations are rotation-angle balls of radii $r_1=\alpha-t$ and $r_2=\pi-\alpha-t$ about the identity and the half-turn about $i$. In the symmetric same-clock S-arc model, the frozen critical-line theorem supplies the nominal half-turn through the Cayley radius. The two comparisons below make different assumptions on how the actual center shifts enter one pair of reports. [One-center axial calibration](https://github.com/the-omega-institute/trureturing-books/pull/4959)

### Independent choices of the two centers {#frame-ou-native-independent-center-offsets}

`ARGUED` Allow independent axial offsets of magnitude at most $2v$ and $2u$ at the first and second centers, respectively. Replacing the first union by the ball of radius $r_1+2v$ gives the exact optimized distance for small $u,v$ and angles near $\pi/4$. The second union is still evaluated with its true boundary. In the one-center problem this substitution sends $(\alpha,t)$ to $(\alpha+v,t-v)$ and preserves $r_2$.

The containing first ball gives a lower bound. Every first lift in the upper-bound witnesses is axial at a signed extreme of the enlarged ball. Each of those endpoints lies in the corresponding extremal shifted ball. This includes the balanced witnesses under small frame perturbations, for which the real component and the transverse phase of the second lift suffice to equalize the active entries. The two signed geodesic witnesses also remain feasible and bound the distance in every frame. Near the nominal tie, compactness and uniqueness of the nominal maximizing frame allow the balanced witness comparison in a neighborhood of that frame. Below the tie, including near zero gap, the containing pair of enlarged balls gives the same geodesic lower bound whenever it lies on the geodesic branch. At $t\le u+v$ the two true unions already meet along the axis.

In the positive-gap transition region, the geodesic branch is

$$
2\sin(t-v-u)\cos(\alpha+v-u-\pi/4).
$$

The balanced branch uses the one-center equation $b\cos u+a_+(b)\sin u=B$, with $B=\cos(r_2/2)$ and with $h,K$ now the sine and cosine of $r_1+2v$. If $t_{\rm union}(\alpha,2u)$ denotes the one-center switch, the independent-error switch is $v+t_{\rm union}(\alpha+v,2u)$. At the nominal tie, the slopes with respect to the first and second angular budgets $2v,2u$ are enclosed by $(0.26249,0.26250)$ and $(1.18637,1.18638)$, respectively. [Nominal branches and finite-gap witnesses](https://github.com/the-omega-institute/trureturing-books/pull/4940)

### One offset common to the two preparations {#frame-ou-native-shared-center-offset}

`ARGUED` Now compare reports with one common offset $s\in[-e,e]$. Both centers are left multiplied by a rotation $A_s$ about $i$. If $d(F)$ is the nominal box distance in frame $F$, the shared-offset optimum is $\max_F\min_{|s|\le e}d(A_s^{-1}F)$. The common rotation preserves the angular distance $\pi$ between the centers.

At each fixed central strict geodesic gap, the exact optimum in a small parameter neighborhood is $2\sin t\cos(|\alpha-\pi/4|+e)$. The signed axial witness columns are transverse orthogonal pairs of norm $2\sin t$. At the two extreme orientations their lines are mutually separated in projective angle by either $2E$ or $\pi/2-2E$, where $E=|\alpha-\pi/4|+e<\pi/8$. To exceed the proposed bound on both witnesses, a frame must have some line within strictly less than $E$ of a witness line from each orientation. The triangle inequality excludes using the same line by the $2E$ separation and excludes using two orthogonal lines by the $\pi/2-2E$ upper bound. For the diagonal frame, compactness places nominal minimizers near the two axial pairs. The axial projection argument gives the two branch bounds $2\sin t\cos(\alpha-\phi)$ and $2\sin t\cos(\alpha+\phi-\pi/2)$ at a nearby azimuth $\phi$. They are attained by the corresponding axial pairs. Taking $\phi=\pi/4-s$ gives the stated bound, with loss $\sin t\,e^2+O(e^4)$ at $\alpha=\pi/4$. [Nominal axial minimizers](https://github.com/the-omega-institute/trureturing-books/pull/4906)

At each fixed central strict balanced gap the optimum for small drift is instead $F_{\alpha,t}(\pi/4-e)$. Near the nominal tie it is the smaller of this value and the geodesic expression above. Define $c=\cos\phi$, $s_\phi=\sin\phi$, $U=c+s_\phi$, $C=c-s_\phi$, $M=2\sin\alpha\sin t$, and $B=\cos(r_2/2)$. In the balanced pair the first lift is axial and the second has axial coordinate $B$ and real coordinate $a$. Near the nominal positive balance root, put $S=1-B^2-a^2$, $p=M+S$, and $q=2Ba-\sin r_1$. The root and value obey

$$
qU=(1+C)S+MC,\qquad F_{\alpha,t}(\phi)=ps_\phi+qc=\frac{M+(1+c)S}{U}.
$$

To see the minimum in the balanced neighborhoods, replacing the first lift at fixed signed $q$ and fixed axial coordinate $b$ decreases the planar component $p$ and the least radius of the transverse squared difference. The strict ratio $a/b>\tan(r_1/2)$ ensures the increase in the second squared real coordinate compensates the removed first transverse mass. Write $P=pc-qs_\phi$ and $Q=ps_\phi+qc$. At fixed transverse mass $S$ the phase optimum near the balanced witness is $Q$ if $Q\ge P+S$, and otherwise $(P+Q+\sqrt{2S^2-(Q-P)^2})/2$. The respective one-sided $a$ derivatives at equality are positive and negative. This forces the boundary $Q=P+S$. Along that boundary the objective increases in $b$ near $B$, as it does at zero drift, so the minimum uses $b=B$. The axial entries remain slack. Reflection gives the other azimuth $\pi/2-\phi$. Since $F_{\alpha,t}$ is increasing near $\pi/4$, the smaller balanced report value occurs at an extreme drift with the diagonal frame.

The three-entry equalization also gives a smooth trial upper bound for each rotated laboratory frame at fixed extreme drift. Conjugation by quarter turns about $i$ rotates its transverse frame derivative through the four quarter turns. Conjugation by a half-turn about $j$ reverses the axial derivative and exchanges the two feasible extremes. The derivatives give a strict first-order decline for any nonzero small change of frame, uniformly by the strict inequalities at zero drift. Compactness confines optimizing frames to the signed-permutation orbit of the nominal one. The pointwise axial bound still applies around the tie, so the shared drift has the stated global optimum.

At the central tie, the derivative of the shared-drift switch with respect to $e$ is exactly $-\cos(\pi/8)$. Let $\Delta_0=F_{\pi/4,t}(\pi/4)-2\sin t$. The derivative is $-\partial_\phi F_{\pi/4,t_*}(\pi/4)/(-\partial_t\Delta_0)$ because the geodesic branch has zero first-order drift loss there. To verify the ratio, put $r=\sqrt2$ and $d=\sqrt{1-B^2}/B$. At the tie $a/B=2-d$ and $d^2+(2+2r)d-(5+2r)=0$. The ratio reduces to $N/D$, where

$$
N=8d(4+3r)-64-40r,\qquad D=-24d(r+2)+32+24r.
$$

The difference $N^2-(2+r)D^2/4$ equals $(-704-480r)[d^2+(2+2r)d-(5+2r)]$. The positive ratio is therefore $\cos(\pi/8)$. The signed switch slopes give a test of whether the same-clock readout errors share one rotation or vary independently.

### Rational axis denominators and frame resolution {#ou-app-native-rational-quarter-turn-resolution}

`CERT` In the [spatial quarter-turn experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-rational-quarter-turn-parity), let the target $T$ be one positive quarter turn about $k=e_3$. Turn first about $a=A/d$ and then about $b=B/e$. Let $\delta\in[0,\pi]$ be the principal angle of $T^{\mathsf T}R_bR_a$, measured in radians. The height of an axis is the least positive common denominator of its coordinates, so $(A,d)$ and $(B,e)$ are primitive integer tuples. For $29\le H\le41$, the minimum of $\sin^2(\delta/2)$ over all ordered pairs of axes of individual height at most $H$ is $1/1682$. To see the attaining value by hand, take $A=(-6,-2,3)$, $d=7$, $B=(11,24,12)$, and $e=29$. The Hamilton product $(e,B)(d,A)=(281,-1,5,293)$ is made unit by dividing by $2de$. Comparing with the target unit spinor $(1,0,0,1)/\sqrt2$ gives $\sin^2(\delta/2)=1-(281+293)^2/(8d^2e^2)=1/1682$, or $\delta\approx2.79436^\circ$. Allow each report to be any frame within $r$ radians of the true frame in $\mathrm{SO}(3)$. In this range of $H$, the target $T$ can be distinguished with certainty from every admissible two-beat output if and only if $2r<2\arcsin(1/\sqrt{1682})$. At equality the midpoint of a shortest path can be reported for either frame.

Enumerating primitive integer sphere points with $d\le41$ gives $2{,}886$ oriented axes. For each of the $8{,}328{,}996$ ordered pairs, compare $1-M^2/(8d^2e^2)$, where $M=de-A\cdot B+eA_z+dB_z+(B\times A)_z$. Assign each pair to height $\max(d,e)$ to recover the minima for all cutoffs. If both axes must admit a common denominator at most $H$, assign the pair to $\operatorname{lcm}(d,e)$ instead. The minimum at $H=41$ is then $17/7938$, first attained at $H=21$. [Published enumeration for all cutoffs and matrix replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301290378)

`ARGUED` Fix the first axis $a=(x,y,t)$ and let the second vary. The unit spinor for the target composed with the inverse of the first turn has scalar part $(1+t)/2$. When the vector part is nonzero, aligning the second axis with it minimizes angular error, and rational axes can approach this direction. At $t=1$ the compensating spinor is the identity and every second axis gives an error of $\pi/2$. In both cases the angular infimum is $d_*(t)=\lvert2\arccos((1+t)/2)-\pi/2\rvert$. If the first height is at most $H$, write $t=p/m$ in lowest terms. The nonzero integer $(p+m)^2-2m^2$ gives $d_*(t)\ge[(2+\sqrt2)H^2]^{-1}$ radians. With both axes free, the approximation can hold the target axis fixed. Take rational unit axes with $0<t<1$ and let their vertical component $t$ approach $\sqrt2-1$ on the rational unit sphere, put $C=(1-t^2)/(1+t^2)$ and $S=2t/(1+t^2)$, and choose $b=(-Cx+Sy,-Sx-Cy,t)$. Then $(1,b)(1,a)/2=(C,Sk)$, the spatial angle $4\arctan t$ tends to $\pi/2$, and the axial probe $k$ stays fixed. [Coaxial construction and lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301604663)

`CERT` Fix $a=(16,21,12)/29$ and use the dimensionless operator error $\Delta=\lVert R_bR_a-T\rVert_{\mathrm{op}}=2\sin(\delta/2)$. Its infimum satisfies $\Delta_*^2=2-41\sqrt{1683}/841$. The least second-axis height with $\Delta\le2\Delta_*$ is $1477$. The unique qualifying axis at that height is $(181,-1332,612)/1477$. To replay the search, set $g=(5,-37,17)$ and use $\Delta^2=4-(41+g\cdot b)^2/1682$. Rational bounds place every qualifying axis in the cap around $g/\sqrt{1683}$ at distance less than $1/400$. This leaves an integer square test and an error comparison at each denominator. This calculation fixes the first axis and measures operator error. Converting spatial angles to elapsed time requires a clock law. [Published cap search, integer threshold, and witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301577583)

### Exact long-wall preparation with rational connector words {#ou-native-exact-long-wall-word}

`ARGUED` Write a signed unit spinor as $(w,x,y,z)$ and call $x+z=0$ the long wall considered here. Use the rational extension in which the Hurwitz units and $g_i^2$, with $g_i=(3+4i)/5$, can act as pure factors. This gives rational unit words that approximate a real wall point near the identity while satisfying the wall equation exactly. [Rational extension](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

Set $\tau(w,x,y,z)=(w,-z,y,-x)$. On imaginary coordinates this is quaternion conjugation followed by rotation by $\pi$ about $(i+k)/\sqrt2$. Thus $\tau$ reverses multiplication and is its own inverse. It permutes the Hurwitz units and takes $g_i^2$ to the inverse of $g_k^2$, obtainable by native cyclic conjugation. The positive square root of a near-identity wall spinor has the same imaginary direction. Approximate that root to chord error $\delta$ by a pure-factor word $h$. Apply $\tau$ to each letter and reverse the order to obtain $\tau(h)$. Then $\tau(h\tau(h))=h\tau(h)$ and the unit-quaternion chord error of $h\tau(h)$ is at most $2\delta$. The algebraic-generator spectral gap yields words of length $O(\log(1/\delta))$. [Bourgain–Gamburd, Theorem 1](https://arxiv.org/pdf/1108.6264v1)

Now take an exactly prepared $q$ and reflect its middle imaginary coordinate to obtain $q'=\sigma(q)$. The reflection also reverses multiplication and preserves the pure-factor group, so $q'$ has a rational preparation on the same wall. It carries the literal endpoint $a q\bar b$ to $\overline{\sigma(b)}q'\sigma(a)$. This bijection of addresses preserves overlaps, actual endpoint coincidences and the strict acute guard $0<u<1$. It therefore preserves the two-step return for every mark, including when distinct addresses contribute to the same endpoint. This includes marks of the form $s=\kappa\gamma$ at positive zero ordinates, using the chapter's critical-line input. [Riemann zeros and the critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Take both seeds within chord distance $1/2$ of the identity, with all three imaginary coordinates nonzero. Each seed avoids the collapsed tip orbit. The inner product with a Hurwitz unit having nonzero real part changes by less than $1/2$ from its value at $1$, and the inner product with a purely imaginary Hurwitz unit is a signed coordinate. If $Lq\bar R=q'$ for Hurwitz units $L,R$, the unit $L\bar R$ has distance less than $1$ from $1$, so $L=R$. Such conjugations use even sign changes and cyclic coordinate permutations and preserve $xyz$. The reflection negates this nonzero product, putting the two preparations in distinct native classes after registration. [Native orbit registration](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

`CERT` Take $h=(g_i^2)^{61}(g_j^2)^{61}$ with $g_j=(3+4j)/5$. The exact replay checks the two wall seeds, all 64 actual endpoints and all 576 Hurwitz factor pairs. Run from the repository root.

```sh
python3 books/omega-unification/replay/native-long-wall-word-certificate.py
```

### Exact preparation at two-wall intersections {#ou-native-rational-wall-intersections}

`ARGUED` The single-wall construction extends to every $F_4$ wall. Choose a Hurwitz unit $q_0$ in the wall. For a half-unit short normal, reverse two of its signs. For a coordinate normal or a long normal $e_a\pm e_b$, choose an orthogonal coordinate unit. Left multiplication by $q_0^{-1}$ permutes the short normals and the long normals, which are sums of two orthogonal short unit normals. In the translated wall through $1$, reflection fixes the real coordinate and reverses multiplication. Every point has a square root on the wall, including $-1$ by taking a purely imaginary unit. The preceding construction gives chord accuracy $\delta$ with $O(\log(1/\delta))$ letters.

Two independent wall equations constrain a unit spinor to a circle. The table uses representatives under symmetry of the arrangement. A symmetry sends $1$ to a Hurwitz unit. Composing with left multiplication by its inverse gives a map fixing $1$ that permutes the signed imaginary axes. These operations preserve the pure-factor preparation group and the exponent of $5$ in the least common denominator.

| Incident walls | Unit circle model | Count | Signed endpoints of extended words |
| --- | --- | ---: | --- |
| Mixed $B_2$ | $(w,x,0,0)$ | 18 | $i^j g^{2m}$ with $0\le j<4$ and $m\in\mathbb Z$ |
| Mixed orthogonal | $(w,x,x,0)$ | 72 | $\pm1$ |
| Long $A_2$ | $(w,x,x,x)$ | 16 | $\pm1$ and four half-units with a common imaginary sign |
| Short $A_2$ | $(x+y,x,y,0)$ | 16 | Empty |

Here $g=(3+4i)/5$. Moving a generic point on a circle to the closed fundamental chamber reduces its normal plane to the span of two simple normals. In the order $e_2-e_3$, $e_3-e_4$, $e_4$ and $(e_1-e_2-e_3-e_4)/2$, the pairs $(2,3),(1,3),(1,2),(3,4)$ give the four rows. Exact reflection enumeration places the remaining pairs $(1,4),(2,4)$ in the mixed orthogonal orbit.

The least common denominator has the form $D=2^r5^s$. In the mixed orthogonal and long $A_2$ cases the norm equation is $A^2+dB^2=D^2$ for $d=2,3$. Both $-2$ and $-3$ are nonsquares modulo $5$, so a primitive representation has $s=0$. For $d=2$, reduction modulo $4$ forces $r=0$. For $d=3$ and $r\ge2$, primitivity forces both numerators odd, giving $4\bmod8$ on the left. When $r=1$ both numerators are $\pm1$. The short $A_2$ form $2(A^2+AB+B^2)=D^2$ also excludes $5$ by reduction modulo $5$. Its left side is even, so the denominator is even. Division by $2$ and reduction modulo $2$ force both numerators even, contrary to primitivity.

On the coordinate circle, reduction modulo $4$ excludes $2$ and Gaussian factorization at $5=(2+i)(2-i)$ gives $i^j g^m$ with denominator exponent $|m|$. In each factor word move the Hurwitz factors to the right and cancel adjacent inverse connectors. The remaining numerators $3+4\eta$, with $\eta$ a signed coordinate axis, give rank-one matrices modulo $5$ under $i=\operatorname{diag}(2,-2)$ and $j=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. The product of two vanishes precisely for opposite axes. A reduced product stays nonzero, including after the final invertible Hurwitz factor. Each remaining connector therefore contributes one to the denominator exponent. The two factors of each bilateral word have equal parity of connector count, so its output from $1$ has even denominator exponent. Every listed even power is attainable using the pure connector $g^2$.

The $B_2$ endpoints are dense because $g$ has infinite order. Through word length $L$, the denominator exponent is at most $2L$, so at most $O(L)$ points lie on the exact circle. Chord balls of radius $\delta$ about those points cover arclength $O(L\delta)$. Thus uniform preparation on the exact circle requires $\Omega(1/\delta)$ letters.

`CERT` Run the normal-plane and arithmetic checks from the repository root.

~~~sh
python3 books/omega-unification/replay/native-wall-intersection-certificate.py
~~~

### Does finite testing determine flatness under all native gate symmetries? {#ou-app-native-finite-frame-symmetry}

`ARGUED` The [single-triangle criterion](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias) assumes invariance under **all** left and right translations. Requiring the finite native gate symmetries of §38.18 allows an analytic counterexample on any prescribed finite set of great-circle arcs. Let $\mathcal P$ contain their two-dimensional linear planes and all images of these planes under the native gate group. On the unit spinor sphere put

$$
f(q)=c\prod_{P\in\mathcal P}\|\operatorname{pr}_{P^\perp}q\|^2 .
$$

Each gate acts orthogonally and permutes the planes, so $f$ is gate-invariant. It vanishes on every tested arc. A finite union of proper planes cannot cover the sphere, so choose $c>0$ to give $\max f=M$ for any prescribed $M>1$.

In the left translation frame, add the bilinear tensor $f(q)[X,Y]$ to the flat connection $\nabla^0$, obtaining $\nabla^f$. Each bilateral rotation acts on left coordinates by a single bracket-preserving rotation, so every native gate preserves this connection. The cross-product term preserves the metric and, since $[X,X]=0$, preserves every parametrized great-circle geodesic. Along each chosen arc the frame transport of $\nabla^f$ agrees pointwise with that of $\nabla^0$. Its curvature on left-invariant fields is

$$
R^f(X,Y)Z=(Xf)[Y,Z]-(Yf)[X,Z]+f(f-1)[[X,Y],Z].
$$

At a maximum $f=M$ the first two terms vanish, leaving coefficient $M(M-1)$ in the last term, as large as desired. Even with all native gate symmetries, the same great-circle speeds, the same logarithmic clock and finitely many ideal frame comparisons, a deduction of global flatness therefore needs an additional constraint on spatial variation of the connection.

## Calibration on real spinor rays {#ou-return-real-spinor-ray-calibration}

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use the [three mixed four-gate circuits](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals) and [the fourth body-diagonal circuit and bilateral inversion formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound). A single bilateral change of coordinates acts on every gate in the negative component, and the positive component keeps its reference calibration. Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the [native conjugation loop](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$.

`ARGUED` Suppose the unknown loop itself is generated by the 64 native gates in the reference frame. Which actions can an absolute-trace detector distinguish after one appended instruction? Both spinor factors lie in the group $2T$ of 24 Hurwitz units. Identifying opposite signs independently in each factor gives $144$ ray actions in $(2T/\{\pm1\})^2$. For an appended trigram pair $(a_s,a_t)$ and an unknown action $(u,v)$, the reading is $4|\operatorname{Re}(a_su)|\,|\operatorname{Re}(a_tv)|$. On either side the four rays $1,\mathbf i,\mathbf j,\mathbf k$ give eight identical values of $1/2$. Each of the other eight rays has a unique peak of $1$ at its inverse trigram. Even after every appended instruction has been tried, one class of $16$ actions still gives a flat table. There are also $16$ classes of four and $64$ singletons. Every action in the flat class gives $1$ at every address.

`CERT` Use the first twelve primes in order to select both steps at the same positive zero. Interval sign checks at the third and sixth positive zeros give ray factors $(\mathbf j,\mathbf i)$ and $(\mathbf i,\mathbf k)$. Both actions belong to the flat class. Append the same two-step word of the third zero to each. Their absolute traces become $4$ and $0$.

`ARGUED` In this finite group, every projective inverse has a two-step native representation. Appending a candidate's inverse makes an absolute trace of $4$ unique to that candidate. Within the flat class, three row tests and three column tests identify the cell. A two-step setting can only mark one row, one column, one cell, or return a constant on this class. Any fixed five settings give at most $12$ distinct reports, so six additional settings are necessary here. [Two-step witnesses at actual zeros and integer replay of the ray classes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314670038)

At finite precision there is also a sign consistency test. Suppose each projective chord $\min_{s=\pm1}\|Tx_j-sx_j\|$ is at most $\eta<1/2$, and take the nearest signs. The triangle inequality for inner products of unit vectors gives $|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$. For $j=2,3$, opposite signs would make the left side equal to $1$. Thus the three signs still agree inside this error window. This finite-error conclusion synchronizes the signs. Quantitative angle recovery also depends on the sizes of the measured returns.

`ARGUED` The same three projective inputs also give a quantitative signed return bound. Choose any one of these four mixed commutator words. Suppose the true projective chords of the three preparations on this word are all at most $\eta$. For noisy reports one can use the largest reported value plus the absolute error bound per reading as $\eta$. Write $\lambda=1-1/\sqrt2$ and $C=\sqrt{3/\lambda}$. If $\eta<\sqrt{7\lambda/12}$, then the return chord on every signed unit input is at most $C\eta$.

The Gram matrix of the three preparations has diagonal entries $1$. The first preparation has inner product $1/2$ with each of the others, which are mutually orthogonal. Its smallest eigenvalue is $\lambda$. The prescribed $\eta$ is below $1/2$, so the nearest signs have a common value $s$. Let $U$ be their span, $\Pi_U$ its orthogonal projection, and $A=T-sI$. Since $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$,

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

The last inequality follows from the two rotation planes in real dimension four. Since $sT$ preserves orientation, the largest singular value of $A$ occurs at least twice. Removing one direction still leaves at least its square in the trace. If $s=-1$, the real parts $a,b\in[-1/8,1]$ of the commutators give $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$, where the middle expression is the mean squared chord on an orthonormal basis. This conflicts with $C^2\eta^2<7/4$. The three projective readings therefore select the positive sign and give the stated signed bound.

If all three projective probes on each of the four loops satisfy $\eta<\sqrt{2\lambda/9}$, then $C\eta<\sqrt{2/3}$. Using $C\eta$ as the upper bound for $D$ in the [bilateral angle formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound) constrains both frame angles. This uses $12$ projective readings and allows a detector that cannot distinguish the two signs on a ray. The finite-error thresholds are sufficient conditions.

`CERT` The same number of inputs allows a choice of native rays with a better error bound. Keep $x_1=1$ and $x_2=(1+i+j+k)/2$, and choose $x_3'=(1+i+j-k)/2$ as the third state. With an independent reference calibration, addresses $165$ and $3$ prepare the last two states from $1$, respectively. All pairwise inner products are $1/2$. The Gram eigenvalues are $2,1/2,1/2$, improving the preceding coefficient to $C=\sqrt6$. For any one of these four commutator words, if all three true projective chords are at most $\eta<1/3$, then $C\eta<\sqrt{2/3}$. Applying the same true error bound to the $12$ reports on four words therefore controls both angles by the preceding bilateral formula.

Among the $12$ real rays determined by the $24$ Hurwitz units, this choice maximizes the smallest Gram eigenvalue used in the three-input sign test. Here the edges joining nonorthogonal preparations must connect the three vertices. The absolute inner product of two different native rays is either $0$ or $1/2$, directly from the coordinate basis and the half-integral sign vectors. A connected triple contains a pair of absolute inner product $1/2$, whose two-dimensional Gram submatrix has smallest eigenvalue $1/2$. Extend a minimizing eigenvector on those two coordinates by zero and use its Rayleigh quotient in the full matrix to get $\lambda_{\min}\le1/2$. The stated triple attains the bound. This optimality concerns the Gram error estimate. The actual tolerance of a bilateral calibration also depends on the loop structure.

[Continue with gate actions that agree at one initial state.](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

## Calibrating the fixed-lag comparison with two native rays {#ou-fixed-lag-two-ray-calibration}

The fixed-lag receiver estimates a positive fold's height from its calibrated click probability. When the comparator has a shared unknown offset and gain, two reference rays can be prepared from the same spinor. [The fixed-lag observation model](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

Set $u=(1+i+j+k)/2$, $r=(1+i-j-k)/2$, and $v=(1-i+j-k)/2$, and use $[q_Du]$ as the comparison ray. Starting at the direct reference $q_D$, apply $7,330$ in that order to obtain $q_Du$, or $7,210$ to obtain $-q_Dr$. Under the address rule of §38.18, both words have successive left factors $\bar u$ and $u$. The right factors give $\bar r\bar v=u$ and $\bar r^2=-r$, respectively. Since $\langle u,r\rangle=0$, the outputs have squared fidelities $1$ and $0$ against the same ray. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/feef524bbca69206c1bdea00e1eb50fc9ca76eef/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

`MODEL` Let the actual click probability at nominal fidelity $t$ be $a+bt$ with $b>0$, sharing $a,b$ across all three groups. Given the click bit, the full records have two common fixed conditional laws. The retained score lies in $[-1,1]$ and its conditional means differ by $D>0$, so the mean at nominal fidelity $t$ is $A+Bt$ with $B=Db$. The population ratio $(\mu_f-\mu_0)/(\mu_1-\mu_0)$ gives the positive fold's nominal probability $p(h)$. With just one endpoint reference, different heights can give the same pair of full-record laws. For the zero-fidelity reference, fix $a=1/4$ and change $b_1=1/4$ to $b_2=b_1p(h_1)/p(h_2)$. For the unit-fidelity reference, keep $a+b=3/4$ and take $b_2=b_1(1-p(h_1))/(1-p(h_2))$. Both constructions have feasible click probabilities throughout the chosen band.

`ARGUED` Take counts $n_f,n_0,n_1>0$ with independent records within and across all three groups. Then estimate $p(h)$ by the ratio of sample mean differences, clip to the band of admitted probabilities, and invert. Return any admitted height if the sample denominator is nonpositive. Write

$$
V_{01}=\frac1{n_0}+\frac1{n_1},\qquad
V(t)=\frac1{n_f}+\frac{(1-t)^2}{n_0}+\frac{t^2}{n_1}.
$$

For $h\in[U/2,U]$ with $U\ge2$, put $\rho=(60/289)\delta/U^3$. The probability of a height error greater than $\delta$ is at most $2\exp(-B^2/[8V_{01}])+2\exp(-B^2\rho^2/[8V(p(h))])$. The first term bounds the probability that the sample denominator misses $B$ by more than $B/2$. The sample numerator minus the true probability times the sample denominator equals $E_f-(1-p)E_0-pE_1$, where the $E_j$ are the three mean errors. The second term bounds the probability that this quantity exceeds $B\rho/2$ in magnitude. Both terms follow from weighted Hoeffding bounds on independent bounded scores. Outside the two events, the probability error is at most $\rho$, giving height error at most $\delta$.

For $0<\delta\le U/8$, take the heights $U$ and $U-3\delta$. Their $\delta$-success intervals are disjoint. Put $p'=p(U-3\delta)$ and $g=p'-p(U)$. In the first preparation, assign the references click probabilities $1/4,3/4$, giving $b=1/2$. In the second, move those probabilities by $d_0,d_1$. The folded click probability changes by $bg+(1-p')d_0+p'd_1$. By weighted Cauchy–Schwarz, the sum of squared probability changes weighted by their record counts has minimum $(bg)^2/V(p')$. Equality is attained at $d_0=-(1-p')bg/[n_0V(p')]$ and $d_1=-p'bg/[n_1V(p')]$ with the corresponding folded change. Because $g\le1/8$ and $p'\in[1/4,1/2]$, these choices satisfy $-g\le d_0\le0$ and $-2g\le d_1\le0$. All probabilities stay in $[1/8,7/8]$, and the second gain is at least $1/4$.

The common-mixture chi-square bound gives relative entropy per record at most $64/7$ times the squared click-probability difference. Adding over independent records and using the two-point testing bound gives worst failure probability at least $\exp(-64(bg)^2/[7V(p')])/4$. Suppose the model admits both lower-bound preparations, the group counts are equal, and the cutoff and conditional laws are fixed, with positive lower bounds on the score contrast $D$ and the admitted gain $b$. Then for any fixed target failure probability $0<\alpha<1/4$, the bounds give sample size of order $U^6/\delta^2$. Application at actual zero heights also uses the classical RH critical-line calibration and the fixed prime-smoothed receiver.

### Height intervals with imperfect reference rays {#ou-fixed-lag-reference-errors}

Keep the shared affine comparator and allow the actual reference fidelities to vary independently in $r_0\in[0,e_0]$ and $r_1\in[1-e_1,1]$, with $0\le e_i\le1/8$. Take $U\ge2$ and put $J=[p(U),p(U/2)]$ for the height band $[U/2,U]$. The reference scores bracket the fold score, so the population ratio $t=(\mu_f-\mu_0)/(\mu_1-\mu_0)$ lies in $(0,1)$. Since $p=(1-t)r_0+tr_1$, the nominal probabilities compatible with $t$ form exactly the interval

$$
I_t=J\cap[t(1-e_1),\,t+(1-t)e_0].
$$

The interval has a witness using the full record. Fix the actual reference click probabilities at $1/4,3/4$ and the actual fold click probability at $1/4+t/2$. Each $p\in I_t$ admits reference fidelities giving that ratio. Choose $b=1/[2(r_1-r_0)]$ and $a=1/4-br_0$. Since $a\ge1/6$ and $a+b\le5/6$, the resulting probabilities are valid throughout the fidelity interval. With the same click probabilities and conditional record laws in all three groups, these heights give identical full-record laws. An independent constraint on $a,b$ further restricts the feasible interval.

Let $l_t,u_t$ be the endpoints of a nonempty $I_t$. The midpoint of the height interval $[p^{-1}(u_t),p^{-1}(l_t)]$ guarantees worst absolute error of half its width for the given $t$. This is also attainable as a lower bound in the worst case with full records, since the common-law construction realizes both extremes. Write $E=e_0+e_1$ and $c=60/289$. The minimax population error $R$ is the supremum of these radii over nonempty $I_t$ on the continuous band. It obeys

$$
\min(U^3E/16,cU/16)\ \le\ R\ \le\ \min(U/4,U^3E/(2c)).
$$

The upper bound uses $|I_t|\le E$ and the height-band width $U/2$. For the lower bound take $t$ at the midpoint of $J$ and write $w=|J|$. Then $|I_t|=\min(te_1,w/2)+\min((1-t)e_0,w/2)\ge\min(E/4,w/2)$. Combine $w\ge c/(2U^2)$ with the earlier secant bounds for the same probability gap.

For unit spinors measure preparation error by the projective chord distance $d([x],[y])=\min(\|x-y\|,\|x+y\|)$. Chord budgets $s_i\le\sqrt2$ at the ideal endpoint rays allow sharp fidelity deviations $e_i=1-(1-s_i^2/2)^2$. At the coincident endpoint, the chord gives a lower bound on the squared inner product. At the orthogonal endpoint, the Pythagorean decomposition gives an upper bound. Rotating in the real plane spanned by the two ideal references attains both bounds. When $e_i\le1/8$, the height error floor is of order $\min(U,U^3(s_0^2+s_1^2))$. Common left multiplication by a unit spinor preserves both chord distance and squared fidelity, so the interval applies in a jointly rotated observation frame. Its application at actual zero heights uses the classical RH calibration above. For a specified discrete zero catalogue, intersect the height interval with the catalogue.

### When the two reference rays rotate together {#ou-fixed-lag-common-rotation}

`ARGUED` Keep the same fixed-lag comparison in the real unit-quaternion model. Let $u,r$ be the ideal unit-fidelity and zero-fidelity reference spinors, so $\langle u,r\rangle=0$. Hold the comparison ray $[u]$ and the fold preparation fixed while both references are left-multiplied by one unit quaternion $\lambda$. Let its projective chord from the identity be at most $s\le\sqrt2$, with $e=1-(1-s^2/2)^2\le1/8$. Put $v=\bar\lambda u$, $y=1-\langle u,v\rangle^2$, and $x=\langle r,v\rangle^2$. The actual reference fidelities are $x,1-y$. The identity $\langle u,v\rangle=\operatorname{Re}\lambda$ and the squared orthogonal projection bound give $0\le x\le y\le e$. Every point of this triangle is attainable. For a unit spinor $w$ orthogonal to $u,r$, choose $v=\sqrt{1-y}\,u+\sqrt{x}\,r+\sqrt{y-x}\,w$ and take $\lambda=u\bar v$.

Keep the shared affine comparator and common conditional record laws. Then $p=t+(1-t)x-ty$ and $0<t\le p/(1-e)\le50/119<1/2$. Evaluating the linear expression at the triangle's vertices gives the exact interval

$$
I_t^{\mathrm{rot}}=J\cap[t(1-e),\,t+(1-2t)e].
$$

With the common motion confined to the plane spanned by $u,r$, we have $x=y$ and the interval is $J\cap[t,\,t+(1-2t)e]$. Each feasible point can use the preceding affine calibration with actual reference click probabilities $1/4,3/4$ and fold probability $1/4+t/2$. Thus all three full-record laws can coincide across compatible heights. The minimax population error is the supremum of the inverse-height interval's half-width. At the midpoint $t$ of $J$, both $t$ and $1-2t$ are at least $1/4$. The compatible probability interval then has width at least $\min(e/2,|J|)$. With $c=60/289$, the same height-to-probability secant bounds give $\min(U^3e/8,cU/8)\le R\le\min(U/4,U^3e/(2c))$ on the continuous height band. If the comparison ray and target also move by the same left multiplication, all corresponding squared fidelities retain their original values.

**Inversion from finitely many records.** Take confidence intervals $[\ell_j,u_j]$ for the three groups $j=0,1,f$. For example, with fixed counts $n_j$ and independent observations within each group, use the bounded score sample means and radii $\sqrt{2\log(6/\alpha)/n_j}$ clipped to $[-1,1]$. The union bound gives simultaneous coverage with probability at least $1-\alpha$. When $u_0<\ell_1$, compatible ratios form the interval $T$ of points in $[0,50/119]$ satisfying

$$
\ell_f\le(1-t)u_0+t u_1,\qquad (1-t)\ell_0+t\ell_1\le u_f.
$$

The interpolated reference means attain every value between the two corresponding endpoint combinations. If $T=[t_-,t_+]$ is nonempty, monotonicity of both endpoints gives the probability confidence interval $J\cap[(1-e)t_-,\,e+(1-2e)t_+]$. Invert it to obtain a height interval. Return the entire height band when the reference intervals touch, reverse order or overlap, or when either intersection is empty. This fallback preserves coverage.

**Common rotation implemented by a finite gate word.** `ARGUED` Keep the comparison ray and fold preparation fixed, and allow the same word from §38.18 to act selectively on the two reference preparations. For $u=q_D(1+i+j+k)/2$ and $r=q_D(1+i-j-k)/2$, write $n=\bar u r=-j$. The word acts as $q\mapsto Lq\bar R$ with factors in the binary tetrahedral group of order 24. If both output rays are produced by one left multiplier $\lambda$, the first fixes $[\lambda]=[Lu\bar R\bar u]$ and the second requires $Rn\bar R=\pm n$. The admissible right factors are the eight axial units $\pm1,\pm i,\pm j,\pm k$. Requiring the signed outputs to agree restricts the right factor to $\pm1,\pm j$. This criterion tests the two prepared rays.

With $e\le1/8$, a scalar right factor gives only the projective identity. For a pure coordinate right factor, set $A=uR\bar u$. A half-coordinate left factor has imaginary norm $\sqrt3/2$, which falls below the required $|\operatorname{Re}\lambda|\ge\sqrt{7/8}$. Only the three coordinate axes $\ell$ on the left need to be tested. Then
$$
y=1-(\ell\cdot A)^2,\qquad
x=\big((\ell\times A)\cdot(u n\bar u)\big)^2.
$$
At most one squared component per row and column reaches $7/8$. The attainable set is finite for the fixed $q_D$.

Take $q_D=(143+24j)/145$ and $e=1/8$. The attainable pairs are exactly $(0,0)$ and $(0,d)$ with $d=(6864/21025)^2$. The second is reached by $L=k,R=j$, with fitted common left multiplier $q_D^{-2}$. Under the convention of §38.18, use $g_2,g_1,g_1,g_2$ in that order on the left, then $g_2,g_1$ on the right. The common scale $64\cdot290$ clears the initial denominators of the two homogeneous integer preparations and makes all six divisions by $2$ admissible.

At the population ratio $t$, the two preparations give $p=t$ and $p=(1-d)t$. When $p(U)/(1-d)>p(U/2)$, each admitted ratio gives a unique height. In the other cases the largest height gap occurs at $t=p(U)/(1-d)$. The population minimax radius for continuous heights is therefore
$$
\frac{U-p^{-1}(p(U)/(1-d))}{2}.
$$
In fact $|p'(h)|/p(h)$ decreases strictly for $h\ge1$, so the height gap decreases with $t$. Two admissible affine calibrations give equal click probabilities in the three groups at the maximizing pair, and the common conditional laws make their full records identical. When the ratio intervals touch at a single endpoint, the two heights still differ by $U/2$. For fixed $d>0$, sufficiently high bands give unique inversion because $p(U)$ and $p(U/2)$ both tend to $1/4$.

`ARGUED` To distinguish the two preparations with finitely many records, put $k=1-d$, $a=p(U)$ and $b=p(U/2)$. The separation between the ratio intervals is $\Delta=a/k-b$. If $\Delta>0$, set the threshold $\tau=(b+a/k)/2$. Take mutually independent records in the three groups, with counts $n_0,n_1,n_f>0$, scores in $[-1,1]$ and a population reference-mean difference of at least $G_0>0$. Classify by the sign of $\bar S_f-(1-\tau)\bar S_0-\tau\bar S_1$. Its expectation is $(\mu_1-\mu_0)(t-\tau)$, so weighted Hoeffding bounds the error probability by $\exp[-G_0^2\Delta^2/(8V(\tau))]$, with $V(t)=1/n_f+(1-t)^2/n_0+t^2/n_1$. If $\Delta\le0$ and the model admits the preceding pair of affine calibrations, a common ratio in the overlap gives identical full record laws and worst-case classification error at least $1/2$. With the click bit as score, both calibrations give reference-mean difference $1/2$.

For $\Delta>0$, the same $V$ controls the lower bound. Compare the original preparation at height $U/2$ with the rotated preparation at height $U$, whose ratio is $t_B=a/k$. Start with reference click probabilities $1/4,3/4$ in the first world and shift them by $r_0,r_1$ in the second. The fold click probability changes by $r_f=\Delta/2+(1-t_B)r_0+t_Br_1$. Cauchy–Schwarz under the constraint $r_f-(1-t_B)r_0-t_Br_1=\Delta/2$ gives a minimum weighted squared difference $\sum_{j=0,1,f}n_jr_j^2=\Delta^2/(4V(t_B))$. Equality uses $r_0=-\Delta(1-t_B)/(2n_0V(t_B))$ and $r_1=-\Delta t_B/(2n_1V(t_B))$. Since $t_B\in[1/4,1/2]$ and $0<\Delta<1/16$, the reference click gap in either world is at least $3/8$, all click probabilities lie in $[1/8,7/8]$, and the second world's gain $(1/2+r_1-r_0)/k$ and intercept $1/4+r_0$ sum to less than one.

If the model admits these calibrations and $G_0\le3/8$, use the click bit as the score. Two-point testing gives a worst-case classification error of at least $\tfrac14\exp[-16\Delta^2/(7V(t_B))]$, since the relative entropy of the full records is at most $64/7$ times the weighted squared difference. The upper and lower exponents have the same order because $V(t_B)\ge4V(\tau)/9$. For total count $N$, $V(\tau)\ge4/N$, with equality for real allocations $(n_f,n_0,n_1)=N(1,1-\tau,\tau)/2$. After classifying the preparation, the earlier reference-ratio inversion applies. On the continuous height band the slope bounds give an inverse amplification of order $U^3$. For fixed $d>0$, $\Delta$ tends to $d/(4k)$, so the classification count stays bounded at fixed confidence. The count for fixed height precision still grows on the order of $U^6$, with the lower bound already supplied by the [two-point comparison within the original preparation](#ou-fixed-lag-two-ray-calibration). Applying the bounds to an actual zero catalogue requires admissible preparations with the corresponding height separations and the stated record laws.

**Two separations in a finite zero catalogue.** `ARGUED` If the apparatus admits only a finite catalogue of heights, the ratio for candidate $(h,j)$ is $t(h,j)=p(h)/k_j$, with $k_0=1$ and $k_1=k$. Classifying the preparation uses the minimum ratio distance over pairs with different $j$. To recover height to within $\delta$, use instead the minimum ratio distance $g_\delta$ over pairs with $|h-h'|>2\delta$. If there are no such pairs, the midpoint of the full catalogue's height range already achieves the tolerance. For $g_\delta>0$, keep the candidates whose ratios lie strictly within $g_\delta/2$ of the estimated ratio. If the ratio error is smaller than $g_\delta/2$, the true candidate is retained and the remaining heights have diameter at most $2\delta$. Their range midpoint achieves the tolerance. For the lower bound, choose a pair attaining the minimum separation. When its ratio gap is below $1/16$ and each candidate admits the affine calibration constructed above for its respective case, the same weighted squared-difference witness applies.

`CERT` Take only the second, third, and fourth positive zeros, whose heights lie in $[31/2,31]$. Evaluate $p(h)/k_j$ on published ordinate enclosures using exact rational arithmetic. The cross-class ratio gap lies between $0.02969$ and $0.02970$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. At $\delta=5/2$, the height gap $g_\delta$ lies between $0.00006478$ and $0.00006480$, attained by the original preparations at zeros 3 and 4. The critical-line theorem supplies the Cayley calibration for these candidates. The ordinate enclosures come from a separate numerical catalogue, and the preparations and comparator must satisfy the stated readout conditions. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Catalogue provenance and precision](https://www.lmfdb.org/zeros/zeta/Source) · [Three ordinates](https://www.lmfdb.org/zeros/zeta/list?N=2&limit=3).

The same catalogue gap criterion applies to [attitudes observed at departure and halfway across a spherical right triangle](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2). `ARGUED` For positive zero ordinate $h_j$, set the leg length to $e_j=2\arctan(1/(2h_j))$. The angle between the two attitudes is $a_j=\arcsin(\sin e_j/\sqrt2)$ on the direct route and $e_j$ on the wall route. The gate, initial fiber phase and laboratory frame are fixed within a trial. Given a preparation label $f(j)$, the threshold for identifying the route, measured in principal rotation angle per attitude, is
$$
r(f)=\tfrac14\min_{f(j)=f(k)}|a_j-e_k|.
$$
When each error is strictly smaller, the angle between the reports separates the candidates. The native right gates constrain the possible horizontal axes to two planes through the origin. A line in both planes supplies a common axis. The initial phases can align the two rotations about that axis, and fixed laboratory frames can split the angular gap evenly between the two readings, giving the same pair of reports at the threshold.

`CERT` Hide the index among the first 4,096 positive zeros. The closest pair uses zero 2,373 on the direct route and zero 3,582 on the wall route, giving $r\approx2.1424\times10^{-11}$ radians. Reporting the signs of $\cos(h_j\log p)$ at the six primes $2,3,5,7,11,13$ gives address 54 for both zeros, with the same sharp threshold. If the preparation device can look up one bit by index, the best table for this catalogue raises the threshold to about $4.5738\times10^{-8}$ radians. Giving different labels to all cross-route pairs less than $4r$ apart in angle requires coloring adjacent indices in the resulting graph differently. A two-color assignment attains the stated resolution, and an odd cycle of 1,825 edges gives the upper bound. [Zero ordinates and two interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296501635) · [Six-prime addresses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296566176) · [Optimal one-bit table and odd-cycle certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296639586)

**Guarantees under calibration bias.** `MODEL` Allow the fold's nominal probability to become $p(h)+e$ before the shared affine comparator, with $|e|\le\varepsilon\le1/16$. The offset is fixed across repeated trials, the full offset interval is allowed for each candidate, and the reference preparations follow the original model. The possible ratio for $(h,j)$ thus lies in the closed interval centered at $t(h,j)$ with half-width $\varepsilon/k_j$. An additional absolute error bound $r$ on the reported ratio increases every half-width by $r$.

`ARGUED` A uniform guarantee for the preparation label requires disjoint report intervals for every pair with different labels. A uniform height guarantee at tolerance $\delta$ requires disjoint report intervals for every pair with heights more than $2\delta$ apart. In either case each relevant pair must satisfy

$$
|t(h,j)-t(h',j')|>\varepsilon(1/k_j+1/k_{j'})+2r.
$$

The condition is also sufficient. Retain candidates whose report intervals contain the observation. They agree on the label, or the midpoint of their height range achieves tolerance $\delta$, according to the target. If the condition fails at $r=0$ and the model admits the earlier affine calibrations with reference clicks $1/4,3/4$ and common conditional record laws, the common ratio gives identical full record laws. If the incompatible candidates' ratio intervals have separation at least $g>0$, a statistical ratio error smaller than $g/2$ still gives the corresponding recovery guarantee.

`CERT` For the three zeros above, set $r=0$. The first $\varepsilon$ that prevents guaranteed classification lies in $(0.014,0.0141)$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. For height tolerance $5/2$, the first such $\varepsilon$ lies in $(0.00003239,0.00003240)$, attained by zeros 3 and 4 within either fixed label. Both thresholds use rational interval arithmetic on the same ordinate enclosures.

**Canceling a shared bias with opposite folds.** `MODEL` Use the [two opposite folds of the same spherical right-angle cell](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), retaining their orientation labels and sharing an affine comparator. Their nominal probabilities are $1/4\pm c(h)$, with $c(h)=p(h)-1/4$. Allow fixed offsets $e_+,e_-$ before the comparator, each of absolute value at most $\varepsilon\le1/16$, with an absolute half-difference at most $\eta\le\varepsilon$. In terms of their midpoint $e$ and half-difference $d$, the constraints are $|e|+|d|\le\varepsilon$ and $|d|\le\eta$. The midpoint and half-difference of the ratios $t_+,t_-$ are $m=(1/4+e)/k_j$ and $w=(c(h)+d)/k_j$. Taking the half-difference cancels the common bias $e$ and leaves a residual controlled by $\eta$.

`ARGUED` For two candidates, let $a=|1/(4k_j)-1/(4k_{j'})|$ and $b=|c(h)/k_j-c(h')/k_{j'}|$ be the absolute gaps of their unbiased midpoints and half-differences. Put $S=1/k_j+1/k_{j'}$. The distance between their permitted ratio sets in the original maximum norm is

$$
D=\max\{0,\ a+b-S\varepsilon,\ b-S\eta\}.
$$

The two candidates have perturbation sets of the same convex, centrally symmetric shape, scaled by $1/k_j$ and $1/k_{j'}$. Their difference set therefore has that shape scaled by $S$. The identity $\max(|\Delta m+\Delta w|,|\Delta m-\Delta w|)=|\Delta m|+|\Delta w|$ gives the lower bound from the total correction budget $S\varepsilon$ and the half-difference budget $S\eta$. To attain it, remove $y=\min(b,S\eta)$ from the half-difference gap and then remove $\min(a,S\varepsilon-y)$ from the midpoint gap. Setting $\eta=0$ recovers the distance $b+\max(0,a-S\varepsilon)$ for a fully shared offset.

If each reported ratio has absolute error at most $r$, a uniform label or height-tolerance guarantee holds exactly when every incompatible pair satisfies $D>2r$. If $D\le2r$, the midpoint of two ratio vectors attaining the minimum distance is a common report. With strict separation, retain compatible candidates and use their common label or the midpoint of their height range, as above.

For a known preparation label $j$ on the continuous height band $[H,U]$, take $H\ge1$ and $0<2\delta<U-H$. Here $a=0$, and $c$ is strictly decreasing and strictly convex on the band. The hardest incompatible height pairs approach $U-2\delta,U$. The uniform guarantee of height error at most $\delta$ holds exactly when $2\eta+2k_jr\le c(U-2\delta)-c(U)$. Equality still guarantees the tolerance because only heights strictly more than $2\delta$ apart are incompatible. For fixed $\delta$, the right-hand side is asymptotic to $\delta/(2U^3)$ as $U$ increases.

`CERT` For the same three zeros, set $\varepsilon=1/16$. All candidate pairs satisfy $a+b<S\varepsilon$. At $\eta=0$, the minimum $D$ for classifying the preparation lies in $(0.00001610,0.00001612)$, and for height tolerance $5/2$ it lies in $(0.00004867,0.00004870)$. At $r=0$, the same rational ordinate enclosures give the first colliding $\eta$ in $(0.00000760130,0.00000760132)$ and $(0.00002296991,0.00002296993)$, respectively. The critical pairs are the two preparations at zero 4 and the original preparation at zero 3 paired with the rotated preparation at zero 4. At each threshold, an incompatible pair already yields identical ratios in both orientations.

**Ratios and clicks with orientation labels removed.** `ARGUED` If the apparatus returns the two computed ratios as an unordered pair, sort both pairs and take the maximum coordinate difference. Matching in sorted order gives a distance no larger than cross matching. Swapping the two coordinates negates the half-difference and preserves the allowed offsets and report-error bounds. Thus for unordered reports the same formula for $D$ applies with $b$ replaced by $\big||w_0|-|w'_0|\big|$, where $w_0,w'_0$ are the nominal signed half-differences. Here $w_0=c(h)/k_j$ is positive, so the sharp preparation and height tolerances still apply. If the physical target includes the sign of the half-difference, $w_0$ and $-w_0$ give the same unordered report set.

`MODEL` Suppose the apparatus removes labels before aggregation and records only the total number $N$ of clicks in each pair. Each pair consists of independent Bernoulli trials in the two orientations, and the pairs are independent. The click probabilities are $u+v,u-v$, with a fixed common baseline $u$ bounded away from $0$ and $1$, and $v=g\,c(h)$ for a known gain $g>0$. This model sets the antisymmetric calibration offset to zero. The probabilities of $N=0,1,2$ in order are

$$
\big((1-u)^2-v^2,\ 2u(1-u)+2v^2,\ u^2-v^2\big).
$$

`ARGUED` On the continuous height band $[H,2H]$, for sufficiently large $H$, estimating height to a fixed absolute tolerance $\delta>0$ at fixed confidence greater than $1/2$ requires $\Theta(H^{10}/\delta^2)$ pairs when observing only $N$. Sample means estimate $u=\mathbb E N/2$ and $\Pr(N=2)$. Use them to estimate $v^2=u^2-\Pr(N=2)$, project onto its admissible interval, and invert. At fixed confidence both estimation errors are of order the reciprocal square root of the pair count, and $|(v^2)'|$ is of order $H^{-5}$ on the band. When the two labels are retained on every pair, half the signed click difference estimates $v$ directly, and $|v'|$ of order $H^{-3}$ gives $\Theta(H^6/\delta^2)$ pairs. For lower bounds, use two heights in the band separated by $3\delta$ with the same $u=1/2$. Bounds on the squared differences of the finite probability tables give per-pair relative entropies of at most $O(\delta^2 H^{-10})$ for the total and $O(\delta^2 H^{-6})$ for labeled clicks. Two-point testing gives the stated lower bounds.

**Sample lower bounds for actual zero catalogues.** `ARGUED` If the apparatus can prepare all positive zeros in $[H,2H]$, the [critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the bound on the argument term supply actual ordinates for the lower bound. Let $N_+(T)$ count with analytic multiplicity and include the upper endpoint. In the Riemann–von Mangoldt formula the derivative of the main term is $(2\pi)^{-1}\log(T/(2\pi))$ and the remainder is $S(T+0)+O(T^{-1})$. Applying the critical-line theorem to the estimate of Carneiro, Chandee and Milinovich gives $|S(T+0)|\le(1/4+o(1))\log T/\log\log T$ uniformly at endpoints in the band. Fix $\sigma>0$ and put $\ell=(\pi+\sigma)/\log\log H$. Across any window of length $\ell$ in the band, the main term increases by $((\pi+\sigma)/(2\pi)+o(1))\log H/\log\log H$. The change in the remainder has absolute value at most $(1/2+o(1))\log H/\log\log H$, so every $(t,t+\ell]\subset[H,2H]$ contains a zero. [Argument bound, Section 1 and Theorem 1](https://arxiv.org/pdf/1503.00955)

For $0<\delta\le H/10$, set $\tau=\max(\delta,\ell)$ and take one zero from each of the two windows starting at $3H/2$ and $3H/2+4\tau$. Their ordinates differ by between $3\tau$ and $5\tau$, hence by more than $2\delta$. Using these two points in place of the continuous height pair replaces $\delta^2$ by $\tau^2$ in the per-pair relative entropy bounds. This gives $\Omega(H^{10}/\tau^2)$ pairs with only totals and $\Omega(H^6/\tau^2)$ with labels retained. The previous estimators and derivative bounds give the corresponding upper bounds $O(H^{10}/\delta^2)$ and $O(H^6/\delta^2)$ uniformly over this range of $\delta$. If $\liminf_{H\to\infty}\delta\log\log H>0$, including fixed $\delta>0$, then $\tau=O(\delta)$ and the orders match. An apparatus restricted to a selected subcatalogue still needs a pair with comparable separation in that subcatalogue.

**Finite catalogues and the mean spacing scale.** `ARGUED` For a nonempty finite catalogue in $[H,2H]$, let $d_\delta$ be the smallest height difference strictly greater than $2\delta$. If no such pair exists, return the midpoint of the full height range. Otherwise, in the same click model at fixed confidence greater than $1/2$, estimating height to tolerance $\delta$ requires $\Theta(H^{10}/d_\delta^2)$ pairs with only totals and $\Theta(H^6/d_\delta^2)$ with labels retained. Let $G$ be the smallest gap on $v^2$ or $v$, respectively, among incompatible pairs. Estimate that scalar to error $G/3$, and retain the candidates within $G/3$ of the estimate. Their height range has width at most $2\delta$. The pair attaining $G$ gives the matching lower order by taking $u=1/2$ for both candidates. The derivative bounds give $G$ of order $H^{-5}d_\delta$ and $H^{-3}d_\delta$, respectively, with constants allowed to depend on the fixed gain.

To find a pair of actual zeros, it suffices to find two nonempty windows. Set $\ell_0=2\pi m/\log H$ for a sufficiently large fixed $m$. Riemann–von Mangoldt gives $N_+(t+\ell_0)-N_+(t)=m+S(t+\ell_0)-S(t)+O(\ell_0+H^{-1})$ in the band, omitting endpoints that coincide with zeros in the integral. Fujii's second-moment bound thus limits the measure of empty-window starts to $O(H\log(2+m)/m^2)$. Choose $m$ so this is less than $H/16$. Put $\tau_0=\max(\delta,\ell_0)$ and let the windows start at $t\in[H,5H/4]$ and $t+4\tau_0$. For $0\le\delta\le H/10$ both windows lie in the band for sufficiently large $H$. The two empty-window conditions exclude a total measure of at most $H/8$, so some pair of actual ordinates is separated by between $3\tau_0$ and $5\tau_0$. [Fujii's second moment, Proposition 2](https://arxiv.org/pdf/2503.15449v4#page=4)

Consequently, in the complete zero catalogue $d_\delta$ is at most a constant multiple of $\max(\delta,1/\log H)$. If $\liminf_{H\to\infty}\delta\log H>0$ and $\delta\le H/10$, this bound and $d_\delta>2\delta$ give matching sample orders. Finer accuracy can be quantified using the actual $d_\delta$ of the catalogue. The unconditional second moment gives the two-window witness. The frozen critical-line theorem supplies the Cayley coordinates for the corresponding actual-zero preparations.

## The exact finite-gap threshold at the two quarter-turn allocations {#frame-test-quarter-turn-threshold}

`ARGUED` Compare the rotation-angle balls of radii $\alpha-t$ and $\pi-\alpha-t$ around the identity and the half-turn about $i$. Each candidate rotor reports $Rp,Rq$ for two transverse unit probes in a common orthogonal laboratory frame. For $\alpha=\pi/4$ or $\alpha=3\pi/4$, the best clean box distance equals the geodesic bound $2\sin t$ exactly when $0<t\le t_*$. The threshold is the unique solution on $(0,\pi/4)$ of

$$
\sqrt2\cos t_*-(\sqrt2-1)\sin t_*=1,\qquad t_*=0.5400195394\ldots.
$$

The two axial geodesic pairs give the upper bound. A design attaining it must saturate a laboratory coordinate at each contact. For two nonparallel probes, a contact with only one saturated coordinate admits a transverse perturbation that lowers the distance. For parallel probes the meridians of the single reported direction supply a displacement avoiding all coordinate axes. Thus only two orthogonal probes whose contact tangents both align with laboratory axes can attain the bound. At $\alpha=\pi/4$ this is the frame given by $j,k$ as probes and the laboratory axes obtained by turning the transverse plane by $\pi/4$ about $i$. The two balls can be exchanged by left multiplication by the half-turn, giving the conclusion at $3\pi/4$. [Saturated coordinates and the transverse perturbation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298071457)

### Reducing the planar box distance {#frame-test-quarter-turn-reduction}

Write a lift as $a+bi+xj+yk$ and use $w=a+\mathrm{i}b$, $v=x+\mathrm{i}y$ for its two complex coordinates. The planar rotation block is $z\mapsto w^2z+v^2\bar z$. Put $\ell=\alpha-t$, $A=\cos(\ell/2)$, $B=\sin((\alpha+t)/2)$, $\beta=B^2$, and $m=\sqrt2\sin t$. Choose lifts with $a_1\ge A$, $b_2\ge B$. A common half-turn about $j$ conjugates the two rotors, swaps the two laboratory plane axes up to sign, and allows $a_2\ge0$ after changing the sign of the second lift.

Let $P_r=\operatorname{Re}w_r^2$, $Q_r=\operatorname{Im}w_r^2$, $S_r=|v_r|^2$ and set $p=P_1-P_2$, $q=|Q_2-Q_1|$, $s=|S_2-S_1|$. Grouping the four planar entries by the two diagonals gives maxima $|\operatorname{Re} c|+|\operatorname{Re} d|$ and $|\operatorname{Im} c|+|\operatorname{Im} d|$, where $c,d$ are the rotated differences of $w^2,v^2$. The average of these maxima gives a lower bound of $\max(p,q)+s/\sqrt2$ on the planar box norm multiplied by $\sqrt2$. Also

$$
p=m+S_1+S_2+2(a_1^2-A^2+b_2^2-\beta).
$$

The largest entry from the $w^2$ difference alone is $(p+q)/\sqrt2$. A pair strictly below $2\sin t$ must therefore satisfy $q<m\le p$. At fixed $w_1,w_2$, varying the transverse phases lets the $v^2$ difference have arbitrary direction with smallest radius $s$. For $p\ge q$, the minimum scaled planar norm is $p+g(s,q)$, where

$$
g(s,q)=
\begin{cases}
q,&s\le\sqrt2q,\\
\sqrt{s^2-q^2},&s\ge\sqrt2q .
\end{cases}
$$

If the radius fits in the slack of the smaller component maximum, assign it to that component. Otherwise balance the two maxima using the circle of radius $s$. The resulting value is nondecreasing in $s$.

Put $h=\sin\ell=1-2\beta$, $K=\cos\ell=h+m$, and $k=1+1/\sqrt2$. For $Y=b_2^2\ge\beta$ write $S_Y(a)=1-Y-a^2$. Define $a_+(Y)$ by the positive-side balance equation

$$
2\sqrt Y\,a_+(Y)-h=\frac{S_Y(a_+(Y))}{\sqrt2}.
$$

At $Y=\beta$ this root lies in $(0,\sqrt{1-\beta})$. The geodesic pair and this balance point give two scaled planar values $2m$ and $m+k S_\beta(a_+(\beta))$. Write $L$ for their minimum.

Suppose a pair strictly undercuts $L$. The averaging bound gives $kS_2+2(Y-\beta) < k S_\beta(a_+(\beta))$, so

$$
a_2^2>a_+(\beta)^2+(3-2\sqrt2)(Y-\beta).
$$

Since $a_+(\beta)/B\ge h/(2\beta)\ge\tan(\ell/2)$ and $\sqrt2-1\ge\tan(\ell/2)$, this gives $a_2/\sqrt Y\ge\tan(\ell/2)$. Replace the first lift by the axial geodesic lift of angle $\ell$ and increase $a_2$ at fixed $Y$ to keep $Q_2-Q_1$ fixed. The new $Q_2$ is at most $h+q<K-2(Y-\beta)$ by $p+q<L\le2m$. It is feasible because $2\sqrt{Y(1-Y)}+2Y$ is concave on $[\beta,1]$ and both endpoint values are at least $K+2\beta=1+m$.

When $\ell>0$, the increase in $Q_1$ is at least $S_1\cot(\ell/2)$ by the square-root difference at fixed $A$. Thus $a_2^2$ increases by at least $S_1$, making both $p$ and $s$ weakly decrease. When $\ell=0$, the first ball already consists of the identity. In both cases a strict planar undercut of $L$ would persist with the first lift on the geodesic.

### The first loss of the geodesic bound {#frame-test-quarter-turn-loss}

With the first lift fixed, the scaled planar objective for a possible strict undercut is $K+2Y-1+S_Y(a)+g(S_Y(a),|2\sqrt Y\,a-h|)$. If $Y\ge A^2$, the first term $K+2Y-1$ is at least $2K\ge2m$. On $[\beta,A^2]$, the balanced region in $a\in[0,\sqrt{1-Y}]$ is an interval. The objective there is concave by the geometric mean of the two nonnegative concave functions $S_Y(a)\pm(2\sqrt Y\,a-h)$. Each exterior branch is also concave. It suffices to compare the two endpoints in $a$ and the balance points.

At $a=0$ the objective is at least $K+2Y-1+k(1-Y)$, increasing in $Y$ and larger than $L$ at $\beta$. At $a=\sqrt{1-Y}$ the objective is $K+2Y-1+2\sqrt{Y(1-Y)}-h$, which is concave in $Y$ with both endpoint values at least $2m$. Among balance points, the largest root $a_+(Y)$ has the least $S_Y$. The balance equation makes $a_+(Y)$ decreasing in $Y$, so the derivative of $S_Y(a_+(Y))$ is at least $-1$ in the interior. Consequently the balance value $K+2Y-1+kS_Y(a_+(Y))$ increases in $Y$ and takes its minimum at $\beta$. This proves that the minimum planar distance in the aligned frame is $L/\sqrt2$.

Put $\gamma=1/k=2-\sqrt2$, $C^2=1-\beta$, and $a_+=a_+(\beta)$. When $C^2>\gamma m$, testing the balance equation at $a=\sqrt{C^2-\gamma m}$ shows that $S_\beta(a_+)<\gamma m$ exactly when

$$
2B\sqrt{C^2-\gamma m}<K-\gamma m .
$$

Squaring and using $K=h+m$ gives $4\beta-2K+\gamma m>0$, equivalent to $\sqrt2\cos t-(\sqrt2-1)\sin t<1$. When $C^2\le\gamma m$, the strict inequality for $S_\beta(a_+)$ follows from $a_+>0$. The trigonometric expression decreases strictly and crosses one between $\pi/6$ and $\arctan(2/3)$. In particular $C^2>\gamma m$ for all $t\le t_*$, so on that interval the planar minimum equals $2\sin t$.

For $t>t_*$, the planar distance cannot decrease with $t$ because the balls are nested, so it is at least $2\sin t_*>1$. The balance pair uses the first rotor on the geodesic and the second with $a=a_+$, $b=B$, and $v=\sqrt{S_\beta(a_+)}e^{\mathrm{i}\pi/8}$. Its axial differences are at most one. Thus the full aligned-frame distance equals $L/\sqrt2$ for every gap. Above $t_*$ this frame falls strictly below the geodesic bound. Continuity in the design on the compact space of probe pairs and orthogonal frames makes the optimum strictly smaller as well.

## The small-gap limit near a quarter-turn allocation {#ou-frame-quarter-turn-crossover}

`ARGUED` The candidate rotations lie in rotation-angle balls of radii $\alpha-t,\pi-\alpha-t$ around the identity and the half-turn about $i$. Two transverse unit probes report their rotated directions in a common laboratory frame. The clean box distance minimizes the maximum absolute coordinate difference over one rotation from each ball. Let $D_{\rm ax}$ be the largest such distance over probe directions and frames with one coordinate line parallel to $i$. The two axial witnesses have signed angles $\pm(\alpha-t)$ and $\pm(\alpha+t)$, with the same sign within each pair. Set $\alpha=\pi/4+\eta\sqrt t$, with $\eta$ fixed. Then

$$
\lim_{t\downarrow0}\frac{2\sin t-D_{\rm ax}(\alpha,t)}{t^2}
=\min\{(2\sqrt2-2)\eta^2,\sqrt2\}.
$$

With the native probes $j,k$ held fixed, the corresponding limit is $\eta^2$ and allowing all laboratory frames gives the same value. The geodesic alignment bound for the two native axes is $2\sin t\cos(\alpha-\pi/4)$ near this angle. The planar frame at azimuth $\pi/4$ attains it for sufficiently small $t$ along the scaling above. Both the joint limit and the exact finite-gap result use the same transverse reports. [Native alignment calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925) · [The finite-gap threshold](https://github.com/the-omega-institute/trureturing-books/pull/4873)

### Two contact coordinates at quadratic order {#ou-frame-quarter-turn-crossover-contact}

At the orthogonal aligned limit, let $X,Y$ be the transverse components of the two lifts divided by $t$ after removing the common axial quaternion phase. Put $\lambda=1+\sqrt2$, $A=\lambda|X|^2+\lambda^{-1}|Y|^2$, and $B=\operatorname{Im}(Y^2-X^2)$. The two near-saturated coordinates have transverse changes $A+B$ and $A-B$ in units of $t^2$. The opposite signs follow because the probes differ by $\pi/2$, so the anti-linear term changes sign in their two tangent frames. The axial entries require $|\operatorname{Re}(Y-X)|,|\operatorname{Im}(Y-X)|\le1$.

Let $a,b$ denote the geodesic projection losses of the two near-saturated coordinates at one contact, divided by $t^2$. The smallest quadratic readout is the minimum of $\max(A+B-a,A-B-b)$. Its deficit from zero is $(a+b)/2-H(|a-b|/2)$, where

$$
H(z)=
\begin{cases}
(\sqrt2-1)z,&0\le z\le2,\\
z^2/(2\sqrt2)+\sqrt2-z,&2\le z\le2\sqrt2,\\
z-\sqrt2,&z\ge2\sqrt2 .
\end{cases}
$$

By reflecting the diagonal one can take $z=(a-b)/2\ge0$ and minimize $A+|B-z|$. For $0\le\mu\le1$, complete the square in $A-\mu B$ at fixed $U=Y-X$. Its minimum is the quadratic form of $[(1-\mu^2)I-2\mu J]/(2\sqrt2)$ on $U$, where $J$ interchanges the two real coordinates. On the axial square this minimum is zero for $\mu\le\sqrt2-1$, and $(1-\mu^2-2\mu)/\sqrt2$ otherwise. The latter value uses a diagonal corner. Adding $\mu z$ and maximizing gives the displayed lower bound. Up to $z=2$ use $X=0$ and a diagonal $Y$ with $|Y|^2=z$. From $2$ to $2\sqrt2$, take $U$ at the diagonal corner and the square-completing lift pair with $\mu=z/\sqrt2-1$, giving $B=z$. Above $2\sqrt2$ use the pair at that endpoint, for which the cost grows with slope one.

### Passage to the two-contact optimum {#ou-frame-quarter-turn-crossover-optimum}

Fix the first probe. Write the probe separation as $\pi/2+2v\sqrt t$ and the laboratory azimuth as $\pi/4+(u+v)\sqrt t$. In units of $\sqrt t$, the alignment offsets are $(\eta-u-v,\eta-u+v)$ at one contact and $(-\eta-u-v,-\eta-u+v)$ at the other. Squaring gives the geodesic projection losses in units of $t^2$. Thus the two deficits take the form $f(x,v)=x^2+v^2-H(2x|v|)$ with $x=|\eta-u|$ or $|\eta+u|$.

For $x>0$, put $z=2x|v|$. The first branch of $x^2+z^2/(4x^2)-H(z)$ has unrestricted minimum $(2\sqrt2-2)x^2$, feasible for $x^2\le1+\sqrt2$. The last has minimum $\sqrt2$ when $x^2\ge\sqrt2$ and a larger boundary value otherwise. On the middle branch the expression is concave or affine when $x^2\ge1/\sqrt2$, so an endpoint suffices. For $x^2<1/\sqrt2$ it increases on the middle branch. The two unrestricted minima cross within their joint feasibility interval. At $x=0$ use $v=0$. Hence $\min_v f(x,v)=\min\{(2\sqrt2-2)x^2,\sqrt2\}$. This is nondecreasing in $x$. One contact has $x\ge|\eta|$, and $u=0$ lets both use the same minimizing $v$.

To pass from the contact model to the measured distance, the geodesic witness bounds the minimum report difference by $2\sin t$. When the probe sine stays bounded away from zero, their reports and their cross product reconstruct the rotation with bounded inverse. The rotations in any minimizing pair are therefore $O(t)$ apart and have a common subsequential limit at one of the two axial contacts. Sign-coherent unit lifts are also $O(t)$ apart. Expand a directed near-saturated readout at the exact axial witness for that gap. The first real part is at least $\cos((\alpha-t)/2)$ and the second axial part is at least $\sin((\alpha+t)/2)$. The remaining components are positive square roots near the contact. Their smoothness gives positive inward coefficients and a remainder small relative to the sum of the inward deviations and squared transverse components.

One coordinate with geodesic projection loss $O(t^2)$ suffices to localize the pair. Completing the square in $A+B$ or $A-B$ gives a positive bound on the sum of squared transverse components up to a constant times the squared transverse difference. The difference is $O(t)$ before scaling. Absorbing the smooth remainder yields transverse components $O(t)$ and inward deviations $O(t^2)$. Both directed entries have positive inward coefficients, so discarding those contributions gives a lower bound on the measured norm. Conversely choose a scaled contact pair and set the inward deviations to zero. Each fixed transverse pair gives feasible unit lifts for small enough $t$. Scale the pair towards zero before sending $t$ to zero if it lies on the axial square boundary. The axial entries then have strict first-order slack, and the other planar entries have strict slack at the orthogonal limit.

These comparison designs yield deficit $O(t^2)$, forcing at least one coordinate at each contact of an optimizing design to have alignment error $O(\sqrt t)$. For a nonparallel, nonorthogonal limiting pair the same probe must saturate both contacts because the limiting shift is $\pi/2$ modulo the laboratory lines. Its two alignment offsets differ by $2\eta\sqrt t$, so the geodesic witnesses force deficit coefficient at least $\eta^2$. For an orthogonal limiting pair with an unbounded scaled azimuth or probe displacement, one entry has bounded loss at each contact and the other has divergent loss in units of $t^2$ on a subsequence. Use the one-coordinate minimizing pair from $\mu=1$ with strict axial slack. The suppressed entry has bounded transverse correction and cannot control the maximum. This forces coefficient at least $\sqrt2$.

A parallel limiting pair is excluded by taking successively larger fixed transverse test differences. In the coordinates of its saturated probe, take $Y-X=x+\mathrm{i}y$ at the rescaled level with $0<|y|<1$ fixed and $x$ of the opposite sign. Its axial entries depend only on $y$ in the limit. Both nearly parallel saturated probes have the same quadratic correction $\sqrt2xy$ after sign correction and square completion. Each fixed test is feasible for small enough $t$ and keeps all other entries slack. The coefficient of the deficit can thus exceed any fixed bound, contradicting the comparison designs. The remaining case has bounded scaled offsets and reduces to the two-contact optimum above.

### Persistence for the two native axes at finite gaps {#ou-frame-quarter-turn-native-persistence}

For every fixed $0<t_0<t_*$, the best box distance over laboratory frames for $j,k$ stays equal to $2\sin t\cos(\alpha-\pi/4)$ near $(\pi/4,t_0)$. Here $t_*$ is the root of $\sqrt2\cos t_*-(\sqrt2-1)\sin t_*=1$. Characterize the central equality pairs in the frame at azimuth $\pi/4$. For the lifts write $a_j,b_j$ for their real and axial parts and $S_j=1-a_j^2-b_j^2$. In this subsection put $\ell=\pi/4-t_0$, $A=\cos(\ell/2)$, $\beta=\sin^2((\pi/4+t_0)/2)$, $Y=b_2^2$, $K=\cos\ell$, $h=\sin\ell$, $m=\sqrt2\sin t_0$, and $\kappa=1+1/\sqrt2$. Thus $Y\ge\beta$. Write $S_Y(a)=1-Y-a^2$. The positive balance root $a_+(Y)$ satisfies $2\sqrt Y\,a_+(Y)-h=S_Y(a_+(Y))/\sqrt2$.

The scaled balance value $m+\kappa S_\beta(a_+(\beta))$ exceeds $2m$. A pair attaining $2m$ satisfies $\kappa S_2+2(Y-\beta)\le m<\kappa S_\beta(a_+(\beta))$. Use the first-lift replacement of the finite-gap calculation with weak upper inequalities. After common conjugation by the half-turn about $j$ if needed, replace the first lift with the positive axial boundary lift at fixed $Y$ and signed difference $2a_2b_2-2a_1b_1$. This weakly decreases $s=|S_2-S_1|$ and strictly decreases $p=(a_1^2-b_1^2)-(a_2^2-b_2^2)$ unless the first lift is already axial at this endpoint. A strict decrease would contradict equality in the scaled planar objective $p+g(s,|2a_2b_2-2a_1b_1|)$. [Planar reduction and first-lift replacement](https://github.com/the-omega-institute/trureturing-books/pull/4873)

With the first lift fixed, the balance points and the $a_2=0$ endpoint have value strictly above $2m$. At the other endpoint $a_2=\sqrt{1-Y}$ the concave value has endpoint values $2m$ at $\beta$ and $2K>2m$ at $A^2$. Thus $Y=\beta$ is required, and concavity on each branch excludes every non-endpoint minimizer. The only two central minimizing pairs are the positive and negative axial geodesic pairs, both also minimizing the full report.

Continuity and compactness then force nearby minimizing pairs for azimuth $\pi/4$ to lie in those two neighborhoods. In the positive neighborhood, write the planar report with probes $j,k$ as its two columns. The lower-left entry minus the upper-right entry divided by two removes the anti-linear terms. In the difference of reports this gives $F_2-F_1$, where $F_j=F(a_j,b_j)$ and $F(a,b)=\sqrt2 ab-(a^2-b^2)/\sqrt2$. Here $\partial_b F>0$ and $\partial_a F<0$, since at both limiting lifts $a>b>0$. Removing the first transverse part at fixed $a_1$ increases $F_1$, and removing the second at fixed $b_2$ decreases $F_2$. The axial angle constraints then bound their difference below by $\sin(\alpha+t-\pi/4)-\sin(\alpha-t-\pi/4)$. Common conjugation handles the negative pair. The geodesic upper bound gives equality, uniformly for $t_0$ in any compact subinterval of $(0,t_*)$ by a finite cover. The same local derivative argument works as $(\alpha,t)\to(\pi/4,0)$ because nonparallel native probes localize the minimizing pair to a contact, proving the native joint limit.

### The native transition curve near the branch tie {#ou-frame-quarter-turn-native-transition}

Now take $(\alpha,t)$ close to $(\pi/4,t_*)$. Keep the natives $j,k$ and first fix the azimuth $\phi=\pi/4$. Use $B=\sin((\alpha+t)/2)$, $\beta=B^2$, $h=\sin(\alpha-t)$, $M=2\sin\alpha\sin t$, and $N=2\cos\alpha\sin t$. Let $S_+=1-\beta-a_+^2$ with $2Ba_+-h=S_+/\sqrt2$. The canonical frame distance is

$$
\frac{M+\min(N,\kappa S_+)}{\sqrt2}.
$$

At the central parameters the equality argument uses $m=\kappa S_+$. The lower bounds $a_+/B\ge h/(2\beta)$ and $\sqrt2-1$ are both strictly larger than $\tan((\alpha-t)/2)$ there, so the weak inequalities still justify the first-lift replacement. The endpoint comparisons in the planar minimization now retain both the axial and the balance witnesses, with $Y=\beta$ in each. At a balance witness the transverse squared amplitude lies entirely in the smaller planar component and can have either sign there. The axial entries have absolute differences at most one. Therefore compactness localizes any nearby minimizer to an axial or balanced neighborhood. The axial neighborhood gives the geodesic value $(M+N)/\sqrt2$ by the antisymmetric projection estimate above.

In a balanced neighborhood the planar minimum remains $p+g(s,q)$ in the same scaled units, with $p>q>0$ and $q=2a_2b_2-2a_1b_1$. Replacing the first lift at fixed $Y$ and $q$ stays feasible, since the second lift has strictly positive transverse mass and $a_2/\sqrt Y>\tan((\alpha-t)/2)$ at the central witness. The replacement weakly decreases $p,s$. With the first lift axial, put $S=1-Y-a_2^2$. Below the balance point, $S+\sqrt{S^2-q^2}$ decreases with $a_2$ by $S'<0$ and $q'>0$. Above the point, $S+q$ increases locally because $a_2<\sqrt Y$. At the central root the latter inequality follows by testing the balance equation at $a_2=B$ and using $h<1/3$. The positive balance root decreases with $Y$, so $dS/dY\ge-1$ along it. Thus the full scaled balance value increases with $Y$ at rate at least $2-\kappa$ and is minimized at $\beta$. The axial entries of the balance witness remain below the planar value in this neighborhood.

For arbitrary laboratory frames, the upper bound $(M+N)/\sqrt2$ is attainable there exactly when

$$
(\cos\alpha+\sin\alpha)\cos t-
[\sin\alpha-(\sqrt2-1)\cos\alpha]\sin t\ge1 .
$$

For the canonical frame this follows by testing the balance equation at $a_2=\sqrt{1-\beta-\gamma N}$, where $\gamma=1/\kappa$. The balance value lies below the geodesic value exactly when $2B\sqrt{1-\beta-\gamma N}<\sin(\alpha+t)-\gamma N$. Both sides are positive near the tie. Squaring reduces the inequality to $4\beta-2\sin(\alpha+t)+\gamma N>0$, which reverses the displayed criterion.

To see that the criterion also applies when the frame varies, put $\delta=|\alpha-\pi/4|$. Both geodesic pairs must saturate the frame bound. If they use the same laboratory line, the two witnessing tangent lines are $2\delta$ apart in the projective angle, and the laboratory line must be their transverse midpoint. If they use different laboratory lines, the two tangents are $\pi/2-2\delta$ apart. Equality in the triangle inequality for the orthogonal laboratory lines puts both on the transverse circle, extending the arc of the tangents by $\delta$ at each end. These positions give the canonical transverse axes. If only the midpoint line is transverse and the complementary frame is tilted, then only one entry saturates at the positive contact. Vary the second lift at fixed axial part. The quadratic coefficient of the saturated entry can be made $\sin\phi-\cos\phi\tan((\alpha+t)/2)-1<0$ by the transverse phase. The other entries have strict slack, so the norm decreases. The same single-entry perturbation applies at $\delta=0$. Hence a frame attaining the upper bound must be canonical up to signs and coordinate permutations. Compactness of the frame space gives strict loss when the canonical balance branch is smaller.

The equality boundary is a smooth graph $t_c(\alpha)$ through $t_c(\pi/4)=t_*$, since the $t$-derivative of its left side is negative there. Its slope is

$$
t_c'(\pi/4)=-\frac{\sin t_*}{\sqrt2\sin t_*+(\sqrt2-1)\cos t_*}
=-0.4750152029\ldots .
$$

### Optimality of the planar frame on the balance branch {#ou-frame-quarter-turn-native-frame-optimum}

The same two-branch formula gives the best distance over all frames near the tie. At the positive balance witness, write $F=(M+\kappa S_+)/\sqrt2$, $S=S_+$, and choose a positive real transverse square in laboratory coordinates. The difference of planar reports is then $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its axial row is $(z_p,z_q)$ with Euclidean norm $2\sqrt{S(1-S)}>0$. The axial row and the upper-left entry are strictly slack.

At fixed $b_2=B$, the derivatives of the two active off-diagonal absolute entries in $a_2$ are $L'=\sqrt2(B-a_+)>0$. The derivative of the active diagonal absolute entry is $H'=-\sqrt2(B+a_+)-2a_+<0$. Varying the squared transverse phase changes the two off-diagonal absolute entries oppositely, with speed $S$, and leaves the active diagonal unchanged to first order. Thus the two equations equalizing the three active entries have invertible derivative in $a_2$ and the phase. The implicit function theorem supplies feasible equalized witnesses in a neighborhood of the frame, with all other entries still slack.

For an infinitesimal laboratory rotation vector $\omega$ in the oriented canonical frame, the report rows change by $-[\omega]_\times$ acting on the report. The mean signed change of the two off-diagonal absolute entries and the signed change of the active diagonal are

$$
L_{\rm fr}=(F-S)\omega_3+(z_p\omega_1+z_q\omega_2)/2,\qquad
H_{\rm fr}=-F\omega_3-z_q\omega_1 .
$$

The equalized witness changes by $\ell(\omega)=(-H'L_{\rm fr}+L'H_{\rm fr})/(L'-H')$. Its transverse part is nonzero since $(z_p,z_q)\ne0$. At the tie $F=(1+\sqrt2)S$, its axial coefficient has numerator $S[(4+3\sqrt2)a_+-\sqrt2 B]>0$. Indeed, $a_+/B\ge\sqrt3-\sqrt2$ from the balance equation with $h\ge0$ and $\beta\le1/2$. Both nonzero components persist near the tie.

Conjugating the witness by quarter turns about $i$ preserves the candidate balls and permutes and signs the probe and laboratory coordinates. Its four copies rotate the transverse part of $\ell$ and preserve its axial part. Conjugating by the half-turn about $j$ reverses the axial part. For $\omega_3\ne0$, the average of the four copies with axial sign opposite $\omega_3$ is negative. For $\omega_3=0$, one of the four rotated transverse parts is negative on $\omega$. On the unit sphere the smallest orbit functional is therefore bounded above by a negative constant. The resulting smooth test pairs give distance at most $F-c\|\omega\|+O(\|\omega\|^2)$ with $c>0$ uniform near the tie.

By continuity and the central equality-frame characterization, every maximizing frame is near the canonical frame up to signed permutations when the parameters approach the tie. The geodesic upper bound gives optimality when its branch is smaller. When the balanced branch is smaller, the strict local descent of its witness bound gives optimality as well. The exact maximum over frames is therefore $(M+\min(N,\kappa S_+))/\sqrt2$ throughout this neighborhood.
