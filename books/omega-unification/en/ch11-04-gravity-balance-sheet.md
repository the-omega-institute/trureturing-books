# 11.4 Honest Balance Sheet for Question 4: Model-Internal Proofs vs. First-Principles Gaps {#sec-ch11-honest-synthesis}

With Chapters 10 and 11 side by side, the cartography of Question 4 leaves no room for illusion.

On the side of **rigorously established model-internal results**, we have a solid body of algebraic theorems and exact certificates: zero-axiom simplicial coboundary nilpotency ([@thm-ou-ch10-coboundary-zero]), constructive quadratic right-angle spinor closure ([@thm-ou-ch10-sqrt2-spinor]), and the three-anchor Gram determinant identity ([@thm-ou-ch11-three-anchor-gram]) stand as Lean 4 kernel-verified algebraic foundations; inside specified discrete Regge and marker models, the long-wave conserved-source kernel delivers two positive-residue Lorentzian helicities $\pm 2$, ten primitive slicings with two adjacent layers give $AA^\dagger$ reflection positivity for reflection-symmetric nonnegative local bosonic weights, 25 local deficits invert all 20 curvature and 5 non-metricity components with exact determinant $-2{,}660{,}511{,}744$, and two-update three-marker rules restore two-derivative cubic Ward identities while coupling Riemann zeros directly to the Lorentz scalar $\operatorname{tr}(\mathcal{R}^3)$; on the induced-gravity side, the visible heavy-spectrum floors, the sharp $311 / 436 / 77{,}666$ singlet counts, the $4.22\times 10^{-120}$ UV cliff, are backed by exact rational and Arb interval certificates. The curvature density bound in §11.3.1 applies to the specified symmetric-origin balanced spectrum, four-layer prescription, and two-clock windows.

::: {.film src="four-layer-vacuum"}
**The visible spectrum alone leaves a vacuum energy far too large, hand-placed hidden fields are fragile, and the four-layer $(-1, 3, -3, 1)$ stencil cancels the divergences at every cutoff only to hit the Higgs tree potential (2 min 47 s).** On the logarithmic ladder at the left, magenta marks the visible floor $\Lambda G > 0.01180$ and the $1.5\times 10^{-7}$ forced by at most $310$ real singlets, amber marks the target $10^{-122}$; the screen computes the light-layer polarization $24 + 4 - 90 = -62$ and the visible total $-310$, a grid of $311$ dots turns amber at the $311$th, and the $122$-digit tuning and the $4.22\times 10^{-120}$ cutoff cliff are quoted from the chapter's certificates (cyan NUM). The green label is [@thm-ou-ch11-three-anchor-gram]; for two integer examples the Gram determinant comes out $25$ by the formula and by cofactor expansion, and $0$ when the third vector is the sum of the first two (computed on screen). Four cyan and magenta bars carry the weights $(-1, 3, -3, 1)$, whose moments of order $0$ to $2$ vanish while the third is $6$, and the shaded area is $I(0) = (9\ln 3 - 12\ln 2)/2 \approx 0.78487$; with $D = 4$ and the chosen rule $\mu = v^2/M$ the three zeros read $0.979478$, $0.991359$ and $0.967553$, conditional on those chosen inputs. The Higgs tree drop is recomputed on screen as $-1.3448\times 10^{-67}$, $55$ orders above the four-layer term; the red column is [@prob-ou-ch11-noncircular-gravity].
:::

Detailed quantitative boundary audits covering the universal species-scale floor, nonminimal-scalar unitarity and hybrid bare-Newton bounds, and the universal graded-vacuum Chebyshev ceiling with broken-$SU(2)$ negative-Newton matching (Sections 11.4.1–11.4.3) are collected in [Species-Scale, Nonminimal, and Chebyshev Vacuum Boundaries](ch11-species-nonminimal-and-chebyshev-boundaries.md).

In the induced-gravity model, four neutral scalars can leave a finite vacuum difference even when both full response curves agree. Take $x=M_*^2/m^2\in[a,1]$ with $a>0$, and write $y=1/x$. Let $S,D$ be finite nonnegative spectral measures, allowing continuous weights, for minimally coupled complex scalars and Dirac fields in the same charged representation. Let $L$ count minimally coupled neutral complex scalars with unit weight per field. With a common absolute calibration, the gauge and Newton curves determine $B=D+TS$ and $N=S+D/4+L$, respectively, where $T$ spreads each $x$ uniformly over $[0,x]$. The vacuum weight is $V=S-D/2+L$.

