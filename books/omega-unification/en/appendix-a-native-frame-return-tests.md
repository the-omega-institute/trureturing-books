# G.7.1 Native Gate Frame Return Tests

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

### Rational axis denominators and frame resolution {#ou-app-native-rational-quarter-turn-resolution}

`CERT` In the [spatial quarter-turn experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-rational-quarter-turn-parity), let the target $T$ be one positive quarter turn about $k=e_3$. Turn first about $a=A/d$ and then about $b=B/e$. Let $\delta\in[0,\pi]$ be the principal angle of $T^{\mathsf T}R_bR_a$, measured in radians. The height of an axis is the least positive common denominator of its coordinates, so $(A,d)$ and $(B,e)$ are primitive integer tuples. For $29\le H\le41$, the minimum of $\sin^2(\delta/2)$ over all ordered pairs of axes of individual height at most $H$ is $1/1682$. To see the attaining value by hand, take $A=(-6,-2,3)$, $d=7$, $B=(11,24,12)$, and $e=29$. The Hamilton product $(e,B)(d,A)=(281,-1,5,293)$ is made unit by dividing by $2de$. Comparing with the target unit spinor $(1,0,0,1)/\sqrt2$ gives $\sin^2(\delta/2)=1-(281+293)^2/(8d^2e^2)=1/1682$, or $\delta\approx2.79436^\circ$. Allow each report to be any frame within $r$ radians of the true frame in $\mathrm{SO}(3)$. In this range of $H$, the target $T$ can be distinguished with certainty from every admissible two-beat output if and only if $2r<2\arcsin(1/\sqrt{1682})$. At equality the midpoint of a shortest path can be reported for either frame.

Enumerating primitive integer sphere points with $d\le41$ gives $2{,}886$ oriented axes. For each of the $8{,}328{,}996$ ordered pairs, compare $1-M^2/(8d^2e^2)$, where $M=de-A\cdot B+eA_z+dB_z+(B\times A)_z$. Assign each pair to height $\max(d,e)$ to recover the minima for all cutoffs. If both axes must admit a common denominator at most $H$, assign the pair to $\operatorname{lcm}(d,e)$ instead. The minimum at $H=41$ is then $17/7938$, first attained at $H=21$. [Published enumeration for all cutoffs and matrix replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301290378)

`ARGUED` Fix the first axis $a=(x,y,t)$ and let the second vary. The unit spinor for the target composed with the inverse of the first turn has scalar part $(1+t)/2$. When the vector part is nonzero, aligning the second axis with it minimizes angular error, and rational axes can approach this direction. At $t=1$ the compensating spinor is the identity and every second axis gives an error of $\pi/2$. In both cases the angular infimum is $d_*(t)=\lvert2\arccos((1+t)/2)-\pi/2\rvert$. If the first height is at most $H$, write $t=p/m$ in lowest terms. The nonzero integer $(p+m)^2-2m^2$ gives $d_*(t)\ge[(2+\sqrt2)H^2]^{-1}$ radians. With both axes free, the approximation can hold the target axis fixed. Take rational unit axes with $0<t<1$ and let their vertical component $t$ approach $\sqrt2-1$ on the rational unit sphere, put $C=(1-t^2)/(1+t^2)$ and $S=2t/(1+t^2)$, and choose $b=(-Cx+Sy,-Sx-Cy,t)$. Then $(1,b)(1,a)/2=(C,Sk)$, the spatial angle $4\arctan t$ tends to $\pi/2$, and the axial probe $k$ stays fixed. [Coaxial construction and lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301604663)

`CERT` Fix $a=(16,21,12)/29$ and use the dimensionless operator error $\Delta=\lVert R_bR_a-T\rVert_{\mathrm{op}}=2\sin(\delta/2)$. Its infimum satisfies $\Delta_*^2=2-41\sqrt{1683}/841$. The least second-axis height with $\Delta\le2\Delta_*$ is $1477$. The unique qualifying axis at that height is $(181,-1332,612)/1477$. To replay the search, set $g=(5,-37,17)$ and use $\Delta^2=4-(41+g\cdot b)^2/1682$. Rational bounds place every qualifying axis in the cap around $g/\sqrt{1683}$ at distance less than $1/400$. This leaves an integer square test and an error comparison at each denominator. This calculation fixes the first axis and measures operator error. Converting spatial angles to elapsed time requires a clock law. [Published cap search, integer threshold, and witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301577583)

