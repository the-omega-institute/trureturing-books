# Phase Tails and Bilateral Replay for Equal-Time Turns

Combining two turns of equal angle and speed into a single turn about the same axis, or retaining the two turns with perpendicular axes, gives the same total duration. Selecting momenta for two Clairaut probes from the quaternion scalar magnitudes of the first turn and of the complete path distinguishes these paths. For a fixed positive margin smaller than one third of the logarithmic band width, the simultaneous threshold-exceedance event for the coaxial path is empty above a finite threshold, whereas the orthogonal path still has an inverse-linear tail. For two distinct prime phases, the leading term factors, giving an inverse-square joint tail. The frozen classical RH input and the Landau estimate transfer these three readout laws to zero counts at finite height.

[Prime phases for equal-time loops](appendix-g-matched-clock-prime-readouts.md) gives the readout for oriented loops. Here the rotation scalar and Clairaut inversion are separated into two precisely defined measurement steps. In three dimensions, the probe readouts for forward and reverse full slots can also be approximated by decoding a fixed set of bilateral integer rules. The final section gives exact examples with six firings each.

## Scalar preparation and inversion probes

Let $x\in\mathbb R/\mathbb Z$, $z=|\cos(\pi x)|$, and $y=-\log z$, with $y=+\infty$ when $z=0$. Set $\alpha=\arccos z\in[0,\pi/2]$, and take perpendicular unit imaginary axes $i,j$. Two possible lifts of a turn are $q_i=\cos\alpha+i\sin\alpha$ and $q_j=\cos\alpha+j\sin\alpha$. At the same fixed angular speed, two turns through $2\alpha$ each take the same time as one coaxial turn through $4\alpha$. The scalar magnitude of the first turn is $z$, and the two scalar magnitudes after composition are

$$
 |\operatorname{Re}(q_i^2)|=|2z^2-1|=|\cos(2\pi x)|,
 \qquad |\operatorname{Re}(q_jq_i)|=z^2 . \tag{1}
$$

Taking absolute values removes the central sign. The second coaxial readout uses the doubled phase $2x$, while the second orthogonal readout uses the logarithmic magnitude $2y$. Equation (1) is the quaternion multiplication in [fixed-axis calibration](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock). Below, the same Clairaut selector and probe are applied separately to each scalar, so that the inversion condition number can be measured at each of the two endpoints.

