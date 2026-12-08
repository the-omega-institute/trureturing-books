# K.1 Actual counting distributions and phase sampling {#sec-ch15-s04-s01-phase-sampling}

::: {.corollary #cor-finite-poisson-period title="Finite Poisson Summation over an Additive Subgroup of ZMod m" lean="D5/S3/Fourier/FinitePoisson.finite_poisson_summation"}
Let $m > 0$ be a positive integer, let $H \le \mathbb{Z}/m\mathbb{Z}$ be an additive subgroup, and let $f : \mathbb{Z}/m\mathbb{Z} \to \mathbb{C}$ be any complex-valued function. Then its sum over $H$ equals the scaled sum of its unnormalized discrete Fourier transform $\widehat{f}$ over the annihilator $H^\perp = \mathrm{annihilator}(H)$:

$$
\sum_{h \in H} f(h) = \frac{|H|}{m} \cdot \sum_{k \in H^\perp} \widehat{f}(k).
$$
:::

::: proof
Expanding the discrete Fourier transform on the right-hand side and interchanging the finite sums over $k \in H^\perp$ and $x \in \mathbb{Z}/m\mathbb{Z}$ yields $\sum_{x} f(x) \sum_{k \in H^\perp} \chi_{-k}(x)$. Since negation $k \mapsto -k$ is a bijection on $H^\perp$, [@prop-finite-character-cancellation] reduces the inner sum to $|H^\perp|$ for $x \in H$ and $0$ for $x \notin H$. Multiplying by $|H|/m$ and applying the cyclic cardinality identity $|H| \cdot |H^\perp| = m$ cancels the prefactor to $1$, leaving $\sum_{h \in H} f(h)$. The full proof is checked by the Lean kernel.
:::


In the example with $m = 32$ and period $r = 8$, the comb of positions $H = \{0, 8, 16, 24\}$ has only $4$ cells, while the annihilator $H^\perp = \{0, 4, 8, \dots, 28\}$ has $8$ frequencies, spaced $m/r = 4$ apart.

::: {.remark #rem-shor-divisibility-boundary-literature title="Boundaries between finite Poisson summation, conditional candidates, and the full Shor algorithm"}
**Scope.** To connect [@cor-finite-poisson-period] to Shor's algorithm, first distinguish two boundaries, then derive the counting-register distribution from the actual input when the period need not divide the register size. The exact marginal, normalization, and pointwise bound are stated next with their frozen declarations; the derivation below explains those statements, while the full algorithmic claims remain in [@rem-grover-qft-shor-literature].

1. **Finite Poisson summation is not the full Shor factoring theorem**: [@cor-finite-poisson-period] is an algebraic identity on $\mathrm{ZMod}\,m$, not a formalization of Shor's full success probability, continued-fraction recovery theorem, or polynomial gate complexity. Conditional candidate membership is supplied separately by [@thm-shor-nearest-candidate] and [@thm-shor-coprime-candidate]; below, combining these with the actual marginal gives a single-run lower bound for the event that the candidate list contains the true order when $N^2\le Q$. The full algorithmic boundaries remain in [@rem-grover-qft-shor-literature].
2. **Exact divisibility ($r \mid Q$) versus general non-divisibility ($r \nmid Q$)**: When $r \mid Q$, a complete periodic comb is a coset of a subgroup of $\mathrm{ZMod}\,Q$, so non-resonant frequencies vanish **exactly** by [@prop-finite-character-cancellation]. When $r \nmid Q$, the comb cut off at the register boundary does not support this use of the subgroup identity. One must calculate a finite geometric sum. After obtaining a probability bound near a peak, passing from a frequency approximation to candidates remains a separate number-theoretic task; the conditional theorems below settle its membership component. Combining them with the actual phase mixture then bounds the single-run event that the candidate list contains the true order. This leaves the literature boundary for concentration of a conditioned comb unchanged.

:::

::: {.theorem #thm-shor-qpe-probability-mixture title="Actual-input Shor counting marginal" lean="D5/S3/Quantum/ShorCountingMarginal.shor_qpe_probability_mixture"}
For every parameter record $c$ (with modulus at least $2$, a coprime natural base, target width whose dimension $D=2^{\mathrm{width}}$ contains the modulus, and period $r=\operatorname{orderOf}(a:\mathrm{ZMod}\,N)>0$), every control width $n\in\mathbb N$, and every $y\in\mathrm{Fin}(2^n)$,

$$
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,y\right)
=\frac{1}{r}\sum_{s\in\mathrm{Fin}\,r}
\operatorname{probability}\!\left(2^n,\frac{s.\operatorname{val}}{r},y\right).
$$

Here $\operatorname{normSquared}$ sums the squared moduli over every one of the $D$ physical target coordinates. The input is the record's computational basis vector at coordinate $1$; the equality gives the marginal probability of the specified counting outcome after summing over the entire work register.
:::

::: proof
The frozen declaration expands the actual basis input into the orthonormal Fourier eigenstates of its modular orbit, applies the controlled powers and inverse Fourier transform, and uses orthogonality to remove the cross terms. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-shor-distribution-normalized title="Normalization of the actual Shor counting marginal" lean="D5/S3/Quantum/ShorCountingMarginal.shor_distribution_normalized"}
For every parameter record $c$, writing $r=c.\operatorname{period}$, and every $n\in\mathbb N$,

$$
\sum_{y\in\mathrm{Fin}(2^n)}
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,y\right)=1.
$$

