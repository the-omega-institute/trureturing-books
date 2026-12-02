# Appendix M Arithmetic Windows, Möbius Truncation, and Spectral-Perturbation Proofs {#sec-appendix-m}

In [Section 31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md), we traced the geometric anatomy of the Riemann $\zeta$ function from irreducible prime-arc path integrals ([§31.1.1](ch34-s28-s01-euler-paths.md)) and the critical-line half-density square law ([§31.1.2](ch34-s28-s02-half-density.md)) to the arithmetic `1—3—3—1` concept tower and Weil's explicit duality ([§31.1.3](ch34-s28-s03-explicit-duality.md)), before handing off to arithmetic pivot renormalization in [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md) and the Hermite–Biehler monotonicity lock in [§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md). The extensive analytic-number-theory proof apparatus built around explicit-formula windows—power sampling and auxiliary primes, Möbius truncation and Fourier recovery, weighted near-collision variance bounds and spectral perturbations, critical Mangoldt gaps, and late-window clusters—is gathered here so the main geometric narrative of [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) remains uninterrupted.

Finite approximation errors provide another kind of window: they restrict the rectangles in which hypothetical zeros could lie. The [annulus certificate in §31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-nyman-beurling-remainder) is most transparent in the Cayley disk. We first turn a trial function's integral into a finite rational certificate, then translate the error threshold back to real part and height, distinguishing endpoints inside the rectangle from limits on its open boundary. The [planar polygon construction in M.5.1](appendix-m-nyman-planar-certificates.md) retains shared anchor-error directions and uses the four directions of the actual residues to compute the worst inverse energy.

**From critical-line estimates to the Nyman norm.** The aim of natural-dilation approximation is convergence of finite syntheses in $L^2(dx)$ on the positive half-line. Let $f$ be a complex function in this space satisfying $\int_0^\infty |f(x)|x^{-1/2}\,dx<\infty$. Write $\mathcal M f(s)=\int_0^\infty x^{s-1}f(x)\,dx$. The [critical-line Mellin–Plancherel identity](lean:D5/S3/Weil/Analytic/NymanMellinL2.mellin_critical_norm_sq) gives

$$
\|f\|_2^2=\int_{\mathbb R}|\mathcal M f(1/2-2\pi i\xi)|^2\,d\xi
=\frac{1}{2\pi}\int_{\mathbb R}|\mathcal M f(1/2+it)|^2\,dt.
$$

Under $x=e^u$, the half-density $e^{u/2}f(e^u)$ preserves the original $L^2$ norm in logarithmic coordinates. Weighted absolute convergence also puts this half-density in $L^1(du)$, so its ordinary Fourier integral gives the critical-line readout. Bounds on the frequency integral then directly control the half-line error.

Set $s_\pm=1/2\pm\epsilon+it$. The [uniform ζ reflection estimate](lean:D5/S3/Weil/Analytic/NymanZetaReflectionBound.zeta_reflection_norm_le) supplies one $K>0$ such that $|\zeta(s_-)|\le K(1+|t|)^\epsilon|\zeta(s_+)|$ for every $t\in\mathbb R$ and $0\le\epsilon\le1/4$. The completed zeta functional equation reduces this step to the ratio of two Gamma factors. The product inequality holds at common zeros and gives the quotient estimate wherever $\zeta(s_+)\ne0$.

**Truncation at fixed damping.** Set $\rho_a(x)=\{1/(ax)\}$ and $\chi=\mathbf1_{(0,1]}$, and retain $f_{2\epsilon,N}=\sum_{a\le N}\mu(a)a^{-2\epsilon}\rho_a$. Write $f_{2\epsilon}$ for the corresponding infinite series. For each $x>0$, $\rho_a(x)=1/(ax)$ once $a>1/x$, so the series converges absolutely. The following derivation uses the critical-line theorem [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis).

Fix $0<\epsilon\le1/4$. For any fixed $\eta>0$, the Balazard–Saias estimate in Lemma 2.1 of Báez–Duarte with $\alpha=1/2$ and $\delta=\epsilon$ gives

$$
\sum_{a\le N}\mu(a)a^{-s_+}-\frac{1}{\zeta(s_+)}
=O_{\epsilon,\eta}\bigl(N^{-\epsilon/3}(1+|t|)^\eta\bigr).
$$

By Eq. (2.7) of that paper, the critical-line Mellin transform of $x^{-\epsilon}f_{2\epsilon,N}$ is the finite sum times $-\zeta(s_-)/s_-$. The Lindelöf bound that follows from the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), combined with the reflection estimate, gives $\lvert\zeta(s_-)\rvert\ll_{\epsilon,\eta}(1+|t|)^{\epsilon+\eta}$. Since $\lvert s_-\rvert^{-1}\ll(1+|t|)^{-1}$, the transform differs from its pointwise limit by $O_{\epsilon,\eta}(N^{-\epsilon/3}(1+|t|)^{-1+\epsilon+2\eta})$. Choose $2\eta<1/2-\epsilon$ so the square is integrable in $t$, including at $\epsilon=1/4$. Each weighted finite sum is $O(x^{-\epsilon})$ near zero and $O(x^{-1-\epsilon})$ at infinity. These bounds give both absolute convergence and square integrability for the Mellin–Plancherel identity above. The identity transfers the $L^2$ Cauchy property back to physical space, where the pointwise limit identifies the $L^2$ limit. Consequently

$$
\|x^{-\epsilon}(f_{2\epsilon,N}-f_{2\epsilon})\|_2
+\|f_{2\epsilon,N}-f_{2\epsilon}\|_2
\ll_\epsilon N^{-\epsilon/3}.
$$