Write $\Delta$ for the second spectrum minus the first and $M_s(P)=\int y^s\,dP$. Uniform spreading gives $M_s(T\Delta S)=M_s(\Delta S)/(1-s)$ for $s<1$. Matching $B$ and $N$ then gives

$$
M_s(\Delta L)=(3/4-s)M_s(\Delta D),\qquad \Delta V=-3\Delta D/4.
$$

The matter moments are entire in $s$, so the identity extends to $s=2$. Matching the quartic, quadratic, and logarithmic divergence coefficients sets the moments of orders $0,1,2$ of $\Delta V$ to zero, and hence those of $\Delta D$ and $\Delta L$. At $p=3/4$, the same identity gives $M_p(\Delta L)=0$.

With at most three neutral fields per spectrum, the count and the first two power sums determine the multiset of squared masses when there are at most two fields. For three fields, those data fix $e_1=\sum_i y_i$ and $e_2=(e_1^2-\sum_i y_i^2)/2$. The remaining product $e_3$ strictly increases $\int_0^\infty t^{p-1}\log(1+e_1/t+e_2/t^2+e_3/t^3)\,dt$. Factoring inside the logarithm and substituting $t=y_i r$ in each term shows that this integral is a positive constant times $\sum_i y_i^p$. The fractional moment therefore fixes the product and all three masses, including multiplicities. With $\Delta L=0$, taking $s=0,-1,-2,\ldots$ fixes all ordinary $x$ moments of $D$ and $S$, hence the charged spectra and their vacuum contribution at every cutoff.

How precisely must the moments be measured to resolve three nearby equal-unit fields with squared masses in $[1,2]$? Take $c=3/2$ and $0<h\le1/4$. The triples $(c-h,c-h,c+2h)$ and $(c-2h,c+h,c+h)$ agree in their first two moments, yet their largest distance between sorted entries is $2h$. Expand $f(t)=t^{3/4}$ about $c$. Reflection cancels the even terms, and the centered cubic sums are $\pm6h^3$, so the third readings differ by $2f'''(c)h^3+O(h^5)$.

For any two such triples, let $\delta$ be the largest discrepancy in the three extracted moments and $d$ the largest paired distance. Then $d^3\le C\delta$ with $C=(568/5)2^{9/4}$. Count the fields up to each point on the mass axis. The difference of the two counts has total variation at most six and changes sign at most twice. Between the paired entries realizing $d$, the counts differ by at least one. Place a cut at each sign change, complete to two cuts with interval endpoints, and interpolate $f'$ at the cuts by a line. Since $f'''\ge(15/64)2^{-9/4}$, the interpolation remainder times the count difference has constant sign. The absolute value of its integral is at least $d^3(15/64)2^{-9/4}/12$. The first two moments control the contribution of the line, giving the stated bound even for repeated masses. If each extracted moment has absolute error at most $\varepsilon$, any triple fitting that tolerance is within $(2C\varepsilon)^{1/3}$ of the truth. At the midpoint of the two example readings every estimator incurs error at least $h$ for one triple, making one third the optimal uniform exponent. Error propagation from the original response data requires a separate estimate. [Integral bound and reproducible example](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7254859125)

When the two full curves agree exactly, how accurately can vacuum readings resolve the three fields? In the common dimensionless proper-time vacuum integral, expand $e^{-ty}$ to second order and integrate against $t^{-3}$. The coefficients of $1/u$ and $\log(1/u)$ are $A=-M_1(V)$ and $J=M_2(V)/2$. The moment identity above gives neutral first and second moment differences of $-\Delta A/3$ and $10\Delta J/3$, while the moment of order $p=3/4$ agrees exactly. Only the interpolating line then contributes to the upper bound on the count-difference integral. Its intercept and slope have magnitudes at most $9/8$ and $3/16$, respectively. Integration by parts gives
$$
d^3\le 2^{9/4}\left(\frac{96}{5}|\Delta A|+16|\Delta J|\right).
$$
When the truth and a fit both satisfy the tolerances of one observation, each coefficient discrepancy on the right is at most twice its tolerance.

