# Actual Arc-Body Registration and Tangent Transport

## The global rational projective reflection of the minimal arc body {#ou-revolved-projective-reflection}

`ARGUED` Use the actual meridian equation of [quantum geometry §30.4.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md). Let $V$ be the two-coordinate transverse blind plane for the three-dimensional spindle, or the whole imaginary quaternion space for its four-dimensional analogue. For a nonzero projective spinor $q=[a+b]$ with $a>0$ and $0\ne b\in V$, write $x=a/\sqrt{a^2+B}$, $y=\sqrt B/\sqrt{a^2+B}$, $v=b/\sqrt B$ and $B=b\cdot b$. A boundary readout in the actual causal coordinates is

$$
U=\frac{1+y-x}{2},\qquad W=\frac{x+y-1}{2}v.
$$

Since $x^2+y^2=1$, the radial width $r=|W|$ obeys $(U-1/2)^2+(r+1/2)^2=1/2$. Conversely, for an ordinary boundary point use $x=1+r-U$, $y=U+r$, $v=W/r$. It has positive $x,y$ and lies on the unit circle of the labelled meridian. The scalar ray gives the past tip. All pure-imaginary rays give the future tip. Collapsing the pure-imaginary projective subspace to that one tip yields a continuous bijection from the compact projective quotient to the real revolved boundary, hence a homeomorphism. The solid interior has an additional relative radial coordinate.

The stated past–future map $(U,W)\mapsto(1-U,W)$ interchanges $x,y$ with $v$ preserved. Its global homogeneous rational realization on ordinary rays is

$$
F(a+b)=B+ab,\qquad F(F(q))=aBq,\qquad N(F(q))=B N(q),\qquad N(q)=a^2+B.
$$

The existing Omega ternary heap realizes this gate on an ordinary ray by $[b,q,1]=[b\bar q]=[B+ab]$, selecting the imaginary part $b$ of the current state. With the two tips exchanged separately, this is a projective involution, including on the rational boundary carrier. In the affine ray chart $t=b/a$ it is the rational inversion $t\mapsto t/(t\cdot t)$, with $0$ and infinity interchanged in the compactification. The formula also recovers the exact book chord-slope rule: $x=2m/(1+m^2)$, $y=(1-m^2)/(1+m^2)$, and replacing $m$ by $(1-m)/(1+m)$ exchanges the two entries. The named half-beat rays $[1+i]$, $[1+j]$ are fixed at the waist and have squared-norm class two. Ordinary rational rays can have algebraic real body readouts. The continuous past–future map on the projective quotient is well defined because the pure-imaginary tip has been collapsed.

The radial equivalence has a complete rational invariant. Set $J=a^2B/(a^2+B)^2$, equal to $x^2y^2$. For positive squared magnitudes $A,B,C,D$ one has the exact factorization

$$
AB(C+D)^2-CD(A+B)^2=(AD-BC)(BD-AC).
$$

Thus two positive radial ratios give equal $J$ precisely when they agree or are reciprocal. Together with the oriented transverse direction, this identifies exactly the original ray and its past–future reflection. The invariant determines the actual width through $r=(\sqrt{1+2\sqrt J}-1)/2$, and its maximum $1/4$ occurs exactly at the waist.

There is a precise comparison with cross-meridian spinor geometry. For $q=(a,b),p=(c,d)$ set $B=b\cdot b$, $D=d\cdot d$, $z=b\cdot d$. The homogeneous dot gives $F(q)\cdot F(p)=BD+acz$. Its squared change satisfies

$$
(F(q)\cdot F(p))^2-BD(q\cdot p)^2=(BD-a^2c^2)(BD-z^2).
$$