## Calibration on real spinor rays {#ou-return-real-spinor-ray-calibration}

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use the [three mixed four-gate circuits](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals) and [the fourth body-diagonal circuit and bilateral inversion formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound). A single bilateral change of coordinates acts on every gate in the negative component, and the positive component keeps its reference calibration. Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the [native conjugation loop](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$.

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

## Planar comparisons at a right-angle join {#ou-fiber-planar-comparison-fibers}

**ARGUED.** Use the directed orthonormal axes $i,j,k$ of the Clifford–Hopf model in Quantum Geometry §38.18, with $k=i\times j$. A unit rotor $q$ and its negative both give the attitude $R(v)=qv\bar q$. Use the signed AXIOM-Ω comparison $\kappa(u,v)=(1+\langle u,v\rangle)/2$ on directed unit axes. The four reports $\kappa(u,Rv)$ with $u,v\in\{i,j\}$ give the planar block $A$ of $R$. Write

$$
R=\begin{pmatrix}A&b\\c^{\mathsf T}&d\end{pmatrix},\qquad
d=\det A,\qquad bb^{\mathsf T}=I_2-AA^{\mathsf T},\qquad
c=-\operatorname{adj}(A)b.
$$

The two cofactor identities use $R^{-1}=R^{\mathsf T}$ and $\det R=1$. Row orthogonality gives the middle identity. These formulas hold also at $\det A=0$. For a realizable block $A$, the only choices are $b$ and $-b$. Conjugating by the half-turn $D=\operatorname{diag}(-1,-1,1)$ exchanges them. They coincide if $b=0$. The trace $\operatorname{tr}A+\det A$ already determines the principal angle, so a report of that angle leaves the same ambiguity.

At each fixed principal angle $\theta\in(0,\pi)$, a single continuous scalar report has a collision. Take the axis $n$ around the unit circle in the $i,j$ plane. The two candidate rotations $R_n(\theta),R_{-n}(\theta)$ are distinct throughout this circle. The difference between their scalar reports is continuous and odd in $n$, so it vanishes somewhere. The two reports $\kappa(i,Rk),\kappa(j,Rk)$ read out $b$ and always resolve the ambiguity at zero noise. If $A$ is known exactly and $b\ne0$, the two supplemental report vectors are a distance $\|b\|_2$ apart. Their closed Euclidean error balls first meet at radius $\|b\|_2/2=\sqrt{1-(\det A)^2}/2$.

This ambiguity occurs among the 64 native gate addresses of §38.18. Put $u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$ and apply the bilateral gate to the identity rotor. With $\tau=(-,+,-)$ and $\sigma=(-,+,+)$ or $(-,-,-)$, the outputs $u_\sigma\bar u_\tau$ are $(1+i+j+k)/2$ and $(1-i-j+k)/2$. These are related by conjugation by $k$. Both have $\det A=0$, so the sharp radius for the supplemental reports is $1/2$.

For identity input and native gates only, one scalar supplemental report suffices for the terminal attitude. The eight projective trigrams lie in the two nonidentity cosets of the diagonal subgroup $V_4$ in the tetrahedral group. In the quotient of order three, translating those two cosets preserves both for an element of $V_4$ and preserves one in their intersection for any other element. Thus the four diagonal attitudes have eight addresses each, and the eight others have four each. The diagonal attitudes have $b=0$. Each remaining attitude sends $k$ to $\pm i$ or $\pm j$, and conjugation by $k$ pairs opposite signs at fixed $A$. There are eight planar reports with eight addresses each.

For the scalar $\kappa(a,Rk)$ with a fixed unit reference $a=a_1i+a_2j$, the two kinds of mirror pairs differ by $|a_1|$ and $|a_2|$, respectively. The largest worst-case noise radius before their closed error intervals meet is $1/(2\sqrt2)$, attained at $a=(i+j)/\sqrt2$. With rational unit references this is a supremum, since equality requires both component magnitudes to be $1/\sqrt2$. The rational reference $(3i+4j)/5$ gives radius $3/10$.

As in the constant-rate model of §38.18, use arclength as the parameter along each leg. Choose two equal angular lengths $a\in(0,\pi/4)$ for the rotor inputs. Their right-angle product is

$$
q=(\cos a+i\sin a)(\cos a+j\sin a)=s+xi+yj+zk,\quad
s=\cos^2a,\quad x=y=\cos a\sin a,\quad z=\sin^2a .
$$

Reversing both directed axes gives the same planar block. Exchanging their order changes the sign of $z$ and is visible in the skew part of $A$. Compare with a single-axis rotor $p=s+ui+vj$ that has the same terminal polar angle and is restricted to the reference plane. Write $\rho^2=x^2+y^2+z^2=u^2+v^2$, $w=(x,y)^{\mathsf T}$ and $h=(u,v)^{\mathsf T}$. With $J$ the positive quarter-turn in the plane, the blocks are

$$
A_q=(1-2\rho^2)I_2+2ww^{\mathsf T}+2szJ,\qquad
A_p=(1-2\rho^2)I_2+2hh^{\mathsf T}.
$$

The symmetric and skew parts are Frobenius-orthogonal. The least $\|ww^{\mathsf T}-hh^{\mathsf T}\|_F^2$ is $z^4$, attained by making $h$ parallel to $w$. Therefore the minimum Euclidean gap between the four $\kappa$ reports is $|z|\sqrt{z^2+2s^2}$. Half of this gap is the first radius allowing a common noisy report. If the single axis can point in any direction, choosing the axis of $q$ gives identical attitudes at the same polar angle.

By the frozen statement of classical RH [@thm-ou-ch03-imported-rh], write a nontrivial zeta zero as $\rho=1/2+i\gamma$, with $\gamma>0$. Define the observation angle by $a=2\arctan(1/(2\gamma))$. As $\gamma$ increases the minimum gap for the planar single axis is asymptotic to $\sqrt2/\gamma^2$. With exact planar data, the supplemental reports have a reflection threshold asymptotic to $\sqrt2/\gamma$. These comparisons use terminal rotor data. A proper-time comparison also requires a spacetime metric and a speed profile.

### Sharp inverse bound for noisy planar reports {#ou-fiber-planar-comparison-inverse}

Write the spinor coordinates as $w=s+\mathrm{i}z$, $v=x+\mathrm{i}y$. On a planar vector with complex coordinate $\zeta$, the block acts as $A\zeta=w^2\zeta+v^2\bar\zeta$. The global rotor sign changes both coordinates. Conjugation by $k$ changes the sign of $v$. Thus the squared chord distance between their comparison classes is $X=x_++x_-$, where $x_+=\min_\pm|w\pm w'|^2$ and $x_-=\min_\pm|v\pm v'|^2$. It ranges from $0$ to $2$.

Put $r=\|A-A'\|_F$ and $S=|w|^2+|w'|^2$. Multiplication by a complex coefficient and conjugation followed by multiplication are Frobenius-orthogonal. Factoring the two differences of squares gives

$$
\frac{r^2}{2}=x_+(2S-x_+)+x_-(4-2S-x_-),\qquad
x_+\le S\le 2-x_- .
$$

After exchanging the two coordinate pairs if needed, take $x_+\ge x_-$. The right side is minimized over $S$ at $S=x_+$. With $X$ fixed it becomes $X^2+4(1-X)x_-+2x_-^2$ on $0\le x_-\le X/2$. Its minimizer is $x_-=\max(0,X-1)$. For equality, choose $|w|=|w'|=\sqrt{x_+/2}$ with $w'=\mathrm{i}w$. Choose $|v|=|v'|=\sqrt{(2-x_+)/2}$ with relative phase having cosine $1-x_-/(2-x_+)$. The sharp minimum at squared distance $X$ is therefore

$$
r_{\min}^2(X)=
\begin{cases}
2X^2, & 0\le X\le 1,\\
4-2(2-X)^2, & 1\le X\le 2 .
\end{cases}
$$

Two states can share a four-channel $\kappa$ report corrupted on each state by joint Euclidean noise of size at most $\varepsilon$ exactly when $r\le4\varepsilon$. For small $\varepsilon$, the largest compatible chord distance is $2^{3/4}\sqrt{\varepsilon}$. This square-root dependence persists at any fixed principal angle $\theta\in(0,\pi)$. For small $t>0$ use $w=w'=\cos(\theta/2)+\mathrm{i}\sqrt{\sin^2(\theta/2)-t^2}$, $v=t$, and $v'=\mathrm{i}t$. These states have the same angle, $X=2t^2$, and $r=\sqrt2 X$. The angle may in particular be fixed by an RH ordinate.

If all four coordinate magnitudes $|w|,|w'|,|v|,|v'|$ are at least $m>0$, the larger signed distance in each coordinate pair is at least $\sqrt2m$. Factoring the differences of squares then gives $\sqrt X\le r/(2m)$. The linear coefficient is sharp for $0<m\le1/\sqrt2$ by taking $w=w'=\sqrt{1-m^2}$, $v=m$, $v'=\mathrm{i}m$.

See also [Hopf fiber clocks](appendix-a-hopf-fiber-clocks.md#ou-fiber-planar-navigation).
