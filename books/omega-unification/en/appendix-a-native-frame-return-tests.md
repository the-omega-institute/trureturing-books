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

## Three Calibrated Frames for Squared Readings {#frame-ou-three-common-calibrations}

`ARGUED` A fixed common frame $F$ measures the nine labelled entrywise squares of $F^{\mathsf T}RF$, using the same basis for input and output. Three fixed frames can recover every proper rotation $R$, hence every unit spinor up to sign. The uniform two-point inverse has sharp exponent $1/3$ in maximum squared-entry error.

For two frames, choose an axis $n$ perpendicular to one basis vector from each and take the two rotations about $n$ through angles $\pm\theta$, with $0<\theta<\pi$. In frame $F$, write $u=F^{\mathsf T}n$. Rodrigues' formula gives zero difference on the diagonal and an absolute squared-entry difference of the following magnitude at every off-diagonal entry.
$$
4(1-\cos\theta)|\sin\theta|\,|u_1u_2u_3|.
$$
Both chosen frames give zero. In every common frame $|u_1u_2u_3|\leq1/(3\sqrt3)$, so the difference is at most of order $\theta^3$ as $\theta\to0$. The distance of the two spinor lifts modulo sign is $2\sin(\theta/2)$ for small positive $\theta$. Even observing more common frames leaves this cubic obstruction to a greater inverse exponent.

For sufficiency use the rotations induced by the normalized quaternion numerators $(1,0,0,0)$, $(1,2,3,4)$ and $(1,2,4,6)$. For every pair of distinct frames the absolute dot products of their axes lie strictly between zero and one. Also, each choice of one axis per frame spans the imaginary quaternions. To check these conditions with integers, use the columns of the identity and the matrices with rows $(-10,2,11),(10,-5,10),(5,14,2)$ and $(-47,4,32),(28,-23,44),(16,52,17)$, with denominators $1,15,57$. Take the minimum and maximum absolute column dot products for each pair. The intervals are $[4,28]/30$, $[4,52]/57$ and $[20,1702]/1710$, in pair order $01,02,12$. In the 27 column triples the minimum absolute determinant is $40/1710$. This follows by taking each cross product of the last two unnormalized columns, taking the smallest absolute coordinate of each product, and dividing the smallest such value by $15\cdot57$.

Let $p,q$ lift two preparations with equal tables. The [one-frame bilateral sign classification](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-memory-variance) gives a match $U(b_j)=a_j$ at each frame $j$, where $U(z)=p zq^{-1}$. The signed unit quaternions $a_j,b_j$ are real or a frame axis. Indeed, determinant-preserving diagonal sign changes lift to scalar units or the half-turn quaternions on the frame axes. The map $U$ is orthogonal. For each pair of different frames the absolute inner product of selected vectors is $1$, $0$ or strictly between, according as the pair has zero, one or two imaginary vectors. Equality of the three pairwise counts fixes the individual types on both sides. A real match forces $U(1)=\pm1$. If all three matches are imaginary, their vectors on both sides span the imaginary quaternions, so their orthogonal complement again gives $U(1)=\pm1$. Thus $p=\pm q$.

For table error $h$ over all three frames, the one-frame inverse gives signed choices with $\|U(b_j)-a_j\|\leq\epsilon=8h^{1/3}$. Here the distance between two unit spinors modulo sign is at most half their rotation matrices' Frobenius distance. Pairwise absolute inner products change by at most $2\epsilon$. As long as $2\epsilon<4/855$, the intervals above separate the three types and force the same types on both sides. A real match gives distance at most $\epsilon$. In the all-imaginary case the dot product of $U(1)$ with each $a_j$ is at most $\epsilon$ in absolute value. The inverse of the matrix with rows $a_j$ has Frobenius norm at most $\sqrt3/(4/171)$ by the cofactor formula. Hence $\|\operatorname{Im} U(1)\|\leq3\epsilon/(4/171)$. The distance of $p$ from $\{q,-q\}$ is at most $\sqrt2$ times this norm. The spinor diameter modulo sign covers larger $h$. The bound therefore holds uniformly, including zero entries and half-turns.

