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

Now run the strictest possible control test: require the arithmetic times $F(j)$ and the reference quark-mixing ($\mathrm{CKM}$) determinant stationary point to share the **exact same probability measure $p$** with zero flavor reweighting. Through the fourth time, the outlook still appears deceptively smooth:

- At the reference scale, six positive zeros match $T_1, \dots, T_4$ exactly while making reference quark mixing the unique maximum;
- Restricting every support point to three-window zeros `[1]+[2]+[4]` pushes the feasible scale infimum past $A > 41{,}312{,}660.31094$, achieved by five real zeros at $A \approx 41{,}312{,}675.40982$ (leaving background-averaged $|V_{ub}|$ low by $8.0003\%$);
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

Fix the seven weights, the other five contacts and the highest-point law $H(x)=34654999999995943521+184715280x$. Allow contact 2 to occupy any fixed position on its side of the gap in the middle height band. At the reference scale $A_0=2903600000$, its squared height $z$ ranges from the gap edge to the band edge, $A_0^2(1/a_--1)\le z\le10^{22}$. Throughout this range, $0<p(B)-W<10^{-10}$, and $p(I)$ is at most the weight of contact 2, below $1.5800\%$. The supremal symmetric calibration half-width for this family lies in $[4.904498,4.904499]$. Write $z_*$ for the witness obtained by decreasing the original squared height of contact 2 by $0.0000283265$. This position and its affine scale preserve all twelve codes on $|x|\le4.904498$. For the other five contacts, numbered in decreasing height order, take the lower enclosure endpoints for contacts 1 and 3 and the upper ones for contacts 4, 5 and 6. [Fixed weights and initial position of contact 2](https://github.com/the-omega-institute/trureturing-books/commit/25b157e18117d4a6eada066b8c4f3f1f242f531e) · [Displacement and affine-scale witness](https://github.com/the-omega-institute/trureturing-books/commit/20cddcdc90434edca5881f907f22df5d4fe6e7bb)

At $x=-4.904499$, for $z\le z_*$, the upper edge of reading 3 and the lower edge of reading 4 admit no common positive scale. At $x=4.904499$, for $z\ge z_*$, the conflict is between the upper edge of reading 5 and the lower edge of reading 4. At each endpoint let $S(z)$ be the unique positive scale where reading 4 reaches its lower cell edge. Each reading $F_j$ decreases strictly with positive scale, so keeping reading 4 within its cell requires a scale at most $S(z)$. Along this curve, with $R_j=\partial_z F_j/(-\partial_S F_j)$, the derivative of reading $j$ with respect to $z$ has the sign of $R_j-R_4$. Write $z_i$ and $w_i$ for the squared heights and weights, with $z_2=z$ and index $0$ for the highest point. The derivative ratio is

$$
R_j=\frac{w_2 S}{2D_j},\qquad
D_j=\sum_i w_i z_i\left(\frac{z+(jS)^2}{z_i+(jS)^2}\right)^2.
$$

The contact 2 term cancels in $D_j-D_{j+1}$. With $t_j=(jS)^2$, each remaining term contains the factor $(t_{j+1}-t_j)(z-z_i)$. After taking out positive factors, at fixed $S$ the two resulting weighted sums both increase with $z$. Evaluating at the smallest $z$ in each half of the range and enclosing $S(z)$ by rational bounds certifies $D_3>D_4$ on the lower half and $D_4>D_5$ on the upper half. At $z_*$, readings 3 and 5 already exceed their upper edges along their respective endpoint curves. The derivative signs extend the failures to the entire corresponding halves. Thus even separate choices of positive scale at the two endpoints cannot extend the symmetric half-width to $4.904499$. Realization of this radial clock family on zeros admitted by the original cut-9 selector remains open.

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

When $H\ge2\pi$ and $L_H>E$, the strict distribution function is $Q_H(s)=\Pr(H/\gamma<s)=S_W(H/s)/S_W(H)$ for $0<s\le1$, with $Q_H(0)=0$.

$$
\begin{aligned}
\left\|Q_H-P_H\right\|_\infty&\le\frac{2E}{L_H-E},\\
P_H(s)&=s+\frac{s\log(1/s)}{L_H}.
\end{aligned}
$$

Here $P_H(s)=sL_{H/s}/L_H$ increases from $0$ to $1$, using its continuous extension at $s=0$. After normalization the error numerator is $s\delta_{H/s}-P_H(s)\delta_H$, and the denominator is at least $L_H-E$. The supremum distance to a continuous comparison function is the same for the strict and inclusive distribution functions. The Kolmogorov distance $D_H$ to the uniform law therefore satisfies

$$
\left|D_H-\frac{1}{eL_H}\right|\le\frac{2E}{L_H-E}.
$$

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
0.0283138<D_H<0.0283806.
$$

This benchmark uses the full spectrum without phase filtering. For the fixed Haar window of Chapter 2, [Appendix C](appendix-c.md) initially gives $b_H=10^9$ under RH (subsequently sharpened to $1.2\times 10^7$ and $22{,}000$ in [Appendix C](appendix-c.md#bounds-for-the-brackets-and-fourier-sums)), valid for $H\ge1$. Even with $b_H = 22{,}000$, $L_H>3b_H/c$ requires $\log(H/(2\pi)) > 264{,}000\pi^2 - 1 \simeq 2{,}605{,}574.56$, far above the whole-spectrum example $H=10^6$. [Hasanalizade, Shen, and Wong, Counting zeros of the Riemann zeta function (2022), Corollary 1.2](https://doi.org/10.1016/j.jnt.2021.06.032)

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

1. **Unital Matrix Embedding and Diffuse Amplification Obstruction (ARGUED).** Any finite discrete arithmetic distribution $(p_i, \gamma_i)$ ($i = 1, \dots, N$) embeds unitally into any Type $\mathrm{II}_1$ factor $\mathcal{B}$ via $N$ equivalent orthogonal projections of trace $1/N$ and matrix units $e_{ij}$, taking $K_{\mathrm{ar}} = \sum_i (A/\gamma_i)^2 e_{ii}$ and normal state density $d = N\sum_{i,j}\sqrt{p_i p_j}\,e_{ij}$ (or diagonal $N\sum_i p_i e_{ii}$) to reproduce all resolvent expectations $F(j) = \tau\bigl(d(1 + j^2 K_{\mathrm{ar}})^{-1}\bigr)$ identically. However, amplifying to $M_N \overline\otimes \mathcal{R}$ with the diffuse hyperfinite $\mathrm{II}_1$ factor $\mathcal{R}$ preserves **every** resolvent reading $F(j)$, every replica moment $\tau(d^j)$, and the intrinsic entropy $-\tau(d\log d)$ verbatim, while admitting projections $e_{11}\otimes p_m$ of trace $2^{-m}/N \to 0$. Neither $99.931\%$ three-band concentration, finite spectral support, nor 44-bit seventh-readout rigidity can therefore force a finite-dimensional Type $\mathrm{I}_N$ gravitational sector by themselves—nor do they control the analytic strip widths required for crossed-product slow-clock convergence (now closed at the $b = 3/8$ endpoint itself by the one-sided estimate in Section 12.4.2 below).

2. **Affiliated-Operator Type $\mathrm{I}$ Dichotomy, Positive Projection Floor, and Conditional Link to Chapter 14's Memory-Rank Staircase (ARGUED / MODEL).** Conversely, a strictly positive floor $\theta_{\min} > 0$ on traces of nonzero projections in a finite factor of trace mass $T$ forces repeated orthogonal splitting to terminate and collapses the factor to Type $\mathrm{I}_N$ with $N \le \lfloor T/\theta_{\min}\rfloor$. Distinguishing the *intrinsic* semifinite factor trace $\tau$ from the *ordinary* Hilbert-space trace $\operatorname{Tr}_{\mathcal{H}}$ sharpens the physical criterion (tracking issue `#2894`): an intrinsic finite partition function $\tau(e^{-\beta H}) < \infty$ does **not** exclude diffuse factors (holding automatically in Type $\mathrm{II}_1$ and for $H = 1\otimes\operatorname{diag}(n)$ in Type $\mathrm{II}_\infty$ $\mathcal{R}\overline\otimes\mathcal{B}(\ell^2)$), whereas a single nonzero finite-rank spectral projection $P_E = \mathbf{1}_{[0,E]}(H)$ of an *affiliated* $H \ge 0$ (in particular compact resolvent or finite ordinary Gibbs trace $Z(\beta) = \operatorname{Tr}_{\mathcal{H}}(e^{-\beta H}) < \infty$) forces $M = \mathcal{B}(\mathcal{K})\otimes I_{\mathcal{L}}$ to be Type $\mathrm{I}$ with $\dim\mathcal{L} < \infty$ and $\operatorname{rank} P_E \le \lfloor e^{\beta E} Z(\beta)\rfloor = \lfloor\exp(S + \beta(E-\overline E))\rfloor$ (in the Gibbs state). Likewise, for an affiliated $H = h\otimes I_{\mathcal{L}}$ and $\Omega \ne 0$ (Schmidt operator $S_\Omega$), the Buchholz–Wichmann map $\Theta_\beta(a) = e^{-\beta H}a\Omega$ fails compactness on every diffuse factor, and on Type $\mathrm{I}$ is compact iff $e^{-\beta h}$ is compact, nuclear iff both $e^{-\beta h}$ and $S_\Omega$ are trace class, and has finite ordinary Gibbs trace iff additionally $\dim\mathcal{L} < \infty$ (whereas an external $H$ can be nuclear even on a diffuse factor). On the state side, Type $\mathrm{II}_1$ admits no pure normal states, and $d_N \otimes p/s$ preserves all $M_N$-clock readings $F(j)$ while shifting intrinsic entropy by $\log s \to -\infty$ (though matching *all* full-factor replica moments $\tau(d^j)$ locks the entropy). Whenever an identified physical observer sector embeds the entire auxiliary memory into $P_{E_{\max}}\mathcal{H}$, the ordinary-trace ceiling confronts [Chapter 14](ch14-624-channels-and-memory-rank.md)'s inclusive memory-rank staircase $r(D)$ directly: minimum Hilbert-space capacity $\log r(D)$ climbs from $2.9444\,\mathrm{nats}$ ($4.2479\,\mathrm{bits}$, harmonic ground-edge critical $\beta\Delta = 0.05407$) at $r(1568) = 19$ through $3.1781\,\mathrm{nats}$ at $r(392) = 24$ and $[3.3673, 3.4340]\,\mathrm{nats}$ at $r(56)\in[29,31]$ to $3.6376\,\mathrm{nats}$ ($5.2479\,\mathrm{bits}$, $\beta\Delta = 0.02667$) for the fixed old block $r = 38$, generating a falsifiable exclusion whenever $r(D)$ exceeds the physical rank ceiling (deriving that physical sector identification and full-memory embedding from shell–Regge dynamics remains open, OPEN).

### 12.4.2 Hadamard–Stieltjes Subexponential Rigidity, Sharp Quadratic Slow-Clock Defect $\alpha_*(b) = 2$, and $22{,}000\,T$ Haar Bound {#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening}

Three independent analytical theorems sharpen Sections 12.1–12.4.1, close the $b = 3/8$ slow-clock endpoint gap down to the sharp polynomial exponent $2$, and slash the RH Haar constant by more than $45{,}000\times$ relative to Appendix C's original $10^9 T$ (tracking issues `#2732`, `#2894`):

1. **Hadamard–Stieltjes Clock Representation, Subexponential-vs.-Power-Law Flavor Contrast, and Exact 44-Bit Threshold (ARGUED / NUM / OPEN).** Under RH, the paired $\xi$-product yields the exact Stieltjes representation $T_j = \int_0^1 k_j(y)\,d\mu_\xi(y)$ on atoms $y_n = (1 + \gamma_n^2)^{-1}$ weighted by $\gamma_n^{-2}/S_2$ ($S_2 = \sum_{\gamma_n>0} \gamma_n^{-2} = 0.023104993115\ldots$). On the cleared clock span $\mathrm{span}(D_m, D_m k_1, \dots, D_m k_m) = \mathbb{R}_m[y]$, Gauss–Radau/Lobatto endpoint quadrature defines the exact endpoint capacity $W_m = \min_{\deg p\le n,\,p(0)=1}\int p(t^2)^2/B_m(t)\,d\mu(t)$ ($\log R_{\min}(m) = -\log W_m + O(1)$), and the explicit rational flavor dual $L(x) = g(x) + S(x)\bigl((R_m - 1)G + \sum_i \kappa_i/(1 + \ell_i x)\bigr)$ proves exact relaxed efficiency thresholds through $m = 60$ ($R_5 = 18.496843$, $R_{41} = 1.013487\times 10^{42}$, $R_{60} = 1.253160\times 10^{58}$; the ratios $\log R_{\min}(m)/m$ peak at $m = 26$ with $2.44790$ across $20 \le m \le 30$ and decrease across the listed values from $m = 30$ to $60$). Combining Littlewood's conditional $S(T) = O(\log T/\log\log T)$ zero-gap bound with explicit rational pole-block test functions settles the exponential-growth question in the **negative**, proving under RH (for the stationary flavor relaxation):

$$
m^{1/2}\log m \;\ll\; \log R_{\min}(m) \;\ll\; \frac{m}{(\log\log m)^2} \qquad (m \to \infty),
$$

so $\lim_{m\to\infty} m^{-1}\log R_{\min}(m) = 0$ while $\log R_{\min}(m)/\log m \to \infty$ (the exact leading order within this subexponential window remains `OPEN`; the three-window restriction is a distinct competitor problem). Separately, $A_{\min}(m) \uparrow 598.6724$, and rational certificates establish 44-bit sufficiency (`[0.9334179516356, 0.9334179516481]`, strictly inside code `32071996606`) against an explicit continuous 43-bit radial counterexample reading `32071996605`.

   Under RH, every finite scale bound $B$ for the fixed-cut-$9$ three-window model gives a finite prefix and a strictly positive uniform error floor for all $0<A\le B$ and all probability weights on the accepted ordinates. Set $r=\gamma/A$. The reference measure has mass $\gamma_n^{-2}/S_2$ at $\gamma_n$. The reading difference is $-jL(j)$, where $L$ is the Laplace transform of the cosine transform of the difference of the two measures restricted to finite radii. Exact agreement on positive integer ticks $J$ with $\sum_{j\in J}1/j=\infty$ forces $L=0$ by boundedness in a half-plane and the Blaschke condition. Fourier uniqueness then places every reference atom in the rescaled three-window support. Chapter 13's absolute angular window would impose a positive cosine floor at one fixed frequency, while Appendix C's Landau estimate gives limiting mean zero. Compactness over $A\in[0,B]$, allowing infinite height, gives the finite-prefix error floor.

   Under RH, the same fixed-cut-$9$ model also has a sufficient large scale when probability weights on accepted ordinates are free. There are constants $H,X_0$ such that every $(X,X+H]$ with $X\ge X_0$ contains an accepted ordinate. Use the interval-certified phase box $(0.072,0.072)\pm2^{-42}$ inside the three windows. Approximate a continuous nonnegative function supported in the box by a trigonometric polynomial and subtract the uniform approximation error. The resulting polynomial is nonpositive outside the box and has positive mean $\mu$. Under RH, Chapter 2's fixed-frequency Landau estimate expresses its sum over the zeros in $(X,X+H]$ as $\mu[N(X+H)-N(X)]+O(\log X)$, with an error coefficient independent of fixed $H$ for the chosen polynomial. For sufficiently large $H$, the main term of the zero count makes this sum eventually positive. [Fixed-frequency Landau estimate](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) · [Phase-box replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-window-extreme-cp.py#L59)

   Write $\gamma_1$ for the first positive ordinate. If $A\gamma_1\ge\max(X_0+H,2H)$, each reference radius $r$ lies between two rescaled accepted radii $r_-\le r\le r_+$ at distance at most $H/A$ from each other. Split the reference mass between the endpoints to preserve the mean log radius $\log r$. An exact hit needs only one atom. Put $s_-=\log(r/r_-)$ and $s_+=\log(r_+/r)$. The kernel $r^2/(r^2+j^2)$ has second derivative in log radius bounded in absolute value by $2/(3\sqrt3)$. The linear term cancels, giving error at most $s_-s_+/(3\sqrt3)$. For $h=H/(Ar)\le1/2$, the product obeys $s_-s_+\le h^2/[4(1-h)]$. The combined law therefore has error at most $\delta=H^2/(6\sqrt3 A^2\gamma_1^2)$ uniformly in all positive integer ticks.

   To match the first $m$ ticks exactly, reserve $m+1$ distinct reference radii. Let $w_m$ be the smallest of their masses and let $S_m\ge1$ bound the inverse mass-and-tick matrix on residuals with zero mass coordinate. If $\delta\le w_m/(4S_m)$, the interpolation changes each column by at most $\delta$. Composing the perturbation with the inverse gives norm at most $S_m(m+1)\delta\le1/4$ on the residual space. Move a tail of mass at most $\delta$ into one reserved interpolation column to leave a residual of norm at most $2\delta$. The correction changes each reserved weight by at most $2w_m/3$. Expanding the interpolation then gives a finite nonnegative probability law. Carathéodory's theorem reduces its support to at most $m+1$ accepted ordinates. [OmegaMath atomic moment repair](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/src/OmegaMath/MeasureTheory/AtomicMomentRepair.lean#L19)

   Choose one reference zero in each interval $(48i,48i+32]$. Direct interval checks cover the first ten slots, and this chapter's zero-count error bound covers the rest. Rational Lagrange interpolation in $z=r^2$ with denominator $\prod_{j=1}^m(z+j^2)$ gives $S_m=113m(m+1)^{10/3}(20100)^m$, while $w_m^{-1}\le S_2[48(m+1)+32]^2$. A sufficient scale therefore grows at most on the order of $m^{19/6}(20100)^{m/2}$. An explicit starting height for phase acceptance, the growth rate of the least sufficient scale, and exact matching under additional stationarity or efficiency conditions remain open.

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

2. **Sharp Quadratic Slow-Clock Exponent $\alpha_*(b) = 2$ Across the Entire Maximal Open Scalar Strip $b_{\max} = 1/2$ (ARGUED / OPEN).** On the translation-covariant common-CCR Gaussian comparison ($V \pm C \ge 0$, $V \ge cI > 0$, centered finite-variance clock $\sigma^2 < \infty$, and angular Hilbert–Schmidt defect bound $M_b e^{-b(|\xi| + |\xi'|)}$ with $1/4 < b < 1/2$), isolating the near-singular spectral subspace $P = \mathbf{1}_{(-1,-1/2)}(R)$ and compressing $I + R \ge c_*\delta A^{-1}$ via $C_P = (PA^{-1}P)|_{P\mathcal{H}}$ improves the earlier one-sided bound $O(\varepsilon^{4-1/b}\log^{1+(4b-1)/(2b)}(1/\varepsilon))$ (which already closed $b = 3/8$ at $O(\varepsilon^{4/3}\log^{5/3}(1/\varepsilon))$) uniformly throughout $1/4 < b < 1/2$ to

$$
0 \;\le\; \mathcal{R}_{f_\varepsilon} \;:=\; D_M(\omega_V \Vert \omega_I) - D_{\mathrm{core}} \;\le\; C_{b, c, M_b, \sigma}\,\varepsilon^2\bigl(1 + \log(1/\varepsilon)\bigr) \qquad (0 < \varepsilon \le 1/2)
$$

(passing from the directed net of finite nondegenerate symplectic restrictions to the von Neumann closure by Araki martingale convergence and normal-channel data processing). Conversely, a two-label modular mixture with a Gaussian clock (position variance $\varepsilon^{-2}$) yields the conditional mutual information lower bound $\liminf_{\varepsilon\downarrow 0} \mathcal{R}_{f_\varepsilon}/\varepsilon^2 \ge \bigl[1 - \frac{1-\kappa^2}{\kappa}\operatorname{arctanh}\kappa\bigr]\frac{d^2}{2p(1-p)} > 0$ ($\kappa = e^{-2}$) for every nonzero Hilbert–Schmidt Gaussian defect—including an explicit full-line witness achieving exact $\Theta(\varepsilon^2)$ (lower coefficient $> 7.6976\times 10^{-5}$), an exact one-oscillator squeezed-vacuum limit $\mathcal{R}_{f_\varepsilon}/\varepsilon^2 \to 4/9$, and **both** the 4D ($ZK_1(Z)-2K_0(Z)$) and 5D ($e^{-Z}(Z-2)/\sqrt{y}$) massive scalar null-diamond kernels at every fixed $M > 0$ (both of which have exact maximal open strip half-width $b_{\max} = 1/2$ and vanish identically at $M = 0$). This pins down the sharp polynomial exponent **$\alpha_*(b) = 2$** everywhere on $b \in (1/4, 1/2]$ (whether the single logarithm is removable in general or for the physical scalar kernels remains `OPEN`).

3. **Extended Haar Census and $45{,}454\times$ Sharper Explicit RH Linear Constant $22{,}000\,T$ (ARGUED / CERT / NUM / OPEN).** Extending the numerical check of [@prob-ou-ch12-windowed-haar-rate] across the first $25{,}000$ Odlyzko ordinates confirms `1635 / 10113` on $(100, 10000]$ (supremum `0.0205536595` approaching zero `#93` from below), lowers the supremum on $[10000, 21942]$ to `0.003016215` (immediately right of zero `#11947`), records `1565 / 10000` on the remote block $[10^{12}+1, 10^{12}+10000]$ under Odlyzko's published $10^{-8}$ tolerance (minimum safety margins $6.94\times 10^{-6}$ / $1.02\times 10^{-5}$), and encloses $0.1629828 < D_{100} < 0.2237214$. In [Appendix C](appendix-c.md#bounds-for-the-brackets-and-fourier-sums), replacing the $10^6$ Landau prefactor by an unconditional $5{,}000$ ($T \ge 2$), optimizing the 32-embedding prime-valuation frequency separation ($A = 32\log 3 + 72\log 17 < 240$, expanding the $\log T \ge 10{,}000$ bandwidth from $\lfloor\log T/12000\rfloor$ to $\lfloor\log T/500\rfloor$), and tightening the 4D boundary tube bound from $42r$ to $14r$ slashes the global RH bound from $10^9 T$ (and the intermediate $1.2\times 10^7 T$) by a further $545\times$ to **$|A_W(T) - c\,m(T)| \le 22{,}000\,T$** ($T \ge 1$), certifying every starting height with $\log(H/(2\pi)) > 264{,}000\pi^2 - 1 \simeq 2{,}605{,}574.5619$ (sufficient decimal threshold $2{,}605{,}574.57$), while the strict all-height $H = 100$ inequality remains open (OPEN).

Taken together, the shared arithmetic clock acts as an unforgiving caliper: it eliminates naive power laws, monotone efficiencies, Gaussian determinants, Gibbs triangle weights, short walks, and single-shot post-selection as dynamical origins of the three-band spectrum, while the calibrated eight- and 23-zero supports stay pinned between a rigid 35-bit seventh-time prediction and a held-out $\mathrm{CP}$ deficit of at least $5.57\%$ ($6.0833\%$ on the eight-zero support, a property of that list which another set of eight zeros lowers below $10^{-6}$; the lower end on 23 zeros once the sixth time and the $|V_{cb}|^2$ offset are fixed, where the deficit is forced by the specified offset). Since external probability reweighting breaks at every turn, we must pivot inside the shell itself: can an intrinsic Wilson action built directly from the $529$ triangular plaquettes of the 19-point shell pull the dual clocks into a joint three-window flavor vacuum by pure energy minimization? That steep winding staircase is the subject of [Chapter 13](ch13-winding-ladder-and-joint-vacuum.md).
