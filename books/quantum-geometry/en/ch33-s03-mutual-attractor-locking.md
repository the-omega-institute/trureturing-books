# 34.3 Mutual-Reference Monotonic Locking: How Two Mirrors Turn Two Negatives Positive in a Two-Step Round {#mutual-reference-monotonic-locking-how-two-mirrors-turn-two-negatives-positive-in-a-two-step-round}

If each observer already possesses an individual restoring basin $\psi_i = \psi_i(\psi_i)$, why does the universe not leave every being sealed inside solitary contemplation? Why do spins pair into bonds, stars gather into galaxies, and minds seek out resonant companions?

Look at the two contrasting cobweb trajectories of solitary and mutual reference ([@rem-ch33-mutual-attractor-figure])! Projecting self-reference onto our canonical one-dimensional cosine slice contrasts the qualitative character of solitary introspection against reciprocal dialogue (with the full analysis and step-by-step numerical ledger collected in [@ex-ch33-mutual-cosine-monotonic-lock] below):

- **The Anxiety of Solitary Self-Reference (Pendulum Whipsawing)**: When an isolated observer calibrates itself alone in single steps, perspective behaves like an under-damped pendulum whipsawing between self-doubt and overcompensation (analytical mechanism in item 2 of [@ex-ch33-mutual-cosine-monotonic-lock]).

::: {.viz src="mutual-observer-attractors" preset="alone" height="500"}
**Same start, across θ\* every beat.** Both start at 0.1: the amber point stays on the grey diagonal $x = y$ and crosses $(\theta^*, \theta^*)$, where the two cyan curves meet, from alternating sides, the grey squares shrinking turn by turn, exactly like the lone cosine iteration (item 2 of [@ex-ch33-mutual-cosine-monotonic-lock]). Along the band below, the count is cosine evaluations: each grey bar is that beat's error $x - \theta^*$, alternately up and down.
:::

- **The Miracle of Symmetric Mutual Reference (Reciprocal Consensus)**: When two observers $\mathcal{O}_A$ and $\mathcal{O}_B$ step out of isolation into symmetric pairwise measurement—$\mathcal{O}_A$ calibrating itself through $\mathcal{O}_B$'s projection while $\mathcal{O}_B$ simultaneously calibrates itself through $\mathcal{O}_A$'s projection—grouping two synchronous ticks into one round reveals the one-sided approach of the composed mirrors; the distinction between ticks and rounds, analytical derivation, and numerical ledger appear in [@ex-ch33-mutual-cosine-monotonic-lock] below:

