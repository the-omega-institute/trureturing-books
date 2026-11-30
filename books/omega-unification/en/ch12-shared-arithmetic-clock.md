# Chapter 12 The Shared Arithmetic Clock, Three-Band Concentration, and the Seventh-Time Prediction {#sec-ch12}

Across the preceding three volumes, the 19-point Behrend shell driven by the positive Riemann zeta zeros reached the threshold of all four grand-unification questions one sector at a time. In [Volume II](ch04-gauge-crossings-and-monotone-barriers.md), a chosen heavy-threshold prescription and field table allow the charged shell mass operator to invert two-loop gauge running to $\alpha_s(M_Z) \approx 0.1184$; in [Volume III](ch07-chiral-three-generations.md), all five Standard Model hypercharges isolate three light modes inside a shared spectral gap while local flavor parameters and baryon triality reconstruct quark mixing and suppress $\Delta B = 1$ proton decay; in [Volume IV](ch10-regge-gravity-and-spin2.md), a four-layer heat-kernel balance hits the target vacuum curvature within $0.2\%$ once the Newton term is calibrated. As long as each sector sets its own watch, every sector delivers a reproducible model-internal witness.

Now comes the true stress test of unification. Nature does not issue one clock for gauge unification and a private backup clock for quark flavor, nor does it swap probability distributions over the Riemann zeros between measurements. The moment we force all four branches to read time from a **single shared arithmetic clock** over a **common set of zero weights**, every gentle local compromise slams into a hard arithmetic wall. Four arithmetic times close cleanly; the fifth fractures globally across every scale. Rescuing the fifth time with one pass of the neutral-shell resolvent trace forces a sharp irreducible shift at the sixth time, locks the held-out 35-bit binary code of the seventh time far off the arithmetic reference, crushes more than $99.931\%$ of the spectral mass into three narrow height bands, and exposes a stubborn held-out deficit in quark $\mathrm{CP}$ violation $J$. This is not an accidental miss on a single tune; it is the first rigid boundary map of cross-sector coupling.

## 12.1 The Shared Quadratic Resolvent Clock and the Five-Time Rupture

Intuitively, a shared arithmetic clock behaves like a bank of Lorentzian low-pass filters tuned to integer harmonics: inserting one positive semidefinite operator $K$ into $(I + j^2 K)^{-1}$ probes the same unit source $s$ at successive integer indices $j = 1, 2, 3, \dots$, suppressing high-frequency eigenvalues ever more sharply as $j$ grows. When the spectrum of $K$ is driven by positive Riemann zeta ordinates $\gamma > 0$ that must first survive all three physical selection windows—two-loop strong coupling `[1]`, five-charge three-light-mode cut `[2]`, and four-layer curvature `[4]` (scanning sequentially, zero of the first $8{,}192$ zeros pass all three; **`#8359`** is the first simultaneous three-window hit, yet porting the earlier flavor calibration to `#8359` leaves $|V_{ub}| \approx 0.00287268$, a full $23.026\%$ below reference)—the mathematical contract takes the following exact form.