After division by $BDN(q)N(p)>0$ this is the exact change of projective fidelity. Along a meridian the direction factor vanishes. For noncollinear imaginary directions the overlap is preserved precisely when the two positive radial ratios are reciprocal. Its increase or decrease follows from the first factor. The actual Euclidean boundary metric has a different transverse scale: put $x=\cos\theta$, $y=\sin\theta$ and $r(\theta)=(\cos\theta+\sin\theta-1)/2$. Since $U'^2+r'^2=1/2$, the induced line element is $d\theta^2/2+r(\theta)^2d\Omega_V^2$, where $d\Omega_V^2$ is the unit direction-sphere metric. It is invariant under $\theta\mapsto\pi/2-\theta$. The meridian factor implements constant geometric arc speed for constant angular speed. The round spinor line element has transverse factor $\sin^2\theta$, which generally differs across the reflection. The two exact metric readings specify the geometric condition for an actual path-clock registration.

### A global perpendicular report and its reflection quotient {#ou-actual-body-global-hopf-quotient}

`ARGUED` On the selected three-dimensional spindle, write $q=\cos\theta+\sin\theta(\cos\phi\,i+\sin\phi\,j)$ for $0\le\theta\le\pi/2$. The one-axis report with the perpendicular analyzer is
$$
H_k(q)=(\sin(2\theta)\sin\phi,-\sin(2\theta)\cos\phi,\cos(2\theta)).
$$
It is independent of $\phi$ at the tips and gives a continuous bijection from the closed spindle boundary to the unit sphere. The actual reflection $\theta\mapsto\pi/2-\theta$ changes only its last coordinate. With the body metric $d\theta^2/2+r(\theta)^2d\phi^2$, the radial stretch is $2\sqrt2$ and the transverse stretch is $\sin(2\theta)/r(\theta)=2(1+\cos\theta+\sin\theta)$. These give the sharp global report-chord bounds
$$
\frac{4\sqrt2}{\pi}\,d_{\rm body}(x,y)
\le |H_k(x)-H_k(y)|
\le 2(1+\sqrt2)\,d_{\rm body}(x,y).
$$
The intrinsic report distance is between $2\sqrt2$ and $2(1+\sqrt2)$ times body distance by integration on regular paths and completion at the tips. The ratio of spherical chord to arclength is between $2/\pi$ and $1$. The tip pair realizes the lower chord bound, and short angular secants at the waist approach the upper bound.

With $q=a+bi+cj$, the equatorial report $P(q)=(2ac,-2ab)$ takes values in the closed disk and identifies exactly the body reflection classes. Write $u,v$ for two reports, $b_0=|u-v|$, and $D$ for the smallest full-sphere chord after either point may be reflected. Matching the signs of the hidden coordinates gives
$$
D^2=b_0^2+\big(\sqrt{1-|u|^2}-\sqrt{1-|v|^2}\big)^2.
$$
If $r_0=|u|\ge s_0=|v|$, then $s_0\ge|r_0-b_0|$. Hence the height difference is at most $\sqrt{1-(r_0-b_0)^2}-\sqrt{1-r_0^2}$. This expression increases for $b_0/2\le r_0\le1$, because $x/\sqrt{1-x^2}$ increases on $(-1,1)$. Its maximum at $r_0=1$ gives the sharp bounds $b_0\le D\le\sqrt{2b_0}$. Two equatorial reports attain the lower bound. The reports $(1,0),(1-b_0,0)$ attain the upper bound.

Let $d_I([x],[y])=\min(d_{\rm body}(x,y),d_{\rm body}(x,Iy))$, where $I$ is the body reflection. The largest pairwise quotient distance for equatorial report discrepancy at most $\delta\le1$ is
$$
\frac{1}{\sqrt2}\arcsin\sqrt{\delta/2}
=\frac{\sqrt{\delta}}{2}+O(\delta^{3/2}).
$$
Indeed the report quotient arclength is $2\arcsin(D/2)$, and the two extremal disk points have full representatives on a common meridian for $\delta\le1$. Their body distance attains the radial stretch bound. Thus the reflection-invariant projection preserves the exact classes and has a square-root inverse modulus at the waist. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304837015)

### Proper time of a timed reflection quotient {#ou-actual-body-quotient-proper-time}

