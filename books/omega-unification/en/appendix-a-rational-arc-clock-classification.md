# Rational Arc-Body States and Matched Clocks

The waist frame and its regular geometric controls are defined in the boundary transport appendix. [Closed controls away from the waist](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls)

## Which exact rational rotations share an ordered clock? {#ou-rational-ordered-clock-classification}

`ARGUED` Fix an odd integer $G>1$, and let $R$ be the rationals with denominators coprime to $G$. Register waist normal $i$ and express tangent spinors in the left frame there. Use acute minor normal arcs whose vertices are congruent to $i$ modulo $G$ and have both rational unit normals and rational registered body rays. The projective spinors of closed words belong to the group $H_G$ with representatives $1+t$, $t\in G^2R^3$ imaginary. Conversely, every target in $H_G$ with meridian displacement angle $O(h)$ is realized exactly inside $|s|\le h$, with bounded total length and leg count. Let $K_G$ consist of rotations with a rational unit lift congruent to $1$ modulo $G^2$. A fixed finite menu with a common bound on the $O(h)$ meridian displacement can share its ordered actual lengths and ordered overlap clock if and only if $Q_jQ_*^{-1}\in K_G$ for every entry, relative to one reference entry $Q_*$.

Translate the normal sphere by $\bar i$ for the left frame, so its base is $1$. Write the normal vertices as $n_j=1+G\Delta_j$. The edge factor $(1+\bar n_{j+1}n_j)/2$ equals $1+G(\Delta_j-\Delta_{j+1})/2$ modulo $G^2$, because unit norm gives $G(\Delta_j+\bar\Delta_j)=0$ in that quotient. The first-order terms cancel around the word, so its full lifted product is $1$ modulo $G^2$. Its scalar part is a unit in $R$. Each factor contributes squared norm $(1+n_j\cdot n_{j+1})/2$. Equal ordered overlaps therefore give equal squared norms for the lifted products. A relative product with the inverse reference is a rational unit lift in the stated congruence.

For exact realization, write $n(x)=(1+x)/(1-x)$ with $x$ imaginary. The triangle $1,n(x),n(y),1$ has the lifted factor, up to a scalar,

$$
(1+y)(1+\overline{n(y)}n(x))(1-x)=2(1+x\cdot y+x\times y).
$$

Thus $x\cdot y=0$ and $x\times y=t$ realize the target. To impose both rationality conditions, write an ambient normal as $(d,W)$ with $c=|W|$. The affine body-ray coordinate is $(c+d)W/[c(c-d)]$. A rational normal in the regular belt gives a rational body ray exactly when $c$ is rational. In the left frame this holds with $c=1$ for a horizontal parameter $x$, and with $c=(1-b^2)/(1+b^2)$ for a small pure meridian parameter $x=be$. These are the two vertex types needed below.

For a general target $1+ue+v$, $v\perp e$, multiply on the right by $1-ue$. Projectively this factors the target into $(1+w)(1+ue)$, with $w=(v-uve)/(1+u^2)$ horizontal. Both factors inherit the congruence. The meridian displacement bounds $|w|$ by $O(h)$, since the waist factor fixes $e$. Split either angle into a fixed number of sufficiently small rotations on its own axis by approximating a real fractional root within its rational congruence class and taking the exact final factor. For a small waist factor choose $x$ horizontal along a coordinate axis with $|x/G|^2$ a unit in $R$, and set $y=-x\times(ue)/|x|^2$. Then $x,y\in GR^3$ and $x\times y=ue$. For a mixed factor choose $y=be$, $b/G$ a unit in $R$, and $x=(e\times w)/b$. Then $x\times y=w$ and both parameters belong to $GR^3$. Choose $|b|$ near $|w|$ divided by a fixed short horizontal length. The latitude of the vertices is then $O(|w|)$, and bounded normalization of the chord between them keeps each minor arc in the collar when the mixed-angle coefficient is sufficiently small. These triangles have the two rational vertex types and a uniform length bound.

To match the clock exactly, take a relative unit lift $u\equiv1\pmod {G^2}$. Factor it into boundedly many small rational unit lifts in the same congruence. Remove a rational waist lift close to its normalized axial component, approximate small real fractional roots in the unit congruence class, and use exact final factors. Stereographic parameters in $G^2R^3$ give the required unit lifts. Each small factor $w$ can be written $zv$ with $v,z\equiv1\pmod {G^2}$ and both $|v_\perp/G^2|^2,|z_\perp/G^2|^2$ units in $R$. For each $p\mid G$, split $b=w_\perp/G^2\pmod p$ as $a+(b-a)$ with both squared norms nonzero. Over an anisotropic plane avoid $a=0,b$. Over a split plane choose each of its two null coordinates outside $0$ and the corresponding coordinate of $b$. Prescribe these residues for $v$ through its stereographic parameters and choose it close to $1$ over the reals. Then $z=wv^{-1}$ has the complementary residues and remains small.

The square root of such a factor $r$ has projective vector $t=\operatorname{Im}(r)/(1+\operatorname{Re}(r))$. Realize it by the rational triangles above to obtain a loop $P$. Reflect through the plane perpendicular to $b=e\times(t_\perp/G^2)$ in the waist tangent frame. The reflection has entries in $R$, fixes $i$ and the meridian, and preserves the body metric. Since it fixes $t$ and reverses tangent orientation, it conjugates the transport to its inverse. The reflected path $P^*$ retains both rationality conditions and the normal congruence. Begin $P$ with a short neutral waist retrace along $b$ and end with one along $a=t_\perp/G^2$. Then $P$ and $P^*$ have opposite initial tangents and the same final tangent perpendicular to both. After the common reference path, run $P$ first in every block. Run $P$ again in the selected blocks and $P^*$ elsewhere. Their ordered overlaps, actual leg lengths and signed meridional histories agree at common speed. The middle joins of both choices are actual right angles, and their exit tangents agree. Every unsigned junction angle agrees, including joins between blocks, while the registered transports can differ.

For example, for $G=15$ take a coordinate axis $a$, let $x=9/(25m)$ with $m$ coprime to $15$, and use the rational unit lift $(1+xa)/(1-xa)$. It gives $+1$ modulo $9$ and $-1$ modulo $25$, so both choices of global sign fail one of the two tests for $K_{15}$. The rotation belongs to $H_{15}$ and tends to identity as $m$ grows. It can be realized separately in an arbitrarily thin collar, yet it and the identity cannot share the same ordered clock under these normal congruences.

## A stronger integer gap on the ordinary rational normal chart {#ou-app-rational-normal-chart-integer-gap}

