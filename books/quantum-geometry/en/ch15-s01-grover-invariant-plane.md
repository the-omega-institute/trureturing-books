# 15.1 Grover: The Common Invariant Plane of Two Reflections {#sec-grover-invariant-plane}

Suppose we search for marked items inside an $l$-dimensional space. Whereas a classical search inspects candidates one by one, a quantum algorithm distributes unit $\ell^2$ norm across the search space from the start (note that unit normalization for quantum column vectors is always the Euclidean/Hilbert $\ell^2$ norm $\sum_i |\psi_i|^2 = 1$, never the $\sup$ norm on function spaces).

To unify single-state Grover search with multi-column subspace amplification, the source module `CoherentUniformAmplification` formulates amplitude amplification in block-matrix terms. Let $s$ (source indices) and $l$ (ambient search-space indices) be finite index types with decidable equality:

- $J \in M_{l \times s}(\mathbb{C})$ is an isometric source embedding ($J^* J = I_s$);
- $C \in M_{l \times l}(\mathbb{C})$ is a unitary preparation matrix ($C^* C = I_l$), forming the prepared isometry $U = C J \in M_{l \times s}(\mathbb{C})$;
- $P \in M_{l \times l}(\mathbb{C})$ is a Hermitian idempotent target projector ($P^* = P$, $P^2 = P$).

The uniform success condition requires the projected block $P(CJ)$ to have scalar Gram matrix $p I_s$ for some $p \in (0, 1]$:

$$
\bigl(P(CJ)\bigr)^* \bigl(P(CJ)\bigr) = (p : \mathbb{C}) \bullet I_s \qquad (0 < p \le 1).
$$

Under this condition, we define the normalized success block $W$, the normalized failure block $B$, the amplification iterate $\mathrm{iterate}(U, P)$ (the product of the target reflection $I_l - 2P$ and the source reflection $2 U U^* - I_l$), and the initial angle $\theta$:

$$
\begin{aligned}
W &= \mathrm{success}(U, P, p) = (\sqrt{p})^{-1}\,P U, &\qquad
B &= \mathrm{failure}(U, P, p) = (\sqrt{1 - p})^{-1}\,(I_l - P) U, \\
\mathrm{iterate}(U, P) &= (2 U U^* - I_l)(I_l - 2P), &\qquad
\theta &= \arcsin(\sqrt{p}).
\end{aligned}
$$

The following theorem establishes that for every $n \in \mathbb{N}$ — and under arbitrary Kronecker tensoring with any reference matrix $R$ — the $n$-step state remains locked inside the $\{W, B\}$ plane at angle $(2n + 1)\theta$.

::: {.figure src="ch15-two-reflections"}
**Two mirrors make one turn.** For $N = 8$ the ink arrow $U$ makes the angle $\theta$ with the failure direction $B$. The first mirror is the $B$ axis ($I - 2P$): it flips $U$ down to the grey dashed arrow. The second mirror is the line of $U$ ($2UU^* - I$): it flips that arrow back up to the amber $QU$. After both flips the arrow has turned through the violet $2\theta$; see [@thm-grover-uniform-rotation].
:::