`ARGUED` With exact continuous timed reports, the reflection quotient determines static-product proper time. At any body point $x$ fixed by $I$, the quotient distance to a nearby point is exactly the body distance. At $x\ne Ix$ the same holds for all $y$ with $d_{\rm body}(x,y)<d_{\rm body}(x,Ix)/2$ by the triangle inequality. Thus an absolutely continuous lift has the same metric speed almost everywhere as its quotient path, and its proper time is the integral of $\sqrt{1-|\dot{\pi q}|^2}$ along the timed quotient.

Two disjoint smooth meridian excursions $\alpha_1,\alpha_2$ from the waist give paths at $\theta(t)=\pi/4+\alpha_1(t)\pm\alpha_2(t)$. They share endpoints, all timed disk reports and proper time. Between the two excursions at nonzero values $a_1,a_2$, the full report overlaps are $\cos(2(a_1-a_2))$ and $\cos(2(a_1+a_2))$, giving different positive-overlap logarithmic clock readings for small excursions.

The disk projection also changes the deterministic noise scale. With a stationary waist path as one candidate, use $\theta_\delta(t)=\pi/4+a\sin(2\pi m t/L)$ as the other, where $a$ is a small fixed multiple of $\sqrt\delta$ and the integer $m$ has order $a^{-1/4}$. The signed endpoints agree, the paths have uniformly bounded $C^{3,1}$ norms and the disk report difference is at most $2a^2\le\delta$ throughout. The body speed squared of the moving path is $\dot\theta_\delta^2/2$. Its proper-time deficit has leading term $\pi^2a^2m^2/(2L)$, of order $\delta^{3/4}$. One common noisy report therefore forces a worst-case error at least a fixed multiple of $\delta^{3/4}$, even with continuous sampling. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304978990)

The same rate is an upper bound for the clock deficit near a stationary waist report. A disk history at uniform distance $O(\delta)$ from that report has $|\theta-\pi/4|=O(\sqrt\delta)$ and azimuth error $O(\delta)$. A one-sided four-point derivative formula reproduces cubics and bounds $\|f'\|_\infty$ by $C(\|f\|_\infty/h+h^3)$ for a bounded $C^{3,1}$ coordinate difference. Taking $h$ of order $\|f\|_\infty^{1/4}$ gives radial speed $O(\delta^{3/8})$ and angular speed $O(\delta^{3/4})$. Thus the body speed squared and the total proper-time deficit are $O(\delta^{3/4})$. [Stationary waist upper bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305068130)

### A relative reflection sign in the right-join clock {#ou-actual-body-right-join-parity}

`ARGUED` For a three-point comparison with middle report $B$ on the waist, denote the equatorial reports by $p_A,p_B,p_C$ and the nonzero hidden height magnitudes of $A,C$ by $a,c$. Both leg overlaps, $u=p_A\cdot p_B$ and $v=p_C\cdot p_B$, are known. With $w_0=p_A\cdot p_C$, the direct overlap is $w=w_0\pm ac$ according to the relative signs of the heights. The positive-overlap logarithmic clock is additive when $w=uv$. If $|uv-w_0|\ne ac$ then neither parity gives additivity. If $|uv-w_0|=ac$ exactly one does. A common reflection preserves the relative sign.

For $A=(49,10,10)/51$, $B=(1,0,0)$ and $C=(49,-10,10)/51$ in full report coordinates, the registered spinor rays are $61-10i+49j$, $1+j$ and $61+10i+49j$. Reflecting $C$ gives ray $41+10i+49j$ with the same equatorial report. The two leg overlaps stay $49/51$. The direct overlap is $2401/2601$ with $C$, giving exact additivity, and $2201/2601$ with the reflected lift, giving a direct-minus-folded defect $\log(2401/2201)$ on the unit log-clock scale. This is an exact right angle in the report sphere. The pullbacks of its two report tangent directions have nonzero inner product in the actual body metric because its two reciprocal squared stretches are unequal. [Rational replay and proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305083357)