Take $r>0$, $\lambda=\sqrt2$, $b=\log\lambda$, and $f_j=r\lambda^{-j}$, and write $y=(j-1)b+s$, $0<s<b$, in band $j\ge1$. In the strict interior of a band, the inversion norm from [the condition number of a meridional probe](https://github.com/the-omega-institute/trureturing-books/blob/655218b082a692f65fec91cbd0229a21aa040e2a/books/omega-unification/en/appendix-g-clairaut-observed-cost.md#thm-ou-clairaut-phase-conditioning) and the density induced by a uniform phase on the circle are

$$
 a_j=1+\frac1{2f_j},\qquad A_j(s)=\sqrt{1+\frac{a_j^2}{e^{2s}-1}},\qquad
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\frac2\pi\arccos(e^{-s}). \tag{2}
$$

For $0\le\sigma\le b/2$, retain $\sigma<s<b-\sigma$ in each band. Let $S_\sigma(t)$ be the set of phases on the circle that satisfy this retention condition and $A_j(s)>t$, and let $P_\sigma(t)$ be its probability under the uniform distribution on the circle. Band endpoints and $y=+\infty$ are excluded. For a set $I$ within a band, write

$$
 q(s)=\frac1{2r\sqrt{e^{2s}-1}},\qquad d(s)=\frac{2\lambda}{\pi}e^{-s},\qquad
 F_I(v)=\int_I d(s)q(s)\frac{\exp(b\{(v-\log q(s))/b\})}{\lambda-1}\,ds. \tag{3}
$$

The braces denote the fractional part. The function $F_I$ is periodic in $v$ with period $b$. Abbreviate $F_{(\sigma,b-\sigma)}$ as $F_\sigma$, and write $w_+=\max(w,0)$ for the positive part. Also define

$$
 \begin{aligned}
 I_\sigma&=\left(\sigma,\frac{b-\sigma}{2}\right)\cup\left(\frac{b+\sigma}{2},b-\sigma\right),\qquad
 C_\sigma(v,a)=F_\sigma(v)+\frac2\pi(a_1-\sqrt{2a})_+,\\
 D_\sigma(v,a)&=F_{I_\sigma}(v)+\frac2\pi(a_1/\sqrt2-\sqrt{2a})_+.
 \end{aligned} \tag{4}
$$

An interval is taken to be empty when its right endpoint is no greater than its left endpoint. For a fixed even integer $m\ge2$, let $H_m=a_1/m$, $g(s)=\lambda e^{-s}q(s)$, and $s_v(u)=b\{(v-\log u)/b\}$, and set $g(0)=+\infty$. The frequency-multiplication coefficient is

$$
 B_m(v,a)=\frac2\pi\left[(H_m-\sqrt{2a})_+
  +\int_{\sqrt{2a}/m}^{H_m}\!\mathbf1_{\{u<g(s_v(u))\}}\,du\right]. \tag{5}
$$

Here the integral is zero when its lower limit reaches or exceeds its upper limit.

::: {.theorem #thm-ou-clairaut-joint-phase-tails title="Joint Clairaut phase tails for two primes and calibrated turns" status="written-proof" proof="pf-ou-clairaut-joint-phase-tails" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4758"}
Use the [frozen classical RH input](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18), count zeros with $0<\gamma\le T$ according to analytic multiplicity, and normalize by the total multiplicity $N(T)$. Let $x_p=\{\gamma\log p/(2\pi)\}$, and denote empirical probability by $\mathbb P_T$. Let $J_{\perp,T,\sigma}(t)$ be the empirical probability that $y,2y$ obtained from $x_2$ both lie in retained bands and both probes exceed the threshold. If $t\to\infty$ and $t(1+\log t)=o(\log T)$, then, uniformly for $0\le\sigma\le b/2$,

$$
 \begin{aligned}
 t^2\mathbb P_T(x_2,x_3\in S_\sigma(t))&=C_\sigma(\log t,t^2\sigma)^2+o(1),\\
 t\mathbb P_T(x_2,x_{2^m}\in S_\sigma(t))&=B_m(\log t,t^2\sigma)+o(1),\\
 tJ_{\perp,T,\sigma}(t)&=D_\sigma(\log t,t^2\sigma)+o(1).
 \end{aligned} \tag{6}
$$

When the margin has a fixed positive lower bound, all three formulas require only $t=o(\log T)$. For fixed $0<\sigma<b/3$, the joint tail for two primes is $\Theta(t^{-2})$, and the joint tail for two perpendicular axes is $\Theta(t^{-1})$. Two coaxial turns correspond to $m=2$, and their simultaneous threshold-exceedance event is empty above a finite threshold. For two perpendicular axes, there are no simultaneously retained phases when $\sigma\ge b/3$.

In defining these probabilities, one first takes the pointwise geometric limit of the probes in the strict interiors of the bands. Give the actual minimal arc body waist radius $r$. Choosing finite families of strict bands, geometric scales, and accuracies that vary with height then realizes the $m=2$ coaxial and orthogonal results in the last two formulas through forward and reverse full-slot readouts. In three-dimensional registration, these two full-slot readouts can also be approximated by decoding a fixed set of 66 bilateral $\Omega$-FRACTRAN rules.
:::

::: {.proof #pf-ou-clairaut-joint-phase-tails}
### Band sums for a single probe and the first-band boundary

For $j\ge2$, equation (2) gives the uniform approximations

$$
 \lambda^j q(s)\le A_j(s)\le\lambda^j q(s)(1+C_r\lambda^{-j}),\qquad
 d\mu((j-1)b+s)=\lambda^{-j}d(s)(1+O(\lambda^{-2j}))\,ds. \tag{7}
$$

Set $X=t\lambda^{-j}$. The model threshold corresponds to $q(s)>X$, and the $d(s)\,ds$ mass within the band that can be selected is $O_r(\min(1,X^{-2}))$. The exact inverse is $s(X)=\tfrac12\log(1+(2rX)^{-2})$, whose derivative with respect to $\log X$ has absolute value $(1+4r^2X^2)^{-1}$. Dividing $X$ by $1+C_r\lambda^{-j}$ changes the interval mass by $O_r(\lambda^{-j}\min(1,X^{-2}))$. Intersecting with any set within the band can only reduce this error. Thus the normalized error in each band is bounded by $C_rt\lambda^{-2j}\min(1,X^{-2})$. Let $n=\lfloor\log_\lambda t\rfloor$. The sum of the errors in the first $n$ bands is $O_r((1+n)/t)$, and the subsequent geometric series gives $O_r(t^{-1})$. Adding the fictitious model bands $j\le1$ likewise contributes normalized mass $O_r(t^{-1})$, since each band contributes at most $C_r\lambda^j/t$. For fixed $s$, summing the model coefficients over all $j>\log_\lambda(t/q(s))$ gives exactly equation (3). This provides a uniform estimate for the higher bands for any $I$.

The exact upper bound in the first band is $s_t=\tfrac12\log(1+a_1^2/(t^2-1))=a_1^2/(2t^2)+O_r(t^{-4})$. For a large threshold, $s_t<b/2$, and the retained mass is $(M(s_t)-M(\sigma))_+$. Since $M(s)=(2/\pi)\sqrt{2s}+O(s^{3/2})$, multiplication by $t$ gives the uniform leading term $(2/\pi)(a_1-t\sqrt{2\sigma})_+$, with error $O_r(t^{-2})$. If $\sigma$ exceeds both the exact upper bound and its quadratic approximation, both positive parts vanish. Combining the two contributions gives

$$
 tP_\sigma(t)=C_\sigma(\log t,t^2\sigma)+O_r((1+\log t)/t). \tag{8}
$$

### Coefficients for frequency multiplication and orthogonal selectors

Write $J_{m,\sigma}$ for the joint tail of $x,mx$ on the circle. In small neighborhoods of $x=0$ and $x=1/2$, respectively, take $z_0=|\sin(\pi(x-x_0))|$. For fixed even $m$, we have $y(mx)=m^2z_0^2/2+O_m(z_0^4)$. The two-sided density is $2\,dz_0/(\pi\sqrt{1-z_0^2})$. Away from these two neighborhoods, $y$ for the first readout ranges over only finitely many bands and stays away from zero. Threshold exceedance in each band retains only $s=O_{r,m}(t^{-2})$, so the total mass is $O_{r,m}(t^{-2})$.

Set $u=tz_0$. Near zero, $y(x)=z_0^2/2+O(z_0^4)<y(mx)$, so the two first-band conditions combine to give $\sqrt{2t^2\sigma}<u<H_m$, with error $O_{r,m}(t^{-2})$ at each endpoint. Near the half-turn point, the two endpoints for the second readout are $\sqrt{2t^2\sigma}/m$ and $H_m$, with the same accuracy, while the first readout satisfies $z_0=e^{-y(x)}$. Thus $s=s_{\log t}(u)$ and $\lambda^j q(s)/t=g(s)/u$. In this bounded range of $u$, the relative error in equation (7) is $O_r(t^{-1})$, since $\lambda^{-j}=ue^s/(\lambda t)$. When $u<g(b)$, both threshold criteria hold. In the bounded interval where $u\ge g(b)$, there are only finitely many bands, and $|d\log q/ds|\ge1$ in each band. Changing the relative threshold by $O_r(t^{-1})$ therefore changes the total length by only $O_{r,m}(t^{-1})$. The narrow strips removed from the two sides of each band for the first readout have total length $O_{r,m}(\sigma)$ in the $u$ coordinate, because the upper endpoints of the full bands they meet form a geometric series. This gives equation (5) and

$$
 tJ_{m,\sigma}(t)=B_m(\log t,t^2\sigma)+O_{r,m}(t^{-1}). \tag{9}
$$

The endpoint expansions above need only be considered for bounded $t^2\sigma$. Once it exceeds a sufficiently large fixed constant, the second readout cannot satisfy $\sigma<s_t$ in either neighborhood, and equation (5) also vanishes. The function $B_m$ is continuous and periodic in its first argument with period $b$. For fixed $v$, the band discontinuities and equality points in the integral are at most countable, so dominated convergence applies. Uniform continuity with respect to $\sqrt a$ follows from the lower integration limit and the positive part, and the entire coefficient vanishes for $a\ge a_1^2/2$. If $2r+\lambda\le m$, then $g(b)\ge H_m$, and the integral in equation (5) simplifies to $(H_m-\sqrt{2a}/m)_+$.

When $m=2$ and $\sigma>0$, retention of the second readout in a band implies $|1-2e^{-2y}|<e^{-\sigma}$, hence $y<Y_\sigma=-\tfrac12\log((1-e^{-\sigma})/2)$. The first readout can lie only in the finitely many bands $j\le1+\lfloor Y_\sigma/b\rfloor$, and $s>\sigma$. Denote this maximum band index by $j_\sigma$. The coaxial event is empty when $t\ge\sqrt{1+a_{j_\sigma}^2/(e^{2\sigma}-1)}$.

For orthogonal axes, write $2y=(2j-2+d)b+(2s-db)$, where $d=0$ or 1; the equality case $s=b/2$ is excluded as an endpoint of the second band. The intersection of the two margin conditions is exactly $I_\sigma$ in equation (4). The second band index is $2j-1+d$, and its probe is at least $c_r\lambda^{2j-1+d}$, so the second threshold is automatically exceeded when $j\ge\frac12\log_\lambda t+C_r$. For the remaining $j\ge2$, the first threshold requires $s\le C_r\lambda^{2j}/t^2$, and the total lost mass is bounded by

$$
 C_rt^{-2}\sum_{2\le j\le\frac12\log_\lambda t+C_r}\lambda^j=O_r(t^{-3/2}) \tag{10}
$$

The band sum in equation (7) therefore applies to $I_\sigma$. For large $t$, the first band requires $\sigma<s<s_t/2$; after normalization, its contribution is $(2/\pi)(a_1/\sqrt2-t\sqrt{2\sigma})_+$, with error $O_r(t^{-2})$. This gives the following estimate for the orthogonal probability $J_{\perp,\sigma}$ under the uniform distribution on the circle:

$$
 tJ_{\perp,\sigma}(t)=D_\sigma(\log t,t^2\sigma)+O_r(t^{-1/2}). \tag{11}
$$

Both intervals of $I_\sigma$ have positive length when $\sigma<b/3$ and are empty otherwise. The periodic integral is bounded below by $(\lambda-1)^{-1}\int_{I_\sigma}d(s)q(s)\,ds$, where $d(s)q(s)$ is $\lambda/(\pi r)$ times the derivative of $\sqrt{1-e^{-2s}}$. This gives the lower bound for a fixed positive margin and exact emptiness at the critical margin.

### Controlling joint probabilities with finite-height zeros

Let $K=\lfloor\log T/(4\log6)\rfloor$. For a nonzero mode with $|j|,|k|\le K$, conjugation allows us to take the rational base $Z=2^j3^k=A/B>1$, where $A,B\le6^K$. We have $\log Z\ge1/A$. The nearest prime power $Q$ is at most $2Z$; if they differ, then $|Z-Q|\ge1/B$, hence $|\log(Z/Q)|\ge1/(2A)$. Substitute these bounds into [the Landau estimate with a sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). When $Z\ne Q$, the oscillatory integral satisfies $|\int_0^T e^{iu\log(Z/Q)}du|\le2/|\log(Z/Q)|$. The frozen classical RH input gives $Z^\rho=\sqrt Z\exp(i\gamma\log Z)$. After division by $\sqrt ZN(T)$, the uniform remainder is $E_T=O(T^{-3/4}\log T)$. Modes whose bases are exactly prime powers can occur only on the coordinate axes. Mode $l\ne0$ on the prime $p$ axis has main term

$$
 -\frac{T\log p}{2\pi N(T)}p^{-|l|/2},\qquad p\in\{2,3\}, \tag{12}
$$

and the remainder is still $E_T$. Since $N(T)\asymp T\log T$, the sum of the absolute values of the axial main terms is $O(1/\log T)$.

Truncate at $J=\lceil2\log_\lambda t\rceil$. The retained event for a single readout consists of at most $O(1+J)$ intervals on the circle, and the omitted part lies in an arc of length $O(\lambda^{-J})$ near the half-turn point. Apply [Vaaler's one-sided trigonometric bounds](https://doi.org/10.1090/S0273-0979-1985-15349-2) to the inner truncated union and the outer covering union separately. The integral error for each interval is at most $1/(K+1)$. Since the bounding polynomials are continuous, the upper bound can include the required endpoints and the lower bound can exclude them; no assumption that the zero phases have no atoms at endpoints is needed. Denote the resulting polynomials by $L\le\mathbf1_{S_\sigma}\le U$. Their integral error is $e=O_r((1+\log t)/K+t^{-2})$, and $U\ge0$ and $\|L\|_1,\|U\|_1=O_r(t^{-1}+e)$, since $U-L\ge0$ and $P_\sigma(t)=O_r(1/t)$.

For the joint event, take $U_1U_2$ as the upper bound and $L_1U_2+U_1L_2-U_1U_2$ as the lower bound. If $Z_i$ are the two indicator functions, then $U_1U_2-Z_1Z_2\le(U_1-L_1)U_2+U_1(U_2-L_2)$, so this lower bound remains a pointwise bound even where it is negative. The two integrals differ from $P_\sigma(t)^2$ by $O_r(e/t+e^2)$. Each tensor Fourier coefficient is bounded by $O_r((t^{-1}+e)^2)$. Together with equation (12), this bounds the joint empirical error by

$$
 O_r\left(e/t+e^2+(t^{-1}+e)^2\bigl((\log T)^{-1}+K^2E_T\bigr)\right)=o(t^{-2}). \tag{13}
$$

For even frequency multiplication, the intersection in the first coordinate involves only the original intervals and their inverse images under multiplication by a fixed integer. In the orthogonal case, $I_\sigma$ and the two monotone thresholds leave at most two subintervals in each band. After truncation, both events have $O_m(1+J)$ intervals, and their omitted phases can be covered by finitely many arcs of total length $O_m(\lambda^{-J})$. Applying the same bounds to these one-dimensional joint events, the single-axis estimate in equation (12) contributes an additional empirical error $O_{r,m}((t^{-1}+e)((\log T)^{-1}+KE_T))$, which, together with $e$, is $o(t^{-1})$. If $\sigma$ has a fixed positive lower bound, the threshold for a single readout excludes $j<\lfloor\log_\lambda t\rfloor-C$. For each readout in the two-prime and frequency-multiplication cases, truncate instead at $\lfloor\log_\lambda t\rfloor+\ell$; for the orthogonal pair, only the first readout needs to be truncated. Take $\ell\to\infty$ with $t(1+\ell)/K\to0$. Then $e=O((1+\ell)/K+\lambda^{-\ell}/t)=o(t^{-1})$. This choice is possible when $t=o(\log T)$. Equations (8), (9), and (11), together with these empirical errors, prove equation (6).

### Full-slot realization and fixed integer readouts

Let $\sigma'=\max(\sigma,t^{-4})$, and use only the first $J$ bands for the first readout. Use the first $J$ bands for the second coaxial readout and the first $2J$ bands for the second orthogonal readout. Since $y\le Jb$ implies $2y\le2Jb$, the orthogonal case requires removing only one arc about the half-turn point; the coaxial case also requires removing its inverse image under phase doubling. The empirical mass omitted is $O(t^{-2}+1/K)=o(t^{-1})$. The family of bands at each height is finite and strict, so [equations (14)–(16) and (55)–(56) for full-slot control distance](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md) allow a common positive prefix, a common spanning menu, and a sufficiently small geometric scale $D_T$ to be chosen. Let $g_i$ be the lift of the $i$th full slot, $h$ its rotation angle, $K_i$ the generator of the orthogonal action, and $\xi$ a meridional unit probe. By Rodrigues' formula, the forward and reverse experiments start from the same $\xi$ and satisfy

$$
 \frac{\pi(g_i)\xi-\pi(g_i^{-1})\xi}{2\sin h}=K_i\xi . \tag{14}
$$

If $w$ is the unit axis common to the planes, then the singular values of the map $v\mapsto(w\wedge v)\xi$ on $v\perp w$ are $1$ and $|\langle w,\xi\rangle|$, the latter with multiplicity $\dim(w^\perp)-1$. Indeed, the inner product of two images equals $\langle w,\xi\rangle^2$ times the original inner product, plus a rank-one term along the projection of $\xi$ onto $w^\perp$. The orthogonal transformation given by the common prefix preserves this inner product. Multiplying the column matrix in equation (14) by the inverse square root of the menu Gram matrix $G_D$, the reciprocal $A_D$ of the resulting smallest singular value therefore satisfies $A_D/A\to1$ on every fixed family of strict bands. At each height, choose $D_T$ so that the relative error is at most $\eta_T\downarrow0$. The measured simultaneous threshold-exceedance event is then bounded between the events at thresholds $t/(1-\eta_T)$ and $t/(1+\eta_T)$. In (3), $q(s)$ is strictly monotone, so for each fixed $v$ the kernel jumps on a set of $s$ of measure zero. Dominated convergence gives continuity of the coefficients in $\log t$ modulo $b$. Increasing the margin to $\sigma'$ changes the periodic integrals by at most $O_r(\sqrt{\sigma'-\sigma})$ and gives a normalized change from the positive parts and integration limits of at most $O_{r,m}(t\sqrt{\sigma'-\sigma})$. On the compact period, these estimates give uniform continuity for the varying margin. Both changes tend to zero. Thus the coaxial and orthogonal conclusions of equation (6) hold for the actual slot readouts along this diagonal choice. The common prefix, the scale, and the compact family on which the menu applies may all be chosen as functions of height.

In three-dimensional registration, $\operatorname{Spin}(4)$ acts bilaterally on unit quaternions. Let $q_*=(10+4i+2j+k)/11$. We first explain why any specified lift can be approximated at this starting point to error $\delta$ using $O(1+\log(1/\delta))$ legal addresses. Let $H$ be the set of 24 Hurwitz units. The two factors of each native address are half-units with real part $1/2$. The two additional addresses are $E^{\pm1}$, where both factors of $E$ are $p=(2+i)/\sqrt5$. On the orbit generated by these factors, the three-dimensional conjugation matrix of any left or right factor has entries in $\mathbb Z[1/2,1/5]$, because the matrices of the half-units and $p$ do, and orthogonal inverses are transposes.

If a native Hurwitz pair fixes a point on this orbit, transporting it back to $q_*$ gives two factors with the same scalar part. The nonscalar case gives $w=q_*z\bar q_*$, where $w,z$ belong to $\mathbb Z[1/2,1/5]^3$ and both have squared norm 1 or 3; the latter value results from clearing the factor 2 in the half-units. The first row of the numerator of imaginary-part conjugation by $Q=11q_*$ is $(111,-4,48)$, so modulo 11 we have $z_1=4z_2+7z_3$, and the squared norm becomes $6(z_2+z_3)^2$. The nonzero squares modulo 11 are $1,3,4,5,9$, so this norm cannot be 1 or 3. Thus the native action is free on this orbit. The fixed circles of the two additional addresses are contained in the fixed-point set of the native $\operatorname{Ad}_i$, and their legal overlaps lie between $3/5$ and 1, with the right endpoint excluded. The replacements of at most eight steps in [strictly acute orbits](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) turn any native action into a legal point path; freeness shows that the replacement preserves the entire orthogonal operator.

The central sign of a lift can be repaired using three identical legal addresses. Fix the sign triple of the left imaginary part, and conjugate it by the current unit state to obtain a vector $v$ of squared norm 3. For the eight choices of the right sign triple $w$, the mean of $(v\cdot w)^2$ is 3, so one can choose $0\le v\cdot w\le\sqrt3$. The overlap $(1+v\cdot w)/4$ lies strictly between 0 and 1, and repeating the same orthogonal operator preserves this overlap. The cubes of both factors are $-1$. Thus legal replacement preserves any specified lift, multiplies the address count by only a fixed constant, and allows the central sign to be corrected at the end of the word.

[Pure-factor generation](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate) gives a finite, algebraic, inverse-closed, dense generating set in each of the two $\operatorname{SU}(2)$ factors. The additional step $E^2$ used there can be split into two $E$ steps. By [the Bourgain–Gamburd spectral-gap theorem](https://arxiv.org/abs/1108.6264v1), the norm of the lazy averaging operator on mean-zero functions is at most $1-\kappa$, where $\kappa>0$. The squared $L^2$ norm of the indicator of a radius-$\delta$ ball, normalized to unit mass, is $O(\delta^{-3})$. Comparing a ball near the identity with a ball near the target, the correlation after $n$ steps is at least $1-C\delta^{-3}(1-\kappa)^n$. For sufficiently large $n=O(1+\log(1/\delta))$, this is positive, giving a word within distance $2\delta$ of the target. Treating the two factors separately and applying the legal replacements above gives the required length. In the existing acute-angle clock, the total duration of each replacement also has a fixed upper bound.

The fixed integer list can be constructed directly from finite-field markers. Enumerate the 66 addresses as $a=0,\ldots,65$. Their normalized actions are $X\mapsto A_aX\bar B_a/d_a$, where $A_a,B_a$ are integer quaternions and $N(A_a)=N(B_a)=d_a\in\{4,5\}$. Modulo 67, map $i,j$ to the matrices $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ and $\begin{pmatrix}1&20\\20&-1\end{pmatrix}$, respectively, and map $k$ to their product. Since $1+20^2\equiv-1$, one can check directly that this is an isomorphism onto the algebra of two-by-two matrices, with conjugation giving the adjugate matrix. Choose integer markers $X_a$ whose images are $\begin{pmatrix}1&a\\0&0\end{pmatrix}$, and set $m_a=N(X_a)$. The real part of each marker is $1/2$ modulo 67. If $67^2$ divides its original norm, adding 67 to its real part changes the norm by a nonzero multiple of 67 modulo $67^2$, so the markers can be chosen with $v_{67}(m_a)=1$.

The rules in the full list are $Q\mapsto A_aQ\bar X_a/m_a$. A rule fires only if its denominator divides all four components. Given a word $a_0,\ldots,a_{n-1}$ in chronological order, take $Y_0=11q_*$ and define

$$
 \begin{aligned}
 Y_{k+1}&=A_{a_k}Y_k\bar B_{a_k},&
 S_n&=1,& S_k&=\bar B_{a_k}S_{k+1}X_{a_k},& Q_k&=Y_kS_k .
 \end{aligned} \tag{15}
$$

Starting from input $Q_0$, the numerator for the prescribed rule is $m_{a_k}Y_{k+1}S_{k+1}$, so it necessarily fires. Modulo 67, each unread suffix has rank one, with kernel equal to that of the next marker. The induction holds because the common image of the markers lies in none of their kernels, and $\bar B_a$ is invertible. The factor $Y_k$ is also invertible, since $N(Y_0)=121$ is coprime to 67. The image of the adjugate of any other rule's marker equals that marker's own kernel and cannot be annihilated by the current suffix, so that rule fails the guard modulo 67. At $Q_n=Y_n$, no rule passes its guard. Each address in the word produces one firing. The norms of the fixed markers and addresses have a uniform upper bound, and the bit lengths of the input and states in equation (15) are all $O(n+1)$. Removing $S_k$ and then normalizing recovers the original vectors, acute-angle overlaps, and signs recorded by the address lifts.

For equation (14) specifically, choose an orientation-preserving isometry with $R(\xi)=q_*$, for example left multiplication by $q_*\bar\xi$. Conjugate each forward or reverse full-slot target by a lift of $R$, synthesize it from $q_*$ and replay it in integers, and then apply $R^{-1}$ to the decoded vector. The error can be kept within $\delta$. The experiments for the two signs start from the same calibrated initial point. For a menu matrix with three columns, the perturbation of its smallest singular value is at most $\sqrt3\,\delta\|G_D^{-1/2}\|/|\sin h|$. On the finite family of strict bands, choose $\delta=\delta_T$ so that this bound multiplied by $A_{D_T}$ tends uniformly to zero. The reciprocal singular values recovered in this way retain the same relative accuracy, so the threshold bounds above also apply to the decoded readouts. The acute-angle duration of an address is given by the replay overlap, whereas $h$ and $G_D$ in equation (14) come from physical calibration.
:::

## Two examples with six firings each

Let both factors of $U$ be $u=(1+i+j+k)/2$. Since $ui\bar u=j$, conjugation by $u$ takes the single factor $q_i=(3+4i)/5$ of $E^2$ to $q_j=(3+4j)/5$. Compare, in chronological order,

$$
 (E,E,U^{-1},U,E,E),\qquad (E,E,U^{-1},E,E,U). \tag{16}
$$

After the first two firings, both paths have scalar $3/5$. The integer examples from equation (15) check all 66 divisibility guards on each input; each path fires six times in the prescribed order and halts. The terminal single factors are $(-7+24i)/25$ and $(9+12i+12j-16k)/25$, respectively. The recorded lift products give scalar magnitudes $7/25$ and $9/25$. Both paths act on the probe by conjugation, so the real coordinate of either decoded endpoint quaternion is $10/11$. The acute-angle overlaps on the first path are four copies of $119/121$ and two of $61242/75625$. On the second path they are two copies of $119/121$, one of $61242/75625$, two of $354763/378125$, and one of $40582242/47265625$. All these overlaps lie strictly between 0 and 1. With a fixed duration per address, each path uses six time slots. The products of the overlaps of the two paths differ, so their negative-logarithmic acute-angle durations differ. This rational example checks the scalar readout, while equation (6) counts the selected zero phases under the frozen RH input.