Call the example triples above $U,Z$, in that order, and write $F(Y)=\sum_i Y_i^p$. Scaling $Z$ by $k=(F(U)/F(Z))^{1/p}$ preserves the fractional moment exactly. The cubic expansion above gives $k=1+5h^3/81+O(h^5)$. For sufficiently small positive $h$ both triples stay in the squared-mass window. Their middle entries differ by $2h+O(h^3)$, while the coefficient differences for $kZ$ relative to $U$ are $\Delta A=-5h^3/6+O(h^5)$ and $\Delta J=h^3/4+O(h^5)$. The spreading construction below needs only equality of the fractional moments, so it supplies nonnegative charged spectra with identical gauge and Newton curves for this pair. At the midpoint of the coefficient vectors both triples fit tolerances of order $h^3$, ruling out any uniform exponent above $1/3$. Extracting coefficients from finite-cutoff readings and allowing noise in the curves themselves each require further error estimates. [Coefficient bound and collision calculation](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7255215948)

For a four-field example with $a<1$, start at $y_i=1+i(a^{-1}-1)/5$ for $i=1,2,3,4$. The Jacobian of the sums of $y,y^2,y^p,y^2\log y$ has rows equivalent to evaluations of $1,y,y^{-1/4},y\log y$. A linear combination with four distinct zeros would have a second derivative with at least two zeros. Multiplying that derivative by $y^{9/4}$ gives $A+B y^{5/4}$, so $A=B=0$ and the remaining affine function must also vanish identically. The inverse function theorem lets us preserve the first three sums while increasing the fourth by any sufficiently small $\varepsilon>0$.

To realize the same two curves, obtain $\Delta D$ by spreading each point $x$ of $\Delta L$ along $tx$ with weight $t^{p-1}dt$ for $0<t<1$, and set $\Delta S=-\Delta L-\Delta D/4$. Below $a$ the spread has density $z^{p-1}M_p(\Delta L)=0$. Its ordinary moments satisfy $M_{-k}(\Delta D)=M_{-k}(\Delta L)/(p+k)$, which gives $M_{-k}(T\Delta S)=-M_{-k}(\Delta D)$ for every $k\ge0$. Thus $\Delta B=0$ by moment uniqueness and $\Delta N=0$ by construction. The negative and positive parts of each charged difference give finite nonnegative spectra for the two models.

Under the same proper-time prescription, define the dimensionless difference by $\Delta W(u)=\int_u^\infty H(t)t^{-3}\,dt$, where $H(t)=\int e^{-ty}\,d(\Delta V)$ and the common bare term cancels. The first three moments vanish, so $H(t)=O(t^3)$ at zero, and the mass window gives exponential decay at infinity. Integrating by parts twice and subtracting $y^2e^{-t}$ in the kernel for $H''$ gives

$$
\Delta W(0)=\frac12\int_0^\infty H''(t)\,\frac{dt}{t}=-\frac12M'_2(\Delta V)=-\frac3{10}M'_2(\Delta L)=-\frac3{10}\varepsilon.
$$

Here $\Delta W(0)=\lim_{u\downarrow0}\Delta W(u)$, $\int_0^\infty(e^{-ty}-e^{-t})\,dt/t=-\int_1^y dr/r$, and the factor $-3/10$ follows by differentiating the moment identity at $s=2$, where $M_2(\Delta D)=0$. Predicting the total physical cosmological constant still requires deriving the actual spectrum, the bare vacuum term, and the Higgs tree potential from the underlying dynamics. [Reproduction of the four-field example and its finite vacuum difference](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7252667611)

Keep the three squared masses $y_i>0$, the signed multiplicities $\nu_i$, and the local vacuum counterterm fixed. In the common dimensionless proper-time prescription, move each lower limit from $u$ to $\lambda_i u$, with a fixed multiplier $\lambda_i>0$. Write $v_i=\lambda_i y_i$ and $b_i=\nu_i y_i^2$. Substituting $z=y_i t/u$ in each difference integral $-\nu_i\int_u^{\lambda_i u}e^{-ty_i}t^{-3}\,dt$ gives