The [double-return gate experiment](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance) reads these tables by preparing $f_j^{-1}qf_j$ for each known frame lift $f_j$. When the two recorded cyclic shifts are zero, every retained word gives the corresponding squared entry as four times the square of the memory share's difference from $1/2$. If the measured and exact shares lie in $[0,1]$ and differ by at most $\eta$, the squared-entry error is at most $4\eta$. The ideal retention probability is at least $1/16$ at depth $d\geq2$. The six-prime gate law bounds the absolute difference between this ideal probability and the actual retained mass for zeros through height $T$ by $O((2^d+1)/\log T)$. The record identity is exact conditional on retention. This experiment assumes a fixed preparation at each known calibration and recorded gate shifts. An interpretation for general minimal circular arcs also requires a calibrated transport and clock.

A separate reference experiment uses the [hidden-gate preparations](ch03-s04-poisson-preparations-and-clock-readouts.md). Conjugation by the right-trigram spinor $R$ sends $i$ to $RiR^{-1}$. Each of the four directions $+j,-j,+k,-k$ occurs at 16 of the 64 addresses. Secretly remove one gate on the $j$ axis and one on the $k$ axis. The removed signs agree in preparation A and disagree in B, with fair marginals. Sample uniformly from all $62\cdot61$ ordered pairs of distinct remaining gates. For each gate prepare an independent unbiased spin and first measure along $i$. After the first result $a=\pm1$, the calibrated transport for the second measurement sends the signed axis $a i$ to $aRiR^{-1}$, so the conditional response is $\mathbb E[U\mid R,n]=n\mathbin{\cdot}(RiR^{-1})$ at second axis $n$. A known reference specimen supplies the doubled-angle correlation direction needed for classification and fixes the physical angle modulo $\pi$. Use a transverse laboratory direction $n$ as the second axis of the first gate and its quarter turn $Jn$ for the second gate. Let $U_1,U_2$ be the products of the two signs at each gate. At laboratory angle $\theta$, preparations A and B give $\mathbb E[U_1U_2]=\pm c\cos2\theta$, respectively, with $c=1/(62\cdot61)$. Turn both axes through $\pi/4$ and repeat to obtain $\mp c\sin2\theta$. If the two explanations can choose their own frame, a quarter turn interchanges them. If a known specimen of A and the unknown specimen share the same frame, their two-dimensional readings are either $(v,v)$ or $(v,-v)$ with $\|v\|_2=c$. At an actual zeta ordinate $\gamma$, setting both leg lengths to $h=\pi/(2\gamma)$ makes these correlations directly observable as expectations of the cosine of the phase associated with the total signed clock increment.

Divide the two correlations by $c$ and write them as a unit complex direction $z$. On the rational unit circle $S^1\cap\mathbb Q^2$, Laws I and II from the first chapter of *OMEGA MATH* can be verified. Take $[x,y,z]=x\bar y z$ and $\kappa(x,y)=(1+\Re(x\bar y))/2$. Common translation on either side preserves $\kappa$. Equal directions give one and opposite directions give zero. The Gram quadratic form is $((\sum_i t_i)^2+|\sum_i t_i z_i|^2)/2$, a nonnegative rational number for directions in this carrier and rational weights. Arbitrary physical angles use the same real-valued formula on the real unit circle, retaining translation invariance and Gram positive semidefiniteness. Binary classification remains possible with an unknown common angle. If the absolute error in each of the four reported coordinates is strictly below $1/7564$, the two preparations can always be distinguished. At this threshold their error boxes first touch. [Rational comparison kernel, common reference and sharp threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283095780)

