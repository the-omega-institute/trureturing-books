# Conditional Li Scores and Reusable Memory

When calibration depends on history or an apparatus is reused, what replaces independence of complete batches? The same [finite Li score](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score) has a finite deterministic-horizon RMS and confidence guarantee if its actual conditional mean is calibrated at each reached history. Error splits into predictable drift and martingale noise. Later drift can depend on earlier noise, so the general bound retains their cross terms. A separate sufficient route certifies joint memory return for a fully specified ideal process and transfers risk with a whole-horizon distance penalty. Correct single-batch marginals and an unchanged reference marginal supply neither condition.

Quantitatively, let the unchanged score have endpoints $c\pm R$, native gain $g>0$, and deterministic finite batch count $K\ge1$. If $|\mathbb E[X_k\mid\mathcal F_{k-1}]/g-\lambda_n|\le\mathfrak b_k$ and $K^{-1}\sum_k\mathfrak b_k\le\mathfrak b_*$ almost surely, then $\widehat\lambda_K=(gK)^{-1}\sum_kX_k$ satisfies

$$
\begin{aligned}
\operatorname{RMS}(\widehat\lambda_K-\lambda_n)&\le\mathfrak b_*+\frac R{g\sqrt K},\\
\Pr\!\left\{|\widehat\lambda_K-\lambda_n|>
\mathfrak b_*+\frac Rg\sqrt{\frac{2\log(2/\alpha)}K}\right\}&\le\alpha,\qquad0<\alpha<1.
\end{aligned}
$$

The argument below derives $\mathfrak b_k$ from the original sampler and actual route experiment, proves both bounds and sufficient batch counts, and retains the stronger iid complete-batch formula. Finite native examples exhibit a persistent reference's variance floor, iid recovery with fresh configurations, and the adaptive cross term under an actual conditional budget.

The statistical results and examples here are `ARGUED` written deductions. The arithmetic input remains the [classical RH frozen declaration cited by the finite Fejer estimator](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator). Preparation, actual conditional calibration, native interfaces, reference processes and their costs must each satisfy the explicit `MODEL` contracts. No physical apparatus is instantiated here. The mathematics and source boundaries of phase production remain in [Phase Production on Fixed Instruction Loops](appendix-g-fixed-loop-phase-production.md).

## Original occurrences, native readings and the unchanged score

<a id="conditional-li-score"></a>

Fix $n\geq1$, $b>0$, $t\geq2$. Every signed analytic zero occurrence has its own label $o$, including multiplicity. Using the classical RH input, write

$$
\begin{aligned}
\rho_o&=\tfrac12+i\gamma_o,\quad p_o=\frac A{b^2+\gamma_o^2},\quad
A=\frac b{Z_b(0)}>0,\quad\sum_op_o=1,\\
\theta_o&=2\arctan\frac1{2\gamma_o}.
\end{aligned}
\tag{1}
$$

Here $Z_b(0)=\sum_o b/(b^2+\gamma_o^2)$, and $A$ is the known normalizer of the original persistent occurrence law, not an estimate of the unknown Li coefficient. The support (with $\gamma_o\ne0$) and normalization in (1) are the [original arithmetic preparation input](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator). Set $C_j(o)=\cos(j\theta_o)$, $d_n(o)=1-C_n(o)$, and $\lambda_n=\sum_o d_n(o)$. This real, signed-occurrence convention counts both conjugate signs and every multiplicity.

Let $\delta=b^2-1/4$ and

$$
\begin{aligned}
a_0&=n+2\delta,\quad a_j=2(n-j)\ (1\le j<n),\quad a_n=-2\delta,\\
I_n&=\{1\le j\le n:a_j\ne0\}.
\end{aligned}
\tag{2}
$$

Define $S_n=\sum_{I_n}|a_j|=n(n-1)+2|\delta|$ and $L_n=\sum_{I_n}j|a_j|$. Notice $a_0>0$, also at $n=1$. Initially assume $I_n\ne\varnothing$; the empty case is treated under [boundaries](#conditional-li-boundaries).

The finite Fejer identity is

$$
\frac{d_n(o)}{p_o}
=\frac{a_0+\sum_{I_n}a_jC_j(o)}{2A}.
\tag{3}
$$

Indeed, $z_o=1-1/\rho_o=e^{i\theta_o}$, $d_1(o)=1/[2(\gamma_o^2+1/4)]$, and

$$
d_n=d_1\left|\sum_{r=0}^{n-1}e^{ir\theta_o}\right|^2,\qquad
\left|\sum_{r=0}^{n-1}e^{ir\theta}\right|^2
=n+2\sum_{j=1}^{n-1}(n-j)\cos(j\theta).
$$

In the double sum there are $n$ zero differences and $n-j$ of each difference $j,-j$. If that polynomial is $F_n$, multiplication by $b^2+\gamma_o^2=(\gamma_o^2+1/4)+\delta$ gives
$d_n/p_o=(F_n+2\delta d_n)/(2A)$, proving (3) with the coefficients (2). In particular

$$
0\leq d_n(o)\leq p_o\frac{a_0+S_n}{2A}.
\tag{4}
$$

Normalization alone now proves convergence of this real Li sum. Summing (3) with the original weights is justified by boundedness and gives

$$
\lambda_n=\frac{a_0+\sum_{I_n}a_j\mathbb E_p C_j(O)}{2A},
\qquad
\left|\lambda_n-\frac{a_0}{2A}\right|\leq\frac{S_n}{2A}.
\tag{5}
$$

There is no unknown $\lambda_n$ in any preparation or coefficient.

Write $g=g_t$ for the original native detector advantage:

$$
g_t=
\begin{cases}
\tfrac14\sqrt{1-2^{1-t}},&t\text{ odd},\\
\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ even}.
\end{cases}
\qquad 0<g<\tfrac14,\quad g_2=\tfrac18.
\tag{6}
$$

One retained sign selects a single tangent $e_2$ or $e_3$ for the whole batch. All $t$ native probes share that tangent and one independent uniform eight-octant rotor; the two routes have equal prior probabilities. Labels and the fixed detector are those of the [finite Fejer estimator](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator), with fair ties on its kernel. The detector receives none of the occurrence, harmonic label, phase copies, sign, local counts, selection record or true route. After the detector guesses, the retained true route is compared with that guess to give $U\in\{0,1\}$; the retained harmonic label is then used for scoring. Every run is kept.

For completeness, the native affine relation follows from the actual detector, not a replacement Bernoulli model. Let $P_a$ project onto the two axial $t$-spin states, $\sigma_0=(P_y+P_z)/4$, $\sigma_1=(P_x+P_y)/4$, $D_t=\sigma_0-\sigma_1$, and $Q_t=\operatorname{sgn}D_t$, zero on its kernel. The detector effect for guessing route zero is $M=(I+Q_t)/2$. The overlap matrix between the $z$- and $x$-axis bases is, up to phases,

$$
2^{-t/2}\begin{pmatrix}1&1\\1&(-1)^t\end{pmatrix}.
$$

Its singular values are $2^{(1-t)/2},2^{(1-t)/2}$ for odd $t$ and $2^{1-t/2},0$ for even $t$. On each principal-angle plane the projector difference has eigenvalues $\pm\sqrt{1-s^2}$; hence $\|D_t\|_1=4g_t$, giving (6). A tangent sign of mean $s$ produces route states $\tau_0=(\sigma_0+\sigma_1)/2+sD_t/2$ and $\tau_1=(\sigma_0+\sigma_1)/2-sD_t/2$. Consequently its scored correctness is

$$
q(s)=\tfrac12[\operatorname{Tr}(M\tau_0)+
\operatorname{Tr}((I-M)\tau_1)]
=\tfrac12+\tfrac{s}{2}\operatorname{Tr}(MD_t)
=\tfrac12+gs.
\tag{7}
$$

The averaging includes the shared rotor and the equal route prior. The route is available to the scorer after guessing, not to the detector. Discarding it before forming $U$ would remove the information needed for (7).

Fix a known nominal table $0<v_j\leq1$ on $I_n$, unchanged throughout the horizon, and put

$$
\begin{aligned}
T_v&=\sum_{I_n}\frac{|a_j|}{v_j},\quad w_j=\frac{|a_j|}{v_jT_v},\quad
c=\frac{ga_0}{2A},\quad R=R_v=\frac{T_v}{4A},\\
X_k&=c+\frac{T_v\operatorname{sgn}(a_{J_k})}{2A}(U_k-\tfrac12).
\end{aligned}
\tag{8}
$$

Thus $X_k\in\{c-R,c+R\}$ and $(X_k-c)^2=R^2$ on every run, including faulty runs with a binary $U_k$. The score is a signed numerical payoff, not a probability.

## Calibration at actual histories

<a id="conditional-li-calibration"></a>

Let $K\geq1$ be a deterministic finite integer. Use a nested classical filtration $\mathcal F_0\subseteq\cdots\subseteq\mathcal F_K$ containing the complete retained past transcript and the calibration policy's apparatus configuration already chosen for the next batch. The prebatch history excludes that batch's fresh occurrence, harmonic lottery and in-batch randomness. Private policy randomness may be revealed before the next batch and included there. Each $X_k$ is $\mathcal F_k$-measurable. A mathematical history register gives the detector no new access. Unobserved quantum memory is described by its actual conditional state; it is not assigned fictitious simultaneous classical values.

The following contracts hold for every $1\leq k\leq K$, for almost every reached $\mathcal F_{k-1}$-history $h$, and every original $o$ and active $j$:

1. **Original conditional law and records.**
   $\Pr(O_k=o,J_k=j\mid h)=p_ow_j$.
   The same occurrence is persistent throughout that batch, all signs and multiplicities retain their original labels, and all runs retain a postguess score. The fixed detector and the [unchanged experiment](#conditional-li-score) are preserved. The original shared-rotor, equal-prior route and fair-tie kernels are fresh conditional kernels at this history when they are used to establish (7). Any additional deviation in correctness must instead be explicitly included in the $\xi$ certificate below.

2. **Actual scalar calibration.** Define the actual correctness $q_{k,j}(o,h)=\Pr(U_k=1\mid h,o,j)$ and $y_{k,j}=(q_{k,j}-1/2)/(gv_j)$. Predictable nonnegative functions $e_{k,j}(o,h)$ satisfy $|y_{k,j}-C_j(o)|\leq e_{k,j}$. The functions and the fixed score are finite or integrable as used below.

The occurrence-sampling part of clause 1 can be instantiated by the [conditional source kernel for the full original law](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-kernel): separately initialize each batch, run the exact sampler relative to a fixed Cauchy name of $b>0$, and require fair bits independent conditional on the full actual history and all relevant retained memory. It is autonomous for computable $b$ and relative for an arbitrary name. Joint $p_ow_j$ additionally requires the independently supplied exact nominal $J$ lottery. The proof covers every positive-probability discrete history and the almost-everywhere kernel; null histories have only a version convention. Records, within-batch persistence, detector secrecy and the conditional rotor/route/tie requirements of clause 1 remain in force. Producer return does not establish physical freshness.

This direct scalar contract is sufficient for the statistical theorem. Its proof must concern the actual posterior apparatus at the specified history; correct calibration averaged over histories is a different promise. Admissible preparation and policy inputs are the known parameters, occurrence records, calibration/precision certificates and past data; they do not include an unknown Li answer supplied as a constant or encoded into an initial state. For a policy-uniform claim these hypotheses and the declared budgets must hold for every policy in the stated admissible class, not just one chosen history.

**From operational certificates to the scalar contract.** Use the [finite mixed-radius effect and its complete count/Fourier proof](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-mixed-radius-effect). For rational $0<r_*<1$, $0<\epsilon_j<1$, it uses

$$
k_j=\left\lceil\frac{4j^2}{r_*^2\epsilon_j}\right\rceil,\quad N_j=2k_j,\quad
Q_j=\min\{2^q:2^q>N_j+j\}.
$$

At a uniform setting $\alpha=2\pi\ell/Q_j$, two groups of $k_j$ copies are measured along $X_\alpha,Y_\alpha$. Their plus counts $a,b$ give $W=(2a-k_j+i(2b-k_j))/k_j$, $u(W)=W/|W|$, $u(0)=1$, and plus output probability $(1+\operatorname{Re}[e^{ij\alpha}u(W)^j])/2$.

The cited proof is interpreted conditionally on the selected setting. On $\rho(r,\phi)^{\otimes N_j}$, with $\rho(r,\phi)=(I+r\cos\phi X+r\sin\phi Y)/2$, the count center is $re^{i(\phi-\alpha)}$ and its centered second moment is $(2-r^2)/k_j$. At $r=1,\phi=0,\alpha=\pi$, the center is $-1$, giving $1/k_j$; centering at $+1$ would give $4+1/k_j$. Count polynomials have degree at most $N_j$, reflection makes their Fourier coefficients real, and $|j-d|\le N_j+j<Q_j$ excludes aliases. The finite average therefore retains exactly $h_j(r)\cos(j\phi)$. The unit-power difference bound and this conditional count moment give

$$
0\le1-h_j(r)\le\frac{2j^2(2-r^2)}{k_jr^2}\le\epsilon_j
\quad(r\ge r_*).
$$

The effect is a fixed contraction on the full copy space; the harmonic statement concerns the stated product input, without asserting a covariant action on arbitrary nonproduct inputs.

At history $h$, suppose the intended input for $o,j$ is
$\rho(r_{k,o,h},\phi_{k,o,h})^{\otimes N_j}$, with
$r_{k,o,h}\geq r_*$ and circular phase error at most
$\delta_{\phi,k}(o,h)$. The [finite producer](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate) supplies the stricter $r>r_*$. Let the actual conditional copy state be $\widehat\rho_{k,o,j,h}$, with trace distance at most $\Gamma_{k,j}(o,h)$ from that intended product, where $D=\|\cdot\|_1/2$. After the nominal attenuation (keep the mixed-effect sign with probability $v_j$, otherwise return a fair sign), let the actual sign mean be $s_{k,j}$. Require

$$
\left|s_{k,j}-v_j\operatorname{Tr}(B_j^{\rm mix}\widehat\rho_{k,o,j,h})\right|
\leq\nu_{k,j},\qquad
\left|q_{k,j}-(\tfrac12+gs_{k,j})\right|\leq\xi_{k,j}.
$$

These are conditional mean promises, including any actual interaction with reused readout systems. A reduced copy-state certificate alone does not certify a memory-dependent measurement; the $\nu$ bound must cover its actual action.

Trace duality gives an effect-mean error at most $2\Gamma$. Integrating the derivative of cosine along a shortest circular lift gives
$|\cos(j\phi)-C_j(o)|\leq j\delta_\phi$, also across the seam. Division by the known $gv_j$ therefore proves the scalar contract with

$$
\begin{aligned}
e_{k,j}&=\epsilon_j+j\delta_{\phi,k}+2\Gamma_{k,j}
+\frac{\nu_{k,j}}{v_j}+\frac{\xi_{k,j}}{gv_j},\\
\mathfrak b_k(h)&=\frac1{2A}\sum_{I_n}|a_j|\sum_op_oe_{k,j}(o,h).
\end{aligned}
\tag{9}
$$

One can cap individual bounds using the bounded actual $y$, but no such improvement is needed. The compensation uses the known nominal $v_j$, never an unknown radius or $h_j(r)$. For the direct scalar version, use the same definition of $\mathfrak b_k$ with its certified $e_{k,j}$. The hypotheses, including the conditional sampler, remain added **MODEL** conditions until established for an apparatus.

## Conditional means, drift and finite risk

<a id="conditional-li-risk"></a>

Let $\mu_{k,o}(h)=\mathbb E[X_k\mid h,O_k=o]$ and
$\mu_k=\mathbb E[X_k\mid\mathcal F_{k-1}]$.
The conditional $J$-law and $T_vw_jv_j=|a_j|$ give, exactly,

$$
\begin{aligned}
\mu_{k,o}(h)&=\frac g{2A}\left(a_0+\sum_{I_n}a_jy_{k,j}(o,h)\right),\\
\mu_k&=\sum_op_o\mu_{k,o}(h),\qquad
\left|\frac{\mu_k}{g}-\lambda_n\right|\le\mathfrak b_k.
\end{aligned}
\tag{10}
$$

For the last inequality subtract (5) and sum the [actual scalar calibration bounds](#conditional-li-calibration). This calculation uses the actual $q$, not an intended sign mean in place of an actual one.

For every finite original-occurrence set $F$, with $m_F=\sum_Fp_o$,

$$
\mathbb E[X_k\mathbf1_{\{O_k\in F\}}\mid h]
=\frac g{2A}\left(a_0m_F+
\sum_{I_n}a_j\sum_{o\in F}p_oy_{k,j}(o,h)\right).
\tag{11}
$$

In particular the constant is $a_0m_F$. Since $c>0$, $|X_k|\leq B_{\rm score}:=c+R$. The omitted absolute first moment and second moment are bounded conditionally by $B_{\rm score}(1-m_F)$ and $B_{\rm score}^2(1-m_F)$. Along any finite exhaustion, normalization gives $m_F\to1$. Equation (4) bounds the omitted Li sum by $(a_0+S_n)(1-m_F)/(2A)$. These facts justify every full-law sum in (10), uniformly in $h$; finite sets are proof devices, not operational filters or renormalized samplers.

The literal endpoint identity gives actual conditional moments

$$
\begin{aligned}
\mathbb E[X_k^2\mid\mathcal F_{k-1}]&=R^2+2c\mu_k-c^2,\\
V_k:=\operatorname{Var}(X_k\mid\mathcal F_{k-1})
&=R^2-(\mu_k-c)^2\leq R^2.
\end{aligned}
\tag{12}
$$

Conditioning further on $O_k=o$ gives the same formulas with $\mu_{k,o}$. The unconditional single-batch formulas use $\mathbb E X_k$. The upper variance bound is an equality exactly when its corresponding actual mean is $c$. Under an ideal native channel both endpoints have positive probability, since $q\in[1/2-g,1/2+g]\subset(0,1)$. With additional faults, $\xi_{k,j}<1/2-g$ suffices for this positivity. Endpoint membership and (12) survive even if an endpoint disappears.

Set

$$
\begin{aligned}
\widehat\lambda_K&=\frac1{gK}\sum_{k=1}^KX_k,\quad d_k=\mu_k-g\lambda_n,\quad D_k=X_k-\mu_k,\\
H_K&=\sum_kd_k,\quad M_K=\sum_kD_k,\quad
\overline{\mathfrak b}_K=\frac1K\sum_k\mathfrak b_k.
\end{aligned}
\tag{13}
$$

All variables used in second moments are bounded except possibly the loose certificate, for which the following $L^2$ bound is asserted when its right side is finite. We have

$$
\begin{aligned}
\widehat\lambda_K-\lambda_n&=\frac{H_K+M_K}{gK},\qquad |H_K|\le gK\overline{\mathfrak b}_K,\\
\mathbb EM_K^2&=\mathcal V_K:=\sum_k\mathbb EV_k\le KR^2.
\end{aligned}
\tag{14}
$$

To prove the last equality, for $i<j$ use $D_i\in\mathcal F_{j-1}$ and $\mathbb E[D_j\mid\mathcal F_{j-1}]=0$, obtaining $\mathbb E D_iD_j=0$. The exact MSE expansion is

$$
\mathbb E(\widehat\lambda_K-\lambda_n)^2
=\frac{\mathbb E H_K^2+\mathcal V_K+
2\sum_{i<j}\mathbb E[D_i d_j]}{g^2K^2}.
\tag{15}
$$

Indeed in $\mathbb E[M_KH_K]$, terms $\mathbb E[D_i d_j]$ vanish for $j\leq i$, because $d_j$ is $\mathcal F_{i-1}$-measurable. The remaining terms need not vanish: a later predictable calibration may depend on an earlier score.

Applying the $L^2$ triangle inequality to (14) proves

$$
\sqrt{\mathbb E(\widehat\lambda_K-\lambda_n)^2}
\leq \left\|\frac{H_K}{gK}\right\|_2+
\frac{\sqrt{\mathcal V_K}}{gK}
\leq\|\overline{\mathfrak b}_K\|_2+\frac{R}{g\sqrt K}.
\tag{16}
$$

Thus for a certified deterministic horizon budget
$\overline{\mathfrak b}_K\leq\mathfrak b_*$ almost surely,
RMS is at most $\mathfrak b_*+R/(g\sqrt K)$. For any
$\beta>\mathfrak b_*$, the finite sufficient count is

$$
K\geq\max\left(1,\left\lceil
\frac{R^2}{g^2(\beta-\mathfrak b_*)^2}\right\rceil\right).
\tag{17}
$$

The budget must hold for the chosen $K$; if it depends on $K$, (17) is a joint requirement, not a claim that increasing $K$ always improves the apparatus.

For every $u>0$ there is also the fixed-horizon tail bound

$$
\Pr\!\left\{|\widehat\lambda_K-\lambda_n|
>\overline{\mathfrak b}_K+u\right\}
\leq2\exp\!\left(-\frac{g^2Ku^2}{2R^2}\right).
\tag{18}
$$

Here the predictable budget may be random. To prove the constants, condition on the past and let
$\ell(s)=\log\mathbb E[e^{sD_k}\mid\mathcal F_{k-1}]$.
The centered law is supported on an interval of length $2R$. It is bounded, so differentiation is justified; $\ell(0)=\ell'(0)=0$, and $\ell''(s)$ is the variance of its exponential tilt. A law on endpoints separated by $2R$ has variance $4R^2p(1-p)\leq R^2$, also after tilting. Integrating twice, for either sign of $s$, yields $\ell(s)\leq s^2R^2/2$. Iterated conditioning therefore gives
$\mathbb E e^{sM_K}\leq e^{Ks^2R^2/2}$.
Markov's inequality, optimized at $s=z/(KR^2)$, bounds each tail at $z>0$ by $e^{-z^2/(2KR^2)}$. Apply it to $M_K,-M_K$ and use
$\{|\widehat\lambda_K-\lambda_n|>\overline{\mathfrak b}_K+u\}
\subseteq\{|M_K|>gKu\}$, which follows pointwise from (14).
This proves (18).

For $0<\alpha<1$, a deterministic budget gives error radius

$$
\mathfrak b_*+\frac Rg\sqrt{\frac{2\log(2/\alpha)}K}
\quad\text{with probability at least }1-\alpha.
$$

In particular error at most $\beta>\mathfrak b_*$ follows from

$$
K\geq\max\left(1,\left\lceil
\frac{2R^2\log(2/\alpha)}
{g^2(\beta-\mathfrak b_*)^2}\right\rceil\right).
\tag{19}
$$

This proof asserts neither a stopping-time guarantee nor simultaneous validity over every $K$.

### Recovery at the original iid strength

<a id="conditional-li-iid"></a>

If complete batches are iid, their scores $X_1,\ldots,X_K$ are iid. Put $\mu=\mathbb EX_1$ and let $\mathfrak b$ bound $|\mu/g-\lambda_n|$. This is an unconditional mean and bias bound; for example, the tower property in (10) gives this bound whenever $\mathbb E\mathfrak b_k\leq\mathfrak b$. Taking the unconditional expectation of the endpoint identity gives $\operatorname{Var}(X_1)=R^2-(\mu-c)^2$. Independence gives $\operatorname{Var}(\sum_kX_k)=K\operatorname{Var}(X_1)$, while the estimator has mean $\mu/g$. The elementary bias-variance identity therefore proves directly that

$$
\mathbb E(\widehat\lambda_K-\lambda_n)^2
=\left(\frac\mu g-\lambda_n\right)^2+
\frac{R^2-(\mu-c)^2}{g^2K}
\leq\mathfrak b^2+\frac{R^2}{g^2K}.
\tag{20}
$$

This argument holds for every permitted prebatch filtration: it does not identify $\mu_k=\mathbb E[X_k\mid\mathcal F_{k-1}]$ with $\mu$. Revealing an independent random configuration before each batch can make $\mu_k$ and $H_K$ random even when complete batches are iid. Equation (15) remains valid for that filtration, but deterministic drift is not needed to prove (20). For $v_j=1$, (20) recovers the [existing iid guarantee](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score), with $R=S_n/(4A)$, including its sharper sufficient count
$K\geq\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b^2)]\rceil)$ for $\beta>\mathfrak b$. It has not been replaced by (17).

The concrete original iid choice also remains valid. Choose the source's positive rational common $\epsilon,\delta_\phi$ between one half and the whole of
$\min(1/2,A\beta/(2S_n))$ and
$\min(1/2,A\beta/(2L_n))$, respectively. The upper bounds give ideal bias at most $\beta/2$; the lower choices preserve the published sufficient cost scaling. With
$\zeta=\min(1,A\beta/(8S_n))$ and uniform
$\Gamma_j,\nu_j,\xi_j/g\leq\zeta$, the additional bias is at most
$(S_n/(2A))4\zeta\leq\beta/4$. Hence

$$
K\geq\max\left(1,\left\lceil
\frac{S_n^2}{4A^2g^2\beta^2}\right\rceil\right)
\quad\Longrightarrow\quad
\mathbb E(\widehat\lambda_K-\lambda_n)^2\leq13\beta^2/16.
\tag{21}
$$

This uses iid complete batches as originally stated. Its $\xi_j\leq g\zeta\leq g<1/2-g$ also preserves both endpoint probabilities. Under a general conditional budget $3\beta/4$, the safe sufficient RMS choice from (17) is $K\geq16R^2/(g^2\beta^2)$, not (21).

More generally deterministic total signed drift, or separately proved $\mathbb E[M_KH_K]=0$, restores the additive formula. If $H_K$ is merely random and orthogonal, its contribution is $\mathbb E H_K^2$, not the square of $\mathbb E H_K$. Conditional unbiasedness $d_k=0$ gives MSE $\mathcal V_K/(g^2K^2)\leq R^2/(g^2K)$ without independence. Predictability alone supplies neither of these extra cancellations.

## Whole-horizon joint return and risk transfer

<a id="conditional-li-process"></a>

Specify an ideal finite-horizon process $Q$, including its conditional original $p_ow_j$ sampler, its policy, phase preparations, all readout and attenuation randomness, shared within-batch rotors, route priors, fixed detector, ties, retained truth and postguess scoring. It may be adaptive or iid; say which before transferring a bound. Let $P_{\rm act}$ be the actual process using that same policy on its own history.

Extend the [producer joint-return contract](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary) to the entire $K$-batch process. Let $R_{\rm mem}$ contain **all** reused apparatus memory, references, random-source state and baths which can feed back. Systems deliberately retained by the ideal protocol, including its adaptive controller and any relevant spectators, are explicit ideal input/output registers. The ideal state of the extra memory is a fixed $\eta$; write
$\mathcal I_\eta(\sigma)=\sigma\otimes\eta$.
Initially the actual total state is within trace distance $e_0$ of $\mathcal I_\eta(\sigma_0^Q)$.