$$
\begin{aligned}
\Delta W(u)&=-u^{-2}F(u), & F(u)&=\int_0^\infty e^{-uz}z^{-3}G(z)\,dz,\\
G(z)&=\sum_i b_i\,\operatorname{sgn}(v_i-y_i)\,\mathbf 1_{[\min(y_i,v_i),\max(y_i,v_i)]}(z).
\end{aligned}
$$

The support of $G$ is compact and bounded away from zero. From $\partial_u e^{-uz}=-ze^{-uz}$ and the constant coefficient $1$, the formal differentiation rule $(Df)_j=(j+1)f_{j+1}$ gives the coefficient $(-z)^j/j!$. With $m_j=\int_0^\infty z^{j-3}G(z)\,dz$, termwise integration gives $\Delta W(u)=-m_0/u^2+m_1/u-m_2/2+O(u)$. The logarithmic divergence coefficient stays fixed. Matching the other ultraviolet coefficients and the cutoff-removed finite term gives $m_0=m_1=m_2=0$. [Formal differentiation rule in Omega Math §8.1](https://github.com/the-omega-institute/trureturing-books/blob/fb3ce7a6ca55c2571ee83d24c52cfb83c6b33133/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#L7)

The six endpoints give at most four sign changes of $G$. Choose a point $c$ between consecutive nonzero intervals of opposite sign. The operation $F\mapsto e^{-cu}(e^{cu}F)'$ multiplies the density by $c-z$, removing one sign change. For a nonzero density, repetition leads to an integral of strict sign on the real axis. Working backward by Rolle's theorem bounds the real zeros of $F$, counted with multiplicity, by four. The three vanishing moments already give a zero of multiplicity at least three at the origin. Agreement at two distinct positive cutoffs would exceed the bound, so $G=0$ almost everywhere and the matter vacuum difference vanishes at every positive cutoff.

One reading can miss a difference when the intervals overlap. Take $(y_i,v_i,\nu_i)=(1,4,128),(2,16/5,-64),(16/15,4/3,-225)$. Here $b_i=128,-256,-256$. Integrating $m_j=\sum_i b_i\int_{y_i}^{v_i}z^{j-3}\,dz$ gives $(m_0,m_1,m_2,m_3)=(0,0,0,128/15)$, so $F(u)=-64u^3/45+O(u^4)<0$ for sufficiently small positive $u$. On $[1,31/30]$ the positive mass of $z^{-3}G(z)$ is $3904/961$. The two negative intervals, $(16/15,4/3)$ and $(2,16/5)$, have total absolute mass $30$. Thus

$$
F(u)\ge \frac{3904}{961}e^{-31u/30}-30e^{-16u/15}>0
\qquad\text{for sufficiently large }u.
$$

Continuity and the zero count give exactly one simple positive zero. To predict the total vacuum energy, the common discrete partition function must still supply the heavy-shell thresholds and cutoff multipliers, and the calculation must include the bare vacuum term and the Higgs tree potential.

On the side of **non-circular first-principles derivation**, however, the original core problem remains open in full:

::: {.problem #prob-ou-ch11-noncircular-gravity title="Non-Circular Derivation of Covariant Lorentzian Gravity, Newton's Constant, and Dark Energy"}
Starting solely from the single minimal-arc master connection and one discrete partition function—without inserting a bare Regge action by hand, specifying an external area unit $A_*$, appending hundreds of hand-graded gauge singlets, tuning a proper-time cutoff $Q$, or postulating an equal-depth tree-level Higgs potential:

1. Derive an interacting four-dimensional Lorentzian covariant spin-2 theory that fixes the discrete time-transfer shear coefficient, controls the Euclidean conformal-mode instability, and maintains full diffeomorphism invariance;
2. Compute the physical Newton constant $G_N$ (the absolute Planck-to-electroweak scale ratio) with zero fitted parameters;
3. Independently predict both the positive sign and the $\Lambda G \sim 10^{-122}$ magnitude of the total effective cosmological constant after accounting for electroweak symmetry breaking and quantum loops.
:::

Across Volumes I–IV, each of the four grand-unification questions has now been mapped to its exact mathematical boundaries—and each has spotlighted its own favored Riemann zeros (#11661, #11934, #12207, #11366, #11431, #28325). Can a **single shared arithmetic clock** and a **single global weight-selection dynamics** reconcile all four questions simultaneously? Volume V turns to that cross-question reckoning.