If the physical frame can drift by at most $\delta$ between reference and specimen, the correlation direction can drift by up to $2\delta$. For $0\le\delta<\pi/4$, the absolute error bound on each of the four raw correlations must be strictly smaller than $c(\cos\delta-\sin\delta)/2$ to guarantee discrimination. The two explanations differ in relative phase by at least $\pi-4\delta$, so at least one of the two cross-model pairs, reference or specimen, spans half this angle or more. Equal-length difference vectors along the two coordinate diagonals attain the corresponding chord bound. At a drift allowance of $\pi/4$, the two explanations can rotate through $+\pi/4$ and $-\pi/4$ respectively and agree even on exact readings. [Sharp frame-drift angle and error threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283613489)

### Error amplification near the identity {#frame-ou-three-common-frames-near-identity}

`ARGUED` In the same three frames, let $h$ be the maximum squared-entry discrepancy. Write the positive-scalar lifts as $q=(w,v)$ and $p=(t,z)$, and put $r=\max(\|v\|,\|z\|)$. For $0<r\leq1/2$, their distance modulo sign is at most $C h/r^2$. When $h < c r^3$ for a fixed $c>0$, it is at most $C' h/r$. Both constants are uniform over the preparations.

Every rotation diagonal in this range is at least $1/2$, so corresponding diagonal entries differ by at most $h$. In an orthonormal frame a squared spinor component is one quarter of one plus its matching rotation diagonal minus the other two diagonals. For each frame axis $a$ it follows that $|(a\cdot(v-z))(a\cdot(v+z))|\leq 3h/4$. Every triple chosen from the six axes of frames zero and one has absolute determinant at least $2/15$. The mixed triples use one of the inter-frame dot products above. By the cofactor bound, at most two of the six absolute projections of a unit direction can be less than $2/45$. Hence some axis has both projections of the two normalized vectors $v-z$ and $v+z$ at least $2/45$. Since the larger of those two vector norms is at least $r$, the smaller is at most $Kh/r$, where $K=6075/16$. A zero vector already satisfies this bound.

Suppose the smaller vector is $v+z$ and take $\|v\|=r$. In each frame take the axis with smallest absolute $v$ projection. The three chosen axes have determinant magnitude at least $4/171$, so the cofactor bound gives a frame where all three projections of $v$ have magnitude at least $\rho r$, with $\rho=4/513$. If $\|v+z\|\geq\rho r/2$, the bound just proved gives $h\geq(\rho/(2K))r^3$. Otherwise each component of $z$ has opposite sign from its counterpart in $v$. In that frame the oriented entry-square difference $R_{21}^2-R_{12}^2=16w v_1v_2v_3$ then has opposite signs for the two lifts. Since $w\geq\sqrt3/2$, this gives $h\geq4\sqrt3\rho^3r^3$. Thus below the smaller cubic threshold the close pair is $v,z$ in their actual orientation. Passing from imaginary coordinates to positive lifts costs at most a factor $2/\sqrt3$, by differentiating $\sqrt{1-\|v\|^2}$. If the opposite orientation occurs, the lift distance is at most $4r/\sqrt3$, giving the uniform $h/r^2$ estimate.

The weight $r^{-2}$ is sharp as $r$ tends to zero. Opposite vectors $z=-v$ have lift distance $2r$ and squared-entry gap of order $r^3$, with a lower bound from the selected frame and an upper bound from the cubic entry formula. If one endpoint is held at the identity, the gap instead satisfies $2r^2\leq h\leq4r^2$. For the lower bound choose a diagonal axis having $|a\cdot v|^2\leq r^2/3$ and use the factor $1+R_{ii}\geq3/2$. For the upper bound, the diagonal deficits satisfy $1-R_{ii}^2\leq4r^2$ and each off-diagonal square is at most its row's diagonal deficit. Thus the sharp fixed-identity inverse exponent is $1/2$.

## Identifying a gate action from four scalar readings {#frame-ou-four-projective-continuation-readings}