A continuous exact disk record gives the magnitude of the omitted height $z$ through $z^2=1-|P|^2$. For a finite-order zero of a smooth height, the sign changes across the zero precisely at odd order. At a flat enough zero, smooth reflected continuations can preserve the disk record and leave the sign undetermined. If the height is analytic on a connected interval, two compatible analytic heights satisfy $(z_1-z_2)(z_1+z_2)=0$. The identity theorem makes one global choice of sign sufficient. This applies when the model explicitly prepares the height as a finite real-frequency zero sum under the RH input. An infinite zero law needs its own time-regularity estimate. [Signed lift from an exact timed quotient](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305185516)

**Which native actions descend through this quotient?** `ARGUED` Write $\rho$ for the boundary registration above, and let $E=\mathbb R1\oplus V$, with $\dim V\ge2$. An orthogonal automorphism $L$ of $E$ makes $\rho L$ constant on the collapsed fiber $\mathbb P(V)$ exactly when $L(V)=V$. Indeed an invertible linear map sends distinct rays to distinct rays, so the whole image of $\mathbb P(V)$ cannot lie in an ordinary singleton fiber. It must remain in the collapsed fiber, and equal dimension gives equality. Conversely, preserving the sole nonsingleton fiber respects the equivalence relation. Orthogonality makes this equivalent to preserving the scalar ray. For a native operator initially defined on all quaternions, applying this criterion to a selected $E$ also requires $L(E)=E$.

Put $S=\{(1+\alpha_1i+\alpha_2j+\alpha_3k)/2:\alpha_j=\pm1\}$. On the whole-imaginary-space analogue, a native word endpoint $L(q)=Aq\bar B$, $A,B\in H$, descends exactly when

$$
L(1)=A\bar B=\pm1,\qquad A=\pm B,\qquad L=\pm\operatorname{Ad}_B.
$$

Here $H=Q_8\cup\{(\pm1\pm i\pm j\pm k)/2\}$ is the existing Hurwitz unit group, with $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. For $s=(1+i+j+k)/2$, the relations $s^3=-1$ and $sQ_8s^{-1}=Q_8$ give the three cosets $Q_8,Q_8s,Q_8s^2$ and their 24 elements. Native words generate all of $G=(H\times H)/\{\pm(1,1)\}$: ratios of two letters with a common second factor give $(u\bar v,1)$. The Hamming-distance-two ratios generate $Q_8$, while $u=s,v=\bar s$ gives $s^2$, where $s=(1+i+j+k)/2$ and $s^3=-1$. These ratios therefore generate $H$, and the same argument applies on the right. Conjugation $H\to\mathrm{SO}(3)$ has kernel exactly $\{\pm1\}$; its image consists of the four even sign changes from $Q_8$ and the three cyclic coordinate permutations from $s$. Thus exactly 24 signed word operators, or 12 projective actions, descend on the full-imaginary boundary. They act as $(U,W)\mapsto(U,R_BW)$, preserve the boundary metric above, fix both tips, and commute with $F$ because they preserve the scalar coordinate and imaginary squared norm. Since $F$ exchanges the tips, it is not one of these native actions.

For a single address both factors belong to $S$ and have scalar part $1/2$, excluding $A=-B$. Precisely the **8 of 64** letters with $A=B$ descend on this larger boundary. On the original selected $V=\operatorname{span}(i,j)$ one additionally needs $R_B(V)=V$. In the even-sign cyclic-permutation group, both nontrivial coordinate cycles move the $k$-axis. Only the four diagonal rotations $\operatorname{Ad}(Q_8)$ preserve the plane. The selected spindle therefore has 8 signed compatible word operators, or 4 projective actions; each equal-factor single letter is a nontrivial three-cycle, so **0 of 64** single letters qualifies globally. Even a word with a compatible net endpoint can have intermediate instructions leaving the selected plane. This classification changes neither the full alphabet nor its instruction paths.

**When does the same addressed clock survive reflection?** For a positive conjugation representative $L=\operatorname{Ad}_B$, write an ordinary ray as $q=a+b$, with $a>0$, $D=b\cdot b>0$, $N=a^2+D$, and $c=b\cdot R_Bb/D$. Applying the existing $F$ overlap formula to $q,Lq$ gives the raw normalized signed overlaps