Index the entire $K$-batch circuit by a deterministic finite cap $L_{\rm proc}$ of primitive slots. Variable bounded words may be padded by identities. On each ideal-reached classical history $h$ before slot $a$, require the insertion/return comparison

$$
\frac12\left\|
\widehat{\mathcal G}_{a,h}\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_{a,h}
\right\|_\diamond\leq e_a(h).
\tag{22}
$$

All actual and ideal maps are completely positive and trace preserving, and are defined at every permitted control history. The actual channel includes the corresponding memory action; the ideal channel includes required preparation, replacement and retained outputs. The comparison domain includes arbitrary retained spectators and the full history register. Full diamond-domain control suffices. A restricted version suffices when a proved invariant domain contains all relevant reached inputs, their controls and spectator correlations, and (22) holds there; absence of such an invariant cannot be replaced by marginal testing. Omitted environments may be traced only when they will never feed back.

Every actual sampling, readout, rotor, route, tie and scoring operation belongs to this complete-process comparison. A separately supplied exact operation may be assigned zero error only when (22) with $e_a=0$ is established on its full retained-system/memory/spectator domain. For example, truly fresh external randomness independent of all those systems realizes the ideal randomization tensored with the identity on unused memory. Equality of classical conditional output probabilities alone does not establish this joint statement: an operation may still correlate its output with hidden memory. A producer-only certificate does not compare those other mechanisms. For this channel statement take finite or countable classical record alphabets, as supplied by the original occurrence labels, finite readout outcomes and finite rational/integer certificates. Histories may therefore be countably infinite in range even at a finite horizon; sums below are full-law sums, not cutoff computations. Finite caps count logical operations and do not assert finite uniform time to acquire unbounded-height records.

The retained-output domain must match the certificate. A comparison for a reduced producer channel does not by itself compare an instrument which also releases flag histories or other records. Include any such retained records in the compared channels, or separately certify the full joint record/output instrument on that domain. Correct record marginals do not suffice.

The abstract sampling slot must match the operation model. The [exact occurrence sampler](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-consumer) halts almost surely with finite expected fair-bit count, but has no deterministic finite cap on bit queries or ordinary machine steps. Expanding it into primitive bit operations therefore does not establish $L_{\rm proc}$. Treating the whole kernel as one abstract slot still requires a separate proof of (22) on this section's full retained-system/memory/spectator domain.

**Hybrid proof.** Trace distance contracts under a completely positive trace-preserving map: its variational formula is a supremum over effects $0\leq E\leq I$, and the adjoint unital positive map sends effects to effects. This also proves measurement/data processing and applies with all retained spectators. Let $\widehat\sigma_a$ be the actual joint state and $\sigma_a^Q$ the ideal retained state. Apply the same actual controlled channel to $\widehat\sigma_{a-1}$ and $\mathcal I_\eta(\sigma_{a-1}^Q)$; contraction bounds their distance by the preceding distance. On the second input, the spectator-inclusive half-diamond bound (22) bounds its difference from $\mathcal I_\eta(\sigma_a^Q)$. The classical history blocks are orthogonal. The trace norm of a block diagonal operator is the sum of its block trace norms, so this second error is at most $\sum_h Q(h)e_a(h)$. Thus induction gives

$$
D(\widehat\sigma_{L_{\rm proc}},
\mathcal I_\eta(\sigma_{L_{\rm proc}}^Q))
\leq e_0+\sum_{a=1}^{L_{\rm proc}}\mathbb E_Q[e_a(H_{a-1})].
\tag{23}
$$

This argument never assumes the actual memory is product after an imperfect use, or that stepwise errors are independent. It also covers history-dependent controls, since controlled policies are channels on the retained history. Restricting to the complete classical transcript and using measurement/data processing gives

$$
\operatorname{TV}(P_{\rm act},Q)\leq
\Delta:=\min\left(1,e_0+\sum_a\mathbb E_Q e_a(H_{a-1})\right).
\tag{24}
$$

This transcript includes $O,J$, all retained preparation/readout/control records, rotor and route records, guesses, ties when used, $U$ and scores. Retention for analysis does not disclose hidden records to the detector. A uniform deterministic bound on the summed errors also bounds $\Delta$, with no expectation estimate required.

For reference, total variation bounds the change of the expectation of any measurable $0\leq f\leq C$ by $C\Delta$: use
$\mathbb E f=\int_0^C\Pr(f>s)\,ds$.
By (5) and (8), on every possible score transcript

$$
|\widehat\lambda_K-\lambda_n|
\leq L_{\rm loss}:=\frac Rg+\frac{S_n}{2A}.
\tag{25}
$$

Consequently

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\leq\mathbb E_Q(\widehat\lambda_K-\lambda_n)^2+
\Delta L_{\rm loss}^2,
\tag{26}
$$

and every failure probability increases by at most $\Delta$. If $Q$ is the published iid calibrated process with actual mean $\mu_Q$ and bias bound $\mathfrak b_0$, (20) gives

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\leq\mathfrak b_0^2+
\frac{R^2-(\mu_Q-c)^2}{g^2K}
+\Delta L_{\rm loss}^2.
\tag{27}
$$

For $\Delta<\alpha<1$, confidence at least $1-\alpha$ follows with radius

$$
\mathfrak b_0+\frac Rg
\sqrt{\frac{2\log(2/(\alpha-\Delta))}{K}}.
\tag{28}
$$

