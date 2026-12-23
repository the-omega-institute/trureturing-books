# TFT Prime-Phase Budgets and Sharp Adaptive Risk {#ou-tft-phase-information-cost}

`MODEL / ARGUED` The [growing-prime parity calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) increases the signal of a complete TFT call by evaluating more prime phases. What error can a fixed total budget achieve if each declared prime coordinate costs one unit? A fixed finite prime set determines the optimal efficiency, and classical adaptation and early stopping cannot improve its asymptotic constant. We give the complete written argument below. A second experiment uses shifted phase cuts to recover integer frequency relations and establishes the number of complete calls required for each frequency range. Both experiments are model-internal written deductions.

## Preparation Interface and Pathwise Budget {#ou-tft-phase-budget-model}

Use the [complete three-slot product and its exact sign simulator](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity), with the frozen classical RH input [@thm-ou-ch03-imported-rh] cited there. All logarithms are natural. For sufficiently large $T$, put

$$
L=\log T,\qquad H=\lfloor\log\log T\rfloor,\qquad
Y=\left\lfloor\frac{L}{20H}\right\rfloor,\qquad
\mathcal P_Y=\{p\le Y:p\text{ is prime}\}.
$$

Before each call declare a nonempty $P\subseteq\mathcal P_Y$ and choose an actual pointwise real trigonometric polynomial $f\in\mathcal C_T(P)$, where

$$
|f(\theta)|\le1,\qquad \int f\,d\theta=0,\qquad
\widehat f(m)=0\ \text{if any }|m_p|\ge H.
$$

The integral uses normalized angular Haar measure on the $P$-torus. The choice may depend on the entire past transcript and private randomness independent of $h$, but must precede the new hidden ordinate. Then independently redraw $0<\gamma\le T$ uniformly from zero ordinates counted with analytic multiplicity. For the fixed hypothesis $h\in\{\pm1\}$, prepare a parity sign with

$$
\mathbb E[\tau\mid\gamma,h,P,f]=h f((\gamma\log p)_{p\in P}),\qquad
\mu_T(f)=\frac1{N(T)}\sum_{0<\gamma\le T}f((\gamma\log p)_{p\in P}).
$$

Two fresh independent fair masks generate the three slot signs, and the prescribed $XY^{-1}Z$ is executed. A call supplies only the ordinary action of a fresh complete rotor, hiding the ordinate, offsets, masks, and control record. There is no access between slots or coherent access to a superposition of settings. Conditional on the past and chosen setting, the sign mean is exactly $h\mu_T(f)$, and all two-slot marginals remain uniform. The earlier simulator reconstructs a complete call from that sign and fair masks; the directed $j$ probe extracts the sign in the reverse direction. Thus arbitrary ancillary systems, known interposed operations, and their feedback are $h$-independent processing of the corresponding adaptive sign experiment. Direct sign extraction is also available.

Declaring $P_i$ on call $i$ costs $|P_i|$, including coordinates ignored by $f_i$. Stopping is allowed, subject under both hypotheses to the almost-sure bound

$$
\sum_{i\le\nu}|P_i|\le B_T.
$$

This is a pathwise bound, so there are at most $\lfloor B_T\rfloor$ calls. The stopping rule does not depend on the unknown $h$; the distribution of its stopping time may depend on $h$ through observations. Let $R_T(B_T)$ be the infimum equal-prior error over all such strategies and decisions.

## Sharp Budget Theorem {#ou-tft-phase-budget-theorem}

For any fixed nonempty finite prime set $P$, define on independent uniform angles

$$
G_P(\theta)=2\sum_{p\in P}\log p\sum_{k\ge1}p^{-k/2}\cos(k\theta_p),\qquad
b(P)=\min_{m\in\mathbb R}\mathbb E_{\rm Haar}|G_P-m|.
$$

There is a fixed nonempty finite set $P_*$ such that

$$
0<e_*:=\max_{\substack{P\text{ a nonempty}\\\text{finite prime set}}}
\frac{b(P)^2}{|P|}
=\frac{b(P_*)^2}{|P_*|}<\infty.
$$

If $B_T/L^2\to\beta\in[0,\infty)$, then in the complete-call model with the pathwise budget above,

$$
\boxed{\displaystyle R_T(B_T)\longrightarrow\Phi(-\sqrt{\beta e_*})}.
$$

Here $\Phi$ is the standard normal distribution function. In particular, for fixed $0<\delta<1/2$, put $z_\delta=\Phi^{-1}(1-\delta)$. The minimum integer phase budget achieving error at most $\delta$ satisfies

$$
B_\delta(T)\sim\frac{z_\delta^2}{e_*}(\log T)^2.
$$

Repeating a Fejér-smoothed balanced median threshold on $P_*$ attains this constant. The result establishes attainment by a finite set without identifying that set. We prove median duality, finite-set attainment, uniform arithmetic calibration, the adaptive converse, and achievability in that order.

## Median Duality and a Finite Optimal Prime Set {#ou-tft-phase-median-efficiency}

For every measurable $|f|\le1$ with $\mathbb Ef=0$ and every real $m$,

$$
\mathbb E(fG_P)=\mathbb E[f(G_P-m)]\le\mathbb E|G_P-m|.
$$

Negating $f$ is also allowed, giving the absolute-value bound. Each single-coordinate series converges absolutely and uniformly. With $r=p^{-1/2}$, its sum is

$$
g_p(\theta)=2\log p\,\frac{r\cos\theta-r^2}{1-2r\cos\theta+r^2}.
$$

The derivative of the fraction with respect to $x=\cos\theta$ is $r(1-r^2)/(1-2rx+r^2)^2>0$. The cosine of a uniform angle is atomless, so $g_p$ is atomless. Conditioning on all other coordinates shows that $G_P$ is atomless as well. The continuous coercive function $m\mapsto\mathbb E|G_P-m|$ has precisely the medians as minimizers. Choose one, $m_P$. Atomlessness gives

$$
\Pr(G_P>m_P)=\Pr(G_P<m_P)=\tfrac12.
$$

Consequently $s_P=\operatorname{sgn}(G_P-m_P)$ is balanced and

$$
\mathbb E(s_PG_P)=\mathbb E|G_P-m_P|=b(P).
$$

Thus $b(P)$ is exactly the largest absolute pairing over all measurable balanced bounded functions. This enlarged class serves Haar duality and the smoothing argument below; actual preparations retain the Fourier restriction.

Orthogonality of coordinates and harmonics gives

$$
\mathbb EG_P=0,\qquad
\mathbb EG_P^2=\sum_{p\in P}v_p,\qquad
v_p=\frac{2(\log p)^2}{p-1}\longrightarrow0.
$$

Taking $m=0$ and applying Cauchy–Schwarz yields $b(P)^2\le\sum_{p\in P}v_p$. Given $\varepsilon>0$, choose a finite head $F$ such that $v_p\le\varepsilon$ outside $F$. Then

$$
\frac{b(P)^2}{|P|}\le\frac{\sum_{p\in F}v_p}{|P|}+\varepsilon.
$$

The efficiency therefore tends to zero uniformly over sets whose cardinality tends to infinity. It is also bounded by the finite quantity $\sup_p v_p$. The explicit single-prime calculation below supplies a positive value, so its supremum is strictly positive.

Take a sequence of prime sets approaching that supremum. Its cardinalities are bounded; pass to a subsequence of constant cardinality $n$. Order the primes increasingly and successively pass to subsequences so that each coordinate is constant or escapes to infinity. Let $Q$ be the set of constant coordinates. Couple these coordinates using the same independent angles. The escaping terms have total variance tending to zero, so $G_P\to G_Q$ in $L^2$, with $G_\varnothing=0$. For any integrable coupled $X,Y$, the triangle inequality gives

$$
\left|\inf_m\mathbb E|X-m|-\inf_m\mathbb E|Y-m|\right|
\le\mathbb E|X-Y|.
$$

The efficiencies along this subsequence tend to $b(Q)^2/n$. If $Q$ is empty, this limit is zero. If $0<|Q|<n$, then $b(Q)^2/n\le e_*|Q|/n<e_*$. Both contradict the choice of the sequence. All coordinates must therefore be constant, giving a fixed maximizing set $P_*$.

**Exact single-prime comparison.** Since $g_p$ increases strictly with the cosine, its median is its value at cosine zero:

$$
m_{\{p\}}=-\frac{2\log p}{p+1},\qquad
s_{\{p\}}(\theta)=\operatorname{sgn}(\cos\theta).
$$

Under a uniform angle the even-harmonic pairings vanish, whereas

$$
\mathbb E[\operatorname{sgn}(\cos\Theta)\cos((2j+1)\Theta)]
=\frac2\pi\frac{(-1)^j}{2j+1}.
$$

Integrating the absolutely convergent series for $g_p$ term by term yields

$$
b(\{p\})=\frac{4\log p}{\pi}
\sum_{j\ge0}\frac{(-1)^jr^{2j+1}}{2j+1}
=\frac{4\log p}{\pi}\arctan r.
$$

In particular, $b(\{3\})=2\log3/3$, so $e_*\ge4(\log3)^2/9>0$. The raw cosine $f=\cos\theta$ has pairing $\log p/\sqrt p$. The threshold improves this by the factor $4\arctan r/(\pi r)>1$: strict concavity of $\arctan r$ on $[0,1]$ places its interior values above the endpoint chord $\pi r/4$. This comparison does not identify a single prime as optimal among all prime sets.

## From Haar Efficiency to Uniform Arithmetic Efficiency {#ou-tft-phase-uniform-calibration}

Extend $f\in\mathcal C_T(P)$ by ignoring the remaining prime coordinates. It then belongs to the earlier full class $\mathcal C_T$. The [uniform Landau estimate on the growing band](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) consequently gives

$$
\mu_T(f)=-a_T\langle f,G_P\rangle+O(T^{-1/2}),\qquad
a_T=\frac{T}{2\pi N(T)},\qquad a_TL\to1.
$$

The remainder constant is uniform over all admissible $P,f$. Coordinates outside $P$ contribute no pairing because $f$ is balanced and each $g_p$ has zero mean. The terms with $k\ge H$ in $G_P$ are orthogonal to $f$ as well. The arithmetic input, sharp height cutoff, and zero-counting normalization are all given in the cited subsection.

Define the finite-height efficiency

$$
e_T=\max_{\substack{\varnothing\ne P\subseteq\mathcal P_Y\\f\in\mathcal C_T(P)}}
\frac{L^2\mu_T(f)^2}{|P|}.
$$

There are finitely many nonempty subsets, and each polynomial class is finite-dimensional, closed, and bounded, so the maximum exists. The dual bound and uniform remainder imply

$$
\sqrt{e_T}\le a_TL\sqrt{e_*}+O(L/\sqrt T).
$$

For the reverse inequality fix a maximizing $P_*$. For sufficiently large $T$, it lies in $\mathcal P_Y$. Use the angularly normalized Fejér kernel

$$
K_H(u)=\frac1H\left|\sum_{j=0}^{H-1}e^{iju}\right|^2,\qquad
f_T=\left(\prod_{p\in P_*}K_H\right)*s_{P_*}.
$$

The kernel is nonnegative and has integral one. Hence $f_T$ is real, bounded pointwise by one in absolute value, and has zero mean; its frequencies satisfy $|m_p|<H$. In fixed dimension the Fejér kernels form an approximate identity: their mass away from the origin tends to zero, while continuity of translations in $L^1$ controls the convolution error near the origin. Thus $f_T\to s_{P_*}$ in $L^1$. Since $G_{P_*}$ is bounded, $\langle f_T,G_{P_*}\rangle\to b(P_*)$. Substitution into the uniform calibration gives

$$
e_T\longrightarrow e_*.
$$

Also put $q_T=\max_{P,f}|\mu_T(f)|$. Extension to the full class gives $q_T\le A_T\to0$, while the fixed-set construction gives $q_T>0$ eventually. These estimates are uniform in the settings, so they remain valid after conditioning on any past transcript and selecting the next $P_i,f_i$.

## Sharp Converse with Adaptive Stopping {#ou-tft-phase-adaptive-converse}

Consider any sequence of strategies satisfying the budget. Apply the exact simulator to place each strategy in the sign experiment; allowing the decision to see all signs can only reduce its optimal risk. Given the past and the selected setting, relabel by a known sign so that the new sign $Z_i$ has conditional mean $hs_i$, where $s_i=|\mu_T(f_i)|$. Zero mean gives a fair sign. The conditional kernels for settings and all other randomization are independent of $h$. Pathwise,

$$
0\le s_i\le q_T,\qquad
\sum_{i\le\nu}s_i^2\le
\frac{e_T}{L^2}\sum_{i\le\nu}|P_i|\le
V_T:=\frac{e_TB_T}{L^2}.
$$

To obtain a comparison uniform over stopping rules, append artificial signs after the original strategy stops. At each step take the squared bias to be the smaller of $q_T^2$ and the remaining deficit, until the total squared bias is exactly the deterministic $V_T$. Under hypothesis $h$, each artificial sign also has conditional mean $hs_i$. Then append zero-bias signs to make the complete transcript length deterministic:

