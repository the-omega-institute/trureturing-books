# TFT Prime-Phase Budgets and Sharp Adaptive Risk {#ou-tft-phase-information-cost}

`MODEL / ARGUED` The [growing-prime parity calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) increases the signal of a complete TFT call by evaluating more prime phases. What error can a fixed total budget achieve if each declared prime coordinate costs one unit? A fixed finite prime set determines the optimal efficiency, and classical adaptation and early stopping cannot improve its asymptotic constant. We give the complete written argument below; these model-internal deductions are not formalized in this book.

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

The finite set $E_T$ has Haar measure zero. Thus $f_T$ has zero Haar mean and $0\le f_T\le1$, yet $\mu_T(f_T)=1$. In the same parity preparation, one single-phase call then distinguishes the hypotheses perfectly. This falsifies an unrestricted extension of this page's $\Theta(\log^2T)$ phase-cost law to all such Borel functions. It also shows why a Haar almost-everywhere equivalence class alone does not determine a zero-sampling mean.

The budget throughout this page is a pathwise upper bound. Stopping with only an expected-cost constraint is a separate model. Zero draws, phase precision, Fejér offsets, score computation, hidden control, and gate operations also require separate prices; the sharp constant here counts one evaluation per declared prime coordinate.