Thus a sufficient count for error $\beta>\mathfrak b_0$ has numerator
$2R^2\log(2/(\alpha-\Delta))$ and denominator
$g^2(\beta-\mathfrak b_0)^2$. For MSE $\beta^2$, the coarser (27) suffices when
$\beta^2>\mathfrak b_0^2+\Delta L_{\rm loss}^2$ and
$K\geq\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b_0^2-\Delta L_{\rm loss}^2)]\rceil)$.
The $\Delta$ certificate is for that same horizon; fixed per-use error can grow with $K$. If $Q$ is adaptive and satisfies the [actual-history contract](#conditional-li-calibration), use its (16) and (18) instead of iid (20). An arbitrary uncalibrated comparator supplies no such risk bound. Intrinsic finite phase/readout errors in $Q$ are in its bias; actual-to-$Q$ deviations are in $\Delta$.

Global closeness is not a uniform conditional theorem. For a history event $H$ of positive probability under both laws, division and the triangle inequality only give

$$
\operatorname{TV}(P_{\rm act}(\text{future}\mid H),
Q(\text{future}\mid H))
\leq\min(1,2\Delta/P_{\rm act}(H)).
\tag{29}
$$

For an event $E$, bound the numerator difference on $E\cap H$ by $\Delta$, and the difference of the two normalizing probabilities by $\Delta$; this proves (29). For example, let both laws give $H$ probability $\varepsilon$, let $Q$'s future bit be zero, and let the actual bit be one exactly on $H$. Joint TV is $\varepsilon$, but conditional TV on $H$ is one. This is a probability illustration of the conditioning limitation, not a new native witness. When $\Delta=0$, the common transcript laws and their conditional kernels agree almost surely. For $\Delta>0$, use the unconditional transfer (26)–(28), or separately establish the [actual-history calibration](#conditional-li-calibration).

## Persistent references and fresh native configurations

<a id="conditional-li-memory-witness"></a>

The assertion refuted is: **“Correct complete single-batch native marginals, genuine within-batch product phase inputs, fresh original-law occurrence draws, and an unchanged reference marginal suffice for the iid MSE bound.”** Complete single-batch marginal here means the reduced experiment, including every retained record, after tracing the reusable reference. The joint relation to that reference is precisely the missing premise.

Take $n=2,b=1/2,t=2$. Then $a_0=a_1=2,a_2=0$, $J=1$ deterministically, $g=1/8$. Use the allowed nominal visibility $v_1=1/2$, so $T_v=4,c=g/A,R=1/A$.
Choose the source's finite mixed construction with $r_*=1/2$ and
$\epsilon_1=\delta_\phi=1/20$. It has $k_1=320$, $N_1=640$, $Q_1=1024$.
The producer is exactly the [finite fixed-floor model](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate), with

$$
\begin{aligned}
B_\phi&=1280,\quad M_\phi=\left\lceil\frac{(4(22/7)^2/3)B_\phi}{1/2}\right\rceil=33716,\\
P(o)&=m(o)M_\phi<Q_\phi=B_\phi M_\phi=43156480.
\end{aligned}
$$

It supplies fresh genuine product copies at every new batch and occurrence. Let the mixed-reading sign $Z_k$ have mean
$f(o)=h_1(r_o)\cos\phi_o$. Its finite bound is
$|f(o)-C_1(o)|\leq e:=1/10$, $|f|\leq1$.
There are no source or native implementation residuals in this mathematical model.

Initially draw one fair reference bit $B\in\{-1,+1\}$ and keep it unchanged. Draw $O_k$ independently from the **full** original $p$ for each batch, independently also of $B$. All phase preparations, local setting/output coins, keep coins, native rotors, route choices and detector ties are otherwise fresh. On the nominal attenuation keep branch, probability $1/2$, use $Z_k$. On its replacement branch output $B$.

For each individual batch the replacement sign is fair and independent of that batch's copy/readout/keep records. Hence the whole reduced single-batch experiment, including all its retained records and its product inputs, is exactly the nominal finite-radius experiment. The reference marginal stays fair and unchanged. The hidden $B$, like the returned sign, is never disclosed to the detector. The only failed nominal promise is freshness/decoupling of the replacement sign across uses. No occurrence is discarded, merged, reweighted or redrawn within a batch, and no preparation uses $\lambda_2$.

Let $\bar f=\mathbb E_p f(O)$ and $\mu=g(1+\bar f)/A$. Conditional on $B$, complete batches are iid, and (7)–(8) give

$$
\mathbb E[X_k\mid B]=\mu+\frac gA B,\qquad
\operatorname{Cov}(X_i,X_j)=\frac{g^2}{A^2}\quad(i\ne j).
\tag{30}
$$

The covariance follows either from conditional independence or by multiplying these conditional means and subtracting $\mu^2$. Writing
$\sigma_B^2=\operatorname{Var}(X_1\mid B)$, total variance and the conditional iid mean give the exact formulas

$$
\begin{aligned}
\operatorname{Var}(\widehat\lambda_K)
&=\frac1{A^2}+\frac{\mathbb E\sigma_B^2}{g^2K},\\
\mathbb E(\widehat\lambda_K-\lambda_2)^2
&=\left(\frac\mu g-\lambda_2\right)^2+
\frac1{A^2}+\frac{\mathbb E\sigma_B^2}{g^2K}.
\end{aligned}
\tag{31}
$$

These hold for every finite $K\geq1$; $\sigma_B^2\geq0$. Thus the variance floor is at least $1/A^2$, and its limit is exactly $1/A^2$. Each marginal bias is at most $\mathfrak b_0=e/A=1/(10A)$. At the finite count $K=256=4/g^2$, the unsupported marginal-only iid upper bound would be

$$
\mathfrak b_0^2+\frac{R^2}{g^2K}
=\frac{13}{50A^2}<\frac1{A^2}
\leq\mathbb E(\widehat\lambda_K-\lambda_2)^2.
\tag{32}
$$

This is a strict finite falsifier as well as a variance-floor construction. It does not contradict (20), whose independent-complete-batch premise fails.

Joint return also fails visibly before the native stage. If $S_k$ is the returned tangent sign, $\mathbb E[B S_k]=1/2$, since the keep sign is independent of fair $B$ and on replacement $S_k=B$. The product of the same sign marginal and the unchanged fair reference has $\mathbb E[B S_k]=0$. Testing the norm-one classical observable $B S_k$ gives joint trace distance at least $1/4$ from that product. If $B$ is included in the analysis history, nominal conditional attenuation is already false initially; if it is unobserved, past outputs update its posterior. Either description locates the missing conditional certificate. This is a stochastic reference model using the published attenuation interface and native route instrument, not a supplied hardware port.

For comparison, replace this single reused bit by independent fair bits $B_k$, drawing each before its batch and revealing it only to the calibration policy. All other complete-batch randomness, including each full-law $O_k$, remains independent across batches and of these bits. The complete batch records, including their own $B_k$, are now iid. Choose the permitted filtration with $\mathcal F_{k-1}$ containing all preceding batch records and the already chosen $B_k$, and with $\mathcal F_k$ additionally containing batch $k$'s records and the independent next configuration $B_{k+1}$ when $k<K$. This is nested and excludes batch $k$'s fresh occurrence and in-batch randomness. The native calculation of (30) now yields

$$
\mu_k=\mu+\frac gA B_k,\qquad
H_K=K(\mu-g\lambda_2)+\frac gA\sum_{k=1}^KB_k,\qquad
\operatorname{Var}(H_K)=\frac{Kg^2}{A^2}>0.
$$

The actual conditional attenuation error is $\nu_k=1/2$, with $\Gamma=\xi=0$, so (9) supplies the finite uniform conditional bias budget $(1/10+(1/2)/(1/2))/A=11/(10A)$. Thus this filtration is admissible under the [actual-history contract](#conditional-li-calibration). Nevertheless its unconditional single-batch marginal bias is at most $1/(10A)$, and independence gives exactly (20), with $\operatorname{Var}(X_1)=R^2-(\mu-c)^2$. The persistent-reference floor (31) does not apply to these fresh bits. This comparison uses one fresh fair configuration bit per batch, retained in its policy record, in addition to the unchanged keep coins. It verifies iid recovery without a deterministic-predictable-drift premise and leaves the original iid theorem unchanged.

## An adaptive counterexample under its actual conditional budget

<a id="conditional-li-adaptive-witness"></a>

The previous example concerns marginal promises. There is also a finite native obstruction even when an explicit **conditional error budget** is supplied: predictability does not preserve the iid form.

Use exactly the finite $n=2,b=1/2,t=2,v_1=1/2$ product preparation above. Let

$$
Y_k=\frac{X_k-c}{R}=2U_k-1,\quad
x=g\mathbb E_p f,\quad
\vartheta=\frac{g\lambda_2-c}{R}=g\mathbb E_p C_1,\quad z=x-\vartheta.
$$

The arithmetic equality for $\vartheta$ is (5), used in analysis only.
We know $|x|\leq1/8$, $|z|\leq1/80$.

Batch one uses the nominal fresh fair replacement sign. After its route truth and score have been retained, batch two draws a fresh independent keep coin with the same keep probability, but on the replacement branch returns a sign of mean $(4/5)Y_1$. Its plus probability is $9/10$ or $1/10$, chosen using the known prior score sign. All original occurrence draws and other within-batch randomness are fresh, and the detector, labels, route priors, common tangent/rotor and postguess scoring are unchanged.

Conditionally on the full past and $O_2=o$, the actual tangent-sign mean is
$s_2=f(o)/2+(2/5)Y_1$. The actual attenuation error is exactly
$\nu_2=2/5$, while $\nu_1=0$, $\Gamma=\xi=0$.
Consequently (9) certifies a uniform conditional Li-bias bound for both batches of

$$
\mathfrak b=\frac{\epsilon_1+\delta_\phi+\nu_2/v_1}{A}
=\frac9{10A}=\frac9{10}R.
\tag{33}
$$

This is a deliberately generous bound for batch one; no uncharged sign bias is used. Formula (7) gives

$$
\mathbb E Y_1=x,\quad
\mathbb E[Y_2\mid\mathcal F_1]=x+\tfrac1{10}Y_1,\quad
\mathbb E Y_1Y_2=x^2+\tfrac1{10},\quad
\mathbb E Y_2=\tfrac{11}{10}x.
$$

Since $(g/R)(\widehat\lambda_2-\lambda_2)=(Y_1+Y_2)/2-\vartheta$, expanding its square yields

$$
\frac{g^2}{R^2}\mathbb E(\widehat\lambda_2-\lambda_2)^2
=\frac{11}{20}-\frac35x^2+\frac1{10}xz+z^2
\geq\frac{3459}{6400}.
\tag{34}
$$

The inequality uses only
$(3/5)x^2\leq3/320=60/6400$,
$|xz|/10\leq1/6400$, $z^2\geq0$, and
$11/20=3520/6400$.
In contrast, the iid-style upper bound under that same actual uniform budget, in the same units, is

$$
\frac{g^2}{R^2}
\left(\mathfrak b^2+\frac{R^2}{2g^2}\right)
=\frac{81}{6400}+\frac12=\frac{3281}{6400}
<\frac{3459}{6400}.
\tag{35}
$$

The strict gap is at least $89/3200$. There is no hypothetical arbitrary endpoint coin here: the tangent sign goes through the actual native detector (7). Feedback uses a completed past score, no hidden record is leaked to that detector, and no unknown mean is used to select a coin. The fresh original conditional $p_ow_j$ law and genuine product copies hold. The construction obeys the [actual-history contract](#conditional-li-calibration) with (33), so (16)–(19) apply; it falsifies the unjustified iid-form replacement. In (15), the future drift $d_2$ depends on $Y_1$, providing exactly the cross term that the invalid argument deletes.

**The sampler remains a separate obligation.** Producer return alone says nothing about redrawing $O$. To see this at the same native interface, draw $O_*\sim p$ once, use $O_k=O_*$ thereafter, and keep all other preparations/readout/native randomness fresh conditional on that occurrence. Every single-batch marginal retains $p$, but the conditional sampler contract fails. For a sufficiently accurate finite table,

$$
\operatorname{Var}(\widehat\lambda_K)
=\frac{\operatorname{Var}_p f(O_*)}{A^2}
+\frac{\mathbb E_p\operatorname{Var}(X_1\mid O_*)}{g^2K}
$$

has a positive floor. Here one may take $v_1=1$ and otherwise the same order-one native consumer. For completeness, choose two actual positive occurrences with distinct absolute heights. Their $C_1=(\gamma^2-1/4)/(\gamma^2+1/4)$ values differ, because its derivative is positive for $\gamma>0$. The [unbounded actual zero support](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-finite-phase-access) guarantees such a pair. Choose positive finite $\epsilon_1,\delta_\phi$ with their sum less than one fourth of that difference. Then the corresponding $f$ values still differ by at least half that difference. The pairwise identity
$\operatorname{Var}_p f=\tfrac12\sum_{o,o'}p_op_{o'}(f(o)-f(o'))^2$, justified by boundedness, supplies the strict positive lower bound from this pair. This last example isolates sampling; no strict finite error-bound violation is claimed for it.

## Finite-horizon resources, errors and boundaries

<a id="conditional-li-costs"></a>

The preceding theorems use a fixed $n,b,t,A,r_*,\epsilon_j,v_j$ and finite deterministic $K$. The conditional calibration policy can change its producer selection/certificates with history; it does not change the score or the nominal lottery. For a finite source implementation, require a common finite producer cap
$P_k(o,h)=m_k(o,h)M_\phi<Q_\phi$, independent of $j$ for the factorization below. A fixed common phase tolerance $0<\delta_\phi\leq1$, the common mesh

$$
B_\phi=\lceil64/\delta_\phi\rceil,\quad
M_\phi=\left\lceil\frac{4(22/7)^2B_\phi}{3(1-r_*)}\right\rceil,\quad
Q_\phi=B_\phi M_\phi
$$

give one such design. The [separate radius/argument proof](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate) gives the exact coordinate

$$
z_{m,M}=(\cos(2\pi/M)+i\sin(2\pi/M)/\sqrt3)^{mM},
$$

with $r>r_*$, circular phase error below $\delta_\phi$, and
$Q_\phi\leq(4225[4(22/7)^2/3]/(1-r_*)+65)\delta_\phi^{-2}$.
This uses the bounded selected $m<B_\phi$, not a fixed-$m$ limit after allowing $m$ to grow. The required mathematical signed-height approximation, of sufficient error $\delta_\phi/128$, is supplied by the midpoint of a compact interval from the [total rank-enclosure construction](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks). Actual records and the runtime of obtaining it remain separately charged.

For the actual selected schedule, the exact logical totals are

$$
\begin{aligned}
N_{\rm copies}=N_{\rm local}&=\sum_{k=1}^KN_{J_k},\\
N_{\rm calls}=N_{\rm clean}&=\sum_{k=1}^KN_{J_k}P_k(O_k,\mathcal F_{k-1}),\\
N_{\rm native}&=Kt.
\end{aligned}
\tag{36}
$$

The clean count denotes clean flag inputs; literal replacement counts are specified below. Put $N_{\max}=\max_{I_n}N_j$ and $\overline N=\sum_jw_jN_j$. Worst counts are $KN_{\max}$, $KN_{\max}Q_\phi$, and $Kt$, respectively. The exact conditional $p_ow_j$ law, not temporal independence, implies

$$
\begin{aligned}
\mathbb E N_{\rm copies}&=K\overline N,\\
\mathbb E N_{\rm calls}
&=\overline N\sum_{k=1}^K
\mathbb E\!\left[\sum_o p_oP_k(o,\mathcal F_{k-1})\right].
\end{aligned}
\tag{37}
$$

The second equality conditions before drawing $O,J$ and uses the source's $j$-independent selection. If the selection also depends on $j$, replace its right side by
$\sum_k\mathbb E\sum_{o,j}p_ow_jN_jP_{k,j}(o,h)$.
For the original stationary selection, (37) reduces to
$K\overline N M_\phi\mathbb E_pm(O)$.
For a process known only through (24), actual expected totals require its actual law, or a bounded-total transfer with an additional range-times-$\Delta$ term; ideal expectations cannot silently be substituted. Pathwise caps still hold if the actual apparatus obeys them.

The finite expectation in (37) concerns bounded logical call counts. The actual $C_{\rm occ},C_{\rm sample},C_{\rm select},C_{\rm cal},C_{\rm reference}$ must satisfy the [exact integral contract under the original law and actual histories](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral), with initialization, one-time and certified reusable charges counted when incurred. The mathematical sampler supplies no integrability bound for analytic search growth or apparatus costs.

Retain the [finite consumer resource account](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score) at every use in this horizon:

* $N_j\leq8j^2/(r_*^2\epsilon_j)+2$, $Q_j\leq2(N_j+j)$. Each selected readout uses $\log_2Q_J$ fair setting bits, two counters of $\lceil\log_2(k_J+1)\rceil$ bits, $N_J$ local count updates and one output coin. Static tables have at most $\sum_{I_n}Q_j(k_j+1)^2$ probabilities and $2\sum_{I_n}Q_j$ axis settings; the producer has one common $M_\phi$-entry schedule. Algebraic table entries are finite expressions; no calibration bit-complexity bound is supplied.
* Across $K$ batches, setting bits sum to $\sum_k\log_2Q_{J_k}$, and there are $K$ output coins. Nearest-dyadic rounding at denominator $2^D$ uses $D$ fair bits per output coin and incurs sign-mean error at most $2^{-D}$, charged to $\nu_j$; exact single-harmonic structure is then not asserted for the rounded implementation. Optional nominal attenuation needs its keep coin and a fair replacement sign. The memory witness retains one fair bit across replacement branches; its individual branch coins are fair marginally, not conditionally fresh. The fresh-configuration comparison uses one additional fair configuration bit per batch, distinct from its keep coins. The adaptive witness uses the additional actual $9/10$ or $1/10$ sign coin, charged by (33); its calibration/random-bit cost is a separate model input.
* The original rotor and route consume $3+1$ fair bits per batch, with at most one fair kernel guess per batch. The full original occurrence sampler and the possibly nondyadic $J$ lottery retain their declared costs. Finite logical coin count is not a worst-case random-bit or runtime bound for every such sampler.
* Each produced copy initializes a signal and a probe. For $P>0$, reusing a flag requires one initial clean preparation and $P-1$ unconditional replacements; returning it clean adds one replacement. At $P=0$ no flag is needed. Streaming local preparation and measurement while tracing spent flags needs at most three production qubits, or $t+3$ data qubits with the native probes, plus reference/readout apparatus and classical workspace. Storing all outputs adds $N_J$ output qubits; retaining every dilation can occupy $N_J(P+2)$ qubits, with native probes additional. These are different memory models. A bath never used again may be discarded; a bath which returns must be covered.
* Classical workspace also retains the $\lceil\log_2Q_J\rceil$-bit setting index, the $\lceil\log_2|I_n|\rceil$-bit harmonic label, the sign/route/rotor/guess records, producer loop counters of $\lceil\log_2B_\phi\rceil$ and $\lceil\log_2M_\phi\rceil$ bits, and $O(\log(K+1))$ bits to count the two score endpoints, with representations or certificates for the known real coefficients. Pell-selection integers require $O(\log(1/\delta_\phi))$ bits as in the same finite producer proof. The occurrence and its [fixed-precision compact enclosure](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records) have no uniform length bound but do have finite expected length; this excludes separately printed analytic certificates and workspace. Storing the full transcript needed by an arbitrary adaptive policy or spectator certificate may require the sum of record lengths; a streaming score counter does not replace it. Static tables, live work registers, retained records and reused memory have separate costs.
* Under separately declared sequential clocks $\tau_U,\tau_E$, the call/clean-input term is $\sum_kN_{J_k}P_k(O_k,h)(\tau_U+\tau_E)$. Add signal/probe initialization, flag return when required, final alignment, local measurements, count updates, coins, native probe preparation/detection and postguess scoring. Charge $C_{\rm occ},C_{\rm select},C_{\rm sample},C_{\rm cal},C_{\rm reference}$ for actual acquisition and maintenance. Share a table/reference/calibration cost only with certified reuse. Decomposing a controlled call into fixed coupling and rotations replaces its full-call clock, rather than double-counting it. A separately executed native scaffold adds $3m$ addresses per copy or $2\pi m/w$ on its declared raw-arc clock; these do not price the extra joint operations. The positive logarithmic clock does not price the negative-overlap arcs.

The source copy error

$$
d_\ell\leq d_{0,\ell}
+P(o)(e_{\rm flag}+\nu_{\rm gate}+2d_P)+d_{f,\ell}
\tag{38}
$$

comes from the [spectator-valid initialization/replacement/gate/alignment proof](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score), using $\|W_P-W_{\widetilde P}\|\le2d_P$, unitary-conjugation differences, contraction and triangle inequalities. For genuine product implementations it yields
$\Gamma_j\leq\min(1,\sum_{\ell=1}^{N_j}d_\ell)$ by a tensor telescoping identity and trace-norm multiplicativity on density factors. For reused memory it must be replaced or supported by a joint/spectator certificate, not by per-copy marginals. The original concrete iid allocation is
$d_{0,\ell}+d_{f,\ell}\leq\zeta/(2N_{\max})$ and
$e_{\rm flag}+\nu_{\rm gate}+2d_P\leq\zeta/(2N_{\max}Q_\phi)$, which implies $d_\ell\leq\zeta/N_{\max}$. Its apparatus and certificate costs are still model inputs.

For whole-horizon use, sum every charged primitive error, including all $N_{J_k}P_k(O_k,h)$ calls and all relevant readout/sampling/reference operations. A uniform bound $e$ over $M$ charged uses gives only
$\Delta\leq\min(1,e_0+Me)$. Neither a per-copy marginal bound nor return over just one batch establishes the $K$-batch contract. The [local replacement proof](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary) already decouples spectators: for
$\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$,
$(\operatorname{id}\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E\omega_{AE}\otimes|0\rangle\langle0|$.
This follows by expanding in the replaced subsystem's matrix units. It does not reset a different correlated reference.

<a id="conditional-li-boundaries"></a>

All limits invoked in the score argument are controlled. Finite original-mass exhaustion is justified in (11) before any accuracy limit. At fixed $n,b,t,A,v_j$, convergence $y_{k,j}(o,h)\to C_j(o)$ pointwise at a specified history gives full conditional mean convergence by dominated convergence, since
$|y_{k,j}|\leq1/(2gv_j)$ and the active set is finite. The endpoint identities then give second-moment and variance convergence. Both actual means and $g\lambda_n$ lie in $[c-R,c+R]$: for the latter, (5) gives $|g\lambda_n-c|\leq gS_n/(2A)\leq R$. Taking the difference of their squared centered means therefore gives
$|\operatorname{Var}X-\operatorname{Var}X_{\rm ideal}|\leq2R|\mathbb EX-g\lambda_n|$.
For a moving adaptive history law, pointwise convergence at separately named histories gives no uniform or integrated guarantee: use the explicit horizon-averaged drift budget or process-distance certificate. No such additional limit is needed for the fixed finite statements.

Boundary cases are as follows.

* $K=1$ is already covered, and (15) has no adaptive cross term. There is no averaging claim at $K=0$.
* Exactly $n=1,b=1/2$ makes the active set empty. The known normalization and $d_1/p_o=1/(2A)$ give $\lambda_1=1/(2A)$. Use constant $X=g/(2A)$, with no lottery, phase production, native guessing or variance needed for this constant estimator. The $R>0$ formulas are unnecessary.
* For $t=1$, $P_a=I,D_1=0,g_1=0$. Use zero native score for the zero native target, and never divide by $g_1$; it supplies no Li estimator by this procedure.
* At $n=1,b\ne1/2$, only order one is active. At $b=1/2,n\geq2$, omit the truly zero top coefficient. Omit exactly zero coefficients, not inconvenient occurrences or failures. An active $v_j=0$ cannot be inverted in (8); arbitrarily small positive $v_j$ are allowed with their actual larger radius/cost. Negative visibility can first be reversed; $|v|>1$ is not a sign visibility.
* A zero ideal occurrencewise Li target does not force either literal payoff to be zero or an imperfect conditional mean to vanish. The score always retains $C_j$, not $|C_j|$; relabeling after seeing the phase would change the experiment. The high-height phase-zero limit is not a finite analytic occurrence.
* The mixed readout requires a known positive radius floor and positive finite tolerances. Including radius zero, or radii approaching zero without a positive floor, cannot retain uniform harmonic error below one: a finite effect is continuous at the phase-independent maximally mixed input. At $r_*=1$ one returns to the distinct pure interface; the finite nonempty nonalias producer output has radius below one. Zero angular tolerance or $\epsilon_j=0$ is outside the finite producer/readout construction.
* No assertion is uniform over all $n,t$, no unconditional fresh classical sampling is inferred from a quantum producer certificate, and no physical runtime or hardware speedup is inferred from logical operation counts.

The actual native tensor port, phase-fixed joint coupling or joint READ, reference acquisition and maintenance, conditional classical randomness, and unbounded-height record acquisition remain explicit physical `MODEL` obligations of the existing source. No supplied apparatus establishes the actual-history calibration or the complete all-memory comparison over this horizon. The finite statistical results and memory boundaries do not assume that physical instantiation has been completed.

## Joint Li and prime-window estimates with two phase sources {#ou-li-clock-stopped-scalar-optimum}

`MODEL / ARGUED` In the [scalar prime-window experiment](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-stopped-scalar-optimum), fix $n\ge1$ and additionally supply fresh same-occurrence pure Cayley copies. The desired conditional mean is $a_n(o)g_h(\gamma_o)$, with $a_n(o)=d_n(o)/p_o$, $d_n(o)=1-\cos(n\theta_o)$, and $g_h=2\cos(s\gamma)(\cos(h\gamma)-1)/h$, $h=s/k$. The two copy types are selected by classical possibly adaptive controls. At any fixed positive price $\rho$ for a Cayley copy relative to a clock copy, write $C_\rho=C_{\rm clock}+\rho C_{\rm Cayley}$ and $V=\operatorname{Var}_p W$. The optimum, permitting arbitrary finite-variance numerical scores and almost-sure stopping, satisfies
$$
\frac4{\pi^2}\le\liminf_{h\downarrow0}\frac{4h^2\inf C_\rho V}{n^4s^2\log^2(1/h)}\le\limsup_{h\downarrow0}\frac{4h^2\inf C_\rho V}{n^4s^2\log^2(1/h)}\le1.
$$

### The smooth Li correction and a nested measured flag

Write $c_n=n^2/(2A)$, $\delta=b^2-1/4$, and use the finite Fejér identity with $\alpha_0=n+2\delta$, $\alpha_j=2(n-j)$ for $1\le j<n$, $\alpha_n=-2\delta$:
$$
a_n=\frac{\alpha_0+\sum_{j=1}^n\alpha_j\cos(j\theta)}{2A}
=c_n+q_C R(\theta),\qquad q_C=\frac{1-\cos\theta}{2},
$$
where $R(\theta)=-A^{-1}\sum_{j=1}^n\alpha_jF_j(\theta)$ and $F_j(\theta)=|\sum_{l=0}^{j-1}e^{il\theta}|^2$. The second equality uses $1-\cos(j\theta)=(1-\cos\theta)F_j(\theta)$ and $\sum_{j=0}^n\alpha_j=n^2$. Thus $a_n=c_n+O((1+\gamma^2)^{-1})$ and
$$
L_n(t)=\sum_od_n(o)e^{it\gamma_o}=c_n F_b(t)+G_n(t)
$$
with $G_n$ even, real and $C^2$. Indeed $G_n(t)=\mathbb E_p[(a_n-c_n)e^{it\gamma_o}]$ and $|1-\cos(j\theta)|\le j^2/[2(\gamma^2+1/4)]$ imply $\|G_n''\|_\infty\le\sum_j|\alpha_j|j^2/(4A)$ by dominated convergence. The positive prime-power jump of $L_n'$ at $s=\log m$ is consequently $n^2\Lambda(m)/(2\sqrt m)$, and $\lambda_n-L_n(h)=c_nD(h)+O(h^2)$. The mean $\Delta_h L_n(s)$ of the desired score differs from the isolated jump by $O(h)$. More precisely the error is bounded by $h(c_n M_F+\|G_n''\|_\infty)$ on an isolated window where the smooth branch of $F_b''$ has absolute bound $M_F$. This follows from triangular convolution of the measure-valued second derivative.

First measure $X$ on a clock copy, with negative-flag probability $q_h=(1-\cos(h\gamma))/2$. Return zero on its positive outcome. On the negative branch, if $R=0$ take $Y=c_n$. Otherwise measure $X$ on a fresh Cayley copy, with negative-flag probability $q_C$. On its positive outcome take $Y=c_n$ while on its negative outcome take $Y=c_n+Z$, where $Z$ is a bounded independent scalar with conditional mean $R$. Such a $Z$ is explicit. Expand $R=r_0+\sum_{l=1}^{n-1}r_l\cos(l\theta)$, select one nonzero harmonic with any fixed positive lottery weights $w_l$ summing to one, prepare the selected harmonic by the stopped Cayley walk, and use $Z=r_0+r_l X_l/w_l$ at that selection. For a constant residual use $Z=r_0$. A [native detector](appendix-g-finite-li-phase-access.md) can replace $X_l$ with $(U-1/2)/g$ at its specified positive gain $g$. The expected extra Cayley count of this residual is a fixed constant $c_R=\sum_l w_l l^2$, and its conditional squared score is uniformly bounded for fixed $n,b$ and lottery.

If $Y=0$ return zero. Otherwise prepare the $k$th clock harmonic with fresh copies, measure $X_k$, return $W=-4YX_k/h$. Conditional independence gives $\mathbb E[W\mid o]=a_n(o)g_h(\gamma_o)$. Inserting latent independent readings where the score is zero leaves this law unchanged. The conditional coefficient moments satisfy $\mathbb E[Y\mid o]=a_n$ and $\mathbb E[Y^2\mid o]=c_n^2+q_C K(o)$ for bounded $K=2c_nR+\mathbb E[Z^2\mid o]$. Since $q_hq_C\le h^2/16$, the literal second moment is $8c_n^2D(h)/h^2+O(1)$. The aggregate mean is bounded, giving the same estimate for $V$.

The clock count is $1+k^2\mathbb E_p[q_h\Pr(Y\ne0\mid o)]$. Its difference from $1+k^2D(h)/2$ is bounded by $k^2\mathbb E_p q_hq_C\le s^2/16$, because $Y=c_n>0$ on the positive Cayley flag. If the residual is present, the Cayley count is $D(h)/2+c_R\mathbb E_p q_hq_C=D(h)/2+O(h^2)$. The native version requests its fixed spin probes only on the doubly negative branch, at rate $O(h^2)$. If $R=0$ neither Cayley nor native probes are used. All original batches, including zeros, count. The Poisson cusp therefore gives
$$
C_\rho V\sim A^2c_n^2s^2h^{-2}\log^2(1/h)=\tfrac14n^4s^2h^{-2}\log^2(1/h).
$$
This attains the exact leading constant within the scalar composition that measures the clock flag first, returns zero on its positive result, then produces a real conditionally unbiased coefficient $Y$ and prepares the standard fresh-copy $k$th clock harmonic only when $Y\ne0$. Indeed for $u_o=\Pr(Y\ne0\mid o)$ and $m_o=\mathbb E[Y^2\mid o]$ one has $a_n(o)^2\le u_om_o$. Weighted Cauchy–Schwarz gives $(C_{\rm clock}-1)\mathbb E W^2\ge(16k^2/h^2)(\mathbb E_p q_h a_n)^2=(4k^2/h^2)[\lambda_n-L_n(h)]^2$. Jensen on the high-ordinate pairs of the prime-window converse gives $\mathbb E W^2\gtrsim h^{-1}\log(1/h)$, so its ratio to $V$ tends to one uniformly. This proves the restricted lower constant.

### The unrestricted lower bound at fixed source prices

Retain the source-type flag at each continuing step in the stopped root-fidelity proof. If $c_{r,o}$ denotes the conditional expected count for source $r$, the terminal deficit is bounded by $\sum_r(1-|\langle\psi_{r,o},\psi_{r,o'}\rangle|)\sqrt{c_{r,o}c_{r,o'}}$, summing first over steps of each type and applying Cauchy–Schwarz. On a fixed positive or negative shell $a\le h|\gamma|\le d$, two heights $x,y$ of the same sign satisfy $|\theta_x-\theta_y|\le h^2|x-y|/a^2$. Thus for each fixed $\rho>0$ and sufficiently small $h$ the clock and Cayley overlap deficits are bounded respectively by $h^2(x-y)^2/8$ and $\rho h^2(x-y)^2/8$. Cauchy–Schwarz over the types then gives the same centered numerical-score bound as the clock-only converse with conditional cost $c_{\mathrm{clock,o}}+\rho c_{\mathrm{Cayley,o}}$.

On that shell $a_n=c_n+O(h^2)$ and $a_n'=O(h^3)$ by its finite cosine formula and $\theta'(\gamma)=-1/(\gamma^2+1/4)$. The derivative of $a_ng_h$ has $c_n$ times the leading derivative of $g_h$, with uniformly lower-order terms. The same disjoint pairing and Riemann-sum argument on both signs of the actual ordinates therefore gives the lower constant $4A^2c_n^2s^2/\pi^2$. Together with the nested score this proves the displayed bracket. Exact optimal leading constants outside the stated composition remain open.

## A sharp logarithmic integrability condition for Cayley scalar means {#ou-cayley-scalar-logarithmic-threshold}

`MODEL / ARGUED` Retain the original signed occurrence law $p_o=A/(b^2+\gamma_o^2)$ and supply only fresh independent same-occurrence pure Cayley copies. Write $x_o=(1-\cos\theta_o)/2=1/(4\gamma_o^2+1)$ and $q_o=1-x_o$. A phase-independent stopped numerical-score protocol must realize the required conditional mean at each occurrence and terminate almost surely. For a real series $f(q)=a_0+\sum_{n\ge1}a_nq^n$ converging for $0\le q<1$, if the coefficients eventually have one sign, such a protocol with both finite original-law mean copy cost $C$ and finite score variance $V$ exists exactly when
$$
\sum_{n\ge1}|a_n|\log(n+2)<\infty.
$$
For arbitrary signs the condition is sufficient.

### An exact survival lottery

Measuring $X$ on repeated independent supplied copies has negative-outcome probability $x_o$. Let $U_n=\mathbb E_p q_o^n$, $U_0=1$, and $K_n=\sum_{j=0}^{n-1}U_j$. The zero count gives
$$
U_n=O(\log(n+2)/\sqrt n),\qquad K_n=O(\sqrt n\log(n+2)).
$$
Indeed the original mass at $|\gamma|>G$ is $O(\log(2+G)/G)$ by dyadic summation. For $G=\sqrt n$, split the remaining heights above one into dyadic shells $G/2^{j+1}<|\gamma|\le G/2^j$. Each has mass at most $O(2^j\log(n+2)/\sqrt n)$, while $q_o^n\le\exp(-n x_o)\le\exp(-4^j/5)$. Bounded heights contribute exponentially little. Sum the resulting bound over $j$ for $U_n$, and then over $n$ for $K_n$.

Let $B=\sum_{n\ge1}|a_n|$ and return $a_0$ when $B=0$. Otherwise draw $n\ge1$ with probability $|a_n|/B$, independently activate with probability $1/\sqrt n$, and on an inactive branch return $a_0$. On activation measure until the first negative outcome or $n$ copies, whichever comes first. Let $I_n$ indicate that all $n$ are positive. Return $a_0+B\operatorname{sgn}(a_n)\sqrt n I_n$. Its conditional mean is exactly $f(q_o)$, since the probability of activation and survival at selection $n$ is $q_o^n/\sqrt n$. The conditional first absolute moment of the increment is bounded by $B$. Its literal original-law cost and second moment are
$$
C=B^{-1}\sum_n |a_n|K_n/\sqrt n,\qquad
\mathbb E_p(Y-a_0)^2=B\sum_n|a_n|\sqrt n U_n .
$$
The displayed logarithmic condition makes both finite. Each selected integer is finite almost surely, and every inactive or early-negative branch counts as an original batch.

### Converse for coefficients of one sign

By the [centered score pair inequality](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-stopped-scalar-optimum), disjoint occurrence pairs obey $\sum 2w|f(q_o)-f(q_{o'})|/|\theta_o-\theta_{o'}|\le\sqrt{CV}$ with $w=\min(p_o,p_{o'})$. From Riemann–von Mangoldt with $O(\log H)$ remainder, a sufficiently large fixed width $L$ makes every half-open interval $[H,H+L)$ at sufficiently high height contain at least $c_L\log H$ occurrences. The fixed smooth count increase $L\log H/(2\pi)$ dominates both endpoint remainders. In each disjoint block $[H,H+2L)$, $H=2Lk$, pair occurrences between its two halves. The endpoints are distinct in height, and all repetitions at a height stay in one half. Each pair has $w\gtrsim H^{-2}$ and Cayley angle separation at most $|\gamma_o-\gamma_{o'}|/(H^2+1/4)$.

Suppose $a_n=\sigma b_n$ with fixed $\sigma=\pm1$, $b_n\ge0$. The candidate mean difference on each pair is the nonnegative sum of the differences of its individual monomials, in absolute value. Throughout the block, $q'(\gamma)=8\gamma/(4\gamma^2+1)^2\gtrsim H^{-3}$ and $q(\gamma)^{n-1}\ge3/4$ for $n\le H^2$. Thus its absolute slope is at least a fixed multiple of $H^{-3}\sum_{n\le H^2}n b_n$. The disjoint-pair inequality forces
$$
\sum_{H=2Lk\ge H_0}\frac{\log H}{H^3}\sum_{n\le H^2}n b_n<\infty.
$$
All summands are nonnegative. Interchanging sums by Tonelli, the contribution of the blocks with $\sqrt n\le H\le2\sqrt n$ for sufficiently large $n$ is at least a fixed multiple of $b_n\log n$. This proves necessity. A finite coefficient prefix is a polynomial in $q$ and has a bounded exact score on a finite predetermined number of $X$ bits, by taking the corresponding linear combination of survival indicators. Subtracting this finite score preserves finite moments and gives the eventually one-sign result.

### Exact criterion for positive power mixtures

For a finite positive measure $\mu$ on $(0,1]$, consider a mean $c+\sigma\int x_o^t\,d\mu(t)$. Its finite-cost, finite-variance criterion is exactly
$$
\int_{(0,1]}\frac{d\mu(t)}t<\infty .
$$
For $0<t\le1$, the binomial coefficients $c_n(t)=(-1)^{n+1}\binom tn$ are nonnegative, sum to one, and $x^t=1-\sum_{n\ge1}c_n(t)(1-x)^n$. At $t<1$ the residual probability after $N$ terms is $\prod_{j=1}^N(1-t/j)\to0$, by the finite binomial identity. The harmonic numbers $H_n=\sum_{j=1}^n1/j$ satisfy $H_n=\int_0^1(1-q^n)/(1-q)\,dq$. Nonnegative Tonelli therefore gives $\sum_n c_n(t)H_n=\int_0^1(1-q)^{t-1}dq=1/t$. Integrating the coefficients against $\mu$ gives a one-sign survival series whose logarithmic criterion is equivalent to the displayed inverse moment. A mass at $t=0$ is a constant contribution.

In particular $f_a(x)=a\int_0^1t^{a-1}x^t dt$ is exactly solvable in this class if and only if $a>1$. Writing $L_x=\log(1/x)$ gives $f_a(x)\sim\Gamma(a+1)L_x^{-a}$ by the change of variables $u=L_xt$. The family has a common tail limit zero and finite total variation for every $a>0$. Its critical mixture $a=1$ is excluded by the divergent inverse moment. For density $t^{a-1}[\log(e/t)]^{-r}$, $a>0$, the exact criterion is $a>1$, or $a=1$ and $r>1$. This follows from the substitution $u=\log(e/t)$ in the inverse-moment integral. The stated scalar preparations count phase copies and use fixed ideal random draws.

## Several Green bandwidths from two fixed occurrence sources {#ou-green-fixed-source-bandwidths}

`MODEL / ARGUED` Let $g_{\beta,h}$, $W_0,K,d$ and $\mathcal H_{\beta,h}$ denote the [exact Green-window quantities](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-exact-stopped-green). In the original occurrence law, the fixed positive bandwidth $\beta$ has ratio
$$
r_\beta(\gamma)=\frac{b^2+\gamma^2}{\beta^2+\gamma^2}
=1+xR_\beta(x),\qquad R_\beta(x)=\frac{4(b^2-\beta^2)}{1+(4\beta^2-1)x},
$$
where $x=(1-\cos\theta)/2$. Its unnormalized trace $\widetilde F_\beta(t)=\mathbb E_p[r_\beta\cos(t\gamma)]$ obeys the explicit formula with width $\beta$ and the original coefficient $A$, since $p_o r_\beta=A/(\beta^2+\gamma_o^2)$. Thus
$$
\mathcal H_{\beta,h}\widetilde F_\beta(s)+A\int K(u)B(s+u)du
=A\sum_m\frac{\Lambda(m)}{\sqrt m}K(\log m-s).
$$
This makes the existing several-width exponential-moment inverse measurable with the same original occurrence law. [Several-width inverse](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)

To construct a bounded coefficient score for $R_\beta$, set $M=\max(1,4\beta^2)$, $m=\min(1,4\beta^2)$, $\eta=1-m/M$. The denominator equals $M(1-\eta v)$ with $v=1-x$ if $\beta\ge1/2$ and $v=x$ otherwise. Draw $N\ge0$ independently with law $(1-\eta)\eta^N$. On $N$ fresh Cayley $X$ bits, let $J$ be the indicator that all outcomes are favorable, where favorable means positive for $v=1-x$ and negative for $v=x$. The empty product is one. The score $Z_\beta=4(b^2-\beta^2)J/m$ is bounded by $4|b^2-\beta^2|/m$, has mean $R_\beta(x)$ by the geometric sum, and costs $M/m-1$ Cayley copies in expectation at every occurrence. Thus the ratio does not require a separately supplied zero law or another normalizer. When $\beta=b$ use the constant coefficient one.

For a general coefficient $a(\gamma)=c+xR$ with $c>0$ known, assume a fresh same-occurrence bounded score $Z_R$ for $R$, with $|Z_R|\le M_R$ and pointwise mean cost at most $L_R$. The preceding construction supplies the resolvent residual; the [finite Li residual](#ou-li-clock-stopped-scalar-optimum) supplies another. First make the Green acceptance test of probability $r=(1-\cos(h\gamma)+d)/(2+d)$, and on rejection return zero. On acceptance measure a fresh Cayley $X$ bit with negative indicator $I$ and probability $x$. Take $Y=c+IZ_R$, generating the residual only if $I=1$. If $Y=0$ return zero. Otherwise prepare the standard $k$th clock harmonic from fresh copies and return $W=-2(2+d)YX_k/W_0$. Its conditional mean is $a g_{\beta,h}$. Since the conditional second coefficient moment is $c^2+x(2cR+\mathbb E_oZ_R^2)$, its second moment is $4(2+d)c^2[D(h)+d]/W_0^2+O(1)$ as $h=s/k\downarrow0$. Here $\mathbb E_p[(1-\cos(h\gamma)+d)x]\le h^2/8+d=O(h^2)$ by the Cayley relation. The clock count is $1+k^2[D(h)+d]/(2+d)+O(1)$, since the positive Cayley outcome always gives $Y=c$. The Cayley count is at most $(D(h)+d)/(2+d)+L_R\mathbb E_p[rx]=O(h\log(1/h))$. Constant residuals and the case $R=0$ allow the corresponding unused requests to be omitted.

For these Li and resolvent coefficients the Green aggregate mean is bounded and the cusp gives the leading variance–mean-copy product $A^2c^2s^2h^{-2}\log^2(1/h)$, at every fixed positive relative price. This leading constant is optimal in the measured-Green-flag composition with an unbiased real coefficient and the standard fresh harmonic producer. Indeed, if $u_o=\Pr(Y\ne0\mid o)$ and $v_o=\mathbb E_oY^2$, then $a(o)^2\le u_ov_o$ and
$$
(C_{\rm clock}-1)\mathbb E W^2\ge
\frac{4(2+d)^2 k^2}{W_0^2}(\mathbb E_p r a)^2.
$$
Here $\mathbb E_p r a=c[D(h)+d]/(2+d)+O(h^2)$ by the bounded residual. The conditional squared mean on high-height sign-separated pairs is bounded below by a multiple of $h^{-2}$ on total mass of order $h\log(1/h)$, so subtracting the bounded squared aggregate mean has asymptotically negligible relative effect. This gives the matching restricted constant. For unrestricted two-source scalar procedures at fixed positive relative prices the earlier centered-pair argument gives the same normalized lower constant $4/\pi^2$, since $a=c+O(h^2)$ and $a'=O(h^3)$ on fixed rescaled shells and the Green derivative has the same leading term.

### The smooth residue can be read at bounded cost

For the weighted Li trace $L_n=c_nF_b+G_n$, exact Green correction requires subtracting $\mathcal H_{b,h}G_n(s)$ in addition to adding the known archimedean integral scaled by $c_n$. The residue equals $\mathbb E_p[xR_n g_{b,h}]$, where $R_n$ is the finite Li residual, and also equals $\int K(u)(G_n''-b^2G_n)(s+u)du$. It is $O(h)$ for fixed $n,b,s$ by the $C^2$ bound. To measure it directly, first use the Green acceptance flag, then the negative Cayley flag. Return zero unless both occur; on their joint occurrence generate $Z_R$, and if it is nonzero use the $k$th harmonic and return $-2(2+d)Z_RX_k/W_0$. Its exact mean is the residue, its squared score moment is at most $4(2+d)^2 M_R^2\mathbb E_p(rx)/W_0^2=O(1)$ and its clock cost at most $1+k^2\mathbb E_p(rx)=O(1)$. The Cayley count has the preceding same bound. This isolates the full Li correction without changing the original law. The final atom functional is
$$
\mathcal H_{b,h}L_n(s)-\mathcal H_{b,h}G_n(s)+Ac_n\int K(u)B(s+u)du
=\frac{n^2}{2}\sum_m\frac{\Lambda(m)}{\sqrt m}K(\log m-s).
$$
If only the corrected atom functional is required, scaling the clock-only Green score by $c_n$ supplies it directly.

## Positive scalar costs at a limiting quantum support {#ou-positive-score-support-leakage}

`MODEL / ARGUED` Let a finite-dimensional source supply independent copies of $\rho_o$ at each retained occurrence. Suppose a sequence of actual inputs satisfies $\rho_{o_j}\to\rho_*$ in trace norm. Write $S$ for the orthogonal projector onto the support of $\rho_*$ and $\varepsilon_o=\operatorname{Tr}[(I-S)\rho_o]$. A parameter-independent adaptive procedure returns a nonnegative score $Y$ with exact conditional mean $f_o$ and stops almost surely at each actual input. If $f_{o_j}\to0$, then
$$
\Pr_o(Y>0)\le \varepsilon_o\mathbb E_oT,\qquad
C\mathbb E_pY^2\ge\left(\sum_{o:\varepsilon_o>0} p_o\frac{f_o}{\sqrt{\varepsilon_o}}\right)^2 ,
$$
where $C=\mathbb E_pT$, and terms with zero leakage have $f_o=0$. In the zero-leakage case the probability of a positive score vanishes even if the expected count is infinite. For a deterministic cap $N$ the sharp probability bound is $1-(1-\varepsilon_o)^N$.

To prove this, the finite event $T\le N,Y\ge1/m$ corresponds to a positive effect on $N$ input units with padding of unused copies. Its probability on the converging actual sequence is at most $mf_{o_j}$, hence zero in the limit. Positivity implies the effect annihilates $S^{\otimes N}$, so it has zero probability for any reference source supported in $S$. The cap bound follows because the union over $m$ also annihilates this support. For positive leakage below one, purify the actual state as $|a\rangle$ and take as reference the purification $|b\rangle=(S\otimes I)|a\rangle/\sqrt{1-\varepsilon_o}$. Its marginal is supported in $S$ and its squared overlap with $a$ is $1-\varepsilon_o$. This reference is an analysis choice for each actual occurrence.

Purify the fixed initial memory and keep discarded environments for analysis. At a classical history with actual and reference subnormalized vectors $s_h,r_h$, use potential $v_h=|\langle r_h,s_h\rangle|^2/\|r_h\|^2$, or zero when the reference mass vanishes. It lies between zero and the actual mass. Under a common instrument, the sum of child inner products equals the parent inner product by an isometric dilation, and their reference masses sum to the parent reference mass. Cauchy–Schwarz proves that the sum of child potentials is at least the parent potential. For continuous classical outcomes use densities relative to a common dominating measure and the integral Cauchy–Schwarz inequality. Common channels retain a purification in the analysis and have the same observed outcomes. At a continuing history a fresh input reduces the potential by the factor $1-\varepsilon_o$, with loss at most $\varepsilon_o$ times its actual mass.

Starting at potential one and retaining the stopped histories, the total potential at horizon $N$ is at least $1-\varepsilon_o\mathbb E_o\min(T,N)$. It is at most $1-\Pr_o(T\le N,Y\ge1/m)$ because the latter histories have zero reference mass. Taking the two monotone limits proves the first inequality. If $\varepsilon_o=0$, the event effect already gives zero probability. For $\varepsilon_o=1$, a positive outcome requires at least one query since its zero-query probability is state-independent and vanishes. Cauchy–Schwarz on the positive-output event gives $f_o^2\le\varepsilon_o\mathbb E_oT\mathbb E_oY^2$, and applying it again to the sum over the original law gives the product bound. Measurement of $\{S,I-S\}$ on each input and returning one at the first leakage attains the probability bound at any fixed cap. No termination at the reference input is assumed.

### Exact inverse-square moment for nonnegative power-mixture scores

For the original signed zero law, the rare-event probability $x_o=1/(4\gamma_o^2+1)$ is the leakage of the pure Cayley carrier from its limiting pure ray. It is also the leakage of the decoded $Z$-erased input from its limiting coordinate ray. For a finite positive measure $\mu$ on $(0,1]$ and zero-baseline target
$$
f_\mu(x)=\int_{(0,1]} x^t d\mu(t),
$$
a nonnegative exact numerical score with finite original-law mean input count and second moment exists from either source, allowing arbitrary adaptive quantum processing, exactly when $\int t^{-2}d\mu(t)<\infty$.

For necessity the preceding bound requires $\mathbb E_p[f_\mu(x)/\sqrt x]<\infty$. Uniformly for $0<t\le1$, $\mathbb E_p x^{t-1/2}\asymp t^{-2}$. Indeed the count on dyadic bands $H\le|\gamma|<2H$ is of order $H\log H$, the original weights are of order $H^{-2}$, and $x$ is of order $H^{-2}$. For $H=2^k$ at sufficiently large $k$, summing the band contributions is comparable uniformly to $\sum_k k2^{-2kt}\asymp t^{-2}$. Finite initial terms are bounded uniformly. Tonelli yields the inverse-square condition.

For sufficiency measure the leakage bit, of probability $x$ per copy. Put $M=\mu((0,1])$ and $b_k=\int(1-t)_k/k!\,d\mu(t)$, where $(v)_k$ is the rising factorial. If $M=0$ return zero. Otherwise choose an independent integer cap $N$ with tail $s_k=\Pr(N>k)=b_k/(M\sqrt{k+1})$, $k\ge0$. These are nonincreasing, start at one and tend to zero. Test until first leakage or cap. At leakage on trial $k+1$ return $M\sqrt{k+1}$, otherwise zero. Binomial expansion gives $x\sum_{k\ge0}(1-t)_k(1-x)^k/k!=x^t$, and Tonelli proves the exact conditional mean. For each fixed $k$, $U_k=\mathbb E_p(1-x)^k=O(\log(k+2)/\sqrt{k+1})$, and $D_k=\mathbb E_p[x(1-x)^k]=O(\log(k+2)/(k+1)^{3/2})$ by the tail estimate for the [survival lottery](#ou-cayley-scalar-logarithmic-threshold) and $x e^{-kx}\le O((k+1)^{-1}e^{-kx/2})$. Hence $C=\sum_k s_kU_k$ and $\mathbb E_pY^2=\sum_k b_k^2D_k/s_k$ (omitting zero-tail terms) are bounded by constant multiples of $\sum_k b_k\log(k+2)/(k+1)$. For $0<t\le1/2$, the product $\prod_{j=1}^k(1-t/j)$ is comparable uniformly to $(k+1)^{-t}$ by the logarithmic bounds $-y-y^2\le\log(1-y)\le-y$ on $0\le y\le1/2$. Therefore the weighted sum for this product is of order $t^{-2}$ by integration of $\log x/x^{1+t}$. For $1/2\le t\le1$ it is uniformly finite by monotonicity. Tonelli proves convergence under the inverse-square condition. The cap is finite almost surely and the full original occurrence law is retained. The logarithmic family $a\int_0^1 t^{a-1}x^t dt$ has threshold $a>2$ for these nonnegative scores. With signed scores the established threshold is $a>1$.

## Nonnegative scalar information in common-record native pairs {#ou-native-common-erasure-positive}

`MODEL / ARGUED` Use a fixed known good $X$-type address of the [ordered native instrument](appendix-g-native-relative-rotation.md#ou-native-erased-scalar-trichotomy). Let $P_\gamma=|v_\gamma\rangle\langle v_\gamma|$. Suppose the producer supplies independent pairs, with two original pure inputs at the same occurrence sharing one fair hidden first-history bit. After the known decoder and erasure the pair state is
$$
\Omega_\gamma=\tfrac12(P_\gamma\otimes P_\gamma+XP_\gamma X\otimes XP_\gamma X).
$$
Each pair is one counted source unit. In the normalized Bell basis $\Phi_\pm=(|00\rangle\pm|11\rangle)/\sqrt2$, $\Psi_\pm=(|01\rangle\pm|10\rangle)/\sqrt2$, it equals
$$
\Omega_\gamma=\tfrac12(|\Phi_+\rangle+u|\Psi_+\rangle)(\langle\Phi_+|+u\langle\Psi_+|)+\tfrac12(1-u^2)|\Phi_-\rangle\langle\Phi_-|.
$$
Thus the limiting support is the same-coordinate subspace $\operatorname{span}\{|00\rangle,|11\rangle\}$, with leakage $r=u^2/2=2x(1-x)$, exactly the mismatch probability on measuring both coordinate bits. The [support-leakage theorem](appendix-g-conditional-li-history.md#ou-positive-score-support-leakage) gives $\Pr(Y>0)\le r\mathbb E T$ even for arbitrary adaptive quantum use of independent pairs.

Consequently any nonnegative exact mean $f_\mu(x)=\int_{(0,1]}x^t d\mu(t)$ obeys $C\mathbb E_pY^2\ge(\mathbb E_p[f_\mu(x)/\sqrt r])^2$. Because $r\asymp x$ on the actual support, the same inverse-square moment condition $\int t^{-2}d\mu(t)<\infty$ is necessary. It is also sufficient, with the original target $x^t$, as follows.

Draw $t$ with law $\mu/M$ for $M=\mu((0,1])>0$. The stopped rare-bit procedure for $r^t$ from the preceding support theorem uses the cap tail $(1-t)_k/[k!\sqrt{k+1}]$ and returns a nonnegative score $Z_t$ of mean $r^t$. The original-law count and second moment are both $O(t^{-2})$, uniformly for $0<t\le1$ by the same dyadic count estimates with $r\asymp x$. For the multiplicative correction, the theta integral bound in the native scalar proof also excludes $|\gamma|\le2$: on that rectangle $|z(z-1)|\le5$, so $|\xi(z)-1/2|<5/45$. Hence $|u|<8/17$ and $r<32/289$. Let $C_0(z)=2/(1+\sqrt{1-4z})$, the generating function of the Catalan numbers. Then $x=(r/2)C_0(r/2)$. For $C_0(z)^t=\sum_{n\ge0}d_n(t)z^n$, the identity $z(\log C_0)'=((1-4z)^{-1/2}-1)/2$ shows that $\log C_0$ has nonnegative coefficients and zero constant term. Exponentiation gives $0\le d_n(t)\le d_n(1)\le4^n$. This holds uniformly for $0<t\le1$.

Independently choose $L=n\ge0$ with probability $2^{-n-1}$, and use fresh mismatch bits until the first failure or $n$ successes. Let $J_n$ indicate all successes, including the empty product. The score $D_t=2^{1-t}d_L(t)J_L$ is nonnegative, has mean $2^{-t}C_0(r/2)^t$, mean extra pair count at most one, and second moment at most $2/(1-8\cdot32/289)=578/33$ by geometric summation. Using independent streams conditional on $t,o$, the product $MZ_tD_t$ has the desired exact conditional mean and finite original-law moments whenever the inverse-square moment is finite. The zero measure needs no input.

With signed outputs the common pair has the exact inverse-first-moment criterion. For fixed $t$, apply the signed survival lottery to the mismatch bit, with positive weights $c_n(t)=(-1)^{n+1}\binom tn$ summing to one. At selection $n$ activate with probability $1/\sqrt n$ and return $W_t=1-\sqrt n I_n$ on activation, with $I_n$ the indicator of $n$ consecutive nonmismatches (stop at the first mismatch). Otherwise return one. Then $\mathbb E_o W_t=r^t$. Write $U_n^{(r)}=\mathbb E_p(1-r)^n$ and $K_n^{(r)}=\sum_{j<n}U_j^{(r)}$. The same survival bound from $r\asymp x$ gives $\sqrt n U_n^{(r)},K_n^{(r)}/\sqrt n=O(\log(n+2))$. Thus both the original-law pair count $\sum_n c_n(t) K_n^{(r)}/\sqrt n$ and the second moment (at most $2+2\sum_n c_n(t)\sqrt n U_n^{(r)}$) are $O(1/t)$ uniformly, using $\sum_n c_n(t)H_n=1/t$. The independent product $MW_tD_t$ has mean $f_\mu(x)$ after drawing $t$ from $\mu/M$, with finite count and second moment under $\int t^{-1}d\mu(t)<\infty$ by the uniform bound on $D_t^2$ conditional on $o,t$. Necessity follows from the pure Cayley inverse-first-moment criterion, since each independent common pair is simulated from two pure inputs by one common fair flip.

The actual native instrument produces the shared source when the producer can temporarily access both first-outcome records. Run two ordered instruments and accept the pair precisely when their first outcomes agree, erase their common value and retain the known final-plane decoders. Each first bit is fair independently of the occurrence, so acceptance is $1/2$, costing four original pure inputs and eight projection slots per accepted pair when every attempt charges both slots. This equality test and transient record access are part of the supplied producer.

Perfect sharing is essential for this nonnegative zero-limit score construction. In the interpolation $\Omega_{\kappa,\gamma}=\kappa\Omega_\gamma+(1-\kappa)\mathcal D_X(P_\gamma)^{\otimes2}$, $0\le\kappa<1$, the limiting state is positive definite. Its zero leakage excludes every nonnegative positive-somewhere target with zero tail limit. At $\kappa=1$ the exact positive-mixture threshold is the inverse-square condition above. Pure recovery is still impossible for the perfectly shared source. For any fixed finite number of pairs, the collinearity conditions of a pure success map with $v_\gamma$ are rational-polynomial identities in $\gamma$, using each retained branch's pure-product amplitudes. Multiplying denominators and using infinitely many actual distinct heights makes them identities for all real $\gamma$. But the pair states agree at $\gamma$ and $1/(4\gamma)$, because $Xv_\gamma$ has the latter ray. Their desired pure outputs differ for generic $\gamma$, so the success output must vanish there and hence identically. Padding each finite stop and taking the countable union proves the stated obstruction at the actual occurrences.

### Exclusive classical tags control the positive-output boundary

At a good native $X$ address let the first fair history bit $B$ be hidden by a classical finite tag $t$ with $k_{tb}=\Pr(t\mid B=b)$ independent of the occurrence. Put $m_t=(k_{t0}+k_{t1})/2$ and $\lambda_t=(k_{t0}-k_{t1})/(k_{t0}+k_{t1})$ when $m_t>0$. The tagged decoded state is the direct sum of these weighted two-history mixtures. Its limiting support is the full qubit on each ambiguous tag ($|\lambda_t|<1$), and a pure coordinate ray on each exclusive tag ($|\lambda_t|=1$). Thus its leakage is $h x$, where $h=\sum_{|\lambda_t|=1}m_t$. The support theorem gives $\Pr(Y>0)\le h x\mathbb E T$. If $h=0$ all nonnegative zero-limit scores vanish. If $h>0$, wait for an exclusive tag, undo its known flip and measure the rare-event bit $x$, with expected raw count $1/h$ per useful bit. The inverse-square criterion is therefore exact for positive mixtures, with lower bound $C\mathbb E_pY^2\ge h^{-1}(\mathbb E_p[f_\mu(x)/\sqrt x])^2$. At a native $Z$ address both hidden histories approach the same reference ray, so leakage is $x$ for every tag channel and the coordinate bit supplies the positive mixture construction directly.

## Tagged Bloch information and exact resource prices {#ou-tagged-bloch-resource-gram}

`MODEL / ARGUED` A source use $i$ with classical tag $t$ supplies the qubit with Bloch vector $A_{it}r$, where $r\in\mathbb R^3$, $\|r\|\le1$, and the known tag masses $m_{it}>0$ sum to one independently of $r$. The matrices are known unital qubit maps. Different uses are independent conditional on the shared input $r$. Require an exact signed scalar mean $a_0+a^{\mathsf T}r$ on the entire ball. Define
$$
G_i=\sum_t m_{it}A_{it}^{\mathsf T}A_{it},\qquad H=\sum_iG_i,\qquad
\Phi_a(H)=\begin{cases}a^{\mathsf T}H^+a,&a\in\operatorname{ran}H,\\+\infty,&\text{otherwise}.\end{cases}
$$
For any fixed finite list of uses, the minimum worst-input variance, allowing collective measurements and arbitrary independent initial ancillas, is exactly $\Phi_a(H)$. The attaining score uses individual calibrated spectral measurements. The zero target coefficient needs only the constant $a_0$. A direction in $\ker H$ vanishes under every positive-mass conditional map, so opposite sufficiently small displacements in that direction prove the range condition.

At the maximally mixed input the joint classical-quantum density $\tau_0$ is faithful on its declared tag support. Its derivative along $v$ is $(\tau_0L_v+L_v\tau_0)/2$, where $L_v=\sum_i(A_{i,t_i}v)\cdot\sigma_i$ on a tag string. Independence and the Pauli square identity give $\operatorname{Tr}(\tau_0 L_v^2)=v^{\mathsf T}Hv$. For the centered numerical score $Y-a_0$, its POVM first and second moment operators $B,D$ satisfy $D\ge B^2$ by the operator Schwarz inequality (or by dilation to a projective measurement). Differentiating the exact mean gives $a^{\mathsf T}v=\operatorname{Re}\operatorname{Tr}(\tau_0 B L_v)$. Thus
$$
(a^{\mathsf T}v)^2\le\operatorname{Var}_0(Y)\,v^{\mathsf T}Hv .
$$
Finite variance at zero and its faithful finite-dimensional density justify these moment operations. Take $v=H^+a$ when feasible. At each use measure $(A_{it}v)\cdot\sigma$ and sum the outcomes, adding $a_0$ once. The mean is exactly the target and the variance is
$$
a^{\mathsf T}H^+a-\sum_i(r^{\mathsf T}G_iv)^2 .
$$
Equality at the mixed input completes the minimax proof, including singular Grams.

### Price allocation with addressed source choices

Let finitely many types $j$ have Grams $G_j$ and positive known per-use prices $d_j$. For a fixed deterministic schedule at budget $B$, the exact risk is the minimum of $\Phi_a(\sum_j n_jG_j)$ over nonnegative integer counts with $\sum_jd_jn_j\le B$. For the continuous price allocation put $F_j=G_j/d_j$ and
$$
\Gamma_a=\min_{w_j\ge0,\ \sum_jw_j=1}\Phi_a\left(\sum_jw_jF_j\right)
=\sup_v\left(2a^{\mathsf T}v-\max_jv^{\mathsf T}F_jv\right).
$$
For nonzero $a$ in the span of the ranges of the $F_j$, the function $2a^{\mathsf T}v-\max_jv^{\mathsf T}F_jv$ has a maximizer on that span by coercivity. Its subgradient condition yields $a=\sum_jw_jF_jv$ with $w$ supported on the maximizing types. Writing $M=\sum_jw_jF_j$, this gives $Mv=a$ and $\Phi_a(M)=a^{\mathsf T}v=\max_jv^{\mathsf T}F_jv$. The variational identity $\Phi_a(M')=\sup_v(2a^{\mathsf T}v-v^{\mathsf T}M'v)$ for positive semidefinite $M'$ proves the matching lower bound for every allocation. For nonzero feasible $a$, optimizing the scale of $v$ gives the ratio form $\Gamma_a=\sup_{v:\max_jv^{\mathsf T}F_jv>0}(a^{\mathsf T}v)^2/\max_jv^{\mathsf T}F_jv$. For $a=0$ the primal and the displayed variational dual both equal zero. For $a$ outside the span, the primal is infinite, and scaling a direction in the common kernel with nonzero inner product with $a$ makes the variational dual infinite. In particular these values include the all-zero-Gram design.

With a uniform expected-price bound $\sup_r\mathbb E_r C\le B$ for $B>0$, the optimal minimax variance is exactly $\Gamma_a/B$, including finite-horizon protocols that choose the next address from their classical observations, retain finite-dimensional quantum memory, and perform joint measurements. To prove the adaptive lower bound consider directional information
$$
\mathcal I_v(\tau)=\sup_{L=L^\dagger}\{2\operatorname{Tr}(\partial_v\tau\,L)-\operatorname{Tr}(\tau L^2)\}
$$
at zero. A common parameter-independent channel contracts this information by the operator Schwarz inequality for its unital adjoint. At a classical history with subnormalized memory $\tau_h$, appending the independently prepared source of type $j$ adds $\operatorname{Tr}(\tau_h)v^{\mathsf T}G_jv$ to the information. Indeed its zero-mean directional logarithmic derivative adds to the memory derivative, with vanishing cross term. The formula holds blockwise for classical histories, with integration for continuous outcomes. Padding stopped histories with null uses and applying contraction at each step gives final information at most $\mathbb E_0 \sum_k v^{\mathsf T}G_{J_k}v$. In a finite horizon the source factors are locally bounded above and below by $(1\pm\|r\|)$ times their densities at zero, so finite-variance score differentiation follows by domination, preserved by the common instruments. Cauchy–Schwarz for the classical output hence gives
$$
(a^{\mathsf T}v)^2\le \operatorname{Var}_0(Y)\,\mathbb E_0 C\,\max_j v^{\mathsf T}F_jv .
$$
Taking the directional supremum proves the bound.

For attainment use an optimal allocation $w$, put $S=\sum_jw_j/d_j$, $p_j=w_j/(d_j S)$ and $\bar d=1/S$. Take $N=\lceil B/\bar d\rceil$ independent potential slots, each active with probability $q=B/(N\bar d)$. An active slot chooses $j$ with probability $p_j$ and records the address and its tag. An inactive slot can be represented by a fixed independent dummy qubit and an output of zero increment with no source use. Its enlarged-label information is $q\sum_jp_jG_j$. The fixed-list theorem applied to all $N$ slots attains risk $\Gamma_a/B$ with expected price $B$ at every input. The prices here count the declared source units and projections. The score measurements and independent ideal random draws are supplied operations. With a fixed equal price $d$ and $N$ allowed uses, independent randomized addresses attain the same continuous optimum $\Gamma_a/(Nd)$ with a hard count cap, since one can take $q=1$. For unequal prices the realized cost of the expected-price construction can exceed the budget. A hard-budget gap occurs for the tagless $X$ and $Z$ dephasing channels, with prices one and two and target $r_x+r_z$ at budget two. Every hard-budget protocol can be padded to two $X$ signs with probability $p$ or one $Z$ sign with probability $1-p$, the initial address chosen independently of the input. The states within each branch commute, so conditioning on the full signs and averaging over the two $X$ indices cannot increase the loss. Unbiasedness over the ball forces the branch means to be $c_X+r_x/p$ and $c_Z+r_z/(1-p)$, with $pc_X+(1-p)c_Z=0$. The three binomial probabilities for the two $X$ signs form a basis of degree-at-most-two polynomials, so the symmetric score is uniquely $c_X+(X_1+X_2)/(2p)$, and the $Z$ score is $c_Z+Z/(1-p)$. Averaging under sign reversal of input and output removes the constants without increasing worst variance. The resulting variance is
$$
\frac1{2p}+\frac1{1-p}+\frac{r_x^2}{2p}-(r_x+r_z)^2 .
$$
Writing $b=1/(2p)$, the maximum of the final quadratic on the unit disk equals its positive largest eigenvalue $(b-2+\sqrt{b^2+4})/2\ge(\sqrt{17}-3)/4$. Since the minimum of the first two terms is $3/2+\sqrt2=\Gamma_a/2$, the exact hard-budget optimum is strictly above the expected-price optimum. Every deterministic allocation at this budget is unidentifiable.

### Exclusive records and calibrated actual-law variance

For an independently hidden fair Pauli flip $W\in\{X,Z\}$ with a classical tag, write $m_t$ and $\lambda_t$ for its masses and posterior differences as in the preceding construction. The Gram has eigenvalue one along $W$ and transverse eigenvalues $M_2=\sum_t m_t\lambda_t^2$. The exclusive mass $h=\sum_{|\lambda_t|=1}m_t$ gives optimal exact pure-ray recovery probability $1-(1-h)^N$ from at most $N$ fresh calls, and least mean count $1/h$ for almost-sure recovery when $h>0$. At each actual Cayley occurrence the two hidden output rays are distinct. Given any tag string with no exclusive tag, the product state is positive definite. The support of any success CP map on these inputs equals the span of its Kraus ranges independently of the occurrence. Requiring distinct pure target rays therefore forces this map to vanish. On the first exclusive tag the known flip can be undone. Padding finite stops proves the cap bound, and summing its failure probabilities proves the mean-count converse, including the impossibility when $h=0$. In the native two-slot instrument, a fair binary noisy tag with visibilities $\pm\sqrt{M_2}$ and a tag revealing the bit with probability $M_2$ have the same Gram for $0<M_2<1$. Their exclusive masses are respectively zero and $M_2$.

The original signed-zero law gives a second exact optimization on one raw copy. In its real Cayley frame write $r_o=(u_o,0,z_o)$, $z_o=2x_o-1$. Sign pairing gives $\bar r=(0,0,\zeta)$, $\zeta=\mathbb E_p z_o\in(-1,0)$ since the certified bound $|\gamma_o|>1$ gives $x_o<1/5$. The exact scalar $\zeta$ is a calibration datum: certified finite-prefix masses compute a name, since the omitted contribution to $\mathbb E_p x_o$ is bounded by omitted probability. Suppose the supplied maps on the real plane have factors $(u,z)\mapsto(\alpha_t u,\beta_t z)$ and known tag masses $m_t$. Under the exact occurrencewise mean $a_0+a_xu_o+a_zz_o$, the least literal variance under the original law is
$$
V_*=\frac{a_x^2}{J_x}+\frac{a_z^2}{J_z},\qquad
J_x=\sum_t m_t\alpha_t^2,\qquad J_z=\sum_t\frac{m_t\beta_t^2}{1-\zeta^2\beta_t^2}.
$$
A vanishing denominator permits only the corresponding zero coefficient, whose term is omitted. To prove this, subtract the global mean $a_0+\zeta a_z$. The centered first moment operator at tag $t$ is $B_t=c_t I+b_{tx}X+b_{ty}Y+b_{tz}Z$. Both signs of $u_o$ and infinitely many distinct $z_o$ make the affine coefficient constraints exact:
$$
\sum_t m_tc_t=-\zeta a_z,\qquad
\sum_t m_t\alpha_t b_{tx}=a_x,\qquad
\sum_t m_t\beta_t b_{tz}=a_z.
$$
With $k_t=c_t+\zeta\beta_t b_{tz}$ and $\rho_{\mathrm{avg},t}$ the average output state at tag $t$, the moment lower bound $\sum_t m_t\operatorname{Tr}(\rho_{\mathrm{avg},t} B_t^2)$ becomes the sum of $m_t[k_t^2+b_{tx}^2+b_{ty}^2+(1-\zeta^2\beta_t^2)b_{tz}^2]$. The constraint on $k$ is zero average. Choose $k=b_y=0$ and minimize the two remaining squares by weighted Cauchy–Schwarz. The minimizing coefficients are $b_{tx}=a_x\alpha_t/J_x$ and $b_{tz}=a_z\beta_t/[(1-\zeta^2\beta_t^2)J_z]$ on active components. Measuring $B_t$ itself and adding back the global mean attains the literal variance. The variance includes variation of the target over the original occurrences.

For native $X$ one has $(\alpha_t,\beta_t)=(1,\lambda_t)$ and for $Z$ one has $(\lambda_t,1)$. On target $z_o$, the two equal-Gram $X$ tag channels just described have literal variances $1/M_2-\zeta^2$ and $(1-\zeta^2)/M_2$ respectively. They differ strictly by $\zeta^2(1/M_2-1)>0$. These same channels have different exclusive masses and hence different [nonnegative-score thresholds](#ou-native-common-erasure-positive). Independent repeated batches with fresh occurrences reduce variance by their count. Repeated copies of a single occurrence retain the between-occurrence variance.

For two pure Cayley copies at one occurrence, write $\eta=\mathbb E_p z_o^2$. The exact two-copy minimum is
$$
V_2=a_x^2(1-\eta/2)+a_z^2((1+\eta)/2-\zeta^2)
=\tfrac12(V_1+\operatorname{Var}_p(a_xu_o+a_zz_o)),
$$
where $V_1=a_x^2+(1-\zeta^2)a_z^2$. To verify the converse, compress the centered-by-$a_0$ first moment operator to the real symmetric subspace in Bell coordinates $(\Phi_+,\Phi_-,\Psi_+)$. The input vector there is $(1,z_o,u_o)/\sqrt2$. Complex conjugation averaging preserves the first moments and cannot increase the second-moment quadratic form. The affine mean at both signs and infinitely many distinct $z_o$, using $u_o^2+z_o^2=1$, forces the real symmetric matrix to have diagonal $(-k,k,k)$ and off-diagonal entries $B_{01}=a_z$, $B_{02}=a_x$, $B_{12}=0$. Squaring it and averaging gives the second moment $k^2+a_x^2(1-\eta/2)+a_z^2(1+\eta)/2$. Subtract the squared mean $\zeta^2a_z^2$ and minimize at $k=0$. This is attained by averaging two individual measurements of $a_xX+a_zZ$.

For native applications each independently addressed complete or partially retained two-projection call has the declared raw-copy plus two-slot price. The uniform finite-schedule and expected-price theorems require an addressed source selector. The fixed integer-word compiler in the arc-body transport appendix implements a distinct finite scheduling contract with its guard-prime resources. The immutable first-enabled list has the stated period obstruction. [Native projection prices](appendix-g-native-relative-rotation.md#ou-native-projection-price) · [Ordered integer execution](appendix-a-arc-body-transport.md)