This includes the edge case $n=0$, where the control register has the single outcome $y=0$.
:::

::: proof
Summing the actual-input mixture over all counting outcomes invokes the normalized arbitrary-phase kernels; the period factor cancels because the period is positive. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-shor-mixture-peak-lower-bound title="Pointwise nearest-grid lower bound for the actual marginal" lean="D5/S3/Quantum/ShorCountingMarginal.shor_mixture_peak_lower_bound"}
For every parameter record $c$, writing $r=c.\operatorname{period}$, every $n\in\mathbb N$, every $s\in\mathrm{Fin}\,r$, and every $b\in\mathrm{Fin}(2^n)$, assume

$$
\operatorname{Nearest}\!\left(2^n,\frac{s.\operatorname{val}}{r},b\right).
$$

By definition, this assumption means

$$
\exists z\in\mathbb Z,\ \left|\frac{s.\operatorname{val}}{r}-\frac{b.\operatorname{val}}{2^n}-z\right|\le\frac{1}{2\cdot2^n}.
$$

Then

$$
\frac{1}{r}\,\frac{4}{\pi^2}
\le
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,b\right).
$$

This is a pointwise statement for the selected phase and grid label; distinct phases may select the same label, so it is not an aggregate-event probability.
:::

::: proof
The arbitrary-phase bound supplies $4/\pi^2$ for the selected eigenphase. The actual mixture has weight $1/r$ for that component, and all other squared norms are nonnegative. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-qpe-arbitrary-phase-lower-bound title="Circular nearest-grid bound for one phase" lean="D5/S3/Quantum/ShorCountingMarginal.qpe_arbitrary_phase_lower_bound"}
For every $N\in\mathbb N$ with $0<N$, every real phase $\theta$, and every $b\in\mathrm{Fin}\,N$, assume

$$
\operatorname{Nearest}(N,\theta,b).
$$

By definition, this assumption means

$$
\exists z\in\mathbb Z,\ \left|\theta-\frac{b.\operatorname{val}}{N}-z\right|\le\frac{1}{2N}.
$$

We have

$$
\frac{4}{\pi^2}\le\operatorname{probability}(N,\theta,b).
$$

The integer shift makes this a circular condition, including both midpoint ties and the $0/1$ seam.
:::

::: proof
The proof shifts the phase by the supplied integer, evaluates the finite geometric sum, applies the sine bounds on the nearest interval, and squares the resulting $2/\pi$ amplitude estimate. The full proof is checked by the Lean kernel.
:::

A nearest-grid lower bound concerns one bar. Controlling the total weight outside a window requires summing the tail. In the inverse-Fourier convention, write

$$
\begin{aligned}
A_Q(\theta,j)&=\frac1Q\sum_{x=0}^{Q-1}e^{2\pi i x(\theta-j.\operatorname{val}/Q)},\\
p_Q(\theta,j)&=|A_Q(\theta,j)|^2=\operatorname{probability}(Q,\theta,j),\\
d_Q(\theta,j)&=\left\|\left(\theta-\frac{j.\operatorname{val}}Q:\mathbb R/\mathbb Z\right)\right\|.
\end{aligned}
$$