`ARGUED` Use a common positive denominator $D$ for the three ordinary rational chart registrations. Each integer normal has form $a=(Y-X,b)$, with $X,Y$ positive integers, $X^2+Y^2=D^2$ and $b\cdot b=(X+Y)^2$ in two or three transverse coordinates. Its squared norm is $N=2D^2$. For distinct, pairwise acute normal vertices $a,b_0,c$, put $U=a\cdot b_0$, $V=b_0\cdot c$, $W=a\cdot c$, $P=UV$, $R=NW$. The folded reading sums the legwise-reset normal logarithmic clocks $-\log(U/N)-\log(V/N)$. Subtracting the direct clock $-\log(W/N)$ gives exactly $\log(R/P)$. All three overlaps lie between 1 and $N-1$. [Normal logarithmic clock and reset convention](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`ARGUED` The formal integer mixed-Gram gap allows the extreme pattern $U=V=N-1,W=N-2$ on a general integer shell. The ordinary body chart excludes that pattern. The first coordinates of all registered normals have parity $D$. If that pattern occurred, $a-b_0$ and $c-b_0$ would have squared norms two and mutual dot zero. Their first coordinates must vanish by parity. In at most three transverse coordinates, two vectors supported on exactly two coordinates with entries $\pm1$ and mutual dot zero must share their support. A signed coordinate permutation puts them at $(1,1,0),(1,-1,0)$. Equal norms force the first two transverse coordinates of $b_0$ to be $(-1,0)$ in this permutation. Its remaining transverse coordinate $z$ would then give the integer transverse length $m=X+Y$ with $m^2-z^2=1$. Factoring forces $m=1$, contradicting $m>D$. [Mixed-Gram gap on a general integer shell](appendix-a-rational-orthogonal-gates.md#thm-ou-integer-clock-products)

`ARGUED` Let $t=\lceil2\sqrt{N-1}\rceil$ and $Q=\lfloor(2N-t)^2/4\rfloor$. If $|P-R|=1$, put $i=N-U$, $j=N-V$. Then $ij\equiv\pm1\pmod N$. The excluded corner is the only possibility with $ij=1$. Hence $ij\ge N-1$ and $i+j\ge t$. The arithmetic mean bound gives $4P\le(2N-i-j)^2\le(2N-t)^2$, so $P\le Q$. If $|P-R|\ge2$, write $N=2h$, $h\ge4$. The bound $t\le h+2$ gives $(2N-t)^2-2(N-1)^2\ge h(h-4)+2\ge2$. Since an integer square is 0 or 1 modulo 4, $2Q>(N-1)^2\ge P$. In all cases $P\ne R$ gives

$$
Q|P-R|\ge\min(P,R),\qquad
|\log(R/P)|\ge\log(1+1/Q).
$$

Here $Q\le(N-\sqrt{N-1})^2$, strengthening the unconstrained shell bound.

`ARGUED` In the ordinary rational chart with three transverse coordinates, take a positive integer $D$ and an integer $m>1$ with $m^2=2D^2-1$, and take integers $r,s$ with $2m-1=r^2+s^2$. The first equation makes $m$ odd, so $X=(m-1)/2,Y=(m+1)/2$ are positive Pythagorean legs. Take $b_0=(1,0,0,m)$, $a=(1,r,s,m-1)$ and $c=(1,-s,r,m-1)$. The three transverse vectors have length $m$. Substitution gives $U=V=N-m$, $W=N-2m+1$ and $t=2m$. Hence $P=Q=(N-m)^2$ and $R=P+1$, attaining the integer bound. This denominator convention uses ordinary rational normalized chart data. The rational projective waist examples can have irrational normalized spinor coordinates and require their own denominator convention.

<a id="ou-app-rational-normal-chart-fixed-witnesses"></a>

`CERT` The four fixed inputs $(D,m,r,s)$ are $(5,7,2,3)$, $(29,41,0,9)$, $(169,239,6,21)$ and $(985,1393,9,52)$. Form the normals above and take their integer dot products to check $UV=Q$, $NW=Q+1$ and, respectively, $Q=1849,2692881,3235675689,3759942049249$. At $D=5$, $X=3,Y=4$ and the normals are $(1,2,3,6),(1,0,0,7),(1,-3,2,6)$. They give $N=50,U=V=43,W=37$ and hence $R/P=1850/1849$. [Original example and construction at the fixed commit](https://github.com/the-omega-institute/trureturing-books/blob/dfb6ed10849cab6ae5ab057f68e966aaf98d6588/books/omega-unification/en/ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-orthogonal-normal-chart-integer-gap)

## Half-step errors on integral orbits and their Hopf readouts {#ou-native-half-step-pell-and-hopf-details}

**Approximating a half-step on an integral orbit.** `ARGUED` For a native word that passes the mod-$4$ test at every step, its integer initial and final states $X,Y$ have the same squared norm $N$. Each gate has two unit factors after normalization, and [quaternion squared norms multiply](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul). Writing $D=X\cdot Y$ gives

$$
\left|\kappa(X,Y)-\frac12\right|=\frac{|2D^2-N^2|}{2N^2}\ \ge\ \frac1{2N^2}.
$$

The numerator is a nonzero integer since $N>0$ and $\sqrt2$ is irrational. This bound holds for every word length from a fixed integer seed.

The lower bound is attained for infinitely many squared norms. Take the word $(1,26)$, which acts by $(w,x,y,z)\mapsto(x,w,z,y)$ and preserves the integer lattice at each step. For positive integers $p,q$ satisfying $p^2-2q^2=1$, let $X=(p,q,q,0)$. Then $Y=(q,p,0,q)$, $N=p^2+2q^2$ and $D=2pq$. The identity

$$
N^2-2D^2=(p^2-2q^2)^2=1
$$

gives error exactly $1/(2N^2)$. Starting at $(p,q)=(3,2)$, the update $(p,q)\mapsto(3p+4q,2p+3q)$ preserves the Pell equation and primitivity while $N$ grows without bound. Each seed uses the same two instructions.

A two-coordinate seed $X=a+bj$ gives a word with integral prefixes that approaches a half-step. Use the two gates with matching left and right trigrams $(+,-,-)$ and $(+,-,+)$, in that order, with addresses $14,910$. Direct quaternion multiplication gives $a+bj\mapsto a+bk\mapsto a-bj$. Both mod-$4$ tests pass. Here $N=a^2+b^2$ and $D=a^2-b^2$. The gap numerator factors as $|(D-2ab)(D+2ab)|$. Both factors are nonzero integers, and the larger absolute value is $|D|+2|ab|\ge N$, so the error in this seed family is at least $1/(2N)$.

Starting at $(a,b)=(2,1)$, iterate $(a,b)\mapsto(2a+b,a)$. Coprimality is preserved, and $D-2ab$ changes sign while its absolute value stays one. Since $D^2+4a^2b^2=N^2$,

$$
N\left|\kappa(X,Y)-\frac12\right|\ \longrightarrow\ \frac1{\sqrt2}.
$$

On any sequence in this seed family with $\kappa\to1/2$, both $|D|/N$ and $2|ab|/N$ tend to $1/\sqrt2$. The smaller factor has absolute value at least one, so the limiting constant is optimal. The optimal $N^{-1}$ order is for this fixed word and two-coordinate family. At the intermediate state the two segment fidelities are both $a^4/N^2$, while the unit tangents at the join pointing toward the starting and ending points have inner product $-b^2/(2a^2+b^2)$. The two-segment path thus has its own geometric readings as the endpoint comparison approaches a half-step.

**Hopf readouts of the half-step error.** `ARGUED` For the attaining family with word $(1,26)$, express both outputs in the common initial frame. The actual relative rotor is $r=\bar X Y/N=(D+i+Dk)/N$. For an oriented unit imaginary probe $e$, report the vector $H_e(r)=re\bar r$. Given a second unit rotor $u$, write $\bar u r=a+b$ with imaginary part $b$. Conjugation preserves the norm, so $\|H_e(r)-H_e(u)\|^2=4(\|b\|^2-(b\cdot e)^2)$. With a calibrated ideal axis $k$, take $u=(1+k)/\sqrt2$. Then $b=(i-j)/(\sqrt2 N)$, giving chords $\sqrt2/N,\sqrt2/N,2/N$ for $i,j,k$ and joint Euclidean chord $\sqrt6/N$ for $(i,k)$. Recording only $H_e(r)\cdot e$ gives deviations from the ideal of $1/N^2,-1/N^2,-2/N^2$ on the three axes.

If the ideal is specified only by fidelity $1/2$, its single-probe image is exactly the hemisphere $e\cdot z\ge0$. Write $u=w+v$ with imaginary part $v$. Then $H_e(u)\cdot e=2w^2-1+2(v\cdot e)^2$. Along the fiber of a report $z$, right rotation about $e$ varies the scalar component sinusoidally with amplitude $\sqrt{(1+e\cdot z)/2}$. Thus every direction in the hemisphere is attained with $w^2=1/2$. The actual reports on $i$ and $k$ each lie in the hemisphere. Axis $j$ gives an optimal single-probe separation because it minimizes $H_e(r)\cdot e$ at $-N^{-2}$. Its nearest point in the hemisphere is the normalized equatorial projection, at chord distance

$$
L_N=\sqrt{2\bigl(1-\sqrt{1-N^{-4}}\bigr)}\sim N^{-2}.
$$

With $(i,k)$ and one shared ideal rotor, the minimum joint chord also equals $L_N$. Its square is $4(\|b\|^2+b_j^2)$. Writing $r=w+v$, the absolute overlap with an ideal rotor is at most $(w+\|v\|)/\sqrt2$, attained by $u=(1+v/\|v\|)/\sqrt2$. Here $b$ is parallel to $v$ and $b_j=0$, attaining the bound. If each report may move within a closed ball in the ambient Euclidean space, guaranteed discrimination holds exactly when twice the error radius is strictly below the corresponding minimum chord. At equality the midpoint of the nearest reports is common to both candidates.

**Axis calibration and probe choice.** `ARGUED` With only the $k$ probe, suppose the ideal half-step axis $n$ makes an angle at most $\phi\in[0,\pi/2]$ with $k$. Its reports fill the spherical cap of polar radius $\beta=\arccos(\cos^2\phi)$. Indeed $u=(1+n)/\sqrt2$ gives $H_k(u)=n(n\cdot k)+n\times k$, with polar cosine $(n\cdot k)^2$. Rotating $n$ about $k$ at a fixed tilt sweeps the corresponding latitude. The actual report has polar angle $\alpha=2\arcsin(1/N)$. The shortest chord to the cap stays on its meridian and has length

$$
2\sin\!\left(\frac{\max(0,\alpha-\beta)}2\right).
$$

The first noiseless collision occurs at $\phi=\arcsin(\sqrt2/N)$. For $\phi=\gamma/N$ with fixed $\gamma\ge0$, the chord times $N$ tends to $\max(0,2-\sqrt2\gamma)$.

If the ideal axis is unknown and the two real orthogonal probes may be chosen for the specified actual endpoint, the largest minimum joint chord is $\sqrt2 L_N$. Write $r=w+v$, $s=\|v\|$, and $m=v/s$. For any probe pair with common unit normal $\ell$, the coaxial ideal rotor $(1+m)/\sqrt2$ makes the squared joint chord at most $8\|b\|^2=2L_N^2$. To attain this bound, choose $\ell=m$. For any ideal axis $n$, put $t=n\cdot m$. The expressions $a=(w+st)/\sqrt2$ and $b\cdot m=(s-wt)/\sqrt2$ give one quarter of the squared joint chord as

$$
1+\frac{s^2-w^2}{2}(1-t^2)-2ws t.
$$

Since $s>w>0$, the minimum occurs at $t=1$. One attaining pair is $j$ and $(Di-k)/\sqrt{1+D^2}$. These probes are chosen for the seed. For closed Euclidean error balls, the collision radius again equals half the corresponding minimum chord.

## Which positive scalar inputs admit both quarter-turn orders? {#ou-registered-quarter-turn-integer-words}

`MODEL` In the tangent frame of the rational right corner $t=m/n$, take primitive Gaussian legs $U=1+i$, $V=1+j$, $X=n+mi$, $Y=n+mj$, with $0<m<n$ coprime and $S=n^2+m^2$. A forward letter multiplies the integer quaternion state on the right. An inverse letter multiplies by the conjugate and divides by the squared norm, checking divisibility in all four coordinates. For a current state $\psi$, integer numerator $G$, positive denominator $p$ and next integer state $z$, one step means $\psi G=pz$. [The original integer right-step relation](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean#L25)

`ARGUED` In execution order the words are $A=U^{-1}VU$ and $B=Y^{-1}X^{-1}UVU^{-1}XY$. Their rational multipliers are $1-k$ and $1+v_B$. Indeed $UVU^{-1}=1+k$. Write $a=(n^2-m^2)/S$ and $b=2mn/S$. Under conjugation by $Y^{-1}X^{-1}$, the inverse $i$-axis turn sends $k$ to $b\,j+a\,k$ and the inverse $j$-axis turn sends this to $v_B=-ab\,i+b\,j+a^2k$. These right multipliers represent positive quarter turns about $v_A=-k$ and $v_B$ in the [registered tangent frame](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-signed-ordinate-quarter-turns). A nonzero spin representative $Q$ acts on a pure quaternion $u$ by $u\mapsto QuQ^{-1}$.

From a positive scalar state $D$, all prefixes in both $AB$ and $BA$ are integral exactly when $\operatorname{lcm}(2,S^2)$ divides $D$. The first prefix of $A$ has denominator two. The second prefix of $B$ has primitive numerator $(n^2,-mn,-mn,-m^2)$ and denominator $S^2$. Coprimality of $m,n$ gives $\gcd(n^2,m^2)=1$, so these prefixes force both divisibilities. Conversely suppose that $\operatorname{lcm}(2,S^2)\mid D$. All coordinates of the initial state are even, so $A$ executes from $D$. Since $S^2\mid D$, the first two letters of $B$ execute. The middle $UVU^{-1}$ has integral forward prefixes and full product $1+k$, and both remaining letters are integral. For $AB$, the final multiplier $1-k$ of $A$ gives an integer left factor on every subsequent prefix. For $BA$, the endpoint of $B$ on $D$ is

$$
\frac{D}{S^2}\bigl(S^2,-2mn(n^2-m^2),2mnS,(n^2-m^2)^2\bigr).
$$

When $S$ is odd, $D$ is even and $D/S^2$ is even. When $S$ is even both $m,n$ are odd and all four components inside the parentheses are even. Thus the first inverse in $A$ succeeds in both cases. For all these slopes, quaternion multiplication gives $D(AB-BA)=2Db(i+aj)$. Both endpoints have scalar part $D(1+a^2)>0$ and squared norm $4D^2$. Since $b>0$, their rays differ. At $t=1/2$ the minimum is $50$ and the endpoints of $AB,BA$ are $(68,16,64,-32)$ and $(68,-64,16,-32)$. Their squared norms are both $10{,}000$ and their rays differ. This minimum is for the two written words on scalar inputs. [Derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343998917) · [Integer replay on all 1,259 reduced slopes with denominator at most 64](https://github.com/the-omega-institute/trureturing-experiments/blob/5867565c1a1bb6768ff9ca7882c54875d938d82a/experiments/ch39-omega-research/replay/native-axis-order/registered-quarter-turn-guards.py) Run `python3 registered-quarter-turn-guards.py --max-denominator 64` from the program’s directory to check all 1,259 slopes.

## Recovering relative signed spin with one axial reading per pair {#ou-axial-paired-signed-spin}

`MODEL` Use a common registered waist tangent frame, with unit meridian $e$. Let $E$ project quaternions to the real plane $\operatorname{span}(1,e)$. Two repeatable routes give signed unit lifts $g_A,g_B$. Prepare $X=g_A m$ and $Y=g_B m$ on each paired trial with the same right phase $m=\exp(\kappa\tau\gamma e)$ for the zero $\rho=1/2+i\gamma$. The frozen critical-line input supplies this form of $\rho$ and the mark $m$ is unit. This preparation requires a common exposure and a signed coherent reference. Its law may depend on the preceding history. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Coherent prime-power calibration](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

`ARGUED` Write $r=g_A\bar g_B$. Pointwise, $X\overline{EY}=rY\overline{EY}$. Let $N$ and $D$ be the means of the two sides before multiplication by $r$, namely of $X\overline{EY}$ and $Y\overline{EY}$. Then

$$
N=rD,\qquad \Re D=\mathbb E|EY|^2.
$$

If the axial second moment is bounded below by $a>0$, $ND^{-1}$ gives the full relative lift, including its central sign. For bounded-length returns in a collar of width $h$, the transverse component of $g_B$ is $O(h)$. Right multiplication by $m$ preserves both the axial plane and its orthogonal complement, so $|EY|^2=1-O(h^2)$ on every trial. The cancellation takes place before averaging over the retained zero.

For a signed binary measurement with expectation $\Re(cq)$, use four calibrated controls. Take the identity, a fixed small axial rotation, and two rotations of angles comparable to $h$ around independent transverse axes. Choose rational unit Cayley lifts in the plus congruence class. In the ordered clock construction above, a small selected lift $r_0$ is the square of either unit lift of $1+r_0$, and the reflected root path has the inverse signed lift. The chosen blocks therefore give $r_0$ and the neutral blocks give $+1$ on the common ordered clock. The four real rows have an inverse of norm $O(h^{-1})$. The first two recover the axial coordinates with a bounded inverse. Selecting a row uniformly and multiplying the signed outcome by its inverse column and the number of rows gives an unbiased full-quaternion estimate bounded by $C/h$, or an unbiased axial estimate bounded by $C$ when using only the first two rows.

The four controls admit an explicit 18-leg menu. For a desired Cayley parameter $t$ along one coordinate axis, choose a horizontal coordinate unit $z_0$ perpendicular to it. Pick a small fixed $\lambda\in GR$ with $\lambda/G$ a unit in $R$, and set $p=\lambda z_0$, $q=-p\times t/\lambda^2$. Here $p,q\in GR^3$, $p\cdot q=0$ and $p\times q=t$. The triangle through $n(p),n(q)$ realizes the signed lift of $1+t$ with positive real part. Its reflection in the plane perpendicular to $z_0$ replaces $p$ by $-p$ and keeps $q$, giving the inverse lift. Use one six-leg block per nonidentity control, choosing either two passes of the triangle or the triangle and its reflection. All four settings use the same three first passes and the same ordered clocks in the second passes. The mixed triangle's nonzero latitude is $O(|t|/\lambda)$, so a sufficiently small transverse coefficient of $h$ keeps its whole block in the collar. The fixed 64 addresses can select among these schedules. The exact bilateral factors are those of the rational normal vertices.

For $N$, multiply a full estimate from the first route by the conjugate of an axial estimate from the second. For $D$, take both estimates from the second route. Each product needs conditionally independent reads under the same prepared phase. Choose between these two products independently at each trial and weight by the inverse assignment probability, or use independent copies at the same exposure. Each product is bounded by $C/h$. Bounded martingale concentration gives coordinate errors $O(h^{-1}\sqrt{\log(1/\delta)/n})$ after $n$ trials with failure probability at most $\delta$. This also covers a changing history when the relative route lift stays fixed and the average conditional axial second moment remains at least $a$. When both estimation errors are below $a/2$, the ratio satisfies

$$
|\widehat N\widehat D^{-1}-r|\le\frac{2}{a}\bigl(|\widehat N-N|+|\widehat D-D|\bigr).
$$

In the axial RH preparation, $a$ can be fixed as $h$ decreases, giving $O(h^{-2}\varepsilon^{-2}\log(1/\delta))$ trials for signed-spin error $\varepsilon$. If the arms receive different axial phases $m_A,m_B$, write $z=Eg_B$. Then the pointwise denominator is $g_B\bar z$ and the numerator is $g_A m_A\bar m_B\bar z$. With the same retained weights in the two means, the exact mean ratio is $g_A\mathbb E[m_A\bar m_B]\bar g_B$. The bias in quaternion norm is $|\mathbb E[m_A\bar m_B]-1|$. Its vanishing requires equality of the signed phases almost surely under the retained weighting, because $1-\Re(m_A\bar m_B)$ is nonnegative and vanishes only at phase agreement. This includes agreement modulo the period of a retained ordinate.

### Reading an endpoint sign from a cycle of projectors {#ou-projector-cycle-signed-clock}

Represent the ray of each real unit spinor $q_i$ by $P_i=q_iq_i^{\mathsf T}$. Expanding the ordered matrix product gives

$$
\operatorname{tr}(P_{i_0}\cdots P_{i_m})
=\left(\prod_{k=0}^{m-1}\langle q_{i_k},q_{i_{k+1}}\rangle\right)
\langle q_{i_m},q_{i_0}\rangle.
$$

Each vertex sign occurs twice, so the trace is unchanged by flipping any spinor. Choose the lift with positive edges along a calibrated tree of nonzero overlaps. The choice at the root leaves one overall sign. If the apparatus reads the ordered cycle trace, dividing by the calibrated path product gives the signed closing chord in this lift. A zero overlap on the path removes its ability to distinguish the chord sign.

With exact path overlaps and trace error at most $\varepsilon$, division amplifies the error to $\varepsilon/A$, where $A$ is the product of absolute path overlaps. When every available path has the same trace error bound, the path maximizing $A$ is a shortest path with edge costs $-\log|\langle q_i,q_j\rangle|$. A reported trace of absolute value greater than $\varepsilon$ confines the true trace to one sign.

For two acute legs of lengths $a,b$ in the positive lift, the feasible signed direct overlaps fill $[\cos(a+b),\cos(a-b)]$. A positive absolute overlap $r$ admits both signs exactly when $r\le-\cos(a+b)$. If the direct projective clock agrees with the segmented clock, then $r=\cos a\cos b$. The signs give tangent inner products $0$ and $2\cot a\cot b$, with the second feasible exactly when $2\cot a\cot b\le1$. For equal legs the critical angle is $\arccos(1/\sqrt3)$.

For example, take both legs of length $\pi/3$. Two routes can give signed direct overlaps $+1/4$ and $-1/4$. The segmented clock and direct projective clock agree on both routes, and the three-projector traces are $+1/16$ and $-1/16$. With trace error strictly below $1/16$ in the same units, the two report intervals are disjoint and the right-angled route can be identified.

## Divisor tests under a finite height limit {#ou-hurwitz-height-cap-proof}

`MODEL / ARGUED` Let $I_X$ be the squarefree products in the height experiment and put $w(n)=2^{\omega(n)}$. For a signed difference $\mu$ of two input laws, set $F(t)=\sum_{n\in I_X:t\mid n}\mu(n)$, so $F(1)=0$. The inverse is $(JF)(s)=\sum_{s\mid t}(-1)^{\omega(t/s)}F(t)$, since the divisor family is closed downward. Fixing the common unit and observer seed turns all feasible prefixes into nested divisibility requirements. Subtracting successive survival masses and counting the terminal cell gives the chain formula from the one-run experiment. Any divisibility chain $t_1\mid\cdots\mid t_j$ is realized using the successive scalar instructions $1/t_1,t_1/t_2,\ldots,t_{j-1}/t_j$. Thus the largest half-variation of $0,F(t_1),\ldots,F(t_j),0$, denoted $D(F)$, equals the optimal transcript distance. In particular $|F(t)|\le D(F)$. [One-run model and the height cap](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-cap)

For disjoint laws $\|JF\|_1=2$. Each term $F(t)$ can contribute to $w(t)$ divisors. Hence $2\le D(F)(A_b(X)-1)$, since $F(1)$ is the total signed mass and vanishes. For the opposite bound take the antichain $\mathcal A=I_X\cap(X/p_*,X]$ with total weight $W$. Given $t\in\mathcal A$ chosen with probability $w(t)/W$, the even and odd subset laws give equal survival mass at any proper subproduct by toggling a spare factor. The difference at $t$ is $(-1)^{\omega(t)}2/W$. A chain meets at most one of these nonzero entries, and scalar division by any member attains distance $2/W$. This also applies to any nonempty antichain of nontrivial products.

The exact inverse norm is the weighted width of the underlying downset $D$. Give each support $S$ weight $2^{|S|}$ and let $W(D)$ be the maximum weight of an antichain. For the operator norm let $F$ be any real function on $D$, with its value at the empty support free. The two zeros appended to a chain lie outside $D$. Start at the first of them and assume $D(F)\le1$. For a chain ending at $T$, its total positive increment minus its total negative decrement is $F(T)$. Thus the separate maxima $P(T)$ and $N(T)$ of these two totals also satisfy $P(T)-N(T)=F(T)$. Both functions increase under inclusion. Closing the chain back to zero bounds each by one. Thresholding $P$ and $N$ at the same uniform point of $[0,1]$ represents $F$ as an average of differences of upper-set indicators. Convexity of the inverse norm reduces the bound to one such difference. Its positive and negative sets are each order-convex (they contain every interval between their members), and no member of one sign is comparable with a member of the other.

Treat the supports of each sign separately. For a support $S$, form one copy $(S,R)$ per subset $R\subseteq S$. Each coordinate may be absent, present unmarked, or present marked. Order absence below either kind of presence, leaving the two kinds of presence incomparable. The copies of an order-convex set of supports form an order-convex set under this order. The copy $(S,R)$ contributes $(-1)^{|S|-|R|}F(S)$ to the inverse coordinate $R$. Process the coordinates in a fixed order. When two surviving copies differ only in the current coordinate, with one absent and one present unmarked, delete both. They have opposite signs at the same $R$.

To see what remains, fix a prefix of processed coordinates. Before treating the next coordinate, the remaining set in this prefix is order-convex and unchanged under interchanging the two kinds of presence in any unprocessed coordinate. Denote its absent slice by $A$ and each of its present slices by $B$. After deletion the three slices are $A\setminus B$, $B\setminus A$ and $B$. They are still order-convex. Indeed, if $x\le y\le z$ with $x,z\in A\setminus B$ and $y\in B$, the unmarked-present copy of $x$ lies between the absent copy of $x$ and the unmarked-present copy of $y$. This would put $x$ in $B$. If $x,z\in B\setminus A$ and $y\in A$, the absent copy of $z$ lies between the absent copy of $y$ and the unmarked-present copy of $z$, forcing $z\in A$. Convexity of $A$ and $B$ accounts for the other cases. Moreover an absent survivor at $x$ cannot lie below a present survivor at $y$. For $x\le y$ the original unmarked-present copy of $y$ would force the unmarked-present copy of $x$, so $x$ would have been paired. Later coordinates retain their marking symmetry. Inducting on prefixes now shows that two final survivors cannot be comparable, since their first differing coordinate would have to go from absence to presence. The survivors of opposite signs are also incomparable.

The strict Lean experiment proves this last combinatorial step in arbitrary finite dimension. For a cell invariant under erasing the marks and convex on order intervals, `Omega.MarkedCancellation.remainingAntichain` says that two comparable survivors are equal. A fresh-kernel replay on the strict OmegaInit backend of this root and the four roots for residual slice convexity, cross-slice incomparability, marking symmetry and joining fiber antichains covered 62 transitive declarations with zero axioms. The inverse norm, probability normalization and height limit use the written arguments here. [Loning, trureturing-experiments, `OmegaMarkedCancellation.lean`, theorem `remainingAntichain`](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkedCancellation.lean#L150) · [Five replay roots and kernel entry point](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkedCancellation.lean)

Choose one binary mark for each prime and use it on every support. Among the survivors of either sign, `selectedSupports` proves that comparable canonical supports selected by this assignment are equal, under the interval convexity and marking invariance used above. The opposite signs have incomparable supports. For a decorated copy with $k$ present coordinates out of $n$, `completionCount` and `indicatorSelects` count the assignments selecting it. Each absent coordinate doubles the count and each present coordinate fixes its mark, giving $2^{n-k}$ assignments. A fresh-kernel replay on the strict OmegaInit backend of these three roots covers 110 transitive declarations with zero axioms. [Loning, trureturing-experiments, `OmegaConsistentMarks.lean`, projection and completion counts](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/OmegaConsistentMarks.lean) · [Three replay roots](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/ReplayConsistentMarks.lean) · [Projection replay result](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331368960)

For any finite list of decorated copies, sum the selected weights over all $2^n$ assignments. Each listed copy contributes $2^k2^{n-k}=2^n$, counting repetitions with multiplicity. Thus the sum equals $2^n$ times the list length. The strict theorems `sumSelectedWeight` and `lengthLeOfSelectedWeight` give this identity and its consequence that a uniform bound on the selected weight bounds the length. Their two-root replay on the strict OmegaInit backend covers 161 transitive declarations with zero axioms. Here list each survivor once. For a given assignment there is at most one selected decoration per support, and their supports form an antichain in $D$. Their combined weight is at most $W(D)$, giving the same bound on the number of survivors. The signed cancellations then yield $\|JF\|_1\le W(D)$. [Loning, trureturing-experiments, `OmegaMarkAveraging.lean`, finite identity and length bound](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkAveraging.lean) · [Two replay roots](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkAveraging.lean) · [Averaging replay result](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331614787)

For equality, set $F(S)=(-1)^{|S|}$ on a maximum-weight antichain and zero elsewhere. Each chain sees at most one nonzero entry, while the terms at any inverse coordinate $R$ all have sign $(-1)^{|R|}$. Thus $\|JF\|_1=W(D)$. As soon as $D$ contains a nonempty support, a singleton of weight two beats the empty support of weight one, so a maximizing antichain omits the empty support. Then $F(\varnothing)=0$ and the positive and negative inverse masses each total $W(D)/2$. Normalizing yields two disjoint laws at distance $2/W(D)$. The constraint $F(\varnothing)=0$ is the zero total mass condition. Excluding the baseline height from the preparations would impose the additional constraint $(JF)(\varnothing)=0$. For example, on one prime $p$, the values $F(\varnothing)=0$ and $F(\{p\})=-1$ yield inverse masses $(JF)(\varnothing)=1$ and $(JF)(\{p\})=-1$. A one-point family admits no disjoint pair. [General downset theorem and pairing argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330586350)

For a family with no triple and at least one vertex this reduces to $1/(2e+v_0)$, where $e$ counts edges and $v_0$ counts isolated vertices. For $b=5$ this graph case covers $13\le X<6409$ and gives $1/615$ at $X=6408$. [Loning, trureturing-experiments, `hurwitz-height-cap.py`, module entry point `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-height-cap.py)

The weight count admits an elementary error estimate. Let $\chi_{-4}$ be the nonprincipal Dirichlet character modulo four and write $z_p=p^{-s}$. Its Dirichlet series is $\zeta(s)L(s,\chi_{-4})G_b(s)$, where

$$
G_b(s)=(1-z_2)(1-z_b)^2
\prod_{p\equiv1\ (4),\ p\ne b}(1-3z_p^2+2z_p^3)
\prod_{p\equiv3\ (4)}(1-z_p^2).
$$

The coefficients $g(d)$ of $G_b$ satisfy $\sum_d |g(d)|d^{-\sigma}<\infty$ for $\sigma>1/2$, and $G_b(1)>0$ by the positive convergent product. The coefficient of $\zeta L$ is $r_2(n)/4$, where $r_2$ counts ordered, signed representations by two squares. Counting unit squares at the boundary of a disk gives $\sum_{n\le y}r_2(n)/4=(\pi/4)y+O(\sqrt y)$. In convolution, the disk error costs $O(\sqrt X\sum_{d\le X}|g(d)|/\sqrt d)$ and the main-term tail costs $O(X\sum_{d>X}|g(d)|/d)$. Both are $O_{b,\sigma}(X^\sigma)$ for $1/2<\sigma<1$. Thus $A_b(X)=C_bX+O_{b,\varepsilon}(X^{1/2+\varepsilon})$, $C_b=(\pi/4)G_b(1)>0$. The crude endpoint ratio is $p_*/(p_*-1)$. [NIST Digital Library of Mathematical Functions, §27.13, Jacobi's identity (27.13.7)](https://dlmf.nist.gov/27.13.E7)

For any fixed baseline $b$ the normalized widths actually converge. For an integer $q>1$, restrict the supports to products $X/q<n\le X$, and write $W_q(X)$ for their weighted width. Deleting everything else costs at most $A_b(X/q)$ in weight. Comparable products in the retained band have quotient strictly less than $q$, so their prime factors at least $q$ coincide. Partition the band by this common large-prime part $m$. Inside a block write $n=md$ with $d$ ranging over products of eligible primes below $q$. Define $g_q(t)$ as the maximum weight on an antichain of such $d$ in $(t/q,t]$, with value zero for an empty band. Distinct blocks contain no comparable elements, so their optimal weights add.

$$
W_q(X)=\sum_m 2^{\omega(m)}g_q(X/m),\qquad
L_q=\lim_{X\to\infty}\frac{W_q(X)}{C_bX}
=\prod_{p<q,\ p\ \mathrm{eligible}}(1+2/p)^{-1}\sum_t\frac{\Delta g_q(t)}{t}.
$$

The jump sum is finite. It follows from the height count with the finitely many primes below $q$ removed, by expanding $g_q$ in indicators of thresholds. Thus $L_q$ bounds the normalized liminf of $W(D_X)$ from below, and $L_q+1/q$ bounds its limsup from above. Since $q$ can be arbitrarily large, the limit $\kappa_b$ exists and $0\le\kappa_b-L_q\le1/q$. It is positive because all products in the top band $(X/p_*,X]$ are incomparable, with normalized weight tending to $1-1/p_*$. Together with the exact inverse norm this proves $X d_b(X)\to2/(C_b\kappa_b)$.

For $b=5$ and $X\ge13$, write $M(X)=W(D_X)$, so $d_5(X)=2/M(X)$. Let $P$ comprise the eligible primes below $q$, $B$ their subset products, and $c(t)$ the unrestricted width of $B\cap[1,t]$. The inverse-norm theorem identifies $c(t)$ with the largest inverse mass at local chain norm at most one, with the local bottom free. It corresponds to the value $F(m)$ in a block with large-prime part $m$. Write $g(t)=g_q(t)$ for the width on $B\cap(t/q,t]$. The band antichains give the lower bound. Restricting any global antichain to each whole block gives the upper bound. Thus $\sum_m w(m)g(X/m)\le M(X)\le\sum_m w(m)c(X/m)$. For either step function $h=g,c$, the jump formula above gives coefficient $K\sum_v\Delta h(v)/v$ in units of $C_5X$, with $K=\prod_{p\in P}p/(p+2)$. The breakpoints lie in $B$ for $c$ and $B\cup qB$ for $g$. The strict lower edge $t/q$ is excluded.

| $P$ | $q$ | Upper coefficient from $c$ | Lower coefficient from $g$ | Ratio of endpoints |
| --- | ---: | ---: | ---: | ---: |
| $13,17,29,37$ | 41 | $319108/344565$ | $2164/2337$ | $3270857/3270345$ |
| $13,17,29,37,41$ | 53 | $1524604/1646255$ | $13988/15105$ | $60603009/60599513$ |

Taking reciprocals in $d_5=2/M$ converts the upper coefficient into the lower distance bound. At the first allowed triple the four-prime bounds coincide at $M(6409)=1230$. At $X=9061$ they give $1728\le M(9061)\le1732$. All 183 feasible pairs and the 500 primes belonging to no feasible pair form an antichain of weight $4\cdot183+2\cdot500=1732$, attaining the upper bound. [Four-prime enumeration and finite bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329584537) · [Loning, trureturing-experiments, `hurwitz-four-prime-cap.py`, module entry point `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-four-prime-cap.py)

On five labelled coordinates a separate finite enumeration found equality between the local inverse norm and the unrestricted maximum antichain weight on all 7,581 downsets, including the empty one. The 210 representatives under permutations cover all 7,581. The band restriction matters even for this finite computation. At $t=11713$ the unrestricted weight and local norm are 40, while the band weight is 36. [Five-prime proof and exact coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329705241) · [Loning, trureturing-experiments, C++17 `hurwitz-five-prime-cap.cpp`, `main`](https://github.com/the-omega-institute/trureturing-experiments/blob/94609f50a9e496341fed76c5ae51edc64d875634/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-five-prime-cap.cpp)

For $b=5$, take $q=97$ and the nine eligible primes $13,17,29,37,41,53,61,73,89$ below it. The combined grid $B\cup97B$ contains 1,024 distinct cutoffs. To find a local weighted width, replace each support $S$ by $2^{|S|}$ incomparable copies, putting all copies of a strict subface below all copies of the larger face. Dilworth's theorem and bipartite matching give the width as the total weight minus the largest matching. Compressing equal copies gives vertex capacities $2^{|S|}$ with inclusion edges of sufficient capacity. The resulting exact endpoints for $\kappa_5$ are $88731700/95812041$ and $9833118193676/10617727404375$. Using $q=90$ instead gives lower endpoint $14359588/15505425$. [R. P. Dilworth, *A Decomposition Theorem for Partially Ordered Sets* (1950)](https://doi.org/10.2307/1969503) · [Loning, trureturing-experiments, C++17 `hurwitz-antichain-width.cpp`, `main`](https://github.com/the-omega-institute/trureturing-experiments/blob/f638cb55a4f51e622d6b7700a2f103c2112dd44f/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-antichain-width.cpp)

### How fast does the height law approach its limit? {#ou-hurwitz-height-rate-proof}

Write $W_b(X)=W(D_X)$ and $K_b=C_b\kappa_b>0$. The two limits above follow from the same bound, uniform in the cutoff used to form the prime blocks. Take an integer $q\ge2$. Let $E$ be the eligible primes below $q$, and write $n=ms$ with $s$ supported on $E$ and $m$ free of $E$. For $t=X/m$, let $h(t)$ be the full local width on $s\le t$ and $g(t)$ the band width on $t/q<s\le t$. The sums $S_H(X)=\sum_m w(m)H(X/m)$, for $H=g,h$, bracket $W_b(X)$. Restoring the removed elements of a block increases its width by at most their weight. Thus $0\le S_h(X)-S_g(X)\le A_b(X/q)$. For each fixed $q$ the limiting coefficients $k_H(q)=\lim_{Y\to\infty}S_H(Y)/Y$ bracket $K_b$ and differ by at most $C_b/q$. This holds for every integer $q$.

Let $R_E(t)=\sum_{m\le t}w(m)$ over the rough factors just defined. Its Dirichlet series is $\zeta(z)L(z,\chi_{-4})G_E(z)$. With $v=p^{-z}$, the factors of $G_E$ are $1-v$ at $2$, $1-v^2$ at the primes $3\bmod4$, $(1-v)^2$ at $b$ and the primes of $E$, and $1-3v^2+2v^3$ at the remaining split primes. Write $G_E(z)=\sum_n a_E(n)n^{-z}$. For $3/4\le\sigma<1$ the absolute coefficient sum satisfies

$$
M_E(\sigma)=\sum_n |a_E(n)|n^{-\sigma}
\ll_b \prod_{p\in E}(1+p^{-\sigma})^2 .
$$

The unrestricted local factors away from $2,b$ contribute a bounded product because their absolute norms are $1+O(p^{-3/2})$. Convolve with the preceding count $\sum_{j\le y}(1*\chi_{-4})(j)=(\pi/4)y+O(\sqrt y)$. For $t\ge1$, the square-root error and the omitted tail of the linear term cost at most a constant times $t^\sigma M_E(\sigma)$. Indeed $\sqrt{t/d}\le(t/d)^\sigma$ for $d\le t$, and $t/d\le(t/d)^\sigma$ for $d>t$. Hence $R_E(t)=C_Et+O_b(M_E(\sigma)t^\sigma)$ with $C_E=C_b\prod_{p\in E}(1+2/p)^{-1}$. This also holds for $0<t<1$, where $R_E(t)=0$ and $C_E\le C_b$.

Inserting or removing one smooth divisor $s$ changes a local width by at most $w(s)$. The candidate cutoffs are $s$ and $qs$. Counting simultaneous changes by the triangle inequality gives $\sum_u|\Delta H(u)|u^{-\sigma}\le 2\prod_{p\in E}(1+2p^{-\sigma})$. The finite jump expansion gives $S_H(X)=\sum_u\Delta H(u)R_E(X/u)$, and its linear coefficient is $k_H(q)=C_E\sum_u\Delta H(u)/u$. Insert the uniform rough-count error and use the gap between the limiting coefficients. With $\ell=\log X$ and $\delta=1-\sigma$ this gives

$$
\left|W_b(X)/X-K_b\right|
\ll_b q^{-1}+\exp\!\left(-\delta\ell+4\sum_{p\in E}p^{-1+\delta}\right).
$$

Set $Q=\sqrt{\ell\log\ell/2}$, $q=\lfloor e^Q\rfloor$, $V=\log q$, and $\delta=Q/\ell+1/Q$. For large $X$, $\sigma=1-\delta\ge3/4$ and $T=\delta V=\tfrac12\log\ell+1+o(1)$. Partial summation with Chebyshev’s estimate $\pi(y)\ll y/\log y$ gives

$$
\sum_{p<q}p^{-1+\delta}\ll e^T/V+
\int_{\log 2}^V e^{\delta v}\,\frac{dv}{v}
\ll \log V+e^T/T .
$$

Below $1/\delta$ the integrand is at most $e/v$. Above it, substitute $y=\delta v$ and split at $T/2$. The two parts are $O(e^{T/2}\log T)$ and $O(e^T/T)$. Consequently the prime sum is $O(\log\ell+\sqrt{\ell}/\log\ell)=o(\ell/Q)$. Now $\delta\ell=Q+\ell/Q$ and $1/q=O(e^{-Q})$, giving $W_b(X)/X=K_b+O_b(e^{-Q})$. Positivity of $K_b$ and $d_b(X)=2/W_b(X)$ give the same rate for $Xd_b(X)$ about $2/K_b$. The optimal error and the existence of a fixed-power saving for this width remain open. [Derivation of the convergence rate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331646880)

The strict edge of the band is visible with $b=5$ and $q=20$. Its smooth products are $1,13,17,221$. At $X=4419.5$ the lower sum, the upper sum and the full width are all $852$. At $X=4420$ the condition $X/q<s$ removes $s=221$ from the block $m=1$. The lower sum falls to $848$, while the upper sum and the full width are still $852$.

## The cube-root residue and the obstruction at one quarter {#ou-hurwitz-height-heat-proof}

`MODEL / ARGUED` For the exponentially weighted height count write $\chi=\chi_{-4}$ and $\beta(s)=L(s,\chi)$. The book's imported zero-location statements put the nontrivial zeta zeros and the zeros of Dirichlet $L$-functions in the open critical strip on $\Re s=1/2$. They also give nonvanishing on $\Re s>1/2$, with the principal-character exception at $s=1$. The official Mathlib freeze for these inputs lists `Classical.choice`, `Quot.sound` and `propext`. The factorization and estimates below are written deductions. [Formal inputs in §3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Quantified statements](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/D5/S3/Zeros/GRH/Statements.lean#L20) · [Official freeze](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

For $\Re s>1$ the Dirichlet series of the weights is $D(s)=\prod_{p\equiv1\ (4),\ p\ne5}(1+2p^{-s})$. Put $z=p^{-s}$, $d_p(z)=1+2z$ for those primes, and $d_p(z)=1$ otherwise. Matching the Euler factors gives

$$
D(s)=\frac{\zeta(s)\beta(s)\zeta(3s)\beta(3s)}{\zeta(2s)^2\beta(2s)}G(s),\qquad
G_p(s)=d_p(z)\frac{(1-z)(1-\chi(p)z)(1-z^3)(1-\chi(p)z^3)}{(1-z^2)^2(1-\chi(p)z^2)}.
$$

At a retained split prime $G_p=1+O(z^4)$, and at an inert prime $G_p=(1-z^6)/(1-z^4)$. The displayed local rule also includes 2 and 5. Thus $G=\prod_pG_p$ converges locally absolutely in $\Re s>1/4$ and is positive at real $s>1/4$. The denominator has no zeros in this half-plane. Its zeta pole at $s=1/2$ contributes a zero. The simple poles of $D$ there are at $1$ and $1/3$. Mellin inversion with the kernel $e^{-x}$ multiplies their residues by $\Gamma(1)=1$ and $\Gamma(1/3)$, respectively. The first residue is $C_5$ from the height count, and the second coefficient is

$$
B_5=\frac{\Gamma(1/3)\zeta(1/3)\beta(1/3)\beta(1)G(1/3)}{3\zeta(2/3)^2\beta(2/3)}<0 .
$$

The alternating series for beta is positive at the positive real arguments here. The alternating eta series gives $\zeta(1/3)<0$. The factor $1/3$ comes from the pole of $\zeta(3s)$. Move the inversion line from $\Re s>1$ to $\sigma$ with $1/4<\sigma<1/3$. For large $|t|$, the reciprocals of zeta and beta are polynomially bounded on each fixed vertical strip to the right of $1/2$. To see this, take an analytic logarithm on a disk centered at $2+it$, keeping its left boundary inside the zero-free half-plane and choosing its center value from the absolutely convergent Euler product. Polynomial growth bounds the real part by $O(\log(2+|t|))$. The Borel–Carathéodory inequality on a smaller concentric disk gives the same bound for the logarithm's modulus, uniformly up to the required line. Farther right, absolute convergence suffices. The exponential vertical decay of $\Gamma$ now bounds the shifted integral by $O_\sigma(X^\sigma)$. Taking $\sigma$ sufficiently close to $1/4$ gives the stated remainder. [Smoothed count and the two-scale prediction](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-heat)

For a finite set $P$ of retained split primes, remove their weights before shifting the contour by setting $d_p(z)=1$ at each $p\in P$ in the local rule for $G_p$. This cancels the removed Euler factors $1+2p^{-s}$ at the level of the product, including their complex zeros, and the finitely many altered factors are holomorphic for $\Re s>1/4$. The same shift now applies to the upper and lower finite-block estimates of inverse mass. Write $V_h(Y)=\sum_m a(m)h(Y/m)$, with $m$ avoiding $P$, and $h$ one of the nonzero nonnegative step functions in the height proof. A jump $\Delta h(v)$ contributes $\Delta h(v)e^{-mv/X}$ to $X^{-1}\int_0^\infty e^{-Y/X}V_h(Y)\,dY$ for each $m$, before multiplication by $a(m)$. At either residue $j\in\{1,1/3\}$ the coefficient for the full count is consequently multiplied by

$$
\frac{\sum_v\Delta h(v)v^{-j}}{\prod_{p\in P}(1+2p^{-j})}.
$$

The numerator equals $j\int_0^\infty h(t)t^{-j-1}\,dt>0$ by partial summation. Both exponentially averaged five-prime estimates inherit a negative cube-root term. Their linear coefficients differ, so these estimates leave the subleading coefficient of the true optimum undetermined. [Finite block estimates](#ou-hurwitz-height-cap-proof)

For the sharp obstruction, the coefficient of $z^4$ in $G_p$ is $-3$ at retained split primes and $+1$ at inert primes. Extracting $\zeta(4s)^{-1}\beta(4s)^{-2}$ cancels these coefficients, leaving an Euler product whose generic factors are $1+O(p^{-5s})$, locally absolutely convergent for $\Re s>1/5$. Fix a nonreal zeta zero $\rho$ and put $s_0=\rho/2$, so $\Re s_0=1/4$. The zeta and beta factors at $s_0$ and $3s_0$ are nonzero by the open-strip zero-location statements, and those at $4s_0$ are nonzero on the nonreal part of $\Re s=1$. The remaining finite and generic local factors are nonzero at $s_0$. In particular $1+2p^{-s_0}=0$ would force $p^{1/4}=2$, or $p=16$. The absolutely convergent product is therefore nonzero there. The zero of $\zeta(2s)$ yields a pole of order at least two in $\Gamma(s)D(s)$ at $s_0$.

For $\Re s>1$, the Mellin transform $\int_0^\infty S(X)X^{-s-1}\,dX$ equals $\Gamma(s)D(s)$. The part with $X<1$ is entire by exponential decay. Over $X\ge1$ the two explicit power terms continue to rational functions regular at $s_0$. If the remaining integrand came from an error bounded by $O(X^{1/4})$, its transform at $s=s_0+\delta$ would grow at most as $O(1/\delta)$ for real $\delta\downarrow0$. This contradicts the pole of order at least two. [Full argument and Euler factors](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329942427)

## Signed cycle traces under removal of right joins {#ou-projector-cycle-right-join-coarsening}

Let an ordered cycle of unit rays have projectors $P_j=q_jq_j^{\mathsf T}$ and at least three vertices. The trace is the cyclic product of adjacent lift overlaps, including the wrap. Assume all of them are nonzero. Write $\tau=\operatorname{tr}(P_0\cdots P_{n-1})$ and $\tau_{\setminus i}$ for the trace after deleting $P_i$. For the second equality assume both incident leg angles lie in $(0,\\pi/2)$. Cancelling the unaffected factors gives

$$
\frac{\tau_{\setminus i}}{\tau}
=\frac{q_{i-1}\cdot q_{i+1}}{(q_{i-1}\cdot q_i)(q_i\cdot q_{i+1})}
=1-\tan\alpha_i\,\tan\beta_i\,t_i .
$$

In the last expression the two neighboring lifts have acute overlap angles $\alpha_i,\beta_i$ with $q_i$, and $t_i$ is the dot product of the forward arrival and departure unit tangents. Write $q_{i-1}=\cos\alpha_i\,q_i-\sin\alpha_i\,u$ and $q_{i+1}=\cos\beta_i\,q_i+\sin\beta_i\,v$. The endpoint dot product is $\cos\alpha_i\cos\beta_i-\sin\alpha_i\sin\beta_i\,u\cdot v$. With both angles positive, erasure preserves the signed trace exactly when the join is right. If either angle is zero, erasure still preserves the trace and that leg has no unit tangent.

For several mutually nonconsecutive deletions, the overall factor is the product of the local factors. All right joins preserve it. Nonzero defects can compensate in the aggregate. For example, take $q_0\cdot q_2=1/2$. Choose $q_1$ with both overlaps $\sqrt{2/5}$ with $q_0,q_2$, and $q_3$ with both overlaps $\sqrt{5/8}$ with them. Both choices fit the unit sphere because each squared overlap is less than the squared bisector reading $3/4$. The factors after deleting $q_1,q_3$ are $5/4$ and $4/5$. The cycle traces coincide and neither erased join is right.

An exact eight-leg negative return on the norm-eleven native orbit alternates overlaps $1/2$ and $7/11$. Its gap-two overlaps are the product $7/22$ in the coherent lift. The signed trace of the fine cycle and of either four-vertex alternate-endpoint cycle is $-(7/22)^4=-2401/234256$. The signed integer lifts on squared norm $44$ run through $(2,2,6,0)$, $(5,-3,3,-1)$, $(1,-3,3,-5)$, $(0,-6,-2,-2)$, $(0,-6,2,2)$, $(1,-3,-3,5)$, $(5,-3,-3,1)$, $(2,2,-6,0)$ and $(-2,-2,-6,0)$. The two-address words in execution order are $(1,15015),(3,66),(3,30030),(1,33),(6,10010),(1,55),(2,5005),(2,110)$. The addresses use the six-prime convention of [Quantum Geometry §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates).

For a calibrated single deletion, ratio error $\delta$ implies $t_i$ error at most $\delta/(\tan\alpha_i\tan\beta_i)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) writes a zero at positive height as $1/2+i\gamma$. If both angles use the Cayley calibration of that same zero, the inverse factor is asymptotic to $\gamma^2$. A cycle of $O(\gamma)$ legs at that angle has $|\tau|=(\cos\alpha_i)^n\to1$. Local recovery can therefore be ill-conditioned even with an order-one signed trace.

To infer several local defects, put $\lambda_i=\tan\alpha_i\tan\beta_i\in(0,1)$ at each marked join and assume the marked three-vertex blocks are pairwise vertex-disjoint. Taking the real log of a positive ratio for a deletion subset $S$ gives $\sum_{i\in S}\log(1-\lambda_i t_i)$. For fixed subsets the resulting real linear system has the zero-one incidence matrix of the subsets. When the prescribed angles are below $\pi/4$, the local defects can vary independently. At each marked join use the same reference center, choose the two tangents freely, and attach the two neighboring points at their prescribed angles. Successive three-point blocks can be connected by acute edges because their endpoints lie within $\pi/4$ of the reference center. On this family, identifying all defects from the ratios alone is equivalent to full column rank. Singleton reports attain the resulting minimum of one report per marked join.