::: {.definition #def-ou-ch12-shared-clock title="Shared Quadratic Resolvent Arithmetic Clock and Neutral-Shell Flavor Reweighting"}
Fix a unit source vector $s$ and a single positive semidefinite operator $K$. The $j$-th arithmetic time reading is defined as the quadratic resolvent expectation

$$
F(j) \;=\; \bigl\langle s,\, (I + j^2 K)^{-1} s \bigr\rangle
\;=\; \int_0^1 \frac{1 - y}{1 + (j^2 - 1) y}\, dp(y),
$$

where the spectral variable at common scale $A > 0$ and candidate zero height $\gamma$ is $x = (A / \gamma)^2$, compactified via $y = x / (1 + x) \in [0, 1]$, the kernel is $k_j(y) = (1 - y) / (1 + (j^2 - 1) y)$, and $p$ is the arithmetic probability measure over candidate zeros. The arithmetic reference time sequence is given by the normalized logarithmic derivative ratio of the completed Riemann $\xi$-function:

$$
T_j \;=\; \frac{\xi'(1/2 + j) / \bigl(2j\,\xi(1/2 + j)\bigr)}{\xi''(1/2) / \bigl(2\,\xi(1/2)\bigr)}
\qquad (j = 1, 2, \dots).
$$

On the flavor side, let $L_\gamma$ denote the Laplacian of the 19-point neutral Behrend shell (carrying one constant zero mode and eighteen positive eigenvalues $\lambda > 8$), with resolvent trace response $\eta_\gamma = x \operatorname{tr}(x I + L_\gamma)^{-1}$. Under one neutral-shell reweighting, the flavor probability measure is

$$
d\nu \;=\; \frac{\eta\, dp}{\mathbb{E}_p[\eta]}, \qquad M \;=\; \mathbb{E}_p[\eta_\gamma].
$$

:::

**Reference readings, reciprocal settings, and two-time overlaps (manual derivation, ARGUED).** Under classical RH, the paired product for $\xi$ gives a zero-spectrum representation of $T_j$. At scale $A=1$, assign weight $\gamma^{-2}/\sum_{\gamma'>0}(\gamma')^{-2}$ to each positive zero ordinate, counted with multiplicity. The resulting readings satisfy $F(j)=T_j$. After applying the three-window filter or neutral-shell weights, compute the readings using the resulting measure. [Hadamard–Stieltjes representation and rigidity](#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening)

The same kernel can test scale calibration. Take the synthetic spectrum $R=1/2,2,3,4,\ldots$ and set $r=RA_0/A$ at scale $A$, with reference scale $A_0$. Use one probability law $q$ for every setting, with reading $F_q(t)=\mathbb E_q[r^2/(r^2+t^2)]$. Put $D_\ell=F_q(t)+F_q(1/t)-1$, where $\ell=t^2+t^{-2}$. Require $|D_\ell|\le\varepsilon$ at $\ell=2,6,2/\sqrt{\varepsilon}+\sqrt{\varepsilon}/2$, together with $\mathbb E_q[\max(r,r^{-1})^2]\le5$ and $|\log(A/A_0)|\le\lambda\varepsilon$ for fixed $\lambda\ge0$.

In this example, the worst absolute odd Mellin moment $S=\mathbb E_q(r-r^{-1})$ satisfies, as $\varepsilon\to0$,

$$
\sup |S|=\sqrt{\varepsilon}+\varepsilon\left[1+\frac{9}{40}\min\left(\lambda,\frac{1681}{144}\right)\right]+o(\varepsilon).
$$

A probability mass of about $\varepsilon$ at radii near $\varepsilon^{-1/2}$ produces the leading term. Along the branch that maximizes the correction, set $u=\log(A/A_0)/\varepsilon$. Then $D_6/\varepsilon=1-288u/1681+o(1)$. At $u=1681/144$, $D_6$ reaches its lower bound $-\varepsilon$ to first order and the correction coefficient levels off at $2321/640$. With only $D_6\le\varepsilon$, the coefficient at $\lambda=20$ would rise to $11/2$. [Derivation and exact rational witnesses](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264544708)

The same resolvent kernel also gives the average part of a two-time overlap discarded by projection.

Take synthetic heights $1,2,3$ at scale $A=1$, with $H=\operatorname{diag}(1,2,3)$ and $U(t)=e^{itH}$. Compare the unit sources $u=e_2$ and $u=(e_1+\sqrt{3}\,e_3)/2$. Project both evolved states onto the source line $P=uu^*$ and write $Q=I-P$. The difference between the full and projected overlaps is $D(s,t)=u^*U(s)^*QU(t)u$.

Draw $s,t$ independently from centered Laplace laws of rates $1,2$, respectively. The density at rate $j$ is $j e^{-j|t|}/2$. Averaging the phase at height $h$ gives $1-r_j(h)$, where $r_j(h)=h^2/(h^2+j^2)$ is the clock kernel. Expanding $I-P$ makes the averaged defect the covariance of $r_1,r_2$ under the source weights. Since $3r_1r_2=4r_2-r_1$, the two readings give the average directly as

$$
\frac{4F(2)-F(1)}{3}-F(1)F(2).
$$

Both sources give $F(1)=4/5$. Their readings $F(2)$ are $1/2$ and $37/65$, giving averaged defects of $0$ and $12/325$, respectively. [Derivation and exact calculation for the two-time overlap](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262675842)

With signed heights, two sources can agree at every radial tick. Take the synthetic spectrum $H=\operatorname{diag}(-1,1,3)$ and the sources $u_-=(e_1+e_3)/\sqrt{2}$ and $u_+=(e_2+e_3)/\sqrt{2}$. Both give the axial reading $|e_3^*u_\pm|^2=1/2$. The radial kernel depends only on the squared height, so every $F(j)$ also agrees.

Now draw $s,t$ independently, each equal to $0$ or $\tau=\pi/6$ with probability $1/2$. Since $Qu=0$, the three terms involving time zero vanish. The four-term average reduces to $B_\tau=\tfrac14 D(\tau,\tau)=\tfrac14(1-|u^*U(\tau)u|^2)$. The relative phases advance by $4\tau$ and $2\tau$, giving $B_\tau=3/16$ and $1/16$, respectively. With repeatable coherent preparation and a measurement of each source's $I-P$ after the same fixed delay, the leakage probabilities distinguish the preparations.

Under classical RH, the three spectral lines of this signed model can be set to $(-a,a,b)$, where $0<a<b$ come from two distinct positive zero ordinates at a common scale. For $0<\tau\le\pi/(2b)$, the relative phases obey $0<(b-a)\tau<(b+a)\tau<\pi$, and the leakage probabilities differ by $\sin(a\tau)\sin(b\tau)$. In this range the gap is largest at $\tau=\pi/(2b)$, where it equals $\sin(\pi a/(2b))$. [Signed example and reproduction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264929435)

Can this full-spectrum source produce the nineteen-point readings of Chapter 3? Take the zeros numbered $11422$ through $11440$, with either equal or local harmonic weights, and read $j=5740$ and $k=21424$ at $A=1$. Even after the full inverse-square source chooses its best common scale, at least one reading differs from its target by more than $0.11619907$. The difference of the two radial kernels has a unique maximum at $\gamma/A=\sqrt{jk}$, and the difference of the nineteen-point readings lies close to this peak. If both errors are at most $4.18\times10^{-9}$, the candidate spectrum must place more than $0.99999481$ of its mass in $[A\sqrt{jk}/1.218,\,1.218A\sqrt{jk}]$. The full source assigns any band of this relative width at most the probability of its first zero, about $0.21663$. Reweighting it by a positive efficiency and normalizing therefore requires a ratio of maximum to minimum efficiency greater than $697859$. A single neutral-shell response has a ratio of at most $19$ (manual derivation and interval certificate, ARGUED / CERT). [Observation conditions in §3.5](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-5) · [All-scale error and band-mass certificate](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262982658)

A separate observation constrains repeated neutral-shell responses. Each response decreases with height, so their product gives a nonincreasing efficiency on the inverse-square source. Every such spectrum is a probability mixture of the full inverse-square law and its normalized restrictions to successive initial segments of zeros. At the absolute height origin, their averages of $\cos(\gamma\log 2)$ are all below $-0.342420$. Both nineteen-point targets give averages above $0.014893$. A bandpass response that falls off on both sides of the target heights can use the difference of the same two radial kernels to select a narrow band and pass the tests on both radial readings and eighteen single-clock complex moments. [Single-cosine bound](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263038850) · [Bandpass spectrum and acceptance probability](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263085269)

Applying the same bandpass rule elsewhere tests how it depends on local zero spacings (manual derivation and interval certificate, `ARGUED / CERT`). Preselect $n=11431+19\ell$ ($1\le |\ell|\le50$) as the centers of one hundred disjoint nineteen-point windows. At each window the known center height $\gamma_n$ supplies the two radial scales by rounding $\gamma_n\sqrt{2-\sqrt3}$ and $\gamma_n\sqrt{2+\sqrt3}$ to the nearest integers. Keep the filter exponent $256$, the width $3/2^{23}$ in relative peak deficit, and both reading tolerances from the original window. The same eleven windows pass for equal and local harmonic weights, with each radial error at most $4.18\times10^{-9}$ and each of the eighteen single-clock complex moment errors at most $0.020$ in modulus.

Replacing the soft filter with a hard cutoff at the original width selects precisely the center and its nine neighbors on either side in twenty-two windows. The deficit grows away from the peak on either side, so the admissible widths at each window are set by its two boundary zeros and the two immediately outside. The maximum overlap of these intervals shows that a freely chosen common width can select exactly the intended zeros in at most twenty-four windows. Both tests take the center index as given. [Predeclared test](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263274166) · [Holdout and common-width certificates](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263305714)

The passband can adapt to the mean local spacing. In a second set of one hundred windows the original width passed every reading in zero windows. Setting the width from the main term of the Riemann–von Mangoldt count and adjusting the peak over seventeen pairs of integer scales raised that count to forty-three. A rule using only the center index and finitely many prime powers then predicted the two endpoints. In a third set of one hundred windows, the correction using $p^a\le64$ produced one hundred exact hard-cutoff selections and ninety-three passes of the soft readings. Actual zero heights were used only to check the predictions in this third set. [Mean-spacing test](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263342771) · [Index-only test](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263391483)

Now consider heights in $[T,2T]$. Fix $A=1$. For a predicted height $H$, let $j$ range within eight steps of the nearest integer to $H\sqrt{2-\sqrt3}$ and round $H^2/j$ to get $k$. Only $O(T)$ peaks $\sqrt{jk}$ can hit interior windows. The hard passbands with the same peak are nested as the width varies. They can select precisely the zeros of at most one disjoint nineteen-point window, out of $\Theta(T\log T)$ such windows by the zero count. Even with an unrestricted predicted height and a separate width for each window, this integer rule selects exactly the intended zeros in at most an $O(1/\log T)$ fraction of the windows. This count governs hard cutoffs. Choosing the index and realizing the filter from an independent physical action remain open. [Integer peak count](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263399950)

Allowing observation errors changes what the bandpass can achieve. Partition the positive zeros into consecutive blocks of nineteen, counted with multiplicity, and take the actual middle ordinate $H$ as input. At $A=1$, write $K_j(g)=g^2/(g^2+j^2)$, $C=\sqrt{jk}$, and $U(g)=(g^2-jk)^2/[(g^2+j^2)(g^2+k^2)]$. The soft bandpass multiplies the full inverse-square weights by $(K_jK_k)^b/[1+(U/\sigma)^{256}]$ and normalizes them. Use $b=1$ for the equal-weight reference and $b=1/2$ for the local harmonic reference. The width parameter $\sigma>0$ may vary by block. Keep the absolute tolerance $4.18\times10^{-9}$ on each radial reading and the modulus tolerance $0.020$ on each of the eighteen $\log 2$ complex moments (manual derivation and interval certificate, `ARGUED / CERT`).

The classical RH declaration `riemannHypothesis` in [@thm-ou-ch03-imported-rh] puts the nontrivial zeros on the critical line. Littlewood's counting remainder under RH then makes the height span of each nineteen-point block tend to zero. Relative to $C$, a vanishing effective height width gives a point mass, a finite positive width gives an even density, and a diverging width makes the moments at fixed nonzero frequencies tend to zero. The phase readings about $C$ thus become asymptotically real. The first complex moment rules out periodic aliasing, and the eighteenth target moment's component perpendicular to the real axis forces $|C-H|\le d_*+o(1)$, where $d_*=\arcsin(0.020)/(18\log 2)$. Projecting the endpoints of the admissible eighteenth-moment arc onto the real axis determines an absolute height width $L\approx0.00277662$. Taking $\sigma=(2L/(j+k))^2$ gives a limiting density of $g-C$ proportional to $1/[1+(x/L)^{512}]$ and passes every reading at any fixed positive margin inside the bound. The two radial errors tend to zero in this limit.

Put $a=\sqrt{2-\sqrt3}$. Among these blocks in $[T,2T]$, use the seventeen integer candidates above and choose the pair minimizing $|jk-H^2|$. The fraction that can pass all readings tends to $68d_*/a\approx21.059287\%$. Rounding $aH$ and $H/a$ independently gives the fraction $4ad_*\approx0.331931\%$. Both fractions follow from equidistribution of the rounding phases by Landau's phase sums. Searching seventy-six steps to either side covers every sufficiently high block, while seventy-five steps leave a positive fraction of failures. At the fixed height width that achieves the passage fraction, the total probability of the nineteen named zeros is $O(1/\log H)$. A spectrum can therefore pass every reading while placing nearly all its mass outside the named block. [Local counting, real-axis projection, and rounding certificates](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7263673374)

**Reciprocal readings for eight zeros (interval certificate, CERT).** Extend the same kernel to every $t>0$ and write $F_A(t)=\mathbb{E}_q[\gamma^2/(\gamma^2+A^2t^2)]$ for fixed zero weights $q$. Let $\mu$ be the law of the log radius $Y=\log(\gamma/A)$ and let $\mu^-$ be its reflection about zero. The reading for $\mu$ minus the reading for $\mu^-$ is $D_A(t)=F_A(t)+F_A(1/t)-1$.

Take $A=1024$ and use the full positive zero spectrum before any three-window filtering. Select the zeros with indices $1038,417,1087,399,1133,383,1177,368$, numbered by height with multiplicity. For the $j$th selected height $\gamma_j$, put $r_j=\gamma_j/A$, $u_j=r_j^2+r_j^{-2}$, and $b_j=r_j^2-r_j^{-2}$. Normalize the following positive weights to obtain $q$.

$$
w_j=\frac{1}{b_j\prod_{k\ne j}(u_k-u_j)}.
$$

Combining the fractions gives $D_A(t)$ as a positive constant divided by $\prod_j(u_j+t^2+t^{-2})$. The maximum occurs at $t=1$ and is below $1.01\times10^{-12}$. All eight log radii lie in $[-1/2,1/2]$, whose width gives $W_1(\mu,\mu^-)\le 1$ when the transport cost is absolute distance in log radius. Using the window and the error bound over all positive settings in the logarithmic inversion estimate gives $W_1<0.30457$. Pairing the masses in increasing order of log radius gives $0.01648156<W_1<0.01648158$ directly. [Derivation of the inversion bound and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262803077)

**Truncation error for neutral-shell readings (manual derivation, ARGUED).** Suppose the arithmetic probability measure $p$ on positive candidate heights has known tail mass $\delta=p(\gamma>H)<1$ at some $H>0$. Write $F_\nu(j)$ for the reading under $\nu$ and $F_{\nu,H}(j)$ for the reading after restricting $\nu$ to $\gamma\le H$ and renormalizing. The eighteen positive eigenvalues all exceed $8$, and the constant zero mode contributes $1$ to $\eta_\gamma$. The retained weighted mass is therefore at least $1-\delta$, and the weighted tail is at most $U_H\delta$, where $U_H=1+18 A^2/(A^2+8H^2)$. Normalization gives $\nu(\gamma>H)\le U_H\delta/(1-\delta+U_H\delta)$. The resolvent kernel $\gamma^2/(\gamma^2+j^2 A^2)$ increases with height and is bounded by $1$. If the tail has positive mass, splitting the full reading into the conditional averages over the retained part and the tail gives

$$
0\le F_\nu(j)-F_{\nu,H}(j)
\le \frac{U_H\delta}{1-\delta+U_H\delta}\bigl(1-F_{\nu,H}(j)\bigr)
\qquad (j\ge 1).
$$

When $\delta=0$, the two readings coincide and the bound still holds. To use it after the three-window filter, take $\delta$ from the normalized arithmetic measure on the selected zeros.

This definition starts with a positive semidefinite operator and studies its readings. To reverse the argument and establish positivity of a candidate spectral realization from finitely many readings, one must first ask which directions the source and its filtered images can see. The smallest example is $Q=\operatorname{diag}(1,-1)$: observing only the first coordinate gives a positive reading while missing the negative second coordinate entirely. The following matrix theorem makes visibility a precise linear algebra condition.

::: {.theorem #thm-ou-ch12-observation-inertia title="Negative Inertia under Finite Observation and Recovery by a Right Inverse" lean="D5/S3/Weil/ZetaLinear/FullRankInertiaPullback.negIndex_conj_le D5/S3/Weil/ZetaLinear/FullRankInertiaPullback.inertia_conj_eq_of_rightInverse"}
Let $Q\in\mathbb C^{m\times m}$ be Hermitian, let $B\in\mathbb C^{m\times d}$, and set $G=B^*QB$. Write $\nu_+(H)$ and $\nu_-(H)$ for the numbers of strictly positive and strictly negative eigenvalues of a Hermitian matrix $H$, counted with multiplicity. Then

$$
\nu_-(G)\le\nu_-(Q).
$$

If there is also an $R\in\mathbb C^{d\times m}$ with $BR=I_m$, then

$$
\bigl(\nu_+(G),\nu_-(G)\bigr)
=\bigl(\nu_+(Q),\nu_-(Q)\bigr).
$$
:::

::: proof
On any negative definite subspace for $G$, the map $B$ is injective: a nonzero kernel vector would have zero quadratic value. Its image is a negative definite subspace for $Q$, giving the negative-index bound. If $BR=I_m$, then $R^*GR=Q$; pulling back once more along $R$ gives the reverse inequality. The same two-way pullback preserves positive inertia. The full proof is checked by the Lean kernel.
:::

In a finite observation model, the columns of $B$ may be filtered source vectors. The following repeated-eigenvalue example is a **manual derivation (`ARGUED`)** showing why more sampling times need not reveal more directions. Take $K=\lambda I_2$, $\lambda>0$, and $s=e_1$, retaining $Q=\operatorname{diag}(1,-1)$ as the Hermitian form to be tested. The matrix $Q$ also represents the mirror exchange in its standard orthonormal even and odd basis, so the second coordinate is precisely a mirror-odd negative direction. For any finite list $t_i\ge0$, set

$$
\begin{aligned}
b_i&=(I+t_iK)^{-1}s=\frac{e_1}{1+t_i\lambda},
&B&=(b_1,\ldots,b_d),\\
G_{ij}&=b_i^*Qb_j=\frac{1}{(1+t_i\lambda)(1+t_j\lambda)}.
\end{aligned}
$$

Thus $G=aa^*$ with $a_i=(1+t_i\lambda)^{-1}$, so $G\succeq0$, yet $e_2^*Qe_2=-1$. All filtered images lie in $\mathbb C e_1$, so $B$ has no right inverse regardless of the number of sampling times. Adding the independent source $e_2$ and reading both sources at $t=0$ allows $B=R=I_2$, recovering the full inertia. Here $K$ itself is positive semidefinite and $Q$ is a separate form under observation; the example supplies no identification between them and assumes no off-critical branch of the actual Riemann zeros.

The moment constraints below therefore test compatibility of readings within the shared positive spectral model. Connecting [Chapter 3's spectral criteria](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) to an independent spectral construction for RH additionally requires an exact identification of the arithmetic readings with the candidate form and control of the subspace missed by observation. An explicit right inverse suffices to prevent loss of negative directions under finite compression; it is a sufficient condition, and a particular form may retain its entire negative inertia even without one.

Choose four model heights whose coordinates $u=1-y=\gamma^2/(\gamma^2+A^2)$ are $1/5,2/5,3/5,4/5$ in increasing order. At a common scale $A$, how much freedom remains after observing $F(1)=58/125$ and $F(2)=1/5$? Substitute the four coordinates into $k_j=u/[j^2-(j^2-1)u]$ and solve the two reading equations together with the unit-mass constraint. The feasible weights are precisely $p=(1-t)(17,0,33,0)/50+t(0,42,0,8)/50$ for $0\le t\le1$. The third reading therefore spans $[134/1295,202/1885]$. Choosing $t$ also fixes the fourth reading at $(1-t)\,703/11375+t\,41/625$. A single set of weights confines the pair of held-out readings to a line segment. Applying this test to an actual zero window requires substituting the admitted heights at the common scale. [Calculation and exact check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262251957)

Fix the three-window cutoff at $9$ and take a probability law on accepted finite ordinates. In this paragraph use the same weights for flavor stationarity and for each exact arithmetic reading. Even without specifying a clock reading, stationarity of the reference flavor determinant requires a common scale of at least $A_c=2292045.1788574\ldots$. Let $d_i=e_i'$ at the reference flavor coordinate, where the $e_i$ are the elementary symmetric functions of the three flavor eigenvalues. On one background the log-determinant derivative is $x(d_1+d_2x+d_3x^2)/\prod_i(1+\lambda_i x)$, with $x=(A/\gamma)^2$. The coefficients satisfy $d_1<0<d_2,d_3$, giving one positive sign change at $x_c=73365.71124\ldots$. For $A<\gamma_{8359}\sqrt{x_c}=A_c$ every accepted background has negative derivative, so every positive average does too. At $A_c$ the single zero 8359 gives stationarity. Requiring the exact first arithmetic reading as well makes $A_c$ an unattained infimum. At $A_c$ that single zero gives $1/(1+x_c)\ne T_1$. Just above $A_c$, the first two accepted sites have opposite derivative signs. The RH window count supplies arbitrarily high accepted sites, where $x$ and the derivative tend to zero. Mix each low site with one sufficiently high site to fit $T_1$, then mix these two fitted laws to cancel the derivative. With two exact arithmetic ticks and the same weights for stationarity, the minimum rises to $2318654.175605523\ldots$. A scan of $31104$ consecutive indexed zeros around the continuous contact height identifies zeros $139127394$ and $139157949$ as the adjacent accepted sites bracketing it. Write $\ell<u$ for their scaled coordinates and $b=(A/\gamma_{8359})^2$. Put $D=(1+x)(1+4x)$ and let $R=D\sum_i s_i x/(1+\lambda_i x)$, where $\lambda_i$ are the squared-mass eigenvalues and $s_i$ their derivatives at the reference coordinate. For the quadratic $Q$ interpolating $R$ at $\ell,u,b$, division gives $R-Q=(x-\ell)(x-u)(x-b)\sum_i c_i/(1+\lambda_i x)$ with $c_i=s_i(1-\lambda_i)(4-\lambda_i)/\prod_{z\in\{\ell,u,b\}}(1+\lambda_i z)$. The cited interval calculation gives $\sum_i c_i>0$. Since $c_1,c_2>0>c_3$ and $\lambda_3$ is largest, multiplying the sum of fractions by $1+\lambda_3 x$ preserves positivity for all $x\ge0$. Each accepted $x$ lies in $[0,b]$ outside the gap, so $R\le Q$ with equality only at the three nodes. Integrating $Q$ against the probability divided by $D$ uses just the fixed first three moments (degrees zero through two). Interval differentiation shows that this upper mean rises from a negative value at the continuous lower bound to zero at the stated discrete minimum. Normalization and the two readings fix the three weights uniquely, and the reference flavor coordinate uniquely maximizes the mean log-determinant over $[-1,1]$. For comparison, at the three-reading minimum $579.0780915\ldots$ derived later in this chapter, the unique arithmetic law gives mean $\lvert V_{ub}\rvert^2$ and $J$ about $23.10\%$ and $19.00\%$ below the fixed reference. After one reweighting by the 19-site neutral-shell trace, the deficits are about $23.12\%$ and $19.01\%$. [Stationarity scale, shell responses and flavor replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263137155) · [Two ticks and the unique flavor maximum](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263272531)

Assume classical RH and take a probability law on positive ordinates accepted by the fixed-cutoff-$9$ three-window model. Require the same weights to match the first three arithmetic readings and make the mean log-determinant stationary at the reference quark-mixing point of this model. Then the common scale has infimum $A_*=4031323.632552098\ldots$. Probability laws on finite heights can only approach it. In the limit, a fraction $w=0.5810609363\ldots$ of the mass escapes to infinite height and the rest stays on zeros $8359,156893069,156913685$. How closely the scale can approach $A_*$ depends on the available heights. With a hard upper limit $B$, the least scale exceeds $A_*$ by an amount asymptotic to $c/B^2$, where $c=4.3480662555\ldots\times10^{22}$. With a root-mean-square height limit $H$, the excess is asymptotic to $cw/H^2$. To attain this coefficient, the escaping fraction must concentrate at heights near $H/\sqrt w$. [The limiting law for three readings](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263358097) · [Derivation and replay for height-moment budgets](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263506349) · [Height distribution at equality](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263548806)

The high zeros also offer a choice of flavor phase. In the same height band, two kinds of accepted phase give values of $|V_{ub}|^2$ on either side of the required tail mean $1.1094431550\times10^{-5}$. Splitting the escaping mass between them can match the reference mean transition probability $\mathbb E|V_{ub}|^2=1.3927824\times10^{-5}$ along with the three arithmetic readings and flavor stationarity, at the same leading cost in height. Five actual zeros give an exact solution at $A\approx4031329.89374$. [Phase intervals and the five-site law](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263653420)

If those same weights must also match the fourth arithmetic reading, how does the choice of zeros affect the feasible scale and the remaining quark observables?

- At the scale $A=100339.66931659359210804\ldots$ solving $\partial_c\log\mathcal D_{\mathrm{full}}(c_{\mathrm{ref}};A)=0$ for the full-spectrum flavor determinant $\mathcal D_{\mathrm{full}}$ in the reference coordinate $c_{\mathrm{ref}}$, six zeros selected from the full positive spectrum without three-window filtering match $T_1, \dots, T_4$ exactly while making reference quark mixing the unique maximum. [Reference scale interval](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rh-flavor-determinant.py#L11) · [Six-zero weights and stationarity check](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shared-flavor-clock-weights.py#L63)
- Require one law on zeros passing all three windows at cutoff $9$ to match $F(j)=T_j$ for $j=1,2,3,4$ and to make the mean log-determinant stationary at the reference flavor coordinate. The continuous-height relaxation already requires $A>41{,}312{,}660.31094$. Five accepted zeros give a feasible witness at $A\approx41{,}312{,}675.40982$. Its mixing amplitude is a held-out reading: $\sqrt{\mathbb E|V_{ub}|^2}$ falls $8.0003\%$ below the reference. [Four-tick stationary bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263943738) · [Five-site weighted squares and RMS amplitude](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-physical-shared-scale.py#L85)
- Nudging to integer scale $A = 41{,}312{,}680$ with seven three-window zeros locks mean $|V_{ub}|^2$ exactly too: held-out $|V_{cb}|^2$ lies only $5.69 \times 10^{-13}$ high, all nine quark transition probabilities stay within $9.214 \times 10^{-9}$, and held-out Jarlskog $\mathrm{CP}$ invariant $J$ sits $1.4093\%$ low (expanding to $1.4093\%$–$2.1316\%$ on nine zeros at the same scale, and spanning any chosen deficit in $[0,\, 12.276863\%]$ on at most eight zeros at sufficiently high scale).

Push one step further to the **fifth arithmetic time $T_5$**, however, and the shared-probability ansatz shatters globally. Across every common scale $A$, every zero subset, and every nonnegative weight vector preserving the first four times and the reference flavor stationary point, $F(5)$ is trapped strictly inside

$$
0.963278306636895970 \;\le\; F(5) \;\le\; 0.963278478925447241.
$$

Truncated to $22$ binary fractional bits, it reads `4040282` everywhere while the reference $T_5$ reads `4040283`; keeping the stationary point exact forces the maximum error over the first five times above $2.53705 \times 10^{-10}$. Even relaxing the first four times by $2^{-33}$ and the stationary derivative by $2^{-38}$ fails to close the gap; binning all five times on a common dyadic grid succeeds at $30$ bits and fails globally at **$31$ bits** by at least $45.57$ bin widths, with minimal max absolute error $\approx \mathbf{2.5597450743 \times 10^{-10}}$ (see the replay ledger [`README.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/README.md)).

Allowing a background-dependent flavor readout efficiency $\eta_\gamma$ between $p$ and $\nu$ opens a narrow escape hatch at a steep price: matching five arithmetic times alongside the flavor stationary point requires a maximum-to-minimum efficiency ratio of at least **$\mathbf{18.49684338\ldots}$**. Remarkably, the 19-point neutral Behrend shell supplies precisely this leverage—one constant zero mode plus eighteen positive modes make $\eta_\gamma = x \operatorname{tr}(x I + L_\gamma)^{-1}$ span $(1, 19)$, clearing $18.49684\ldots$ with room to spare (whereas a three-zero-mode charged sector tops out below $19/3$ and fails outright).

Under neutral-shell reweighting $d\nu = \eta\, dp / \mathbb{E}_p[\eta]$, the required common scale must exceed $2{,}899{,}267{,}716.58$. Seven real three-window zeros solve all five times and the flavor stationary point at $A = 2{,}903{,}616{,}618$, and eight zeros match mean $|V_{ub}|^2$ simultaneously at $A = 2{,}903{,}600{,}000$ ($\approx 2.9036 \times 10^9$). Yet one neutral-shell pass buys only a single extra step: locking the first five times forces an irreducible positive **sixth-time shift**. Even for an arbitrary efficiency function bounded in ratio by $19$, the infimum shift is $1.32318575047 \times 10^{-8}$; pinning the readout to the true neutral-shell trace $\eta_\gamma$ sharpens the floor to

$$
F(6) - T_6 \;\ge\; 1.33015563912 \times 10^{-8}.
$$

The explicit seven-zero witness attains $1.33072788424 \times 10^{-8}$ (just $0.0430\%$ above the sharp infimum), while the held-out seventh-time test below adopts the separately prescribed sixth-time input $T_6 + 1.360900010 \times 10^{-8}$ (about $2.31\%$ above the infimum). Simultaneous 36-bit dyadic binning across all six times remains globally excluded. Stacking powers of $\eta_\gamma$ to absorb further times explodes rapidly: six exact times already require at least three factors, forty-one exact times require an efficiency ratio of approximately $1.01349 \times 10^{42}$ (strictly exceeding $1.01348 \times 10^{42}$; exact relaxed optimum $1.013486635 \times 10^{42}$, thirty-three factors of $\eta_\gamma$), and demanding exact mean $|V_{cb}|^2$ as well drives the common scale past $1.37047 \times 10^{12}$.

## 12.2 The Held-Out Seventh-Time 35-Bit Code and 44-Bit Input Precision

The sharpest test of any quantitative model is never what it fits, but how rigidly it binds the **next unseen observable**. Fix the shared quadratic resolvent clock ([@def-ou-ch12-shared-clock]) to the exact reference values $T_1, \dots, T_5$ and the prescribed sixth-time input $T_6 + 1.360900010 \times 10^{-8}$. How much room remains for the held-out **seventh time $F(7)$**?

Classical moment theory and Gauss–Radau quadrature settle the question exactly (verified in [`ch39-shared-clock-checks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shared-clock-checks.py), with full written derivation in the [three shared-clock tests dossier](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%85%B1%E5%90%8C%E7%AE%97%E6%9C%AF%E9%92%9F%E7%9A%84%E4%B8%89%E9%A1%B9%E6%A3%80%E9%AA%8C.md)). Define the denominator polynomial and reweighted measure

$$
D(y) \;=\; \prod_{j=2}^6 \bigl(1 + (j^2 - 1) y\bigr), \qquad d\sigma(y) \;=\; \frac{dp(y)}{D(y)}.
$$

Because $D(y)$ together with $D(y) k_j(y)$ ($j = 1, \dots, 6$) spans all polynomials of degree at most six, normalization plus the six time readings uniquely determine the seven power moments $m_r = \int_0^1 y^r\, d\sigma(y)$ ($r = 0, \dots, 6$). The $4 \times 4$ Hankel moment matrix $(m_{i+j})_{i,j=0}^3$ has determinant strictly greater than $8.95 \times 10^{-34}$; since at most three support points generate rank at most three, every valid radial measure must contain at least **four distinct support points** (at least four distinct radial atoms or finite poles in a purely discrete positive-height spectrum).

The six 44-bit input cells for the shifted center still require at least four radial support points. The Hankel matrix is affine in the six readings. Exact rational arithmetic gives four positive leading principal minors at each of the 64 vertices of the closed box formed by the cells. Sylvester's criterion and the convexity of the positive definite cone give positive definiteness throughout the box. Concavity of the log determinant on this cone gives a determinant greater than $8.94\times10^{-34}$ throughout the box. Even with the common scale free to vary, a positive clock supported at three heights cannot produce these six input codes. The seven-point timing witness in Section 12.3 also meets the three-band mass constraint and tests finer held-out codes. [Exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248154399)

Anchoring an endpoint at $e = 0$ or $e = 1$ and placing three interior nodes at the roots of the cubic orthogonal polynomial for $(y - e) d\sigma$ yields two Gauss–Radau quadrature rules exact through degree six. Polynomial division of $D(y) k_7(y) = D(y)(1 - y)/(1 + 48 y)$ leaves a degree-five quotient (integrated exactly) plus the pole remainder

$$
\frac{D(-1/48)\bigl(1 + 1/48\bigr)}{1 + 48 y},
$$

whose seventh derivative is strictly negative across $[0, 1]$. By the Hermite interpolation remainder over one endpoint and three doubled interior nodes, $e = 0$ gives the sharp upper bound and $e = 1$ the sharp lower bound:

| Gauss–Radau sharp endpoint | Rigorous lower enclosure | Rigorous upper enclosure |
| --- | ---: | ---: |
| Lower endpoint (anchor $e = 1$) | `0.93341795164287258400188` | `0.93341795164287258400189` |
| Upper endpoint (anchor $e = 0$) | `0.93341795164501234976009` | `0.93341795164501234976010` |

The entire feasible interval has width just **$2.140 \times 10^{-12}$**, locking $F(7)$ strictly above $T_7$:

$$
1.20207618035599 \times 10^{-7} \;<\; F(7) - T_7 \;<\; 1.20209757801358 \times 10^{-7}.
$$

Across all real three-window zeros, the endpoint numerical uncertainties stay below $2.389 \times 10^{-18}$ and $6.579 \times 10^{-18}$. Truncating $F(7)$ to $b$ binary fractional bits via $\lfloor 2^b F(7) \rfloor$ yields three unmistakable verdicts:

1. **Forced 35-bit output code:** Every shared quadratic resolvent clock matching the six inputs is locked to the 35-bit dyadic integer code **`32071996606`** (written in decimal, i.e., $\lfloor 2^{35} F(7)\rfloor$), whereas the arithmetic reference $T_7$ sits at **`32071992476`**—a rigid separation of $4{,}130$ code steps. Only at $36$ bits do the lower and upper extremes split into adjacent decimal codes `64143993212` and `64143993213` (both achieved by explicit seven-zero witnesses). Any selector that accepts the sixth-time shift yet still reports the reference code at $j = 7$ directly falsifies the shared quadratic resolvent clock.
2. **Minimal 44-bit input precision:** Discretizing the six inputs themselves exposes a single-bit cliff. Retaining **44 bits** of binary precision per input time allows a pure rational integer certificate to force output code `32071996606`. Dropping to **43 bits** immediately admits an explicit counterexample on the exact same seven real zeros generating two distinct 35-bit output codes. Forty-four bits is the exact minimal input precision.
3. **Extrapolation horizon and millionth-index supremum:** Pushing the same four-node rules to higher indices shows that the radial relaxation width first crosses $0.01$ at **$j = 1343$**. Out at $j = 1{,}000{,}000$, any fixed measure decays toward zero, yet allowing seven real zeros to be re-selected per index keeps the supremum above $0.39155545776$ (approx. $0.39155545812$, enclosed within $4.715 \times 10^{-12}$ at every finite index by two explicit curves).

The same pair of quadrature rules gives global outer bounds at every later index. For the eighth through twelfth times the forced binary codes retain $32$, $29$, $31$, $29$, and $24$ bits and read `3937814481`, `482997963`, `1894385824`, `464151025`, and `14211350`, lying $2483$, $1074$, $11963$, $7115$, and $469$ grid steps above the reference codes; with one more bit, two sets of actual three-window zeros already give different codes. The forced codes hold for every spectral weight with these six times, and additional flavour-side constraints do not change them; sharpness of the retained bit counts is proved only for the class constrained by the six times alone. The window width grows monotonically with the index while the retained bit count does not, because the latter also depends on where the window sits relative to the dyadic grid ([forced codes for the eighth through twelfth times](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/%E5%85%AD%E9%A1%B9%E7%AE%97%E6%9C%AF%E6%97%B6%E9%97%B4%E5%BC%BA%E8%BF%AB%E7%9A%84%E7%AC%AC%E5%85%AB%E8%87%B3%E7%AC%AC%E5%8D%81%E4%BA%8C%E9%A1%B9%E4%BA%8C%E8%BF%9B%E5%88%B6%E7%A0%81.md) · [interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/ch39-six-time-late-forced-codes.py)).

The finer timing codes in §12.3 also constrain the number of support points. At the reference scale, impose the six 44-bit input cells and the six higher held-out codes. Every matching positive radial measure assigns mass to each of the five disjoint intervals $[0,4\times10^{-6})$, $(4\times10^{-6},1.5\times10^{-5})$, $(1/1200,1/600)$, $(1/240,1/175)$ and $(99/100,1]$. For each interval a rational linear combination of the clock kernels and the constant is nonpositive outside the interval and has strictly positive mean over the whole input and output cell box. The twelve readings thus require at least five support points. With arbitrary positive real heights, the five-point clock in §12.3 attains this bound. A separate six-point clock meets the same cells and the three-band mass allowance. Realization on the original cut-9 selector requires eligible zero heights. [Exact support certificates](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248962732) · [Six-point clock](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248747252)

## 12.3 Three-Band Spectral Concentration, Stiffness Sensitivity, and Held-Out CP Deficits

The same six prescribed inputs $(T_1, \dots, T_5,\, T_6 + 1.360900010 \times 10^{-8})$ do not merely constrain future readings; they violently compress both the arithmetic measure $p$ and the neutral flavor measure $\nu$ onto three narrow islands of the Riemann zero height axis. At $A = 2{,}903{,}600{,}000$, define the three-band union

$$
B \;=\; [3.8, 4.5] \times 10^{10} \;\cup\; [7, 10] \times 10^{10} \;\cup\; [10^{12}, \infty).
$$

Let $A_-$ be the smallest allowed common scale and put $t=[1+(10^{12}/A_-)^2]^{-1}$. Take the nonnegative polynomial $G(y)=y(y-0.001212594)^2(y-0.004902081)^2(1-y+4\times10^{-9}y)$ and set $N(y)=D(t)G(y)/G(t)$. On the three radial intervals covering $B^c$, we have $y\ge t$ and all degree-six Bernstein coefficients of $N-D(1+18y)/(1+18t)$ are nonnegative. Hence $N/D\ge(1+18y)/(1+18t)\ge1$ there. The neutral shell has one zero mode and eighteen positive modes with $\lambda>8$, so $1\le\eta=1+\sum_{\lambda>0}x/(x+\lambda)\le1+18y$. Integration gives $p(B^c)\le\mathbb E_p[N/D]$ and $\nu(B^c)\le(1+18t)\mathbb E_p[N/D]$. Expanding $N/D=c_0+\sum_{j=1}^6 c_j k_j$ bounds the increase from absolute timing errors $\varepsilon_j$ by $\sum_j|c_j|\varepsilon_j$ (centering on the shifted sixth-time vector is essential: for the six **unshifted** reference values $T_1,\dots,T_6$, the upper Gauss–Radau rule places only $p(B) \approx 0.5078075$ inside $B$ in the continuous radial relaxation). [Bernstein coefficients and rational certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shared-clock-checks.py#L52-L110)

| Error hypothesis around shifted center $(T_1,\dots,T_5,T_6+1.360900010\times 10^{-8})$ ($A = 2{,}903{,}600{,}000$) | Arithmetic mass $p(B)$ | Neutral flavor mass $\nu(B)$ |
| --- | ---: | ---: |
| Fixed scale, six exact shifted-center readings | $> 99.93114\%$ | $> 99.93113\%$ |
| Fixed scale, only the six 44-bit input cells of the shifted center given | $> 99.74866\%$ | $> 99.74862\%$ |
| Fixed scale, each of six shifted-center times within $1.67 \times 10^{-15}$ | $> 99.91509\%$ | $> 99.91507\%$ |
| Fixed scale, first five exact, shifted sixth within $2.10 \times 10^{-13}$ | $> 99.91505\%$ | $> 99.91504\%$ |
| Scale relative error $\le 4\%$, each of six shifted-center times within $2^{-50}$ | $> 99.91614\%$ | $> 99.91613\%$ |

For the 44-bit row, each input lies in $[l_j,l_j+2^{-44})$, so $\mathbb E_p[N/D]$ is at most $c_0+\sum_j(c_j l_j+2^{-44}\max(c_j,0))$. Those cells fix the seventh code. A five-point clock in the same cells has $p(B)=0.99881449839738472$ in the continuous radial model, where the heights may be arbitrary positive reals. [Rational nodes, weights and cell checks](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7237879270)

A three-band mass close to its lower bound also constrains the later readings jointly. At the same scale and with the six 44-bit cells, the original cut-9 three-window selector gives the arithmetic mass bound $W=0.99748674837299804012\ldots$. When $0\le p(B)-W<10^{-10}$, readings 7 through 12 each have at most two adjacent codes at depths 60, 57, 53, 54, 52 and 51, respectively. If reading 11 takes its higher code, the other five readings must each take their higher code. The implication holds across the radial heights allowed by the certified gaps, with no height cap. [Mass certificate](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7241561192) · [Joint timing certificate](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244293318)

A seven-point radial clock tests the converse. Use the six certified contact points and one point at height $2\times10^{17}$. The clock matches all six input cells and has $p(B)-W\approx9.26656\times10^{-11}$. The other five readings take their higher codes while reading 11 takes its lower code. In the radial relaxation restricted by the certified gaps, under $0\le p(B)-W<10^{-10}$ all six higher codes are attainable together exactly when the height cap exceeds a threshold of about $8.68908\times10^{17}$. An eligible zero above the threshold, together with the six certified contact points, would realize all six higher codes on actual zeros. Whether the original cut-9 selector admits any zero above the threshold remains open. [Finite witness](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244293318) · [Height threshold certificate](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244044435)

The four-point support bound in Section 12.2 comes from the moments of six exact inputs. For the twelve dyadic cells, we can measure the tolerance of the common scale directly on a fixed seven-point clock. Use the seven positive weights and six contacts from the linked certificate, and set the highest point to $2\times10^{18}$. Write $\delta A=A-2903600000$. For every choice within the certified contact brackets, all six 44-bit input codes and all six higher held-out codes hold throughout $\delta A\in[-245768630,360903573]\times10^{-22}$. The kernel $\gamma^2/(\gamma^2+j^2A^2)$ decreases strictly with positive scale $A$, so exact rational evaluation at the contact and scale endpoints certifies all the readings. At $\delta A=-245768631\times10^{-22}$, only reading 5 rises by one code. At $\delta A=360903574\times10^{-22}$, only reading 4 falls by one code. The width of the feasible scale interval therefore lies between $6.06672203\times10^{-14}$ and $6.06672205\times10^{-14}$. [Seven-point weights and contact brackets](https://github.com/the-omega-institute/trureturing-books/commit/43ba7f8fca3bb6b76ccad4993f3f7c5038b02923)

A scale adjustment can also compensate for a change in the highest point. At heights $1999999956678899701$ and $2000000027725525845$, the reference scale sends reading 4 and reading 5, respectively, outside their cells. Offsets of $\delta A=-314890919\times10^{-22}$ and $\delta A=295941014\times10^{-22}$, respectively, restore all twelve codes. Both adjustments satisfy $0\le p(B)-W<10^{-10}$ with $W$ evaluated at the reference scale. These two witnesses use radial heights. Realization by zeros admitted by the original selector remains open. [Height cutoffs at fixed scale](https://github.com/the-omega-institute/trureturing-books/commit/49d07b4ab944e6543f4ca7e05ca98553528383bf)

With only the twelve dyadic codes prescribed, a positive radial clock on six distinct heights matches the six input cells and all six higher codes at indices 7 through 12. Its highest point lies below $2\times10^{16}$, and its excess three-band mass satisfies $2.46\times10^{-9}<p(B)-W<2.47\times10^{-9}$, above the $10^{-10}$ allowance. These heights illustrate the mass cost of a lower maximum height. The five-point construction below meets both the support minimum and the mass allowance when arbitrary positive real heights are available. [Six-point clock and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248541351)

At the fixed scale $A=2{,}903{,}600{,}000$, keep the same six half-open 44-bit input cells and the cut-9 support gaps. How much mass slack does each reading need to enter its higher adjacent code? With no radial height cap, the infima of $p(B)-W$ for readings 7 through 12 at the stated depths are approximately $6.678595489,1.854085304,3.594779016,7.123194264,9.947484946,8.146168743$, in units of $10^{-11}$. Each infimum lies in a certified open bracket of width $2\times10^{-20}$. The interpolation errors for mass and timing share contact factors. Canceling these factors bounds the timing gain per unit of slack. For each reading the largest gain comes from moving the sixth input inward from the mass-minimizing corner. Seven-point radial clocks approach each infimum by moving in that direction and raising the top height.

Reading 11 sets the joint infimum. A seven-point radial clock with top height $10^{23}$ reaches all six higher codes with slack between $9.947484946\times10^{-11}$ and $9.947484948\times10^{-11}$. Two clocks on the same seven eligible zeros, with top height near $6.3\times10^{16}$, both have slack above this bracket and give the lower code at all six depths. Joint attainment on actual cut-9 zeros remains open. [Interval certificates for the six slack thresholds and replay](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244847832)

With arbitrary positive real heights, the minimum support for the six input cells and all six higher held-out codes is exactly five. Rational combinations of the timing kernels force positive mass in each of five disjoint radial intervals for the same twelve cells. The clock below attains that bound with one point per interval and satisfies $9.99999\times10^{-11}<p(B)-W<10^{-10}$. [Five-interval lower bound](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248962732) · [Higher codes](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244044435)

| Radial coordinate $y_i$ | Arithmetic weight $p_i$ |
| ---: | ---: |
| `0.000000000000000099999172682` | `0.389087231802587775991834854` |
| `0.000008430821890643067310717` | `0.002513251480379839813425127` |
| `0.001212673177909804370781574` | `0.373990367508371725882557949` |
| `0.004902090924918292352242785` | `0.234409149162038477652483061` |
| `0.999999999999000000700741764` | `0.000000000046622180659699009` |

The decimals in the table are exact. From lowest to highest, the three height bands contain the fourth, third and first points, respectively. Substituting into $F(j)=\sum_i p_i(1-y_i)/(1+(j^2-1)y_i)$ places every reading more than $2.68\times10^{-24}$ from the nearest endpoint of its cell. The first point gives a maximum height between $2.90\times10^{17}$ and $2.91\times10^{17}$. The second point lies in the selector gap just below the top band. The threshold of about $8.68908\times10^{17}$ above applies to the radial relaxation with the certified gaps enforced.

The first eight readings already force five support points. **Hand derivation and exact rational checks.** Use the radial clock in the table above and write $c_j=\lfloor 2^{b_j}F(j)\rfloor$. Keep the first six readings at $44$ bits and take $48$ and $47$ bits at readings seven and eight, whose codes are $262733796197938$ and $129034304921111$. Every positive probability clock in these eight half-open cells needs at least five support points, and the table gives a five-point realization.

Put $z=(1-y)/y$, $t_j=j^2$, $Q(z)=\prod_{j=1}^8(z+t_j)$, and $v(z)=(1,z,z^2,z^3,z^4)^T$. Each support point contributes at most one rank to $H=\int v(z)v(z)^T/Q(z)\,dp$, including the compactified endpoint $z=\infty$ by continuity. Partial fractions in each matrix entry, with $e=(0,0,0,0,1)^T$, give

$$
H=ee^T+\sum_{j=1}^8\frac{1-F(j)}{t_jQ'(-t_j)}\,v(-t_j)v(-t_j)^T .
$$

Here $F(j)=\int z/(z+t_j)\,dp$, and the constant matrix comes from the polynomial part of $z^8/Q(z)$. Since $Q'(-t_j)$ has sign $(-1)^{j-1}$, the smallest matrix in positive semidefinite order over the closed cell box uses the upper endpoints for odd readings and the lower endpoints for even ones. Its five leading principal minors $\Delta_r$ each lie strictly between $2^{a_r}$ and $2^{a_r+1}$, with $a=(-64,-115,-156,-199,-201)$. Thus $H$ is positive definite throughout the box and every matching clock needs at least five points.

Even the first seven exact readings admit a four-point radial clock. Put $D_7(y)=\prod_{j=2}^{7}(1+(j^2-1)y)$ and apply four-node Gaussian quadrature to the measure $dp/D_7$ from the table above. It integrates polynomials through degree seven, including $D_7$ and its products with the first seven clock kernels. Multiplying the quadrature weights by the values of $D_7$ at their nodes gives normalized positive weights for the four-point clock. With the other precisions fixed, taking one bit off either the seventh or the eighth reading also admits a four-point clock. Each entry below gives $(10^{18}y_i,10^{18}p_i)$.

| One bit removed from reading seven | One bit removed from reading eight |
| --- | --- |
| $(999997921534913006,46622350)$ | $(999997619874332126,46622360)$ |
| $(4902090893864225,234409156693446032)$ | $(4902090894908631,234409156476878107)$ |
| $(1212672369753559,373990912158596906)$ | $(1212672378065503,373990908938933691)$ |
| $(53117720415,391599931101334712)$ | $(53121837986,391599934537565842)$ |

At the original precisions, the left column raises only the even seventh code by one, and the right column lowers only the odd eighth code by one. Removing the last bit at the corresponding setting gives the same first eight codes as the benchmark radial clock. The five-point lower bound also applies to clocks supported on eligible Riemann zeros. The four-point witnesses use arbitrary positive real heights.

Changing the number of unrestricted heights also changes how much excess band mass is needed for the same twelve codes. A six-point clock achieves $8.47811\times10^{-11}<p(B)-W<8.47812\times10^{-11}$. Its point with $999999999994<\gamma<999999999995$ lies in the gap below the top band. [Six-point clock with exact rational weights](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7248747252)

Enforcing the certified gaps changes the minimum support to seven under $0<p(B)-W<10^{-10}$. In the third and fourth occupied radial intervals above, write $(a_-,a_+)$ and $(b_-,b_+)$ for the certified gaps between the inner ends of the contact enclosures. Emptying one side of either gap already forces a mass cost from the six input cells alone.

| Subinterval with zero mass | Lower bound on $p(B)-(W+10^{-10})$ |
| --- | ---: |
| $(0.0010,a_+)$ | $>2\times10^{-7}$ |
| $(a_-,0.0014)$ | $>7\times10^{-7}$ |
| $(0.0045,b_+)$ | $>3\times10^{-6}$ |
| $(b_-,0.0053)$ | $>1.6\times10^{-5}$ |

For each row, enlarge the corresponding gap by moving one endpoint to the displayed decimal. Use the resulting four gap endpoints $t_i$ in $P(y)=y\prod_{i=1}^4(y-t_i)$ and put $D(y)=\prod_{j=2}^6(1+(j^2-1)y)$. Choose an affine $L$ so that $PL=D$ at the outward enclosure endpoints $e,r$ of the first and last allowed exterior intervals. The quotient $PL/D$ is nonnegative on the remaining bands. The quartic $(PL-D)/((y-e)(r-y))$ has positive Bernstein coefficients on each allowed exterior interval, so $PL/D\ge1$ there. The expansion of $PL/D$ as a constant plus the first six timing kernels gives an upper bound on its expectation by taking the maximizing endpoint of each input cell. Subtracting that bound from one gives the mass bounds in the table.

The two rows for each interior gap require distinct support points because the overlap is a certified gap. Together with the first, second and fifth timing intervals, they force at least seven points. A seven-point clock uses the six contacts and one point at height $2\times10^{18}$. Its band-mass excess is about $9.984\times10^{-11}$ and it reproduces all twelve codes. That upper bound uses a radial top point. Finding a suitable top zero of the original selector remains open. [Seven-point clock and exact weights](https://github.com/the-omega-institute/trureturing-books/commit/43ba7f8fca3bb6b76ccad4993f3f7c5038b02923)

At the exact shifted-center inputs, over $99.931\%$ of the total mass splits into three peaks of roughly $23.44\%$, $37.4\%$, and $39.1\%$. No single zero can hold more than $39.1568\%$ of $p$ or $39.0755\%$ of $\nu$ (nearly halving the $68.6803\%$ cap from two flavor probabilities alone). At or below this scale, the top band forces support on zeros of index at least $106{,}969{,}920{,}543{,}671$ and puts over $23.893\%$ of mass above $\gamma = 1.5 \times 10^{13}$, while a strictly positive residual weight $p(\gamma < 2 \times 10^8) > 2.44066534 \times 10^{-11}$ remains forced at the bottom.

At the same scale, fix the six certified contacts and the seven positive weights of a seven-point clock, with the weights written over $2^{100}$. Vary only the highest point $H$. Throughout the closed interval $[1999999956678899706,\,2000000027725525841]$, all six inputs stay in their 44-bit cells and readings 7 through 12 take their higher codes together. This guaranteed interval has width $71046626135$. As $H$ stays in the top band, the three-band mass is constant and satisfies $0\le p(B)-W<10^{-10}$. If the original cut-9 selector accepts a zero in this interval, taking its height as $H$ realizes all six higher codes on actual zeros with the same weights. Whether the interval contains an eligible zero remains open. [Fixed weights and narrower height window](https://github.com/the-omega-institute/trureturing-books/commit/43ba7f8fca3bb6b76ccad4993f3f7c5038b02923) · [Six contact brackets and mass certificate](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7241561192)

Write $w$ for the top weight and $c_j$ for the other six points' total contribution to reading $j$. The reading $F(j)=c_j+wH^2/(H^2+j^2A^2)$ increases strictly with $H$. It reaches a cell boundary $b\in(c_j,c_j+w)$ at the squared height $H^2=(jA)^2(b-c_j)/(w+c_j-b)$, which decreases with $c_j$. Comparing all reachable cell boundaries using rational contact brackets shows that reading 4 sets the largest lower cutoff and reading 5 sets the smallest upper cutoff. The lower cell boundary is included and the upper one is excluded, so the feasible height interval is closed on the left and open on the right. For the actual contacts, the endpoints lie in $(1999999956678899701,\,1999999956678899706)$ and $(2000000027725525841,\,2000000027725525845)$, respectively. At the left end of the first bracket, the 44-bit code of reading 4 falls by one. At the right end of the second bracket, the 44-bit code of reading 5 rises by one. In both replays, the other eleven readings stay in their prescribed cells.

Fix the common scale and the six half-open 44-bit input cells. The radial relaxation allows support at real heights permitted by the certified gaps of the original cut-9 selector. Let $W\approx0.997486748373$ be the uncapped lower bound on three-band arithmetic mass. Define $g_*(H)$ as the infimum of $p(B)-W$ over clocks in this relaxation with support at heights at most $H$ and readings 7 through 12 all in their higher adjacent dyadic cells. The corresponding depths are $60,57,53,54,52,51$. Reading 11 sets this joint threshold for every $H\ge6.3\times10^{16}$. The uncapped infimum is $g_*(\infty)\approx9.94748494625\times10^{-11}$. The approximation $47028.14043261777\,A^2/(A^2+H^2)$ predicts the extra slack $g_*(H)-g_*(\infty)$ with relative error below $2.53\times10^{-10}$. [Selector gaps and mass certificate](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7241561192) · [Finite-height replay](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7245928902)

The joint timing codes leave substantial latitude in the distribution within an interior band. In the radial coordinate $y=A^2/(A^2+\gamma^2)$, let $(a_-,a_+)$ be the certified gap between the two contact enclosures near $y=0.00121267$, and set $I=(0.0010,a_+)$. The seven-point clock with the six contacts and a top height of $2\times10^{18}$ matches all twelve codes and has $p(I)\approx0.0559274$. Move the smaller-$y$ contact from the outer endpoint of its enclosure a further $2(a_+-a_-)$ toward smaller $y$, set the top node to $y=10^{-22}$, and refit positive weights on the seven nodes. Both of the following clocks preserve the six input cells, the certified gaps and the allowance $0<p(B)-W<10^{-10}$.

| Readings required | $p(I)$ (approx.) | $p(B)-W$ (approx.) |
| --- | ---: | ---: |
| Six inputs | $0.0186423$ | $9.000\times10^{-11}$ |
| Six inputs and all six higher held-out codes | $0.0186425$ | $9.995\times10^{-11}$ |

Thus even the twelve codes permit the mass on this side of the gap to fall to about one third of the original clock's mass there. The two constructed clocks use the same seven radial nodes, with fixed rational weights certified by endpoint evaluation throughout the five retained contact enclosures. Eligibility of the moved node and the top ordinate for the original cut-9 selector remains open. [Original timing clock](https://github.com/the-omega-institute/trureturing-books/commit/43ba7f8fca3bb6b76ccad4993f3f7c5038b02923) · [Exact weights and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7250928201)

At $H=6.3\times10^{16}$, the infimum under the six inputs alone is about $9.982498695\times10^{-11}$, and the joint timing infimum is about $1.993713519\times10^{-10}$. Two earlier clocks on the same seven eligible zeros with a maximum height close to this cap have mass slack below $10^{-10}$ and give the lower code at every stated depth. In the radial relaxation, placing the highest node at the cap and moving the sixth input inward gives seven-point clocks approaching the joint threshold. Whether actual cut-9 zeros can approach that threshold remains open. [Actual-zero witnesses and height thresholds](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244044435)

A single set of weights realizes all six higher codes over a range of top heights. At the same scale, order the six certified contact points by decreasing height and add a point at height $H$ above them. Divide the tabulated numerators by $2^{100}$ to obtain seven positive weights summing to one. For every $H$ in the closed interval $[2\times10^{18}-5\times10^9,\,2\times10^{18}+5\times10^9]$, the six inputs stay in their 44-bit cells and readings 7 through 12 all take their higher codes. [Contact-height brackets](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7241561192) · [Higher codes and height thresholds](https://github.com/the-omega-institute/trureturing-books/issues/1957#issuecomment-7244044435)

| Support point (decreasing height) | Weight numerator |
| --- | ---: |
| Highest point $H$ | 493226662935656816640977096466 |
| Contact 1 | 3185924747830737335925830144 |
| Contact 2 | 70896424975952774426527067490 |
| Contact 3 | 403192688875434022960704606359 |
| Contact 4 | 44446720166282533301362016038 |
| Contact 5 | 252702178467971881536219641600 |
| Contact 6 | 59100635294986947279 |

The kernel $\gamma^2/(\gamma^2+j^2A^2)$ increases with positive height $\gamma$. Evaluating the weighted sums at the lower and upper endpoints of the height brackets therefore encloses each reading using exact rationals. The six inputs clear both boundaries of their cells by more than $4.65\times10^{-25}$, and the six held-out readings clear both boundaries of their higher cells by more than $3.54\times10^{-19}$. The top point and contacts 2 through 5 stay in $B$, so the mass slack $p(B)-W$ is constant in $H$ and satisfies $0\le p(B)-W<10^{-10}$, with more than $1.59\times10^{-13}$ of the budget unused. If the original cut-9 selector accepts a zero in this interval, taking its height as $H$ gives a clock on actual zeros with all six higher codes using the tabulated weights. Whether this interval contains an eligible zero remains open.

::: {.remark #rem-ou-ch12-stiffness-sensitivity title="Neutral-Shell Stiffness Sensitivity and Unmaskable Response Drops"}
The six exact times already pin the mean neutral-shell response $M = \mathbb{E}_p[\eta_\gamma]$ inside $[1.0020816770805,\, 1.0020816771057]$. Perturbing every edge stiffness of $L_\gamma = \sum_e w_e b_e b_e^*$ via $w_e \mapsto w_e \exp(t a_e)$ ($|a_e| \le 1$) and writing $R = (x I + L_\gamma)^{-1}$ yields

$$
-\left.\frac{d\eta_\gamma}{dt}\right|_{t=0} \;=\; \sum_e a_e\, x w_e \|R b_e\|^2.
$$

Because every edge term is nonnegative, the steepest directional derivative is attained by stiffening all edges uniformly: $S = \mathbb{E}_p\sum_{\lambda > 0} x \lambda / (x + \lambda)^2$. Combining seventh-order divided-difference sign checks for $\lambda > 8$, the Weyl shift bound $4\delta$ for the three softened radial spokes ($\delta \le (23/25) 2^{-20}/8462^2$), and the single-mode derivative bound $|\partial_\lambda q_\lambda| \le 1/(6\sqrt{3}\lambda)$ certifies

$$
0.00208104145403 \;<\; S \;<\; 0.00208104148066,
$$

with over $60.6546\%$ from the first band, over $19.6015\%$ from the second, and under $0.205319\%$ from the top band. Even if the system is allowed to **re-optimize a new measure $p'$ freely** on the original support so that all six times remain exact, multiplying every neutral edge stiffness by $1 + \epsilon$ ($\epsilon = 10^{-7}$) forces a pointwise drop via resolvent anti-monotonicity:

$$
\sum_{\lambda > 0}\frac{\epsilon x \lambda}{(x + \lambda)\bigl(x + (1 + \epsilon)\lambda\bigr)}
\;\ge\;
\frac{\epsilon}{1 + \epsilon}\sum_{\lambda > 0}\frac{x \lambda}{(x + \lambda)^2},
$$

which after subtracting the original baseline width forces $M(p, L) - M(p', L') > 1.82 \times 10^{-10}$—weight reshuffling cannot disguise a stiffness shift.
:::

The [nineteen-zero window in Section 3.4](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4) gives a separate test of whether edge stiffness may vary with zero height. Take $A=\gamma_{11431}$. Fix the first two arithmetic readings to those of the uniform law and allow any probability weights $p$ on the window that reproduce both readings. The arithmetic third reading has the fixed code $\lfloor 2^{36}E_p k_3\rfloor=6871704241$. Reading $E_p(\eta k_3)/E_p\eta$ through the neutral shell with unit edge stiffness gives codes from $6871702023$ to $6871702025$. The decrease has a sign determined by the graph. As height increases, $k_3$ increases and the neutral response $\eta$ of a fixed graph decreases, giving a negative covariance.

When each edge keeps one stiffness throughout the window, even allowing the stiffnesses to range over $[1/100,100]$ leaves a downward shift of at least $3.40\times10^{-11}$ by the spectral variance forced by the first two readings. This crosses the lower edge of the arithmetic bin. If stiffnesses may be chosen separately at each height from $[1/t,t]$, the arithmetic code first becomes attainable at $t-1\approx0.000842809$. The weights at first contact are supported on zeros 11425, 11437 and 11438. [Covariance bound and neutral-shell interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262399141)

::: {.figure src="ch12-arithmetic-clock-bands"}
**Three height bands of the shared arithmetic clock and the seventh-reading Gauss–Radau forecast.** Top: log-$\gamma$ layout of the three height bands carrying $> 99.931\%$ combined arithmetic weight—$(3.8\text{–}4.5) \times 10^{10}$ ($\approx 23.44\%$, cyan), $7 \times 10^{10}$ to $10^{11}$ ($\approx 37.4\%$, cyan), and $\ge 10^{12}$ ($\approx 39.1\%$, amber ray). Bottom: the seventh-reading forecast window (width $\approx 2.14 \times 10^{-12}$), the separation between the 35-bit reference code `32071992476` and forced amber forecast code `32071996606`, and a zoom into the single 35-bit forecast bin.
:::

Turning from arithmetic times to the sharpest cross-sector physical hold-out—the **quark $\mathrm{CP}$-violation invariant $J$**—reveals an equally stubborn wall. On the eight-zero three-window witness at $A = 2{,}903{,}600{,}000$ matching the first five arithmetic times, the reference flavor stationary point, and mean $|V_{ub}|^2$ simultaneously, held-out average $J$ drops **$6.0833\%$** below reference. On the successively larger finite lists below, the deficit recurs:

- On an 11-zero list under the same conditions, the relative deficit in average $J$ spans $5.8282\%$ to $7.6012\%$; fixing the sixth-time shift and mean $|V_{cb}|^2$ ($+2 \times 10^{-12}$ above reference) narrows the interval to $6.1691\%$–$6.4132\%$.
- Expanding to 19 zeros with those two quantities still fixed yields $5.5700\%$–$7.0152\%$; adding four high zeros to form the 23-zero list widens the interval to **$[5.5700\%,\, 9.3435\%]$**.
- Dropping all arithmetic-time constraints and allowing free flavor weights over all three-window zeros while fixing exact mean $|V_{ub}|^2$ traps the full-spectrum supremum deficit strictly between $16.56788\%$ and $16.56886\%$ (approx. **$16.568\%$**; fixing $|V_{cb}|^2$ at $+2 \times 10^{-12}$ gives $[4.901\%,\, 9.915\%]$). Even freezing every weight below an arbitrary height cutoff and reweighting only arbitrarily high zeros shifts the overall $\mathrm{CP}$ deficit by more than $0.842824$ percentage points while keeping every band's arithmetic mass, flavor mass, and both transition means identical.

These percentages must be read in two cases. When the mean $|V_{cb}|^2$ and the sixth time are **not** specified, they belong to their respective lists and are not a cost imposed by the common scale: at the same scale $A = 2{,}903{,}600{,}000$, under the same requirement that only the first five arithmetic times, the reference flavour stationary point and the mean $|V_{ub}|^2$ be exact, another set of eight actual three-window zeros carries a strictly positive solution whose relative deficit lies in $(9.3711639,\, 9.3711640) \times 10^{-10}$, less than one part in $64$ million of that of the eight-zero construction above, and whose $|V_{cb}|^2$ offset lies in $(3.35355,\, 3.35356) \times 10^{-20}$. Only one forced contribution has been proved at this scale: for every feasible spectral weight on all three-window zeros the relative deficit exceeds $3.91869 \times 10^{-11}$, a floor that comes from the arithmetic share the first three-window zero, number 8359, must carry: the five times leave at most $3.52 \times 10^{-10}$ of the remaining spectral weight at $(A/\gamma)^2 \ge 0.05$, so the mean of the flavour-side efficiency stays below $1.0021699$; pushing the deficit below $10^{-11}$ requires a common scale above $3{,}777{,}881{,}000$. The infimum of the deficit at this scale is therefore at least $3.91869 \times 10^{-11}$ and below $9.3712 \times 10^{-10}$, the two ends being less than a factor of twenty-four apart. In the witness above the actual contribution of the first zero is only about $0.35\%$ above this floor; the remaining gap is how low the contribution of the rest of the support can go, and whether the infimum is attained on finitely many zeros is undecided ([tightening of both ends](https://github.com/the-omega-institute/trureturing-experiments/blob/0b36cef6275d96681923f529ee4a42d0d7904df9/experiments/ch39-omega-research/replay/%E5%85%B1%E5%90%8C%E5%B0%BA%E5%BA%A62903600000%E4%B8%8A%E4%B8%8D%E6%8C%87%E5%AE%9AVcb%E4%B8%8E%E7%AC%AC%E5%85%AD%E9%A1%B9%E6%97%B6%E7%95%99%E5%87%BACP%E4%BA%8F%E9%A2%9D%E7%9A%84%E4%B8%8B%E7%A1%AE%E7%95%8C%E4%B8%8D%E4%BD%8E%E4%BA%8E%E7%99%BE%E4%BA%BF%E5%88%86%E4%B9%8B%E9%9B%B6%E7%82%B9%E4%B8%89%E4%B9%9D%E4%B8%80%E5%85%AB%E5%85%AD%E4%B9%9D%E4%B8%94%E4%BD%8E%E4%BA%8E%E7%99%BE%E4%BA%BF%E5%88%86%E4%B9%8B%E4%B9%9D%E7%82%B9%E4%B8%89%E4%B8%83%E4%B8%80%E4%BA%8C.md) · [interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/0b36cef6275d96681923f529ee4a42d0d7904df9/experiments/ch39-omega-research/replay/ch39-fixed-scale-cp-deficit-squeeze.py)). When the mean $|V_{cb}|^2$ is **specified** at $2 \times 10^{-12}$ above reference the situation differs: every flavour probability on all three-window zeros that keeps the mean $|V_{ub}|^2$ exact has a deficit above $4.901\%$. The intervals above with those two quantities fixed belong to this case, and what is forced there comes from the specified offset itself, which is an input of the experiment ([lower bound at fixed scale and actual-zero witness](https://github.com/the-omega-institute/trureturing-experiments/blob/c2477265155129b8464bbbb3e351950ba8c328bb/experiments/ch39-omega-research/replay/%E5%85%B1%E5%90%8C%E5%B0%BA%E5%BA%A62903600000%E4%B8%8A%E4%B8%8D%E6%8C%87%E5%AE%9AVcb%E4%B8%8E%E7%AC%AC%E5%85%AD%E9%A1%B9%E6%97%B6%E7%95%99%E5%87%BACP%E4%BA%8F%E9%A2%9D%E7%9A%84%E4%B8%8B%E7%A1%AE%E7%95%8C%E4%BD%8E%E4%BA%8E%E7%99%BE%E4%B8%87%E5%88%86%E4%B9%8B%E9%9B%B6%E7%82%B9%E4%B8%83.md) · [interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/c2477265155129b8464bbbb3e351950ba8c328bb/experiments/ch39-omega-research/replay/ch39-fixed-scale-cp-deficit-window.py)).

The held-out $\mathrm{CP}$ deficit is not independent of the quark transition probabilities. Whenever the mean $|V_{ub}|^2$ is exact, the relative deficit $D$ of any flavour probability on the original three-window zeros and the offset $\Delta C$ of the mean $|V_{cb}|^2$ satisfy $1.91919 \times 10^{10}\,\Delta C < D < 6.38700 \times 10^{10}\,\Delta C$, and both vanish if and only if the flavour probability sits entirely at the reference phase. The supremum of the ratio is determined to within a relative $2 \times 10^{-10}$ and the infimum is bracketed to within a relative $2.6 \times 10^{-5}$; attainability uses the joint equidistribution of the two clocks under the Riemann hypothesis. $\Delta C$ is proportional, to a relative accuracy of $6.3 \times 10^{-6}$, to the second moment of the flavour probability about the reference phase, and $D$ is fixed by the same phase distribution, its ratio to that second moment lying between $581.861$ and $1936.427$. The $6.0833\%$ deficit of the eight-zero construction and its $|V_{cb}|^2$ excess of $1.9025 \times 10^{-12}$ therefore come from one phase distribution: under this premise, removing the $\mathrm{CP}$ deficit and removing the $|V_{cb}|^2$ offset are the same task, and both require concentrating the flavour probability at the reference phase ([ratio law and its sharpness](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/%E4%B8%89%E7%AA%97%E5%91%B3%E6%A6%82%E7%8E%87%E4%B8%8BCP%E4%BA%8F%E9%A2%9D%E4%B8%8EVcb%E5%81%8F%E7%A7%BB%E4%B9%8B%E6%AF%94%E7%9A%84%E5%8F%8C%E4%BE%A7%E7%95%8C.md) · [interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/ch39-three-window-cp-charm-ratio.py)).

::: {.viz src="behrend-unification-lab" preset="clock-bands" height="500"}
**Interactive card: shared arithmetic clock and three-band concentration (`clock-bands`).** Sweep input binary precision across 43, 44, and 288 bits and adjust the per-edge log-stiffness dial $s$ to inspect the three height bands $[3.8, 4.5] \times 10^{10}$, $[7, 10] \times 10^{10}$, and $[10^{12}, \infty)$ around the shifted sixth-time center $(T_1,\dots,T_5,T_6+1.360900010\times 10^{-8})$ ($> 99.915\%$ arithmetic weight under the $2.10\times 10^{-13}$ sixth-time tolerance; $> 99.931\%$ at the exact shifted-center inputs), watch the four-node Gauss–Radau bracket lock $\lfloor 2^{35} F_7 \rfloor = 32071996606$ at 44 bits ($4,130$ cells above reference `32071992476`, 288-bit absolute width $2.140 \times 10^{-12}$), and check the edge-stiffness sensitivity ($\approx 0.00208104$) and held-out $J$ deficit evidence.
:::

## 12.4 Elimination of Naive Weight Selectors and Kernel-Checked Concentration Bounds

Once six arithmetic times crush more than $99.931\%$ of spectral mass into three disjoint non-monotone bands, the central dynamical question becomes unavoidable: **can any simple physical weight rule generate such a distribution without post-hoc calibration?** Rigorous interval certificates eliminate every naive candidate in turn:

| Candidate weight selector | Model setup and constraints | Quantitative exclusion or exact cost |
| --- | --- | --- |
| Power-law $\gamma^{-s}$ times non-increasing efficiency | Four arithmetic times + three windows across all scales (`#8359` weight $< 2.635 \times 10^{-9}$) | Excluded for all $s \ge 1.00001485$; base measure must dip and rise, forcing $> 259\times$ correction to any log-concave density in $\log\gamma$; inverse-square prior requires $> 4.87 \times 10^{14}$ tail-to-low odds boost |
| Gaussian determinants & shell heat traces | Neutral kernel $B \ge 1/128$ ($B \ge 10^6$ with arbitrary magnetic phases); five-charge heat traces | Same-sign power products excluded; opposite-sign balance at $B \ge A$ requires total positive exponent $> 3.20571 \times 10^{27}$; Q4 four-layer polarization gives three-point correction $< 3.857$ vs required $> 259\times$; $\le 24$ heat-trace factors fall short of the $1.95557 \times 10^8$ decade-band gain |
| Gibbs triangle weights $e^{-\beta S_\triangle}$ | Inverse-square prior + six arithmetic times | At most finitely many real $\beta$, all outside $[-12158.64,\, 98714.51]$; all real $\beta$ excluded on the 23-zero list; even band-separate normalization leaves $14.0553\times / 18.8422\times$ internal odds gaps on seven-point spectra |
| Short coherent walks & light-mode counts | 2-step open / 3-step closed; linear five-charge light-mode modulation | Short-walk Born efficiency ratio $< 3.705 \times 10^8$ vs required $2.28327 \times 10^{14}$ (longer closed walks need up to $63$ edges on $22$ indexed zeros); five-charge light-mode count share over 41 arithmetic times must stay $< 7.8 \times 10^{-9}$ |
| Single-shot physical selector vs entropy-minimizing prior | Full-spectrum pass rate / relative entropy to inverse-square prior | Full-spectrum pass rate strictly $< 4.42870 \times 10^{-5}$ (optimal endpoint exceeds all bounded-step dual-clock circuits; on 11 zeros it uniquely recovers the 8-zero $6.08330\%$ deficit in exactly $363$ controlled dual-clock queries for fixed-path superposition, or $243$–$363$ in general); entropy minimization uniquely selects $6.83812\%$ deficit ($\approx 50.08072$ bits per accepted sample; full-spectrum entropy weights require one exact radial spoke plus $b + 154$ and $b + 54$ coordinate bits for $2^{-b}$ log-weight accuracy) |

Even retaining all zeros above any cutoff $H$ under inverse-square weighting inside any fixed shell-phase window of positive Haar measure with Haar-null boundary drives the limiting distribution of $H / \gamma$ to uniform on $[0, 1]$, leaving a limiting two-time error of $3.71810906 \times 10^{-6}$ after optimizing scale; at unit scale $a = 1$, the five-charge three-light-mode support cannot match even the first arithmetic time alone ($> 32.092\%$ must sit outside it, rising past $87.818\%$ for the first $40$ times).

::: {.remark #rem-ou-ch12-windowed-rate title="A Whole-Spectrum Benchmark and the Windowed Rate Gap"}
**Argument (`ARGUED`).** Let $A_W(t)$ count the positive zeros through height $t$ in the fixed phase window $W$, with multiplicity. Suppose $c>0$, $b_H\ge0$, and

$$
\begin{aligned}
m(t)&=t\left(\log\frac{t}{2\pi}-1\right),\\
A_W(t)&=c\,m(t)+R_W(t),\\
|R_W(t)|&\le b_Ht\quad(t\ge H).
\end{aligned}
$$

Set $L_x=1+\log(x/(2\pi))$, and define the strict tail sum with multiplicity by $S_W(x)=\sum_{\gamma>x,\,W}\gamma^{-2}$. For $x\ge H$, partial summation gives

$$
\begin{aligned}
S_W(x)&=-\frac{A_W(x)}{x^2}+2\int_x^\infty\frac{A_W(t)}{t^3}\,dt\\
      &=\frac{c}{x}(L_x+\delta_x),\\
|\delta_x|&\le E:=\frac{3b_H}{c}.
\end{aligned}
$$

To minimize the tail mass, place as much mass as possible at the cutoff and delay the next increase in the count as long as the lower bound permits. For $H\ge2\pi$ write $a=b_H/c$ and $A_\pm(t)=c\,m(t)\pm b_Ht$. Let $X\ge H$ solve $A_-(X)=A_+(H)$ on the increasing branch of $A_-$. This crossing exists because $A_-(H)\le A_+(H)$ and $A_+(H)\ge0$. Monotonicity gives $A_W(t)-A_W(H)\ge[A_-(t)-A_+(H)]_+$, where $[v]_+=\max(v,0)$. Integrating this count increment in the strict tail gives

$$
S_W(H)\ge 2\int_X^\infty\frac{A_-(t)-A_+(H)}{t^3}\,dt
=\frac{c}{X}(L_X-a),\qquad M_H:=\frac{H}{X}(L_X-a)>0.
$$

Indeed $L_X-a=2+A_+(H)/(cX)$. This lower bound is attained among positive measures subject only to the two counting bounds on $[H,\infty)$. Put an atom of mass $A_+(H)$ at $H$, keep the count constant through $X$, then follow $A_-$. The increasing upper bound $A_+$ admits this construction, and the strict tail excludes the atom at the cutoff.

When $a<L_H$ one can also bound the mass without solving for $X$. Keep only $t\ge qH$ in the integral of the count increment, where $q=(L_H+a)/(L_H-a)$, and bound the increment below by $A_-(t)-A_+(H)$. Integration gives

$$
\frac{HS_W(H)}{c}\ge
\frac{(L_H-a)^2}{L_H+a}+\frac{2(q\log q-q+1)}{q^2}
\ge\frac{(L_H-a)^2}{L_H+a}.
$$

Weight the ordinates above $H$ by $\gamma^{-2}$. Their strict distribution function is $Q_H(s)=\Pr(H/\gamma<s)=S_W(H/s)/S_W(H)$ for $0<s\le1$. The smooth count $c\,m$ gives $P_H(s)=s+s\log(1/s)/L_H$. Set both functions to zero at $s=0$. The numerator and denominator share the tail above $H/s$, so we can combine their counting errors before taking absolute values. Write $p=P_H(s)$ and $r(y)=R_W(H/y)/(cH/y)$, so $|r|\le a$. Substitution of $y=H/t$ in the partial summation formula gives

$$
\begin{aligned}
(L_H+\delta_H)(Q_H(s)-p)
={}&p\,r(1)-s\,r(s)\\
&+2(1-p)\int_0^s r(y)\,dy-2p\int_s^1 r(y)\,dy .
\end{aligned}
$$

Since $0\le p\le1$, the absolute value on the right is at most $a(3s+3p-4sp)$. The factor in parentheses equals $9/4+(p-s)^2-(p+s-3/2)^2$, and $0\le p-s\le1/(eL_H)$. Let $D_H$ be the Kolmogorov distance of the weighted law from uniform. The strict and inclusive distribution functions have the same supremum distance to a continuous function, and $\sup_s(P_H(s)-s)=1/(eL_H)$. Thus

$$
\left|D_H-\frac{1}{eL_H}\right|
\le\|Q_H-P_H\|_\infty
\le\frac{a}{M_H}\left(\frac94+\frac{1}{e^2L_H^2}\right).
$$

For $L_H>3a$ one may use the simpler denominator $L_H-3a$. Among positive measures subject only to the two counting bounds, $9/4$ is the sharp leading coefficient of $a/L_H$. Fix $a>0$ and $s=3/4$. Place mass $A_+(H)$ at $H$, hold the count constant until the crossing $X$ above, then follow $A_-$ until $(1+1/L_H)H/s$, where the count jumps to $A_+$ and follows it thereafter. Since $A_-'(t)\ge c(L_H-1-a)$, at sufficiently large $H$ we have $0\le X/H-1\le2a/(L_H-1-a)$. Thus $r(1)=a$ and $r(s)=-a$. As $H\to\infty$, $r(y)$ tends pointwise to $a$ on $(0,s)$ and to $-a$ on $(s,1)$. In the integral identity, $p\to s$ and $|\delta_H|\le3a$, giving $L_H(Q_H(s)-p)/a\to6s-4s^2=9/4$. This construction allows mass at freely chosen heights. [A single measure attaining the leading coefficient, exact bounds at a fixed threshold, and numerical replay](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7252998454)

**Plateaus caused by the fixed Haar gate (hand derivation).** The [rejected intervals of Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) also give lower bounds. Put $P=2\pi/\theta_{200}$. For each fixed $0<\ell<P$ and every sufficiently large cutoff $H$, a closed interval $[h,h+\ell]$ containing no accepted ordinate begins within a bounded time after $H$. The bound depends only on $\ell$. The count $A_W$ is constant there, so $R_W$ drops by $c\int_h^{h+\ell}\log(t/(2\pi))\,dt$. At one endpoint its absolute value is at least half this drop. Take $H=X$, so that both endpoints eventually lie in $[X,2X]$, and let $\ell\uparrow P$ to obtain

$$
\liminf_{X\to\infty}\frac{\sup_{X\le t\le2X}|R_W(t)|}{\log X}
\ge \frac{P}{8\pi^2}.
$$

Across the same interval $Q_H$ is constant on $[H/(h+\ell),H/h]$, while $P_H'(s)\ge1-1/L_H$. The two endpoint errors differ by at least $(1-1/L_H)H\ell/[h(h+\ell)]$. Since $h=H+O_\ell(1)$, half this difference gives the liminf below. Choosing cutoffs $H=h$ gives zero error at the right endpoint $s=1$, so the full difference contributes to the limsup.

$$
\liminf_{H\to\infty}H\|Q_H-P_H\|_\infty\ge P/2,\qquad
\limsup_{H\to\infty}H\|Q_H-P_H\|_\infty\ge P .
$$

For example, at $H=7980$ the gate rejects every ordinate through $7992$. Thus $Q_H(665/666)=1$, exceeding the smooth prediction by more than $0.00131733$. These plateau bounds hold unconditionally. [Derivation and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7253350170)

Sampling height uniformly on $[H,2H]$ detects fluctuations beyond those visible on a single plateau. Let $\sigma_H$ be the standard deviation of $R_W(t)$ under this real-height distribution, subtracting the mean separately on each interval. For the strict Chapter 2 gate at its original phase origin, with positive zeros counted with multiplicity, a hand derivation gives

$$
\liminf_{H\to\infty}\frac{\sigma_H}{\log H}>1.27625239,\qquad
\liminf_{H\to\infty}H\|Q_H-P_H\|_\infty>50.38442484 .
$$

Why does a fluctuation survive centering? Take the phases of the two squared sines, the absolute sine, and the threshold in that order, all in radians. Let $\omega$ be the phase velocity, $B_h=\int_W e^{-\mathrm i h\cdot x}\,d\mu(x)$ the Haar coefficient of the window at integer mode $h$, and $\lambda_h=h\cdot\omega$. Equidistribution of the zero phases gives the modulated count $e^{-\mathrm i\lambda_h t}\,dA_W(t)$ leading mean density $B_h\log H/(2\pi)$ on each fixed interval of rescaled heights. Smoothly taper both endpoints and integrate by parts. Passing from the count measure to its centered cumulative remainder introduces a factor $1/(\mathrm i\lambda_h)$. For example, $h=(-78,42,32,18)$ has absolute frequency below $2.918\times10^{-6}$ and contributes an amplitude $|B_h|/(2\pi|\lambda_h|)$ above $0.49719$. Distinct frequencies become orthogonal under real-height averaging. Projecting onto five modes and their conjugates, then letting the taper approach the interval indicator, gives the standard-deviation lower bound with coefficient $C=(2\sum_h |B_h/(2\pi\lambda_h)|^2)^{1/2}$.

The same projection applies to the strict tail. Since $c=1/(4\pi^2)$ and $S_W(H)\sim c\log H/H$, the derivative measure of $H Q_H(H/t)$ at $y=t/H$ multiplies each mode by the additional factor $-y^{-2}/c$. The smooth reference term has zero limit at every nonzero frequency. On $1<y<1+\eta$ for fixed $\eta>0$, the supremum dominates the root mean square. Averaging $y^{-2}$ on this interval gives $1/(1+\eta)$, hence a lower coefficient $C/[c(1+\eta)]$. Letting $\eta\downarrow0$ proves the second bound even on every fixed left neighborhood of $s=1$. Both estimates are unconditional asymptotic bounds. Whether the fixed gate has an all-height counting remainder of $o(T)$ remains open. [Projection argument, five interval bounds, and independent quadrature](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7256187960)

**First-order bias averaged over cutoff heights (`ARGUED`).** The linear counting remainder for the fixed Chapter 2 Haar window, derived below, supplies a constant $E$ with $|\delta_x|\le E$ for all sufficiently large $x$. Choose $X>1$ so this bound holds for $x\ge X$ and $L_X>E$. Write $\langle g\rangle_X=(\log X)^{-1}\int_X^{X^2}g(H)\,dH/H$. For $0<s\le1$ put $u=\log(1/s)$. The ratio of tail masses gives the identity

$$
(L_H+\delta_H)(Q_H(s)-s)=s(u+\delta_{H/s}-\delta_H).
$$

In the $\log H$ coordinate, the integration intervals for $\delta_{H/s}$ and $\delta_H$ are translates by $u$. Their difference leaves two end intervals of length at most $u$. Thus the averaged difference contributes at most $2Esu/\log X$. Removing $\delta_H$ from the left costs at most $E(su+2sE)/(L_X-E)$. Since $su\le1/e$,

$$
\sup_{0<s\le1}\left|\left\langle L_H(Q_H(s)-s)\right\rangle_X-s\log(1/s)\right|
\le \frac{2E}{e\log X}+\frac{E(1/e+2E)}{L_X-E}.
$$

Taking $s=e^{-1}$ gives $\limsup_{H\to\infty}L_HD_H\ge1/e$, so the window's $O(1/\log H)$ rate is sharp in order. For the unfiltered spectrum, the [cumulative zero-count bound](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) gives an $O((\log t)^2)$ remainder. Hence $\sup_{x\ge H}|\delta_x|\to0$ and the same identity gives $L_HD_H\to1/e$ for individual cutoffs.

The unit-scale reading $K_H=\mathbb E_H[(1+(H/\gamma)^2)^{-1}]$ also retains a signed bias. With $f(s)=(1+s^2)^{-1}$, integration by parts gives $K_H-\pi/4=\int_0^1(-f'(s))(Q_H(s)-s)\,ds$. Since $f(0)-f(1)=1/2$, the average $\langle L_H(K_H-\pi/4)\rangle_X$ differs from the following coefficient by at most half the uniform bound above.

$$
\int_0^1(-f'(s))s\log(1/s)\,ds
=\int_0^1\frac{-\log s-1}{1+s^2}\,ds
=G-\frac{\pi}{4},
$$

where $G=\sum_{k\ge0}(-1)^k/(2k+1)^2$ is Catalan's constant. This coefficient also bounds $\limsup_{H\to\infty}L_H(K_H-\pi/4)$ from below. [Geometric cutoffs and a counterexample for the pointwise coefficient](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7240605519)

**Recovering the first-order distribution from the unit-scale clock (`ARGUED`).** If $L_H(K_H-\pi/4)$ converges through all real cutoff heights $H\to\infty$, the logarithmic average above fixes its limit at $C=G-\pi/4$. This one reading as a function of height also determines the first-order bias at every radial threshold. Write $p(s)=s\log(1/s)$ with $p(0)=0$, and take $a=E/L_X<1$. The largest clock and distribution errors over all $H\ge X$ satisfy

$$
\begin{aligned}
\eta_X&=\sup_{H\ge X}|L_H(K_H-\pi/4)-C|,\\
\Delta_X&=\sup_{H\ge X,\,0\le s\le1}|L_H(Q_H(s)-s)-p(s)|,\\
\eta_X&\le \Delta_X/2,\qquad
(1-a)\Delta_X\le \frac{2(1+a)}{C}\eta_X+(2+1/e)a .
\end{aligned}
$$

The first bound follows by integrating against $-f'$. The reverse bound uses readings at different heights. Put $y=\log H$ and $g(y)=\delta_H$. Substitute $s=e^{-u}$ in the tail-mass identity and integrate against $-f'$. The resulting kernel $k(u)=2e^{-3u}/(1+e^{-2u})^2$ has first moment $C$. The weighted difference $r(y)=\int_0^\infty k(u)(g(y+u)-g(y))\,du$ equals $(L_H+\delta_H)(K_H-\pi/4)-C$, so $\|r\|_\infty\le(1+a)\eta_X+aC$ on $y\ge\log X$.

Write $B(u)=\int_u^\infty k(v)\,dv$. Since $(\log k)'\le-1$, we have $B\le k$, and $\int_0^\infty B=C$. With $J(y)=\int_0^\infty B(u)g(y+u)\,du$, exchanging integrals gives $J(y+h)-J(y)=\int_y^{y+h}r(t)\,dt$, including at jumps. Subtract the defining equations for $r$ at two points a distance $h\ge0$ apart and split the kernel into $k-B$ and $B$. The first part is nonnegative with mass $\int_0^\infty k-C$. The second gives the increment of $J$. Taking suprema and moving the first term to the left gives $C\sup_y|g(y+h)-g(y)|\le(h+2)\|r\|_\infty$. Substitute this in the tail ratio and use $e^{-h}(h+2)\le2$ and $p(s)\le1/e$ to obtain the reverse bound.

For fixed $E$, we have $a\to0$ as $X\to\infty$. Thus pointwise convergence of the scaled clock bias through all cutoffs is equivalent to uniform convergence of the scaled distribution bias to $p(s)$, in which case $L_HD_H\to1/e$. Establishing this pointwise limit for the actual Haar window remains open. At a single cutoff, adding an atom whose kernel value equals the old mean preserves the reading and introduces a jump in the distribution. [Cutoff estimate and reproducible one-cutoff example](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7244192850)

For all positive zeros without phase filtering, the counting estimate of Hasanalizade, Shen, and Wong gives for $t\ge e$

$$
\begin{aligned}
\left|N(t)-\frac{m(t)}{2\pi}\right|&\le B(t),\\
B(t)&=0.1038\log t\\
&+0.2573\log\log t+9.3675.
\end{aligned}
$$

Since $B(t)/t$ decreases on this range, take $c=1/(2\pi)$ and $b_H=B(H)/H$. At $H=10^6$, the whole-spectrum benchmark yields

$$
0.02833468<D_H<0.02835970.
$$

This benchmark uses the full spectrum. Under RH, the fixed Haar window has $b_H=4.65$ for every $H\ge1$, giving $a=4\pi^2 b_H=18.60\pi^2$ (PROVED / CERT). Its strict tail is at least one sixth of $cL_H/H$ when $L_H\ge2a=37.20\pi^2$, and one third when $L_H\ge3a=55.80\pi^2$. The absolute-error envelope is positive for $H>H_{\mathrm{env}}=2\pi\exp(55.80\pi^2-1)$, and $cm(T)>b_HT$ for $T>T_{\min}=2\pi\exp(18.60\pi^2+1)$. [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) · [Hasanalizade, Shen, and Wong, Corollary 1.2](https://doi.org/10.1016/j.jnt.2021.06.032) · [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

**Cutoff certificate for the three-window inverse-square prior (manual derivation, ARGUED).** Give the fixed-cutoff-$9$ three-window candidates arithmetic weights proportional to $\gamma^{-2}$. The whole-spectrum count above gives $N(9900)>9\,000$, so candidate zero #8359 lies below height $10^4$. Keeping that zero gives an unnormalized retained mass greater than $10^{-8}$. [Comparison of the three-window candidates in Chapter 7](ch07-chiral-three-generations.md#ex-ou-ch07-cutoff-comparison)

For $H\ge e$, partial summation with the counting bound above gives the following upper bound on the strict whole-spectrum tail.

$$
\sum_{\gamma>H}\gamma^{-2}
\le \frac{1+\log(H/(2\pi))}{2\pi H}+\frac{3B(H)}{H^2}.
$$

The same upper bound applies to the inverse-square tail of any three-window subset. At $H=10^{12}$, the right-hand side is below $4.6\times10^{-12}$. For $0<A\le3\times10^9$, the factor in Section 12.1 satisfies $U_H<1.001$. After neutral-shell reweighting, the ratio of discarded to retained mass is therefore below $4.6\times10^{-4}\cdot1.001<1/2000$. Truncating by height and renormalizing changes every reading with $j\ge1$ by less than $1/2000$.

The same comparison rules out matching the first reference reading with this prior at large scales. For $A\ge2.85\times10^9$, take $H=2A/3\ge1.9\times10^9$. The whole-spectrum tail bound is already below $2\times10^{-9}$ at height $1.9\times10^9$. Here $U_H=203/41<5$, so the discarded reweighted mass is below $10^{-8}$ and thus below the retained mass. The resolvent kernel on the retained part is at most $4/13$, and on the tail it is at most $1$. The first reweighted reading is therefore below $17/26$. Under classical RH, the whole-spectrum representation in Section 12.1 writes $T_1$ as a weighted average of $\gamma^2/(\gamma^2+1)$. Since $\gamma_1>2$, this gives $T_1>4/5$. The cutoff certificate and the upper bound on the weighted reading use the unconditional zero count and the prescribed weights. RH enters in the final comparison with the reference reading.

**The windowed reading at $H=100$ (`CERT / ARGUED`).** Write $s=H/\gamma$. A uniform $s$ gives the unit-scale kernel $(1+s^2)^{-1}$ a mean of $\pi/4$. For the actual phase window of Chapter 2, interval arithmetic and the full-spectrum tail estimate give

$$
\begin{aligned}
0.82156&<\mathbb E[(1+s^2)^{-1}]<0.84426,\\
0.16298&<D_{100}<0.22373.
\end{aligned}
$$

Take $T=10000$. Of the $10113$ positive zeros in $(100,T]$, exactly $1635$ pass the window test, with total inverse-square weight $P=0.000916843379\ldots$. Partial summation over the full spectrum bounds the accepted mass $r$ above $T$ by $U=L_T/(2\pi T)+3B(T)/T^2<0.000133579$. For $s\ge H/T$, let $C$ be the finite mass accumulated on either side of a jump. The full distribution function on that side is $(C+r)/(P+r)$, increasing in $r$. Checking both sides of each jump bounds the largest deviation from the line $s$ on this interval. Below $H/T$ the deviation is at most $\max(H/T,U/(P+U))$. On the omitted tail the unit-scale kernel exceeds every value in the finite sum and is at most $1$. Thus if $J$ sums $(\gamma^2+H^2)^{-1}$ over the accepted finite segment, the full reading lies between $J/P$ and $(J+U)/(P+U)$. [Zero enclosures, window tests and numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234614928)

The same finite-height data also test the three-band concentration. Let $\pi_{100}$ be the normalized inverse-square law on accepted zeros above $100$. Its unnormalized mass is at least $P>0.00091684$. Take $X=3.8\times10^{10}-1$, strictly below every height in the three bands. The whole-spectrum tail bound above gives

$$
\pi_{100}(B)\le\frac{L_X/(2\pi X)+3B(X)/X^2}{0.00091684}<1.075\times10^{-7}.
$$

Here $B(X)$ in the numerator denotes the whole-spectrum counting error bound. At the baseline scale this selector therefore fails the requirement $p(B)>0.9974866$ imposed by the six 44-bit input cells. [Finite-height mass calculation](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7237879270)
:::

**A linear counting remainder for the fixed Haar window under RH (`ARGUED`).** Count positive zeros with multiplicity. For the four-phase window of Chapter 2, $A_W(T)=c\,m(T)+O(T)$. Write $F$ for the acceptance threshold on the torus. The boundary of $W$ lies in the seam $u=0$ and the graph $u=F$. The function $F$ is Lipschitz, so the $\eta$-neighborhood of the boundary has volume $O(\eta)$. Set $K=\lfloor\log T/12000\rfloor$. The periodic trigonometric approximation of Colzani, Gigante, and Travaglini gives $P_K^-\le\mathbf1_W\le P_K^+$ with frequency support $\|k\|_\infty\le K$. The pointwise error decays rapidly in $K\,\operatorname{dist}(x,\partial W)$, giving an $L^1$ error of $O(K^{-1})$ and an $L^2$ error of $O(K^{-1/2})$ for each polynomial. For $M\ge2$, apply the same approximation with degree less than $M$ to the Fourier tail of $\mathbf1_W$. Parseval's identity then gives an $\ell^2$ coefficient norm of $O(M^{-1/2})$ for either $P=P_K^\pm$ on each dyadic shell $M\le\|k\|_\infty<2M$ with $M\le K$. For $M=1$ use $\|P\|_2=O(1)$. [Periodic approximation, Corollary 7](https://arxiv.org/abs/1001.0948)

Let $a=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244},\theta_{12},\theta_{200})$ and put $\lambda_k=k\cdot a$. The multiplicative independence check of Chapter 1 gives $e^{i\lambda_k}\ne1$ for $k\ne0$. The five chord rotations lie in a multiquadratic field of degree at most $32$, and multiplying each rotation or its inverse by $1734$ gives an algebraic integer. Take the norm of $1734^{6\|k\|_\infty}(e^{i\lambda_k}-1)$. The conjugates of the rotations are on the unit circle, so

$$
|\lambda_k|\ge |e^{i\lambda_k}-1|\ge 2^{-31}1734^{-192\|k\|_\infty}.
$$

Apply this to differences of modes. Distinct real frequencies in the cube $\|k\|_\infty\le K$ have spacing greater than $2T^{-1/3}$ for sufficiently large $T$. By conjugation it suffices to take $\lambda_k>0$. Under RH the uniform Landau formula at $x=e^{\lambda_k}$, divided by $\sqrt{x}$, gives the phase sum. For the nearest prime power $n$ to $x$ and the von Mangoldt function $\Lambda$, the main term is bounded by a constant times $\Lambda(n)e^{-\lambda_k/2}\min(T,2/|\lambda_k-\log n|)$, using $T$ at equality. Comparison with a nearby power of two gives $n\le2x$. Thus $\Lambda(n)e^{-\lambda_k/2}\le\log(2x)/\sqrt{x}=O(1)$, and the terms at distance at least $T^{-1/3}$ from the logarithm of their nearest prime power are $O(T^{1/3})$. The remaining errors are $O\bigl(\sqrt{x}\log^2(Tx)+\log T/(\sqrt{x}\lambda_k)\bigr)$. There are $O(K^4)$ modes and $\|P\|_2=O(1)$, so the errors and the main terms away from the prime powers sum to $o(T)$ after weighting by the Fourier coefficients. [Uniform Landau formula, Lemma 1](https://arxiv.org/abs/math/0405459) · [Equation (1.6)](https://arxiv.org/abs/0805.2745)

Among modes within $T^{-1/3}$ of the logarithm of their nearest prime power, each prime power matches at most one positive frequency. Fix a dyadic shell $M$ and an interval $j\le\lambda_k<j+1$. The group has at most $O(\min(e^j,M^4))$ terms. Each main term divided by $T$ is $O((j+1)e^{-j/2})$. By Cauchy–Schwarz, the group's weighted contribution divided by $T$ is

$$
O\bigl(M^{-1/2}(j+1)\min(1,M^2 e^{-j/2})\bigr).
$$

Summing over $j\ge0$ gives $O(M^{-1/2}(1+\log M)^2)$, which is summable over dyadic $M$. The two bracketing polynomials thus give the same leading term $\mu(W)N(T)$. The error from their constant terms is $O(N(T)/K)=O(T)$. Substituting the unfiltered counting main term gives the stated window remainder. The preceding partial summation formula yields $D_H=O(1/\log H)$. For every shared-clock kernel $f_v(s)=(1+v^2s^2)^{-1}$ the readout error is consequently bounded by $O(1/\log H)\,v^2/(1+v^2)$, with a constant uniform in $v$.

**An unconditional linear remainder for the fixed Haar window (`ARGUED`).** Put $L=\log T$ and take $n=\lfloor\kappa L\rfloor$ for a sufficiently small fixed $\kappa>0$. Convolution of the width-$1/n$ boundary neighborhood with a nonnegative bandlimited kernel gives a boundary polynomial $0\le B\le1$ with $\int B=O(1/n)$. Smooth the window indicator with a faster-decaying kernel and add or subtract a constant multiple of $B$ to obtain bracketing polynomials $P^\pm$. Under an imaginary shift $y$ in the phase velocity direction $b=a/(2\pi)$, the second derivatives of all three polynomials are $O(n^2e^{Cn|y|}B)$, with $B$ evaluated on the real torus. For the smoothed indicator, subtract the window indicator at the real point inside the derivative convolution. The remaining displacements must be large enough to reach the boundary. [Construction of the boundary weight and kernels](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7233283092)

This bandwidth calls for a density estimate for zeros away from the critical line weighted by $B$. For each height interval $[X,2X]$, choose a short Dirichlet polynomial $M$ so the earliest coefficients of $\zeta M$ vanish after the constant term. First estimate the ordinary mean square of $\zeta M-1$. A smooth approximate functional equation for the product reduces the effect of each nonzero clock frequency to comparisons with logarithms of reduced rationals. Baker's bound for linear forms in logarithms with algebraic coefficients excludes near matches at low rational height. Group the remaining ratios by numerator and denominator size and use their spacing. Green's identity with the boundary weight passes the mean-square estimate to the zeros, yielding

$$
\sum_{0<\gamma\le T,\,\lvert\beta-1/2\rvert\ge u} B(b\gamma)\ll T e^{-c_1uL}\qquad (u\ge 2/L)
$$

with multiplicities and a fixed $c_1>0$. [Chen An, *A generalization of Graham’s estimate on the Barban–Vehov problem* (2022), Eq. (1.1)](https://arxiv.org/abs/2206.10104v1) · [Aleksander Simonič, *Explicit zero density estimate for the Riemann zeta-function near the critical line* (2019), Theorem 7](https://arxiv.org/abs/1910.08274v2) · [Alan Baker, *A sharpening of the bounds for linear forms in logarithms* (1972), p. 117](https://doi.org/10.4064/aa-21-1-117-129) · [Derivation of the weighted mean-square and density bounds](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [Dyadic cutoff and source details](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234728563)

The Landau sum of each polynomial evaluated at $\gamma-i(\beta-1/2)$ is $N(T)$ times its torus mean, with an $O(T)$ error. Pairing symmetric zeros at each height cancels the first-order change on returning to the real axis. In $|\beta-1/2|\le2/L$, a small enough $\kappa$ bounds the second-order error by $\frac14\sum B(b\gamma)$. Outside that strip, partial summation against the weighted exponential tail gives $O(Tn^2/L^2)=O(T)$. Apply this estimate to $B$ and absorb the near-line error to obtain $\sum B(b\gamma)=O(T)$. The polynomials $P^\pm$ then bracket the real window count and give

$$
A_W(T)=\mu(W)N(T)+O(T).
$$

Partial summation gives an $O(1/x)$ error in the inverse-square tail $S_W(x)$, and the normalized tail law has Kolmogorov distance $D_H=O(1/\log H)$. For each shared-clock kernel $f_v$, the readout error is $O(1/\log H)\,v^2/(1+v^2)$, with a constant uniform in $v$.

For shrinking windows on the two-clock torus, retaining the boundary weight's mean and excluding near matches with small prime powers gives a counting asymptotic when the radius satisfies $r(T)\log T\to\infty$. [Derivation for shrinking two-clock windows](appendix-c.md#sec-ou-appc-shrinking-windows)

::: {.problem #prob-ou-ch12-windowed-haar-rate title="Explicit Remainders for a Fixed Haar Phase Window"}
Let $W$ be the fixed Haar acceptance region in Chapter 2, whose boundary has Haar measure zero. Set $c=\mu(W)/(2\pi)$ for normalized Haar measure $\mu$. Determine which starting heights $H\ge2\pi$ admit a checkable constant $b_H$ satisfying $3b_H/c<L_H$ and, with $m(t)$ as above,

$$
|A_W(t)-c\,m(t)|\le b_Ht
\qquad\text{for all }t\ge H
$$

For those heights, give such a constant and substitute it into the shared-clock error formula. The first accepted zero is $\gamma_8=43.32707328\ldots$. For $H<\gamma_8$, take $t$ up to $\gamma_8$ from below, where $A_W(t)=0$. This gives $b_H/c\ge\log(\gamma_8/(2\pi))-1$, so the strict condition $3b_H/c<L_H$ requires $H>\gamma_8^3/((2\pi)^2e^4)=37.73465613\ldots$. At $H=100$, the supremum of the normalized counting error $|A_W(t)-c\,m(t)|/t$ on $[100,10000]$ is $0.0205536595\ldots$, approached from below in height at zero 93. Is its supremum on $t>10000$ also strictly below $cL_{100}/3=0.0318088831\ldots$?
:::

**Limits of fixed-mode convergence (`ARGUED`).** Two constructed height sequences separate the counting assumptions for this acceptance region. Begin with the integer quantiles of the unfiltered main term. Integrating the centered counting error on each quantile interval gives $O(T/\log T)$ for each fixed nonzero Fourier mode. Then choose a small smooth patch of the acceptance boundary transverse to the phase flow. Continuous torus equidistribution gives a number of crossings proportional to the length of each sufficiently large dyadic height interval. At each crossing, use a strictly increasing local time change to move heights from a short interval just outside the region into it. The displacements and interval lengths are of order $(\log T)^{-3/4}$.

The total count still has an $O(\log T)$ remainder, and each fixed Fourier mode changes by only $O(T/\sqrt{\log T})$. At dyadic cutoffs the two window counts differ by at least a constant times $T(\log T)^{1/4}$. Thus an $o(T)$ bound for each fixed mode together with the total count still leaves room for a window remainder larger than $O(T)$. [Construction by quantiles and transverse crossings](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7232488702) · [Strictly increasing local shift](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7232557747)

Beneath every exclusion beat two universal Fourier-and-variance concentration theorems formally frozen inside the Lean 4 kernel. The first bounds nonnegative cyclic band weights above by a positive Fejér Fourier average, quantifying why narrow-band concentration inevitably pumps high-frequency Fourier energy:

::: {.theorem #thm-ou-ch12-cyclic-fejer-band title="Positive Fourier Upper Bound for Cyclic Fejér Bands" lean="D5/S3/Fourier/Concentration/CyclicFejerBand.band_le_positive_fourier"}
Let $q \ge 1$ be a modulus, let $H, N \in \mathbb{N}$ satisfy $H < N$, and let $M : \mathbb{Z} / q\mathbb{Z} \to \mathbb{R}$ be nonnegative ($M(r) \ge 0$ for all $r$). Write $R_H \subseteq \mathbb{Z} / q\mathbb{Z}$ for the residue classes of $[-H, H] \bmod q$, and define the prefix character sum and discrete Fourier transform

$$
B_N(k) \;=\; \sum_{j=0}^{N-1} \chi_k(j),
\qquad
\widehat{M}(k) \;=\; \sum_{r \in \mathbb{Z} / q\mathbb{Z}} M(r)\, \chi_k(-r).
$$

Then the total band weight over $R_H$ satisfies

$$
(N - H)\sum_{r \in R_H} M(r) + H M(0)
\;\le\;
\frac{1}{q}\sum_{k \in \mathbb{Z} / q\mathbb{Z}} |B_N(k)|^2 \operatorname{Re}\widehat{M}(k).
$$

:::

::: proof
For each integer shift $h \in [-H, H]$ and each $0 \le j < N - H$, shifting either the first or second coordinate of $(j, j)$ by $|h|$ according to the sign of $h$ yields at least $N - H$ ordered pairs in $[0, N - 1]^2$ whose difference equals $h \bmod q$. For $h = 0$, all $N$ diagonal pairs contribute, accounting for the extra term $H M(0)$. Since $M \ge 0$, summing $M(j_1 - j_2 \bmod q)$ over all $(j_1, j_2) \in [0, N - 1]^2$ bounds the left-hand side from above. Applying discrete Fourier inversion on $\mathbb{Z} / q\mathbb{Z}$ factorizes the double coordinate sum into $B_N(k)\overline{B_N(k)} = |B_N(k)|^2$; taking real parts preserves the real sum and yields the stated inequality. The full proof is checked by the Lean kernel.
:::

The second theorem sets the complementary floor: for any finite nonnegative weight distribution of positive total mass, its $p$-fold convolution cannot suppress near-collision mass inside band width $\eta > 0$ below an explicit variance floor.

::: {.theorem #thm-ou-ch12-collision-variance title="Variance Lower Bound for Finite Tail Collision Mass" lean="D5/S3/Fourier/Concentration/FiniteCollisionVariance.tailCollisionMass_lower_variance"}
Let $J$ be a finite index set, let $g : J \to \mathbb{R}$ be frequencies, and let $w : J \to \mathbb{R}$ satisfy $w_j \ge 0$ for all $j \in J$ with strictly positive total mass $W = \sum_{j \in J} w_j > 0$. Define the weighted mean and variance

$$
\mu \;=\; \frac{1}{W}\sum_{j \in J} w_j g_j,
\qquad
V \;=\; \frac{1}{W}\sum_{j \in J} w_j (g_j - \mu)^2.
$$

For every positive integer $p > 0$ and band width $\eta > 0$, set $G_m = \sum_{j \in J} m_j g_j$ and $c_m = \binom{p}{m} \prod_{j \in J} w_j^{m_j}$ over multi-indices $m$ of total degree $p$, and define the tail collision mass $E_p(\eta) = \sum_{|G_m - G_n| \le \eta} c_m c_n$. Then

$$
\frac{9}{16} W^{2p}
\;\le\;
\left(1 + \frac{4\sqrt{p V}}{\eta}\right) E_p(\eta).
$$

:::

::: proof
Shifting every frequency by $g_j \mapsto g_j - \mu$ translates each $G_m$ by $-p\mu$, preserving all pairwise distances $|G_m - G_n|$ and hence $E_p(\eta)$. Evaluating the exponential sum $A(t) = \sum_{j \in J} w_j e^{(g_j - \mu) t}$ at $t = 0$ gives $A(0) = W$, $A'(0) = 0$, and $A''(0) = W V$. Differentiating $A(t)^p = \sum_m c_m e^{(G_m - p\mu) t}$ twice at $t = 0$ yields $\sum_m c_m = W^p$ and $\sum_m c_m (G_m - p\mu)^2 = p V W^p$. By Chebyshev's inequality, at least $\frac{3}{4} W^p$ of the total weight lies in the closed interval $[p\mu - 2\sqrt{pV},\, p\mu + 2\sqrt{pV}]$. Partitioning this interval into bins of width $\eta$ uses at most $\lfloor 4\sqrt{pV}/\eta \rfloor + 1 \le 1 + 4\sqrt{pV}/\eta$ bins, and every ordered pair within a single bin lies within distance $\eta$ and thus enters $E_p(\eta)$. Applying Cauchy–Schwarz across the bin weights gives $\left(\frac{3}{4} W^p\right)^2 \le \left(1 + 4\sqrt{pV}/\eta\right) E_p(\eta)$. The full proof is checked by the Lean kernel.
:::

::: {.film src="one-shared-clock"}
**Four sectors forced onto one arithmetic clock: four ticks close, the fifth breaks, and the held-out seventh is locked to a single 35-bit code (2 min 47 s).** Four clocks keeping their own time merge into one amber shared clock, and the seven cyan kernels $k_j(y)$ are drawn (computed on screen, [@def-ou-ch12-shared-clock]). With one shared weighting, the fifth tick read to $22$ binary digits falls entirely into the amber code `4040282`, one below the cyan reference code `4040283`; a neutral-shell reweighting (needed efficiency ratio at least $18.49684\ldots$, shell trace spanning $1$ to $19$) rescues tick five, and the magenta price is a sixth-tick shift of at least $1.33015563912 \times 10^{-8}$. The Gauss–Radau window is $2.140 \times 10^{-12}$ wide and its amber 35-bit code `32071996606` sits $4130$ codes above the reference `32071992476`; $44$ input cells force that code, while at $43$ bits the output forks into two magenta codes. Then three cyan height bands carry more than $99.931\%$ of the weight, a $10^{-7}$ edge stiffening forces a response drop above $1.82 \times 10^{-10}$, on the eight-zero solution the held-out $J$ comes out $6.0833\%$ low, and five naive weight selectors are struck through in magenta. All of these numbers are the chapter's interval and rational replay certificates or on-screen computations (cyan NUM); the four-clocks picture and the bridge to the next chapter are argued (violet). The green labels belong only to the two Lean theorems: the positive Fourier upper bound for cyclic Fejér bands [@thm-ou-ch12-cyclic-fejer-band] and the variance lower bound for finite near-collision mass [@thm-ou-ch12-collision-variance]; the two-weight check $9 \le 39.94$ of the latter is computed on screen.
:::

### 12.4.1 Algebraic Bridge and Diffuse Amplification Obstruction Between Arithmetic Clocks and Gravitational Type $\mathrm{II}_1$ Observer Clocks {#sec-ou-ch12-arithmetic-to-typeII1-clock-bridge}

Placing this chapter's quadratic resolvent clock alongside the Type $\mathrm{II}_1$ observer clocks generated by gravitational null-cone crossed products clarifies exactly what arithmetic moment concentration can—and cannot—imply for quantum gravity (tracking issue `#2376`):

1. **Unital Matrix Embedding and Diffuse Amplification Obstruction (ARGUED).** Any finite discrete arithmetic distribution $(p_i, \gamma_i)$ ($i = 1, \dots, N$) embeds unitally into any Type $\mathrm{II}_1$ factor $\mathcal{B}$ via $N$ equivalent orthogonal projections of trace $1/N$ and matrix units $e_{ij}$, taking $K_{\mathrm{ar}} = \sum_i (A/\gamma_i)^2 e_{ii}$ and normal state density $d = N\sum_{i,j}\sqrt{p_i p_j}\,e_{ij}$ (or diagonal $N\sum_i p_i e_{ii}$) to reproduce all resolvent expectations $F(j) = \tau\bigl(d(1 + j^2 K_{\mathrm{ar}})^{-1}\bigr)$ identically. However, amplifying to $M_N \overline\otimes \mathcal{R}$ with the diffuse hyperfinite $\mathrm{II}_1$ factor $\mathcal{R}$ preserves **every** resolvent reading $F(j)$, every replica moment $\tau(d^j)$, and the intrinsic entropy $-\tau(d\log d)$ verbatim, while admitting projections $e_{11}\otimes p_m$ of trace $2^{-m}/N \to 0$. Neither $99.931\%$ three-band concentration, finite spectral support, nor 44-bit seventh-readout rigidity can therefore force a finite-dimensional Type $\mathrm{I}_N$ gravitational sector by themselves—nor do they control the analytic strip widths required for crossed-product slow-clock convergence (now upgraded to a log-free quadratic bound for Gaussian clocks at every $b > 1/4$ in Section 12.4.2 below).

2. **Affiliated-Operator Type $\mathrm{I}$ Dichotomy, Positive Projection Floor, and Conditional Link to Chapter 14's Memory-Rank Staircase (ARGUED / MODEL).** Conversely, a strictly positive floor $\theta_{\min} > 0$ on traces of nonzero projections in a finite factor of trace mass $T$ forces repeated orthogonal splitting to terminate and collapses the factor to Type $\mathrm{I}_N$ with $N \le \lfloor T/\theta_{\min}\rfloor$. Distinguishing the *intrinsic* semifinite factor trace $\tau$ from the *ordinary* Hilbert-space trace $\operatorname{Tr}_{\mathcal{H}}$ sharpens the physical criterion (tracking issue `#2894`): an intrinsic finite partition function $\tau(e^{-\beta H}) < \infty$ does **not** exclude diffuse factors (holding automatically in Type $\mathrm{II}_1$ and for $H = 1\otimes\operatorname{diag}(n)$ in Type $\mathrm{II}_\infty$ $\mathcal{R}\overline\otimes\mathcal{B}(\ell^2)$), whereas a single nonzero finite-rank spectral projection $P_E = \mathbf{1}_{[0,E]}(H)$ of an *affiliated* $H \ge 0$ (in particular compact resolvent or finite ordinary Gibbs trace $Z(\beta) = \operatorname{Tr}_{\mathcal{H}}(e^{-\beta H}) < \infty$) forces $M = \mathcal{B}(\mathcal{K})\otimes I_{\mathcal{L}}$ to be Type $\mathrm{I}$ with $\dim\mathcal{L} < \infty$ and $\operatorname{rank} P_E \le \lfloor e^{\beta E} Z(\beta)\rfloor = \lfloor\exp(S + \beta(E-\overline E))\rfloor$ (in the Gibbs state). Likewise, for an affiliated $H = h\otimes I_{\mathcal{L}}$ and $\Omega \ne 0$ (Schmidt operator $S_\Omega$), the Buchholz–Wichmann map $\Theta_\beta(a) = e^{-\beta H}a\Omega$ fails compactness on every diffuse factor, and on Type $\mathrm{I}$ is compact iff $e^{-\beta h}$ is compact, nuclear iff both $e^{-\beta h}$ and $S_\Omega$ are trace class, and has finite ordinary Gibbs trace iff additionally $\dim\mathcal{L} < \infty$ (whereas an external $H$ can be nuclear even on a diffuse factor). On the state side, Type $\mathrm{II}_1$ admits no pure normal states, and $d_N \otimes p/s$ preserves all $M_N$-clock readings $F(j)$ while shifting intrinsic entropy by $\log s \to -\infty$ (though matching *all* full-factor replica moments $\tau(d^j)$ locks the entropy). Whenever an identified physical observer sector embeds the entire auxiliary memory into $P_{E_{\max}}\mathcal{H}$, the ordinary-trace ceiling confronts [Chapter 14](ch14-624-channels-and-memory-rank.md)'s inclusive memory-rank staircase $r(D)$ directly: minimum Hilbert-space capacity $\log r(D)$ climbs from $2.9444\,\mathrm{nats}$ ($4.2479\,\mathrm{bits}$, harmonic ground-edge critical $\beta\Delta = 0.05407$) at $r(1568) = 19$ through $3.1781\,\mathrm{nats}$ at $r(392) = 24$ and $[3.3673, 3.4340]\,\mathrm{nats}$ at $r(56)\in[29,31]$ to $3.6376\,\mathrm{nats}$ ($5.2479\,\mathrm{bits}$, $\beta\Delta = 0.02667$) for the fixed old block $r = 38$, generating a falsifiable exclusion whenever $r(D)$ exceeds the physical rank ceiling (deriving that physical sector identification and full-memory embedding from shell–Regge dynamics remains open, OPEN).

### 12.4.2 Hadamard–Stieltjes Subexponential Rigidity, Log-Free Quadratic Slow-Clock Defect, and the Fixed Haar Window Count {#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening}

The three estimates below tighten the asymptotic clock-weight bounds, determine the exact Type $\mathrm{I}$ Gaussian slow-clock quadratic coefficient alongside finite-matrix and massive null-diamond controls, and sharpen the all-height fixed Haar window count bound (tracking issues `#2894`, `#3044`, `#3146`, `#3198`, and `#3277`).

1. **Hadamard–Stieltjes Clock Representation, Narrowed RH Asymptotic Window, Directed Optima Through $m = 120$, and 44-Bit Threshold (PROVED / CERT / NUM / OPEN).** Under RH, the paired $\xi$-product yields the exact Stieltjes representation $T_j = \int_0^1 k_j(y)\,d\mu_\xi(y)$ on atoms $y_n = (1 + \gamma_n^2)^{-1}$ weighted by $\gamma_n^{-2}/S_2$ ($S_2 = \sum_{\gamma_n>0} \gamma_n^{-2} = 0.023104993115\ldots$). On the cleared clock span $\mathrm{span}(D_m, D_m k_1, \dots, D_m k_m) = \mathbb{R}_m[y]$, Gauss–Radau/Lobatto endpoint quadrature defines the exact endpoint capacity $W_m = \min_{\deg p\le \lfloor m/2\rfloor,\,p(0)=1}\int p(t^2)^2/B_m(t)\,d\mu(t)$ (maximal mass at $t = 0$, i.e. $y = 1$, on the compactified interval $y \in [0, 1]$ with $\mu$ pushed forward to $t = x^{-1/2}$), while the stationary flavor dual $L(x) = g(x) + S(x)\bigl((R_m - 1)G + \sum_i \kappa_i/(1 + \ell_i x)\bigr)$ (whose linear flavor functional has negative integral on $\mu$ with $\mu(\{0\}) = 0$) supplies the two-sided equivalence $0 < c_1 \le R_{\min}(m) W_m \le c_2 < \infty$ ($\log R_{\min}(m) = -\log W_m + O(1)$). Together with 900-digit directed Euler–Maclaurin interval arithmetic, this certifies exact relaxed efficiency optima through $m = 120$ ($R_5 \in [18.4964, 18.4973]$, $R_{60} \in [1.25313, 1.25319]\times 10^{58}$, $R_{80} \in [2.48029, 2.48041]\times 10^{73}$, $R_{100} \in [2.61192, 2.61204]\times 10^{87}$, $W_{120} \in [2.33625, 2.33627]\times 10^{-110}$, $R_{120} \in [3.69634, 3.69651]\times 10^{100}$; finite log–log secant on $m \in [80, 120]$ inside $(0.776842, 0.776844)$). On the lower side, exact Abel inversion of the numerator potential yields the unique nonnegative pole-allocation density $d\nu_*(\sigma) = 2\,d\sigma/(\sigma\sqrt{\sigma^2-1})$ on $\sigma > 1$, whose weighted variational quota is $2$ and whose unweighted mass $\pi$ is the actual harmonic quota spent by the rational pole blocks (both certified optimal by positive dual measures; `#3198`), while on the upper side a bandlimited zero-count minorant $\eta(u) = (1 - 4u^2)\mathrm{sinc}^4(u)$ ($\int\eta = 2/3 - 2/\pi^2 > 0$) controls empty interpolation boxes, sharpening the earlier $\pi/(\pi+2)$ and $\theta_* \approx 0.6584$ bounds under RH to

$$
m^\theta \log m \;\ll_\theta\; -\log W_m \;=\; \log R_{\min}(m) + O(1) \;\ll\; \frac{m}{(\log m)^2}\left(\frac{\log\log m}{\log\log\log m}\right)^2 \qquad \left(0 < \theta < \frac{2}{3},\;\; m \to \infty\right),
$$

pushing the lower exponent threshold up to $\theta_0 = 2/3$ for the rational pole-block construction and closing the upper-side polynomial log-loss (the exact asymptotic order within this window—and in particular whether $O(m/\log^2 m)$ holds—remains `OPEN`; the three-window restriction is a distinct competitor problem). Separately, $A_{\min}(m) \uparrow 598.6724$, and rational certificates establish 44-bit sufficiency (`[0.9334179516356, 0.9334179516481]`, strictly inside code `32071996606`) against an explicit continuous 43-bit radial counterexample reading `32071996605`.

   Under RH, every finite scale bound $B$ for the fixed-cut-$9$ three-window model gives a finite prefix and a strictly positive uniform error floor for all $0<A\le B$ and all probability weights on the accepted ordinates. Set $r=\gamma/A$. The reference measure has mass $\gamma_n^{-2}/S_2$ at $\gamma_n$. The reading difference is $-jL(j)$, where $L$ is the Laplace transform of the cosine transform of the difference of the two measures restricted to finite radii. Exact agreement on positive integer ticks $J$ with $\sum_{j\in J}1/j=\infty$ forces $L=0$ by boundedness in a half-plane and the Blaschke condition. Fourier uniqueness then places every reference atom in the rescaled three-window support. Chapter 13's absolute angular window would impose a positive cosine floor at one fixed frequency, while Appendix C's Landau estimate gives limiting mean zero. Compactness over $A\in[0,B]$, allowing infinite height, gives the finite-prefix error floor.

   For just the first two readings, the scale infimum of the three-window model can be calculated directly. Set $z=r^2$, $D(z)=(z+1)(z+4)$ and take $M_d=\mathbb E[z^d/D(z)]$ under the reference law. Dividing the candidate weights by $M_0D(\gamma^2/A^2)$ gives squared heights of mean $v=A^2M_1/M_0$ and required second moment $\chi v^2$, where $\chi=M_0M_2/M_1^2$. The accepted heights start at $\gamma_{8359}$, so the scale infimum is $\gamma_{8359}\sqrt{M_0/M_1}=526.053758613487\ldots$. At the endpoint the mean equals the smallest squared height, forcing a point mass that cannot supply the required variance. Every scale strictly above the infimum through $1220.787386915997\ldots$ matches both readings on at most three accepted zeros. Adjacent squared heights give the lower chord for the second moment. A gap can exclude intermediate scales only if the ratio of its heights exceeds $\sqrt\chi+\sqrt{\chi-1}=2.75415260\ldots$. All three gaps between the first four accepted sites lie below this threshold. [Two-reading scale intervals and zero replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262946638)

   Adding the third reading raises the minimum scale to $579.078091497217\ldots$. It is attained at zeros $8359,30419,48067$, with masses approximately $0.2781340280,0.5398499851,0.1820159868$. Why must the last two sites both appear? The upper Gaussian quadrature contact for continuous heights lies between them. A scan of $17856$ actual zeros around that height confirms the gap contains no accepted ordinate. With $Y$ the squared height and $a,p,q$ the squares of the three selected heights, $(Y-a)(Y-p)(Y-q)$ is nonnegative on every accepted site. At the minimum scale its weighted mean vanishes, forcing the law onto these three zeros. With four readings the corresponding infimum is $596.035358281335\ldots$. At this endpoint the cubic separator has contact at zeros $8359,12336,19872$. For a law on finite accepted ordinates, the cubic equality forces support onto these three sites. Their fourth moment falls short of the required fourth moment after clearing the denominators, so a finite-height law can only approach the infimum. At the endpoint the compactified limit places $38.20070975\%$ of the original arithmetic probability at infinite height. [Three-site weights, gap scan and the four-reading limit](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263056467)

   How much information do the observation times alone supply? On the compactified radial interval $0\le r\le\infty$, let two probability laws agree on all measured ticks and hold out $F(3)$. Sampling all integer ticks from $1$ through $m$ except $3$ gives a largest possible prediction difference of $72(m-3)!/(m+3)!$ for $m\ge3$. Sampling only $1,2,4,8,\ldots$ leaves a largest difference strictly between $0.00305164947527860$ and $0.00305164947528694$, even with exact readings throughout that schedule. Both figures range over the common observed values. For a finite schedule $S$ omitting $3$, subtract from the held-out kernel $F_3$ an oscillatory term built from the unit phases $(r+ik)/(r-ik)$. This cancels the poles at $r=\pm3i$. The resulting interpolant lies in $\operatorname{span}\{1,F_k:k\in S\}$, where the constant $1$ records the unit total mass of each law. The peak-to-trough variation of the residual gives the sharp width $\prod_{k\in S}|(3-k)/(3+k)|$. For a finite schedule omitting $3$, attaining this positive width requires the two laws together to use every alternating extremum, including $r=0$ and $r=\infty$. At fixed $A$ the accepted positive zero radii are bounded away from zero, so the maximum on their compact closure is strictly smaller than the full-interval value. [Derivation, attaining weights and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262635941)

   Under RH, the same fixed-cut-$9$ model also has a sufficient large scale when probability weights on accepted ordinates are free. There are constants $H,X_0$ such that every $(X,X+H]$ with $X\ge X_0$ contains an accepted ordinate. Use the interval-certified phase box $(0.072,0.072)\pm2^{-42}$ inside the three windows. Approximate a continuous nonnegative function supported in the box by a trigonometric polynomial and subtract the uniform approximation error. The resulting polynomial is nonpositive outside the box and has positive mean $\mu$. Under RH, Chapter 2's fixed-frequency Landau estimate expresses its sum over the zeros in $(X,X+H]$ as $\mu[N(X+H)-N(X)]+O(\log X)$, with an error coefficient independent of fixed $H$ for the chosen polynomial. For sufficiently large $H$, the main term of the zero count makes this sum eventually positive. [Fixed-frequency Landau estimate](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) · [Phase-box replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-window-extreme-cp.py#L59)

   Write $\gamma_1$ for the first positive ordinate. If $A\gamma_1\ge\max(X_0+H,2H)$, each reference radius $r$ lies between two rescaled accepted radii $r_-\le r\le r_+$ at distance at most $H/A$ from each other. Split the reference mass between the endpoints to preserve the mean log radius $\log r$. An exact hit needs only one atom. Put $s_-=\log(r/r_-)$ and $s_+=\log(r_+/r)$. The kernel $r^2/(r^2+j^2)$ has second derivative in log radius bounded in absolute value by $2/(3\sqrt3)$. The linear term cancels, giving error at most $s_-s_+/(3\sqrt3)$. For $h=H/(Ar)\le1/2$, the product obeys $s_-s_+\le h^2/[4(1-h)]$. The combined law therefore has error at most $\delta=H^2/(6\sqrt3 A^2\gamma_1^2)$ uniformly in all positive integer ticks.

   To match the first $m$ ticks exactly, reserve $m+1$ distinct reference radii. Let $w_m$ be the smallest of their masses and let $S_m\ge1$ bound the inverse mass-and-tick matrix on residuals with zero mass coordinate. If $\delta\le w_m/(4S_m)$, the interpolation changes each column by at most $\delta$. Composing the perturbation with the inverse gives norm at most $S_m(m+1)\delta\le1/4$ on the residual space. Move a tail of mass at most $\delta$ into one reserved interpolation column to leave a residual of norm at most $2\delta$. The correction changes each reserved weight by at most $2w_m/3$. Expanding the interpolation then gives a finite nonnegative probability law. Carathéodory's theorem reduces its support to at most $m+1$ accepted ordinates. [OmegaMath atomic moment repair](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/src/OmegaMath/MeasureTheory/AtomicMomentRepair.lean#L19)

   Choose one reference zero in each interval $(48i,48i+32]$. Direct interval checks cover the first ten slots, and this chapter's zero-count error bound covers the rest. Rational Lagrange interpolation in $z=r^2$ with denominator $\prod_{j=1}^m(z+j^2)$ gives $S_m=113m(m+1)^{10/3}(20100)^m$, while $w_m^{-1}\le S_2[48(m+1)+32]^2$. A sufficient scale therefore grows at most on the order of $m^{19/6}(20100)^{m/2}$.

   A smaller sufficient scale comes from moving the same zeros at every tick. Assume classical RH, retain the fixed cut of $9$ and allow free weights. For each fixed $0<\theta<1/2$, once $m$ is sufficiently large, every $A\ge\exp(C_\theta m/(\log m)^\theta)$ admits an exact match on at most $m+1$ accepted zeros. The gain comes from the common radial displacement that generates the errors at all ticks. Choose $\theta<a<1/2$ and $R=(\log m)^a$. Restrict the density $\pi^{-1}\log(1+x^{-2})$ in $x=r/m$ to $[1/R,R]$ and normalize it. In the original radius its $m+1$ midpoint quantiles have spacing at least $(\pi/(2a)+o(1))/\log\log m$. Take $0<\varepsilon<\pi/(2a)-\pi$. Intervals of length $(\pi+\varepsilon)/\log\log m$ centered at the quantiles are disjoint. Under RH, $|S(T)|\le(1/4+o(1))\log T/\log\log T$, so the main zero count increases on each interval by more than the sum of its two endpoint errors. This selects a distinct unfiltered reference ordinate from each interval, with normalized inverse-square weight at least $c/(mR)^2$.

   For each selected node let $L_i$ be the rational interpolant equal to one there and zero at its peers. The Poisson integral representation of the density gives the uniform bound $\log M_m=O_{\theta,a}(m/(\log m)^\theta)$, where $M_m=\max_i\sup_{\mathbb R}|L_i|$. Canceling the poles and applying Cauchy's estimate in a strip of half-width $1/2$ gives $\sup_{\mathbb R}|L_i'|\le 2(2m+1)M_m$. Moving the reference mass to accepted ordinates within distance $H/A$ changes each coordinate by at most $\kappa=2(2m+1)M_mH/A$. Allow a further coordinate error of at most $\kappa$ for finite truncation. The displaced interpolation matrix differs from the identity by at most $(m+1)\kappa$ in maximum row-sum norm. Choosing $C_\theta$ sufficiently large above gives $(m+1)\kappa\le1/2$, so the inverse has norm at most $2$. The required correction to each weight is at most $4\kappa<c/(mR)^2$, within the reserved mass. For independent tick perturbations with zero error in the mass coordinate, take the infimum over choices of $m+1$ distinct actual reference ordinates of the maximum absolute row-sum norm of the inverse restricted to these errors. The $m$th root of this optimal norm tends to $3+2\sqrt2$. An explicit starting height for phase acceptance, the growth of the least sufficient scale and exact matching subject to stationarity or efficiency constraints remain open. [Derivation for common radial displacements and zero replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262864307) · [Sharp conditioning for independent tick errors](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262800447)

   Under RH, fix a reference ordinate $s>0$. If a probability law assigns no mass to the open gap $|r^2-s^2|<h$, with $0<h\le1$, and matches the first $m$ ticks exactly, then
   $$
   m\le C_s\bigl(1+\log(1/h)\bigr)^\beta,\qquad
   \beta=1+\frac{2.010707}{\pi}.
   $$
   The constant $C_s$ is uniform over candidate weights and supports. In the fixed-cut-$9$ model, a fixed angular deficit $\cos(\omega As)\le\cos(\pi/16)-\eta$ at the second clock gives $h=\min\{1,s\eta/[2(1+\omega A)]\}$, where $\omega=\arccos(1-804/1734)-\arccos(1-244/1734)$. Exact matching of long prefixes on those scales requires $A\ge\exp(c_{s,\eta}m^{1/\beta})$. [Three-window angular restriction](ch13-winding-ladder-and-joint-vacuum.md)

   The rational separator has the factor $h^2-(r^2-s^2)^2$, so it is nonpositive outside the gap. Give it squared zeros at all other distinct reference ordinates through height $T$ and control the tail by interlacing poles. For a finite list of positive integer multipliers $d_i$, write $N$ for its length, $\bar d=N^{-1}\sum_i d_i$, and
   $$
   C(\mathbf d)=e\bar d\,\sup_{\theta\in\mathbb R}
   \left(\prod_{i=1}^N\frac{|\sin(d_i\theta)|}{d_i}\right)^{1/N},
   \qquad C_*=\inf_{\mathbf d} C(\mathbf d).
   $$
   For any $c>C_*$, fix a list with $C(\mathbf d)<c$. In each packet of consecutive pole indices, assign $d_i$ symmetric pairs to block $i$. Close each group of $N$ blocks once its harmonic sum reaches $Nc/T$. The closing indices grow at least geometrically with ratio $e^{Nc/T}$, so the total harmonic overshoot is bounded. For sufficiently large $T$, the product of the $N$ squared filters $(\sin(\sum_{j\in J_i}\arctan(r/j))/r)^2$, normalized at $s$, is at most $e^{-2N}(T/r)^{2N}$ for $r>T$. Every squared filter is rational in $r^2$, and disjoint indices keep all possible poles simple.

   Zero counting and partial summation bound the logarithm of the remaining tail prefactor by $(2/\pi)T\log T+O_s(T)$. Taking $T$ at least $\log(1/h)$ and using $(1/\pi)T\log T+O_s(T)$ blocks suppresses the negative tail. The last pole has order $O(T^{1+c/\pi})$, with the constant depending on the fixed list and $s$. Partial fractions express the separator in the span of the corresponding tick prefix and the constant function. [OmegaMath cumulative zero count](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L128)

   The cost satisfies
   $$
   2e^{11/100000}
   < C_*\le\frac{48597724283}{351982350720}
   e^{21431953643/8001504000}<2.010707.
   $$
   For the upper bound, use the positive differences between integer nodes as multipliers. Hadamard's inequality for their Vandermonde matrix gives a bound in terms of the ratio of the arithmetic and geometric means of the differences. Sample nodes on $[0,1]$ from the density $347/2520+(31/4)v-30v^2+117v^3-167v^4$, with $v=x(1-x)$. Apply Jensen's inequality to that ratio on the log scale and approximate a selected configuration by rational nodes.

   An initial lower bound comes by rescaling the multipliers to have mean one. The order-$N$ Schwarz inequality on a disk gives $C\ge2$. If a sequence approached $2$, the normalized logarithm of the Schwarz quotient would converge to zero on the upper half disk by the harmonic mean-value property. The imaginary axis then forces the weak limit $D$ of the normalized multipliers to satisfy $\mathbb E[yD\coth(yD)]=\sqrt{1+y^2}$. The partial fractions of $\coth$ give the even moments of $D/\pi$. Möbius inversion produces the unique measure on $[0,1]$ with the resulting weighted moments, and its density is negative near $2/41$. To quantify the contradiction, test the positive real zeros of each finite sine product against a Möbius-weighted sum of smooth functions supported near the reciprocal interval. Jensen's formula bounds the large-multiplier contribution, and Green's identity bounds the change in the zero measure in terms of $\log(C/2)$. The exact cost and the fixed-gap bound at the exponent $1+C_*/\pi$ remain open.

   The sine-product cost has a continuous variational characterization. Let $P$ range over probability laws on $[0,\infty)$ with mean at most one, and let $\rho$ range over smooth compactly supported probability densities on $(0,\infty)$. Set $K(x,t)=\log|\sin(xt)/t|$, $K(x,0)=\log x$, and $k_\rho(t)=\int K(x,t)\rho(x)\,dx$. Then
   $$
   \begin{aligned}
   \log C_*-1
   &=\min_P\sup_\rho\int k_\rho(t)\,dP(t)\\
   &=\sup_{\rho,\lambda\ge0}\inf_{t\ge0}\bigl(k_\rho(t)+\lambda(t-1)\bigr).
   \end{aligned}
   $$
   Averaging over phase integrates the logarithmic singularities, and the first moment controls the logarithmic tails. Each averaged kernel thus has continuous expectation on the weakly compact mean-budget set. The minimax theorem interchanges the optimizations, and a supporting slope for the mean budget gives the dual formula. Dividing the multipliers by their mean gives an empirical law. For the reverse approximation, smooth and truncate a minimizing law before sampling it on a lattice. Truncating $\log(2|\sin x|)$ below gives a continuous majorant. Near an irrational phase the nonzero Fourier modes vanish. Near a rational phase only offsets on the order of the lattice spacing retain a residue-class contribution. The sine-product identity reduces it to $1/q$ times the corresponding continuum phase average, where $q$ is the denominator. Finally approximate the lattice weights by integer multiplicities.

   Every minimizing law has mean one, a finite logarithmic moment, and infinite support. For a finite-support candidate, multiply the normalized multipliers by an independent random factor of mean one supported close to one. Between sine zeros, $\log|\sin(xt)/t|$ has strictly negative second derivative in the dilation factor. On intervals that contain a zero, the logarithmic loss near the zero controls the average. The two estimates give a strict improvement of the objective. No finite list attains $C_*$, and any fixed bound on the number of distinct multipliers raises the infimum strictly. The variational identity has a written proof. An explicit minimizing law remains open.

   An explicit phase law gives the stronger lower bound in the dual problem. Set $L=147/2$ and $U=1859/20$. Let $c_0,\sigma$ be the midpoint and half-width of $[1/U,1/L]$. Define $h(v)=(1-((v-c_0)/\sigma)^2)_+^3$ and $H(s)=\sum_{k\ge1}\mu(k)h(s/k)$, with $\mu$ the Möbius function. At fixed $s$, each superlevel set of $h(s/k)$ is an interval of integers. Integrating over these superlevel sets bounds $|H(s)|$ by the range of Möbius prefix sums among the active integers. Enumerating the rational cut points $k/L,k/U$ gives $|H|\le4$ on $0\le s\le1$. Let $Q(\theta)=H(|\cos\theta|)$, and let the circular Fourier operator $|D|$ multiply mode $n$ by $|n|$. Use $\epsilon=1451/5000000$. Splitting the circular singular integral and bounding $Q''$ gives a probability density $p=1-\epsilon|D|Q/2$ with $0<p<2$.

   Draw the angle from $p$ and take the phase $|\sec\theta|$. Jensen terms at the sine zeros and Möbius inversion give an affine dual lower bound for every $t\ge0$. Its gain over $\log2-1$ is $\epsilon/\pi$ times $\int_L^U h(1/q)[-G(q)]\,dq$, where $G(q)=\sum_{k\le q}(\mu(k)/k)\sqrt{1-(k/q)^2}$. Endpoint enclosures on 2,048 closed cells give $G<0$ and an integral lower bound of $0.04530588477$. Condition at phase $10^{10}$, smooth with a compactly supported mean-one factor, and normalize the dual multiplier to one. The interval check gives a gain above $4.17905928\times10^{-6}$ after conditioning and smoothing, yielding the strict lower bound $2e^{1/240000}$.

   A sum of five smooth bumps gives the sharper bound. Take $(L,U,\gamma)$ in order as $(29,39,0.37)$, $(45,63,0.45)$, $(66,106,0.73)$, $(100,166,0.91)$ and $(176,228,0.83)$. For each row let $c,r$ be the midpoint and half-width of $[1/U,1/L]$, and add $\gamma r(1-((v-c)/r)^2)_+^3$ to $h(v)$. Set $H(s)=\sum_{k\ge1}\mu(k)h(s/k)$ and $Q(\theta)=H(|\cos\theta|)$ as before and use $p=1-|D|Q/2$. An interval trigonometric interpolation on $2^{19}$ angle samples bounds the interpolant, while the total variation of $Q'''$ controls aliasing and the Fourier tail. This gives $\||D|Q\|_\infty<1.961173$, so $0<p<2$ and its angular mean is one.

   Put $A(s)=\langle p\log|s-\cos\theta|\rangle$ and $J(s)=2(A(s)-A(0))$. The cosine expansion gives $J=H$ on $[0,1]$. Symmetry gives $J'(s)\ge2/s$ for $s>1$. Since interval arithmetic gives $H'<0.246708$ on $[1,2]$, we have $J\ge H$ there. Thus for $y=t/\pi\le2$ Möbius inversion gives $\sum_{n\ge1}J(y/n)\ge h(y)\ge0$. For $y\ge2$, $H(1)>0$ and the same derivative bound give at least $2\int_1^y\lfloor v\rfloor\,dv/v\ge y/2$ from $n\le y$. For the remaining terms, group $q=n/y$ into unit intervals. Each group has at most $y+1$ terms, and $H(1/q)=0$ for $q\ge228$. The sum of the bounds on the negative parts over the groups is below $0.210091$, so the total negative contribution is smaller than $y/2$.

   The gain $\pi^{-1}\int h(1/q)[-G(q)]\,dq$ exceeds $0.00010630894$. The same phase conditioning, smoothing and multiplier normalization leave a gain greater than $0.000106302935849$. It follows that $C_*>2e^{1/9500}$. A separate integer lower sum also gives $C_*>2.00021$.

   Four bumps with rows $(29,39,434/1000)$, $(68,106,733/1000)$, $(101,165,931/1000)$, and $(169,238,1023/1000)$ give a net gain above $0.00011048065$. With the same Fourier interpolant, interval arithmetic gives $\||D|Q\|_\infty<1.998160$, $H(1)>0.01584569$, $\sup_{[1,2]}H'<0.223665$, and a sum of the unit-interval bounds on the negative part below $0.211943$. Apply Euler's sine product first at $\cos\theta+i\eta$. As $\eta\downarrow0$, local constancy of the cosine potential at zero gives a uniform summable bound on the logarithmic product tail. Reverse Fatou applied after subtracting the imaginary part's linear contribution gives the lower bound, with slope coefficient $p(\pi/2)$ from the Cauchy kernel. This gives an affine dual minorant on the entire half-line.

   The raw gain from the four bumps exceeds $0.00011048916$. Expanding the rational polynomials and integrating term by term gives an independent check. Truncating the phase at $10^{10}$, multiplying it by an independent smooth mean-one factor supported in $[1-10^{-9},1+10^{-9}]$, and normalizing the dual slope cost less than $8.508\times10^{-9}$ in total. Thus $C_*>2e^{11/100000}$.

   Without a fixed angular deficit, RH still gives a uniform necessary bound. Let $\omega_1=\arccos(1-724/1734)-\arccos(1-244/1734)$ and let $\omega_2=\omega$, the second-clock frequency above. A cosine sum with 24 terms is strictly positive on the accepted angular corridor $|x|,|y|\le\pi/16$, $|x-y|\le0.215915$. Write each term as $c_p\cos(px-qy)$ with $q$ the nearest integer to $37p/42$. The mode indices and coefficients, in corresponding order, are
   $$
   \begin{aligned}
   p={}&(17,25,42,59,67,84,101,109,126,143,151,168,\\
       &185,193,210,227,235,252,269,277,294,311,336,353),\\
   c={}&(28,-34,26,-55,59,-38,71,-73,44,-77,77,-44,\\
       &71,-69,37,-55,50,-24,31,-26,8,-3,1,-1).
   \end{aligned}
   $$
   Interval bounds on the closed corridor give a floor above $1$. The largest physical frequency is $\Lambda=277\omega_1-244\omega_2\approx0.0144717411546221$. Apply the uniform Landau bound at each nonzero frequency in the sum. Zero counting then gives a reference ordinate $6<s\le V$ where the test is below half its acceptance floor, with $V=O(e^{\Lambda A/2}(1+A)^2)$. Its bounded derivative gives an excluded squared-radius gap of size proportional to $(1+A)^{-1}$.

   Choose $T$ to be a sufficiently large constant times $V(1+\log V)^2$. The factors for zeros through $2V$ contribute $O(T)$ to the logarithmic tail bound by the gap size. The other zeros give the same leading term $(2/\pi)T\log T$ as for fixed $s$. In the pole filters, $s/T\to0$ uniformly and the strict margin $c>C(\mathbf d)$ absorbs the change in normalization. The resulting bound $\log m\le\beta\log T+O(1)$ gives
   $$
   A\ge\frac{2}{\beta\Lambda}\log m-\frac8\Lambda\log\log m-O(1).
   $$
   The coefficient of $\log m$ exceeds $84.2670$. This bound is uniform over scales and probability weights for long exact prefixes. The sharp uniform growth rate remains open. [OmegaMath uniform Landau estimate](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L572)

   For the manuscript scale $A_0=2{,}903{,}600{,}000$ and $|A-A_0|\le0.004$, the maximum error exceeds $1.8\times10^{-38}$ on the first twenty-nine ticks and $3.9\times10^{-38}$ on the first thirty. Set $z=r^2$, $a_i=\gamma_i^2$, and $h=5\times10^{-8}$. The second clock excludes $[a_1-h,a_1+h]$. Thus $(h^2-(z-a_1)^2)\prod_{i=2}^9(z-a_i)^2/\prod_{j=1}^m(z+j^2)$ is nonpositive on the accepted support. Its partial fractions express it as a linear combination of the tick kernels with one subtracted from each. The reference expectation divided by the sum of the absolute coefficients gives the error lower bound. [OmegaMath Fourier uniqueness](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/src/OmegaMath/Analysis/FourierTestSeparation.lean#L29)

2. **Log-Free Quadratic Slow-Clock Araki Defect, Exact Type $\mathrm{I}$ BKM Coefficient, Sharp Finite-Matrix $H^1$ Criterion, and Massive Null-Diamond Controls (PROVED / CERT / OPEN).** On the continuous crossed-product core with faithful normal reference $\phi$ and normal target $\omega$ ($\mathbb{E}L^2 < \infty$ for $L = -\log\Delta_{\phi|\omega}$ in $\xi_\omega$), the normal unital completely positive clock channel $z \mapsto E(f_\varepsilon(X) z f_\varepsilon(X))$ with real Gaussian position density $q_\varepsilon = |f_\varepsilon|^2$ (variance $\varepsilon^{-2}$) obeys the exact trace-entropy identity $\mathcal{R}_{f_\varepsilon} := D_M(\omega \Vert \phi) - D_{\mathrm{core}} = \frac{\varepsilon^2}{2}\operatorname{Var}(L) - D_\tau(B \Vert B_*)$, giving $0 \le \mathcal{R}_{f_\varepsilon} \le \frac{\varepsilon^2}{2}\operatorname{Var}(L)$ (and $K\varepsilon^2\operatorname{Var}(L)$ for any scaled position profile $q_\varepsilon(x) = \varepsilon q(\varepsilon x)$ with $D(q \Vert q(\cdot + a)) \le K a^2$ and integrable logarithmic expectations). For any Type $\mathrm{I}$ pair on separable $\mathrm{B}(\mathcal{H})$ with faithful reference $\rho_\phi > 0$ ($A = \log\rho_\phi$, $C = \log\rho$ on $s(\rho)$) and finite second log moments $\mathrm{Tr}\,\rho A^2, \mathrm{Tr}\,\rho C^2 < \infty$ (including finite-mode and coupled mixed Gaussian CCR states without a Fock cutoff), the Gaussian slow-clock limits are exact (`#3146`):

$$
\lim_{\varepsilon\downarrow 0}\frac{\mathcal{R}_{f_\varepsilon}}{\varepsilon^2}
\;=\; \frac{1}{2}\Bigl(\mathrm{Tr}\,\rho A^2 - \mathcal{Q}_\rho(\rho^{1/2} A \rho^{1/2})\Bigr),
\qquad
\lim_{\varepsilon\downarrow 0}\frac{D_\tau(B \Vert B_*)}{\varepsilon^2}
\;=\; \frac{1}{2}\mathcal{Q}_\rho\bigl(\rho^{1/2} A \rho^{1/2} - \rho(C - D)\bigr),
$$

where $\mathcal{Q}_\rho(T) = \int_0^\infty \|(\rho+t)^{-1/2} T (\rho+t)^{-1/2}\|_2^2\,dt$ is the Bogoliubov–Kubo–Mori quadratic form; the defect coefficient vanishes for commuting pairs, equals $\operatorname{Var}(L)/2$ for pure targets (recovering the squeezed-vacuum limits $4/9$ at $\beta = 1$ and $20/9$ at $\beta = 1, 2$ for $\tanh^2 r = 1/4$), and is verified to 38 digits on both a two-level qubit control ($0.0105724156\ldots / 0.1626356761\ldots$) and a beam-split two-mode coupled thermal control ($0.0040363669\ldots / 0.2675190324\ldots$). At finite matrix dimension, $\sqrt{q} \in H^1(\mathbb{R})$ is both necessary and sufficient for an $O(\varepsilon^2)$ full-core defect across all pairs, rescaling the Gaussian coefficient by the Fisher information $I(q) = 4\|(\sqrt{q})'\|_2^2$ (allowing compactly supported profiles such as $q(x) \propto (1 - x^2)_+^2$ whose translation KL divergence is infinite). For the translation-covariant common-CCR Gaussian comparison ($V = I + T \ge c_0 I > 0$, $V \pm C \ge 0$, $C(\xi) = -\tanh(\xi/2)$) with angular Hilbert–Schmidt bound $M_b e^{-b(|\xi|+|\xi'|)}$ and **any $b > 1/4$**, the exact finite-mode Wick variance $\operatorname{Var}(L) = \frac{1}{8}\|(V+C)^{1/2} G (V-C)^{1/2}\|_2^2$, symmetric resolvent factorization $A_t^{-1} - B_t^{-1} = A_t^{-1/2} D_t^{-1/2} R_t D_t^{-1/2} A_t^{-1/2}$, and Kaplansky strong-* relative-Tomita limit completely remove the logarithm for Gaussian clocks:

$$
0 \;\le\; \mathcal{R}_{f_\varepsilon} \;\le\; \frac{\pi^2 M_b^2}{4}\left(\frac{1}{2b - 1/2} + \frac{1}{2b + 1/2}\right)^2 \varepsilon^2
\qquad (b > 1/4),
$$

remaining bounded as $b \uparrow 1/2$ (limit $16\pi^2 M_{1/2}^2 / 9$; explicitly $< 56.85\,M_{3/8}^2\varepsilon^2$ at $b = 3/8$) and extending to the weighted quarter-strip envelope $M e^{-(|\xi|+|\xi'|)/4}(1+|\xi|)^{-p}(1+|\xi'|)^{-p}$ for every $p > 1/2$. Conversely, Donald's identity for the two-label modular mixture $\omega_\pm \otimes c_\pm$ against $\phi \otimes \bar c$ yields $\liminf_{\varepsilon\downarrow 0} \mathcal{R}_{f_\varepsilon}/\varepsilon^2 \ge \bigl[1 - \frac{1-\kappa^2}{\kappa}\operatorname{arctanh}\kappa\bigr]\frac{d^2}{2p(1-p)} > 0$ ($\kappa = e^{-2}$). Under the frozen full-space CCR realizations and coercivity bounds (`nullDiamond_full_space_excitable_{4D,5D}`, `nullN{,5D}_coercive`) with the published null-diamond radial normalization (dressed spacelike two-point functions differentiated by $2\partial_u, 2\partial_v$, yielding radial kernels $\frac{M^2}{4\pi^2}J(z)J(w)(ZK_1(Z)-2K_0(Z))$ in 4D and $\frac{M^2}{8\pi^2}J(z)J(w)y^{-1/2}e^{-Z}(Z-2)$ in 5D, Fourier weights $1/\sqrt{w(\xi)w(\xi')}$ with $w(\xi)=\xi\coth(\xi/2)$, double Fourier factor $1/(2\pi)$, and round sphere measures $4\pi, 2\pi^2$), **both** $K_D^-(M) = \liminf_{\varepsilon\downarrow 0}\mathcal{R}_{f_\varepsilon}/\varepsilon^2$ and $K_D^+(M) = \limsup_{\varepsilon\downarrow 0}\mathcal{R}_{f_\varepsilon}/\varepsilon^2$ have exact small-mass order $M^4\log^2 M$ in 4D and $M^4$ in 5D as $M \downarrow 0$ (vanishing identically at $M = 0$). At $ML = 1$, directed $b = 3/10$ contour integration and order-unity radial Weyl tests ($\delta = 1/4$ in 4D, $\delta = 3/10$ in 5D; `#3198`) collapse the earlier $(3\times 10^{-21},\, 3.745\times 10^{10})$ / $(3\times 10^{-21},\, 8.153\times 10^9)$ bounds by over $23$ orders of magnitude into the directed enclosures **$[K_4^-(1), K_4^+(1)] \subset (6.1\times 10^{-7},\, 70)$** ($< 69.066$) and **$[K_5^-(1), K_5^+(1)] \subset (4.2\times 10^{-7},\, 7.5)$** (independently $< 7.124$)—whereas the field-average entropy without the full clock channel still suffers an $\Omega(\varepsilon^2\log(1/\varepsilon))$ lower bound. On nested orthogonal radial–angular zonal-harmonic restrictions ($\ell = 0, \dots, N-1$), the Type $\mathrm{I}$ BKM coefficient sums additively across oscillators (floating-point Gauss–Legendre `NUM` partial sums at $N = 32$: $0.00190033527$ in 4D and $0.000758196032$ in 5D), while explicit two-qubit examples (local coefficient $\log^2(5/3)/8$) prove that neither the defect nor the trace-entropy remainder is universally monotone under arbitrary subalgebra restrictions. For the broader centered finite-momentum-variance clock class (whose position density need not have finite translation KL divergence), the prior compressed-inverse bound $O(\varepsilon^2(1+\log(1/\varepsilon)))$ remains the established upper bound, and the exact Type $\mathrm{III}$ physical leading coefficients (as well as an infinite-dimensional finite-Fisher criterion) remain `OPEN`.

3. **Finite Census and All-Height Error for the Haar Window (PROVED / CERT / NUM / OPEN).** Extending the numerical check of [@prob-ou-ch12-windowed-haar-rate] across the first $25{,}000$ Odlyzko ordinates confirms `1635 / 10113` on $(100, 10000]$ (supremum `0.0205536595` approaching zero `#93` from below), lowers the supremum on $[10000, 21942]$ to `0.003016215` (immediately right of zero `#11947`), records `1565 / 10000` on the remote block $[10^{12}+1, 10^{12}+10000]$ under Odlyzko's published $10^{-8}$ tolerance (minimum safety margins $6.94\times 10^{-6}$ / $1.02\times 10^{-5}$), and encloses $0.1629828 < D_{100} < 0.2237214$. Under RH, combining an intermediate-height $D = 10^{35}$ integer lattice spacing certificate ($|\lambda_k| > 10^{-114}$) with a large-bandwidth vertical Vaaler bracket (one-sided mean error $< 4.6/K$), the Landau constant `400`, and the $923{,}520$-mode non-resonance certificate ([Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums); `#3198`) tightens the global bound for every $T \ge 1$ nearly fourfold from $674T$ (and from $2730T, 5400T$) to **$|A_W(T) - c\,m(T)| \le 175T$**, and lowers the Baker–Wüstholz + Gelfond–Schneider asymptotic bound from $2.353$ to **$\limsup_{T\to\infty} |A_W(T) - c\,m(T)|/T < 0.543$**. Unconditionally under Odlyzko's published $3\times 10^{-9}$ zero-table tolerance, the first accepted ordinate strictly above $100$ is zero `#31` in $[103.725538037, 103.725538043]$, giving $P_{100} > 9.29455\times 10^{-5}$ from that atom alone. Whether the all-height normalized count error above $H = 100$ stays strictly below $c L_{100}/3 \in (0.03180888, 0.03180889)$—and whether a global $o(T)$ remainder holds—remains `OPEN`.

**Uniform Abel endpoint, angular $ML=1$ Gaussian collapse, and $12T$ Haar update (`PROVED / CERT / OPEN`, [proof & certificate supplement #3378](https://github.com/the-omega-institute/trureturing-books/issues/3378#issuecomment-7252135566)).** In the nonnegative rational pole-block construction, the optimal logarithmic gain from a uniform readout-tail envelope is $\Theta(m^{2/3})$: against the Abel dual $dw_A(t)=A\,dt/(\pi t\sqrt{t^2-A^2})$, every block pole and zero-cancelling denominator pole carries the same weight $\operatorname{asinh}(A/j)$ while each cancelled zero contributes $-2\operatorname{arcosh}(A/t_i)$, bounding the gain over admissible $A$ ($2N(A^-)\le m$) by $2A\log(m/A^{3/2})+O(A)=O(m^{2/3})$. Conversely, subtracting the exact denominator density $\sum_{j\le b}s(s^2+j^2)^{-3/2}$ from $2J/(s\sqrt{s^2-A^2})$ before greedy discretization at $A=e^{-4}m^{2/3}$ attains $\Theta(m^{2/3})$, proving $-\log W_m\gg m^{2/3}$ under RH while excluding $m^{2/3}\log m$ for the uniform pole-block envelope; the unrestricted capacity exponent remains `OPEN`.

Under the same frozen common regular CCR realizations, covariance positivity, and coercivity premises (`nullDiamond_full_space_excitable_{4D,5D}`, `nullN{,5D}_coercive`), spherical harmonics diagonalize both Gaussian covariances and the symplectic form, so relative modular log variance adds with multiplicities $2\ell+1$ in 4D and $(\ell+1)^2$ in 5D. Combining a Simpson–Peano weighted trace-norm upper bound (Peano kernel $(1-t)^3(1+3t)/72$, directed radial Grams through $\ell\le12$ with Taylor cutoffs $j<5$ in 4D and $j<10$ in 5D) with a single joint $0\le\ell\le8$ tent-homodyne Donald Fisher lower bound ($x=0.45$, cross-checked against exact one- and two-mode Fock coefficients $0.20467$, $0.24406$, and $0.41137$) collapses the $ML=1$ continuum brackets by $89\times$ and $26\times$ to **$[K_4^-(1),K_4^+(1)]\subset(0.00211,0.412)$** (independently $(0.00267,0.397)$) and **$[K_5^-(1),K_5^+(1)]\subset(0.000893,0.185)$** (independently $(0.00103,0.178)$); the exact Type $\mathrm{III}$ limits remain `OPEN`.

Under RH the fixed Haar window satisfies $|A_W(T)-cm(T)|<4.65T$ for every $T\ge1$. Signed graph phase derivatives and analytic averaging give the directional Vaaler limsup $<0.060$ (PROVED / CERT / OPEN). The $o(T)$ remainder remains OPEN. [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) · [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

Under the same common CCR, coercivity and Gaussian-core premises, seven same-center radial tents per real harmonic through $\ell=20$ give commuting quadratures. The coherent-label Fisher prefactor has supremum $1/12$ for priors admitting the BKM second variation, with Gaussian priors approaching the supremum. The weighted trace-norm upper bound on $K_D^+(1)$ is $\frac{\pi^2}{16}\sum_\ell d_\ell\|BT_\ell B\|_1^2$, a factor-four reduction of that upper bound relative to bounding the two exterior resolvent factors separately. At $ML=1$ the intervals are $[K_4^-(1),K_4^+(1)]\subset(0.00778,0.10285)$ and $[K_5^-(1),K_5^+(1)]\subset(0.00331,0.04614)$ (PROVED / CERT / OPEN). The exact physical coefficients remain OPEN. [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

For the actual-zero rational competitor, every numerator root with $\Re\rho\le A^2$ contributes a nondecreasing factor on the tail. If all numerator roots satisfy this condition and $A\ge50$, then $E_A(R)\le(2m+2)\log(1+100/A)$ by comparison with an ordinate to the right. With full cancellation and $A=m^{2/3}$, the Abel–Jensen inequality bounds the actual-zero logarithmic gain by $O(m^{2/3})$ in this class (PROVED / CERT / OPEN). Unrestricted growth of $-\log W_m$ remains OPEN. [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

**Slow-clock defect (PROVED under the common CCR, covariance-kernel, finite-sum, and modular-variance premises).** A Hilbert–Schmidt bound using the positive and negative parts of the weighted covariance perturbation strictly improves the prior trace-norm expression at $ML=1$ whenever that angular sum is finite. The numerical ratios remain open. A commuting thermal Gaussian pair has positive input relative entropy and zero clock defect, so a finite-mode entropy lower bound alone does not bound the loss from below. [#3815](https://github.com/the-omega-institute/trureturing-books/issues/3815#issuecomment-7260103488)

**Finite Haar bridge (CERT under RH and the Appendix C arithmetic estimates).** A piecewise-polynomial slice majorant extends $|A_W(T)-cm(T)|<2.5T$ through $T=e^{90}$ with either Landau prefactor. The effective all-height bound with constant $2.5$ remains open. [#3815](https://github.com/the-omega-institute/trureturing-books/issues/3815#issuecomment-7260103488)

**Right-hand numerator roots (PROVED under the zero-count estimate).** For $A\ge50$ and each root with $\mathrm{Re}\,\rho>A^2$, allow $|\mathrm{Im}\sqrt\rho|\ge100$ or $|\gamma-\sqrt\rho|\ge100$ at every tail ordinate $\gamma>A$, choosing the square root with nonnegative real part. Each such root adds at most $6\sqrt{100/A}$ to the sampling-charge upper bound. For sufficiently large $m$ and $A=m^{2/3}$, all roots with $\mathrm{Re}\sqrt\rho\ge m\log(m+2)$ may instead be arbitrary, including real roots at actual samples. The gain remains bounded above by $O(m^{2/3})$ when the missing cancellation charge $C_A(P)$ (summing missing multiplicities at $\gamma<A$) has this order. [#3815](https://github.com/the-omega-institute/trureturing-books/issues/3815#issuecomment-7260103488)

Taken together, the shared arithmetic clock acts as an unforgiving caliper: it eliminates naive power laws, monotone efficiencies, Gaussian determinants, Gibbs triangle weights, short walks, and single-shot post-selection as dynamical origins of the three-band spectrum, while the calibrated eight- and 23-zero supports stay pinned between a rigid 35-bit seventh-time prediction and a held-out $\mathrm{CP}$ deficit of at least $5.57\%$ ($6.0833\%$ on the eight-zero support, a property of that list which another set of eight zeros lowers below $10^{-6}$; the lower end on 23 zeros once the sixth time and the $|V_{cb}|^2$ offset are fixed, where the deficit is forced by the specified offset). Since external probability reweighting breaks at every turn, we must pivot inside the shell itself: can an intrinsic Wilson action built directly from the $529$ triangular plaquettes of the 19-point shell pull the dual clocks into a joint three-window flavor vacuum by pure energy minimization? That steep winding staircase is the subject of [Chapter 13](ch13-winding-ladder-and-joint-vacuum.md).