Multiplication by $x^\epsilon$ can only decrease the norm on $(0,1]$. On $(1,\infty)$ the unweighted tail is bounded by $x^{-1}\sum_{a>N}a^{-1-2\epsilon}\ll_\epsilon x^{-1}N^{-2\epsilon}$. At $\epsilon=1/4$ the norm error is $O(N^{-1/12})$. The constants here may depend on the fixed damping parameter. [Báez–Duarte, §2, Lemma 2.1 and Eq. (2.7)](https://arxiv.org/abs/math/0202141v2)

**First-order Riesz weights.** In the same finite dilation space, give term $a$ the weight $1-a/X$. Let $S_X(t)=\sum_{1\le a\le\lfloor X\rfloor}\mu(a)a^{-s_+}(1-a/X)$. Fix $0<\epsilon<1/2$, $0<b<\epsilon$, and $\delta>0$. The contour estimate gives a single $C>0$ such that for every real $X\ge1$ and $t$,

$$
|S_X(t)-1/\zeta(s_+)|\le C X^{-b}(1+|t|)^\delta.
$$

The shifted contour stops at real part $-b$, so the reciprocal zeta factor is evaluated at real part at least $1/2+\epsilon-b$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives nonvanishing at each point in this half-plane where zeta is analytic. The reciprocal extends analytically through the zeta pole. The shift crosses only the pole of the Perron kernel at the contour variable $z=0$. [Main repository formalization](https://github.com/the-omega-institute/trureturing/issues/36666)

For fixed $0<\epsilon\le1/4$, take $\delta=1/16$ and use the right-line zeta growth bound with exponent $1/16$ at large heights. Continuity covers the remaining compact segment. Reflection and $|s_-|\ge(1+|t|)/5$ bound the squared error after multiplication by $\zeta(s_-)/s_-$ by $O_{\epsilon,b}(X^{-2b}(1+|t|)^{-7/4+2\epsilon})$. Integration gives $O_{\epsilon,b}(X^{-2b})$. The constant may depend on $\epsilon$ and $b$. [Right-line zeta growth](https://github.com/the-omega-institute/trureturing/blob/36e92a1039e6eb40dbe924fd04397a7fc0b97ba7/D5/S3/Weil/ZetaPntBounds/MobiusBoundaryClusterExclusion.lean#L474)

**The cutoff rate on the positive half-line (written derivation).** Still fixing $0<b<\epsilon\le1/4$, put $G_X(x)=x^{-\epsilon}\sum_{a\le\lfloor X\rfloor}\mu(a)a^{-2\epsilon}(1-a/X)\rho_a(x)$, and let $G(x)=x^{-\epsilon}f_{2\epsilon}(x)$. The whole-half-line identity $\int_0^\infty x^{s-1}\rho_1(x)\,dx=-\zeta(s)/s$ for $0<\Re s<1$ and the substitution $u=ax$ give $\mathcal M G_X(t)=-(\zeta(s_-)/s_-)S_X(t)$ in the angular frequency convention $\mathcal M g(t)=\int_0^\infty x^{-1/2+it}g(x)\,dx$. Each finite sum is $O(x^{-\epsilon})$ near zero and $O(x^{-1-\epsilon})$ at infinity, so it and its finite differences satisfy the square-integrability and absolute-convergence hypotheses of Mellin–Plancherel. [Báez–Duarte, §2.2, (2.6)–(2.7)](https://arxiv.org/pdf/math/0202141v2#page=4)

In a finite difference, the reciprocal zeta terms cancel. The bound above, $|u-v|^2\le2(|u|^2+|v|^2)$, and Mellin–Plancherel with measure $dt/(2\pi)$ give $\|G_Y-G_X\|_2^2\ll_{\epsilon,b}Y^{-2b}+X^{-2b}$. For each $x>0$, $\rho_a(x)\le1/(ax)$ gives a summable majorant $x^{-1-\epsilon}a^{-1-2\epsilon}$ independent of the cutoff, so $G_Y(x)\to G(x)$ along integer $Y\to\infty$. Fatou's lemma applied to the squared finite differences gives
$$
\|G-G_X\|_{L^2(0,\infty)}\ll_{\epsilon,b} X^{-b}\qquad (X\ge1).
$$
For $0<X<1$, the cutoff sum is empty. Its only weight at $X=1$ is zero, and $X^{-2b}\ge1$, so the same constant covers every $X>0$. Thus the limit is the stated fractional-part series in $L^2$. This estimate fixes the damping. Letting $\epsilon$ tend to zero requires separate control of the zeta quotient discussed below. [Fixed-damping Riesz rate on the positive half-line](lean:D5/S3/Weil/Analytic/NymanRieszHalflineRate.halfline_rate_fixed_damping)

**Poisson energy as the damping vanishes.** Put $s_0=1/2+it$ and write $\xi(s)=A(s)\zeta(s)$, where $A(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)$. Set $\Xi(z)=\xi(1/2+iz)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places all zeros of $\Xi$ on the real axis. Pairing opposite zeros gives the Hadamard product $\Xi(0)\prod_{\gamma>0}(1-z^2/\gamma^2)^{m_\gamma}$, with distinct positive zero ordinates $\gamma$ and analytic multiplicities $m_\gamma$. The product converges locally uniformly because $\sum_{\gamma>0}m_\gamma/\gamma^2<\infty$. The quotient

$$
B_\epsilon(z)=\frac{\Xi(z-i\epsilon)}{\Xi(z+i\epsilon)}
$$

is analytic in the upper half-plane and extends continuously to the real boundary because its denominator is nonzero on the closed half-plane. Each real zero lies at least as far from $z+i\epsilon$ as from $z-i\epsilon$, so comparison of the paired factors gives $|B_\epsilon(z)|<1$ for $\Im z>0$. On the real boundary conjugation symmetry gives $|B_\epsilon(t)|=1$. [Strict modulus bound in the upper half-plane](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_scattering_norm_lt_one)

For $a>0$, let $P_a(t)=a/[\pi(t^2+a^2)]$, the centered Cauchy probability density of scale $a$. The [upper half-plane Poisson energy identity](lean:D5/S3/Analytic/ShiftedXiPoisson/HalfPlanePoissonEnergy.cauchy_poisson_energy) applies to $F$ holomorphic in the open upper half-plane, continuous on its closure and bounded there in modulus by one. It gives

$$
\int_{\mathbb R}|1-F(t)|^2P_a(t)\,dt
=2(1-\Re F(ia))-\int_{\mathbb R}(1-|F(t)|^2)P_a(t)\,dt .
$$

Taking $F=B_\epsilon$ makes the last term zero by unit boundary modulus. [Shifted-quotient energy on the real line](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_boundary_energy)

$$
\int_{\mathbb R}|1-B_\epsilon(t)|^2P_a(t)\,dt
=2(1-\Re B_\epsilon(ia)).
$$

At $a=1/2$, functional symmetry gives the right side as $2(1-\xi(1-\epsilon)/\xi(1+\epsilon))=4\epsilon\,\xi'(1)/\xi(1)+O(\epsilon^2)$. The weighted error has Mellin readout $\mathcal M\bigl(x^{-\epsilon}f_{2\epsilon}+\chi\bigr)(s_0)=(1-\overline{B_\epsilon(t)}Q_\epsilon(t))/s_0$, where $Q_\epsilon(t)=A(s_+)s_0/(A(s_-)s_-)$.
For $0\le\epsilon\le1/8$, the [uniform completion-factor error bound](lean:D5/S3/Weil/Analytic/NymanCompletionFactorError.uniform_completion_factor_mellin_error) at $s_-=s_0-\epsilon$ and $s_+=s_0+\epsilon$ gives $\|(Q_\epsilon-1)/s_0\|_{L^2(dt/(2\pi))}\le K\epsilon$. The proof controls the complex quotient along the horizontal segment using the logarithmic derivative of Gamma and Grönwall's inequality. Since $dt/(2\pi|s_0|^2)=P_{1/2}(t)\,dt$, removing $Q_\epsilon$ gives the Poisson energy above. The cross term is $O(\epsilon^{3/2})$, so

$$
\|x^{-\epsilon}f_{2\epsilon}+\chi\|_2^2
=4\frac{\xi'(1)}{\xi(1)}\epsilon+O(\epsilon^{3/2})
=2(2+\gamma_{\mathrm E}-\log(4\pi))\epsilon+O(\epsilon^{3/2}).
$$

The last equality expands $\zeta(s)$ and $A(s)$ at $s=1$ and uses $\Gamma'(1/2)/\Gamma(1/2)=-\gamma_{\mathrm E}-2\log2$, with Euler's constant $\gamma_{\mathrm E}$.

**The unweighted error records multiplicity.** The finite unweighted Mellin transform uses $\sum_{a\le N}\mu(a)a^{-s_0-2\epsilon}$, which converges pointwise to $1/\zeta(s_0+2\epsilon)$ by the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the convergence criterion for the Möbius Dirichlet series in $\Re s>1/2$. Fixed-damping $L^2$ convergence identifies the unweighted error transform as $(1-\zeta(s_0)/\zeta(s_0+2\epsilon))/s_0$. Completion writes the zeta ratio as $\overline{B_\epsilon(t+i\epsilon)}A(s_0+2\epsilon)/A(s_0)$. For small $\epsilon$, the same logarithmic derivative estimate bounds the norm error of removing the $A$ ratio by $O(\epsilon)$.

Let $\mathcal Z$ be the set of distinct signed zero ordinates and put $c_m=\binom{2m}{m}/4^m$. For $\epsilon>0$, apply the same energy identity to $F=B_\epsilon(\,\cdot+i\epsilon)$ and use the paired product for its squared modulus. Each signed ordinate enters with its analytic multiplicity. The identity includes points where the numerator vanishes. [Shifted-quotient energy at height $\epsilon$](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_interior_energy)

$$
\begin{aligned}
\int_{\mathbb R}|1-B_\epsilon(t+i\epsilon)|^2P_a(t)\,dt
&=2\left(1-\frac{\Xi(ia)}{\Xi(i(a+2\epsilon))}\right)\\
&\quad-\int_{\mathbb R}\left[1-\prod_{\gamma\in\mathcal Z}
\left(\frac{(t-\gamma)^2}{(t-\gamma)^2+4\epsilon^2}\right)^{m_\gamma}\right]P_a(t)\,dt.
\end{aligned}
$$

Termwise logarithmic differentiation of the product shows that the coefficient of $\epsilon$ in the first term is $4\partial_a\log\Xi(ia)=4\pi\sum_{\gamma\in\mathcal Z}m_\gamma P_a(\gamma)$. For the second term, use scale $2\epsilon$ and depth $1$. [Uniform localization of the single-zero deficit](lean:D5/S3/Analytic/ShiftedXiPoisson/SingleZeroDeficit.poisson_deficit_localization) gives the contribution of a zero of multiplicity $m$ to the coefficient. The [deficit integral at depth one](lean:D5/S3/Analytic/ShiftedXiPoisson/SingleZeroDeficit.endpoint_deficit_mass) evaluates it in closed form,
$2P_a(\gamma)\int_{\mathbb R}[1-(u^2/(1+u^2))^m]\,du=4\pi m c_m P_a(\gamma)$
by the change of variables $t=\gamma+2\epsilon u$. For finitely many distinct ordinates the contributions add. At scale $2\epsilon$ and depth $1$ for both factors, the [two-zero deficit overlap bound](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitOverlap.poisson_deficit_overlap) gives a weighted overlap integral of order $O(\epsilon^3)$ for each fixed pair of distinct ordinates. Sum this bound over pairs in the finite set.

For the infinite tail, the [uniform Poisson deficit truncation bound](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitTail.poisson_deficit_tail) applies at scale $h=2\epsilon$ and depth $1$. Summing the individual losses and using $P_a*P_h=P_{a+h}$ first bounds the difference between the full and truncated product losses, integrated against $P_a(t)\,dt$ and divided by $\epsilon$, by $2\pi\sum_{\gamma\,\mathrm{in\ the\ tail}}m_\gamma P_{a+2\epsilon}(\gamma)$. The inequality $P_{a+h}\le(1+h/a)P_a$ gives the cited uniform bound $2\pi(1+2\epsilon/a)\sum_{\gamma\,\mathrm{in\ the\ tail}}m_\gamma P_a(\gamma)$. For $2\epsilon\le a$ the summable tail controls this error uniformly. We can therefore take the limit for a finite set of ordinates and then send the cutoff to infinity. The [uniform first-order limit of the infinite deficit product](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitFirstOrder.poisson_deficit_first_order) combines these steps for distinct centers and summable weights $m_\gamma P_a(\gamma)$, uniformly for depths $r\in[0,1]$.

[The first-order Poisson energy of the actual shifted quotient](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.shifted_xi_interior_energy_first_order) gives the coefficient $4\pi\sum_{\gamma\in\mathcal Z}m_\gamma(1-c_{m_\gamma})P_a(\gamma)$ for every positive Cauchy scale $a$. The anchor derivative contributes $4\pi\sum_\gamma m_\gamma P_a(\gamma)$. Subtract the deficit mass $4\pi\sum_\gamma m_\gamma c_{m_\gamma}P_a(\gamma)$ from the depth-one product. At scale zero the Cauchy measure is Dirac at zero and the first-order coefficient vanishes as $\epsilon$ tends to zero through positive values. Its [fourth-order energy coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.shifted_xi_interior_energy_dirac_fourth_order) in the two-sided limit $\epsilon\to0$ is $16(\sum_{\gamma>0}m_\gamma/\gamma^2)^2$. The sum for this endpoint uses one ordinate from each reflection pair. At positive scale $a=1/2$, the written Mellin–Plancherel comparison transfers the first-order Poisson coefficient to the arithmetic error and gives

$$
\|f_{2\epsilon}+\chi\|_2^2
=2\epsilon\sum_{\gamma\in\mathcal Z}
\frac{m_\gamma(1-c_{m_\gamma})}{\gamma^2+1/4}+o(\epsilon).
$$

The ratio of the unweighted to weighted leading coefficients is the average of $1-c_{m_\gamma}$ with weights proportional to $m_\gamma/(\gamma^2+1/4)$. Since $c_1=1/2$ and $c_m$ strictly decreases, the ratio is at least $1/2$, with equality exactly when all nontrivial zeros are simple. The fixed-damping cutoff rate, the weighted small-damping coefficient, and the arithmetic Mellin norm comparison for the unweighted error use written derivations. [Derivation and review record](https://github.com/the-omega-institute/trureturing-books/issues/4665)

**Continuous weights and recovery by multiplicity.** Vary the weight continuously between the two endpoints. For $k\in[0,1]$ put $\beta=1-k$ and consider the squared error of $x^{-\beta\epsilon}f_{2\epsilon}+\chi$. The critical-line Mellin transform of the finite synthesis uses $s_0-\beta\epsilon$, and for $(1+k)\epsilon<1/2$ its Möbius sum converges to $1/\zeta(s_0+(2-\beta)\epsilon)$. [The Riesz cutoff rate for continuous weights](lean:D5/S3/Weil/Analytic/NymanContinuousRieszRate.halfline_rate_continuous_weight) gives one constant $K_{\epsilon,b}$ for each fixed $0<b<\epsilon\le1/4$. After multiplication by $x^{k\epsilon}$, the finite Riesz synthesis and the infinite synthesis both belong to $L^2(dx)$ on the positive half-line. Their squared distance is at most $K_{\epsilon,b}X^{-2b}$ for every $k\in[0,1]$ and $X>0$. The multiplier is at most one on $0<x\le1$. On $x>1$, the Riesz loss at term $n$ is $\min(1,n/X)$, which accounts for the bias on retained terms and for the omitted tail. The bound $(n/X)^b$ controls both contributions. [The Mellin limit theorem](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.actual_mellin_limit) applies for $0<\epsilon\le1/4$ and every $k\in[0,1]$. The same Riesz cutoffs converge strongly on the half-line and give a pointwise limit on the frequency side when $(1+k)\epsilon<1/2$. An almost-everywhere convergent subsequence identifies that pointwise limit with the Fourier transform after logarithmic half-density transport, evaluated at $-t/(2\pi)$. At $(\epsilon,k)=(1/4,1)$ the strong limit in the weight parameter identifies the quotient away from the single pole frequency $t=0$, which has measure zero. Adding $\chi$ gives the symbol

$$
\frac1{s_0}-\frac{\zeta(s_0-\beta\epsilon)}
{(s_0-\beta\epsilon)\zeta(s_0+(2-\beta)\epsilon)}.
$$

The completed zeta ratio is $\overline{B_\epsilon(t+ik\epsilon)}$. Apply the completion-factor estimate above at $s_-=s_0-(1-k)\epsilon$ and $s_+=s_0+(1+k)\epsilon$. For $0\le\epsilon\le1/8$, the same $K$ bounds the norm correction by $K\epsilon$ for all $k\in[0,1]$. [The squared-norm identity](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.arithmetic_residual_norm_sq) integrates the squared modulus of this symbol against $dt/(2\pi)$. In the comparison with the completed quotient, the factor $|s_0|^{-2}$ converts this measure to the Cauchy density of scale $a=1/2$. For any fixed $a>0$, let $S_1=\sum_\gamma m_\gamma P_a(\gamma)$. The first term of the Poisson identity is $2(1-\Re B_\epsilon(i(a+k\epsilon)))=4\pi S_1\epsilon+O(\epsilon^2)$ uniformly in $k$.

The factor at $\gamma$ in the squared-modulus product is
$\bigl[1-4k\epsilon^2/((t-\gamma)^2+(1+k)^2\epsilon^2)\bigr]^{m_\gamma}$.
Set $t=\gamma+(1+k)\epsilon u$ and put

$$
r=\frac{4k}{(1+k)^2},\qquad
F(y)=\sum_\gamma P_a(\gamma)[1-(1-y)^{m_\gamma}],\qquad
G(r)=\int_{\mathbb R} F\!\left(\frac{r}{1+u^2}\right)du .
$$

[The Poisson energy identity at general height](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy) applies to a nonnegative shift $\epsilon$ and height $y$ with $h=y+\epsilon>0$, at a fixed nonnegative Cauchy scale $a$. At each signed ordinate $\gamma$, the squared-modulus product has factor $((t-\gamma)^2+(y-\epsilon)^2)/((t-\gamma)^2+h^2)$ raised to the analytic multiplicity. Here $y=k\epsilon$ and $h=(1+k)\epsilon$, so the ratio $\lambda=y/h=k/(1+k)$ gives depth $4\lambda(1-\lambda)=4k/(1+k)^2$.

[The uniform first-order energy of the actual shifted quotient](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy_first_order) gives the limit of the Poisson energy $E_a(h,\lambda)$ divided by $h$ as $h\to0^+$, uniformly in $\lambda\in[0,1]$. At each fixed $a>0$ the limit is $4\pi(1-\lambda)S_1-G(4\lambda(1-\lambda))$. At $a=0$ the measure is Dirac at zero and the uniform limit is zero. Since $h/\epsilon=1+k$ lies between one and two, normalization by $\epsilon$ preserves uniformity in $k\in[0,1]$. At $a=1/2$, [the half-line coefficient theorem](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.weighted_nyman_halfline_first_order) transfers this limit to the actual arithmetic residual. [The energy difference estimate](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.halfline_poisson_gap_uniform_little_o) gives $o(\epsilon^{3/2})$ uniformly in $k$ for the difference of the squared half-line norm and the shifted $\xi$ energy. The comparison uses $0<\epsilon\le1/8$ and the centered Cauchy measure at $a=1/2$. Away from the zero ordinates, the completed residual divided by $\sqrt\epsilon$ tends to zero. Its bounded $L^2$ norm and the fixed $L^2$ majorant for the normalized completion correction control the cross term. With $S_1$ and $G$ at this scale, the half-line limit reads

$$
\|x^{-(1-k)\epsilon}f_{2\epsilon}+\chi\|_2^2
=\epsilon C(k)+o(\epsilon),\qquad
C(k)=4\pi S_1-(1+k)G\!\left(\frac{4k}{(1+k)^2}\right).
$$

The value $C(0)$ gives $S_1$. The map $k\mapsto r$ is a strictly increasing bijection on $[0,1]$, so the full curve gives $G$. Substituting $y=r/(1+u^2)$ on the positive half-axis gives the Abel integral

$$
\frac{G(r)}r=\int_0^r \frac{F(y)y^{-3/2}}{\sqrt{r-y}}\,dy,\qquad
\int_0^z\frac{G(r)}{r\sqrt{z-r}}\,dr
=\pi\int_0^z F(y)y^{-3/2}\,dy .
$$

The first identity holds for $0<r\leq1$. In the second, take $0<z\leq1$ and write $W_m=\sum_{\gamma:m_\gamma=m}P_a(\gamma)$. The weights are nonnegative and have finite first moment $\sum_{m\ge1}mW_m=S_1$. The bound $0\le F(y)\le S_1y$ controls the weighted input by $S_1y^{-1/2}$. The two integrations can then be interchanged, and the middle integral is $\mathrm B(1/2,1/2)=\pi$. [Abel composition for the multiplicity profile](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityAbelComposition.profile_integral_abel_composition) Differentiation recovers $F(z)$ for $0<z<1$, and continuity gives $F(1)$. For $0<q<1$, the generating series is $F(1)-F(1-q)=\sum_{m\ge1}W_mq^m$. To compare two sequences, cancel the lower terms already known to agree, divide by the lowest remaining power, and let $q\to0^+$. The finite first moments ensure that the higher-order tail goes to zero after division. Thus any two nonnegative weight sequences with finite first moments that give the same $C(k)$ for every $k\in[0,1]$ agree at every multiplicity. At a fixed positive Poisson scale $a$, this determines the corresponding weights $W_m$. [Uniqueness from the complete coefficient curve](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityInversion.weights_eq_of_coefficient_eq)

**Exact sampling with a known multiplicity bound.** Fix $M\ge1$ and let the real weights be supported on $1,\ldots,M$. Then $F(y)=\sum_{j=1}^M f_jy^j$ with $f_1=S_1$. Integrating the terms over the real line gives the polynomial $G(r)/r=\sum_{j=1}^M f_j I_j r^{j-1}$, where $I_j=\int_{\mathbb R}(1+u^2)^{-j}\,du>0$. Its constant term is $\pi S_1$, determined by $C(0)$. Any $M-1$ distinct parameters in $(0,1]$ supply values at $M-1$ distinct positive depths. Interpolation determines all $f_j$, and the positive-degree coefficients of $F(1)-F(1-q)$ are the original weights. When $M=1$, the reading at zero suffices. [Uniqueness from samples including zero](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.anchored_samples_identify)

For any fixed set of fewer than $M$ samples, the linear map from weights to readings has a nonzero kernel vector. Its positive and negative parts give distinct nonnegative weights with identical readings. The lower bound allows the total mass to vary. [Collision with too few samples](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.fewer_samples_collision) These statements use exact readings. Error bounds for noisy readings depend on the sample locations.

**Error amplification in the inverse.** Apply the observation law to nonnegative multiplicity weights. For an integer $n\ge2$, set $\lambda=2/n$ and give both distributions a common mass $1-\lambda$ at $m=1$. Place the remaining mass $\lambda$ at $m=1+J$, where $J$ is binomial with parameters $(n,1/2)$. The first distribution conditions on odd $J$ and the second on even $J$. The binomial identities give $\mathbb E J=n/2$ under each condition, so both distributions have total mass one and first moment two. Their parity parts have disjoint support, giving first-moment weighted distance $2+4/n$. In the generating functions with $z=1-y$, the difference comes from $z(1-z)^n$, so $F^{(1)}(y)-F^{(2)}(y)=\lambda\,2^{1-n}(1-y)y^n$.

Write $I_n=\int_{\mathbb R}(1+u^2)^{-n}\,du$. Substituting $y=r/(1+u^2)$ gives the $G$ difference $\lambda\,2^{1-n}r^n(I_n-rI_{n+1})$. The beta integral gives $I_{n+1}/I_n=1-1/(2n)$. For $\Delta_n(k)=|C^{(1)}(k)-C^{(2)}(k)|$, the unweighted endpoint is exactly

$$
\Delta_n(1)=\frac{8}{n}\,2^{-n}\mathrm B(3/2,n-1/2)
\sim4\sqrt\pi\,2^{-n}n^{-5/2}.
$$

Set $x=n(1-r)$. Using $1+k=2/(1+\sqrt{1-r})$, for $x\in[0,n]$ we get

$$
\frac{\Delta_n(k)}{\Delta_n(1)}
=\frac{(1-x/n)^n[1+(2-1/n)x]}{1+\sqrt{x/n}}
\le (1+2x)e^{-x}\le 2/\sqrt e.
$$

At $x=1/2$ the left side tends to $2/\sqrt e$. Thus the uniform distance of the curves is asymptotic to $8\sqrt{\pi/e}\,2^{-n}n^{-5/2}$. These two abstract weights show that the inverse for general multiplicity weights lacks uniform continuity in the first-moment weighted distance even with total mass and first moment fixed. [Manual derivation and review](https://github.com/the-omega-institute/trureturing-books/issues/4677#issuecomment-7292936519)

**Recovering ordinates by varying the Poisson scale.** The Mellin norm above uses $a=1/2$. If the boundary coefficient $C_a(0)$ is available at varying scales, then $C_a(0)/(8a)=T(a^2)$, where

$$
u_\gamma=\gamma^{-2},\qquad
\nu=\sum_{\gamma>0}m_\gamma u_\gamma\delta_{u_\gamma},
\qquad T(x)=\int\frac{d\nu(u)}{1+xu}.
$$

Pairing signed ordinates leaves the sum over positive ordinates. They are bounded away from zero, and $\sum_{\gamma>0}m_\gamma u_\gamma<\infty$, so $\nu$ is a finite measure supported on $[0,R]$ for $R=\sup_\gamma u_\gamma$. The integral is analytic on $\mathbb C\setminus(-\infty,-1/R]$. Exact readings on any open interval of positive scales determine $T$ by the identity theorem. The Taylor coefficients at zero, $(-1)^j\int u^j\,d\nu$, determine the measure by polynomial approximation of continuous functions on $[0,R]$. Each nonzero atom gives the ordinate $u^{-1/2}$ and multiplicity $\nu(\{u\})/u$.

Finite readings can agree exactly. For $d$ distinct positive rational squared scales $x_i$, take $d+3$ distinct positive rational nodes $u_j$ and form

$$
D(x)=\frac{x\prod_{i=1}^{d}(x-x_i)}{\prod_{j=1}^{d+3}(1+xu_j)}
=\sum_{j=1}^{d+3}\frac{c_j}{1+xu_j}.
$$

Evaluating the partial fraction coefficients at $-1/u_j$ gives nonzero rational $c_j$ whose signs alternate with the ordered nodes. Since $D(0)=0$ and $xD(x)\to0$, we have $\sum_jc_j=0$ and $\sum_jc_j/u_j=0$. Multiply $|c_j|/u_j$ by a common denominator to get integer multiplicities on the distinct ordinates in the two sign groups. The spectra agree in total count, in the mass of $\nu$, and at all specified readings. The node count is sharp. With nonzero differences at $q$ nodes, equality of counts gives a common numerator of degree at most $q-2$. Equal mass and the $d$ positive scales give $d+1$ distinct roots, so $q\ge d+3$.

**Stability across all Poisson scales.** For $A>0$ use equally spaced nodes $u_j=A(1+j/n)$. Assign integer multiplicities $\binom nj$, separate the even and odd $j$, and divide both spectra's readings by their common positive count $2^{n-1}$. Each normalized $\nu$ has mass $3A/2$. Their supports are disjoint, so the difference has total variation norm $3A$. Put $h=A/n$. The $n$th finite difference of $1/(1+xu)$ and the identity $u/(1+xu)=(1-1/(1+xu))/x$ give

$$
|\Delta T(x)|=\frac{2^{1-n}n!h^n x^{n-1}}{\prod_{j=0}^n(1+xu_j)}
\qquad (x>0).
$$

The difference at $x=0$ is zero for $n\ge2$. Put $t=Ax$, $v=t/n$, and $c_j=1+j/n$. Extract $t^{n+1}\prod_jc_j$ from the denominator. The reciprocal of the remaining factor is $\prod_j(1+(nv c_j)^{-1})^{-1}$, which tends to $e^{-(\log2)/v}$ locally uniformly for $v>0$ by the logarithmic expansion and $n^{-1}\sum_j c_j^{-1}\to\log2$. The extracted coefficient in the transfer difference is $2^{1-n}A/\binom{2n}{n}$ times $t^{-2}$. Multiplication by $8\sqrt{x}$ gives the Poisson energy difference per positive ordinate counted with multiplicity. The two maxima arise from $v^{-p}e^{-(\log2)/v}$ with $p=2$ and $p=3/2$. The large-$v$ tail is bounded by $v^{-p}$. For small $v$, use $c_j\le2$ and the degree-three binomial term in the denominator to bound the profile by $O(v^{3-p})$. The maxima therefore converge to the corresponding values at $v=\log2/p$, giving

$$
\begin{aligned}
\sup_{x\ge0}|\Delta T(x)|
&\sim\frac{8A\sqrt\pi}{e^2(\log2)^2}\,8^{-n}n^{-3/2},\\
\sup_{a>0}|\Delta C_a(0)|
&\sim16\sqrt{\pi A}\left(\frac{3}{2e\log2}\right)^{3/2}8^{-n}n^{-1}.
\end{aligned}
$$

The two finite spectra measure inverse error in total variation for the boundary observation law. The reconstruction and asymptotics are manual derivations. [Derivation and review](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293075249)

**Minimal finite sampling and transport distance.** With total count and reciprocal-square mass known, $2m-2$ distinct positive real scales suffice to identify spectra with at most $m$ distinct positive ordinates each. A difference has at most $2m$ active nodes, while a nonzero numerator with the required roots needs $2m+1$. For $m\ge2$, at any $2m-3$ distinct positive rational squared scales the alternating construction gives two spectra of exactly $m$ nodes each. For $m=1$, a nonempty spectrum has a single $u$ equal to mass divided by count.

For the even and odd grid spectra, the absolute cumulative difference of the count probabilities between $u_k$ and $u_{k+1}$ is $2^{1-n}\binom{n-1}{k}$. For the two $\nu$ measures divided by their mass $3A/2$, the corresponding difference is $\tfrac23\,2^{1-n}[\binom{n-1}{k}+\binom{n-2}{k-1}]$, with negative lower indices giving zero. Both follow from alternating binomial sums, and each sums to one over $k$. In one dimension $W_1$ is the integral of the absolute cumulative difference, so both pairs of probability measures have $W_1=A/n$. The error over all scales decreases as $8^{-n}$ times a power of $n$. Thus on these normalized spectra with growing size, no positive-exponent Hölder bound can hold with a constant independent of size. [Sampling threshold and transport verification](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293207509)

**The logarithmic modulus on a fixed interval of scales.** Let two normalized spectra be supported on $[0,R]$, with uniform error $\delta$ between their $T$ readings on a fixed positive interval. Choose a closed subinterval $x=x_0+ht$, $-1\le t\le1$, and shrink $h$ so $r=hR/(1+x_0R)<1/3$. Multiply the difference of the measures by $(1+x_0u)^{-1}$ and push it forward by $v=hu/(1+x_0u)$ to obtain $\eta$ on $[0,r]$. The readout is $\sum_{j\ge0}(-t)^jm_j$, where $m_j=\int v^j\,d\eta$. The geometric tail after degree $M$ is $O(r^M)$. Each Chebyshev coefficient on $[-1,1]$ is bounded by twice the supremum of the polynomial, and the Chebyshev recurrence bounds the monomial coefficient sum of its $j$th basis polynomial by $3^j$. Hence

$$
\max_{0\le j\le M}|m_j|\le C3^M(\delta+r^M).
$$

Take any 1-Lipschitz test function $f$ and use equal mass to set $f(0)=0$. The transformed function $g(v)=(1+x_0u(v))f(u(v))$ has uniform bounds on its size and Lipschitz constant, since $u(v)=v/(h-x_0v)$ has a denominator bounded away from zero on $[0,r]$. [Jackson approximation](https://doi.org/10.1090/S0002-9947-1912-1500930-2) gives a polynomial of degree at most $N$ with error $O(1/N)$. One construction convolves $g(r(1+\cos\theta)/2)$ with the normalized kernel $\bigl(\sin(m\theta/2)/\sin(\theta/2)\bigr)^4$. Before normalization its mass is $\Theta(m^3)$ and its first absolute moment is $O(m^2)$. The resulting even trigonometric polynomial has degree $2m-2$. After rescaling by $t=2v/r-1$, the preceding Chebyshev bound gives monomial coefficient sum at most $CL^N$ with $L=3(1+2/r)$.

Integrating the polynomial against $\eta$ and adding the approximation error gives $C/N+CL^N3^M(\delta+r^M)$. Choose $M=kN$ with $L(3r)^k<1$, followed by $N=\lfloor\log(1/\delta)/(2\log(L3^k))\rfloor$. The two additional errors are bounded by $\sqrt\delta$ and an exponentially decaying quantity in $N$. [Kantorovich–Rubinstein duality](https://doi.org/10.1090/gsm/058) gives $W_1\le C/\log(1/\delta)$. At $\delta=0$, analytic uniqueness gives equality of the spectra. The odd and even integer spectra have exponentially small differences on the full scale axis, giving the matching logarithmic lower bound on every fixed positive interval. The bounds concern normalized spectra with unbounded size. [Derivation and review of the logarithmic modulus](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293339333)

**Finite samples of the scale.** On the same subinterval take $d$ Chebyshev–Gauss nodes $t_i=\cos((2i+1)\pi/(2d))$ for $0\le i<d$. For $M<d$, the products of the truncated polynomial with the required Chebyshev basis functions have degrees at most $2d-2$, so the coefficients follow from discrete orthogonality. Each coefficient is bounded by twice the maximum node value in modulus, giving the same moment estimate. Impose $kN<d$ in the choice of $N$. The result is

$$
W_1\le C\left(\frac1d+\frac1{1+\log_+(1/\delta)}\right).
$$

At $\delta=0$ the second term is zero. For a small degree budget use $W_1\le R$. The squared scales can be replaced by distinct positive rationals within $e^{-cd}$ of the ideal scales. Each normalized transform is $R$-Lipschitz on the positive axis, so the additional pairwise error is at most $2Re^{-cd}$ and the bound keeps the same order.

For any $d$ preassigned distinct positive rational squared scales, put $d+3$ equally spaced $u_j$ in $[A,2A]\subset[0,R]$. The partial-fraction construction gives two integer-multiplicity spectra that agree at all observations. After dividing by their common reciprocal-square mass, every transport between the two supports moves through at least one grid spacing $A/(d+2)$. Together with the logarithmic noise lower bound over all widths, this gives the sharp order for fixed sampling designs. [Finite-sampling derivation and review](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293443137)

**Sharp exponents with a fixed support bound.** Suppose two probability spectra are supported on a fixed $[A,R]\subset(0,\infty)$, each with at most $m\ge2$ positive ordinates and the same count invariant $\int u^{-1}\,d\nu$. Let $\delta$ be the maximum reading difference at $d=2m-2$ distinct positive squared scales. For sufficiently small differences and within-spectrum separation $\sigma$, the worst possible $W_1$ error has order

$$
\min\{\delta^{1/(2m-1)},\,\delta\sigma^{-(2m-2)}\}.
$$

The $q\le2m$ active nodes give a common denominator $Q(x)=\prod_j(1+xu_j)$. The equal count bounds the numerator degree by $q-2$, and equal mass supplies its value at zero. Interpolating with that value and the $d$ fixed readings bounds all numerator coefficients by $O(\delta)$. Since $Q(0)=1$ and all $u_j\le R$, the first $2m$ Taylor coefficients of the reading difference are also $O(\delta)$. These give the moment errors from degrees zero through $2m-1$.

Smooth each 1-Lipschitz test function at scale $\eta$ by convolution. The error is $O(\eta)$ and its $j$th derivative is $O_j(\eta^{1-j})$. Newton interpolation at the active nodes and the divided-difference mean value theorem bound the resulting polynomial's monomial coefficient sum by $O(\eta^{-(q-2)})$. Hence $W_1\le C[\eta+\delta\eta^{-(2m-2)}]$. Take $\eta=\delta^{1/(2m-1)}$. With separation, at least two of any three active nodes have the same sign of the mass difference, so the span is at least $\sigma$. First divided differences are bounded by one, and each higher order in the recurrence costs at most $2/\sigma$. Interpolating the original test function gives $W_1\le C\delta\sigma^{-(2m-2)}$ even with arbitrarily small positive weights.

For $n=2m-1$, put the binomial parity spectra at $u_j=U+(j-n/2)h$. Both have raw count $2^{n-1}$ and reciprocal-square mass $2^{n-1}U$. The finite difference formula gives $\Theta(h^n)$ at each fixed positive scale, and the cumulative mass formula gives $W_1=h$. This family attains the collision exponent.

For joint control, put interleaved pairs $U+jS$ and $U+jS+\tau$ inside $[A,R]$ for $0\le j<m$. Choose $S$ of order $\max(\sigma,\delta^{1/n})$ with $S\ge\sigma$, and let $\tau$ be a sufficiently small constant times $\delta S^{-(n-1)}$. Use the partial fractions with numerator $x\prod_{i=1}^{d-1}(x-x_i)$. Each coefficient denominator contains one difference of order $\tau$ and all other differences are of order $S$. After normalization the last reading differs by $O(\tau S^{n-1})$ and the first $d-1$ readings agree. Every transport across the two supports moves at least $\tau$, giving the matching lower bound. Rational nodes and rational squared scales allow the weights to be cleared to integer multiplicities, with common count and mass within each pair. These error bounds are manual derivations. [Finite-spectrum stability and review](https://github.com/the-omega-institute/trureturing-books/issues/4698#issuecomment-7293706305)

::: {.remark #rem-appm-nyman-zero-tail-rate title="Zero-Tail Balancing and Preservation of the First-Li Rate (Manual derivation)"}
The upper tail can be removed exactly, but convergence to zero and a sharp rate require separate checks. Use the notation of [@prop-ch34-nyman-beurling-frozen-facts]. For $N\ge1$ and real coefficients $c=(c_1,\ldots,c_N)$, put

$$
\begin{aligned}
v_c&=\sum_{k=1}^Nc_k\rho_k,& R(c)&=\|\chi-v_c\|_{L^2(0,\infty)}^2,\\
S(c)&=\sum_{k=1}^N\frac{c_k}{k},&
b_1&=c_1-S(c),\qquad b_k=c_k\quad(2\le k\le N).
\end{aligned}
$$

Then $\sum_kb_k/k=0$, and $v_b=v_c-S(c)\rho_1$ remains in the same $V_N$. Write $r_1=\rho_1|_{(0,1)}$, $a=\|r_1\|_2\le1$ and $u=(\chi-v_c)|_{(0,1)}$. Since $v_c(x)=S(c)/x$ for $x>1$, the exact splitting and balancing estimates are

$$
\begin{aligned}
R(c)&=\|u\|_2^2+|S(c)|^2,\\
R(b)&=\|u+S(c)r_1\|_2^2
\le(1+a^2)R(c)\le2R(c),\\
\left|\sqrt{R(b)}-\sqrt{R(c)}\right|
&\le\sqrt{1+a^2}\,|S(c)|\le\sqrt2\,|S(c)|.
\end{aligned}
$$

The first identity uses $\int_1^\infty x^{-2}dx=1$. For the second, apply the triangle inequality and then Cauchy–Schwarz to $(\|u\|_2,|S(c)|)$ and $(1,a)$. The third uses the reverse triangle inequality on the full half-line and $\|\rho_1\|_2^2=1+a^2$. These are **manual derivations, not separately checked in Lean**. The same balancing mechanism is implemented upstream as `finite_error_split` and `centered_approximation` in [NymanTailCentering](https://github.com/the-omega-institute/trureturing/blob/01dfcc3a5664a780272215e8d52097c685ecbb0b/D5/S3/Observer/Hilbert/NymanTailCentering.lean); that source link does not replace a frozen declaration in this book. For $N=0$, take both vectors as empty sums: $S=0$, $R=1$, and the estimates still hold.

Thus any full-space trial errors tending to zero still tend to zero after balancing. To preserve the first Li constant, a sufficient additional condition on the same real trial sequence is

$$
N_j\ge2,\qquad N_j\longrightarrow\infty,\qquad
\sqrt{\log N_j}\,|S(c^{(j)})|\longrightarrow0.
$$

Multiply the preceding square-root estimate by $\sqrt{\log N_j}$. The two nonnegative scaled error roots differ by a quantity tending to zero, so their squares have the same lower limit, including $+\infty$:

$$
\liminf_j R(b^{(j)})\log N_j
=\liminf_j R(c^{(j)})\log N_j.
$$

This needs the tail-moment condition, without requiring the entire scaled-error sequence to be bounded. The splitting alone gives only $|S(c)|^2\le R(c)$; even bounded scaled errors yield only $|S(c)|\sqrt{\log N}=O(1)$ from this estimate, rather than the required convergence to zero.

**Rational rounding with exact balance.** Balanced real coefficients can still be approximated by rational coefficients while keeping the tail moment exactly zero. Given a balanced real vector $b$ and positive rational tolerance $\eta$, choose rational $B\ge\max\{1,\sqrt{R(b)}\}$ and set $\tau=\min\{1,\eta/[2(2B+1)]\}$. For $N\ge2$, round only the free coordinates $k\ge2$, then define

$$
\sum_{k=2}^N|q_k-b_k|\le\frac\tau2,\qquad
q_1=-\sum_{k=2}^N\frac{q_k}{k}.
$$

Density of the rationals supplies such a $q$. The synthesized difference is $\sum_{k=2}^N(q_k-b_k)(\rho_k-\rho_1/k)$ and has zero upper tail. Each basis function has norm at most $1$ on $(0,1)$, so

$$
\|v_q-v_b\|_2\le\frac32\sum_{k=2}^N|q_k-b_k|\le\tau,
\qquad |R(q)-R(b)|\le2B\tau+\tau^2\le\frac\eta2.
$$

For $N=1$, balance forces $b_1=0$, so take $q_1=0$; for $N=0$, take the empty vector. Now compute $C,A_j$ for this $q$ as in [@rem-appm-nyman-breakpoint-certificate], and choose an integer $M\ge\max\{1,2C^2/\eta\}$. Since $S(q)=0$, that breakpoint certificate reduces exactly to

$$
\begin{aligned}
U_M^{\mathrm{bal}}(q)&=\frac{C^2}{M}
 +\sum_{j=1}^{M-1}\frac{A_j^2}{j(j+1)},\\
d_N^2&\le R(q)\le U_M^{\mathrm{bal}}(q),\\
0&\le U_M^{\mathrm{bal}}(q)-R(q)\le\frac{C^2}{M},\qquad
|U_M^{\mathrm{bal}}(q)-R(b)|\le\eta.
\end{aligned}
$$

The finite certificate contains only rational numbers and needs no logarithm intervals. For a sequence satisfying the tail-moment condition above, take $\eta_j=1/N_j$. This gives balanced rational certificates $U_j=U_{M_j}^{\mathrm{bal}}(q^{(j)})$ in the same dimensions, with $\liminf_jU_j\log N_j$ equal to the original trial sequence's scaled-error lower limit. The extra moment condition here concerns balancing along $\rho_1$; [@rem-appm-nyman-balanced-rank-one] removes it by using the projected tail direction. The original sharp trial sequence required by [@prob-appm-nyman-first-li-subsequence-rate] is still missing, and simplicity remains open.
:::

::: {.remark #rem-appm-nyman-breakpoint-certificate title="Nyman Trial-Error Certificates at Reciprocal Breakpoints (Manual derivation)"}
Use $\chi,\rho_k,V_N,d_N$ from [@prop-ch34-nyman-beurling-frozen-facts]. Fix an integer $N\ge0$, rational coefficients $q_1,\dots,q_N$ and a cutoff integer $M\ge1$, and put

$$
\begin{aligned}
f_q(x)&=\chi(x)-\sum_{k=1}^Nq_k\rho_k(x),\qquad R(q)=\|f_q\|_{L^2(0,\infty)}^2,\\
S&=\sum_{k=1}^N\frac{q_k}{k},\qquad C=1+\sum_{k=1}^N|q_k|,\\
A_j&=1+\sum_{k=1}^Nq_k\left\lfloor\frac jk\right\rfloor\qquad(1\le j<M).
\end{aligned}
$$

Empty sums are zero. Given rational numbers $L_j,H_j$ satisfying

$$
L_j\le\log\frac{j+1}{j}\le H_j,
\qquad
\ell_j=\begin{cases}L_j,&A_jS\ge0,\\H_j,&A_jS<0,\end{cases}
$$

the following rational number bounds the actual trial error:

$$
\begin{aligned}
U_M(q)&=\frac{C^2}{M}+S^2+
\sum_{j=1}^{M-1}\left(\frac{A_j^2}{j(j+1)}+S^2-2A_jS\ell_j\right),\\
d_N^2&\le R(q)\le U_M(q).
\end{aligned}
$$

This is a **manual derivation, not separately checked in Lean**. Approximate computation may select $q$, which is then fixed as a rational vector for certification.

**Proof.** If $1/(j+1)<x<1/j$, then $j<1/x<j+1$. No integer multiple of $k$ lies strictly between these consecutive integers, so $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$. Thus $f_q(x)=A_j-S/x$, and integration on each interval gives

$$
\int_{1/(j+1)}^{1/j}|f_q(x)|^2\,dx
=\frac{A_j^2}{j(j+1)}-2A_jS\log\frac{j+1}{j}+S^2.
$$

The breakpoints form a null set. On the lower tail $0<x<1/M$, the bounds $0\le\rho_k(x)<1$ give $|f_q(x)|\le C$. On the upper tail $x>1$, we have $f_q(x)=-S/x$. Hence

$$
0\le\int_0^{1/M}|f_q(x)|^2\,dx\le\frac{C^2}{M},
\qquad \int_1^\infty|f_q(x)|^2\,dx=S^2.
$$

The sign of $A_jS$ determines the choice of $\ell_j$ that bounds each logarithmic term from above. Adding the intervals and using $\sum_kq_k\rho_k\in V_N$ proves the claim. The same calculation also yields

$$
0\le U_M(q)-R(q)\le\frac{C^2}{M}
+2\sum_{j=1}^{M-1}|A_jS|(H_j-L_j).
$$

For a fixed rational vector $q$, increasing $M$ and then refining the finitely many logarithm intervals therefore approximates the actual trial error from above to any prescribed positive accuracy. $\square$

The logarithm intervals themselves can be generated by finite rational arithmetic. Set $r_j=1/(2j+1)$ and, for any integer $p\ge0$, take

$$
\begin{aligned}
L_{j,p}&=2\sum_{n=0}^{p-1}\frac{r_j^{2n+1}}{2n+1},\\
H_{j,p}&=L_{j,p}+\frac{2r_j^{2p+1}}{(2p+1)(1-r_j^2)}.
\end{aligned}
$$

Integrating the geometric series gives $\log\frac{j+1}{j}=2\sum_{n\ge0}r_j^{2n+1}/(2n+1)$. Its tail is positive; replacing the denominators by $2p+1$ and summing the resulting geometric series gives the bounds above. Here $0<r_j\le1/3$, so the interval width tends to zero as $p\to\infty$. As a boundary check, $q=0$ gives $S=0$, $C=A_j=1$, and telescoping gives $U_M=1/M+\sum_{j<M}1/(j(j+1))=1=R(0)$, including the cases $N=0$ or $M=1$.

**Rational certificates preserve analytic trial rates (manual derivation).** Accuracy for a fixed rational vector does not yet handle trials that change with $N$: coefficient rounding must share the same squared-error budget. Extend the definition of $R(c)$ above to real coefficients $c\in\mathbb R^N$. For every $N\ge1$, such $c$, and positive rational tolerance $\eta$, there are a rational vector $q$ and finite integers $M,p$ such that the certificate using the above $L_{j,p},H_{j,p}$ satisfies

$$
d_N^2\le R(q)\le U_M(q),\qquad
|U_M(q)-R(c)|\le\eta.
$$

First control rounding on the full half-line. Substitute $u=kx$, then use $\rho_1<1$ on $(0,1)$ and $\rho_1=1/x$ on $(1,\infty)$ to obtain

$$
\|\rho_k\|_2^2=\frac{\|\rho_1\|_2^2}{k}\le\frac2k,
\qquad
\left\|\sum_{k=1}^N(q_k-c_k)\rho_k\right\|_2
\le\sum_{k=1}^N|q_k-c_k|\sqrt{\frac2k}
\le2\sum_{k=1}^N|q_k-c_k|.
$$

Choose a rational $B\ge\max\{1,\sqrt{R(c)}\}$ and put

$$
\tau=\min\left\{1,\frac{\eta}{2(2B+1)}\right\},
\qquad |q_k-c_k|\le\frac{\tau}{2N}.
$$

Density of the rationals supplies such a $q$. The norm of the residual difference is at most $\tau$, so expanding their squared norms gives

$$
|R(q)-R(c)|\le2B\tau+\tau^2
\le(2B+1)\tau\le\frac\eta2.
$$

Now compute $C,S,A_j$ from this $q$ and choose an integer $M\ge\max\{1,4C^2/\eta\}$. Set $T_M=\sum_{j=1}^{M-1}|A_jS|$ and choose an integer $p\ge0$ with $9^p\ge6(1+T_M)/\eta$. Since $r_j\le1/3$, every logarithm interval has width

$$
H_{j,p}-L_{j,p}
\le\frac{3}{4(2p+1)9^p}\le\frac{3}{4\cdot9^p}.
$$

The preceding integral remainder estimate therefore gives

$$
0\le U_M(q)-R(q)
\le\frac{C^2}{M}+\frac{3T_M}{2\cdot9^p}
\le\frac\eta2.
$$

Combining the two estimates yields $-\eta/2\le U_M(q)-R(c)\le\eta$, proving the claimed approximation; the upper-tail term $S^2$ is retained throughout. If the original coefficients are complex, taking real parts can only reduce the error: the target and basis functions are real, so $R(c)=R(\operatorname{Re}c)+\|\sum_k\operatorname{Im}(c_k)\rho_k\|_2^2$. Thus restricting to real coefficients loses no attainable upper-bound rate.

In particular, for any real trial sequence with $N_j\to\infty$ and $N_j\ge2$, choose positive rational $\eta_j$ with $\eta_j\log N_j\to0$ (for example, $\eta_j=1/N_j$). The construction gives finite rational certificates $U_j$ in the same dimensions, with

$$
\liminf_{j\to\infty}U_j\log N_j
=\liminf_{j\to\infty}R(c^{(j)})\log N_j.
$$

For fixed $N$, taking the infimum over all rational $q$ and finite $M,p$ likewise gives $\inf U_M(q)=d_N^2$: one direction follows from the certificate bound; for the other, first choose a real trial approaching the distance and then let $\eta\downarrow0$. Rational certification therefore preserves an assumed sharp rate. The trial sequence attaining the first Li mass required by [@prob-appm-nyman-first-li-subsequence-rate] and control of its computational cost remain to be established.
:::

When the tail moment $S=0$, the upper-tail term and every logarithmic term in this integral certificate vanish together. To decide whether this constraint preserves the sharp rate required by the first Li mass, we need the actual cost at the optimal approximant.

::: {.remark #rem-appm-nyman-balanced-rank-one title="The Exact Rank-One Correction for Zero-Tail Nyman Distance (Manual derivation)"}
Use the functions and distances of [@prop-ch34-nyman-beurling-frozen-facts], assuming neither RH nor simplicity throughout this calculation. Work below in the real space $H=L^2((0,\infty),\mathbb R)$: the target and basis functions are real, so imaginary coefficients only increase the squared error, and the real span has the same distance as the original complex span. Define the unit tail vector

$$
t(x)=\begin{cases}0,&0<x<1,\\x^{-1},&x>1.\end{cases}
\qquad \|t\|_2^2=1,\qquad \langle\chi,t\rangle=0.
$$

Endpoint values do not affect the $L^2$ classes. Let $P_N$ be the orthogonal projection onto the real Nyman span, and put

$$
\begin{aligned}
p_N&=P_N\chi,&u_N&=P_Nt,\\
\alpha_N&=\|u_N\|_2^2,&\mu_N&=\langle p_N,t\rangle,\\
W_N&=\{v\in V_N:\langle v,t\rangle=0\},&
\widetilde d_N&=\operatorname{dist}(\chi,W_N).
\end{aligned}
$$

Here $V_N$ denotes the corresponding real span. Since $\rho_k(x)=1/(kx)$ for $x>1$, every $v=\sum_{k\le N}c_k\rho_k$ satisfies $\langle v,t\rangle=\sum_{k\le N}c_k/k$; thus $W_N$ consists exactly of trials with identically zero upper tail. For every $N\ge1$, the exact formulas are

$$
\begin{aligned}
P_{W_N}\chi&=p_N-\frac{\mu_N}{\alpha_N}u_N,\\
\widetilde d_N^2&=d_N^2+\frac{|\mu_N|^2}{\alpha_N},
\qquad \frac12\le\alpha_N\le1.
\end{aligned}
$$

These are **manual derivations, not separately checked in Lean**; the existing frozen projection formula does not automatically give this constrained correction Lean evidence.

**Proof.** For $v\in V_N$, the projection property gives $\langle v,t\rangle=\langle v,u_N\rangle$. Hence $W_N$ is the hyperplane inside $V_N$ perpendicular to $u_N$, and $\langle p_N,u_N\rangle=\mu_N$. To exclude a zero denominator, use $\rho_1\in V_N$, $\langle\rho_1,t\rangle=1$, and

$$
1=|\langle\rho_1,u_N\rangle|^2
\le\|\rho_1\|_2^2\alpha_N\le2\alpha_N.
$$

The last step integrates $0\le\rho_1<1$ on $(0,1)$ and $\rho_1=1/x$ on $(1,\infty)$; contractivity of projection also gives $\alpha_N\le1$. Therefore $p_N-(\mu_N/\alpha_N)u_N\in W_N$, with its difference from $p_N$ perpendicular to $W_N$, while $\chi-p_N$ is perpendicular to all of $V_N$. The two orthogonal decompositions give the stated projection and squared distance. $\square$

The [complete projection and certificate argument in §M.5](appendix-m-nyman-gram-certificates.md) develops the Gram representation, the limiting projection factor, and direct balancing of individual trials. It also bounds the balancing coefficients from certified preconditioned Gram data and converts that conditioning bound into an explicit rational breakpoint cutoff. The construction preserves the distinction between an available sharp original trial and a finite certificate for its balancing error.
:::

With or without the zero-tail constraint, the integral certificate supplies the $U$ needed by the rectangle criterion below: once the finite rational computation of $U_M(q)$ meets the relevant threshold, it excludes that region. The certificate alone does not guarantee that any specified $q,M$ meets the threshold.

::: {.remark #rem-appm-nyman-rectangle-infimum title="Nyman Rectangle Thresholds for Any Positive Lower Height (Manual derivation)"}
Put $b=\tfrac12+\delta$, where $0<\delta<\tfrac12$, and let $0<h\le T$. On the geometric region

$$
\mathcal R_{\delta,h,T}=\{\beta+i\gamma:b\le\beta<1,\ h\le|\gamma|\le T\}
$$

define

$$
\begin{aligned}
F(\beta,\gamma)&=\frac{(2\beta-1)((1-\beta)^2+\gamma^2)}{(\beta^2+\gamma^2)^2},\\
K(\delta,T)&=\frac{2\delta((\tfrac12-\delta)^2+T^2)}{((\tfrac12+\delta)^2+T^2)^2},
\qquad B(h)=\frac{h^2}{(1+h^2)^2}.
\end{aligned}
$$

Item 4 of [@prop-ch34-nyman-beurling-frozen-facts] guarantees that a nontrivial zero $\rho=\beta+i\gamma$ in this region would force $d_N^2\ge F(\beta,\gamma)$ for every $N\ge0$. The following optimization of that geometric floor is a **manual derivation, not separately checked in Lean**:

$$
\inf_{\mathcal R_{\delta,h,T}}F=\min\{K(\delta,T),B(h)\}>0.
$$

If $K(\delta,T)\le B(h)$, the minimum is attained exactly at $\beta=b$, $|\gamma|=T$. If $B(h)<K(\delta,T)$, the infimum is not attained and is approached as $\beta\uparrow1$ with $|\gamma|=h$. Consequently, after certifying $d_N^2\le U$ for some finite $N$, either of the following conditions excludes nontrivial zeros from this rectangle:

$$
\begin{cases}
U<K(\delta,T),&K(\delta,T)\le B(h),\\
U\le B(h),&B(h)<K(\delta,T).
\end{cases}
$$

**Proof.** Set $y=(2\beta-1)/(\beta^2+\gamma^2)$, so that $F=y(1-y)$. Write $y_-=2\delta/(b^2+T^2)$ and $y_+=1/(1+h^2)$. Direct cross multiplication gives

$$
\begin{aligned}
y-y_-&=\frac{(\beta-b)(\beta+b-2\beta b+2T^2)+(2b-1)(T^2-\gamma^2)}{(\beta^2+\gamma^2)(b^2+T^2)}\ge0,\\
y_+-y&=\frac{(1-\beta)^2+2h^2(1-\beta)+(\gamma^2-h^2)}{(1+h^2)(\beta^2+\gamma^2)}>0.
\end{aligned}
$$

In the first identity, $\beta+b-2\beta b=\beta(1-b)+b(1-\beta)>0$, so equality holds exactly at $\beta=b$, $|\gamma|=T$. Thus $0<y_-\le y<y_+<1$, with $K=y_-(1-y_-)$ and $B=y_+(1-y_+)$. The identity

$$
K-B=(y_--y_+)(1-y_--y_+)
$$

shows that $K\le B$ is equivalent to $y_-+y_+\le1$. In this case,

$$
F-K=(y-y_-)(1-y-y_-)\ge0,
$$

where the second factor is strictly positive, so equality holds exactly at the stated rectangle endpoints. If $B<K$, then $y_-+y_+>1$ and

$$
F-B=(y_+-y)(y+y_+-1)>0.
$$

Keeping $|\gamma|=h$ and taking $\beta\uparrow1$ gives $y\to y_+$ and $F\to B$. This proves the infimum and its attainment classification; combining it with $F\le d_N^2\le U$ gives the exclusion conditions. $\square$

The open boundary allows $U=B(h)$ in the second case. The first case, including $K=B$, still requires a strict inequality because the geometric floor attains equality inside the rectangle. Optimality here concerns $F$ alone; it does not assert that actual distances or zeros attain these geometric values. A squared-error upper bound from any finite trial coefficients still suffices for $U$, without computing the optimal projection.

For example, $\delta=h=\tfrac14$, $T=2$ gives $B=\tfrac{16}{289}<K=\tfrac{520}{5329}$, so $U\le\tfrac{16}{289}$ already excludes this rectangle. This is only a threshold example; no trial error reaching it has been computed here. Taking $h=1$ gives $y_+=\tfrac12$ and hence always $K<B$, recovering the upper-height endpoint threshold. Conversely, $B(h)\to0$ as $h\downarrow0$, so removing the positive lower height does not preserve a uniform positive threshold.
:::

A concrete rational trial now reaches an exclusion threshold, making the connection between a residual certificate and zero geometry accessible by hand.

::: {.example #ex-appm-nyman-rational-trial title="A Three-Term Rational Trial Certificate (Manual derivation)"}
With $\chi,\rho_k,d_N$ as in [@prop-ch34-nyman-beurling-frozen-facts], take

$$
\begin{aligned}
q&=(-1,1,\tfrac32),& v&=-\rho_1+\rho_2+\tfrac32\rho_3,\\
S&=\sum_{k=1}^3\frac{q_k}{k}=-1+\tfrac12+\tfrac12=0,&
R&=\int_0^\infty|\chi(x)-v(x)|^2\,dx.
\end{aligned}
$$

The integrals, finite sums, and exclusion steps below are **manual derivations, not separately checked in Lean**. For $x>1$, $v(x)=S/x=0$, so that tail vanishes exactly. On $1/(j+1)<x<1/j$ with $j\ge1$, we have $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$, giving

$$
\begin{aligned}
\chi(x)-v(x)&=1-S/x+\sum_{k=1}^3q_k\lfloor j/k\rfloor=A_j,\\
A_j&=1-j+\lfloor j/2\rfloor+\tfrac32\lfloor j/3\rfloor,\\
A_{j+6}&=A_j,\qquad (A_0,A_1,A_2,A_3,A_4,A_5)=(1,0,0,\tfrac12,\tfrac12,-\tfrac12).
\end{aligned}
$$

The breakpoints form a null set. Take $M=256$ and use $|\chi-v|\le1+\sum_k|q_k|=\tfrac92$ to bound the part $0<x<1/M$. This gives a certificate involving rational numbers alone:

$$
\begin{aligned}
I_{256}&=\sum_{j=1}^{255}\frac{A_j^2}{j(j+1)},\\
d_3^2&\le R\le U_{256}:=I_{256}+\frac{81}{1024}.
\end{aligned}
$$

The threshold comparison needs no large denominator for the finite sum. Put $w_j=1/(j(j+1))$. The first six terms sum to $11/168$. Every full block of six starting at $j=6m+1$ has the increasing square sequence $(0,0,\tfrac14,\tfrac14,\tfrac14,1)$, whose mean is $7/24$, while $w_j$ decreases. For the block entries $a_i=A_{6m+i}^2$ and $w_{6m+i}$,

$$
\sum_{i=1}^6a_iw_{6m+i}-\frac7{24}\sum_{i=1}^6w_{6m+i}
=\frac16\sum_{1\le i<k\le6}(a_i-a_k)(w_{6m+i}-w_{6m+k})\le0.
$$

The indices $j=7$ through $252$ form full blocks. The final three squares, at $j=253,254,255$, are $0,0,\tfrac14$, each at most $7/24$. Using $w_j=1/j-1/(j+1)$ gives

$$
\begin{aligned}
I_{256}&\le\frac{11}{168}+\frac7{24}\left(\frac17-\frac1{256}\right)<\frac3{28},\\
U_{256}&<\frac3{28}+\frac{81}{1024}=\frac{1335}{7168}<\frac3{16}.
\end{aligned}
$$

Item 4 of [@prop-ch34-nyman-beurling-frozen-facts] therefore excludes zeros with $\tfrac12<\operatorname{Re}\rho<1$ and $\tfrac14\le|1-1/\rho|^2\le\tfrac34$: that annulus would force $d_3^2\ge\tfrac3{16}$. For the rectangle interpretation take $\delta=\tfrac14$, $h=\tfrac34$, $T=1$. Then $K=\tfrac{136}{625}<B=\tfrac{144}{625}$ and $U_{256}<\tfrac3{16}<K$, so [@rem-appm-nyman-rectangle-infimum] excludes nontrivial zeros with $\tfrac34\le\operatorname{Re}\rho<1$ and $\tfrac34\le|\operatorname{Im}\rho|\le1$, including the stated closed boundaries. This is a teaching example at low height, showing how a finite rational residual invokes a zero-induced floor. Its evidence covers the stated regions; a single finite certificate provides local exclusion.
:::

Finite error certificates constrain the locations of zeros. As the dimension tends to infinity, the leading error rate also constrains the multiplicity at each location. This connects Nyman approximation and Li mass to the simplicity problem that remains open after RH.

To compare a finite zero family with the total mass, first record a counting bound that retains analytic multiplicities and requires no RH assumption.

::: {.proposition #prop-appm-explicit-unit-zero-count title="An Explicit Zero Count in a Unit Ordinate Window" lean="D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit"}
Let $N_\zeta(a,b)$ be the sum of analytic multiplicities of all nontrivial $\zeta$ zeros with $a<\operatorname{Im}\rho\le b$. For every real $t$ with $4\le|t|$,

$$
N_\zeta(t,t+1)\le128\log(|t|+3).
$$
:::

::: proof
A Jensen disk estimate first bounds the multiplicity sum in the same window with $\operatorname{Re}\rho\ge1/2$ by $64\log(|t|+3)$. The reflection $\rho\mapsto1-\bar\rho$, preserving ordinate and multiplicity, then covers the whole critical strip. The window is open on the left and closed on the right; the coefficient $128$ requires no simplicity assumption. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-appm-burnol-li-multiplicity-penalty title="The Burnol–Li Multiple-Zero Penalty and Subsequence Rates (Literature and manual derivation)"}
Use the full-space distance $d_N$ from [@prop-ch34-nyman-beurling-frozen-facts]. Apply the frozen theorem [@conj-riemann-hypothesis]. Let $\mathcal Z$ be the set of distinct nontrivial zeros, including both signs of the imaginary part, and let $m_\rho\ge1$ be the analytic multiplicity. The frozen mass identity in items 2–3 of [@prop-ch34-li-sagitta-frozen], together with $\rho(1-\rho)=|\rho|^2$, gives the manual consequence

$$
C_{\mathrm{Li}}:=2\lambda_1
=2+\gamma_{\mathrm{EM}}-\log(4\pi)
=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2}.
$$

**A numerical Li tail from unit windows (manual derivation).** For any real $H\ge4$, define

$$
\mathcal R(H):=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}.
$$

The positive-ordinate windows $(H+j,H+j+1]$, $j=0,1,\ldots$, partition $(H,\infty)$ without omissions or overlaps. By [@prop-appm-explicit-unit-zero-count], each contains total multiplicity at most $128\log(H+j+3)$. In that window $|\rho|^2\ge(\operatorname{Im}\rho)^2>(H+j)^2$, and conjugate pairing supplies a further factor $2$, so

$$
\mathcal R(H)\le256\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^2}.
$$

Set $f(x)=\log(x+3)/x^2$. For $x\ge4$, we have $f(x)>0$ and $f'(x)=[x/(x+3)-2\log(x+3)]/x^3<0$. Hence the series is at most $f(H)+\int_H^\infty f(x)\,dx$. Integration by parts gives

$$
\begin{aligned}
\int_H^\infty f(x)\,dx
 &=\frac{\log(H+3)}H+\frac13\log\left(1+\frac3H\right),\\
\mathcal R(H)\le V_H
 &:=256\left[\frac{(H+1)\log(H+3)}{H^2}
       +\frac13\log\left(1+\frac3H\right)\right]\\
 &\le\frac{256}H\left[\left(1+\frac1H\right)\log(H+3)+1\right].
\end{aligned}
$$

The last step uses $\log(1+u)\le u$. The entire $j=0$ window is retained: zeros exactly at $H$ belong to the finite part, and zeros at $H+j+1$ occur in that window only. The bound $V_H$ needs only $H$, with no unknown low-height counting constant. The tail bound itself also requires no RH assumption; RH enters the identification of the total mass with $C_{\mathrm{Li}}$ above.

Decimal logarithm calculations can also be avoided. If $H=2^k$ for an integer $k\ge2$, then $H+3<2^{k+1}$ and $\log2<1$, whence

$$
\mathcal R(2^k)<256\left(\frac{k+2}{2^k}
                              +\frac{k+1}{2^{2k}}\right).
$$

For example, at $H=2^{27}=134217728$ the right-hand side is $7424/H+7168/H^2<7425/H<1/10001$. The final strict comparison is the integer inequality $7425\cdot10001=74257425<134217728$. This is a conservative numerical tail certificate. Under the critical-line localization used above, a conjugate pair of zeros of multiplicity at least $2$ at any height $0<\tau\le100$ contributes at least $4/(1/4+\tau^2)>4/10001$ to $E$ below, so the high-zero tail is smaller than one quarter of that extra cost. If $F_H$ denotes all distinct nontrivial zeros with $|\operatorname{Im}\rho|\le H$ and contains such a pair, then

$$
\begin{aligned}
\sum_{\rho\in F_H}\frac{m_\rho^2}{|\rho|^2}
 &=C_{\mathrm{Li}}-\mathcal R(H)
 +\sum_{\rho\in F_H}\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &>C_{\mathrm{Li}}+\frac3{10001}.
\end{aligned}
$$

This complete mathematical finite set is not a certified complete zero table: omitted low zeros or truncated analytic multiplicities in an actual certificate must still be charged separately. The displayed tail bound estimates linear-multiplicity mass; the squared-multiplicity tail is controlled separately below, while a matching arithmetic approximation upper bound remains unavailable here. The integral and numerical comparisons above are manual derivations, not separately checked in Lean.

**The literature input.** J.-F. Burnol, *A lower bound in an approximation problem involving the zeros of the Riemann zeta function*, *Adv. Math.* **170**(1), 56–70, 2002, Theorem 1.3 ([fixed preprint math/0103058v2](https://arxiv.org/abs/math/0103058v2), DOI [10.1006/aima.2001.2066](https://doi.org/10.1006/aima.2001.2066)), treats the continuous-dilation space $\mathcal B_a=\operatorname{span}_{\mathbb C}\{x\mapsto\{\theta/x\}:a\le\theta\le1\}$ and distance $D(a)=\operatorname{dist}(\chi,\mathcal B_a)$. Since $V_N\subseteq\mathcal B_{1/N}$, we have $d_N\ge D(1/N)$. Squaring his nonnegative lower bound and taking the lower limit along $a=1/N$ gives

$$
L:=\liminf_{N\to\infty}d_N^2\log N
\ \ge\ \sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

This is a **manual application of a literature result, not separately checked in Lean**. The distance is always in $L^2(0,\infty)$. For real trial coefficients, the error $|\sum_{k\le N}q_k/k|^2$ on $x>1$ must be retained, as in [@rem-appm-nyman-breakpoint-certificate]; the smaller error integrated only over $(0,1)$ cannot replace it.

**The exact additional cost of multiplicity (manual derivation).** Define the nonnegative extended real number

$$
E:=\sum_{\rho\in\mathcal Z}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

Then $L\ge C_{\mathrm{Li}}+E$, and $E=0$ if and only if every zero is simple. No prior convergence assumption on the squared-multiplicity sum is needed. Fix a finite set $F\subset\mathcal Z$. For any finite $G$ containing $F$,

$$
L\ge\sum_{\rho\in G}\frac{m_\rho^2}{|\rho|^2}
\ge\sum_{\rho\in G}\frac{m_\rho}{|\rho|^2}
+\sum_{\rho\in F}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

First let $G$ exhaust the zeros, so the first term tends to the finite number $C_{\mathrm{Li}}$, then take the supremum over $F$. All summands are nonnegative and their denominators are strictly positive; hence $E=0$ forces precisely $m_\rho=1$ for every zero.

**Squared-multiplicity tails and finite truncation of the total defect (manual derivation).** The same multiplicity convention also gives a computable convergence rate. By [@prop-appm-explicit-unit-zero-count], for $x\ge4$, the total analytic multiplicity in $(x,x+1]$ is at most $128\log(x+3)$, without RH or simplicity. For any real $H\ge4$, put

$$
\begin{aligned}
\mathcal E(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(m_\rho-1)}{|\rho|^2},\\
\mathcal S_2(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho^2}{|\rho|^2},\qquad \ell_H:=\log(H+3).
\end{aligned}
$$

In each positive-ordinate window $(H+j,H+j+1]$, let $M_j$ be the total multiplicity. Nonnegativity gives $\sum m_\rho^2\le M_j^2\le128^2\log^2(H+j+3)$. Also $|\rho|^2>(H+j)^2$, so conjugate pairing yields

$$
0\le\mathcal E(H)\le\mathcal S_2(H)
\le32768\sum_{j=0}^\infty
 \frac{\log^2(H+j+3)}{(H+j)^2}.
$$

The function $f_2(x)=\log^2(x+3)/x^2$ is positive and decreasing for $x\ge4$, since
$f_2'(x)=2\log(x+3)[x/(x+3)-\log(x+3)]/x^3<0$. For $x\ge H$, we also have $\log(x+3)\le\ell_H+\log(x/H)$. Substitute $x=Hu$ and use $\int_1^\infty u^{-2}(\log u)^r\,du=r!$ for $r=0,1,2$, by successive integrations by parts, to obtain

$$
\begin{aligned}
\int_H^\infty f_2(x)\,dx
 &\le\frac{\ell_H^2+2\ell_H+2}{H},\\
\mathcal S_2(H)\le W_H
 &:=32768\left[\frac{\ell_H^2}{H^2}
       +\frac{\ell_H^2+2\ell_H+2}{H}\right].
\end{aligned}
$$

The series comparison retains $f_2(H)$ and hence the entire first window; zeros exactly at $H$ belong only to the finite part. We have $W_H=O(\log^2 H/H)\to0$, and this tail bound requires no critical-line localization. There are only finitely many distinct zeros at bounded height, so both the total squared-multiplicity sum and $E$ are finite real numbers. Using the critical-line localization above, the Burnol–Li decomposition therefore becomes an equality of convergent series, $\sum_{\rho\in\mathcal Z}m_\rho^2/|\rho|^2=C_{\mathrm{Li}}+E$.

If $E_H:=\sum_{|\operatorname{Im}\rho|\le H}m_\rho(m_\rho-1)/|\rho|^2$, then $E_H\le E\le E_H+W_H$. For example, for integers $k\ge2$, the inequality $\ell_{2^k}<k+1$ gives

$$
W_{2^k}<32768\left[
 \frac{(k+1)^2}{2^{2k}}+\frac{(k+2)^2+1}{2^k}\right].
$$

At $H=2^{40}$, the right side is $1765/2^{25}+1681/2^{65}<1766/2^{25}<1/10001$; the last step is the integer comparison $1766\cdot10001=17661766<33554432$. This gives an explicit truncation error for the total defect. Computing $E_H$ still requires certification of the finite zero table's completeness and actual analytic multiplicities; omitted low zeros or understated multiplicities cannot be charged to $W_H$. Even if that complete finite table contains only simple zeros, it yields only $E\le W_H$ and does not exclude multiple zeros higher up. These tail and convergence arguments are manual derivations, not separately checked in Lean; the distance upper bound attaining $C_{\mathrm{Li}}$ remains the open condition below.

**Separating localization and multiplicity without RH (manual derivation).** For this spectral calculation, drop critical-line localization and let $\mathcal Z$ contain the distinct nontrivial zeros throughout the critical strip, with their actual analytic multiplicities. Write the two convergent positive masses as

$$
S_1:=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2},
\qquad
S_2:=\sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

Their convergence follows from the unconditional tails above, and $E=S_2-S_1$. The unconditional first Li mass formula is instead
$C_{\mathrm{Li}}=\sum_\rho m_\rho/[\rho(1-\rho)]$, from items 2–3 of [@prop-ch34-li-sagitta-frozen]; replacing $\rho(1-\rho)$ termwise by $|\rho|^2$ requires localization. After reflection, the difference between the two linear masses is exactly a nonnegative localization defect:

$$
\begin{aligned}
D_{\mathrm{off}}
 &:=\frac12\sum_{\rho\in\mathcal Z}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2},\\
S_1-C_{\mathrm{Li}}&=D_{\mathrm{off}},\qquad
S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}\ge0.
\end{aligned}
$$

**Proof.** Write $\rho=\beta+i\gamma$, $A=|\rho|^2$ and $B=|1-\rho|^2$. A common denominator gives

$$
\begin{aligned}
\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{\beta(1-\beta)+\gamma^2}{AB}>0,\\
\frac12\left(\frac1A+\frac1B\right)
 -\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{(1-2\beta)^2}{2AB}.
\end{aligned}
$$

The multiplicity-preserving reflection $\rho\mapsto1-\bar\rho$ exchanges $A,B$, so $\sum_\rho m_\rho/B=S_1$. The frozen `HasSum` makes the complex Li series absolutely convergent; the nonnegative series on the right is also dominated by $\frac12\sum_\rho m_\rho(A^{-1}+B^{-1})=S_1$. Summing and taking real parts gives $S_1-C_{\mathrm{Li}}=D_{\mathrm{off}}$; adding $S_2-S_1=E$ gives the second identity. $\square$

Thus $D_{\mathrm{off}}=0$ exactly when every nontrivial zero is on the critical line, whereas $E=0$ exactly when every zero is simple. Equality $S_2=C_{\mathrm{Li}}$ holds if and only if both conditions hold; by the critical-line theorem, the remaining gap is precisely $E$. This separates an independent localization mechanism from the subsequent simplicity problem, without proving equality.

The decomposition also retains finite certificates. For any $H\ge4$, let $F_H$ be the complete finite set of all zeros with $|\operatorname{Im}\rho|\le H$, with their actual multiplicities, and let $E_H,D_{\mathrm{off},H}$ be the corresponding truncations. Both $F_H$ and its complement are reflection invariant, and the real Li kernel above is positive, so

$$
\begin{aligned}
0&\le (S_2-C_{\mathrm{Li}})-(E_H+D_{\mathrm{off},H})\\
 &=\sum_{\rho\notin F_H}\frac{m_\rho^2}{|\rho|^2}
 -\sum_{\rho\notin F_H}m_\rho\operatorname{Re}\frac1{\rho(1-\rho)}
 \le W_H.
\end{aligned}
$$

The same $W_H$ therefore controls the total defect unconditionally. By [@conj-riemann-hypothesis], the off-line contribution vanishes for the actual zeros. A finite table can check multiplicity only for the zeros it lists. The algebra, reflected summation and truncation comparison are manual derivations, not separately checked in Lean; no matching distance upper bound is supplied.

**A faster tail for the localization defect (manual derivation).** The two components of the total defect need not share the same truncation budget. Still assuming neither RH nor simplicity, put

$$
\mathcal D_{\mathrm{off}}(H):=D_{\mathrm{off}}-D_{\mathrm{off},H}
=\frac12\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2}.
$$

For $\rho=\beta+i\gamma$, the strip condition $0<\beta<1$ gives $(1-2\beta)^2\le1$ and $|\rho|^2|1-\rho|^2\ge\gamma^4$. The factor $2$ from conjugate pairing cancels the defining $1/2$, so [@prop-appm-explicit-unit-zero-count] yields

$$
0\le\mathcal D_{\mathrm{off}}(H)
\le128\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^4}\qquad(H\ge4).
$$

Analytic multiplicities still enter linearly; each window's total multiplicity need not be squared. The function $f_4(x)=\log(x+3)/x^4$ is positive and decreasing for $x\ge4$, since $f_4'(x)=[x/(x+3)-4\log(x+3)]/x^5<0$. Retaining $\ell_H=\log(H+3)$ and $\log(x+3)\le\ell_H+\log(x/H)$ for $x\ge H$, keep the first window and integrate:

$$
\begin{aligned}
\int_H^\infty f_4(x)\,dx
 &\le\frac1{H^3}\int_1^\infty
       \frac{\ell_H+\log u}{u^4}\,du
 =\frac{\ell_H/3+1/9}{H^3},\\
\mathcal D_{\mathrm{off}}(H)\le Z_H
 &:=128\left[\frac{\ell_H}{H^4}
              +\frac{\ell_H/3+1/9}{H^3}\right]
 =O\!\left(\frac{\log H}{H^3}\right).
\end{aligned}
$$

The integrals $\int_1^\infty u^{-4}\,du=1/3$ and $\int_1^\infty u^{-4}\log u\,du=1/9$ follow by direct integration and one integration by parts. The windows remain left-open and right-closed, $(H+j,H+j+1]$; zeros exactly at height $H$ belong only to the finite part. At $H=256=2^8$, the inequality $\ell_{256}<9$ gives a fully rational certificate:

$$
\mathcal D_{\mathrm{off}}(256)\le Z_{256}
<128\left[\frac9{2^{32}}+\frac{28}{9\cdot2^{24}}\right]
=\frac{7249}{301989888}<\frac1{40000}.
$$

The last step is the integer comparison $7249\cdot40000=289960000<301989888$. Thus $D_{\mathrm{off},H}\le D_{\mathrm{off}}\le D_{\mathrm{off},H}+Z_H$, while the multiplicity component retains $E_H\le E\le E_H+W_H$; its conservative envelope decays only as $O(\log^2 H/H)$. The faster localization tail comes from the defect kernel's two squared-modulus denominators and supplies no corresponding error rate for simplicity. Computing the finite parts still requires a certified complete zero table and accurate multiplicities; a vanishing localization defect in that table bounds the total localization defect by $Z_H$. This tail estimate requiring no RH assumption and the rational comparison are manual derivations, not separately checked in Lean, and do not constitute an independent localization proof.

**From a total defect budget to finite-height constraints (manual derivation).** A small positive defect also has geometric content. Still without assuming RH, suppose the following upper bound for all zeros has been independently certified:

$$
0\le\Delta:=S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}
\le\varepsilon,\qquad \varepsilon\ge0.
$$

Fix $T>0$. Nontrivial zeta zeros are nonreal: for $0<s<1$, the alternating series $\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}>0$, by pairing adjacent odd and even terms, while $\eta(s)=(1-2^{1-s})\zeta(s)$. Given a zero with $|\operatorname{Im}\rho|\le T$, choose between it and its height- and multiplicity-preserving reflection $1-\bar\rho$ so that the real part is at most $1/2$, then retain its distinct conjugate. Both squared moduli are at most $T^2+1/4$, so its multiplicity $m$ satisfies

$$
\begin{aligned}
\Delta&\ge E\ge\frac{2m(m-1)}{T^2+1/4},\\
m&\le\frac{1+\sqrt{1+2\varepsilon(T^2+1/4)}}2.
\end{aligned}
$$

Thus $\varepsilon<4/(T^2+1/4)$ excludes all multiple zeros up to that height. This threshold does not require prior critical-line localization: reflection selects the smaller denominator, while conjugation supplies two distinct zeros. Their roles must be kept separate.

The localization budget retains the complete four-point orbit. Let $\rho=\beta+i\gamma$ be off the critical line, with multiplicity $m$, and write $x=\beta-1/2$, $u=\gamma^2>0$, $A=|\rho|^2$ and $B=|1-\rho|^2$. The contributions of the four distinct zeros $\rho,\bar\rho,1-\rho,1-\bar\rho$ give

$$
\begin{aligned}
\Delta&\ge2m(m-1)\left(\frac1A+\frac1B\right)
       +\frac{8mx^2}{AB},\\
AB&=P(u,x^2),\\
P(u,y)&:=(u+1/4+y)^2-y>0
 \quad(0\le y<1/4).
\end{aligned}
$$

The factor $1/2$ in the definition of $D_{\mathrm{off}}$ is already included; discarding the nonnegative multiplicity term retains the localization cost. Positivity of the denominator also follows directly from $P(u,y)=(u+1/4-y)^2+4uy>0$. For $0\le z\le y<1/4$ and $0<u\le v$, the two common-denominator identities are

$$
\begin{aligned}
yP(u,z)-zP(u,y)
 &=(y-z)\bigl[(u+1/4)^2-yz\bigr]\ge0,\\
P(v,z)-P(u,z)&=(v-u)(v+u+1/2+2z)\ge0.
\end{aligned}
$$

Consequently $y/P(u,y)$ increases with $y$ and decreases with $u$. For any $0<\delta<1/2$, a zero with $|x|\ge\delta$ and $|\gamma|\le T$ must satisfy

$$
\begin{aligned}
\Delta&\ge m Q(\delta,T)\ge Q(\delta,T),\\
Q(\delta,T)&:=\frac{8\delta^2}
 {(T^2+1/4+\delta^2)^2-\delta^2}.
\end{aligned}
$$

Hence $\varepsilon<Q(\delta,T)$ confines every zero up to that height to $|\operatorname{Re}\rho-1/2|<\delta$. The strict thresholds account for the boundary: among abstract symmetric point sets with multiplicities, a critical-line conjugate pair of double points at height $T$ attains the simplicity threshold, and a simple four-point orbit at height $T$ and offset $\delta$ attains the localization threshold. This asserts no such zeros of zeta. The budget alone therefore does not justify including equality in the upper-budget thresholds. For fixed $\delta$, the thresholds are asymptotic to $4/T^2$ and $8\delta^2/T^4$, respectively. A total defect precision sufficient to detect multiplicity can still fall short of the requested localization precision.

These are manual consequences of the decomposition above, not separately checked in Lean. They do not supply $\Delta\le\varepsilon$; evaluating a finite part still requires a complete zero table, actual analytic multiplicities and a tail bound covering the remaining zeros. An arbitrary sublist that is not closed under reflection and conjugation cannot stand in for these complete orbits.

**Trial sequences first localize zeros, then constrain multiplicity (manual consequence).** This argument derives zero localization independently. Let integers $N_j\ge2$ tend to infinity, let $v_j\in V_{N_j}$, and suppose $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$. If a real $\varepsilon\ge0$ satisfies

$$
A:=\liminf_{j\to\infty}U_j\log N_j\le C_{\mathrm{Li}}+\varepsilon<\infty,
$$

then every nontrivial zero lies on the critical line and $E\le\varepsilon$. The two steps use the same trial sequence but extract different information.

First use only $A<\infty$. If a zero $\rho$ lies in the right half-strip, item 4 of [@prop-ch34-nyman-beurling-frozen-facts] supplies a positive constant $\kappa_\rho=r_\rho^2(1-r_\rho^2)>0$, independent of $N$, where $r_\rho=|1-1/\rho|$, such that

$$
U_j\log N_j\ge d_{N_j}^2\log N_j
\ge\kappa_\rho\log N_j\longrightarrow+\infty.
$$

This contradicts the finite lower limit. A left-half-strip zero would yield a right-half-strip zero under $\rho\mapsto1-\bar\rho$, so RH localization follows. A finite $\liminf$ has not been replaced by boundedness of the entire sequence, nor must all $U_j$ tend to zero. Only then apply Burnol's literature lower bound: localization makes its critical-line zero sum include every zero, giving

$$
C_{\mathrm{Li}}+E\le L
\le\liminf_{j\to\infty}d_{N_j}^2\log N_j
\le A\le C_{\mathrm{Li}}+\varepsilon.
$$

$L$ is at most the lower limit along the selected dimensions because $N_j\to\infty$; the integers need not be strictly increasing. After localization, $\Delta=E\le\varepsilon$, so the multiplicity budget above applies.

Thus, for $T>0$, if $\varepsilon<4/(1/4+T^2)$, every nontrivial zero with $|\operatorname{Im}\rho|\le T$ is simple; if $\varepsilon=0$, both RH and global simplicity follow. The constant $4$ includes both contributions of a conjugate pair of double zeros. If $v_j=\sum_{k\le N_j}a_{j,k}\rho_k$, the error $|\sum_{k\le N_j}a_{j,k}/k|^2$ on $x>1$ must be included in $U_j$, also for complex coefficients. This requires asymptotic control as the dimensions tend to infinity: one finite $U_j$, or any finite collection of certificates, does not supply the hypothesis. Conversely, RH and simplicity only give $S_2=C_{\mathrm{Li}}$; Burnol's lower bound itself supplies no trial upper bound attaining that value. This combination remains a manual consequence, not separately checked in Lean; the construction in [@prob-appm-nyman-first-li-subsequence-rate] is still missing.
:::

::: {.remark #rem-appm-li-tail-surplus title="Omitted Li Tails and Finite-Scale Jet Surplus (Manual Derivation)"}
A finite zero family's jet lower bound contains only part of the Li mass. Comparing it with the full baseline $C_{\mathrm{Li}}$ requires a bound for the missing mass. Retain critical-line localization and the multiplicity convention of [@rem-appm-burnol-li-multiplicity-penalty], and let $\mathcal N(t)=\sum_{0<\operatorname{Im}\rho\le t}m_\rho$, including the upper endpoint. Suppose explicit $H_0\ge14$ and $A,B,C\ge0$ have been supplied such that

$$
\mathcal N(t)\le At\log t+Bt+C\qquad(t\ge H_0).
$$

This is a counting input for every $t\ge H_0$; a finite zero table or asymptotic notation without explicit constants and a starting height cannot replace it. For any $H\ge H_0$, conjugate pairing gives the omitted mass and its bound

$$
\begin{aligned}
\mathcal R(H)&:=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}
 =4\int_H^\infty\frac{t(\mathcal N(t)-\mathcal N(H))}{(t^2+1/4)^2}\,dt,\\
0\le\mathcal R(H)&\le U_H:=
 \frac{4[A(\log H+1)+B]}H+\frac{2(C-\mathcal N(H))}{H^2}\\
&\le\overline U_H:=\frac{4[A(\log H+1)+B]}H+\frac{2C}{H^2}.
\end{aligned}
$$

The proof starts from $2/(\gamma^2+1/4)=\int_\gamma^\infty4t/(t^2+1/4)^2\,dt$: sum with multiplicity over $\gamma>H$ and exchange nonnegative integrals to obtain the equality. Since $\mathcal N(t)-\mathcal N(H)\ge0$, bound the kernel by $4/t^3$, then apply the counting envelope. The integrals $\int_H^\infty(\log t)/t^2\,dt=(\log H+1)/H$, $\int_H^\infty t^{-2}dt=1/H$ and $\int_H^\infty t^{-3}dt=1/(2H^2)$ give $U_H$. The subtraction of $\mathcal N(H)$ retains the actual finite count; zeros exactly at height $H$ belong to the finite part and are excluded from the tail. A valid envelope ensures $U_H\ge0$ even when $C-\mathcal N(H)<0$.

The tail can be made smaller than any prescribed $\eta>0$. One conservative explicit condition is

$$
H\ge\max\left\{H_0,\left(\frac{24A}{\eta}\right)^2,
 \frac{12B}{\eta},\sqrt{\frac{6C}{\eta}}\right\}
\quad\Longrightarrow\quad \overline U_H\le\eta.
$$

Indeed, $\log H+1\le2\sqrt H$ for $H\ge1$ bounds the three terms of $\overline U_H$ by $8A/\sqrt H$, $4B/H$ and $2C/H^2$, each at most $\eta/3$. This condition controls only the linear-multiplicity tail, not the squared-multiplicity tail.

**Comparison with the finite-scale certificate.** Use the [companion volume's mixed-depth Burnol certificate](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/appendix-b.md#rem-om-appb-hilbert-multiplicity), retaining actual annihilation in the same full space. Take a finite nonempty conjugation-closed zero family $F\subseteq\{\rho:14\le|\operatorname{Im}\rho|\le H\}$ and choose $n_\rho\in\{1,2\}$ with $n_\rho\le m_\rho$ and $n_{\bar\rho}=n_\rho$. Put

$$
\begin{aligned}
\mathcal B_F&=\sum_{\rho\in F}\frac{n_\rho}{|\rho|^2},\qquad
\mathcal P_F=\sum_{\rho\in F}\frac{n_\rho(n_\rho-1)}{|\rho|^2},\quad K=\mathcal B_F+\mathcal P_F,\\
\delta_H&=\sum_{|\operatorname{Im}\rho|\le H}\frac{m_\rho}{|\rho|^2}-\mathcal B_F\ge0,\qquad
J=\frac{\chi\pi K}{\Delta}+\mathcal E.
\end{aligned}
$$

Here $\Delta>0$ is the selected signed heights' minimum separation, and $\mathcal E,\mathcal T\ge0$ retain that certificate's complete Gram and cutoff budgets. Use $\chi=11$ in general; if all depths are $1$ or all are $2$, respectively, it may be lowered to $2$ or $10$. The deficit $\delta_H$ includes omitted low zeros and actual multiplicities beyond the selected depths; it vanishes precisely when all low zeros are included and $n_\rho=m_\rho\in\{1,2\}$. The identity $C_{\mathrm{Li}}=\mathcal B_F+\delta_H+\mathcal R(H)$ and the companion certificate give

$$
Q_L:=L\operatorname{dist}(g,V_L)^2
\ge C_{\mathrm{Li}}+\mathcal P_F-\delta_H-U_H
 -\frac JL-2\mathcal T e^{-5L/2}\qquad(L\ge1).
$$

If $\sigma:=\mathcal P_F-\delta_H-U_H>0$, then

$$
L\ge\max\left\{1,\frac{4J}{\sigma},
 \frac25\log\max\left\{1,\frac{8\mathcal T}{\sigma}\right\}\right\}
\quad\Longrightarrow\quad Q_L\ge C_{\mathrm{Li}}+\frac\sigma2.
$$

Each finite-scale loss is at most $\sigma/4$, and this form also covers $\mathcal T=0$. Excluding this multiplicity pattern therefore requires an upper bound for **the same distance** strictly below $C_{\mathrm{Li}}+\sigma/2$; no such arithmetic upper bound is supplied here. Missing low zeros or multiplicity deficits cannot be absorbed into the high-zero tail either. These are manual derivations, not separately checked in Lean, and simplicity remains open.
:::

::: {.problem #prob-appm-nyman-first-li-subsequence-rate title="A Trial Subsequence Attaining the First Li Mass"}
Without invoking the frozen theorem [@conj-riemann-hypothesis] or assuming $\zeta'(\rho)\ne0$ or a negative derivative-moment estimate that presupposes it, construct $N_j\to\infty$, $v_j\in V_{N_j}$ and full-space error bounds $U_j$ such that $\liminf_jU_j\log N_j\le C_{\mathrm{Li}}$. By [@rem-appm-burnol-li-multiplicity-penalty], this already implies both RH localization and Simple Zeros, while requiring less than the full asymptotic $d_N^2\sim C_{\mathrm{Li}}/\log N$ at every dimension. This book supplies no such construction.
:::

The remaining window and spectral-perturbation proofs are organized by their arithmetic objects:

- [M.1 Power sampling, window mass, and auxiliary primes](ch34-s28-s03-s01-sampling-windows.md)
- [M.2 Möbius truncation and zero-spectrum recovery](ch34-s28-s03-s02-mobius-and-spectra.md)
- [M.3 Critical Mangoldt gaps and character windows](ch34-s28-s03-s03-mangoldt-and-characters.md)
- [M.4 Late-window mass, cluster values, and spectral errors](ch34-s28-s03-s04-late-window-clusters.md)
- [M.5 Nyman projection balancing and rational certificates](appendix-m-nyman-gram-certificates.md)