The last line is the circular distance after reducing the error modulo integers, with values in $[0,1/2]$. We use $\varepsilon$ for the radius to distinguish it from the label reflection $\rho$ below.

::: {.theorem #thm-qpe-circular-tail title="Circular-window tail for single-phase QPE" lean="D5/S3/Quantum/QPECircularTail.qpe_circular_tail_le"}
For every $n\in\mathbb N$, every real phase $\theta\in\mathbb R$, and every real radius $\varepsilon>0$, put $Q=2^n$. Then

$$
\sum_{\substack{j\in\mathrm{Fin}\,Q\\\varepsilon\le d_Q(\theta,j)}}p_Q(\theta,j)
\le\frac1{2Q\varepsilon}+\frac1{2(Q\varepsilon)^2}.
$$

The bad event includes labels at distance exactly $\varepsilon$. The phase need not lie in $[0,1)$, and no nearest-grid, order, or coprimality hypothesis is required.
:::

::: proof
Subtract a nearest integer from each error to obtain absolute value at most $1/2$. The geometric sum and a sine lower bound give $|A_Q(\theta,j)|\le1/(2Qd_Q(\theta,j))$ at positive distance. Lift the labels to integers; reduction modulo $Q$ proves that the lifts are distinct. Squaring and summing reduces the estimate to a finite reciprocal-square tail on each side of the center. Retain each side's first term and bound the rest by a telescoping sum of reciprocal differences, yielding the stated constants. The full proof is checked by the Lean kernel.
:::

Combining the tail with [normalization of the single-phase kernel](lean:D5/S3/Quantum/ShorCountingMarginal.qpe_probability_normalized), partition all labels into the bad event and its strict good window to obtain the direct consequence

$$
\sum_{\substack{j\in\mathrm{Fin}\,Q\\d_Q(\theta,j)<\varepsilon}}p_Q(\theta,j)
\ge1-\frac1{2Q\varepsilon}-\frac1{2(Q\varepsilon)^2}.
$$

This applies the cited tail and normalization, without introducing another frozen declaration. The good-window inequality is strict: equality with the radius belongs to the bad event. At $Q=128$ and $\varepsilon=1/16$, $Q\varepsilon=8$, the tail bound is $1/16+1/128=9/128$, and the strict good window has mass at least $119/128$, for every real phase. The theorem includes $n=0$, negative phases, integer shifts, the $0/1$ seam, and midpoint ties. When $\varepsilon>1/2$, the bad event is empty. A bound larger than $1$ merely means that this estimate is loose at that scale.

The supplied proof comes from QudeLeap Team's [Lean-QuantumAlg, fixed revision](https://github.com/QudeLeap/Lean-QuantumAlg/tree/971dc8be8a153a116b6d7cd748f984d545861b00), retaining its attribution and Apache 2.0 license. The single-shot estimate appears in Lin Lin, *Lecture Notes on Quantum Algorithms for Scientific Computation*, [arXiv:2201.08309v1](https://arxiv.org/abs/2201.08309v1), §3.5, equations (3.48)–(3.50). This sums only the existing inverse-Fourier single-phase kernel. The candidate-event bound below instead combines the actual mixture, the nearest-grid estimate, and number-theoretic recovery. The tail bound alone supplies no concentration result for every conditioned comb, repeated-sampling law, or factor-extraction guarantee. With a positive final $\mathcal F_+$, first reflect the label by $\rho(k)=(-k)\bmod Q$, as below, before using the same phase.

::: {.remark #rem-shor-actual-input-marginal title="Actual-input setup, sign reflection, and a non-divisible example"}
The four frozen theorems above are already checked in full by the Lean kernel for the actual input $|1\rangle$; here we record the underlying physical setup, the sign reflection between $\mathcal F_+$ and $\mathcal F_-$, and a small non-divisible worked example. Conditional continued-fraction recovery follows in [@thm-shor-nearest-candidate] and [@thm-shor-coprime-candidate], while the full algorithmic boundaries remain in [@rem-grover-qft-shor-literature].

**Actual input and modular-orbit decomposition.** Let $N\ge 2$, $\gcd(a,N)=1$, work-register dimension $D=2^w\ge N$, and counting capacity $Q=2^n$ ($n\in\mathbb N$, including $n=0$). The padded modular permutation $\pi_a(t)=at\bmod N$ ($t<N$) and $\pi_a(t)=t$ ($N\le t<D$) induces $U_a|t\rangle=|\pi_a(t)\rangle$. The circuit starts in $|1\rangle=|t_0\rangle$ without prior knowledge of $r=\operatorname{orderOf}(a:\mathbb Z/N\mathbb Z)>0$ or preparation of an unknown eigenstate. On the length-$r$ modular cycle $t_j=a^j\bmod N$, the normalized Fourier vectors

$$
|u_s\rangle=\frac{1}{\sqrt r}\sum_{j=0}^{r-1}e^{-2\pi i sj/r}|t_j\rangle\quad(0\le s<r),
\qquad
U_a|u_s\rangle=e^{+2\pi i s/r}|u_s\rangle,
\qquad
|1\rangle=\frac{1}{\sqrt r}\sum_{s=0}^{r-1}|u_s\rangle
$$

give a coherent pure-state decomposition of $|1\rangle$ (spanning only the orbit subspace, not claimed to be an eigenbasis of the full $D$-dimensional work space). Uniform counting preparation and controlled powers yield $|\Psi_{\mathrm{pre}}\rangle = Q^{-1/2}\sum_{x=0}^{Q-1}|x\rangle|a^x\bmod N\rangle$. Under the inverse Fourier transform $\mathcal F_-=\mathcal F_+^{-1}$ (matrix elements $Q^{-1/2}e^{-2\pi i kx/Q}$, combining with uniform preparation into the factor $1/Q$), the work vector and unconditional marginal probability at outcome $k$ are

$$
v_-(k)=\frac{1}{\sqrt r}\sum_{s=0}^{r-1}A_Q(s/r,k)|u_s\rangle,
\qquad
P_-(k)=\sum_{t=0}^{D-1}|v_-(k)(t)|^2=\frac{1}{r}\sum_{s=0}^{r-1}p_Q(s/r,k).
$$

Coordinates outside the orbit, including padding, have zero amplitude, and the uniform weight $1/r$ arises from orbit-eigenstate orthogonality rather than a comb conditioned on a single work outcome; both this expansion and $\sum_k P_-(k)=1$ hold without assuming $r\mid Q$, $Q>r^2$, or $n>0$ (covering the edge cases $n=0$ and $r=1$). Whenever $b$ satisfies the circular nearest-grid condition $|\frac{s}{r}-\frac{b}{Q}-z|\le\frac{1}{2Q}$, the finite geometric sum yields $|A_Q(s/r,b)|\ge\frac{2}{\pi}$, giving the pointwise bound $P_-(b)\ge\frac{4}{r\pi^2}$; because distinct phases $s$ may select the same $b$ (especially for $Q<r$), these pointwise bounds cannot simply be added as distinct measurement events.

**The chapter's positive-exponent convention reflects the output.** Write $\rho(k)=(-k)\bmod Q$ for the label-reflection involution under the least-nonnegative identification of $\mathrm{Fin}\,Q$ with $\mathbb Z/Q\mathbb Z$. Then the positive-exponent transform $\mathcal F_+$ and inverse transform $\mathcal F_-$ satisfy

$$
(\mathcal F_+f)(\rho(k))=(\mathcal F_-f)(k),
\qquad
v_+(\rho(k))=v_-(k),
\qquad
P_+(\rho(k))=P_-(k).
$$

Hence if the final transform uses this chapter's $\mathcal F_+$, an inverse-transform peak $k$ near $sQ/r$ moves to the reflected label $\rho(k)$ (with $P_+(\rho(b))\ge\frac{4}{r\pi^2}$); switching the Fourier sign cannot silently leave the peak label unchanged.

**A small non-divisible example: $N=7,a=2,D=8,Q=4,r=3$.** The modular cycle is $1,2,4$, and the state before the transform is

$$
|\Psi_{\mathrm{pre}}\rangle
=\frac12\bigl(|0\rangle|1\rangle+|1\rangle|2\rangle
+|2\rangle|4\rangle+|3\rangle|1\rangle\bigr).
$$

At $k=0$, $v_-(0)=(2|1\rangle+|2\rangle+|4\rangle)/4$, so the actual probability is $(4+1+1)/16=3/8$. The phase kernels also give $p_4(0,0)=1$ and $p_4(1/3,0)=p_4(2/3,0)=1/16$, whose uniform mixture is $(1+1/16+1/16)/3=3/8$. But conditioning on work outcome $2$ before the final Fourier transform leaves the counting state $|1\rangle$, giving probability $1/4$ at each of the four Fourier outcomes. Expanding every coordinate shows the full distinction:

| Counting label $k$ | Actual $P_-(k)$ | Conditional $P_-(k\mid t=2)$ |
| --- | --- | --- |
| $0$ | $3/8$ | $1/4$ |
| $1$ | $1/4$ | $1/4$ |
| $2$ | $1/8$ | $1/4$ |
| $3$ | $1/4$ | $1/4$ |

Work outcomes $1,2,4$ have probabilities $1/2,1/4,1/4$, respectively. Averaging their conditional distributions with these weights gives the actual marginal. Here $3\nmid4$ and $Q<r^2$, yet all the formulas above apply. This example makes no claim about continued-fraction recovery or integer factorization.

Suppose the counting register reports only the parity of $k$. Work outcome $1$ leaves the conditional counting state $(|0\rangle+|3\rangle)/\sqrt{2}$. After the inverse Fourier transform, the probabilities for $k=0,1,2,3$ are $1/2,1/4,0,1/4$. The even probabilities sum to $1/2$, and so do the odd probabilities. Work outcomes $2$ and $4$ each leave a single counting basis state, giving four equal Fourier probabilities and hence the same two parity probabilities. In this example, parity and the work outcome are independent.

Keep base 2 modulo 7, increase the counting space to eight positions, and report the counting outcome modulo 4. Residue zero collects counting outcomes 0 and 4. Work outcome 1 leaves an equal-amplitude superposition of exponents 0, 3, and 6. At Fourier position 0, their phases all have the same sign. At position 4, the signs are positive, negative, and positive. The squared moduli of the phase sums are 9 and 1. Dividing by the normalization factor 8×3 gives a total probability of 5/12. Work outcome 4 leaves only exponents 2 and 5. The squared moduli are 4 and 0, and dividing by 8×2 gives 1/4. The probability of this single residue differs by 1/6 between the two conditional distributions.

Each residue pairs two Fourier positions four apart. A cross term from an odd exponent difference changes sign between them and cancels. Exponents 2 and 5 therefore leave only diagonal terms, giving probability 1/4 to each residue. For exponents 0, 3, and 6, the cross term between 0 and 6 survives. It shifts the four residue probabilities by 1/6, 0, −1/6, and 0, respectively. The probability difference for an event is the sum of the differences for its residues. Only residue zero contributes a positive difference, so testing for zero attains the total variation distance of 1/6 between the two conditional distributions.

The frozen declarations above retain their upstream Apache 2.0 notice and source attribution. The literature basis for the surrounding algorithmic discussion is R. Cleve, A. Ekert, C. Macchiavello, and M. Mosca, *Quantum Algorithms Revisited*, [arXiv:quant-ph/9708016](https://arxiv.org/abs/quant-ph/9708016), §§5–6, Eqs. (5.2)–(5.4) and (6.1)–(6.4).

The results above establish the actual-input marginal, its normalization, and a pointwise nearest-grid lower bound. Below we add $N^2\le Q$, establish conditional candidate membership, and sum the same event within each phase component to obtain a single-run list-membership probability bound. An explicit independent-reset premise then yields an all-pairs least-common-multiple list-event bound for exactly two observations. Certification of each exact-order return, integer factorization, arbitrary correlated repetitions, and full gate complexity retain the boundaries in [@rem-grover-qft-shor-literature]. No guarantee for arbitrary non-power-of-two $Q$, every conditioned posterior comb, or hardware implementation follows here.
:::