::: {.theorem #thm-grover-uniform-rotation title="Uniform Operator Rotation in Coherent Amplitude Amplification" lean="D5/S3/Quantum/Recovery/CoherentUniformAmplification.uniform_operator_rotation"}
Let $s, l$ be finite index types with decidable equality, and let $J \in M_{l \times s}(\mathbb{C})$, $C, P \in M_{l \times l}(\mathbb{C})$, and $p \in \mathbb{R}$ satisfy

$$
J^* J = 1, \quad C^* C = 1, \quad P^* = P, \quad P^2 = P, \quad
\bigl(P(CJ)\bigr)^* \bigl(P(CJ)\bigr) = (p : \mathbb{C}) \bullet (1 : M_s(\mathbb{C})), \quad 0 < p \le 1.
$$

Let

$$
U := C J, \qquad W := \mathrm{success}(U, P, p), \qquad B := \mathrm{failure}(U, P, p), \qquad \theta := \arcsin(\sqrt{p}).
$$

If $p = 1$, then $U = W$; otherwise ($0 < p < 1$), all of the following hold:

1. **Orthonormality of the success and failure blocks**:

   $$
   W^* W = 1, \qquad B^* B = 1, \qquad W^* B = 0;
   $$

2. **Exact $n$-step rotation formula and Kronecker reference invariance**: for every $n \in \mathbb{N}$,

   $$
   \mathrm{iterate}(U, P)^n \cdot U = \bigl(\sin((2n + 1)\theta) : \mathbb{C}\bigr) \bullet W + \bigl(\cos((2n + 1)\theta) : \mathbb{C}\bigr) \bullet B,
   $$

   and for every type $z$ and every complex matrix $R \in M_z(\mathbb{C})$,

   $$
   \bigl(\mathrm{iterate}(U, P)^n \cdot U\bigr) \otimes_{\mathrm{K}} R = \bigl(\sin((2n + 1)\theta) : \mathbb{C}\bigr) \bullet (W \otimes_{\mathrm{K}} R) + \bigl(\cos((2n + 1)\theta) : \mathbb{C}\bigr) \bullet (B \otimes_{\mathrm{K}} R).
   $$
:::

::: proof
If $p = 1$, then $W = P U$ and the failure block $(I_l - P)U$ has Gram matrix $U^*(I_l - P)U = I_s - I_s = 0$, forcing $(I_l - P)U = 0$ and $U = P U = W$.

When $0 < p < 1$, both $\sqrt{p} > 0$ and $\sqrt{1 - p} > 0$. From $(PU)^*(PU) = p I_s$ we obtain $W^* W = I_s$; from $U^* U = I_s$ and $P^* = P = P^2$ we obtain $((I_l - P)U)^*((I_l - P)U) = (1 - p)I_s$, hence $B^* B = I_s$; and $P(I_l - P) = 0$ gives $W^* B = 0$ (claim 1).

At $n = 0$, $U = P U + (I_l - P)U = \sin\theta\,W + \cos\theta\,B$. Because $P W = W$ and $P B = 0$, the first reflection $(I_l - 2P)$ maps $W \mapsto -W$ and $B \mapsto B$; using $U^* W = \sin\theta\,I_s$ and $U^* B = \cos\theta\,I_s$, the second reflection $(2U U^* - I_l)$ combines with the first so that $Q = \mathrm{iterate}(U, P)$ acts on $\{W, B\}$ by a $2\theta$ rotation:

$$
Q W = \cos(2\theta)\,W - \sin(2\theta)\,B, \qquad Q B = \sin(2\theta)\,W + \cos(2\theta)\,B.
$$

Induction on $n \in \mathbb{N}$ using the angle-addition formulas for $\sin((2n+1)\theta + 2\theta)$ and $\cos((2n+1)\theta + 2\theta)$ proves the $n$-step rotation formula, and bilinearity of $\otimes_{\mathrm{K}}$ yields the tensored identity with $R$ (claim 2). The full proof is checked by the Lean kernel.
:::

Three boundaries in [@thm-grover-uniform-rotation] must be kept explicit (Figure 15, Panel I):

1. **Retaining the $p = 1$ branch**: Because $B$ divides by $\sqrt{1 - p}$, the case $p = 1$ is handled by the explicit branch $U = W$, while for $0 < p < 1$ the $n = 0$ case recovers $U = \sin\theta\,W + \cos\theta\,B$.
2. **Column-wise two-dimensional planes for general $s$**: When $|s| = 1$, $W$ and $B$ are two orthonormal vectors spanning a single $2$-dimensional plane. When $|s| > 1$, each source column $j \in s$ spans its own $2$-dimensional plane $\operatorname{span}\{W_{\cdot, j}, B_{\cdot, j}\}$ orthogonal to the planes of all other columns, and all $|s|$ planes rotate in lockstep by $2\theta$ (rather than confining the entire multi-column operator to a single $2$-dimensional Hilbert space).
3. **Discrete integer-step overshoot**: Because $n \in \mathbb{N}$ is an integer, $(2n + 1)\theta$ steps discretely. For small $p = 1/N$, choosing $n \approx \frac{\pi}{4}\sqrt{N}$ brings $(2n + 1)\theta$ close to $\pi/2$. But for $p = 1/N$ with an integer $N \ge 2$, only $N = 4$ ($\theta = \pi/6$, first at $n = 1$) hits $\sin^2((2n + 1)\theta) = 1$ exactly. In general, for a rational $p$ with $0 \le p < 1$, such as $p = M/N$ with $M < N$ marked items among $N$, step $n$ is an exact hit if and only if $p = 1/4$ and $n$ leaves remainder $1$ on division by $3$ ([`grover_amplitude_denominators`](lean:D5/S3/Quantum/Dynamics/GroverBand/GroverAmplitudeDenominators.grover_amplitude_denominators), `LEAN ✓`; the condition $p = 1/4$ is Main Theorem 1 of Z. Diao, *Phys. Rev. A* **82**, 044301, 2010, [10.1103/PhysRevA.82.044301](https://doi.org/10.1103/PhysRevA.82.044301)). For $N \ge 3$ the first peak is at step $\lfloor\pi/(4\theta)\rfloor$, and for $N \ne 4$ it falls slightly short of certainty. Since $\sin\theta < \theta < \tan\theta$ gives $\frac{\pi}{4}\sqrt{N-1} < \frac{\pi}{4\theta} < \frac{\pi}{4}\sqrt{N}$, with the two ends less than $1$ apart, the familiar $\lfloor\frac{\pi}{4}\sqrt{N}\rfloor$ either equals this count or is exactly one step too many. The smallest case of one step too many is $N = 26$, where the peak is at step $3$ and the estimate gives $4$ (`manual derivation`).

::: {.viz src="grover-reflections" preset="sqrt" height="500"}
**About $\frac{\pi}{4}\sqrt{N}$ steps to the top.** At $N = 256$ each step turns only $2\theta \approx 7.17^\circ$; twelve small violet arcs carry the amber arrow from $3.6^\circ$ to $89.6^\circ$, success $0.99995$. Twelve is the first-peak step count, next to $\frac{\pi}{4}\sqrt{256} \approx 12.57$.
:::

Whole steps can only approach $\pi/2$: take one more step than the best count and the arrow turns past the target.

::: {.viz src="grover-reflections" preset="over" height="500"}
**Whole steps overshoot.** One more step at $N = 8$: the arrow turns to $7\theta \approx 144.9^\circ$, the cyan shadow shrinks back to $0.575$ and the success probability falls from $0.945$ to $0.330$; the bars on the right rise and then fall, with bar $2$ the highest.
:::

An exact coin-assisted remedy for known $p$ is proved in [Chapter 16](ch16-qsvt-walks-and-compilation.md), [@cor-exact-source-query-count].

::: {.film src="grover-two-mirrors"}
**Two mirrors make a turn (2 min 22 s).** Two cyan mirror lines meet at $30^\circ$; a white shape bounced off each in turn becomes the amber image, turned by the violet $60^\circ$: two flips make one turn, by twice the angle. Four boxes hide one prize: the start has amplitude $\tfrac12$ in every box and sits exactly $\theta = 30^\circ$ off the failure direction $B$. The first mirror $I - 2P$ flips the sign of the magenta prize bar, the second mirror $2UU^* - I$ flips every bar about the average $\tfrac14$, so $(\tfrac12, \tfrac12, \tfrac12, \tfrac12) \to (-\tfrac12, \tfrac12, \tfrac12, \tfrac12) \to (1, 0, 0, 0)$ and the amber arrow turns from $30^\circ$ to $90^\circ$. The general rule is [@thm-grover-uniform-rotation]: for $p < 1$ the state after $n$ steps sits exactly at $(2n+1)\theta$, and for $p = 1$ the start is the success block. Keep turning and the four-box success chances run $\tfrac14, 1, \tfrac14, \tfrac14, 1$: past the top, the next turn walks back down, and only coming round again returns to the top. At $N = 100$ the best whole step of the first peak is $n = 7$, with $15\theta \approx 86.1^\circ$ and success about $0.995$, while $\frac{\pi}{4}\sqrt{N}$ is only an estimate on top of the theorem; for one prize among $N > 1$ boxes, no whole step lands exactly except at $N = 4$, by Niven's theorem (a literature result). In the scene of the theorem the orbit on the left is drawn with the schematic angle $\theta = 11^\circ$. That unstructured search needs $\Omega(\sqrt{N})$ oracle queries is a literature result, not formalized in this book; "search is turning" is an interpretation, marked ARGUED. Every number in the film is computed on screen.
:::

To apply the two mirrors one at a time by hand, open the full lab below:

::: {.viz src="grover-reflections" height="560"}
The full lab of Grover's two reflections: drag the initial state on mirror 2 to change $\theta$, change $N$, and apply the mirrors one at a time with ← →; the bars on the right are the success probabilities $\sin^2((2n+1)\theta)$ after each step ([@thm-grover-uniform-rotation]). The $\Omega(\sqrt{N})$ query lower bound is a literature result, not formalized in this book.
:::

For one marked item, the iterations can be replayed with rational numbers. Write the marked amplitude and each unmarked amplitude as $a/\sqrt N$ and $b/\sqrt N$, starting at $(a,b)=(1,1)$. Flip the sign of the marked amplitude and then reflect all amplitudes about their mean to obtain

$$
(a,b)\longmapsto
\left(\frac{(N-2)a+2(N-1)b}{N},\;
      \frac{-2a+(N-2)b}{N}\right).
$$

The success probability is $p_j=a_j^2/N$. Exact comparisons from the recurrence give $a_j^2+63b_j^2=64$ for $N=64$ at steps $0$ through $6$. Step $6$ has $p_6>996/1000$ and $p_5,p_7,p_{18}<p_6<p_{31}$. For $N=4096$, $p_{12}<15/100$.

The rise and fall happen for every $N\ge3$. Put $\theta=\arcsin(1/\sqrt N)$ and $j^*=\lfloor\pi/(4\theta)\rfloor$. Then $p_0<p_1<\cdots<p_{j^*}$, $p_{j^*+1}<p_{j^*}$ and $p_{j^*}>1-\frac1N$ (`manual derivation`). The non-strict bound $p_{j^*}\ge1-\frac1N$ is in M. Boyer, G. Brassard, P. Høyer, and A. Tapp, *Fortschr. Phys.* **46**, 493–505, 1998, [arXiv:quant-ph/9605034](https://arxiv.org/abs/quant-ph/9605034), after Eq. (3) (`literature result, not formalized in this book`). For $N=64$ and $N=4096$ the first peak is at step $6$ and step $50$.

Here is the reason. From $p_j=\sin^2((2j+1)\theta)$ we get $p_{j+1}-p_j=\sin(2\theta)\sin(4(j+1)\theta)$. This is positive while $4(j+1)\theta<\pi$ and negative for $\pi<4(j+1)\theta<2\pi$, and $4(j^*+1)\theta$ lies in the second range. Only the tie $4(j+1)\theta=\pi$ remains to be excluded. Put $D=N/\gcd(N,4)$ and $r=4/\gcd(N,4)$. The numbers $q_j=D^ja_j$ satisfy $q_0=1$, $q_1=3D-r$ and $q_{j+1}=(2D-r)q_j-D^2q_{j-1}$, so they are integers. Modulo any prime factor of $D$ we have $q_j\equiv(-r)^j\not\equiv0$, so the reduced denominator of $a_j$ is exactly $D^j$. For $N\ge3$ with $N\ne4$ we have $D>1$, so no two steps share the same $\lvert a_j\rvert$: the success probabilities are pairwise distinct and there is no tie. For $N=4$, $4(j+1)\theta=\frac{2\pi}{3}(j+1)$ is never $\pi$ either. Finally, the absence of a tie means that $\pi/(4\theta)$ is not an integer, so $(2j^*+1)\theta$ differs from $\pi/2$ by less than $\theta$, and the failure probability is below $\sin^2\theta=\frac1N$.

## A fixed Grover schedule when the angle is uncertain {#sec-grover-angle-band}

Suppose we must choose the iteration count before learning the precise initial angle. If the angle belongs to $[\theta_0-h,\theta_0+h]$, then $n$ ordinary Grover iterations turn that uncertainty interval into an angular interval of half-width $(2n+1)h$. A count that places the nominal state at the success peak can also spread the possible final states far enough to make a shorter count preferable.

::: {.theorem #thm-grover-band-minimum title="Worst-Case Success for a Fixed Grover Iteration Count" lean="D5/S3/Quantum/Dynamics/GroverBandMinimax.attained_band_minimum"}
Let $h\ge0$. For $n$ ordinary Grover iterations, set $d=2n+1$. At angle $\theta$ the success probability is $\sin^2(d\theta)$. Write $\delta_d$ for the distance from $d\theta_0$ to the nearest success peak $\pi/2+k\pi$, $k\in\mathbb Z$. Over the allowed angle interval the smallest success probability is

$$
\cos^2\!\left(\min\{\pi/2,\delta_d+dh\}\right).
$$

The minimum is attained.
:::

::: proof
If the expanded interval fits within the lobe around the nearest peak, the endpoint farther from that peak attains the minimum. If it reaches the end of the lobe, it contains an angle where the success amplitude vanishes. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-grover-band-critical-width title="Sharp Tolerance for a Nominally Exact Grover Schedule" lean="D5/S3/Quantum/Dynamics/GroverBandMinimax.rational_deviation D5/S3/Quantum/Dynamics/GroverBandMinimax.optimal_iff_affine_minimizer D5/S3/Quantum/Dynamics/GroverBandMinimax.critical_denominator D5/S3/Quantum/Dynamics/GroverBandMinimax.critical_schedule"}
Suppose $h>0$ and the entire angle interval lies in $(0,\pi/2)$. Let $\theta_0=p\pi/(2q)$ for coprime positive odd integers $p<q$. Put $M=(q-1)/2$ and let $b\in\{1,\ldots,M\}$ be the unique integer with $pb\equiv\pm1\pmod q$.

Let $R_m=\min\{mp\bmod q,\;q-(mp\bmod q)\}$, the distance from $mp$ to the nearest multiple of $q$. The optimal odd multipliers are exactly $d=q-2m$ for those $m\in\{0,\ldots,M\}$ that minimize

$$
R_m-\frac{2qhm}{\pi}.
$$

The nominally exact multiplier $q$ is uniquely optimal below the critical half-width

$$
h_*=\frac{\pi}{2qb}
=\frac{\pi}{2}\min_{\substack{1\le m\le M\\ k\in\mathbb Z}}
\left|\frac pq-\frac km\right|.
$$

At $h=h_*$, if this width is admissible, the maximizing multipliers are exactly $q-2jb$ for $0\le j\le\lfloor M/b\rfloor$. Above $h_*$ the multiplier $q$ loses. When $p=1$, the critical width is the upper boundary of the admitted widths.
:::

::: proof
The multiplier $q$ centers the expanded interval at a peak. If $qh<\pi/2$, every larger multiplier has a wider expanded interval and a strictly smaller guarantee. If $qh\ge\pi/2$, every larger multiplier has zero guarantee, while $d=1$ has a positive guarantee.

For $d=q-2m$, its nominal deviation is $\pi R_m/q$. The angular radius before clipping is $qh+(\pi/q)(R_m-2qhm/\pi)$. The positive guarantee for $d=1$ ensures the smallest radius is below $\pi/2$, so the displayed comparison finds every optimum. From $bp\equiv\pm1\pmod q$ we have $m\equiv\pm bR_m\pmod q$. Since $m\le M$, taking the least absolute residue gives $m\le bR_m$. Equality requires $m$ to be a multiple of $b$. Conversely, $m=jb\le M$ implies $mp\equiv\pm j\pmod q$ and $j\le M$, so $R_m=j$. Substituting these equality cases in the comparison gives the threshold and all ties.
:::

Take $\theta_0=3\pi/10$ and write $x=10h/\pi$. The scores of $d=5,3,1$ are $0,2-x,1-2x$, respectively. The admitted widths satisfy $h<\pi/5$, so $x<2$ and the score for $d=3$ can never be smallest. The other two scores meet at $x=1/2$, or $h=\pi/20$. Two iterations are optimal below that width, and measuring the initial state is optimal above it. Both choices give the same guarantee at the threshold.

## Randomizing the iteration count on a symmetric angle band {#sec-grover-randomized-band}

A lottery over counts gives one more way to control the worst-case success. The count is drawn before a single run, independently of the angle. The figure of merit is the smallest, over all allowed angles, of the success probability averaged over that draw. With a symmetric band about $\pi/4$, changing the angle to $x=\cos(2\theta)$ turns the uncertainty into the interval $[-a,a]$ with $a=\sin(2h)$.

::: {.theorem #thm-grover-randomized-band title="The Unique Optimal Grover Lottery" lean="D5/S3/Quantum/Dynamics/GroverBand/GroverRandomizedBand.minimax"}
Let $0<h<\pi/4$ and $\theta\in[\pi/4-h,\pi/4+h]$. Allow iteration counts $j=0,\ldots,N$. Put $d=2N+1$, $a=\sin(2h)$, and let $T_k$ be the Chebyshev polynomial with $T_k(\cos t)=\cos(kt)$. The unique optimal lottery assigns count $j$ the coefficient of $T_{2j+1}(x)$ in

$$
\frac{T_d(x/a)}{T_d(1/a)}.
$$

Its smallest averaged success is attained and equals $\bigl(1-1/T_d(1/a)\bigr)/2$. When $N=0$, the only count is zero and the minimum is $(1-a)/2$.
:::

::: {.proof #pf-grover-randomized-band}
If the weights are $w_j$, the double-angle identity gives average success $(1-q(x))/2$, where $q(x)=\sum_j w_jT_{2j+1}(x)$ and $q(1)=1$. The polynomial is odd, so its largest value on $[-a,a]$ is also its largest absolute value there.

Take the $d+1$ interpolation nodes $x_i=a\cos(i\pi/d)$. At the exterior point $1$, the Lagrange weights have alternating signs $(-1)^i$. The values $T_d(x_i/a)=(-1)^i$ show that the sum of the absolute weights is $T_d(1/a)$. Evaluating $q(1)=1$ therefore gives a lower bound $1/T_d(1/a)$ on the largest absolute value of $q$. Equality forces $q(x_i)=(-1)^i/T_d(1/a)$ at every node. Those values determine the whole polynomial.

It remains to check that the resulting coefficients are probabilities. Differentiation and multiplication by $x$ preserve nonnegative Chebyshev coefficients. The first fact follows from $T'_k=kU_{k-1}$ and $U_{m+2}=U_m+2T_{m+2}$, where $U_m$ are the Chebyshev polynomials of the second kind. The second follows from $2xT_k=T_{k+1}+T_{k-1}$ for $k\ge1$ and $xT_0=T_1$. Expanding $T_d((1+t)x)$ with $t=1/a-1>0$ expresses it as a sum of nonnegative multiples of $x^r T_d^{(r)}(x)$. The coefficients occur only at odd orders at most $d$. Dividing by the positive exterior value preserves their signs. Evaluating at $1$ makes their sum one. The full proof is checked by the Lean kernel.
:::

For example, if $a=3/5$ and $N=1$, the identity $T_3(x)=4x^3-3x$ gives weights $48/73$ at zero iterations and $25/73$ at one iteration. The worst averaged success is $169/365$.

## The exact cutoff on an asymmetric band {#sec-grover-asymmetric-cutoff}

Keep the coordinate $x=\cos(2\theta)$ from [@thm-grover-randomized-band]. Keep the right endpoint $a$ fixed and move the left endpoint of $[-a,a]$ to $-b$. At what point does the optimal iteration lottery change?

::: {.theorem #thm-grover-asymmetric-cutoff title="The Exact Cutoff for the Symmetric Optimal Lottery" lean="D5/S3/Quantum/Dynamics/GroverBand/GroverAsymmetricCutoff.clipping_threshold"}
Let $0<a<1$, $0\le b\le a$, and allow iteration counts from $0$ through $N$, where $N$ is a positive integer. Put $d=2N+1$. The symmetric optimal lottery still has minimum success $\bigl(1-1/T_d(1/a)\bigr)/2$ on $[-b,a]$, attained at $x=a$. If $b\ge a\cos(\pi/d)$, it is the unique lottery that reaches this guarantee. If $b<a\cos(\pi/d)$, some lottery strictly improves the minimum success on the whole interval.
:::

::: {.proof #pf-grover-asymmetric-cutoff}
Set $y_i=a\cos(i\pi/d)$ and $s_i=(-1)^iy_i$ for $0\le i\le N$. These are the points of maximum value of the symmetric optimal polynomial $T_d(x/a)/T_d(1/a)$. The leftmost is $s_1$. The point $s_0=a$ always belongs to the interval, so the symmetric lottery still attains its guarantee there.

Every candidate polynomial is odd, so write $q(x)=xR(x^2)$. Lagrange interpolation of $R$ at $y_i^2$ expresses $q(1)$ as a weighted sum of $q(s_i)$. Each denominator has exactly $i$ negative factors, which cancel the sign of $s_i$. All the resulting weights are strictly positive. While all $s_i$ remain in the interval, the normalization $q(1)=1$ forces any candidate reaching the same guarantee to agree with the symmetric polynomial at every $s_i$. Interpolation determines the polynomial and hence the lottery.

Once $s_1$ leaves the interval, prescribe a perturbation of $-1$ at every other interpolation point. Choose its value at $s_1$ to make the weighted sum zero. This odd polynomial direction preserves $q(1)=1$ and decreases every remaining maximum. Continuity and compactness give a strict decrease of the maximum over the whole interval for a sufficiently small positive step. Each symmetric lottery weight is strictly positive, as follows from the first-order term of the dilation expansion using $xU_{2N}=T_d+2\sum_{j=0}^{N-1}T_{2j+1}$. A small enough step thus keeps the new weights in the probability simplex. The full proof is checked by the Lean kernel.
:::

For $N=1$ and $a=3/5$, the cutoff is $3/10$. At $b=1/5$, choosing zero iterations with probability $13/20$ and one with probability $7/20$ gives minimum success $291/625$. The symmetric optimum gives $169/365$.