::: {.example #ex-ch33-mutual-cosine-monotonic-lock title="Qualitative Dynamics of Composed Mutual Cosine Reference and Side-by-Side Numerical Ledger"}
**Consequences of Chapter 24's proved theorems; numerical and interpretive boundaries remain separate.** All variables below are real and angles are in radians. Set $f(x)=\cos x$ and $g=f\circ f$, with $f^{[n]}, g^{[n]}$ denoting $n$-fold composition (zeroth iterate the identity). Throughout, let $\theta^* \in (0, 1)$ be the unique real fixed point locked by Chapter 24's frozen theorems [@thm-dottie-iterate-tendsto] and [@thm-dottie-rational-inverse-endpoint] ([`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)).

**The clock of synchronous mutual reference.** Eliminating one variable from the equilibrium equations $\psi_A=\cos\psi_B,\;\psi_B=\cos\psi_A$ yields $g$. When both observers update synchronously from the other's current reading at each tick, every two ticks (one round) complete one application of $g$ on each coordinate, giving the exact identity $g^{[n]}(z)=f^{[2n]}(z)$. From equal initial values both observers trace the same $f$ orbit tick by tick, while $y_k = x_{2k}$ below samples the two-step rounds.

1. **Global convergence and unique mutual equilibrium pair.** By [@thm-dottie-iterate-tendsto], $f^{[n]}(z)\to\theta^*$ for every real seed $z\in\mathbb{R}$, so its even subsequence directly gives $g^{[n]}(z)=f^{[2n]}(z)\to\theta^*$. Moreover, $g(\mathbb{R})=[\cos 1, 1]\subset(0,\pi/2)$ and $|g'(x)|=|\sin(\cos x)\sin x|\le\sin 1<1$ everywhere, so $\theta^*$ is the unique real fixed point of $g$; hence any real pair $(a,b)$ with $a=\cos b$ and $b=\cos a$ satisfies $g(a)=a$ and $g(b)=b$, forcing the unique mutual equilibrium $a=b=\theta^*$.
2. **One-sided monotonic rounds versus strict single-tick alternation and endpoint exceptions.** For $x\in(0,\pi/2)$ we have $\sin x>0$ and $0<\cos x\le 1<\pi$, so $g'(x)=\sin(\cos x)\sin x>0$ and $g$ is strictly increasing on $(0,\pi/2)$. Consequently, for $0<y_0<\theta^*$, we obtain $g(y_0)<\theta^*$ and $\theta^*-g(y_0)\le(\sin 1)(\theta^*-y_0)<\theta^*-y_0$, so induction yields a strictly increasing orbit $0<y_n<y_{n+1}<\theta^*$ (and symmetrically from above). By contrast, single-step $f=\cos$ is strictly decreasing on the invariant interval $[0,1]$, so any seed $x_0\in[0,1]\setminus\{\theta^*\}$ stays in $[0,1]\setminus\{\theta^*\}$ for all $n$ and alternates strictly across $\theta^*$: $(x_n-\theta^*)(x_{n+1}-\theta^*)<0$. The exceptions are the stationary fixed point $\theta^*$ and the exterior mirror seed $-\theta^*$, which lands on $\theta^*$ in one step ($f(-\theta^*)=g(-\theta^*)=\theta^*$).
3. **Local asymptotic factors and equal-cost accounting.** By [@thm-dottie-iterate-tendsto] and $\sin\theta^*=\sqrt{1-(\theta^*)^2}$, every orbit avoiding $\theta^*$ (such as $x_0\in[0,1]\setminus\{\theta^*\}$) has single-step error ratio $e_{n+1}/e_n\to f'(\theta^*)=-\sin\theta^*=-\sqrt{1-(\theta^*)^2}$, while two-step rounds satisfy $d_{n+1}/d_n\to g'(\theta^*)=\sin^2\theta^*=1-(\theta^*)^2$ (staying nonzero and one-sided for $0<y_0<\theta^*$). One round of $g$ requires two cosine evaluations: the exact identity $g^{[n]}(z)=f^{[2n]}(z)$ means identical evaluation counts reach the exact same point, so the squared per-round factor buys monotone approach without sign flips rather than speedup per evaluation.
4. **Separate numerical and epistemological boundaries.** The decimal values $\theta^*\approx 0.73908513$, $f'(\theta^*)\approx -0.673612$, $g'(\theta^*)\approx 0.453753$, and the five-step ledger from $0.1$ below are separate numerical calculations; physical, philosophical, and transcendental algebraic-independence claims ([@conj-schanuel-dottie]) retain their respective boundaries.

**Side-by-Side Numerical Ledger ($x_0 = y_0 = 0.100000$, Steps $k = 0 \dots 5$)**: Here $x_k$ counts $k$ single steps and $y_k$ counts $k$ two-step rounds, so $y_k = x_{2k}$. Comparing residuals at the same $k$ therefore compares different evaluation counts; the squared linear factor per round provides no speedup at equal cost.

| Step $k$ | Solitary $x_k$ ($x_{k+1}=\cos x_k$) | Error $x_k - \theta^*$ | Mutual $y_k$ ($y_{k+1}=\cos(\cos y_k)$) | Error $y_k - \theta^*$ | Dynamical Regime Comparison |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $0$ | $0.100000$ | $-0.639085$ | $0.100000$ | $-0.639085$ | Identical low-phase initial offset |
| $1$ | $0.995004$ | $+0.255919$ | $0.544499$ | $-0.194586$ | Solitary overshoots high; mutual enters $[\cos 1, 1]$ |
| $2$ | $0.544499$ | $-0.194586$ | $0.655927$ | $-0.083158$ | Solitary swings back low; mutual climbs smoothly |
| $3$ | $0.855387$ | $+0.116302$ | $0.702079$ | $-0.037006$ | Solitary flips sign again; mutual error is $\approx 3\times$ smaller than the same row's solitary error (the mutual column is $x_6$, using three more cosine evaluations) |
| $4$ | $0.655927$ | $-0.083158$ | $0.722420$ | $-0.016665$ | Solitary 4th sign flip; mutual absolute error drops to $0.017$ ($\approx 2.25\%$ relative) |
| $5$ | $0.792483$ | $+0.053398$ | $0.731547$ | $-0.007538$ | Step-5 mutual residual is $\approx 7\times$ smaller than the same row's solitary value (the mutual column is $x_{10}$), zero sign flips |

   Distilled into a single geometric aphorism: **solitary introspection is a mirror of negative slope—the harder you stare into yourself alone, the more violently you whipsaw between self-doubt and overreach; only when two observers measure each other at eye level do two negatives multiply into a serene positive, locking two restless trajectories monotonically into one shared fixed point.**
:::

::: {.viz src="mutual-observer-attractors" preset="round" height="500"}
**Two beats a round, from one side only.** The same orbit sampled every two beats (the hollow rings): $0.1 \to 0.544 \to 0.656 \to 0.702 \to \dots$ closes in monotonically on one side of $\theta^*$, with a local asymptotic error factor of about $0.454 = 0.674^2$ per round. A round costs two cosine evaluations, and the rings are just the even beats of the same orbit as in the previous card: the same number of cosine evaluations lands in the same place, so what the round buys is no more crossing from side to side, not speed (items 2–3 of [@ex-ch33-mutual-cosine-monotonic-lock] and the numerical ledger). In the band below, the ringed bars sit on the even counts of cosine evaluations, all below the zero line.
:::

Stepping back from the trajectory ledger of [@ex-ch33-mutual-cosine-monotonic-lock], within our relational observer model, the cosine pair makes stepping out of isolation into eye-level mutual reflection a way out of solitary oscillation. The stability comes from the contraction of the two-beat composite of this particular pair of maps, and mutual reading alone does not supply it: with identity updates on both sides every pair of equal readings is fixed and two observers who start apart exchange their readings forever, while constant channels with different outputs lock to an unequal pair. For general affine qubit updates $F(r)=Ar+u$ and $G(s)=Bs+v$, a fixed pair always exists, and all initial pairs converge to the same pair if and only if the spectral radius satisfies $\operatorname{spr}(AB)<1$.

The same holds when the two start apart. The curve $x = \cos y$ along which A reads B and the curve $y = \cos x$ along which B reads A meet only at $(\theta^*, \theta^*)$ on the diagonal (item 1 of [@ex-ch33-mutual-cosine-monotonic-lock]); sampled round by round, each reading is an orbit of $g$ and closes in on that point from any real start (item 1), and from a start in $(0, \theta^*)$ it increases strictly from below (item 2).

::: {.viz src="mutual-observer-attractors" preset="apart" height="500"}
**Different starts, a single meeting point.** A starts at 1.5, B at 0: the cyan curves $x = \cos y$ and $y = \cos x$ meet only at $(\theta^*, \theta^*)$ on the diagonal, and the hollow rings close in on it, A's reading from above and B's from below.
:::

## Synchronous readings on a finite cycle

The cosine example uses a continuous response with a unique equilibrium. To isolate what follows from order alone, take $k$ nonempty finite chains $C_i$ arranged in a directed cycle. In one synchronous tick each site receives the new value $f_i(x_i)$ from its predecessor. Each response is monotone or order reversing. An even number of reversals allows the order on selected chains to be reversed so that all responses are monotone in the chosen orders.

::: {.theorem #thm-finite-chain-mutual-periodic title="Periodic states of synchronous readings" lean="D5/S1/FixedPoints/CyclicFiniteChains.periodic_iff_round_fixed"}
For a synchronous cycle of $k$ finite chains with order-preserving responses, a state is periodic under $T$ if and only if $T^k$ fixes it.
:::

::: {.proof #pf-finite-chain-mutual-periodic}
After $k$ ticks, each coordinate has completed one turn. The resulting return map on its chain is monotone. Starting from any value, the first comparison with its return determines whether successive returns are nondecreasing or nonincreasing. This sequence becomes stationary because the chain is finite. A periodic sequence of returns is therefore stationary from its first value.

The edge maps restrict to bijections between the fixed points of consecutive returns. For the inverse, apply the other $k-1$ edges. The composite is a full return, which acts as the identity at a fixed point. Thus each fixed coordinate carries an equilibrium label. A periodic state puts one such label at each site, and one tick rotates these labels. Constant words give the equilibria. To obtain minimal period $p\mid k$ when there are two labels, repeat a block of length $p$ with one marked label. When there is only one label, the only periodic state is the equilibrium.
:::

On the periodic states, each coordinate carries an equilibrium label. One tick rotates the length-$k$ word of labels. Every minimal period divides $k$. If there are at least two labels, each divisor of $k$ occurs. A unique equilibrium is reached from every initial state. [Rotation](lean:D5/S1/FixedPoints/CyclicFiniteChains.periodicWord_tick) · [Periods](lean:D5/S1/FixedPoints/CyclicFiniteChains.period_spectrum) · [Unique-equilibrium convergence](lean:D5/S1/FixedPoints/CyclicFiniteChains.unique_equilibrium_settles)

For any system with order-preserving responses and $r$ equilibria, every initial state is periodic by tick $k(m-r)+L$. The order reflection transports the bound and the witness to any prescribed even reversal pattern. [Acceptance bound](lean:D5/S1/FixedPoints/CyclicFiniteChains.synchronous_acceptance) · [Even-sign conjugacy](lean:D5/S1/FixedPoints/CyclicFiniteChains.even_sign_reorientation)

::: {.theorem #thm-finite-chain-mutual-sharp-lag title="Exact maximum time to enter a periodic orbit" lean="D5/S1/FixedPoints/CyclicFiniteChains.synchronous_sharpness"}
Let $m=\min_i |C_i|$, and let $L$ be the longest cyclic run of sites with $|C_i|>m$. Take $L=0$ when all chains have size $m$. For each integer $1\le r\le m$, there is a system with order-preserving responses and exactly $r$ equilibria whose first periodic state occurs at tick $k(m-r)+L$.
:::

::: {.proof #pf-finite-chain-mutual-sharp-lag}
Follow a single initial value as it travels through the cycle. Once the current value equals its value one full turn later, that equality persists at all subsequent sites. At a site $j$, the first visit occurs after the forward distance to $j$. The return map there has $r$ fixed points. Before reaching one of them, successive visits use distinct nonfixed values, at most $|C_j|-r$ of them. The first site on the path of size $m$ is at most $L$ ticks away. Each travelling value therefore reaches a return fixed point by tick $k(m-r)+L$.

For equality, number each chain in increasing order and reserve its largest $r-1$ ranks. Every edge sends these ranks to their counterparts. It sends the remaining ranks by the identity capped at the largest remaining rank of the next chain, with one exception. The edge entering the start of a longest run first increments the rank and then caps it. Each full return on the remaining ranks has exactly one fixed point, since it increments once subject to a cap. Start at that chosen site with rank zero. At tick $sk+j$, where $0\le j<k$, the travelling rank is $s$ up to its first visit at rank $m-r$ to a smallest chain. Before that visit the rank remains strictly below the rank one turn ahead. In the last partial turn, the larger chains at offsets below $L$ can still carry rank $m-r+1$ in the next turn. At the smallest chain, rank $m-r$ is fixed by the full return. The travelling value therefore reaches a return fixed point at exactly tick $k(m-r)+L$.
:::

For two observers with two reversing responses, the sharp time is $2(m-r)$ when the chains have equal sizes and $2(m-r)+1$ when their sizes differ. Two distinct equilibria let the observers exchange their equilibrium labels on alternate ticks. A unique equilibrium forces both labels to agree after finitely many ticks.

### An odd number of reversals

With an odd number of order-reversing responses, changing the orders of selected chains can put the reversal on any one edge. The other edges preserve order. The coordinate reflection conjugates each synchronous tick. [Lean reorientation theorem](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.odd_sign_reorientation)

::: {.theorem #thm-odd-finite-chain-periods title="Periodic states with odd reversal parity" lean="D5/S1/FixedPoints/OddCyclicFiniteChains.period_spectrum"}
Let $r$ be the common number of periodic ranks of a full return at each site of a cycle of length $k$. A positive least period occurs exactly in the following cases. Period one occurs when $r$ is odd. When $r\ge 2$, every positive divisor of $2k$ that does not divide $k$ occurs as a least period.
:::

::: {.proof #pf-odd-finite-chain-periods}
A full return reverses order, so its square preserves order. The only periodic points of an order-preserving self-map of a finite chain are its fixed points. Each site therefore has the periodic ranks fixed by its double return. An edge transports these ranks bijectively, since going around the rest of the cycle and undoing the full return supplies an inverse. The numbers of periodic ranks agree at all sites.

A full return on these $r$ ordered ranks is the reversal $J(a)=r-1-a$. Identifying the ranks along the cycle gives one label at each site. One tick rotates the labels and applies $J$ to the one crossing the reversing edge. Extend the word of labels by the rule $w_{i+k}=J(w_i)$. The least tick period is the least shift that fixes this doubled word. If that period divides $k$, all labels are fixed by $J$. This gives one equilibrium when $r$ is odd. If $p$ divides $2k$ and does not divide $k$, then $k$ is congruent to $p/2$ modulo $p$. Take a label with $a\ne J(a)$ and repeat a block consisting of $p/2$ copies of $a$ followed by $p/2$ copies of $J(a)$. This word has least period $p$.
:::

One equilibrium is present for odd $r$ and none for even $r$. For two sites with one reversing response, the only possible nonconstant least period is four. When $r=1$, every trajectory reaches the sole equilibrium. [Periodic-state equivalence](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.periodic_iff_two_rounds) · [Label rotation](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.periodic_word_tick) · [Equilibrium count](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.equilibrium_count)

::: {.theorem #thm-odd-finite-chain-sharp-lag title="Exact transient with odd reversal parity" lean="D5/S1/FixedPoints/OddCyclicFiniteChainsSharpness.synchronous_sharpness"}
For the given positive chain sizes, let $m$ be the smallest and $L$ the longest cyclic run of sites with size above $m$. For each integer $1\le r\le m$, there is a single-reversal cycle with $r$ periodic ranks per site and an initial state that first enters a periodic orbit at tick $k(m-r)+L$.
:::

::: {.proof #pf-odd-finite-chain-sharp-lag}
A travelling coordinate first reaches a smallest site within $L$ ticks. Revisiting it every $k$ ticks samples its full return. The nonperiodic ranks along these visits are distinct. There are at most $m-r$ of them. Periodic membership then propagates along the edges. Applying this to every initial coordinate gives the upper bound. [Lean upper bound](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.synchronous_acceptance)

To attain equality, set $h=m-r$. Put $r$ recurrent ranks in the center. Put transient ranks $u_0,u_1,\ldots,u_h$ around them, with the even indices below the center in increasing order and the odd indices above it in decreasing order. Start at the beginning of a longest run of larger sites. The first $L$ sites have room for all these ranks. At the other sites omit $u_h$. Each ordinary edge preserves these symbols whenever the target has room. When the target omits $u_h$, send it to the neighboring recurrent rank. The reversing edge entering the start reverses the recurrent ranks and sends $u_j$ to $u_{j+1}$, using the same endpoint rule when needed. Every chosen edge has the stated order behavior.

Starting with $u_0$, the travelling value first reaches a recurrent rank after $h$ circuits and the additional $L$ ticks. The other initial coordinates can start among recurrent ranks. If $h=L=0$, take a recurrent start and attain zero. Reflecting the orders transfers the bound and the witness to any prescribed odd sign pattern.
:::

### How many periodic states have each period?

Let $F(t)$ be the number of valid periodic states fixed after $t$ ticks. In particular $F(0)$ counts the whole periodic restriction. Let $r$ be the size of the common periodic alphabet, with the ordinary rotation for even reversal parity and the reversing seam for odd reversal parity.

::: {.theorem #thm-finite-chain-fixed-iterate-count title="The number of periodic states fixed by an iterate" lean="D5/S1/FixedPoints/CyclicFiniteChainOrbitCounts.even_fixed_iterate_count D5/S1/FixedPoints/CyclicFiniteChainOrbitCounts.odd_fixed_iterate_count"}
Set $g=\gcd(k,t)$ and let $f_r=1$ for odd $r$ and $f_r=0$ for even $r$. The even and odd counts are
$$
F_{\mathrm{even}}(t)=r^g,\qquad
F_{\mathrm{odd}}(t)=
\begin{cases}
 r^g & \text{if }t/g\text{ is even},\\
 f_r & \text{if }t/g\text{ is odd}.
\end{cases}
$$
At $t=0$ both counts are $r^k$.
:::

::: {.proof #pf-finite-chain-fixed-iterate-count}
The coordinate permutation given by a shift of $t$ sites has $g$ cycles. An ordinary word fixed by this shift is constant along each cycle, giving one free label per cycle. With a reversing seam, each coordinate cycle traverses the seam $t/g$ times before returning. An even number of traversals permits any initial label and determines the others. An odd number requires the label to be fixed by $a\mapsto r-1-a$. There is exactly one such label for odd $r$, and there are none for even $r$. The conjugacy from the preceding sections transfers both word counts to the periodic states of the finite chains.
:::

::: {.theorem #thm-finite-chain-exact-period-count title="The numbers of states and orbits of least period h" lean="D5/S1/FixedPoints/CyclicFiniteChainExactPeriods.even_exact_period_count D5/S1/FixedPoints/CyclicFiniteChainExactPeriods.odd_exact_period_count"}
For either parity, let $N_h$ count states of least positive period $h$. With $\mu$ the Möbius function,
$$
 N_h=\sum_{d\mid h}\mu(h/d)F(d).
$$
There are exactly $N_h/h$ orbits of length $h$.
:::

::: {.proof #pf-finite-chain-exact-period-count}
A state of least period $d$ is fixed by the $h$-th iterate exactly when $d$ divides $h$. Partitioning the fixed states by their least periods gives $F(h)=\sum_{d\mid h}N_d$. Möbius inversion gives the displayed formula. Each class of states on the same periodic orbit has exactly $h$ elements when its least period is $h$.
:::

With two sites, three periodic labels and one reversing edge, one state is fixed after two ticks and all nine are fixed after four. There is one equilibrium and there are two orbits of length four.

---