$$
u=\frac{a^2+Dc}{N},\qquad u_F=\frac{D+a^2c}{N},\qquad
u_F-u=\frac{(D-a^2)(1-c)}{N}.
$$

When both edges belong to the actual acute domain $0<u,u_F<1$, injectivity of $-\log u$ makes clock equality equivalent to $D=a^2$ or $c=1$. The latter means $R_Bb=b$: a fixed edge of overlap one, excluded by the acute rule. The exact equality domain for nontrivial common-acute edges is therefore the waist. Every nonidentity such conjugation has moved directions with $0<c<1$, arbitrarily near a fixed axis; choosing unequal scalar and imaginary magnitudes there gives two acute edges with unequal clocks. The real projective waist contains every direction; the rational projective waist includes points such as $[1+i]$, but contains no rational unit spinor, since that would require rational $a$ with $a^2=1/2$. Although $F$ preserves rational rays, it need not preserve the subset admitting rational unit normalization.

Clock inequality also occurs with rational unit states on both sides. Take address $30030$, conjugation by $s$, with $q=(3+4i)/5$ and $Lq=(3+4j)/5$. The positive unit representatives of their reflected rays are $(4+3i)/5$ and $(4+3j)/5$. Hence

$$
u=9/25,\qquad u_F=16/25,\qquad
\tau=\log(25/9),\qquad \tau_F=\log(25/16).
$$