$$
M_T=\lfloor B_T\rfloor+\left\lceil\frac{V_T}{q_T^2}\right\rceil+1.
$$

The bound follows from at most $\lfloor B_T\rfloor$ original calls and at most $\lceil V_T/q_T^2\rceil$ artificial additions. These signs belong solely to a more informative comparison experiment; they are not free calls in the original resource model. Deleting the appended portion recovers the original transcript, and the original decision can ignore it. The enhanced experiment's optimal risk is therefore no greater than the original strategy's risk.

On this same fixed-length transcript space let the reference law $Q_T$ make each fresh sign conditionally fair, retaining the conditional kernels for settings, stopping, and private randomization. Each $s_i$ is predictable before $Z_i$ is generated. Since eventually $q_T<1$ and the length is finite, the original sign experiment and the reference law are mutually absolutely continuous. The budget constraints holding almost surely under both hypotheses therefore hold under $Q_T$ too. The completed squared-bias sum is consequently exactly $V_T$ under $Q_T$ as well.

The $h$-independent conditional kernels cancel from the likelihood. The enhanced experiment thus has densities relative to $Q_T$

$$
D_h=\prod_{i=1}^{M_T}(1+hs_iZ_i),\qquad
S_T=\sum_{i=1}^{M_T}s_iZ_i.
$$

This includes the probabilities of adaptive choices and stopping; it does not require the stopping time to have the same law under the hypotheses. Once $q_T\le1/2$, termwise Taylor expansion gives the uniform pathwise bound

$$
\log D_h=hS_T-\frac{V_T}{2}+E_h,\qquad
|E_h|\le C\sum_i s_i^3\le Cq_TV_T.
$$

Now suppose $B_T/L^2\to\beta<\infty$, so $V_T\to v:=\beta e_*$. We verify the normal limit under $Q_T$ directly, without a truncation theorem at random times. For a fixed real $u$, set

$$
U_k=\exp\!\left(iu\sum_{i\le k}s_iZ_i+
\frac{u^2}{2}\sum_{i\le k}s_i^2\right).
$$

Conditional on the full history before sign $k$, fairness gives the conditional multiplier

$$
e^{u^2s_k^2/2}\cos(us_k)=1+O_u(s_k^4).
$$

It follows that $|\mathbb E(U_k-U_{k-1})|\le C_u e^{u^2V_T/2}\mathbb E s_k^4$, by conditioning first on the sign and then on the setting randomization. Summing these $M_T$ bounds, using $U_0=1$ and $\sum s_i^4\le q_T^2V_T$, gives

$$
|\mathbb E_{Q_T}U_{M_T}-1|
\le C_u e^{u^2V_T/2}q_T^2V_T\longrightarrow0.
$$

The final squared-bias sum is deterministic, so the characteristic function of $S_T$ tends to $e^{-u^2v/2}$. Hence $S_T\Rightarrow N(0,v)$, including the degenerate case $v=0$. The error bounds involve no further strategy parameters and apply to every sequence of policies varying with $T$.

The exact optimal equal-prior risk in the enhanced experiment is

$$
\widetilde R_T=\frac12\mathbb E_{Q_T}\min(D_+,D_-).
$$

The logarithmic expansion bounds its integrand between $e^{\pm Cq_TV_T}$ times $e^{-V_T/2-|S_T|}$. The function $x\mapsto e^{-|x|}$ is bounded and continuous, so for $X\sim N(0,v)$,

$$
\widetilde R_T\longrightarrow
\frac12e^{-v/2}\mathbb E e^{-|X|}
=\Phi(-\sqrt v).
$$

For $v>0$, the last step completes the square in the positive-half-line integral: $x^2/(2v)+x=(x+v)^2/(2v)-v/2$. For $v=0$, both sides equal $1/2$. Every original strategy has risk at least its enhanced risk. If the infimum over strategies violated the asserted lower bound, a sequence approaching that infimum would contradict the uniform argument above. Thus $\liminf R_T(B_T)\ge\Phi(-\sqrt{\beta e_*})$.

## Achievability and Fixed Error {#ou-tft-phase-budget-achievability}

Repeat the fixed $P_*$ and the $f_T$ above, relabeling signs if necessary, for

$$
n_T=\left\lfloor\frac{B_T}{|P_*|}\right\rfloor
$$

independent complete calls. Write $\mu_T=|\mu_T(f_T)|$. Then $L\mu_T\to b(P_*)$, and for $0<\beta<\infty$,

$$
n_T\to\infty,\qquad
n_T\mu_T^2\longrightarrow\beta\frac{b(P_*)^2}{|P_*|}=\beta e_*.
$$

Apply the [earlier normal limit for binomial likelihood risk](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration). The single-sign bias tends to zero, the centered Bernoulli summands are bounded, and their total variance $n_T(1-\mu_T^2)/4$ diverges. Lindeberg's condition holds, the tie mass vanishes, and the risk tends to $\Phi(-\sqrt{\beta e_*})$. At $\beta=0$, random guessing gives the upper bound $1/2$, matching the converse and completing the theorem. If $B_T/L^2\to\infty$, use a subbudget of at most $cL^2$ for each fixed $c>0$, then let $c\to\infty$; monotonicity gives risk tending to zero.

For fixed $0<\delta<1/2$ and $0<\varepsilon<z_\delta$, take integer budgets approaching

$$
\frac{(z_\delta-\varepsilon)^2}{e_*}L^2
\quad\text{and}\quad
\frac{(z_\delta+\varepsilon)^2}{e_*}L^2.
$$

The first has optimal risk eventually strictly greater than $\delta$; the repeated preparation at the second eventually attains risk strictly below $\delta$. Risk is nonincreasing with budget. Squeeze the minimum integer budget and let $\varepsilon\downarrow0$ to obtain the asserted asymptotic for $B_\delta(T)$. If $\delta\ge1/2$, zero budget suffices. Once $q_T<1$, every fixed finite budget has strictly positive risk uniformly over strategies: with at most $\lfloor B_T\rfloor$ signs, both densities are at least $(1-q_T)^{\lfloor B_T\rfloor}$, and common randomization preserves this overlap bound. Thus no finite budget attains $\delta=0$.

## Sharp Phase Budget at Fixed Detuned Geometry {#ou-tft-phase-budget-detuned}

