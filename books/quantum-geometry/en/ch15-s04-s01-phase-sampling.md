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

## Exact worst phases for the circular window

Define the inclusive tail and the folded offset by

$$
T_Q(\theta,\varepsilon)=\sum_{\varepsilon\le d_Q(\theta,j)}p_Q(\theta,j),
\qquad a=\operatorname{dist}(Q\theta,\mathbb Z)\in[0,1/2],
\qquad r=Q\varepsilon.
$$

The radius $r$ is measured in grid spacings. The offset $a$ identifies a phase up to grid translation and reflection. For each $a\in[0,1/2]$ the phase $\theta=a/Q$ realizes it. The [circular kernel formula](lean:D5/S3/Quantum/QPECircularTailThreshold.probability_circular_kernel) gives probability $1$ at $d_Q=0$, and at positive distance gives

$$
p_Q(\theta,j)=\left(\frac{\sin(\pi a)}{Q\sin(\pi d_Q(\theta,j))}\right)^2.
$$

::: {.theorem #thm-qpe-tail-full-mass title="Exact threshold for full tail mass" lean="D5/S3/Quantum/QPECircularTailThreshold.circularTail_eq_one_iff"}
For every $Q=2^n$ with $n\in\mathbb N$, and all real $\theta,\varepsilon$,

$$
T_Q(\theta,\varepsilon)=1\quad\Longleftrightarrow\quad r\le a.
$$
:::

::: proof
The minimum circular label distance in grid units is $a$. A nearest-integer lift of $Q\theta$ realizes this distance and gives a label of positive probability. If $r\le a$ every label enters the tail. If $r>a$ this positive-probability label is excluded, and normalization makes the remaining mass strictly smaller than one.
:::

Thus for $0<r\le1/2$ the maximum is one, attained precisely at offsets $a\ge r$. For $r\le0$ every phase has tail one.

For an even grid $Q=2M$, the [folding permutation](lean:D5/S3/Quantum/QPECircularTailThreshold.evenGrid_fold) orders the distances in grid units as

$$
a,\;1-a,\;1+a,\;2-a,\;2+a,\;\dots,\;(M-1)-a,\;(M-1)+a,\;M-a.
$$

For $M=1$ this list consists of $a,1-a$. Consecutive ranks tie at $a=0$ or $a=1/2$. Write $D_i(a)$ for rank $i$, starting at zero, and let $F_N(a)$ denote the probability mass after discarding the first $N$ ranks at phase $a/Q$. The [rank-sum formula](lean:D5/S3/Quantum/QPECircularTailThreshold.evenGridFixedTail_eq_kernel) sums the circular kernel over ranks $i\ge N$. The [inclusive count identity](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_eq_evenGridFixedTail) gives, for $M=2^k$,

$$
T_Q(\theta,\varepsilon)=F_{N(a,r)}(a),\qquad
N(a,r)=\#\{i:D_i(a)<r\}.
$$

The strict inequality in the count keeps every boundary label in the tail.

::: {.theorem #thm-qpe-fixed-count-monotonicity title="Strict increase at fixed excluded count" lean="D5/S3/Quantum/QPEFixedTailMonotonicity.evenGridFixedTail_strictMonoOn_and_continuousOn"}
For $Q=2^{k+1}$ and integers $1\le N<Q$, $F_N$ is continuous and strictly increasing on $[0,1/2]$.
:::

::: proof
The common probability numerator is $\sin^2(\pi a)$. For odd $N$, retained distances pair as $j-a,j+a$ with a final singleton $M-a$. Convexity of the reciprocal squared sine makes the denominator weights in each pair nondecreasing with $a$. For even $N$, the pairs are centered at half-integers. Put $b=\pi/Q$ and $t=b(1/2-a)$. If $G(t)$ sums the two reciprocal squared sine weights of a pair, its angles belong to $[b,\pi/2]$. The bounds $G'(0)=0$, $G''\le(2+6/b^2)G$ and monotonicity of $G$ give $G'(t)\le(2+6/b^2)tG(t)$. Since $2+6/b^2<2Q^2$ and $\tan(Qt)\ge Qt$, the pair probability $\cos^2(Qt)G(t)/Q^2$ strictly decreases with $t$. The finite Fourier amplitude expression gives continuity, including the endpoints.
:::

Now take $1/2<r<M$ and write $r=m+s$ with $m\in\mathbb N$ and $0\le s<1$.

::: {.theorem #thm-qpe-tail-midpoint title="Midpoint maximum" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_midpoint_maximum"}
For $Q=2^{k+1}$, $m<M$ and $0\le s\le1/2$ in the preceding radius range,

$$
T_Q(\theta,\varepsilon)\le F_{2m}(1/2)
$$

with equality exactly at $a=1/2$.
:::

::: proof
At positive offset, the strict good count is $2m+1$ for $a<s$ and $2m$ for $a\ge s$. At $a=0$ the entire probability is at the center rank, which is excluded in this radius range. Since excluding more ranks cannot increase mass, strict monotonicity bounds each positive offset by the midpoint, where the count is $2m$.
:::

::: {.theorem #thm-qpe-tail-boundary-maximum title="Boundary and midpoint candidates" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_boundary_or_midpoint_maximum"}
For $Q=2^{k+1}$, $0\le m<M$ and $1/2<s<1$, set

$$
b=1-s,\qquad L=F_{2m+1}(b),\qquad U=F_{2m+2}(1/2).
$$

Then $T_Q(\theta,\varepsilon)\le\max(L,U)$, with equality exactly when

$$
(a=b\ \text{and}\ U\le L)\quad\text{or}\quad
(a=1/2\ \text{and}\ L\le U).
$$
:::

::: proof
On $0<a\le b$, the strict good count is $2m+1$. On $b<a\le1/2$, it is $2m+2$. The first interval includes the exact radius-equality point. Each nonempty retained sum increases strictly on its interval, so the largest values occur at their right endpoints. If $2m+2=Q$, the second sum is zero while $L>0$. The center has tail zero.
:::

::: {.theorem #thm-qpe-tail-unique-switch title="Unique switch between candidates" lean="D5/S3/Quantum/QPECircularTailMaximum.evenGridFixedTail_unique_radius_switch"}
If $Q=2^{k+1}$ and $2m+2<Q$, there is a unique $b\in(0,1/2)$ satisfying

$$
F_{2m+1}(b)=F_{2m+2}(1/2).
$$
:::

::: proof
The strictly increasing continuous function on the left starts at zero and ends above the positive value on the right. The difference at the midpoint is the probability of rank $2m+1$, which is positive there. The intermediate value theorem gives a unique crossing.
:::

As the fractional radius $s$ increases, $b=1-s$ decreases. The boundary candidate wins before this crossing and the midpoint wins after it, with both maximizing at equality. If the midpoint sum is empty, the boundary candidate wins throughout.

::: {.theorem #thm-qpe-tail-antipodal title="Antipodal and larger radii" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_large_radius"}
For every $Q=2^n$ and $\varepsilon\ge1/2$,

$$
T_Q(\theta,\varepsilon)=
\begin{cases}
1 & Q=1,\ \varepsilon=1/2,\ a=1/2,\\
0 & \text{otherwise}.
\end{cases}
$$
:::

::: proof
A distance greater than $1/2$ is impossible on the circle. At equality on an even grid the antipodal label can occur only for a grid-center phase, whose mass is entirely at its center. On the singleton grid the sole label has probability one and its distance is $a$.
:::

Together with the full-mass threshold, this also classifies the singleton grid at every real radius.

For two labels the [exact tail formula](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_two) is $1$ if $r\le a$, $\sin^2(\pi a/2)$ if $a<r\le1-a$, and $0$ otherwise. In particular, for $1/4<\varepsilon<1/2$ the [two-label maximum](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_two_middle) is $\sin^2(\pi(1/2-\varepsilon))$, attained precisely at $a=1-2\varepsilon$. At $Q=2,\varepsilon=1/3$, phase $\theta=1/3$ has tail $1/4$, while the midpoint phase $\theta=1/4$ has tail zero. The exact radius boundary determines the worst phase in this example.