**How many continued scalar readings distinguish a gate action?** On fresh copies of the same input, apply an unknown bilateral action $g(q)=Aq\bar B$, then a known continuation, and read the fixed memory fraction $\kappa_i=(1+i\cdot R_q i)/2$. The continuation selects a left and right axis pair $(x,y)$. Its imbalance $2\kappa_i-1$ is $(R_A^{-1}x)\cdot R_q(R_B^{-1}y)$. Equality of these functions on all unit spinors identifies the two pulled-back axes up to a simultaneous sign. Their quadratic form is a bilateral involution, whose factors are determined up to a common central sign.

Draw one edge per selected pair between the left and right coordinate axes. If two actions agree at each setting, their relative rotations act by a sign on the tested axes, with equal signs at the endpoints of each edge. The current reading tests $(i,i)$. All native one-step continuations offer four further unoriented pairs in $\{j,k\}\times\{j,k\}$. The graph has two components. The signs at the $i$ vertices must be positive by determinant, while the other component can flip together. The remaining ambiguity is a half-turn about $i$ on both sides. Among $144$ projective actions the counts of scalar response classes are $18$ at depth zero and $72$ through depth one.

Four settings distinguish all $144$ actions. Use $(i,i),(j,j),(j,k),(i,j)$. With $a=u_{---}$, $b=u_{-+-}$ and $c=u_{--+}$, these come from the empty word, $(a,a)$, $(a,b)$, and $(a,c)$ followed by $(b,c)$. The last word connects the two components. The three observed right axes force the common sign positive by determinant. Two left axes already determine the left rotation. Three settings leave an ambiguity. If one side sees only one axis, it can turn about it. With two axes on each side, flip both on each side. With two axes on one side and three on the other, flip the degree-two vertex, its two neighbors and the unobserved axis. With three axes on both sides, the three edges form a matching and two edges can flip. These are Hurwitz half-turns. This proves the depth-two and four-setting bounds for the labeled probe functions.

Exact integer replay on the calibrated spinor $q_*=(1,6,11,13)/\sqrt{327}$ gives $144$ different four-reading tuples. The least maximum-coordinate difference of the imbalance tuples is $26/327$. Thus per-reading imbalance errors below $13/327$ permit unique decoding, or below $13/654$ for the memory fractions themselves. This is a finite certificate. For integer execution, start with $(2,12,22,26)\in D_4$ for each trial. It represents the same unit direction, and native prefixes preserve the lattice. The experiment identifies an unknown projective gate action using known continuations of one known input.

If we change the calibration, how close can the four-reading records of two different actions come? Prepare four copies of the same unit spinor $q$, set $M=R_q$, and number the axes $i,j,k$ by $0,1,2$. Two distinct actions whose one-step readings agree for every unit input differ by a half-turn about $i$ on both sides. A two-step continuation can select $i$ on one side and $j$ or $k$ on the other, giving opposite readings. If that entry vanishes, the two candidates still agree at this setting.

`ARGUED` Of the choices of four distinct edges among the nine axis pairs, exactly $81$ distinguish the projective actions as functions of the input. Of the other $45$, $9$ form rectangles and $36$ contain a three-edge matching covering all six axes. Each allows an undetectable choice of axis sign reversals. For any separating design $E$, keep the settings in order and form nine tuples of magnitudes

$$
t_{ab}=\bigl(|M_{r+a,s+b}|\bigr)_{(r,s)\in E},
\qquad a,b\in\{0,1,2\},
$$

with indices added modulo three. Two independent axis signs on each side allow the four reading signs to vary independently. Within one tuple of magnitudes the closest pair flips a smallest entry. Between two tuples, matching corresponding signs attains the closest distance. Thus the least maximum-coordinate distance between imbalance records of distinct actions is

$$
\Delta=\min\left\{2\min_{r,s}|M_{rs}|,\
\min_{(a,b)\ne(c,d)}\|t_{ab}-t_{cd}\|_\infty\right\}.
$$