`MODEL / ARGUED` Fix the known axes, $|s|<1$, and $0<\alpha<\pi$ of the [one-angle detuned channel](appendix-g-tft-rotation-parity.md#ou-tft-rotation-detuned-right-joins), and put $B=s\cos\alpha$, $D^2=1-B^2$. Retain this page's pointwise bounded, Haar-balanced Fourier preparation class, classical calibration choices before each hidden zero, and deterministic pathwise phase budget. Allow arbitrary quantum memory, parallel input entanglement, adaptive operations, and stopping. Write $R_T^{\rm q}(B_T;\alpha,s)$ for the optimal equal-prior risk in this class. If $B_T/L^2\to\beta\in[0,\infty)$, then

$$
\begin{aligned}
E_*&=e_*\frac{\sin^2\alpha}{1-B^2},\\
R_T^{\rm q}(B_T;\alpha,s)&\longrightarrow\Phi(-\sqrt{\beta E_*}),\\
B_\delta^{\rm q}(T;\alpha,s)&\sim
\frac{z_\delta^2(1-B^2)}{e_*\sin^2\alpha}L^2
\qquad(0<\delta<1/2).
\end{aligned}
$$

Only the geometry of the complete call changes here; preparations and costs retain this page's definitions. The arithmetic inputs remain frozen classical RH [@thm-ou-ch03-imported-rh], the preceding written derivation of [uniform Landau calibration](#ou-tft-phase-uniform-calibration), and the zero-counting normalization. The new risk and budget formulas are written proofs within this model.

**Converse for arbitrary quantum adaptation.** Given the past and the selected $f_i$, the signed channel coefficient is $A_i=\sin\alpha\,\mu_T(f_i)$. The local-risk section's [exact convex-mixture simulation](appendix-g-tft-rotation-parity.md#ou-tft-rotation-detuned-local-risk) still applies: the conditional mean of sign $\ell_i$ is $hA_i/D$, and its boundary channel is fixed and independent of $h$. Relabel a known negative bias; use a fair sign at zero bias. Sequential simulation preserves all ancillary systems. The augmented transcript contains all simulated signs and the full chronological original history of settings, observed records, private policy randomness, and private randomness used only by non-sign kernels. In every round, the random seed for the latent sign draw stays internal to the sign kernel; only the realized sign from that draw enters the augmented record. Given this full past, the prepared quantum state, the chosen quantum operations, and all non-sign conditional kernels (including classical setting choices and stopping) are independent of $h$: each selected boundary channel is fixed by its simulated label, and the strategy kernels are hypothesis-independent. Given this past and the selected settings, the sign kernel has conditional mean $hA_i/D$. Thus the likelihood factorization uses precisely these sign kernels. Projecting away the simulated signs and added private randomness recovers the original decision and records, so giving the decision all simulated signs yields a more informative adaptive sign experiment, with

$$
\begin{aligned}
\max_i\frac{|A_i|}{D}&\le\frac{\sin\alpha}{D}q_T\to0,\\
\sum_i\frac{A_i^2}{D^2}
&\le\frac{e_T\sin^2\alpha}{D^2L^2}\sum_i|P_i|
\le V_T^{\rm q}:=\frac{e_T\sin^2\alpha}{D^2}\frac{B_T}{L^2}.
\end{aligned}
$$

In the [adaptive-stopping converse](#ou-tft-phase-adaptive-converse), replace the maximum bias by $q_T\sin\alpha/D$ and the deterministic quadratic budget by $V_T^{\rm q}$. Its artificial completion, common reference law, characteristic-function error bounds, and overlap integral apply term by term. Since $e_T\to e_*$, this gives the uniform bound $\liminf R_T^{\rm q}\ge\Phi(-\sqrt{\beta E_*})$.

**Attainment.** Fix the preceding finite optimizer $P_*$, repeat its Fejér preparation $f_T$, and calibrate the signal's known orientation. With $n_T=\lfloor B_T/|P_*|\rfloor$, for $\beta>0$,

$$
A_{T,*}=\sin\alpha\,|\mu_T(f_T)|\to0,\qquad
n_TA_{T,*}^2\to\beta e_*\sin^2\alpha.
$$

Use the local-risk section's parallel superposition of Dicke states across these $n_T$ fresh calls; at $B=0$, use exact $+X$ sign extraction instead. The risk attains the stated limit. The converse and random guessing cover $\beta=0$. When the budget ratio diverges, use fixed multiples of $L^2$ as subbudgets and then take their limit to obtain risk tending to zero. Squeezing with $\beta=(z_\delta\pm\varepsilon)^2/E_*$ and letting $\varepsilon\downarrow0$ proves the minimum integer budget asymptotic.

**Classical feedback and the exact one-/two-right factor.** Restrict instead to fresh single-qubit preparations unentangled with auxiliary systems, retaining no quantum system and using only classical feedback and stopping. The local-risk section's score-martingale converse applies because, pathwise,

$$
\sum_iA_i^2\le
e_T\sin^2\alpha\,\frac{B_T}{L^2}.
$$

The largest single-call coefficient is at most $q_T\sin\alpha\to0$, and there are at most $\lfloor B_T\rfloor$ calls. Repeating $P_*,f_T$ with $+X$ probes attains the bound. This class therefore has sharp efficiency $E_*^{\rm cl}=e_*\sin^2\alpha$ and risk limit $\Phi(-\sqrt{\beta E_*^{\rm cl}})$. The two-call classical-feedback improvement on the rotation page is compatible with this limit; it does not increase this class's local asymptotic efficiency.

At the same fixed $\alpha$, preparation class, and cost, compare the one-right system $s\ne0$ with the two-right benchmark $s=0$. Their optimal quantum fixed-error budgets have the exact asymptotic ratio

$$
\frac{B_{\delta,\mathrm{one\ right}}^{\rm q}(T)}
{B_{\delta,\mathrm{two\ right}}^{\rm q}(T)}
\longrightarrow1-s^2\cos^2\alpha.
$$

This ratio is strictly below one when $s\cos\alpha\ne0$. At $\alpha=\pi/2$, both recover the original efficiency $e_*$. Relative to that quarter-turn benchmark, $\sin^2\alpha/(1-s^2\cos^2\alpha)\le1$: the denominator minus the numerator is $(1-s^2)\cos^2\alpha\ge0$, with equality exactly at $\alpha=\pi/2$. The one-right advantage compares devices at the same detuning. Join counts still refer to the calibrated paths displayed on the rotation page; entangled discrimination probes need not follow those paths. Axes or angles varying with $T$, the actual induced arc metric, and the cost of preparing entangled inputs each require their own analysis.

## Complete Calls Versus Phase Cost {#ou-tft-phase-cost-comparison}

The earlier explicit growing-prime preparation uses all of $\mathcal P_Y$, paying for $d=\pi(Y)$ phases per call. Here $\pi(Y)$ denotes the prime-counting function, while the constant $\pi$ retains its usual meaning. The prime number theorem, $H\sim\log\log T$, and $\log Y\sim\log\log T$ give

$$
d\sim\frac{Y}{\log Y}
\sim\frac{\log T}{20(\log\log T)^2}.
$$

That explicit $f_*$ preparation attains fixed error with $n_\delta\sim(\pi/2)z_\delta^2L^2/(\log\log T)^2$ calls, so its total phase cost is

$$
d\,n_\delta\sim\frac\pi{40}z_\delta^2
\frac{(\log T)^3}{(\log\log T)^4}.
$$

Its ratio to the sharp phase budget $z_\delta^2L^2/e_*$ diverges. This calculation concerns the specified explicit preparation using all coordinates. The earlier call-count optimum does not assign this phase cost to every asymptotically call-optimal strategy. The fixed optimal set attains a smaller total phase cost through more calls that each cost less.

The [direct clipping of a wider prime score](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration) uses a different function class; its constant signal requires its own preparation and resource analysis. The Fourier restriction and pointwise representative matter here. If the band restriction is removed and arbitrary pointwise bounded Haar-balanced Borel functions are allowed, fix one prime $p$ and put

$$
E_T=\{\gamma\log p\pmod{2\pi}:0<\gamma\le T\},\qquad
f_T=\mathbf1_{E_T}.
$$

The finite set $E_T$ has Haar measure zero. Thus $f_T$ has zero Haar mean and $0\le f_T\le1$, yet $\mu_T(f_T)=1$. In the same parity preparation, one single-phase call then distinguishes the hypotheses perfectly. This falsifies an unrestricted extension of the $\Theta(\log^2T)$ phase-cost law above to all such Borel functions. It also shows why a Haar almost-everywhere equivalence class alone does not determine a zero-sampling mean.

The prime-coordinate budget above is a pathwise upper bound. Stopping with only an expected-cost constraint is a separate model. Zero draws, phase precision, Fejér offsets, score computation, hidden control, and gate operations also require separate prices; the sharp constant here counts one evaluation per declared prime coordinate.

## Integer relations from three shifted phase cuts {#ou-tft-integer-relations}

`MODEL / ARGUED` A half-circle cut can miss an integer relation among three frequencies even when every phase offset is scanned. Allowing the cut widths to vary recovers each relation separately in the population response. For a mode with all three indices nonzero, the number of complete TFT calls needed to detect a perturbation of size $\epsilon$ at risk $\delta$ has order

$$
\frac{\prod_j |n_j|^2}{\min_j |n_j|}\,\epsilon^{-2}\log(1/\delta).
$$

The upper bound uses one fixed set of widths for that mode and independent uniform shifts. The lower bound allows adaptive choices of widths and shifts on arbitrary phase laws. For $H\ge2$ one set of narrow widths estimates the entire box $0<\|n\|_\infty\le H$ with a sharp joint cost $H^5\epsilon^{-2}(\log H+\log(1/\delta))$. Complete quantum calls obey a [support criterion](#ou-tft-relation-choi-support) that can preserve the fifth-power cost even at some imperfect gains. On a finite prime window, a bound on the frequency separation turns this readout into a test for a specified relation.

### The observation and its Fourier coefficient {#ou-tft-relation-coefficients}

Let $X\in\mathbb T^3$ have any probability law, with $\mathbb T=\mathbb R/(2\pi\mathbb Z)$. For $0<\tau<\pi$, let $s_\tau(u)$ be $+1$ in the interval $|u|<\tau$ modulo $2\pi$ and $-1$ outside it. Either convention at the two endpoints gives the same phase averages. Set $s_0=-1$ and $s_\pi=+1$ everywhere. Choose the widths before drawing the new hidden $X$ and the fresh uniform public shift $\phi$, independently of each other and the past. A complete read returns

$$
Y=\prod_{j=1}^3 s_{\tau_j}(X_j+\phi_j).
$$

To supply this bit through the TFT channel, multiply the three raw signs by an independent uniform sign triple of product one. Conditional on $Y$ the resulting signs are uniform over its four compatible triples, so their two-slot marginals are fair. Given $Y$, the ordinary channel can be simulated with the corresponding uniform masks and known geometry. At gain one the directed analyzer retrieves $Y$ exactly. These two operations give the same experiment as direct access to the parity bit, including repeated calls with independent preparations. [Gain-one geometry and directed readout](appendix-g-tft-rotation-parity.md#ou-tft-rotation-perfection)

Put $c_0(\tau)=2\tau/\pi-1$ and $c_\ell(\tau)=2\sin(\ell\tau)/(\pi\ell)$ for $\ell\ne0$, the normalized Fourier coefficients of the interval sign. For each $n\in\mathbb Z^3$ let $A_n=\prod_j c_{n_j}(\tau_j)$, $b=A_0$, and $m_n=\mathbb E e^{i n\cdot X}$. Take $\phi$ uniform and independent of $X$ on each call. For $n\ne0$,

$$
\mathbb E Y=b,\qquad
\mathbb E\big[(Y-b)e^{-i n\cdot\phi}\big]=A_n m_n.
$$

Indeed, for fixed $X$, translate the three integration variables by $X_j$. The interval integrals give the three coefficients and the translation contributes $e^{in\cdot X}$. The constant $b$ drops out at every nonzero mode. All integrands are bounded, so the integration works for discrete prime laws and for singular torus laws.

For a positive frequency vector $a$, take the invariant Haar law of the closure of the trajectory $t\mapsto at\bmod2\pi$. Then $m_n$ is one if $n\cdot a=0$ and zero otherwise. This follows by integrating the character after a translation by $at$, which leaves Haar measure unchanged and multiplies the integral by $e^{itn\cdot a}$. Hence the exact scan with each $\tau_j/\pi$ irrational gives every member of the integer relation lattice. For a specified mode one can instead choose $\tau_j=\pi/(2|n_j|)$ at nonzero indices and $\tau_j=\pi$ at zero indices.

At half-circle widths the coefficient of each nonzero even index vanishes, as does $c_0$. Let $\Lambda=\{n:n\cdot a=0\}$ and $V=\Lambda\cap((1,1,1)+2\mathbb Z^3)$ denote the all-odd relations. The full offset response has nonzero Fourier coefficients precisely on $V$. If $v\in V$, saturation of $\Lambda$ gives $V=v+2\Lambda$: the half-difference of two all-odd relations is integral and is again a relation. Hence $(V-V)/2=\Lambda$. If $V$ is empty the half-circle response vanishes identically. An exact scan therefore either recovers the entire relation lattice or gives a zero response. For example $a=(1,\sqrt2,2+\sqrt2)$ has relation lattice generated by $(2,1,-1)$, and the scan with three half-circle cuts is zero in mean at every shift. In fact every nonempty sign product has zero Haar mean. Its Fourier support requires odd indices on the used coordinates and zero indices elsewhere. The primitive relation and all its nonzero multiples have all three coordinates nonzero and an even first coordinate. To justify the support argument for the discontinuous signs, approximate each by a Fejér mean. All coordinate marginals are uniform and each Fejér mean has modulus at most one. The $L^1$ error of each factor tends to zero, so telescoping gives convergence of each product integral. The full three-sign law thus agrees for every shift with three independent fair signs. Choosing widths $(\pi/4,\pi/2,\pi/2)$ gives a nonzero coefficient for $(2,1,-1)$.

### Sharp call cost for a prescribed mode {#ou-tft-relation-call-cost}

Let each $n_j\ne0$, $q=\min_j |n_j|$, and $K=\prod_j |n_j|$. The estimator

$$
Z=\frac{(Y-b)e^{-in\cdot\phi}}{A_n}
$$

has mean $m_n$ and second moment $(1-b^2)/|A_n|^2$ whenever $A_n\ne0$. Its second moment is independent of the phase law because $|e^{-in\cdot\phi}|=1$ and the unconditional mean of $Y$ is $b$. At the widths $\tau_j=\pi/(2|n_j|)$, $|A_n|=(2/\pi)^3/K$ and $1-b^2\le2\sum_j |n_j|^{-1}\le6/q$. Thus either real coordinate of $Z$ has variance at most $6(\pi/2)^6 K^2/q$. Partition independent calls into blocks and take the median of the block averages for each real coordinate. For a block of size at least $8\operatorname{Var}(Z)/\eta^2$, Chebyshev bounds the probability of coordinate error exceeding $\eta$ by $1/8$ when the variance bound is used. The event that the median fails requires at least half the blocks to fail, which has probability at most $2^r(1/8)^{r/2}$ for $r$ blocks. Apply this argument to both coordinates with $\eta=\epsilon/(8\sqrt2)$. Detecting $m_n=0$ versus $|m_n|\ge\epsilon/2$ then takes $O(K^2\epsilon^{-2}q^{-1}\log(1/\delta))$ calls.

For the converse, allow any public settings, adaptation, and any ordinary complete-call protocol with the masks above. Consider the uniform law $P_0$ on $\mathbb T^3$ and the law $P_1$ with density $1+\epsilon\cos(n\cdot x)$ relative to $P_0$, where $0<\epsilon\le1/2$. Their mode means are $0$ and $\epsilon/2$. At any fixed settings, the parity means are $b$ and $b+\epsilon A_n\cos(n\cdot\phi)$. When $|b|=1$ the record is constant under both laws. Otherwise the relative entropy of the second bit law against the first is at most $\epsilon^2|A_n|^2/(1-b^2)$, using $\log u\le u-1$ to bound relative entropy by the chi-squared divergence.

Write $x=\max_j \min(\tau_j,\pi-\tau_j)/\pi\in[0,1/2]$. Then $1-b^2\ge4x(1-x)\ge2x$. In the coordinate that attains $q$, the absolute numerator of its nonzero coefficient is at most $2\min(1,\pi qx)$. Use the bound $2$ in both other coordinates. Since $\min(1,(\pi qx)^2)/x\le\pi q$ for $x>0$, the entropy per call is at most $32\epsilon^2 q/(\pi^5 K^2)$. The relative entropy chain rule gives $N$ times this bound even for adaptive settings, by conditioning on the past and the current setting. The complete-call simulation from parity shows the bound also applies with ancillas. For both errors at most $\delta\le1/4$, the binary decision alone has relative entropy at least $(1-2\delta)\log((1-\delta)/\delta)$. This is bounded below by a positive constant times $\log(1/\delta)$. The resulting lower bound matches the order of the estimator. This converse concerns testing over arbitrary phase laws in the stated parity experiment. There is also a relation-specific bound for ideal orbit Haar laws. Suppose $n$ is primitive, has mixed signs, and all entries are nonzero. Compare full Haar measure with Haar on $\{x:n\cdot x=0\pmod{2\pi}\}$. Both are realized by positive frequency vectors: in the second case choose a positive vector in $n^\perp$ off all the countably many additional rational hyperplanes that cut that plane. The difference between the two parity means at fixed settings is the absolutely convergent sum $\sum_{k\ne0}A_{kn}e^{ikn\cdot\phi}$. Its Fourier coefficients follow from the earlier integral identity. The three coordinate marginals on the subtorus are uniform, so the response is continuous because translating a single interval by $d$ changes membership by normalized measure at most $|d|/\pi$, establishing equality to the series at every shift. The earlier coefficient estimate with $kn$ yields $|A_{kn}|/\sqrt{1-b^2}\le \sqrt{32q/(\pi^5K^2)}\,|k|^{-5/2}$ when $|b|<1$. Summing over $k\ne0$ bounds the relative entropy per call by a universal constant times $q/K^2$, even with adaptive settings. Thus the order $K^2q^{-1}\log(1/\delta)$ is necessary and sufficient for testing these two ideal Haar laws. A nonprimitive relation must first be reduced to its primitive generator.

For a prescribed directed read with a known symmetric gain $0<|g|<1$, let the reported bit $Y_g$ have conditional mean $gY$. The unbiased estimator uses $(Y_g-gb)/(gA_n)$ in place of $(Y-b)/A_n$. Its second moment is

$$
(1-b^2)/|A_n|^2+(g^{-2}-1)/|A_n|^2.
$$

Since $|A_n|\le(2/\pi)^3/K$, the second term is bounded below by a positive gain-dependent constant times $K^2$. The same widths attain order $K^2$. For box estimation this changes the variance bound from order $H^5$ to $H^6$ at the fixed gain. For the same cosine alternatives the observed mean contrast is multiplied by $g$, while the reference variance is at least $1-g^2$. The relative entropy per call is thus bounded by a gain-dependent constant times $\epsilon^2/K^2$. The same binary testing argument gives a matching order of calls at fixed gain. These bounds apply to the specified directed binary analyzer.

### Simultaneous estimates from one set of calls {#ou-tft-relation-simultaneous}

For integer $H\ge2$, the call bound extends to a simultaneous estimate. Uniformly over all phase laws, the minimax number of calls to estimate all $m_n$, $0<\|n\|_\infty\le H$, within $\epsilon/8$ in complex modulus with probability at least $1-\delta$ has order $H^5\epsilon^{-2}(\log H+\log(1/\delta))$ for $0<\epsilon\le1/2$ and $0<\delta\le1/4$.

For the upper bound, use the same three widths $\tau_j=\pi/(2H)$ on every call. Concavity of sine gives $\sin(\pi|\ell|/(2H))\ge|\ell|/H$ for $1\le|\ell|\le H$, so $|c_\ell|\ge2/(\pi H)$. The zero coefficient has modulus $1-1/H\ge2/(\pi H)$. Consequently $|A_n|\ge(2/(\pi H))^3$ for the whole box, while $1-b^2=1-(1-1/H)^6\le6/H$. Apply the block estimator to every mode on the same calls. A union bound over the two coordinates and at most $(2H+1)^3-1$ modes gives the stated upper bound.

For the $\log H$ lower bound, use the cosine alternatives above with $n$ ranging over $\{\lceil H/2\rceil,\ldots,H\}^3$, a family of size $M\ge 8$. Each law has exactly one nonzero coefficient among these positive modes, of size $\epsilon/2$. Simultaneous accuracy therefore identifies the chosen index by thresholding at $\epsilon/4$. For the uniform random index $J$ and transcript $D$, Fano's inequality gives $I(J;D)\ge(1-\delta)\log M-\log 2$. The average relative entropy of the transcript laws against the uniform-phase reference is at least $I(J;D)$, by subtracting the relative entropy of their mixture against that reference. For each alternative the per-call bound above is $O(\epsilon^2/H^5)$ because every nonzero index lies between $H/2$ and $H$. Thus the number of calls is at least a constant times $H^5\epsilon^{-2}\log H$. The two-law argument with $n=(H,H,H)$ gives the $\log(1/\delta)$ term. The larger of the two lower bounds is at least half their sum. At a fixed symmetric gain $0<|g|<1$, the same box estimator and alternatives give the corresponding joint order $H^6\epsilon^{-2}(\log H+\log(1/\delta))$ for the binary analyzer. [Scarlett and Cevher, Fano's inequality and the reference-law bound](https://arxiv.org/abs/1901.00555)

### Complete quantum calls and the Choi support criterion {#ou-tft-relation-choi-support}

In the shifted-cut experiment each hidden parity value $\sigma\in\{+1,-1\}$ can instead prepare a known finite-dimensional ordinary quantum channel $\mathcal E_\sigma$. The channels are fixed throughout the experiment. For the TFT model they are the conditional random-unitary channels with fresh uniform even masks. The observer may choose settings using past records, retain arbitrary ancillary systems, and interpose known operations between calls. Each latent phase draw is fresh and hidden. No coherent access to the random sign or to the internal preparation is supplied. Let $J_\pm=(\mathrm{id}\otimes\mathcal E_\pm)(|\Phi\rangle\langle\Phi|)$ be their normalized Choi states, using a maximally entangled state on the input and an equal-dimensional reference.

For integer $H\ge2$, set $L=H^5\epsilon^{-2}(\log H+\log(1/\delta))$, with $0<\epsilon\le1/2$ and $0<\delta\le1/4$. In the same simultaneous estimation problem as above, the minimax number of complete calls is $\Theta(L)$ if $\operatorname{supp}J_+\ne\operatorname{supp}J_-$. If the supports agree and $J_+\ne J_-$, it is $\Theta(HL)$. When $J_+=J_-$, no call carries information about the underlying phase law. The constants may depend on the fixed channels. For a specified mode with all indices nonzero, the corresponding orders are $K^2q^{-1}\epsilon^{-2}\log(1/\delta)$ and $K^2\epsilon^{-2}\log(1/\delta)$.

**Unequal supports.** Some sign $\sigma$ has a nonzero overlap with the kernel of $J_{-\sigma}$. Indeed zero overlap of a positive operator with the other kernel implies support inclusion. Let $P$ be the orthogonal projection onto this kernel and put $\eta=\operatorname{Tr}(PJ_\sigma)>0$. Send half of a maximally entangled state through each channel and test the joint output projection $P$. The resulting event indicator $D$ has conditional mean $\eta(1+\sigma\theta(\phi))/2$, where $\theta(\phi)=\mathbb E[Y\mid\phi]$. Thus for each nonzero modulating index,

$$
\mathbb E\left[\frac{2\sigma(D-\mathbb ED)e^{-in\cdot\phi}}{\eta A_n}\right]=m_n.
$$

Its second moment is bounded by $4\mathbb ED/(\eta^2|A_n|^2)=2(1+\sigma b)/(\eta |A_n|^2)$. Choose the narrow widths as above for the individual mode or the whole box, with $b$ having sign $-\sigma$ whenever it is nonzero. If necessary replace one width by its complement $\pi-\tau$: this changes the sign of $c_0$ and preserves the magnitudes of all the nonzero Fourier coefficients. For a single mode $1+\sigma b\le3/q$, and for the box it is at most $3/H$. The block estimator therefore gives the respective call upper bounds. Every ordinary complete call is a known channel applied according to the latent parity, so a direct parity bit simulates the call, including on entangled inputs. Sequential simulation gives the lower bounds from the perfect parity experiment.

**Equal supports.** If $J_+$ and $J_-$ have the same support, they are positive definite on it. In finite dimension there are positive constants $c_+,c_-$ with $J_+\succeq c_+J_-$ and $J_-\succeq c_-J_+$. Choose a fixed $0<g<1$ close enough to one that $(1-g)/(1+g)\le\min(c_+,c_-)$ and define

$$
\mathcal F_\pm=\frac{(1+g)\mathcal E_\pm-(1-g)\mathcal E_\mp}{2g}.
$$

Their Choi matrices are positive by these inequalities, and each is trace preserving by linearity. For every signed bias $\theta\in[-1,1]$,

$$
\frac{1+\theta}2\mathcal E_++\frac{1-\theta}2\mathcal E_-
=\frac{1+g\theta}2\mathcal F_++\frac{1-g\theta}2\mathcal F_- .
$$

Consequently an independent binary read of conditional mean $g\theta$ simulates each complete call, preserving any retained quantum systems. Sequential replacement, including classically chosen setting changes, transfers the fixed-gain lower bound to any allowed quantum strategy. If the channels differ, choose a fixed two-outcome measurement on their Choi states with probabilities $d_\pm$ that differ. With a fresh maximally entangled probe on each call, the resulting event indicator $D$ has conditional mean $u+v\theta(\phi)$ with $u=(d_++d_-)/2$ and $v=(d_+-d_-)/2\ne0$. For each nonzero $n$, the estimator $Z_n=(D-(u+vb))e^{-in\cdot\phi}/(vA_n)$ has mean $m_n$. Its second moment is at most $1/(4v^2|A_n|^2)$, giving the stated upper orders at the designed widths. If the two channels coincide, their mixture is fixed at every bias, making the complete transcript independent of the phase law.

**Arbitrary axis geometry.** For angles in $(0,\pi)$, use the pure imaginary quaternions $U=a\tan(\alpha/2)$, $V=-b\tan(\beta/2)$ and $W=c\tan(\gamma/2)$. A common positive normalization makes the four conditional Walsh coefficient vectors, in real quaternion coordinates,

$$
M_\sigma=[1+\sigma UVW,\ U+\sigma VW,\ V+\sigma UW,\ W+\sigma UV].
$$

The Choi support is the complex span of their vectorized images. Quaternion unitary vectorization is a fixed complex-linear identification of the four coordinate vectors with an orthonormal Bell basis, so its ranks and equality of spans can be checked over the real coordinates. Collecting both signs gives, by their sums and differences, the span of

$$
1,\ U,\ V,\ W,\ UV,\ UW,\ VW,\ UVW.
$$

If two of the axes are nonparallel, this span is all four dimensions: their two imaginary vectors, the imaginary part of their quaternion product, and the scalar direction are linearly independent. Hence the two conditional Choi supports are unequal exactly when at least one of the real determinants $\det M_+$, $\det M_-$ vanishes. If both are nonzero the supports are full. In that case the channels coincide exactly when the triple cross-product term in the rotation formula vanishes.

When the axes are all collinear the conditional supports are at most two-dimensional. Write the three nonzero unsigned half angles as $\theta_j\in(0,\pi/2)$ and absorb orientation signs into the parity label. Conditional sign flips in two coordinates change the angle by $2(\pm\theta_j\pm\theta_k)$. Because both choices occur for each pair at either parity, a one-dimensional support requires $2(\theta_j-\theta_k)$ and $2(\theta_j+\theta_k)$ to be integer multiples of $\pi$. The ranges give $\theta_j=\theta_k=\pi/4$ for every pair. At these quarter turns the two supports are perpendicular lines. At every other interior angle triple both supports are the same two-dimensional span. If any angle sine vanishes, the rotation formula gives coinciding conditional channels, irrespective of axes.

**Pairwise orthogonal axes.** Take $a=i$, $b=-j$, $c=k$ and angles in $(0,\pi)$, with positive tangent parameters $p=\tan(\alpha/2)$, $q=\tan(\beta/2)$ and $r=\tan(\gamma/2)$. In this paragraph these parameters denote the three half-angle tangents. The quaternion word for sign vector $x$ is

$$
\frac{(1+x_1pi)(1+x_2qj)(1+x_3rk)}
{\sqrt{(1+p^2)(1+q^2)(1+r^2)}}.
$$

With $\sigma=x_1x_2x_3$ fixed, the four Walsh functions $1,x_1,x_2,x_3$ are orthonormal on the uniform conditional quartet. Expansion of the numerator gives their coefficient vectors $1-\sigma pqr$, $(p+\sigma qr)i$, $(q-\sigma pr)j$, $(r+\sigma pq)k$. The four vectorized basis quaternions form an orthonormal Bell basis. Averaging the conditional pure Choi states cancels every off-diagonal coefficient, so the conditional Bell letter probabilities are exactly

$$
\frac{((1-\sigma pqr)^2,(p+\sigma qr)^2,(q-\sigma pr)^2,(r+\sigma pq)^2)}
{(1+p^2)(1+q^2)(1+r^2)}.
$$

The complete conditional Choi supports differ exactly when at least one of $pqr=1$, $p=qr$, $q=pr$, $r=pq$ holds. Each zero coefficient belongs to one parity only, since all parameters are positive. Otherwise both supports are full, and the two channels differ since the one-call geometric gain is positive. The supports are disjoint exactly when all four equations hold, equivalently $p=q=r=1$. The same classification holds for the opposite orientation of the axes after reversing the parity label.

For example, take $(p,q,r)=(2,2,1/4)$. The two conditional Bell laws, in the order of the four displayed quaternion coordinates, are $(0,100,36,289)/425$ and $(64,36,100,225)/425$. The scalar Bell letter occurs only for the second parity, with conditional probability $64/425$. Yet the geometric gain is the product of the three angle sines, namely $128/425$, because $\|J_aJ_bJ_c\|=1$ for orthogonal axes [in the rotation model](appendix-g-tft-rotation-parity.md#ou-tft-rotation-one-call). Thus the complete-call finite-box exponent is five even at this fixed gain below one. The criterion concerns the support of the two conditional channels and the information allowed by the full call.

**A sharp detuning scale.** Unequal supports can disappear under an arbitrarily small angle perturbation. For $a=i,b=j,c=k$ take $\gamma=\pi/2$, $\alpha=t+d$, $\beta=t-d$, with $0<t\le\pi/3$ and $|d|\le t/2$. Write

$$
\nu=\tfrac12\sin^2 d,\qquad \eta=\tfrac12(\sin^2t-\sin^2d)>0,\qquad z=\cos\alpha\cos\beta.
$$

The Bloch matrix at parity bias $\theta$ is $\operatorname{diag}(0,2\eta\theta,z)$. Its complete experiment is the Bell letter with probabilities

$$
\left(\frac{1+z+2\eta\theta}{4},\
\nu+\frac{\eta(1-\theta)}{2},\
\nu+\frac{\eta(1+\theta)}{2},\
\frac{1+z-2\eta\theta}{4}\right).
$$

The conditional channel is the corresponding Pauli mixture, so the letters both simulate the complete call on arbitrary inputs and can be extracted through a Bell probe. At $d=0$ the two conditional supports overlap in two dimensions and each has a unique letter.

For this family the minimax joint box cost, with universal constants uniform in $t,d$, is

$$
\Theta\left(\left[\frac{H^5}{\eta}+\frac{\nu H^6}{\eta^2}\right]\epsilon^{-2}(\log H+\log(1/\delta))\right).
$$

For a single mode with all indices nonzero replace the two bracketed terms by $K^2/(\eta q)+\nu K^2/\eta^2$ and the logarithm by $\log(1/\delta)$. For the upper bound keep the third Bell letter as event $D$. Its mean averaged over shifts is $\nu+\eta(1+b)/2$, and $\mathbb E[(D-\mathbb ED)e^{-in\cdot\phi}]=(\eta/2)A_n m_n$. The centered estimator therefore has second moment at most $(4\nu/\eta^2+2(1+b)/\eta)/|A_n|^2$. At the narrow widths $1+b\le3/H$ for the box and $1+b\le3/q$ for a selected mode. The same estimator and union bound give the displayed costs.

For the lower bound the cosine alternative and uniform reference have bias difference $\epsilon A_n\cos(n\cdot\phi)$ at any fixed setting. Under the uniform reference phase law the two middle probabilities are $\nu+\eta(1-b)/2$ and $\nu+\eta(1+b)/2$. The two outer probabilities are at least $\cos^2t/2\ge1/8$. Every probability changes by at most $\eta\epsilon|A_n|/2$. Thus the one-call chi-squared bound is at most a universal constant times

$$
\epsilon^2 |A_n|^2\min\left(\frac{\eta}{1-b^2},\frac{\eta^2}{\nu}\right),
$$

where the second entry is omitted when $\nu=0$. For $|b|=1$ the phase response is constant and the divergence is zero. For $|b|<1$, the inequality follows by bounding the two middle reciprocal probabilities separately first by $2/[\eta(1\pm b)]$ and then, for positive $\nu$, by $1/\nu$. The outer contributions obey both bounds because $\eta,\nu\le1/2$. By the earlier cut coefficient estimates this yields a per-call relative entropy at most $C\epsilon^2 K^{-2}\min(\eta q,\eta^2/\nu)$. The adaptive chain rule for the Bell letters, binary testing, and the same Fano family establish the lower bounds. The maximum of the two terms is at least half their sum.

At fixed positive $t$, the change of regime is at $H$ of order $\eta/\nu$ when $\nu>0$, which is asymptotic to $\sin^2t/d^2$ as $d\to0$. At $d=0$ only the fifth-power term remains. In this family the geometric gain is $2\eta$ and stays positive near $d=0$.

### Oriented frame invariants and actual spherical joins {#ou-tft-relation-frame-support}

The quaternion determinant test can be expressed solely in the three axis inner products, their orientation, and the three arc angles. For unit axes $a,b,c$ and $0<\alpha,\beta,\gamma<\pi$, set

$$
r=a\cdot b,\quad s=b\cdot c,\quad z=a\cdot c,\quad d=rs,\quad
\zeta=z-d,\quad T=a\cdot(b\times c),\quad R=1-r^2,\quad S=1-s^2 .
$$

The Gram identity gives $T^2+\zeta^2=RS$. Write $p=\sin\alpha\sin\beta\sin\gamma$ and define

$$
\begin{aligned}
f_\sigma={}&R\cot^2\gamma+S\cot^2\alpha
 +(\zeta\csc\beta+d\cot\beta)^2-\cot^2\beta\\
&-2\sigma T\csc\beta\cot\alpha\cot\gamma .
\end{aligned}
$$

For axes which are not all collinear, the two conditional Choi supports differ exactly when $f_+f_-=0$. Each of the two normalized Choi states satisfies

$$
\det J_\sigma=\frac{p^4 f_\sigma^2}{256}.
$$

For the calculation, take an oriented orthonormal coordinate frame with $b=e_3$, $a=(u,0,r)$ and $c=(v,w,s)$, so $u^2=R$, $v^2+w^2=S$, $\zeta=uv$, $T=-uw$. Put $l=\tan(\alpha/2)$, $m=\tan(\beta/2)$, $n=\tan(\gamma/2)$ and $N=(1+l^2)(1+m^2)(1+n^2)$. The four unnormalized quaternion columns of the preceding test, in scalar and vector coordinates, are

$$
M_\sigma=\begin{pmatrix}
1-\sigma uwlmn & \sigma smn &-\sigma(rs+uv)ln &\sigma rlm\\
\sigma(rv+su)lmn&ul+\sigma wmn&-\sigma rwln&vn\\
\sigma rwlmn&-\sigma vmn&\sigma(rv-su)ln&wn+\sigma ulm\\
\sigma(rs-uv)lmn&rl&-m+\sigma uwln&sn
\end{pmatrix}.
$$

Expanding the determinant, collecting by the powers of $l,m,n$, and using $u^2+r^2=v^2+w^2+s^2=1$ gives

$$
\begin{aligned}
\sigma\det M_\sigma={}&l^2m^2R(1-n^2)^2
 +m^2n^2S(1-l^2)^2\\
&+l^2n^2\big[(\zeta(1+m^2)+d(1-m^2))^2-(1-m^2)^2\big]\\
&-\sigma Tlmn(1+m^2)(1-l^2)(1-n^2).
\end{aligned}
$$

The expression on the right equals $4l^2m^2n^2 f_\sigma$ by the half-angle formulas. Walsh orthogonality gives the normalized Choi state in the Bell basis as $M_\sigma M_\sigma^{\mathsf T}/N$. Thus $\det J_\sigma=(\det M_\sigma)^2/N^4$ and the displayed identity follows from $p=8lmn/N$. This also gives a direct coordinate replay of the invariant without numerical evaluation of angles.

For the actual spherical paths, retain the chronological order $c$, inverse $b$, then $a$. Let the signs be $x_j\in\{\pm1\}$. A path with each rotation following a minor great-circle arc of the specified angle must enter its rotation perpendicular to the corresponding axis. If $b,c$ are nonparallel, its first intermediate point must be

$$
v_1=\pm\frac{b\times c}{\sqrt S}.
$$

Its second intermediate point is $v_2=R_b(-x_2\beta)v_1$. Hence $v_2\perp a$ exactly when

$$
T\cos\beta+x_2\zeta\sin\beta=0.
$$

This condition suffices: take the initial point to be $R_c(-x_3\gamma)v_1$ and the third endpoint to be $R_a(x_1\alpha)v_2$. All rotations then trace the required minor arcs. At the two joins the absolute tangent inner products are $|s|$ and $|r|$, because the shared endpoints are perpendicular to both adjoining axes.

Assume first $R,S>0$ and that this actual path exists for one word. The compatibility condition and $T^2+\zeta^2=RS$ yield $\xi=T/\sin\beta=\pm\sqrt{RS}$ and $\zeta=-x_2\xi\cos\beta$. Substitution into the determinant gives

$$
f_\sigma=
\left(\sqrt S\cot\alpha-\sigma\operatorname{sgn}(T)\sqrt R\cot\gamma\right)^2
-\left[1-(d-x_2\xi)^2\right]\cot^2\beta .
$$

The square bracket is nonnegative by Cauchy--Schwarz on $(r,\sqrt R)$ and $(s,\pm\sqrt S)$. For exactly one right join, $d=0$ and the square bracket becomes $1-RS=r^2+s^2$. If both joins are right, $R=S=1$ and $d=0$, so the bracket vanishes. The two conditional Choi supports then differ if and only if

$$
|\cot\alpha|=|\cot\gamma|,
\quad\text{equivalently}\quad
\alpha=\gamma\ \text{or}\ \alpha+\gamma=\pi .
$$

This conclusion uses compatibility of an individual word's arcs and concerns the full parity-conditioned experiment. If $R=0$ or $S=0$ and the remaining pair is nonparallel, there is an actual compatible path by choosing the first intermediate ray or its image perpendicular to the appropriate axis. In this boundary case the determinant reduces respectively to $S(\cot^2\alpha-\cot^2\beta)$ or $R(\cot^2\gamma-\cot^2\beta)$.

Finally distinguish probes chosen separately for the words from a common starting point. For two right joins, actual paths for both middle signs require $T\cos\beta=\zeta\sin\beta=0$. Since $T^2+\zeta^2=1$, the axes must be pairwise orthogonal and $\beta=\pi/2$. The outer angles may be arbitrary if the starting point can depend on the word. If a single initial point must work for every sign word, the two possible first intermediate points lie on the same line $b\times c$, and the rotation $R_c(2\gamma)$ preserves this line. Its interior-angle condition forces $\gamma=\pi/2$. Conversely, with these conditions choose an initial point on the line $b$ and all sign words have both right joins. The support criterion now reduces to $\alpha=\pi/2$. The first criterion uses the existence of a path for a specified sign word, whereas the common starting point criterion requires one probe for all signs. Both support conclusions refer to the ordinary channel with fresh hidden masks.

### Uniform cost near a support boundary {#ou-tft-relation-soft-support}

The fixed-channel exponent also admits a quantitative form. For two normalized qubit Choi states set

$$
m=\lambda_{\min}(J_++J_-)>0,\qquad
\lambda_*=\min_{\sigma=\pm1}\lambda_{\min}(J_\sigma),\qquad
L=\epsilon^{-2}(\log H+\log(1/\delta)).
$$

If $\lambda_*\le m/4$, then the minimax box call cost $N_*$ satisfies

$$
c(H^5+\lambda_*H^6)L\le N_*
\le C(H^5/m+\lambda_*H^6/m^2)L
$$

for universal constants $c,C>0$ and the previous ranges of $H,\epsilon,\delta$. On every family with $m\ge m_0>0$ these bounds give the same order uniformly near the support boundary.

Choose a unit eigenvector $v$ of $J_\sigma$ at the minimum $\lambda_*$. The event given by projection onto $v$ on a maximally entangled probe has probability $\nu=\lambda_*$ under that parity and probability at least $m-\lambda_*$ under the opposite parity. Their difference $\eta$ is at least $m/2$. After relabeling the latter parity as positive, the conditional event mean is $\nu+\eta(1+\theta)/2$. Choose the narrow cut widths, complementing one if needed, so $1+b\le3/H$. The centered event estimator has second moment at most $(4\nu/\eta^2+2(1+b)/\eta)/|A_n|^2$. The simultaneous block estimator proves the upper bound.

For the lower bound, $J_\sigma\preceq I$ and $J_\sigma\succeq\lambda_* I$. Thus $J_+\succeq\lambda_*J_-$ and conversely. The earlier exact channel simulation applies with $g=(1-\lambda_*)/(1+\lambda_*)$ if $\lambda_*>0$ and with $g=1$ otherwise. From the cosine alternatives, the one-call relative entropy of the simulated sign is bounded by

$$
\frac{\epsilon^2|A_n|^2}{1-b^2+g^{-2}-1},
\qquad g^{-2}-1=\frac{4\lambda_*}{(1-\lambda_*)^2}.
$$

Since $\lambda_*\le1/4$, the added denominator is comparable to $\lambda_*$. The cut estimates bound the entropy by $C\epsilon^2K^{-2}\min(q,1/\lambda_*)$ for $q=\min_j|n_j|$ and $K=\prod_j|n_j|$, omitting the second entry at $\lambda_*=0$. For the positive Fano family the bound is at most a constant times $\epsilon^2/(H^5+\lambda_*H^6)$. Sequential simulation, the adaptive chain rule and the binary confidence test then give the lower bound. The support of the sum is full for noncollinear axes with interior angles in the rotation model, as established above. For positive $\lambda_*$ near a support boundary, the crossover frequency cutoff is of order $1/\lambda_*$.

### Rank, Hopf fibers, and stability of two right joins {#ou-tft-relation-rank-stability}

For interior angles and axes which are not all collinear, the rank of $J_\sigma$ is four if $f_\sigma\ne0$, three if $f_\sigma=0$ and $\beta\ne\pi/2$, and two if $f_\sigma=0$ and $\beta=\pi/2$. No such state has rank one. In particular, if the two supports are unequal, their intersection has dimension $\operatorname{rank}J_++\operatorname{rank}J_--4$. The rank pair $(2,2)$ gives a zero intersection, with orthogonality governed by the earlier perfect-parity criterion.

To prove the rank statement, use the four unit quaternion words at fixed sign product $\sigma$. Take the word with signs $(+1,\sigma,+1)$ as reference. Multiplication of all four words by the same unit quaternions on the left and right preserves their real spans and places this reference at $1$. Explicitly multiply on the left by $e^{-a\alpha/2}$ and on the right by $e^{-c\gamma/2}e^{\sigma b\beta/2}$. With

$$
A=e^{-a\alpha},\quad B=e^{\sigma b\beta},\quad
C=e^{-\sigma b\beta/2}e^{-c\gamma}e^{\sigma b\beta/2},
$$

the four transformed words are $1,X=AB,Y=BC,Z=AC$. If their span has dimension at most two, it lies in $\operatorname{span}_{\mathbb R}\{1,u\}$ for some unit imaginary quaternion $u$. This is a complex subalgebra, so $B^{-2}=X^{-1}ZY^{-1}$ belongs to it. If $\beta\ne\pi/2$, the imaginary part of $B^{-2}$ is nonzero, which forces $b$ and $B$ into that subalgebra. Then $A=XB^{-1}$ and $C=B^{-1}Y$ belong to it as well. The interior angles force $a,b,c$ to be collinear, a contradiction.

At $\beta=\pi/2$, $B^2=-1$ and $Z=-XY$. If the imaginary parts of $X,Y$ are linearly independent, the imaginary part of $XY$ has a nonzero cross-product component perpendicular to both and the four words span the entire quaternion space. If these imaginary parts are dependent, all four belong to one complex subalgebra. Rank one would require both $X,Y$ real, forcing $A,C$ to have axes parallel to $b$ and again giving collinearity. Hence all determinant-zero states at this middle angle have rank two.

The middle-quarter-turn locus is explicitly determined from the scalar test. If $R>0$, then

$$
R f_\sigma=(R\cot\gamma-\sigma T\cot\alpha)^2
+\zeta^2(\cot^2\alpha+R).
$$

It vanishes exactly when $\zeta=0$ and $R\cot\gamma=\sigma T\cot\alpha$. If $R=0$ and $S>0$, the condition is $\alpha=\pi/2$. The formula with $R>0$ also covers $S=0$. Thus both ranks are two exactly when $\beta=\pi/2$, $\zeta=0$ and $R\cot^2\gamma+S\cot^2\alpha=0$. For noncollinear axes, the possible rank pairs are $(4,4),(4,3),(3,4),(3,3),(4,2),(2,4),(2,2)$. For example, all ranks four occur at generic orthogonal axes and angles. The earlier $(2,2,1/4)$ half-angle tangents give the rank pair $(3,4)$, and the detuning family at $d=0$ gives $(3,3)$. With $a,b,c$ pairwise orthogonal, $\beta=\pi/2$ and $\alpha=\gamma=t\ne\pi/2$, the pair is $(2,4)$ up to reversing labels. The three quarter turns give $(2,2)$. Changing one axis sign exchanges the two parity labels. The intersection formula follows from the full combined span.

Rank two has a direct Hopf interpretation. Relative to any one of the four unit quaternion representatives, the other representatives then lie in a circle subgroup generated by some imaginary unit $u$. Writing the words as $q_0e^{\theta_j u}$ with a common reference $q_0$, they all send the pure Bloch vector $u$ to $q_0uq_0^{-1}$. The reference and input direction here may depend on the fixed parity. Conversely, if the channel sends a pure input to a pure output, each of the four unitary terms must send that input to the same pure output, because a convex mixture of unit Bloch vectors has norm one only in this case. The relative quaternions then belong to the stabilizer circle of the input vector. For noncollinear axes this is exactly rank two. The circle in the three-sphere is a Hopf fiber for the corresponding input and output directions.

**A fourth-power leakage scale.** Fix $t\in(0,\pi)$ with $t\ne\pi/2$, take $\beta$ in a compact subinterval of $(0,\pi)$, and set

$$
a=\sin\beta\,i-\cos\beta\,k,\quad b=j,\quad c=k,
\qquad\gamma=t,\qquad \alpha=t+\Delta .
$$

The word with $x_2=x_3=+1$ has two actual right joins for either first-slot sign $x_1$: take the starting point $\cos t\,i-\sin t\,j$, yielding intermediate points $i$ and $\cos\beta\,i+\sin\beta\,k$. The starting point here realizes the specified word. The channel experiment still uses all hidden signs.

Put $h=\sin\beta$, $k_0=\cos\beta$, $x=\sin^2(\Delta/2)$ and

$$
L=x+\tfrac12 k_0^2\sin(t+\Delta)\sin t,\qquad
\eta=\tfrac12 h^2\sin(t+\Delta)\sin t.
$$

For sufficiently small $|\Delta|$, uniformly over the compact interval of $\beta$, the smallest conditional Choi eigenvalue is

$$
\nu=\frac{L-\sqrt{L^2-h^2 x^2}}2.
$$

To see this use the half-angle tangents $l=\tan(\alpha/2)$, $m_0=\tan(\beta/2)$, $n=\tan(\gamma/2)$ and $N=(1+l^2)(1+m_0^2)(1+n^2)$. In scalar and $i,j,k$ coordinates the four Walsh columns split into the two blocks on $(1,j)$ and $(i,k)$, using columns $(0,2)$ and $(1,3)$, respectively. The two blocks are

$$
E_\sigma=\frac1{\sqrt N}
\begin{pmatrix}
1+\sigma lm_0nh&\sigma lnk_0\\
\sigma lm_0nk_0&-m_0-\sigma lnh
\end{pmatrix},
\quad
D_\sigma=\frac1{\sqrt N}
\begin{pmatrix}
lh-\sigma m_0n &-\sigma lm_0 k_0\\
-lk_0 &n-\sigma lm_0h
\end{pmatrix}.
$$

Its conditional Choi block is $D_\sigma D_\sigma^{\mathsf T}$. For $\sigma=+1$, its determinant before squaring is $-m_0(l-n)^2/N=-hx/2$, using $h=2m_0/(1+m_0^2)$. The trace of the Choi block is

$$
\frac{(1+m_0^2)(l^2+n^2)-4lm_0nh}{N}
=x+\tfrac12 k_0^2\sin\alpha\sin\gamma=L .
$$

The smaller eigenvalue is exactly $\nu$. The $\sigma=-1$ block exceeds this block by $\eta I$ (subtract the two diagonal squares and note the shared off-diagonal expression). In the other block the difference has the opposite sign, as follows from the scalar and $j$ rows of the same Walsh expansion. At $\Delta=0$ the determinant criterion gives $f_+=0$ and $f_-=4\cot^2t>0$, so $J_-$ is uniformly positive definite on the chosen compact interval. Continuity and the block comparisons bound all eigenvalues of $J_-$ and of the first block of $J_+$ below by a positive constant for small $|\Delta|$. Thus the smaller eigenvalue of the second block really is the least eigenvalue over both parities.

Rationalizing the smaller root shows that its order is

$$
\nu\asymp\frac{\Delta^4}{\cos^2\beta+\Delta^2}
$$

uniformly, with value zero at $\Delta=0$. For $\Delta\ne0$ the denominator in the rationalized form $h^2x^2/[2(L+\sqrt{L^2-h^2x^2})]$ lies between $2L$ and $4L$. At a fixed $\beta\ne\pi/2$ its leading term is $\sin^2\beta\,\Delta^4/(32\cos^2\beta\sin^2t)$, whereas at $\beta=\pi/2$ it is exactly $\sin^2(\Delta/2)/2$.

The sum of conditional states has a uniform positive smallest eigenvalue here, and $\nu$ is uniformly small near $\Delta=0$. By the spectral call-cost bound, the complete box experiment has minimax cost of order

$$
\left(H^5+H^6\frac{\Delta^4}{\cos^2\beta+\Delta^2}\right)
\epsilon^{-2}(\log H+\log(1/\delta)),
$$

with constants depending on $t$ and the compact angle interval and with the quotient interpreted as zero at $\Delta=0$. The transition at a fixed nonquarter middle angle has scale $|\Delta|\asymp H^{-1/4}$, while at a middle quarter turn the scale is $H^{-1/2}$. The realized two right joins persist at both scales.

### The finite prime window {#ou-tft-relation-prime-window}

Draw a prime with probabilities proportional to $(\log p)/p$ on $B<\log p\le B+T$, and take $X=a\log p\bmod2\pi$. Set $\lambda=n\cdot a$ and $E=B+T$. In every window of positive weight $W$, an exact relation gives $m_n=1$. Conversely, if the window contains two distinct primes and $m_n=1$, equality in the unit-circle average forces both $\lambda\log p$ and $\lambda\log q$ to belong to $2\pi\mathbb Z$. Their log ratio is irrational by unique factorization, so $\lambda=0$. With one prime this population equivalence can fail. To quantify a separated nonzero mode, put

$$
R(u)=e^{-u}\big(\vartheta(e^u)-e^u\big),\qquad
r(u)=8(1+u)^2e^{-u/2},\qquad
I(B)=16\big((B+1)^2+4(B+1)+8\big)e^{-B/2}.
$$

Here $\vartheta(x)=\sum_{p\le x}\log p$. The frozen RH estimate gives $|R(u)|\le r(u)$ for $u\ge0$, and direct integration gives $I(B)=\int_B^\infty r(u)\,du$. [Prime-weight estimate](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-phase-prime-window-error)

The weighted prime measure in the log coordinate satisfies $dM=du+dR+R\,du$. Integration by parts against $e^{i\lambda u}$ on $(B,E]$ therefore gives the exact error

$$
\int_{(B,E]} e^{i\lambda u}\,dM(u)-\int_B^E e^{i\lambda u}\,du
=e^{i\lambda E}R(E)-e^{i\lambda B}R(B)+(1-i\lambda)\int_B^E e^{i\lambda u}R(u)\,du.
$$

Let $D_0=r(B)+r(E)+I(B)$ and $D_\lambda=D_0+|\lambda|I(B)$. The half-open convention matches the prime window even at prime endpoints. In particular $|W-T|\le D_0$, and for $T>D_0$,

$$
\left|m_n-e^{i\lambda(B+T/2)}\operatorname{sinc}(\lambda T/2)\right|
\le\frac{D_\lambda+D_0}{T-D_0}.
$$

Here $\operatorname{sinc}(z)=\sin z/z$ with value one at zero. The estimate uses that the continuous mean has modulus at most one. If $|\lambda|T\ge4$ and the last error is at most $1/16$, then a nonzero mode has $|m_n|\le9/16$. An estimate of $m_n$ of complex error at most $1/8$ separates it from an exact relation by the threshold $3/4$.

A separation promise is necessary for uniform finite tests under independent uniform shifts on unrestricted frequency triples. For example compare $a=(1,\sqrt2,2+\sqrt2)$ with $a'=(1,\sqrt2,2+\sqrt2+\xi)$ and the mode $n=(2,1,-1)$. Couple the same prime and shifts at each step. Translating one interval on a circle by $\Delta$ changes at most $2|\Delta|$ of its length, so the conditional probability of different parity bits is at most $|\xi|(B+T)/\pi$ for each call. The bound holds for any widths chosen before the fresh shifts. With $N$ calls the transcript total variation is at most $N|\xi|(B+T)/\pi$, by coupling until the first discrepancy. It tends to zero as the nonrelation approaches the relation.

### All integer modes in a certified box {#ou-tft-relation-ordinate-box}

`CERT` Use Odlyzko rows $1,4,5$ with the stated center error at most $3\cdot10^{-9}$. The scaled centers are $h=(14134725142,30424876126,32935061588)$. For every nonzero $n\in\mathbb Z^3$ with $\|n\|_\infty\le986$, the integer minimum of $|h\cdot n|-3\|n\|_1$ is $18831$, attained at $(550,-170,-79)$ and its negative. Thus the actual triple has $|n\cdot a|\ge18831/10^9$ throughout this box. [Source and row convention](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-zero-prefix)

The finite minimum needs only two tests per pair of first coordinates. Identify $n$ and $-n$. For $(i,j)\ne(0,0)$ choose the representative with $i>0$ or $i=0,j>0$. For real $k\le -(h_1i+h_2j)/h_3$, the margin is strictly decreasing as $k$ increases, and on the other side it is strictly increasing. This follows since $h_3>3$ and $|k|$ has Lipschitz constant one. Check the floor and ceiling of the break point, each clamped to the integer interval $[-986,986]$. For $i=j=0$ the minimum is $h_3-3$. The following integer replay also records the failed enclosure test at height $987$. That failure occurs at $(138,987,-971)$ and means the given intervals permit zero for this linear form.

~~~text
for H in [986, 987]:
    best = h3 - 3
    for i = 0,...,H:
        for j = (1 if i == 0 else -H),...,H:
            k0 = floor(-(h1*i + h2*j)/h3)
            for k in [clip(k0,-H,H), clip(k0+1,-H,H)]:
                best = min(best, abs(h1*i+h2*j+h3*k)-3*(i+abs(j)+abs(k)))
    assert best == (18831 if H == 986 else -2278)
~~~

When $B\ge50$ and $T\ge300000$, all the nonzero modes in the certified box satisfy $|m_n|<0.36$. Indeed $|\lambda|<77000$, $r(u)<4\cdot10^{-7}$ for $u\ge50$ and $I(B)<7\cdot10^{-7}$. The last two estimates follow from monotonicity and $e>19/7$. The continuous mean has modulus at most $2/((18831/10^9)T)\le0.354027$, and the arithmetic error is less than $2\cdot10^{-7}$. The finite certificate fixes the range of integer vectors covered by this conclusion.
## Two-query information after native reversal resets {#ou-native-reversal-two-query-risk}

`MODEL / ARGUED` Take the [native bilateral gate](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query) $H_{a,b}(q)=u_aq\bar u_b$, where $u_a=(1+a_1i+a_2j+a_3k)/2$ and $a,b\in\{\pm1\}^3$. Choose its hidden bit pair $s=(\prod_j a_j,\prod_j b_j)$ uniformly and then choose an initial gate uniformly within its sixteen-member block. Make exactly two ordinary gate-channel calls with a known number $r\ge0$ of [native reversal resets](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversed-history-parity-memory) between them. Given the current gate, each reset is independent of the query apparatus, with no reset labels supplied. Allow arbitrary coherent reference memory, intermediate operations and feedback. The optimal probability of correctly guessing **both** bits is

$$
S_r=\frac14+\frac34\,5^{-r}.
$$

This is also the maximum worst-block success probability. Zero, one and two intervening resets give success probabilities $1,2/5,7/25$, respectively.

### Upper bound for arbitrary strategies

In each block let $D_{gh}=1/16$ and $P=(I+K\otimes K)/10$, where $K$ is the four-vertex complete-graph adjacency matrix. Its eigenvalues are $1,1/5,-1/5$ with the constants spanning the eigenspace at $1$. Consequently

$$
P^r=\begin{cases}
(1-5^{-r})D+5^{-r}I,&r\text{ even},\\
(1-5^{-(r-1)})D+5^{-(r-1)}P,&r\text{ odd}.
\end{cases}
$$

For any fixed query strategy let $f_s(g,h)\in[0,1]$ be the probability of guessing pair $s$ when the calls apply specified gates $g,h$, including all internal randomness and intermediate measurements. Its conditional success is the average of $f_s$ under the initial uniform law and the transition kernel. It is affine in the kernel. Under $D$ the gates at the two calls are independently uniform in the same hidden block. Each block averages to the same completely depolarizing channel even with a reference. Hence every strategy's report law is independent of $s$, giving equal-prior success $1/4$. Under $I$ success is at most one, and [two entangled payloads attain one](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads). Thus the even branch gives the stated optimum.

For one reset, $P_{gh}\le(8/5)D_{gh}$ since each of the ten allowed next gates has probability $1/10$. Nonnegativity of $f_s$ bounds the equal-prior success for $P$ by $(8/5)(1/4)=2/5$. The odd branch now gives the upper bound $S_r$. This argument includes adaptive strategies of any finite memory size.

### Attainment by two payloads

Set $B=\{1,i,j,k\}$ and $K_{x,y}(q)=xq\bar y$. Prepare the real unit state $\operatorname{vec}(K_{i,i})/2$ on two four-dimensional payloads. Retain one payload in memory until the second call. With vectorization ordered so that the second gate acts on the matrix's left, the joint output is

$$
\tfrac12\operatorname{vec}(H_{c,d}K_{i,i}H_{a,b}^{t})=
\tfrac12\operatorname{vec}(K_{u_ci\bar u_a,\,u_di\bar u_b}).
$$

Measure in the sixteen-vector orthonormal basis $\operatorname{vec}(K_{x,y})/2$, $x,y\in B$. Orthogonality follows from the bilateral trace identity $\operatorname{tr}(K_{x,y}^{t}K_{v,w})=4\langle x,v\rangle\langle y,w\rangle$.

For fixed $a$, the four $c$ of the same sign-product class give orthogonal one-sided rotors. Their quotients $u_c\bar u_a$ are signed coordinate units, with the identity at $c=a$. Nonidentical triples differ in two signs, so the quotient has real part zero. All its imaginary coordinates are multiples of $1/2$ by the product formula, and three such coordinates can have squared sum one only if exactly one has magnitude one. Right multiplication by $\bar u_a$ preserves orthogonality, so the three alternatives give distinct imaginary coordinate rays. The $i,j,k$ coordinates of $u_ai\bar u_a$ are $(0,(a_1a_2+a_3)/2,(a_1a_3-a_2)/2)$, giving a signed $j$ axis for sign product $+1$ and a signed $k$ axis for sign product $-1$. Thus $u_ci\bar u_a$ ranges over the four coordinate rays, with $c\ne a$ giving precisely the other three rays. The right factor follows the same calculation.

Call the unchanged-gate ray the target, $j$ for bit $+1$ and $k$ for bit $-1$. After one reset the measured pair is both targets with probability $1/10$, or one of the nine pairs with both coordinates nontarget, each with probability $1/10$. Assign $k,1$ to the guess $+1$ and $j,i$ to $-1$ on each side. For either true bit, exactly two of its three nontarget rays are assigned correctly. Exactly four of the ten possible pairs therefore give two correct guesses, with success $2/5$ in every block.

Under $D$, the four-ray calculation makes the sixteen measured pairs uniform. The odd-reset rule above and the even-reset rule that assigns $j$ to $+1$ and $k$ to $-1$ (assigning $1,i$ one bit each) both give success $1/4$ in every block. The appropriate rule for the known parity of $r$ attains $S_r$ in each block by the kernel identity. This proves the worst-block optimum as well. The two sign products persist exactly, while their optimal joint recovery advantage above uniform guessing decays as $5^{-r}$ across the two calls.

### Optimal recovery of one specified bit

For a single specified bit, say the left sign product, the optimal probability under the same two-call experiment is

$$
T_r=\frac12+\frac{3-(-1)^r}{4}\,5^{-r}.
$$

The two strategies needed for the joint and single-bit objectives can use different inputs. To bound the single-bit score after one reset, grant the observer a flag indicating which of the two branches occurred. With probability $1/10$ both sides stayed, giving success at most one. With probability $9/10$ both changed independently to one of their respective three other labels. In the changed branch keep the right-side gate law fixed and write the left-side transition as $(4D_1-I_1)/3$, where $D_1$ is uniform independent resampling among the four left labels and $I_1$ is retention. Under $D_1$ the left bit is hidden even when the right-side sequence is given to the observer. For each fixed right label $b$ the average channel of $q\mapsto u_aq\bar u_b$ is independent of the left bit: the four $u_a$ form an orthonormal basis of the same real four-dimensional space, and the gate matrix is linear in $u_a$. Expanding the channel average in any such basis gives the same sum of matrix products. Independent left resampling applies this argument at each of the two calls, even with feedback. Thus success for the substituted $D_1$ experiment is $1/2$. Success under the substituted $I_1$ experiment is nonnegative, so affinity in the left transition bounds success for the changed branch by $(4(1/2)-0)/3=2/3$. The one-reset score is at most $1/10+(9/10)(2/3)=7/10$.

To attain this bound prepare $\operatorname{vec}(K_{i,1})/2$ in place of $\operatorname{vec}(K_{i,i})/2$ and measure in the same sixteen-vector basis. The right report is the ray of $u_d\bar u_b$, which is $1$ exactly when $d=b$ and imaginary otherwise. It reveals the branch perfectly. The left report is still the target when the gate stayed and is uniform on its three nontarget rays when both changed. For the stayed branch assign $j$ to $+1$ and $k$ to $-1$. For the changed branch use the reversed assignment $k,1$ to $+1$ and $j,i$ to $-1$. The conditional success is one in the first branch and $2/3$ in the second for either true bit. With independent draws the left report is uniform, independently of the right report, and balanced assignments (including $1,i$ in the stayed branch) give $1/2$. With retained gates this scheme is exact. Substitution in the two branches of the kernel identity yields $T_r$ at every $r$, including zero, and also attains it in each parity block.

## Hidden reset counts and the complete two-query spectrum {#ou-native-reversal-spectral-mixtures}

`MODEL / ARGUED` In the preceding two-call experiment, let $R$ be a nonnegative integer-valued random variable with any known probability law, sampled in advance independently of the parity pair, initial gate, reset transition randomness and apparatus. The observer need not know its realized value. Define the two spectral moments

$$
x=\mathbb E[5^{-R}],\qquad y=\mathbb E[(-1/5)^R].
$$

The optimal equal-prior probabilities of guessing both bits and of guessing a specified bit are respectively

$$
S=\frac14+\frac34x,\qquad T=\frac12+\frac{3x-y}{4}.
$$

Revealing $R$ cannot improve these scores. Indeed, conditioning on $R$ bounds them by the averages of the fixed-count optima. For the joint score, retain the two-payload input $\operatorname{vec}(K_{i,i})/2$. When both measured rays lie in $\{j,k\}$, assign each its corresponding bit. When exactly one lies in $\{j,k\}$, reverse the bit assigned to that ray and guess the other bit fairly. When neither does, guess both fairly and independently. With retained gates this reads both bits exactly. For one reset, the target-target outcome contributes $1/10$ to success. Among the nine pairs of nontarget rays, one has both rays in $\{j,k\}$ and gives an incorrect answer, four have exactly one such ray and succeed with conditional probability $1/2$, and four have neither and succeed with probability $1/4$. This gives $1/10+2/10+1/10=2/5$. The independent uniform channel draws again give $1/4$ in each block. Thus one rule simultaneously attains all fixed-count bounds in every block. For the specified-bit score, the right-side marker in the preceding construction already reads the stay/change branch, and the same rule works at $I,P,D$. Both rules therefore attain the conditional-average bounds even if the count is hidden.

### A sufficient classical measurement for arbitrary two-query strategies

Introduce $A=\mathbf 1\mathbf 1^t/4$ and $C=I_4-A$ on the four labels of either sign class. The block transition matrix, averaged over $R$, is

$$
Q=A\otimes A+xC\otimes C+y(A\otimes C+C\otimes A).
$$

For each fixed initial gate, let $L$ count the sides on which its successor differs, so $L\in\{0,1,2\}$. The numbers of successors with these three values are $1,6,9$. The entry of $Q$ at each such successor is respectively $(1+9x+6y)/16$, $(1-3x+2y)/16$, and $(1+x-2y)/16$. Consequently the law of $L$ is

$$
q(x,y)=\frac1{16}(1+9x+6y,\ 6(1-3x+2y),\ 9(1+x-2y)).
$$

Conditional on the initial gate and $L$, the successor is uniform over its corresponding class. The law of the initial gate and hidden parity pair is independent of $L$ and of the reset-count law, provided the two candidate experiments have the same prior and uniform initialization within each block. Thus one may generate their entire gate sequence from $L$ by a common randomized map. For comparison of any two reset-count laws, every strategy's record is a further common randomized map of that sequence. Its total variation distance is bounded by the total variation of $q$ under the two candidates.

This bound is sharp for every pair of reset laws, without knowing the hidden parity. Prepare $\operatorname{vec}(K_{1,1})/2$ on the two payloads and measure the displaced coordinate rays. The two factors of the measured ray are those of $u_c\bar u_a$ and $u_d\bar u_b$. By the earlier quotient calculation, each is the ray of $1$ exactly when the corresponding label is unchanged. Counting the nonidentity rays reads $L$ exactly. In particular the maximum total variation distance over all two-call strategies is

$$
\frac{|9\Delta x+6\Delta y|+6|-3\Delta x+2\Delta y|+9|\Delta x-2\Delta y|}{32}.
$$

With equal prior probabilities for the two laws, the optimal binary decision has success one half plus half this distance. The TV expression vanishes exactly when $\Delta x=\Delta y=0$, so the two moments are complete invariants for two-call observations of the reset-law experiment. For repeated independent trials, the same measurement gives the full sufficient statistic on each trial: the change-count distribution can simulate the observed transcript of any other strategy for any fixed sequence of measured $L$ values by the common conditional gate law. The optimum scores above also recover $x=4(S-1/4)/3$ and $y=3x-4(T-1/2)$. Alternatively, the measured probabilities $q_0,q_1$ give $x=(8q_0-4q_1+1)/9$ and $y=(4q_0+2q_1-1)/3$ after solving the two linear equations.

### Exactly realizable spectra

Put $a=(x+y)/2$, $b=(x-y)/2$. These are the respective weighted masses of even and odd counts. The feasible region is the triangle

$$
a\ge0,\qquad b\ge0,\qquad a+5b\le1,
$$

with its origin removed. Each finite even count contributes at most one to its weighted mass, and each odd count contributes at most $1/5$, proving necessity. Since $5^{-R}>0$ almost surely, $a+b>0$. For sufficiency, along the even axis all values $0<a\le1$ are convex combinations of two adjacent terms of $1,5^{-2},5^{-4},\ldots$. Along the odd axis use $5^{-1},5^{-3},\ldots$. For $a,b>0$, put probability $a$ on count zero and probability $1-a$ on odd counts. The required conditional odd moment $b/(1-a)$ is in $(0,1/5]$, so two adjacent odd counts suffice. Thus every feasible spectrum has a representative on at most three counts. Equality $a+5b=1$ holds exactly when all mass lies on counts zero and one. The missing vertex $(0,0)$ belongs to the closure and corresponds to the independently redrawn gate experiment. The two-call process cannot generally resolve the full distribution inside one equivalence class.

### Two positive spectral readouts at the classical zeros

Repeat the hidden-count reset experiment for $n$ epochs, with independent counts of the same law in each epoch and the same block kept throughout. Query only the initial and terminal gates. The averaged intervening kernel is $Q^n$, with nonconstant eigenvalues $x^n,y^n$. By the preceding optimal scores, the normalized joint and single-bit success excesses are $j_n=x^n$ and $h_n=(3/2)x^n-(1/2)y^n$ for $n\ge0$. Except for the no-reset law $R=0$ almost surely, $0<x<1$ and $|y|\le x$. Write $K_t(\theta)=(1-t^2)/(1-2t\cos\theta+t^2)$. The symmetric Fourier series of the two excess sequences give

$$
W_J=K_x,\qquad W_T=\tfrac32K_x-\tfrac12K_y.
$$

Both kernels have circle mean one and are strictly positive. To see the latter property for $W_T$, the feasible triangle gives $y\le x$ and $3x-2y\le1$. The ratio $K_x/K_y$ is nondecreasing in $\cos\theta$ since $x/(1+x^2)\ge y/(1+y^2)$ on $(-1,1)$. Its minimum occurs at $\theta=\pi$ and is $(1-x)(1+y)/[(1+x)(1-y)]$. This is greater than $1/3$ because

$$
1-2x+2y-xy\ \ge\ \tfrac32x(1-x)>0.
$$

The return probability of $Q^n$ at any fixed initial gate is $(1+9x^n+6y^n)/16$. Subtracting $1/16$ and normalizing by the initial excess $15/16$ yields the Fourier kernel $(3K_x+2K_y)/5=(9W_J-4W_T)/5$. For $R=1$ this is exactly the [normalized native return kernel](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversal-return-landau-law).

Under the [frozen classical RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), fix a prime $p$ and put $u=x/\sqrt p$, $v=y/\sqrt p$. For a kernel $W$ let its scaled drift be

$$
d_p(W)=-\frac{\pi}{\log p}\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(W(\gamma\log p)-1),
$$

where the positive zero ordinates are counted with multiplicity. Then

$$
d_p(W_J)=\frac{u}{1-u},\qquad d_p(W_T)=\frac32\frac{u}{1-u}-\frac12\frac{v}{1-v}.
$$

To take these limits, truncate the Fourier sums at $L=\lceil 2\log\log Y/(-\log x)\rceil$. Both coefficient sequences have magnitudes bounded by $2x^n$, so the centered tail after division by $Y$ is $O_x(x^L\log Y)=o(1)$ from $N(Y)=O(Y\log Y)$. For each retained frequency $p^n$ the height-normalized cosine main term is $-\log(p)/(2\pi p^{n/2})$. Gonek's uniform Landau estimate used for the native return kernel gives a total error tending to zero since $p^L$ is bounded by a fixed power of $\log Y$. Summing the geometric series gives the two drifts. In particular, for $R=1$ one has $u=1/(5\sqrt p)$, $v=-u$, so the two drifts reduce to $u/(1-u)$ and $u(2+u)/(1-u^2)$.

Writing $d_J=d_p(W_J)$ and $d_T=d_p(W_T)$, the two limits at a single prime recover the full two-query spectrum by

$$
x=\sqrt p\,\frac{d_J}{1+d_J},\qquad y=\sqrt p\,\frac{3d_J-2d_T}{1+3d_J-2d_T}.
$$

This inversion remains well-conditioned throughout the mixing region for fixed $p$. The map $z\mapsto \sqrt p\, z/(1+z)$ has derivative at most $\sqrt p(1+1/\sqrt p)^2$ on $[-1/(1+\sqrt p),1/(\sqrt p-1)]$, the possible range of either normalized drift $u/(1-u)$ or $v/(1-v)$. Both spectra can therefore be recovered stably from the ideal limiting readouts. At the excluded law $R=0$ almost surely the sequence is constant, giving a unit point mass at zero angle in place of the two mean-one densities. The independently resampled closure point $x=y=0$ gives constant kernels and zero drifts.

## The query hierarchy for one shared hidden reset count {#ou-native-shared-count-moment-hierarchy}

`MODEL / ARGUED` Draw one nonnegative integer $R$ in advance per trial as in [the hidden-count experiment](#ou-native-reversal-spectral-mixtures), and use this same count in every interval between $n$ ordinary gate-channel calls. Conditional on the realized $R$, evolve the gate by $P^R$ in each interval, independently given the current gate. The initial gate is uniform within its hidden parity block. Define

$$
M_k=\mathbb E[5^{-kR}],\qquad N_k=\mathbb E[(-1)^R5^{-kR}]\quad(k\ge1).
$$

Two laws of $R$ produce identical output statistics for every $n$-call strategy, including coherent memory and adaptive interventions, if and only if their $M_k,N_k$ agree for $1\le k\le n-1$. The criterion includes the one-call case with an empty set of moments. The class of indistinguishable laws strictly decreases with each additional call. All orders together determine the entire law.

### Upper bound and exact moment readouts

For a specified history of $n$ gates in one block, its probability is the initial uniform probability times $n-1$ transition entries. Each entry of $P^R$ is affine in $X=5^{-R}$ and $Y=(-1)^RX$. Their product is a polynomial in $X,Y$ of degree at most $n-1$. Every monomial $X^iY^j$ equals $5^{-(i+j)R}$ times $(-1)^{jR}$. Averaging the history probability therefore requires only the listed moments and normalization. Any strategy's conditional output law given the history is independent of the candidate count law, so matching moments suffice for operational equivalence even with adaptive queries.

For necessity, use $n$ independent maximally entangled label inputs. The joint outputs are $v_{a_1b_1},\ldots,v_{a_nb_n}$. As in the [one-use parity experiment](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query), their fixed isometry to $u_{a_j}\otimes u_{b_j}$ separates the left and right factors. Within each side of the hidden block the label states form an orthonormal basis. For any selected set of adjacent edges on the left factor path, divide it into contiguous runs. Permute the factors of each run by the full cyclic permutation of its incident slots. The expectation of that permutation on the product state equals the product of the inner products around each cycle. It is one exactly when every selected adjacent pair has the same left label, and zero otherwise. Apply an independent permutation for any selected set of right edges. The expectation of the tensor product of these two permutations gives the probability of all specified equalities. Although a permutation need not be Hermitian, its Hermitian part has the same real expectation and is an observable with spectrum in $[-1,1]$.

For each edge let $E$ be its left-label equality indicator and $F$ its right-label equality indicator. Conditional on $R$, each row of the transition matrix has the same equality-category probabilities. Thus the pairs $(E,F)$ across edges are independent given $R$. The means of $E,F$ each equal $(1+3Y)/4$, and the mean of $EF$ equals $(1+9X+6Y)/16$. The linear scores

$$
\xi=\frac{(4E-1)(4F-1)}9,\qquad \eta=\frac{4E-1}3
$$

have respective conditional means $X,Y$. By expanding any product of these scores on distinct edges, the expectation becomes a linear combination of probabilities of the equality events just measured by permutations. Hence with $k+1$ calls the products of $k$ scores $\xi$ on successive edges and of $k-1$ scores $\xi$ followed by one $\eta$ give exactly $M_k$ and $N_k$. This is a family of expectation measurements on separately repeated trials. All observables and reference inputs are independent of the hidden parity block and count law. If a listed moment differs, one of these bounded observable expectations differs, and some allowed output statistics differ.

### Strictness and recovery of the count law

Fix $n\ge1$. Use the $n+1$ distinct nodes $t_j=5^{-2j}$ for $0\le j\le n$ and coefficients $w_j=1/\prod_{i\ne j}(t_j-t_i)$. Lagrange interpolation of the monomials $t^k$ and comparison of leading coefficients shows

$$
\sum_{j=0}^n w_j t_j^k=0\quad(0\le k<n),\qquad \sum_{j=0}^n w_j t_j^n=1.
$$

The positive and negative coefficients have the same nonzero total magnitude by the constant identity. Normalize each sign part by this total and use the resulting probabilities on the even counts $2j$. The two distributions have disjoint supports. Their unsigned and signed moments coincide through order $n-1$ because all counts are even, but their order-$n$ moments differ. They are indistinguishable with $n$ calls and distinguishable with $n+1$. Their combined support of $n+1$ nodes is minimal for such a pair: on at most $n$ distinct nodes, the ordinary Vandermonde matrix of orders $0,\ldots,n-1$ has full column rank, so matching unsigned moments forces identical masses. No finite number of calls fixes the unrestricted distribution in general.

For the full sequence, put $\mu_r=\Pr(R=r)$. The unsigned moments alone determine each probability successively by

$$
\mu_r=\lim_{k\to\infty}5^{kr}\left(M_k-\sum_{j<r}\mu_j5^{-kj}\right)\qquad (r\ge0).
$$

Indeed the expression before the limit equals $\mu_r+\sum_{j>r}\mu_j5^{-k(j-r)}$, with the tail bounded by $5^{-k}$. If the lower masses in this formula are already known, a finite moment of order $k$ gives an upper estimate with this same exact error bound. The formula proves uniqueness for every probability law on the nonnegative integers.

If it is known that $R\le B$ almost surely for an integer $B\ge1$, then exactly $1+\lceil B/2\rceil$ calls are necessary and sufficient to identify every such law at population level. To prove it, let $d$ be the largest measured moment order. The even and odd parts of every moment are $(M_k+N_k)/2$ and $(M_k-N_k)/2$. At $B=2m$, there are $m+1$ even nodes and $m$ odd nodes. Orders $1,\ldots,m$ determine the odd masses by an invertible Vandermonde matrix with nonzero nodes. Normalization then gives the even mass at order zero, and orders $0,\ldots,m$ determine the even masses. At $B=2m+1$, each parity has $m+1$ nodes and orders $1,\ldots,m+1$ separately determine all masses. For necessity the largest order strictly below the claimed threshold gives at most $1+2d$ independent linear equations including normalization in $B+1$ coordinates. Since $1+2d<B+1$, there is a nonzero real null direction. Perturb the uniform law on all $B+1$ counts by small opposite multiples of that direction to obtain two distinct valid laws with identical moments. The equivalence theorem makes them indistinguishable at that call count. The case $B=0$ consists of a single known law.

If the observed moments must also certify the bound $R\le B$ against all unrestricted count laws, the sharp uniform threshold is $2+\lfloor B/2\rfloor$ calls, including $B=0$. For each parity $\sigma\in\{+1,-1\}$ define $f_\sigma(t)=\prod_{0\le r\le B,\,(-1)^r=\sigma}(1-5^rt)$, with an empty product equal to one. On its own parity grid $t=5^{-r}$, the polynomial vanishes through $B$ and is strictly positive above $B$. Both polynomials have constant coefficient one, and their maximum degree is $1+\lfloor B/2\rfloor$. Their joint parity-weighted expectation is therefore determined by normalization and the measured moments through this degree. A zero expectation forces the bound. The preceding Vandermonde inversion then determines the law within the bound. For odd $B$ the earlier lower bound already proves necessity. For even $B=2m$, take a positive law on $0,2,\ldots,2m$ and add the node $2m+2$. The Lagrange null direction on these $m+2$ even nodes preserves all moments through $m$. Choose its sign to add positive mass at the new node and scale it sufficiently small to preserve positivity at the old nodes. The resulting unrestricted law passes all tests with $m+1$ calls yet violates the bound. This proves necessity also for even $B$, including zero.

### Distinguishing shared from independent counts on a prime clock

When the observer queries only the initial and terminal gates across $k$ intervals, the normalized optimal joint score for shared $R$ is $M_k$, whereas independent counts of the same law at each interval give $M_1^k$. The corresponding endpoint kernels are $\mathbb E[P^{kR}]$ and $(\mathbb E[P^R])^k$. These scores use two endpoints even when intermediate calls are made and their outputs discarded. For recovery using all intermediate outputs, see [successive reversal calls](appendix-g-finite-trigram-channel-moments.md#ou-native-three-call-parity-recovery). In particular $M_2-M_1^2=\operatorname{Var}(5^{-R})$, so three calls distinguish their exact population statistics whenever the count law is nonconstant. For any fixed damping $\lambda\in(0,1)$, the corresponding positive mean-one spectral densities are

$$
W_{\rm shared}(\theta)=\mathbb E[K_{\lambda 5^{-R}}(\theta)],\qquad W_{\rm independent}(\theta)=K_{\lambda M_1}(\theta).
$$

Their symmetric Fourier coefficients at positive order $k$ are $\lambda^kM_k$ and $(\lambda M_1)^k$. The damping is fixed before sampling and makes these densities finite even if $\Pr(R=0)>0$. The [same uniform Landau argument](#ou-native-reversal-spectral-mixtures) applies since both coefficient sequences are bounded by $\lambda^k$, using a logarithmic cutoff with $-\log\lambda$ in its denominator. For a fixed prime $p$, set $s=\lambda/\sqrt p$ and $F(t)=t/(1-t)$. The scaled drifts under the frozen classical RH are

$$
d_p(W_{\rm shared})=\mathbb E[F(s5^{-R})],\qquad d_p(W_{\rm independent})=F(sM_1).
$$

Here $F''(t)=2/(1-t)^3>0$ for $0\le t<1$. Strict Jensen inequality gives a positive drift gap exactly when $R$ is nonconstant. The shared drift at every prime is the value of the analytic series $\sum_{k\ge1}M_k z^k$ at $z=\lambda/\sqrt p$. If two count laws agree at infinitely many distinct primes, these arguments have limit zero inside the unit disk, so the analytic identity theorem gives equality of all $M_k$. The preceding recovery formula then identifies the entire law. Thus the full prime-clock drift data of this prescribed kernel distinguish all shared count laws. The result uses fixed positive damping and population-limit readings.