All four points lie in the selected $i,j$ plane; this local edge example does not make the address a global plane-preserving action. The ordinary formula is not evaluated at the tips: positive conjugation fixes a scalar input with overlap one, whereas distinct pure-imaginary directions can have positive acute duration although both registered endpoints are the future tip. The operator $-\operatorname{Ad}_B$ has the same projective endpoint action as the positive representative but reverses the raw signed overlap, so the two cannot be interchanged in the acute clock. A word endpoint also does not determine the sum of its instruction clocks. The boundary-metric isometry, signed overlap, word endpoint and summed instruction clock thus have distinct scopes; descent of the complete weighted kernel is tested [below for the stationary observation](#ou-boundary-native-observation).

The finite connector group has an intrinsic arithmetic limit. Every rational projective similarity has a positive rational squared-norm multiplier, so any finite alphabet of such maps and their inverses can change squared-norm class only by an element of a finite subgroup generated by those classes. The actual boundary reflection has multiplier $[B]$ varying with direction. On rational unit inputs this realizes infinitely many classes even for the two-coordinate blind plane. For any nonzero small rational vector $t\in V$, the unit spinor

$$
q=\frac{1-t\cdot t+2t}{1+t\cdot t}
$$

has positive scalar and imaginary norm-square class $[t\cdot t]$. Rescaling $t$ rationally preserves its class. The classes of $m^2+1$ for positive integers $m$ are infinite: otherwise let $m$ be the product of the finitely many primes in their square-free representatives. Then $m^2+1$ is coprime to them and would be a square, contrary to $m^2<m^2+1<(m+1)^2$. For example $q=(2+i+2j)/3$ is rational unit and has reflected ray $[5+2i+4j]$ of norm-square class five. The native alphabet preserves every class, and the binary-octahedral half-beat extension with multipliers one and two cannot reach this ray from that input. The exact nonlinear rational reflection supplies the full directional rule on the glued boundary. Its compositional kernel identities have integer polynomial formulations suitable for the strict Omega arithmetic ledger.

The homogeneous quadratic degree is minimal for a polynomial ray representative on the ordinary domain when $\dim V\ge2$. The coordinates $(B,ab_1,\ldots,ab_d)$ have no common polynomial factor, since the greatest common divisor of the last entries is $a$ and $B$ is independent of $a$. Any polynomial tuple representing the same ray on the rational open domain has all corresponding two-by-two minors zero identically, by polynomial identity on a Zariski-dense set. It is therefore a polynomial multiple of this relatively prime tuple, which forces its degree to be at least two and forces it to vanish on the scalar tip. This gives an exact arithmetic reason for the separate tip rule.

### Boundary registration and native stationary observations {#ou-boundary-native-observation}

Retain the full 64-address kernel $P$, group $G$, full-support height law $\mu$ and normalization $Z$ from the [full rational unit sphere extension in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection), together with its real Haar preparation. We test the observations of these specified processes through the registration above, keeping their weights and preparations. The coarsest state retaining addresses and raw clocks is projective equality; see [guarded return tomography](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state) for necessity and sufficiency. With addresses erased, the [raw summed-duration proof for the transfer kernel](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening) establishes the joint endpoint/duration obstruction for every coarser state and the stationary past/future clock dependence.

**Boundary transitions after erasing addresses.** `ARGUED` Use the minimal-arc registration $\rho$ above, first on the whole-imaginary-space analogue with the full 64-address kernel. A summed quotient transition requires strong lumpability: for any $x,v$ in one registration fiber and every boundary event $D$, one must have $P^n(x,\rho^{-1}D)=P^n(v,\rho^{-1}D)$. The existing full rational kernel fails this condition for every strictly positive acute weight and every finite $n\ge1$.

Take rational unit spinors of the same squared-norm class one,

$$
x=i,\qquad v=(3i+4j)/5,\qquad
A=(1+i+j+k)/2,\qquad B=(1+i+j-k)/2.
$$

Both inputs register as the future tip $C$. The actual address $g(q)=Aq\bar B$ gives

$$
x\longmapsto y=(1+i+j-k)/2\longmapsto z=(1+i+j+k)/2,
\qquad x\cdot y=y\cdot z=1/2.
$$

Every native word has its left and right factors in $H=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$, so every state reachable from $x$ belongs to $H$. Since $v\notin H$, a word sending $v$ into $H$ would put $v$ in $H$ on applying its inverse, a contradiction. Both $y,z$ are ordinary boundary rays, with unit fibers $\{\pm y\}$ and $\{\pm z\}$. The inverse letter $g^{-1}$ is in the actual alphabet, and the return edge $y\to x$ also has overlap $1/2$. For odd $n$, prepend $(n-1)/2$ copies of $x\to y\to x$ and finish at $y$; for even $n\ge2$, prepend $(n-2)/2$ copies and finish with $x\to y\to z$. Every edge probability is strictly positive. Taking $D_n$ to be $\{\rho(y)\}$ or $\{\rho(z)\}$, respectively, gives

$$
P^n(x,\rho^{-1}D_n)>0,\qquad P^n(v,\rho^{-1}D_n)=0.
$$

This is a complete support obstruction at every finite block length, independent of the weight values or missing square classes. The original selected spindle with $V=\operatorname{span}(i,j)$ has an earlier domain failure: $y$ already has a nonzero $k$ coordinate.

The obstruction also applies to the specified stationary initial law. Put $T=P^n$, and let $Q$ be conditional expectation onto the $\rho$-measurable functions in $L^2(\mu)$. Reversibility gives the exact operator identity

$$
QT^2Q-(QTQ)^2=QT(I-Q)TQ=((I-Q)TQ)^*((I-Q)TQ).
$$

For $f=1_{\rho^{-1}D_n}=Qf$, its quadratic form is $\|(I-Q)Tf\|^2>0$: the values of $Tf$ differ at $x,v$ in the same fiber, and both points have positive mass. Equivalently, for the two-sided stationary hidden chain $X$, put $Y_j=\rho(X_{jn})$ and $r(q)=Tf(q)$. Conditional on $X_0$, the hidden past and future are independent; reversibility makes both conditional event probabilities equal to $r(X_0)$. Hence

$$
\begin{aligned}
&\mathbb E[1_{D_n}(Y_{-1})1_{D_n}(Y_1)\mid Y_0=C]
-\mathbb E[1_{D_n}(Y_1)\mid Y_0=C]^2\\
&\hspace{2em}=\operatorname{Var}_\mu(r(X_0)\mid Y_0=C)>0.
\end{aligned}
$$

A Markov observation would make past and future conditionally independent given the current observation, forcing this difference to vanish; in operator form its two-step transition would be the square of its one-step transition. The existing full-support stationary rational boundary observation is therefore non-Markov at every finite sampling block. This conclusion concerns the specified preparation and does not exclude every other initial law.

**Necessary finite-orbit and Haar exceptions.** On the existing twelve rays $H/\{\pm1\}$, only $[i],[j],[k]$ are merged. From each imaginary axial unit, the acute outputs are the eight half-units with that axis coordinate $+1/2$, all of overlap $1/2$. Each output has three addresses: in $A=yB\bar i$, the condition $\operatorname{Re}A=1/2$ reduces to three independent signs summing to one, with exactly three solutions; cyclic permutation gives $j,k$. Thus the three merged inputs all have the uniform projective output law on the eight ordinary octant rays, each of probability $1/8$, independently of the positive weight. Every other fiber is a singleton, so the summed kernel on this finite carrier is strongly lumpable, as are all its finite powers. This applies both to the [existing uniform twelve-reference preparation](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography) and to the distinct preparation induced by uniformly choosing 64 addresses. The former gives each ray mass $1/12$; the latter gives each of the four axial rays mass $1/8$ and each of the eight octant rays mass $1/16$, by the existing Hamming multiplicities. Both preparations are retained. This does not make every individual address descend, and $F([(1+i+j+k)/2])=[3+i+j+k]$ lies outside the twelve rays, so lumpability supplies no $F$-closure.

Every legal edge on this finite $H$ orbit has duration $\log2$, so its address-erased joint endpoint/duration law also descends, with deterministic total $n\log2$ at $n$ steps. The [full rational clock obstruction](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening) needs $v$ from another orbit; the coarsest refinement with addresses retained still applies on the finite carrier.

The real Haar boundary has a different exception. First pass to antipodal rays: the kernel descends because $g(-q)=-g(q)$ and the overlap weights agree. Now take

$$
\mathcal D=\{[q]:\operatorname{Re}(gq)\ne0\text{ for every }g\in G\}.
$$

Since $G$ is finite, its complement is a finite union of projective hyperplanes and is Haar null. The domain $\mathcal D$ is $G$-invariant and $\rho$ is injective there, so transporting the native chain by this bijection gives an almost-everywhere Markov factor on $\rho(\mathcal D)$; the same map retains each legal edge's raw duration and every finite sum. Global tip failure is not an almost-everywhere Haar no-go; the full-support rational law cannot discard these positive-mass fibers. This construction also does not supply closure of the original selected two-dimensional blind plane.

### Geometric reflection and native path pairings {#ou-boundary-native-geometric-reflection}

**Does geometric $F$ lift to the required projective state?** `ARGUED` On the full projective carrier there is no involution $J$ satisfying $\rho J=F\rho$. Since $F$ sends the future tip to the past tip and the latter has only the scalar ray $[1]$ as its inverse image, $J$ would send every pure-imaginary ray to $[1]$. The distinct inputs $[i],[j]$ already contradict injectivity of an involution. This proof applies to the original rational unit rays, all rational rays and real projective space. It is a set-theoretic obstruction for the stipulated global registration and tip swap.

On the ordinary domain $a>0,B>0$, the existing formula $F(a+b)=B+ab$ remains an involution of all rational ordinary rays; it cannot extend to that tip swap on the uncollapsed full projective space. On rational unit rays it also requires the reflected ray to remain in square class one: $N(Fq)=BN(q)$ makes this equivalent to $B$ being a rational square. The example $(2+i+2j)/3$ above violates that requirement. The global result leaves intact ordinary subdomains actually closed under $F$, the preceding Haar almost-everywhere factor, and the exact clock-equality conditions on common-acute edges.

`ARGUED` Keeping the actual preparations above gives an exact one-time test of geometric $F$. Define the bounded reading on the entire real boundary by

$$
k(\rho([a+b]))=\frac{a^2}{a^2+b\cdot b},\qquad h=k-1/2.
$$

The reading $k$ is one at the past tip and zero at the future tip, so it respects the collapsed fiber. The existing norm identity for $F$, together with its separate tip swap, gives $k\circ F=1-k$ and $h\circ F=-h$ globally. Left multiplication by $1,i,j,k$ belongs to $G$ and permutes the four squared coordinates. Both the existing rational height law and real Haar law are $G$-invariant, so the four squared-coordinate means agree and sum to one. Consequently

$$
\mathbb E_\mu k=1/4,\qquad \mathbb E_\mu(k\circ F)=3/4.
$$

This follows from $G$-invariance, not from native stationarity alone. Thus $\rho_*\mu$ is not $F$-invariant; no alternative $F$-symmetric measure has been substituted. The rational law gives a direct tip check as well: $\{\pm1\}$ has mass $2/Z$, whereas the future tip contains the six imaginary axial units of total mass $6/Z$ and further positive-mass points such as $(3i+4j)/5$. Its mass is therefore strictly greater than $6/Z$. Both tips are null for real Haar measure.

In transfer-operator expressions, $h$ denotes its pullback $h\circ\rho$ to unit quaternions.

**Inserting geometric $F$ into the existing link reflection.** For the two-instruction path $Y_j=\rho(X_{2j})$, define the candidate transformation $(\Theta_FY)_j=F(Y_{1-j})$ on the ambient real boundary path space, and take the single future observable $\mathcal O(Y)=h(Y_1)$. This requires $h$ on the whole boundary, including points to which $F$ may send the rational-unit support. The definition does not assert that $\Theta_F$ preserves the native path law. Using $h\circ F=-h$ and the existing stationary self-adjoint $P$ gives

$$
\mathbb E[\overline{\mathcal O(\Theta_FY)}\mathcal O(Y)]
=-\langle h,P^2h\rangle_\mu=-\|Ph\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

The strict bound comes from the actual scalar orbit. At $1$, addresses of Hamming distance zero, two and three have overlaps $1,0,-1/2$, respectively, and are excluded by the acute rule. Exactly 24 distance-one addresses are admitted, all of overlap $1/2$ and with output scalar square $1/4$. Hence $Ph(1)=-1/4$ for every positive $w$, and the existing full-support rational law has $\mu(\{1\})=1/Z>0$. The reading $h$ vanishes on the waist, but this preparation is not confined to it. Ordinary time-index reflection gives the opposite sign, $+\|Ph\|^2$, and the existing two-instruction link reflection positivity remains valid.

The same strict negative bound extends to the [persistent RH-mark coupling specified in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection) under its full hypotheses: fixed $\kappa>0$, finite absolute ordinates, the original probabilities $p_\lambda$, the same rational orbit measure, strictly positive reweighting, and the conditional instruction-by-instruction path composition by $P_\lambda$. The scalar outputs are unchanged, so $P_\lambda h(1)=-1/4$, and hiding the mark gives geometric pairing

$$
-\sum_\lambda p_\lambda\|P_\lambda h\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

Since $|h|\le1/2$ and each $P_\lambda$ is a contraction, the sum is dominated by $\sum p_\lambda/4$. When the mark is visible, the same mark-independent observable is already negative. This geometric candidate therefore differs from the existing positive OS reflection. It neither invalidates ordinary time reflection nor adds a geometric boundary clock or physical-time law to the model.

For continuous physical-time position paths, the [full position-algebra criterion](appendix-a-transfer-spectrum.md#ou-actual-position-os-obstruction) gives a separate result under local absolute continuity and its other stated hypotheses. This exact fixed two-instruction pairing uses no continuity or velocity hypothesis.

## The actual boundary transport of a short orthogonal pair {#ou-actual-body-holonomy}

See the corresponding appendix section on [The actual boundary transport of a short orthogonal pair](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport).

## Bilateral rational rotors for the actual normal connection {#ou-body-normal-bilateral-rotor}

See the corresponding appendix section on [Bilateral rational rotors for the actual normal connection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport).

## Exact right-join normal clocks on actual arc paths {#ou-body-normal-right-join}

See the corresponding appendix section on [Exact right-join normal clocks on actual arc paths](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport).

## The Gram determinant measures direct and folded tangent transport {#ou-s3-transport-gram-deficit}

See the corresponding appendix section on [The Gram determinant measures direct and folded tangent transport](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport).