One calibrated input identifies all $144$ actions exactly when all nine entries are nonzero and the nine ordered tuples of magnitudes are distinct. Individual magnitudes may repeat. In the preceding example the two candidate gaps are $26/327$ and $52/327$. With an error of at most $\epsilon$ in each imbalance, recovery is guaranteed exactly when $2\epsilon<\Delta$. At equality the midpoint between two closest records fits both actions. Applying the calculation to physical arcs requires a calibration relating arc operations, preparations and instrument readings. A preparation using actual zero phases also requires a specified phase encoding and a margin calculation for the resulting preparation.

**Denominator bounds and the precision of a rational rotation reading (hand derivation).** The preceding example used four numbers to identify a gate. Suppose the apparatus reports the entire rotation matrix and we wish to recover one arithmetic bit. Represent a rational rotation in three dimensions by conjugation with a nonzero rational quaternion $q$. Write $N(q)=q\bar q$ and set $b_2(R_q)=v_2(N(q))\bmod 2$. Rescaling $q$ by a nonzero rational multiplies its norm by a square, so the bit depends only on the rotation. Bound the least positive integer $n$ such that $nR_q$ has integer entries by the same integer $D\ge1$ for every candidate. Write $\delta_D$ for the minimum Frobenius distance between matrices of opposite bits.

For a primitive integral representative $q=(c,\mathbf v)$ the matrix denominator is the odd part of $N(q)$. A relative rotation with odd bit therefore has norm $2M$, where $M$ is its denominator. Its squared distance from the identity is $4(2M-c^2)/M$. The relative denominator divides the product of the original denominators and so can be written $mn$ for odd $m,n\le D$. Conversely, choose $c=\lfloor\sqrt{2mn}\rfloor$. The remainder $2mn-c^2$ is one or two modulo four, so the three-square theorem supplies a vector part of that squared norm. After dividing out common factors, Euclidean factorization in the Hurwitz quaternions allocates the odd factors to the two rotations within their individual denominator caps. This attains the corresponding distance and gives the finite formula

$$
\delta_D^2=4\min_{\substack{1\le m,n\le D\\m,n\ {\rm odd}}}\frac{2mn-\lfloor\sqrt{2mn}\rfloor^2}{mn}.
$$

For $D=3,13,29$ the squared distances are $8/9,8/99,4/841$. The numerator is a positive integer, so $\delta_D\ge2/D$, with equality precisely when $2D^2-1$ is a square. Across all integer caps, $D\delta_D\to2$. Fix consecutive convergents $p/q,p^\prime/q^\prime$ to $\sqrt2$. For even $j>0$ the plane vectors $(q,jq+q^\prime)$ and $(p,jp+p^\prime)$ have determinant of absolute value one. The first squared length is odd and the second is twice an odd integer. Their matrix denominators are $M=q^2+(jq+q^\prime)^2$ and $N=(p^2+(jp+p^\prime)^2)/2$, and their squared distance is $4/(MN)$. For each sufficiently large $D$ take the largest even $j$ with $\max(M,N)\le D$. Successive values of this maximum have ratio tending to one, so $\max(M,N)/D\to1$. Since $N/M\to p^2/(2q^2)$, this gives $\limsup D\delta_D\le2\max(p/(\sqrt2 q),\sqrt2 q/p)$. Advancing the convergents gives the claimed limit. If the instrument can report any real matrix, error strictly below $\delta_D/2$ always distinguishes the bit. At half that distance a midpoint between nearest matrices can be a common report. [Factorization, asymptotic construction and exact enumeration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286731524)

## Four independent relative phases suffice to distinguish twelve frames {#frame-ou-native-character-visibility}

`MODEL` Let $\theta$ list the phases before the gate offsets, with the left primes $p=(2,3,5)$ followed by the right primes $q=(7,11,13)$. For a prime $\ell$, the phase at zero ordinate $\gamma$ is $\gamma\log\ell\bmod 2\pi$. Sample uniformly from the positive zero ordinates $0<\gamma\le T$, counted with analytic multiplicity. The critical-line theorem [@thm-ou-ch03-imported-rh], Landau's formula and Weyl's criterion give Haar probability on the six-torus in the limit $T\to\infty$. [Six-prime equidistribution argument](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-word-fixed-height-offset)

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
