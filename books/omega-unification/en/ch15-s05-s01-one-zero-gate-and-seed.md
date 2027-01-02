# Using One Zero to Prepare the Seed and Gate Address

Use the [six-prime gate address and oriented continuations](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3). Draw one positive zero ordinate from $0<\gamma\le T$, weighted by analytic multiplicity. The phase for a key $k$ is $\{\gamma\log k/(2\pi)\}$. Keep the six address phases and use three more phases at the composite keys $17\cdot29$, $19\cdot31$, and $23\cdot37$. Their fractional phases give the squared plane radius and the two angular coordinates of a Hopf seed. Use a fixed left factor $A$ with $Ai\bar A=(i+j+k)/\sqrt3$ so the two coordinate poles avoid the continuation circles. All nine coordinates now come from the same sampled ordinate. Using [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the uniform Landau formula and the Erdős–Turán–Koksma inequality give box discrepancy $D_T=O(1/\log T)$. The disjoint prime supports make only the six individual prime axes contribute a prime-power term. Each address condition is a finite union of boxes and has probability $1/64+O(D_T)$. Therefore the seed's box discrepancy against Haar coordinates is $O(D_T)$ even after conditioning on any fixed address.

For a turn tolerance $\theta=2r$, the seed belongs to a tube of radius $r$ about a continuation circle. With $h=D_T^{1/3}$, divide the two phase coordinates into squares of side $h$. Use the radial sections at the center of each square with thresholds $r-Ch$ and $r+Ch$ to bound the actual tube. There are $O((r+h)/h^2)$ squares with nonempty sections, each involving a bounded number of radial intervals. The Haar mass between the bounds is $O((r+h)h)$, and the box errors have the same order. Thus the bound $O((r+h)h)$ applies both to the event that some gate qualifies and to the selected gate qualifying. The latter has Haar probability $\sin^2r$ at each address. For the event that some gate qualifies, the Haar cubic correction from intersections is retained as $r\to0$ with $r^6\log T\to\infty$. [Conditional box estimate and tube transfer](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300244489)

## Six-prime preparation and the risk of address observation {#ou-one-zero-address-rank-risk}

A one-side address retains three phase directions, whereas a bilateral address retains six. In the preparation below, $L$ labels chosen before the address have risk gaps of orders $L^{-2/3}$ and $L^{-1/3}$ from their respective full benchmarks. Observing the address before encoding reduces the quantity to encode to one likelihood ratio, giving order $L^{-2}$ in both cases. **MODEL / ARGUED** here denotes the added preparation and its manual proof; the arithmetic inputs are the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [C.1's sharp-height-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). The zero supplies the phase vector. The randomized preparation uses that vector to draw a sign tuple, which selects a divisor address and its gate.

**Preparation and observation order.** Use the [gate table in §15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3), with the fixed prime order

$$
(p_1,\ldots,p_6)=(2,3,5;7,11,13),\qquad
u_j=\gamma\log p_j\bmod2\pi,\quad x_j=\cos u_j.
$$

Choose a cutoff $T$ with a nonempty zero roster. At each independent trial draw a fresh ordinate from $0<\gamma\le T$, weighted by analytic multiplicity. Under $H_0$ the six sign bits are independent and fair. Under $H_1$ first choose one position $j$ uniformly, draw that bit with conditional mean $a x_j$, and independently set the other five bits fair, for fixed $0<a<1$. Thus, for $i=0,1$,

$$
P_i(s\mid u)=2^{-6}(1+i\beta s\cdot x),\qquad
\beta=a/6,\quad s\in\{-1,1\}^6.
$$

Mean $a x_j$ means positive-sign probability $(1+a x_j)/2$. Write $s=(A,B)$ for the left and right trigrams. A positive sign has divisor bit $1$ and a negative sign bit $0$, so the address is $D(s)=\prod_{j=1}^6p_j^{(1+s_j)/2}\mid30030$. Its gate remains $(1+A)q(1-B)/4$, interpreting each sign triple as a pure imaginary quaternion. The right address signs are $B$, while the imaginary part of the right multiplication factor is $-B$.

Retain each trial independently with probability $p_T$, independently of ordinate, address, and hypothesis. From $K_T$ trials observe the retained count $J_T\sim\operatorname{Bin}(K_T,p_T)$, and put $\lambda_T=K_Tp_T$. The visible record $Y=f(s)$ is a deterministic function of the address. Encoding before $Y$ uses a common kernel $Q(\ell\mid\gamma)$; encoding after $Y$ uses $Q(\ell\mid\gamma,Y)$, with at most $L$ labels in either case. The receiver always sees $(Y,\ell)$. The kernel may depend on $T,L$, but is the same under both hypotheses and at every mark, using independent private randomization at each mark rather than a joint encoder. All risks below are optimal equal-prior Bayes error probabilities. The full benchmark observes $(\gamma,Y)$ with exactly the same $Y$, retention, and count.

Under the uniform law on the 64 addresses define

$$
\pi_y=\Pr_{\rm unif}(Y=y),\qquad
b_y=\mathbb E_{\rm unif}[s\mid Y=y],\qquad
K=\sum_y\pi_y b_yb_y^\top.
$$

Discard empty cells. Conditional on phase, the visible address laws under the two hypotheses are $\pi_y$ and $\pi_y r_y(x)$, respectively, where

$$
r_y(x)=1+\beta b_y\cdot x\in[1-a,1+a].
$$

**Which directions survive seed fidelity?** At seed $1$, put $h=d_H(A,B)$. The gate table gives squared fidelity $C=(1-h/2)^2$. Its classes are $h=0,2,\{1,3\}$, corresponding to $C=1,0,1/4$, with uniform masses $1/8,3/8,1/2$. Simultaneous reversal $(A,B)\mapsto(-A,-B)$ preserves $C$ and negates $s$, so $b_C=0$. The same cancellation holds for exact Hamming distance or pass parity alone. Each of these records alone is exactly blind, even with full ordinate disclosure and any labels, at every height and trial count: the risk is $1/2$.

Given $A$ and exact $h$, the conditional mean of each right bit is $(1-2h/3)A_k$, since the $h$ flipped positions are uniform among the three positions. Pooling $h=1,3$ with weights $3:1$ gives mean zero. Hence

$$
b_{A,C}=(A,\rho_C A),\qquad
(\rho_1,\rho_0,\rho_{1/4})=(1,-1/3,0),\qquad
\mathbb E\rho_C=0,\quad\mathbb E\rho_C^2=1/6.
$$

For each $C$, $A$ remains uniform, so $\mathbb E AA^\top=I_3$. These averages give every matrix entry in the table. With only pass parity added, each right bit has mean zero in both parity classes. Adding parity leaves the single-side likelihood ratio unchanged and its active rank remains three.

| Visible record $Y$ | $b_y$ | $K$ | Active dimension $d$ | Pre-address exponent $q_{\rm pre}$ | Post-address exponent $q_{\rm post}$ |
| --- | --- | --- | ---: | ---: | ---: |
| Left trigram $A$, or $A$ with pass parity | $(A,0)$ | $\operatorname{diag}(I_3,0)$ | $3$ | $2/3$ | $2$ |
| Right trigram $B$, or $B$ with pass parity | $(0,B)$ | $\operatorname{diag}(0,I_3)$ | $3$ | $2/3$ | $2$ |
| Both sides $(A,B)$ | $(A,B)$ | $I_6$ | $6$ | $1/3$ | $2$ |
| Left trigram with $C$ | $(A,\rho_C A)$ | $\operatorname{diag}(I_3,I_3/6)$ | $6$ | $1/3$ | $2$ |
| Right trigram with $C$ | $(\rho_C B,B)$ | $\operatorname{diag}(I_3/6,I_3)$ | $6$ | $1/3$ | $2$ |

Thus one side with seed fidelity restores the six-dimensional pre-address exponent even when several addresses on the other side remain compatible. The rank comes from the second moment of conditional sign means, rather than the number of visible addresses.

**Risk theorem, with a manual proof for this preparation.** For each record in the table, restrict $K$ to its $d$ active coordinates; this restriction is positive definite. Write $R^o_{T,L}(Y)$ for the optimal label risk, $G_T(Y)$ for the full benchmark, and $\Delta^o_{T,L}=R^o_{T,L}(Y)-G_T(Y)$, for $o=\mathrm{pre},\mathrm{post}$. Replacing the phases by independent Haar angles while keeping the same actual count $J_T$ gives the gap $\Delta^o_{h,T,L}$. Put

$$
q_{\rm pre}=2/d,\qquad q_{\rm post}=2,\qquad
\rho_T=C_0/\log T.
$$

For each fixed $a\in(0,1)$ and finite $\Lambda$, there are positive constants $c_a,C_a,C_{a,\Lambda},C_0$ such that, for sufficiently large $T$, all integers $L\ge1$, and $\lambda_T\le\Lambda$,

$$
\begin{aligned}
c_a\Pr(J_T=2)L^{-q_o}
&\le\Delta^o_{h,T,L}\le C_{a,\Lambda}L^{-q_o},\\
\Pr(J_T=2)\bigl(c_aL^{-q_o}-C_a\rho_T^2\bigr)
&\le\Delta^o_{T,L}
\le C_{a,\Lambda}\bigl(L^{-q_o}+\rho_TL^{-q_o/2}\bigr).
\end{aligned}
$$

Constants may depend on the fixed six primes and chosen record, but not on the encoder, $L,K_T,p_T$. If $p_T\to0$ and $\lambda_T\to\lambda\in(0,\infty)$, the actual optimal risks in both orders converge, for each fixed $L$, to their Haar–Poisson optimal risks. The limiting gaps, as functions of $L$, have order $\Theta_{a,\lambda}(L^{-q_o})$. In joint limits the same sharp orders hold throughout $L\le c(\log T)^d$ before the address and $L\le c\log T$ after it, for a sufficiently small fixed $c>0$. These ranges are sufficient conditions, without a necessity assertion.

**Proof dependencies.** Address averaging first identifies the active phases and nondegenerate matrix. Haar likelihood densities then give the grid upper bound and the two-mark curvature lower bound. Finally, C.1 on a finite Fourier box and bounded-displacement jitter transfer the bounds to actual zeros. The upper bound below uses the active cosine coordinates.

Write $X(u)$ for the active cosine vector. Under $H_0$, $Y$ is independent of phase. The likelihood ratio depends only on active cosines and $Y$, so averaging any ordinate encoder conditional on the active phase preserves its output laws under both hypotheses. Before the address this average is independent of $y$; afterward average separately for each $y$. The precise ordinate and extra phases are also ancillary given the active phase. This reduction holds at finite cutoff and does not require independent coordinates in the finite-height phase law.

Under Haar, the active cosines are independent with density $f(t)=1/(\pi\sqrt{1-t^2})$, $-1<t<1$. Each nonzero $b_y$ has at least three coefficients of absolute value one, and $f\in L^{3/2}$. Two applications of Young's inequality give $f*f\in L^3$ and then $f*f*f\in L^\infty$. Convolving the remaining independent scaled arcsine terms, which are probability measures, preserves boundedness. The sum density has a positive lower bound on every compact interval inside its support: for a target $t$, choose the nonzero summands at interior points proportional to their support radii, let the first summands vary in a small box, and use the last to supply the remainder. Each density has a positive lower bound on these small intervals; a finite cover makes the bound uniform on a compact interval. Therefore $Z=\log r_Y(X)$ under $H_0$ has a bounded mixture density, positive uniformly on an interval about zero. Since $1-a>0$, the log and reciprocal changes of variables have bounded derivatives. Every sum of $m\ge1$ independent copies of $Z$ has density bounded by the same one-mark bound.

Before the address, uniformly partition the active cosine cube into $n^d\le L$ boxes, with $n=\lfloor L^{1/d}\rfloor$. After the address, partition the bounded common range of $\log r_y$ into $L$ intervals. Testing with representatives of the boxes or intervals gives one-mark log error at most $C_a\delta$, where $\delta=L^{-1/d}$ before the address and $\delta=L^{-1}$ afterward. At count $m$, disagreement with the full test requires $|\sum Z_j|\le C_am\delta$. This band has $H_0$ probability at most $C_am\delta$, and the excess-risk integrand is $|e^{\sum Z_j}-1|/2\le C_am\delta e^{C_am\delta}$. Thus the conditional gap is at most $C_a^m m^2\delta^2$; the gap at $m=0$ is zero. Exact preservation of the one-mark test is unnecessary. The bound

$$
\mathbb E e^{tJ_T}\le\exp\{\lambda_T(e^t-1)\},\qquad t\ge0,
$$

sums these polynomial-times-exponential bounds uniformly, proving the Haar upper bound.

Two retained marks give a quadratic penalty for erasing likelihood information. The matrix $K$ makes this a squared error in the active cosine coordinates before the address. After the address it is a squared error in one likelihood ratio. The full argument includes the Landau bound over the frequency box and the transfer to the finite roster. [Lower bounds and finite-height comparison](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof)

**Oriented Hopf records and endpoints.** In the [bilateral Hopf cuts certificate](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts), take $q=[1:2:3:4]$, unit pole $n=(1,2,0)/\sqrt5$, and read $g n\bar g/\|g\|^2$ for $g=(1+A)q(1-B)/4$. Exact integer comparison of all 2016 address pairs gives 64 distinct oriented records with minimum squared chord distance $2/375$. The record and bilateral address therefore determine each other, so the bilateral rates apply unchanged. In a separately specified report scheme with Euclidean chord error $\|z-y_s\|\le\varepsilon$ from the ideal unit vector $y_s$, nearest-ideal-vector decoding is correct on every trial when $\varepsilon<\sqrt{2/375}/2$: every pair of ideal vectors is farther apart than $2\varepsilon$. This is a finite-code geometric conclusion under that error scheme.

The benchmarks throughout are Bayes experiments with the same visible record. They do not import guarantees for raw norm-five reports or derive a physical instrument from a mathematical record. At $a=0$ or with no retention, all risks are exactly $1/2$; if $\lambda_T\to0$ they tend to $1/2$. The theorem fixes $0<a<1$ and makes no uniform-constant assertion as $a\downarrow0$ or $a\uparrow1$; its proof does not cover the zero-likelihood endpoint $a=1$. At fixed finite $T$, enough labels to record every distinct ordinate give zero gap, so a uniform positive lower bound cannot extend to unrestricted $L\to\infty$. The randomized preparation makes no claim for arbitrary deterministic native sampling.

## Mixing preparation while usually keeping the native address {#ou-one-zero-native-random-mixture}

**MODEL / ARGUED** At each mark, draw a fresh independent hidden coin to select between the native deterministic selector and the affine randomized preparation above; its law is the same under both hypotheses. Each trial uses $s_0=\operatorname{sign}x$ under both hypotheses with probability $1-t$, and uses the displayed $P_i(s\mid u)$ with probability $t$, taking zero coordinates positive. Keep the six primes, literal gate signs, independent trials, common per-mark encoding kernels, and count mechanism. Fix the exact left trigram, right trigram, or bilateral sign record $Y$ throughout an experiment. The full benchmark still observes the same $(\gamma,Y)$.

At $t=0$, the encoding orders simulate each other exactly and every label budget and count has risk $1/2$. At every fixed $t>0$, the positive-rate Haar–Poisson experiment retains the sharp pre-address exponents $L^{-2/3}$ on one side and $L^{-1/3}$ bilaterally, and the post-address exponent $L^{-2}$. In this positive-rate experiment, a quadratic coefficient uniform over $0<t\le1$ requires preserving the optimal one-mark decision first. The minimum pre-address budgets are $14$ on one side and $94572$ bilaterally. The post-address minimum is $2$. At or above the respective thresholds,

$$
\Delta^o_{h,L}(t)=\Theta_{a,d,\lambda}(t^2L^{-q_o}),
\qquad q_{\rm pre}=2/d,\quad q_{\rm post}=2,
\quad 0<\lambda<\infty.
$$

A fixed budget below threshold instead has gap $\Theta(t)$ as $t\downarrow0$. In the two-mark lower bound, the first nonmatching address's mass and the decision curvature supplied by the second mark each contribute one factor $t$. Finite height retains uniform bounds and the original sufficient label growth ranges. See [Appendix G's mixture analysis](appendix-g-native-random-mixture.md#ou-native-random-mixture) for the exact experiment, threshold proof, upper and lower bounds, and bounded-jitter transfer. The proved invertible oriented bilateral Hopf record is covered as well.

**One side together with seed fidelity.** Change the visible record to $Y=(A,C)$, with $C=(1-d_H(A,B)/2)^2$, keeping the full $(\gamma,Y)$ benchmark with the same $Y$. The native matching score can now be negative. At $x=(e,e,e,9/10,-e,-e)$ with $0<e<1$ the native cell remains $((+,+,+),0)$, and its score is $\beta(11e/3-3/10)$, crossing zero at $e=9/110$. This signed native direction changes the coefficient in the mixing proportion. For fixed $0<a<1$ and any fixed positive Poisson rate, uniformly over all $0<t\le1$ and integers $L\ge1$,

$$
\begin{aligned}
\Delta^{\rm post}_{h,L}(t)&=\Theta_{a,\lambda}(tL^{-2}),\\
\Delta^{\rm pre}_{h,L}(t)&=\Theta_{a,\lambda}
\bigl(\max\{tL^{-2},t^{11/6}L^{-1/3}\}\bigr).
\end{aligned}
$$

The terms cross at $L\asymp t^{-1/2}$. The two-mark loss weights squared error in the native direction by $t$ and in the other five directions by $t^2$, giving a six-dimensional distortion matrix of determinant $\Theta(t^{11})$. After seeing $Y$, only a scalar needs encoding. The right side together with $C$ has the same rates, and the gap at $t=0$ is exactly zero. The [fidelity-mixture proof in Appendix G](appendix-g-native-random-mixture.md#ou-native-mixture-fidelity) gives constructive upper bounds, lower bounds with the actual $\Pr(J=2)$, and all proof dependencies. It also gives finite-height estimates for independent Binomial or Poisson counts with bounded mean. With two-mark mass bounded below, sufficient ranges preserving the orders are $L\le c\log T$ after the address and $L\le c\max\{\log T,t^{5/2}(\log T)^6\}$ before it. These additional results are written proofs within the preparation model, using the preceding frozen RH and Landau inputs for the arithmetic part.

**The distinction for arbitrary address coarsenings.** For any $Y=f(s)$, take $b_y=\mathbb E[s\mid y]$ under uniform addresses. The native score $\beta b_{f(\operatorname{sign}x)}\cdot x$ is nonnegative throughout the cosine cube exactly when each coordinate in every fiber is fixed to one sign or exactly balanced. A coordinate that varies without balancing lets its minority sign dominate in magnitude, producing a negative native direction. The same fiber also has a positive native patch. Under Haar phases and a fixed count law with $\Pr(J=2)>0$, these give a genuine fixed-budget $\Theta_L(t)$ loss in both orders, even after preserving one-mark signs.

When the nonnegative criterion holds and the partition is informative, put $V=\operatorname{span}\{b_y\}$ and $d=\dim V\ge1$. Every phase law has an $O(t^2)$ upper bound for $L\ge N(f)$ before the address and $L\ge2$ after it, where $N(f)$ counts the open chambers of the nonzero-row hyperplanes in $V$; these are the respective exact sign thresholds. At these budgets, apart from exact one bit, the sharp positive-rate Haar–Poisson orders are $t^2L^{-2/d}$ before the address and $t^2L^{-2}$ after it. Exact one bit $f(s)=s_1$ instead has $\Theta(t^3L^{-2})$ in both orders for $L\ge2$. It has the same $K=e_1e_1^\top$ as $f(s)=(s_1,s_2s_3)$, but the latter has positive nonmatches and recovers the quadratic coefficient. Parity $s_2s_3$ alone is completely blind, with $d=0$ and every risk gap zero. [Appendix G's classification of all partitions](appendix-g-native-random-mixture.md#ou-native-mixture-partitions) gives exact chamber thresholds, joint signed rates, the probability-aware binning proof, and finite-height ranges. It retains the actual count factors and requires no globally bounded score density.

**Reading two divisibility flags together.** The unit-seed mod-four passage flag is blind on its own, but it can be paired with eligibility of the fixed-background singleton instruction $[1/D(s)]$ on the same six-prime address. At background $n=13$, the other five primes are missing: eligibility alone reads their combined phase direction, while the joint record also reveals the prime-$13$ direction, raising the rank from one to two. With exactly one missing prime the rank stays one, but native mixture risk changes from the single bit's $t^3L^{-2}$ to the joint record's $t^2L^{-2}$ for $L\ge2$. The [divisibility-flag classification in Appendix G](appendix-g-native-random-mixture.md#ou-native-mixture-divisibility-flags) gives guard semantics, fibers, scores, sign budgets and finite-height conditions for every missing-prime case; each experiment uses its full benchmark with the same record.

For a fixed nonadaptive eligibility list reading one full address, multi-prime probes cannot reduce the worst-case correction budget. Allow at most $e$ flips and $f$ marked erasures, and put $q=2e+f+1=2h+o$ with $o\in\{0,1\}$. The minimum is $6q$ scalar reads without parity, $6h+5o$ with an extra reliable parity flag, and $7h+6o$ total ordinary reads when corruptible parity copies can be chosen and each is counted. [Appendix G's sharp readout budgets](appendix-g-native-random-mixture.md#ou-native-mixture-probe-budget) proves all mixed flip and erasure boundaries, gives concrete background integers, and transfers the original risk comparison when only the decoded address is retained.

Choosing queries adaptively from earlier replies gives the exact budget $7e+6+f$ without parity and $6e+5+f$ in each class with extra reliable parity. Optional corruptible mod-four reads, each counted, leave the optimal total at $7e+6+f$. The [adaptive readout proof in Appendix G](appendix-g-native-random-mixture.md#ou-native-mixture-adaptive-probe-budget) gives attaining schedules and adversarial lower bounds with a fixed true address, preserving the original phase-risk comparison after decoding.

## One and two orthogonal updates prepared from the same zero {#ou-one-zero-native-axis-ticks}

`MODEL` Fix the ray $[q]$ of a nonzero integer quaternion. In the 12-bit little-endian catalogue, the consecutive three-bit blocks control left beat one, left beat two, right beat one and right beat two. A set bit selects a minus sign. Use the depth-two native addresses $450,452,449$. Their right factors are the real-unit ray and their left factors are the rays of $i,j,k$, respectively. At each update multiply the current representative on the left by the chosen coordinate unit. One positive ordinate supplies the prime-2 phase $x=\{\gamma\log 2/(2\pi)\}$ for a whole trajectory. Divide the circle into six equal half-open intervals to choose an ordered distinct pair $(a,b)$ in lexicographic order. At each subsequent decision the first fraction $r$ of the current interval returns to the axis used two positions ago, and the remaining fraction $1-r$ selects the third axis. Continue within the chosen subinterval. Under uniform phase the return decisions are independent, with $0\le r\le1$. [Bilateral address encoding](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py) [Gate addresses, conditional intervals and product convention](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/phase-word-horizon.md)

`ARGUED / CERT` One update gives $[a q]$ and two give $[b a q]$. The latter is the ray obtained using the third axis, since the product of two distinct coordinate units is the remaining unit up to sign. Thus at either depth the endpoint alone gives each of three rays with probability $1/3$ under uniform phase. Along an actual trajectory the first three rays are pairwise orthogonal exactly when the first two axes differ. The first four are pairwise orthogonal when this holds and the third axis equals the first, and only then. These criteria apply at every nonzero integer starting representative because common right multiplication by $q$ scales all dot products by $q\cdot q$. The external replay uses the strict OmegaInit and OmegaMath sources at trureturing commit `3c2b40898227cb21e1bb59aaa3060dec83c488d8`. Its mathematical imports are rooted at `OmegaNativeAxisTriples` and `OmegaMath.Ternion.Heap.Core`. It selects the two finite tables `threeCriterion`, `fourCriterion`, their general forms `threeSuccessive`, `fourSuccessive`, and `Omega.Ternion.triad_left_absorption`. The 286 declarations reachable from these five roots replay in a fresh kernel with zero axioms. For nonzero integer quaternions $x$ and $z$, the [frozen left absorption theorem](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption) gives signed rational proportionality between $(x\bar x)z$ and $z$. The quaternion norm identity gives the positive integer multiplier $x\cdot x$. The D5 frozen record at `5248a0acf8a75fe41db19b14917971dac22f1322` reports the results of compiling the module on the official Lean (`Init`) and strict `OmegaInit` backends and comparing the two declaration interfaces. The frozen row records equal statement-type addresses and separately measured axiom sets of `[propext]` for the official build and `[]` for the strict build. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/Golden/Frozen/state/D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lean.json) · [Paired-build procedure](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/src/D5Checks/portable.py) · [Finite criteria and transport](https://github.com/the-omega-institute/trureturing-experiments/blob/c3dfb5d60a96728381231d39b8177847c598981e/experiments/ch39-omega-research/replay/native-axis-order/OmegaNativeAxisTriples.lean) · [Ternary absorption](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Ternion/Heap/Core.lean). [Strict proof and from-source replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c3dfb5d60a96728381231d39b8177847c598981e/experiments/ch39-omega-research/replay/native-axis-order/strict-native-axis.md)

`CERT` For the first 384 positive ordinates the one- and two-update endpoint counts on $(i,j,k)$ are $(118,148,118)$ and $(120,143,121)$, with total-variation distance $5/384$. For pointwise agreement at the same input, fix the first observation phase and apply a common change $x\mapsto\varepsilon x+\theta$ only to the second, with $\varepsilon\in\{-1,1\}$. For the given order of the six cells, even allowing a fixed relabeling of the three rays gives a maximum uniform-phase agreement of $1/2$. The one-update labels come in three adjacent equal pairs, while neighboring two-update labels always differ. The six aligned rotations match at most three cells, and intermediate shifts linearly interpolate the adjacent aligned scores. For the same 384 ordinates, a sweep of all crossings gives an exact maximum of 220 matches. With the original labels a shift of $22095/32768$ of a turn attains it. [Clock shifts and interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/4178f58a19cef31ef3aadbcda250c274f0f4ae0c/experiments/ch39-omega-research/replay/native-axis-order/rigid-endpoint-angles.md)

`ARGUED` Next record the whole sequence of ticks. Write $A_j$ for the single-update axis and $C_j=A_{2j-1}\oplus A_{2j}$ for the projective product of two updates, with $\oplus$ the Klein four-group operation on the four coordinate rays. Compare the first $m$ recorded increments at each clock speed. At $r=0$ the fine record repeats $(a,b,c)$ and the coarse record repeats $(c,b,a)$, so the uniform initial ordered pair gives equal record laws at every length. At $r>0$ a coarse increment repeats its predecessor with probability $r^2$, while successive fine increments always differ. On the rare-return scale $r\to0$, $mr\to\lambda>0$, adjacent repeats have vanishing probability, whereas triples with matching outer labels and a different middle label occur on a nonvanishing scale. When $r\to0$ and $mr\to\lambda<\infty$, the full-record distance tends to $\|\operatorname{Pois}(\lambda)-\operatorname{Pois}(2\lambda)\|_{\mathrm{TV}}$. The coarse record admits a coupling to a single-update word with return probability $2r-r^2$. For $m\ge2$, the fine and auxiliary return counts have laws $\operatorname{Bin}(m-2,r)$ and $\operatorname{Bin}(m-2,2r-r^2)$. The difference between the full-record distance and the distance between these two binomial laws is at most $(7m-13)r^2$ for $m\ge2$. When $mr\to\infty$, the record distance tends to one. Each coarse increment consumes two selected coordinate updates, hence four primitive bilateral beats. [Full-path coupling and finite examples](https://github.com/the-omega-institute/trureturing-experiments/blob/b3129a201144976bb4c7156e0ded26a6da74418a/experiments/ch39-omega-research/replay/native-axis-order/time-decimation.md)

For the actual ordinate sample, the critical-line input used in this section and the explicit formula give prime-2 circular interval discrepancy $O(1/\log T)$. As $T\to\infty$, take $0<r=r_T\to0$ and compare $m=m_T$ increments at each clock speed. If $\log(1/r)=o(\log\log T)$, the critical limit and the limit of one both hold for the empirical comparison. For the former, retain only the prepared fine-axis words with at most $K$ returns. When $m=1$, each observation depends only on the initial cell. Both laws are uniform on the three axes under Haar phase. Writing $D_T$ for the circular interval discrepancy of the prime-2 phase, the empirical law of the six cells lies within $3D_T$ of the uniform cell law in total variation. Its two observed laws therefore lie within $6D_T$ of each other. For $m\ge2$, words of lengths $m$ and $2m$ use $m-2$ and $2m-2$ decisions, respectively. Each retained word occupies one interval. Sum the interval errors on these words and bound the remaining deficit in empirical mass by the corresponding Haar binomial upper tail. For the second clock, take the products of successive disjoint pairs in the length-$2m$ words. This map of the empirical and Haar laws cannot increase their total variation. Let $T\to\infty$ and then $K\to\infty$. For the latter, first restrict to a prefix at a fixed critical parameter and then take a limit. Each record is prepared using one and the same ordinate throughout. [Growing records and the quantitative transfer condition](https://github.com/the-omega-institute/trureturing-experiments/blob/2ba228875a8b5ecd17f3e1a711a8d6dca0d2ef1b/experiments/ch39-omega-research/replay/native-axis-order/rare-phase-resolution.md)

**How long does the repeat signal survive?** Two returns in one decision block give exactly one repeated coarse axis. The coarse clock then returns to its projective endpoint in two ticks, while the signed spinor reaches its antipode. If $mr^2\to\lambda>0$, let $D$ bound the circular interval discrepancy and put $a=\lim r\log(1/D)/\log(1/r)$. For $a>2\lambda$ the repeat probability tends to $1-e^{-\lambda}$. For $a<2\lambda$ its minimum over the allowed phase laws tends to $1-e^{-a/2}$. Taking $D=C/\log T$ applies the corresponding bounds to the zero sample counted with multiplicity.

With a known starting spinor, one Hopf endpoint scalar per tick suffices to identify the first repeat. For at least three ticks, requiring correct decisions on every path with closed error intervals at each tick gives the sharp conditions $\eta<1/3$ for preassigned receiving directions and $\eta<1/2$ for directions chosen from earlier reports. [Phase resolution and the first repeat of a native axis](appendix-g-native-axis-repeat-resolution.md) gives the complete-record extremum under one phase law, the critical window, the first-repeat distribution across all horizons and the obstructions at the error thresholds.

## Predictive memory after doubling the clock {#ou-one-zero-axis-predictive-memory}

`ARGUED` Uniform endpoints at one tick do not ensure equivalence when the observation history is used to predict the next tick. Keep the [native axis clocks](#ou-one-zero-native-axis-ticks), with their six initial cells in lexicographic order, fixed return probability and two-update projective product. Under uniform phase the fine record has finite Markov order, whereas the coarse record has no finite Markov order at every return probability strictly between zero and one. Order $k$ here means that the next-label law conditional on any positive-probability finite history of length at least $k$ depends only on its last $k$ labels. Write $m_A,m_C$ for the least orders of the fine and coarse records, using infinity when no finite order exists. Write $h_C$ for the minimum number of hidden states needed to generate the coarse record, allowing labels on hidden-state transitions, that is, an edge-emitting hidden Markov model. The exact classification is

$$
\begin{array}{c|c|c|c}
r&m_A&m_C&h_C\\ \hline
0&2&2&6\\
1/2&1&\infty&3\\
0<r<1,\ r\ne1/2&2&\infty&6\\
1&2&1&3
\end{array}
$$

The two native records have equal laws at every finite length if and only if $r=0$. In the interior, the distinction goes beyond the failure of any one fixed order: finite histories yield infinitely many different next-label laws. We give a written proof of these claims, then transfer one observable prediction gap to the finite-height ordinate sample.

Put $s=1-r$ and use two consecutive fine axes and their third axis as the hidden state:

$$
X_n=(A_n,A_{n+1},A_n\oplus A_{n+1})=(a,b,c),\qquad
P((a,b,c),(b,a,c))=r,\quad
P((a,b,c),(b,c,a))=s.
$$

Each fine transition permutes the six triples of distinct axes, so the uniform initial law $\pi=(1,1,1,1,1,1)/6$ supplied by the six cells is stationary. The coarse label is the third coordinate of $X_{2j-1}$, with hidden transition matrix $T=P^2$. Denoting return and third-axis decisions by $\mathrm R$ and $\mathrm T$, the two-decision table is

$$
\begin{array}{c|cccc}
&RR&RT&TR&TT\\ \hline
X'&(a,b,c)&(a,c,b)&(c,b,a)&(c,a,b)\\
T(X,X')&r^2&rs&rs&s^2
\end{array}
$$

Thus at hidden state $(a,b,c)$ the next coarse label is $a,b,c$ with probabilities $rs,s,r^2$, respectively. The fine record instead returns to its penultimate axis with probability $r$ and takes the third axis with probability $s$. The two-axis histories $ab$ and $cb$ predict the next axis $a$ with probabilities $r$ and $s$, so its least order is two when $r\ne1/2$. At $r=1/2$, given the current axis, the next axis is uniform on the other two independently of the earlier history, giving least order one; the prohibition of adjacent equal labels rules out order zero.

### A common suffix preserves an observable gap

Fix $0<r<1$, distinct labels $x,y,z$ and an integer $k\ge1$. After observing $xz$, the unnormalized weights of the final hidden states $(x,y,z),(y,x,z)$ are $(s,rs)/6$. The first receives the $TT$ and $TR$ paths, with mass $(s^2+rs)/6$; the second receives $RT$. A coarse label can remain unchanged only through $RR$, which preserves the hidden state, so each hold multiplies both weights by $r^2$. Consequently the two histories have equal mass, and

$$
\begin{aligned}
\mu_k
&=\Pr(C_1\cdots C_{k+1}=xz^k)
=\Pr(C_1\cdots C_{k+1}=yz^k)
=\frac{(1-r^2)r^{2k-2}}6,\\
\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=xz^k)
&=\frac{2rs}{1+r},\\
\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=yz^k)
&=\frac{s(1+r^2)}{1+r},\\
\delta&=\frac{s(1+r^2)-2rs}{1+r}=\frac{s^3}{1+r}>0.
\end{aligned}
$$

These histories have the same suffix of length $k$ and positive mass, yet their predictions differ by $\delta$. This rules out every finite Markov order. At the fair point $r=1/2$, it gives a direct finite test: the two predictions are $1/3$ and $5/12$, with gap $1/12$, for every $k\ge1$.

To obtain infinitely many predictions, take a history alternating between two fixed labels, of length $n+2$. Let $p_n$ be the posterior probability that the first coordinate of the final hidden triple equals the penultimate observed label. The first two labels give $p_0=1/(1+r)$. On one more alternation, the table gives

$$
\begin{aligned}
p_{n+1}&=\frac{rp_n+s(1-p_n)}{r+s(1-p_n)},\\
\frac{p_{n+1}}{1-p_{n+1}}
&=\frac{p_n}{1-p_n}+\frac{s}{r},\qquad
p_n=\frac{1+ns}{1+r+ns}.
\end{aligned}
$$

The probability that the next label returns to the penultimate label is $s(1-sp_n)$. Fixing the parity of $n$ fixes the last two labels, while $p_n$ strictly increases, so these next-label laws are distinct.

The endpoints follow directly from the transition table. At $r=0$, the coarse record is a uniform mixture of the two orientations of a three-cycle; the last two labels determine the orientation and one label does not, giving least order two. The fine record has the same uniform mixture of directed cycles, so the two records agree at every finite length. At $r=1$, the coarse record chooses a uniform label and remains constant, giving least order one. For every $r>0$, two consecutive coarse labels agree with probability $r^2$, whereas fine labels never agree, so two ticks already distinguish the clocks.

### A sharp lower bound on hidden states

For finite label words $u,v$, including the empty word, define the word-probability matrix $H(u,v)=\Pr(C_1\cdots C_{|uv|}=uv)$. Its rank is the supremum of the ranks of its finite submatrices. If an edge-emitting model has $n$ states, initial row vector $\alpha$ and nonnegative label matrices $E_c$, then $H(u,v)=\alpha E_uE_v\mathbf1$, with the identity matrix for the empty word, so $\operatorname{rank}H\le n$.

For the present six-state model, let $R_u$ be the unnormalized distribution of the last hidden state after word $u$, and let $O_v$ be the column of probabilities of emitting $v$ starting immediately at a given hidden state. Set $R_{\varnothing}=\pi$ and $O_{\varnothing}=\mathbf1$. One hidden transition separates the words, giving

$$
H(u,v)=R_uTO_v.
$$

This also covers empty words because $\pi T=\pi$ and $T\mathbf1=\mathbf1$. Now label the axes $0,1,2$. For each $c$, take $d=c+1\pmod3$ and let $e$ be the third label. Select the six rows $(c,dc)_{c=0,1,2}$ and the six columns $(c,cd)_{c=0,1,2}$. Grouping hidden states into blocks $((d,e,c),(e,d,c))$, the row and column matrices are each direct sums of three two-dimensional blocks, respectively

$$
B_R=\frac16\begin{pmatrix}1&1\\s&rs\end{pmatrix},\qquad
B_O=\begin{pmatrix}1&rs\\1&s\end{pmatrix},\qquad
\det B_R=-\frac{s^2}{36},\quad \det B_O=s^2.
$$

Both six-dimensional matrices are invertible when $r<1$. Independently group the rows of $P$ by the second coordinate of the source and the columns by the first coordinate of the target. Ordering the two possibilities within each group gives three identical blocks

$$
\begin{pmatrix}r&s\\s&r\end{pmatrix},\qquad
r^2-s^2=2r-1.
$$

Thus when $r\ne1/2$, both $P$ and $T$ are invertible, and the selected six-dimensional submatrix of $H$ is invertible as well. This proves the six-state lower bound for $r<1$, $r\ne1/2$, attained by the original six-state model. At $r=1/2$, the rank of $P$ is three, so the factorization gives $\operatorname{rank}H\le3$; the one-letter submatrix gives the matching lower bound:

$$
\bigl(H(c,d)\bigr)_{c,d=0}^2
=\begin{pmatrix}
1/12&1/8&1/8\\
1/8&1/12&1/8\\
1/8&1/8&1/12
\end{pmatrix},\qquad
\det\bigl(H(c,d)\bigr)_{c,d=0}^2=\frac1{1728}.
$$

There is an explicit three-state realization at the fair point. The hidden state $b$ is the boundary axis immediately before a new pair of fine axes, and $d$ is the second axis in that pair; the transition emits their projective product $c$. The first axis must be the third of $c,d$, and it differs from $b$ precisely when $b\in\{c,d\}$. The fair fine clock chooses uniformly between the other two axes at every step, so

$$
E_c(b,d)=\frac14\mathbf1_{\{c\ne d,\ b\in\{c,d\}\}}.
$$

The sum of these matrices is stochastic. Starting with a uniform boundary, each ordered pair of distinct axes has two possible preceding boundaries, with probability $2(1/3)(1/4)=1/6$, matching the six initial cells. This model therefore generates the same coarse record and attains the three-state lower bound. At $r=1$, three absorbing states each emitting their own label suffice; the one-letter submatrix is $(1/3)I_3$, of rank three, so no further reduction is possible.

### Transfer from phase intervals to finite height

Let $\widehat{\Pr}_T$ be empirical probability over positive ordinates of height at most $T$, counted with analytic multiplicity, each still preparing a whole record. This is where we use the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), [C.1's Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) and the [preceding phase-interval estimate](#ou-one-zero-native-axis-ticks), with circular interval discrepancy $D_T=O(1/\log T)$.

Each history $xz^k$ or $yz^k$ occupies at most three phase intervals: the first coarse-label change has the three fine-decision paths $TR,RT,TT$, each including its determined first pair of fine axes, and each later hold has the unique extension $RR$. Requiring the next label to be $x$ allows at most two extensions of each path, so each joint event occupies at most six intervals. The empirical error in the history mass is therefore at most $3D_T$, and that in the joint mass is at most $6D_T$. If $\mu_k>3D_T$, then for $h\in\{xz^k,yz^k\}$,

$$
\left|
\widehat{\Pr}_T(C_{k+2}=x\mid C_1\cdots C_{k+1}=h)
-\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=h)
\right|
\le\frac{9D_T}{\mu_k-3D_T}.
$$

Indeed, divide the difference in joint masses by the empirical history mass and add the denominator error, giving numerator bound $6D_T+3D_T$. Subtracting the first empirical prediction from the second gives a gap whose error relative to $\delta$ is at most $18D_T/(\mu_k-3D_T)$. This is also a finite-sample criterion: whenever this bound is less than $\delta$, the empirical predictions remain strictly different.

Fix any $0<r<1$. If the growing integer history length $k=k_T\ge1$ satisfies

$$
r^{2k_T-2}\log T\longrightarrow\infty,
$$

the empirical prediction gap converges to $s^3/(1+r)$. For example, for fixed $0<\varepsilon<1$, it suffices to take

$$
1\le k_T\le
\frac{(1-\varepsilon)\log\log T}{2\log(1/r)}
$$

This transfer compares the phase-interval counts of the initial histories directly and requires no stationarity assumption on the finite ordinate sample. The predictive-memory distinction at a fixed interior return rate therefore remains observable in finite histories growing with height.

## One orientation bit recovers the two-update record {#ou-one-zero-axis-order-bit}

`MODEL / ARGUED` Keep the native gates, preparation from one zero phase and unsigned axis labels above. Adding one orientation bit to each paired projective product recovers all $2m$ consumed fine axes from $m$ readings, pointwise and conversely. This adds a readout channel. The existing ordered preparation controller can compute the bit without more phases; we give geometric realizations using an intermediate Hopf reading and a prescribed minimizing circular arc.

First fix the signs of the representatives. The [pinned address encoding](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py) groups the twelve bits into three-bit blocks $L_1,L_2,R_1,R_2$, with a set bit selecting a minus sign. Put

$$
h_t=(1,1-2\operatorname{bit}_0(t),1-2\operatorname{bit}_1(t),1-2\operatorname{bit}_2(t)).
$$

Under the [bilateral gate convention](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3), two beats compose as

$$
q\longmapsto\frac{(h_{L_2}h_{L_1})q\,\overline{h_{R_2}h_{R_1}}}{16},\qquad
\overline{h_{R_2}h_{R_1}}=\bar h_{R_1}\bar h_{R_2}.
$$

Direct integer multiplication gives $h_0h_2=4i$, $h_0h_4=4j$, $h_0h_1=4k$ and $h_0h_7=4$. Thus the blocks $(2,0,7,0)$, $(4,0,7,0)$, $(1,0,7,0)$, at addresses $450,452,449$, act after positive normalization by left multiplication by positive $i,j,k$, respectively. Each such axis update still consumes two beats; a pair consumes four.

Represent the three unsigned axes by positive $i,j,k$. Let $B_j=A_{2j}A_{2j-1}$ be the signed product and $C_j$ its unsigned axis label. The complete inverse table is

$$
\begin{array}{c|rrrrrr}
(a,b)&(i,j)&(i,k)&(j,i)&(j,k)&(k,i)&(k,j)\\ \hline
ba&-k&+j&+k&-i&-j&+i
\end{array}
$$

Each fiber $C_j=c$ contains exactly two opposite orders, and $ab=-ba$. Writing $B_j=\epsilon_j C_j$, the sign $\epsilon_j\in\{-1,1\}$ is the required bit. The six outputs are distinct, so decoding each pair recovers all $2m$ fine axes; pairwise multiplication gives the inverse map. This holds for every prepared phase and every $r\in[0,1]$, including finite actual-zero samples.

The endpoint projective quaternion ray satisfies $[baQ]=[abQ]$. For every purely imaginary unit pole $p$, the terminal Hopf reading $H_p(u)=up\bar u/\lVert u\rVert^2$ satisfies $H_p(-u)=H_p(u)$; retaining any number of poles simultaneously still cannot distinguish these endpoint representatives. Independently chosen lifts of the incoming and outgoing rays leave the relative sign ambiguous. If coherent representatives satisfying $Q_{\rm out}=B Q_{\rm in}$ are supplied, then

$$
B=\frac{Q_{\rm out}\overline{Q_{\rm in}}}{\lVert Q_{\rm in}\rVert^2}.
$$

Flipping both representatives leaves $B$ unchanged, whereas flipping just one reverses it. This coherence is the additional readout information being used.

In the Haar-phase model fix $0<r<1$ and put $s=1-r$. The current $B_j=ba$ determines the ordered hidden pair $(a,b)$ and its third axis $c$. The preceding two-decision table gives the next coarse label's probability vector on $(a,b,c)$ as $p_+=(rs,s,r^2)$; exchanging $a,b$ gives $p_-=(s,rs,r^2)$. Hence

$$
\lVert p_+-p_-\rVert_{\rm TV}=s^2,\qquad
\inf_{q\in\mathcal P(\{a,b,c\})}\max_{\sigma\in\{+,-\}}
\lVert q-p_\sigma\rVert_{\rm TV}=\frac{s^2}{2}.
$$

The triangle inequality gives the second lower bound, and $q=(p_++p_-)/2$ attains equality. This is the controlled worst-case error over the two orientations in one fiber when the predictor receives only the fiber label. Any deterministic instantaneous extra symbol sufficient for next-coarse-label prediction under every prior on that fiber must distinguish the orientations: sufficiency here means that the next coarse label and the hidden pair are conditionally independent given the current readout. Take a prior positive on both orientations. If their readouts coincided, its conditional prediction would have to equal both distinct vectors $p_+,p_-$. One bit suffices. Since the current signed product identifies the hidden pair, whose Haar transition is $T=P^2$, the process $(B_j)$ is first-order Markov.

`MODEL / ARGUED` The first geometric realization reads the Hopf direction between the two axis updates. Normalize the incoming quaternion to $\lVert Q\rVert=1$, fix a purely imaginary unit probe pole $p$, and independently calibrate the incoming direction $n=Qp\bar Q$. In the fiber with known coarse label $c$, the first axis is one of the other two axes $a,b$. The directions after the first update and their separation are

$$
\begin{aligned}
h_a=R_an&=2(n\cdot a)a-n,\qquad h_b=R_bn=2(n\cdot b)b-n,\\
\Delta_c=\lVert h_a-h_b\rVert
&=2\sqrt{(n\cdot a)^2+(n\cdot b)^2}
=2\sqrt{1-(n\cdot c)^2}.
\end{aligned}
$$

Thus the noiseless reading distinguishes the order exactly when $n\ne\pm c$. Classify an observation $z$ as $a$ or $b$ according to the positive or negative sign of $(h_a-h_b)\cdot(z-(h_a+h_b)/2)$. Allow arbitrary error in ambient Euclidean space, with $\lVert z-h_a\rVert\le\eta$ or $\lVert z-h_b\rVert\le\eta$, where $\eta\ge0$. A single reading guarantees strict correctness for both orientations and every such error if and only if

$$
\eta<\frac{\Delta_c}{2}=\sqrt{1-(n\cdot c)^2}.
$$

Indeed, the error's projection onto the unit separation direction is at most $\eta$, and both centers are at distance $\Delta_c/2$ from the midpoint hyperplane. At equality the common midpoint belongs to both closed error balls, so no classifier can guarantee distinction; the same obstruction holds for larger errors. When $\Delta_c=0$, the noiseless centers already coincide.

A known initial or independently calibrated $n$ can be tracked from earlier unsigned coarse labels alone, since $\operatorname{Ad}(\epsilon c)=\operatorname{Ad}(c)$. These coordinate half-turns change only component signs. Writing $n_c=n\cdot c$, we have

$$
\min_{c\in\{i,j,k\}}(1-n_c^2)=1-\max_c n_c^2\le\frac23,
$$

because $n_i^2+n_j^2+n_k^2=1$, with equality exactly when all three squares equal $1/3$. A body diagonal is therefore maximin over the three coarse axes and retains this property under tracking: its worst separation is $2\sqrt{2/3}$ and its strict error threshold is $\sqrt{2/3}$.

`MODEL / ARGUED` The second realization explicitly prescribes the unit round spinor paths

$$
Q_\pm(t)=(\cos t\pm c\sin t)Q,\qquad 0\le t\le\pi/2.
$$

This is a separate prescription for arc observation; it does not specify interpolation between primitive native beats. On $S^3$, the unit vectors $Q,cQ$ are orthogonal, so both paths traverse great-circle arcs at unit speed, of length $\pi/2$, minimizing between their respective endpoint representatives $Q,\pm cQ$. In the projective quotient they join the same rays, with

$$
d_{\mathbb{RP}^3}([Q],[cQ])=\arccos|\langle Q,cQ\rangle|=\pi/2.
$$

Both projected arcs attain this distance. Their interior points have positive $Q$ component and opposite signs of the $cQ$ component, so the arcs are distinct. Expanding $(\cos t\pm c\sin t)n(\cos t\mp c\sin t)$ gives

$$
H_p(Q_\pm(t))=n\cos(2t)+c(n\cdot c)(1-\cos(2t))
\pm(c\times n)\sin(2t).
$$

This is the quaternion half-angle rotation formula. At $t=\pi/4$ the two images under the fixed Hopf pole $p$ are

$$
h_\pm=c(n\cdot c)\pm c\times n,\qquad
(c\times n)\cdot h_\pm=\pm\lVert c\times n\rVert^2.
$$

The sign of this scalar recovers the orientation bit. The images have separation $2\lVert c\times n\rVert=\Delta_c$, so the blind set is again exactly $n=\pm c$ and the strict one-sample guarantee against arbitrary ambient Euclidean error is again exactly $\eta<\sqrt{1-(n\cdot c)^2}$, with the same common-midpoint obstruction at equality.

Finally, let $F$ be the displayed bijection from fine-axis words to signed-product words, restricted to their attainable records. For any phase law or family of phase laws $\Pr_\theta$ and every attainable fine word $w$,

$$
\Pr_\theta(B_{1:m}=F(w))=\Pr_\theta(A_{1:2m}=w).
$$

Thus, at the same $2m$ consumed axis updates, the full records have identical event probabilities and likelihood ratios wherever defined; the empirical law of actual zeros at finite height satisfies this equivalence pointwise as well. There is no arithmetic transfer error here. The frozen classical RH theorem continues to supply the arithmetic source for the existing zero-phase catalogue and its discrepancy estimates. The first-order Markov assertion and prediction minimax value above belong to the Haar-phase model; under the actual finite-height phase law, the record bijection alone does not supply those conditional prediction laws.

## Exact read counts for native orientations from coherent interval signs {#ou-one-zero-axis-interval-signs}

`MODEL / ARGUED` Once the coarse axis word is known, shared fine-axis boundary constraints can reduce the reads needed to recover its orientations. Fix $0<r<1$ and keep the [preparation from one zero phase](#ou-one-zero-native-axis-ticks). A read gives the coherent sign of any prescribed nonempty contiguous coarse interval relative to its known ordered reference product; repeated reads count separately. Recovery must work for every legal native path, with at most $e$ sign flips and $f$ erasures whose positions are marked. Here $e,f$ are nonnegative integers, and the queries are fixed after learning the coarse word, before the orientations and noise are known. Write $R(C;e,f)$ for the minimum read count. For a coarse word with $k\ge1$ constant runs, the worst case and the alternating two-axis word without holds satisfy, respectively,

$$
\begin{aligned}
q&=2e+f+1,\\
R_{\rm worst}(k;e,f)
&=\max\left\{k,\left\lceil\frac{(k+1)q}{2}\right\rceil\right\},\\
R_{\rm alt}(k;e,f)
&=\left\lceil\frac{(k+1)q}{2}\right\rceil.
\end{aligned}
$$

The first worst case ranges over coarse words with $k$ runs and arbitrary positive integer run lengths. In fact, a word whose run labels cycle through three axes attains it for every prescribed list of positive run lengths. In the second formula every run has length one. Without noise, $q=1$, the counts are $k$ and $\lceil(k+1)/2\rceil$, strictly different from $k=3$ onward; for $q\ge2$ the two expressions coincide. We give a written proof of these exact bounds.

### What the interval read reveals, and which paths are legal

All bit operations are in $\mathbb F_2$. Keep the positive coordinate representatives and inverse table of the preceding section, and write

$$
\begin{aligned}
B_j&=A_{2j}A_{2j-1}=(-1)^{x_j}C_j,\qquad C_j\in\{i,j,k\},\\
b_t&=\sum_{j=1}^t x_j,\qquad b_0=0,\\
P_{uv}&=B_v\cdots B_{u+1}
=(-1)^{b_u+b_v}D_{uv},\qquad
D_{uv}=C_v\cdots C_{u+1},\quad 0\le u<v\le m.
\end{aligned}
$$

The interval oracle returns $b_u+b_v$. The identity moves the central element $-1$ past the factors while preserving the order of every noncentral factor. The physical readout assumption supplies coherent lifts in the same gauge at the cuts, satisfying $Q_j=B_jQ_{j-1}$ with $Q_0\ne0$; then $P_{uv}=Q_v\overline{Q_u}/\lVert Q_u\rVert^2$. Arbitrary independent endpoint lifts do not supply this coherence. The [preceding section](#ou-one-zero-axis-order-bit) shows that terminal Hopf observations remain blind to the sign even with several poles.

A native fine word consists exactly of adjacent unequal axes: the two axes within each pair differ, and no axis repeats across a pair boundary. If $C_j=C_{j+1}$, the two ordered pairs must have the same order, since reversing it would repeat the boundary axis. Thus $B_j=B_{j+1}$, leaving one bit per constant run. For distinct neighboring coarse labels, their two fine-axis sets share just one axis, the third axis different from both coarse labels. Exactly one of the four orientation combinations makes the previous pair's second axis equal the next pair's first axis, and is forbidden. Conversely, excluding this combination at every boundary makes the inverse-table fine word adjacent unequal. Each next fine axis is either a return or the third axis; both decisions have positive phase intervals for $0<r<1$. The local constraints therefore suffice for attainability as well.

Write the run bits as $h_1,\ldots,h_k$ and their legal set as $S_C\subseteq\mathbb F_2^k$. Two particular coarse words determine the lower bound and the saving. If the run labels cycle through three distinct axes, the first axis excluded by a run's incoming boundary differs from the second axis excluded by its outgoing boundary. They therefore describe the same forbidden orientation of that run. Complementing bits according to the known labels and positions makes every edge forbid $(1,1)$, so the legal bit strings are the independent sets of a path. Split the support of any vector into its odd and even positions; both parts are independent sets. Hence

$$
S_C+S_C=\mathbb F_2^k
\qquad\text{(three-axis cyclic run labels)}.
$$

Known bit complements do not change pairwise differences. When the coarse word alternates between two axes, the same missing axis causes the exclusions on both sides of an interior run: one excludes it as the first axis, the other as the second. These are opposite orientations. We can complement bits to make every edge forbid $(1,0)$. The legal strings are then exactly $0^t1^{k-t}$, $0\le t\le k$, whose nonzero pairwise differences are exactly the indicators of single nonempty contiguous blocks.

### The prefix graph and distance under flips and erasures

View each raw prefix parity $b_t$ as a linear form in $h$. At the start of run $i$, denote the form by $v_i$. Within that run the forms alternate between $v_i$ and $v_i+\mathbf e_i$, where $\mathbf e_i$ is the $i$th standard basis vector. The next run starts at one of these two, according to the parity of the current run length. The new vector $v_i+\mathbf e_i$ has a nonzero $i$th coordinate, absent from every earlier vector, so it differs from all previous forms. Thus the cuts visit exactly $k+1$ distinct forms. Each run attaches one new vertex by an edge, producing a tree rooted at the zero form. Its edge differences are all the $\mathbf e_i$. Consequently arbitrary parity potentials on the other vertices, with root potential zero, correspond to unique run bits $h_i$, recovered by the tree-edge differences.

Every pair of distinct forms occurs at two actual cuts. Ordering these cuts in time gives an allowed nonempty interval. Queries therefore form a multigraph on these $N=k+1$ vertices, with parallel edges for repeated reads. Two cuts with the same form give a constant zero row and can be omitted. For legal histories $h,h'$, let $U$ consist of the vertices where their prefix potentials differ. The Hamming distance between their noiseless answer strings is exactly the number of queried edges crossing $U$. The minimum distance of the legal answer code is

$$
\delta_C=\min_{\substack{h,h'\in S_C\\h\ne h'}}
\bigl|\partial_G U(h+h')\bigr|.
$$

Correction of at most $e$ flips and $f$ marked erasures is equivalent to $\delta_C\ge q$. If two codewords differ in at most $2e+f$ positions, erase at most $f$ of those positions and split the remaining at most $2e$ differences between the two codewords, at most $e$ for each. This gives a common received record. Conversely, two legal explanations of one received record can differ in at most $f$ erased positions and, by the triangle inequality, at most $2e$ unerased positions, a contradiction. The proof also supplies a decoder: choose the unique legal history within distance $e$ of the unerased answers.

For cyclic three-axis run labels the difference set is the full space, so the tree-potential correspondence realizes every nontrivial cut, choosing its complement when necessary to exclude the root. Every cut must have at least $q$ edges. The query graph must therefore be connected and every vertex must have degree at least $q$. Counting tree edges and edge ends gives

$$
|E(G)|\ge k,\qquad
2|E(G)|\ge(k+1)q.
$$

### A uniform upper bound for every coarse word

For any coarse word, a query graph with at least $q$ edges across every nontrivial cut recovers all paths. The following constructions have exactly $\max\{k,\lceil(k+1)q/2\rceil\}$ edges, independently of the run lengths. For $q=1$, use any spanning tree; for $N=2$, use $q$ parallel edges. Now suppose $N\ge3$.

For even $q$, use a cycle through all $N$ vertices and take $q/2$ parallel copies. Every nontrivial cut crosses at least two cycle edges, so its size is at least $q$, with $Nq/2$ edges in total. For odd $q\ge3$, start with $(q-1)/2$ copies of the cycle. If $N$ is even, add a perfect matching of antipodal vertices. If $N=2L+1$ is odd, number the cycle vertices $0,\ldots,2L$ and add

$$
(i,i+L)\pmod N,\qquad i=0,\ldots,L.
$$

Every vertex has added degree at least one, and every added edge has cyclic endpoint distance $\lfloor N/2\rfloor$. A cut crossing at least four cycle edges already has at least $2(q-1)\ge q$ edges. If it crosses exactly two, both sides are contiguous circular arcs. The smaller side has at most $\lfloor N/2\rfloor$ vertices, so it cannot contain both endpoints of an added edge. Every vertex on that side has an added neighbor, giving at least one added crossing and again at least $q$ edges. The total edge counts for even and odd $N$ are, respectively,

$$
\frac{N(q-1)}2+\frac N2=\frac{Nq}2,
\qquad
\frac{N(q-1)}2+\frac{N+1}2
=\left\lceil\frac{Nq}2\right\rceil.
$$

This is an explicit Harary-style construction with its cut proof. Every edge is realizable by actual cuts. Combined with the cyclic three-axis lower bound, it proves the first exact formula, including attainment for every prescribed list of positive run lengths.

### Smaller query graphs for alternating two-axis words

There are now no holds, and the cuts are $0,\ldots,k$. For a singleton vertex cut, take the side excluding cut $0$ as the set of differing prefix potentials. Their successive differences occupy one position at an endpoint or two adjacent positions in the interior. Both are allowed contiguous-block differences. Thus every vertex still needs degree at least $q$, giving $|E(G)|\ge\lceil(k+1)q/2\rceil$. But only contiguous-block differences need detection, so the graph may be disconnected.

For odd $k$, take $q$ copies of $(0,k)$; for each edge $(1,2),(3,4),\ldots,(k-2,k-1)$, take $q$ copies. For even $k$, use edges $(1,2),(3,4),\ldots,(k-3,k-2)$ with $q$ copies each and a weighted triangle on the remaining three vertices:

$$
w(0,k-1)=w(0,k)=\left\lceil\frac q2\right\rceil,
\qquad
w(k-1,k)=\left\lfloor\frac q2\right\rfloor.
$$

Weights count parallel reads; omit an edge of weight zero. Every matching component has minimum cut $q$. The triangle's three singleton cuts have sizes $2\lceil q/2\rceil,q,q$, so its minimum cut is also $q$. Suppose a nonzero contiguous-block difference crosses no component. Its prefix potentials must then be constant on each component. Matching edges force the differences at all matched even positions to vanish; for even $k$, the triangle also forces the difference at position $k$ to vanish. All even positions are therefore zero, leaving only a single odd position as a possible nonempty contiguous block. Both constructions, however, connect cuts $0,k$ in one component, requiring total parity zero and excluding that last possibility. Every allowed nonzero difference consequently splits a component and has distance at least $q$. The edge counts are

$$
\frac{k+1}{2}q\quad(k\text{ odd}),\qquad
\frac{k-2}{2}q+2\left\lceil\frac q2\right\rceil
+\left\lfloor\frac q2\right\rfloor
=\left\lceil\frac{(k+1)q}{2}\right\rceil
\quad(k\text{ even}).
$$

This proves the second formula. For $k=1$ it repeats the same interval $q$ times; $k=2$ gives the triangle above. At $q=1$ the triangle becomes a two-edge path and the proof still applies. The empty record lies outside $k\ge1$ and needs zero reads. At $r=0,1$, one type of fine decision disappears, so lower bounds must be recalculated on the smaller actual legal support.

### Two reads for three increments, and the TFT central action

The shortest strict saving occurs at $C=(i,j,i)$. The positive-representative inverse table gives the following four legal paths and their two interval answers:

$$
\begin{array}{c|c|c|c}
(x_1,x_2,x_3)&(A_1,\ldots,A_6)&x_1+x_2+x_3&x_2\\ \hline
001&(k,j,i,k,j,k)&1&0\\
010&(k,j,k,i,k,j)&1&1\\
011&(k,j,k,i,j,k)&0&1\\
101&(j,k,i,k,j,k)&0&0
\end{array}
$$

Here $D_{03}=D_{12}=j$. The coherent signs of the whole interval and the middle increment distinguish all four paths, so two reads suffice; four possibilities also rule out one read. The query matrix has rows $111,010$ and kernel $\{000,101\}$, but its nonzero kernel vector $101$ is absent from the legal pairwise differences. This is the precise mechanism by which boundary constraints remove a residual sign ambiguity. In contrast, $C=(i,j,k)$ has five legal paths, requiring at least three binary answers, attained by the three singleton reads. Direct inverse-table enumeration also gives, for $iii,iij,iji,ijk$, path counts $2,3,4,5$, respectively.

This calibration uses the same central action as [TFT's Central ambiguity theorem](https://github.com/the-omega-institute/ternion-field-transformer/blob/6abbd06218ab7513a2a718014611e74245867369/paper/main.tex#L1011). For fixed projective factors and representatives, any ordered word $w$ satisfies

$$
P_w(x)=(-1)^{a_w\cdot x}P_w(C),
$$

where $a_w$ counts occurrences of each indexed factor modulo two, and the reference product keeps the order of $w$. Here $x\in\mathbb F_2^m$ is the bit string expanded to individual increment positions. Let $\widetilde S_C$ be the expansion of legal run bits to those positions, let $M$ be the matrix of read interval rows, and let $y$ be the noiseless answers. On the actual fiber $F_y=\{x\in\widetilde S_C:Mx=y\}$, the target product is identifiable exactly when

$$
a_w\cdot(x+x')=0\quad\text{for all }x,x'\in F_y.
$$

All fine axes are identifiable exactly when $|F_y|=1$; uniform recovery is equivalent to $\ker M\cap(\widetilde S_C+\widetilde S_C)=\{0\}$. In the separate full-space model without native constraints, the target condition becomes $a_w\in\operatorname{rowspan}M$, and complete recovery requires $\operatorname{rank}M=m$.

In TFT each token has its own fixed lift sign $z_t$. The six permutations of three indexed lifts have different ordered reference products, but their signs relative to those references all give the same row $z_1+z_2+z_3$. They therefore impose one central parity constraint. Write these rows as a triple incidence matrix $H$. After expressing additional read rows $M$ in the same token variables, the unrestricted binary central residual is $\ker\begin{pmatrix}H\\M\end{pmatrix}$, and a target is fixed exactly when its occurrence-count row belongs to the stacked matrix's row space. A native record instead has a separate $x_j$ at each occurrence: a repeated unsigned label need not be the same signed token, as the first and third $i$ in the table can have opposite signs. All six permutations still read just $111$, leaving two legal paths for either full-product answer in that table; the middle singleton supplies the distinction.

For generic compact connected Lie-group assignments, TFT also proves that the entire observation fiber consists of central translates. The coordinate-axis assignments here are nongeneric, and the coarse record directly supplies their projective factors. The connection uses the universal central action and the actual legal fibers, without importing that generic converse.

### From Haar support to the actual zero catalogue

Each allowed fine word of length $2m$ occupies exactly one half-open phase interval in the six-cell preparation. Of its $2m-2$ decisions, let $a$ be returns; its interval then has length

$$
\frac16r^a(1-r)^{2m-2-a}
\ge\frac16\min(r,1-r)^{2m-2}.
$$

This first establishes the full legal support under Haar phase. The actual finite catalogue still uses each positive zero's prime-2 phase to prepare one whole record; it does not automatically meet every interval of positive length. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), [C.1's Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) and the [native clock's interval discrepancy](#ou-one-zero-native-axis-ticks) bound the difference between each such interval's empirical mass and length by $D_T=O(1/\log T)$. If a half-open arc of length less than one is empty, its included left endpoint is outside the finite support. Extending the arc slightly to the left gives a longer empty arc, so its original length is strictly less than the circular interval discrepancy. It follows that whenever

$$
D_T\le\frac16\min(r,1-r)^{2m-2},
$$

every legal fine word occurs in the catalogue, and the exact lower bounds and matching constructions apply to its actual support. This holds for each fixed $m$ at sufficiently large $T$, and also for $m=m_T$ satisfying the same inequality, including equality. Without the support condition, the upper constructions still work pointwise for every actual sample, while lower bounds must be recomputed on the paths that occur. The central sign identity itself has no arithmetic error; the arithmetic input that transfers these worst-case lower bounds to finite height is precisely this interval-support criterion.

## Per-word budgets, arbitrary holds and adaptive calibration {#ou-one-zero-axis-per-word-budgets}

`ARGUED` Every known coarse word has the same fixed budget once noise is allowed: if a nonempty record has $k$ constant runs and $q=2e+f+1\ge2$, then

$$
\boxed{R(C;e,f)=\left\lceil\frac{(k+1)q}{2}\right\rceil.}
$$

Here $q\ge2$ means that at least one flip or erasure is allowed; the actual number of errors may still be zero. Keep the model, notation and fixed coherent cut gauge of the [preceding section](#ou-one-zero-axis-interval-signs): $0<r<1$, a known unsigned coarse word, support containing all its legal native paths, and one coherent sign read per nonempty contiguous coarse interval, with repetitions charged separately, at most $e$ flips and $f$ marked erasures. The queries defining $R$ are still fixed before any answers. Write $c_1,\ldots,c_k$ for the compressed run labels and $L_1,\ldots,L_k$ for their positive integer lengths, with neighboring labels distinct. Without noise, $R(C;0,0)\ge\lceil(k+1)/2\rceil$ always holds, but the per-word answer depends on the boundary constraints. Alternating two-axis labels, even with arbitrary holds, satisfy the exact formulas

$$
\begin{aligned}
R_{\mathrm{alt}}(C;e,f)&=\left\lceil\frac{(k+1)(2e+f+1)}2\right\rceil,\\
R_{\mathrm{adapt,alt}}(C;0,f)&=\left\lceil\log_2(k+1)\right\rceil+f.
\end{aligned}
$$

The second line allows deterministic queries to depend on earlier answers and covers no flips and at most $f$ marked erasures. This strengthens the worst-case fixed budget in [Books #7608](https://github.com/the-omega-institute/trureturing-books/pull/7608) to a per-word noisy budget, and extends its alternating two-axis result without holds to arbitrary positive integer run lengths. The proofs below are written arguments given here; their evidence level remains `ARGUED`.

### Legal pairwise differences are exactly the order-convex sets

Each neighboring-run edge has one forbidden bit pair. Choose known bit complements from left to right: after fixing the first complement, the next can always be chosen so that the forbidden pair is $(1,0)$ or $(0,1)$. Denote the transformed bits by $y_i$. Forbidding $(1,0)$ imposes $y_i\le y_{i+1}$, directed as $i\to i+1$; forbidding $(0,1)$ imposes $y_{i+1}\le y_i$, directed as $i+1\to i$. The path has no directed cycle, and its transitive closure defines a partial order on the run positions. The zero sets of legal strings are exactly its order ideals, that is, downward-closed sets.

A set $K$ is order-convex if $x,z\in K$ and $x\le u\le z$ imply $u\in K$. The symmetric difference of two order ideals $I,J$ is order-convex. Comparable endpoints cannot lie on opposite sides $I\setminus J$ and $J\setminus I$: downward closure of the ideal containing the upper endpoint would put the lower endpoint in that ideal too. Thus both endpoints lie on the same side, say $I\setminus J$. Each point between them belongs to $I$ by the upper endpoint, and cannot belong to $J$, since that would put the lower endpoint in $J$. All intermediate points remain in the same difference.

Conversely, for an order-convex $K$, put $I=\mathord\downarrow K$ and $J=I\setminus K$. The set $I$ is an order ideal, and so is $J$: if $z\in J$ and $x\le z$, then $x\in I$; if also $x\in K$, membership $z\in\mathord\downarrow K$ supplies $w\in K$ with $x\le z\le w$. Convexity would force $z\in K$, a contradiction. Hence $x\in J$, and $I\mathbin\triangle J=K$. Known bit complements leave pairwise differences unchanged, giving

$$
S_C+S_C=\{\mathbf1_K:K\text{ is order-convex in the directed-path order}\}.
$$

Every interval of run indices is order-convex: the unique directed path between two comparable positions passes through all successive indices between them.

### Singleton-cut lower bounds for each word and the noiseless boundary

Denote the preceding prefix-parity tree by $\mathcal T$, retaining its $k$ edges with run labels $1,\ldots,k$. At each vertex the incident edge labels form a nonempty interval of indices. Indeed, each new vertex first attaches along one run edge. If that run has even length, the vertex remains a leaf. If its length is odd, the vertex becomes active for the next run; successive even-length runs attach leaves there, until an odd-length run departs from it, after which it never returns. The root likewise remains active from the first edge until the first odd-length run departs. Thus incident labels are consecutive at every vertex.

The singleton potential difference at a nonroot vertex has tree-edge derivative equal to the indicator of its incident labels. For the root singleton cut, take its complementary side to keep root potential zero; the tree-edge derivative is the same. Convexity of these intervals supplies a pair of legal paths for every such cut. Every vertex of a successful query multigraph $G$ must therefore have degree at least $q$, counting repeated edges with multiplicity. By the preceding distance criterion,

$$
2|E(G)|=\sum_{v\in V(\mathcal T)}\deg_G(v)\ge(k+1)q.
$$

This holds also at $q=1$. For $q\ge2$, $\lceil(k+1)q/2\rceil\ge k$, and the preceding universal construction for all nontrivial cuts attains this lower bound. This proves the opening per-word theorem.

Without noise, the full $k$ reads are necessary and sufficient exactly when the compressed labels have no return, meaning $c_{i-1}\ne c_{i+1}$ at every interior position. To check the direction explicitly, if the two edges forbid opposite values at their shared center, their directions are $i-1\to i\to i+1$ or the reverse: an arrow forbidding $(1,0)$ forbids $1$ at its tail and $0$ at its head. If the forbidden center values coincide, both arrows point into the center or both point out. In the native inverse table, $c_{i-1}=c_{i+1}$ makes the two forbidden center orientations opposite; three distinct labels make them equal. Complementing the center bit preserves this distinction.

Thus no return is equivalent to no directed chain of length two. In that case the order has no strict chain of three distinct elements, every subset is order-convex, and legal differences fill the whole space. A successful query graph must be connected, requiring at least $k$ edges, attained by a spanning tree. If a chain $a\to b\to c$ exists, take $D=\mathbf1_{\{a,c\}}$, which is not order-convex. The unique potential with root zero and tree-edge derivative $D$ is nonconstant, splitting the vertices into nonempty zero and one sides. Choose a query spanning tree on each side, using $k-1$ edges in total. Its kernel consists of zero and $D$, and $D$ is not a legal difference, so all legal paths are distinguished. This proves both directions of the boundary; $k=1,2$ have no interior return and still require $k$ reads.

An exact finite partition formula also describes the noiseless minimum for every word. For $U\subseteq V(\mathcal T)$, let $\partial_{\mathcal T}U$ be the set of run-edge labels crossing this cut. Then

$$
R(C;0,0)=k+1-\max_{\mathcal P}|\mathcal P|,
$$

where $\mathcal P$ ranges over vertex partitions such that every nonempty proper union $U$ of blocks has nonconvex $\partial_{\mathcal T}U$. The condition is vacuous for a single block. To prove the formula, the kernel of a query graph consists exactly of potentials constant on each connected component, so its component partition must satisfy this condition; each component needs at least its vertex count minus one edges. Conversely, a spanning tree within every block of an admissible partition attains that count. Every pair of distinct prefix types is realizable by a read interval, so all these edges are available.

### A fixed construction for alternating axes with arbitrary holds

For alternating two-axis labels, known complements make the legal strings $0^t1^{k-t}$, $0\le t\le k$, and their nonzero differences are exactly the indicators of single contiguous run intervals $[a,b]$. Holds change the shape of the prefix tree, but leave this legal difference set unchanged.

Label the root $0$, and for run $j$ label its newly attached vertex $j$. These are vertex labels and do not redefine the starting prefix type $v_j$ in the preceding section. Put

$$
p_j=\sum_{i<j}L_i\pmod2,\qquad 1\le j\le k+1.
$$

For the legal difference $\mathbf1_{[a,b]}$, the potential at new vertex $j$ is

$$
\phi_0=0,\qquad
\phi_j=
\begin{cases}
0,&j<a,\\
1+p_j+p_a,&a\le j\le b,\\
p_{b+1}+p_a,&j>b.
\end{cases}
$$

This follows term by term because the new vertex's prefix type is the active prefix plus $\mathbf e_j$, and every earlier run contributes its length parity. Order all $N=k+1$ vertices cyclically: root first, then, in increasing $j$, the vertices with $p_j=0$, then, in decreasing $j$, those with $p_j=1$. Every potential-one set above is a nonempty contiguous arc avoiding the root. If $p_{b+1}+p_a=0$, it is just the slice in the parity group $p_j=p_a$ restricted to $[a,b]$. If that value is $1$, all vertices $j>b$ form an arc across the join of the two parity groups, extended along the corresponding group by the slice of $[a,b]$ with $p_j=p_a$. The nonzero tree-edge derivative ensures that the arc is nonempty.

Put $\ell=\lfloor N/2\rfloor$ and choose query edges between positions in this cyclic order as

$$
(i,i+\ell),\qquad 0\le i<\lceil N/2\rceil.
$$

These positions lie in $0,\ldots,N-1$, the edges cover every vertex, and each has circular distance $\ell$. The smaller side of any nontrivial contiguous arc cut has at most $\ell$ consecutive vertices and therefore cannot contain both endpoints of a chosen edge. Any vertex on that side has an incident edge, so at least one edge crosses the cut. Thus $\lceil N/2\rceil$ reads detect every nonzero legal difference, attaining the degree lower bound at $q=1$. For $q\ge2$, use the universal construction already proved, completing the fixed-budget formula for arbitrary holds.

### The exact adaptive comparison budget without flips

An alternating word has exactly $k+1$ legal threshold strings. Every deterministic noiseless adaptive binary decision tree has worst-case depth at least $\lceil\log_2(k+1)\rceil$. A singleton coarse-increment interval within run $j$, followed by the known bit complement, returns $y_j=\mathbf1_{\{t<j\}}$. Balanced binary search for the threshold $t$ therefore attains this depth, independently of the hold lengths.

With marked erasures, repeat an erased comparison unchanged. Each erasure costs at most one additional read, giving the upper bound with $f$ added. For the lower bound, an adversary erases the first $f$ answers; stopping before then cannot distinguish all thresholds. The remaining binary decision tree must still distinguish $k+1$ thresholds, requiring at least another $\lceil\log_2(k+1)\rceil$ reads. Thus the addition is exact. Fixed queries, threshold support and permission to adapt jointly determine the distinction between the two budgets; no adaptive formula with flips is asserted here.

### Transfer to finite height using a small set of witness cylinders

The per-word noisy lower bound used just the $k+1$ singleton vertex cuts. For any coarse word, choose a pair of legal fine paths realizing the tree-edge derivative of each cut, using at most two phase cylinders per cut. Let $\lambda>0$ be the smallest Haar length of these selected half-open cylinder intervals. The preceding empty-arc lemma gives directly

$$
D_T\le\lambda
\quad\Longrightarrow\quad
R_T(C;e,f)=\left\lceil\frac{(k+1)q}{2}\right\rceil
\quad(q\ge2),
$$

where $R_T$ requires recovery only on paths in the actual finite catalogue conditional on this same coarse word. Each selected witness occurs, preserving the lower bound, and the universal construction supplies the upper bound. Coverage of all remaining legal paths is unnecessary.

For a three-axis cycle of $k\ge3$ runs without holds, with $0<r\le1/2$, there is an explicit choice

$$
\lambda=\frac16r^2(1-r)^{2k-4}.
$$

Take the preceding independent-set gauge, whose forbidden pair is $11$. In this gauge $00$ is exactly two third-axis choices; the inverse table gives the complete legal two-decision table

$$
\begin{array}{c|ccc}
\text{neighboring gauge bits}&00&01&10\\ \hline
\text{fine decisions}&TT&RT&TR
\end{array}
$$

Here $R$ is a return and $T$ a third-axis choice. The empty independent set gives the all-zero string. For a singleton tree-edge derivative, pair the empty set with that singleton. For two adjacent tree edges, pair the two singleton independent sets. Without holds the prefix tree is a path, so these are exactly the two types of witness needed. Every selected history has at most two returns; all other edges give $TT$. Its cylinder length therefore satisfies

$$
\frac16r^a(1-r)^{2k-2-a}
\ge\frac16r^2(1-r)^{2k-4},
\qquad 0\le a\le2.
$$

The inequality follows from $r/(1-r)\le1$. For $k\ge3$, a selected interior-singleton history has exactly two returns, so the minimum length is indeed $\lambda$.

For fixed $k,r$, sufficiently large $T$ meets this support condition. In the rare-return limit $r=r_T\to0$, $k=k_T\ge3$ and $k_Tr_T=O(1)$, the factor $(1-r_T)^{2k_T-4}$ is bounded below by a positive constant. The original $D_T=O(1/\log T)$ therefore makes

$$
r_T^2\log T\longrightarrow\infty
$$

a sufficient condition. This transfers the sharp budget for $q\ge2$: these witnesses do not imply occurrence of every catalogue path, and do not automatically transfer arbitrary-word noiseless minima or the alternating adaptive lower bound. Those require the corresponding legal-difference or threshold witnesses in the support. The empty word has no unknown orientations and costs zero in both models; the degenerate supports at $r=0,1$ remain subject to the preceding separate treatment.

These budgets sharpen the condition for observation equivalence. In the fixed coherent gauge, interval-sign records attaining distance $q$ recover the fine-axis word within the specified noise budget. For a single target ordered product, the preceding target-parity criterion on the actual observation fiber still applies. Arithmetic enters only through the original frozen RH, Landau estimate and $D_T$ for support transfer; it changes neither the central sign identity nor the observation model.

## The extra cost of prescribed minimum-arc Hopf midpoints {#ou-one-zero-axis-midpoint-budgets}

`MODEL / ARGUED` Restricting coherent interval-sign queries to [one Hopf midpoint on a prescribed minimizing arc](#ou-one-zero-axis-order-bit) has an exact extra cost. Keep $0<r<1$, support containing every legal native path, the known coarse word and the fixed coherent cut gauge, with a calibrated body-diagonal initial direction under one fixed unit Hopf pole. Let $R_{\rm mid}(C;e,f)$ be the minimum number of fixed physical midpoint reads recovering all orientations. Repetitions count separately; the classified signs admit at most $e$ flips and $f$ marked erasures, and $q=2e+f+1$. For $k\ge1$, $N=k+1$ and $q\ge2$,

$$
\boxed{R_{\rm mid}(C;e,f)=
\begin{cases}
2q+1,&k=3,\ q\text{ odd, and }\mathcal E(C),\\
\lceil Nq/2\rceil,&\text{otherwise},
\end{cases}}
$$

where $\mathcal E(C)$ means exactly that $L_2$ is even and $c_1=c_3$, or $L_2$ is odd and $c_1\ne c_3$. Relative to the preceding unrestricted noisy budget, the extra cost is one read in this exception and zero otherwise. A strict increase also occurs without noise: for $(c_1,c_2,c_3)=(a,b,a)$ with all three run lengths even, the cost rises from $2$ to $3$. Recovering just one ordered target product can have a larger cost: the word $C=(i,j,k)$ without holds satisfies, for every $q\ge1$,

$$
\boxed{T_{\rm mid}(C;e,f)=2q,\qquad T_{\rm interval}(C;e,f)=q.}
$$

Here $T$ also uses fixed queries and requires only the full signed product of this word. We prove the geometry, query restriction and sharp counts below.

### From coherent lifts to queries between different colors

Fix a pure unit Hopf pole $p$ and normalize the coherent lifts to unit quaternions, retaining $Q_v=P_{uv}Q_u$ and $P_{uv}=(-1)^{b_u+b_v}D_{uv}$. If $[D_{uv}]\ne0$ is nonidentity in $V_4=Q_8/\{\pm1\}\simeq\mathbb F_2^2$, the known ordered reference product $D_{uv}=d$ is an oriented pure unit coordinate quaternion. With $\sigma=(-1)^{b_u+b_v}$ and $n=H_p(Q_u)$, prescribe

$$
Q_\sigma(t)=(\cos t+\sigma d\sin t)Q_u,
\quad 0\le t\le\pi/2,\qquad
H_p(Q_\sigma(\pi/4))=d(n\cdot d)+\sigma\,d\times n.
$$

Since $d$ is pure, $\langle Q_u,dQ_u\rangle=0$. The two short unit-sphere arcs minimize between the actual lifts $Q_u$ and $\pm dQ_u$, respectively; both project to minimizing projective arcs of length $\pi/2$, with the endpoint lifts selecting the arc. This prescription is independent of any native interpolation between beats. The unknown overall endpoint sign cancels in $H_p(Q_u)$, and $\operatorname{Ad}(B_j)=\operatorname{Ad}(C_j)$, so unsigned rotations track $n$ after one initial calibration. A body diagonal remains a body diagonal, giving candidate midpoints at uniform distance $2\sqrt{2/3}$. For an observation $z$ with $\lVert z-h_\sigma\rVert\le\eta$, $\eta\ge0$, nearest-center classification guarantees strict correctness against every ambient Euclidean error exactly when $\eta<\sqrt{2/3}$. An error smaller than half the separation cannot cross the bisecting hyperplane; at equality the two closed error balls meet at their Euclidean center, and larger errors also preclude a guarantee. For a general direction the separation is $2\sqrt{1-(n\cdot d)^2}$ and the threshold is $\eta<\sqrt{1-(n\cdot d)^2}$, with noiseless blindness at $n=\pm d$. Here $h_\sigma=d(n\cdot d)+\sigma d\times n$.

If $[D_{uv}]=0$, the projective endpoints coincide, their shortest projective arc is constant, and its midpoint carries no sign information. For opposite actual lifts this constant arc cannot lift to a path with the prescribed opposite endpoints. We therefore register midpoint queries only for nonidentity relative classes.

Color a prefix-parity type $a\in\mathbb F_2^k$ by

$$
\chi(a)=\sum_{j=1}^k a_j[c_j]\in V_4.
$$

The color difference of two types is exactly their interval's projective product. Choose any actual cuts realizing the two types and order them in time to realize that edge. Thus the permitted query graph is precisely the complete multipartite graph between color classes, with parallel edges for repeated reads; equal-color edges yield no sign read. Retain the preceding creation labels, root $0$ and new vertex $j$ for run $j$, and put $\ell_j=L_j\bmod2$. Their colors are

$$
w_0=0,\qquad w_j=\sum_{t<j}\ell_t[c_t]+[c_j],\quad 1\le j\le k.
$$

We have $w_1\ne w_0$ and $w_{j+1}+w_j=(1+\ell_j)[c_j]+[c_{j+1}]\ne0$. If a third vertex exists, $w_2=\ell_1[c_1]+[c_2]\ne0$, so the first three colors are distinct. For even $N$, pair consecutive positions; for odd $N$, take the first three and then pair the rest. Each color occurs at most once in each pair and at most once in the initial triple. Consequently

$$
\max_\gamma |\{j:0\le j\le k,\ w_j=\gamma\}|\le\lfloor N/2\rfloor,
\qquad N\ge3\ \Longrightarrow\ \text{at least three color classes}.
$$

### Noisy counts and a construction with three edges across every cut

The preceding section proves that the tree-edge derivative of every singleton cut is a legal native difference. Every vertex still needs degree at least $q$, giving $|E|\ge\lceil Nq/2\rceil$. Conversely, at least $q$ edges across every nontrivial cut suffice, since the answer distance of a legal difference equals its cut size. For $N=2$, repeat the edge between its two colors $q$ times. Suppose now $N\ge3$. The permitted simple graph has minimum degree $N-\max_\gamma|\{j:w_j=\gamma\}|\ge\lceil N/2\rceil$, meeting every hypothesis of [Dirac's Hamilton cycle theorem](https://doi.org/10.1112/plms/s3-2.1.69): at least three vertices and minimum degree at least $N/2$. Choose a permitted Hamilton cycle. For even $q$, take $q/2$ copies.

For odd $q\ge3$, we need a 3-edge-connected base. Except for $N=4$ with class sizes $(2,1,1)$, we construct one with $\lceil3N/2\rceil$ permitted edges, all degrees $3$ for even $N$, and one degree $4$ with all others $3$ for odd $N$. Adding $(q-3)/2$ Hamilton cycle copies then gives $\lceil Nq/2\rceil$ edges and at least $q$ across every cut.

First let $N=2m$ be even. The nonexceptional $N=4$ case is $K_4$ on four colors. If the largest class has size $m$ and $m\ge3$, alternate it with its complement around cycle positions $0,\ldots,2m-1$. Add the matching $(i,i+\delta)$ for every even position $i$, modulo $2m$, where $\delta=m$ for odd $m$ and $m-1$ for even $m$. Since $\delta$ is odd, these edges join different colors and are distinct from cycle edges. A cut with at least four cycle crossings already suffices. A cut with just two has a side of at most $m$ consecutive vertices. Matching edges have circular distance at least $m-1$, so at most one can be internal to that side; this can happen only for even $m\ge4$, with a side of exactly $m$ vertices and that edge joining its extremes. Some matching edge therefore leaves the side, including for a singleton side. Every cut has at least three edges, as required for this cubic base.

For strict balance, with largest class at most $m-1$, remove one vertex from each of the two largest classes. For $N\ge6$ both classes have size at least two: otherwise at most four classes give a total at most $(m-1)+3<2m$. The remaining $N-2$ vertices retain at least three colors and maximum class size at most $(N-2)/2$, so induction applies. The only profile that reduces to the four-vertex exception is $(2,2,2)$. For that profile use a triangular prism, each triangle containing all three colors and its matching shifted by a nontrivial cyclic permutation. If both triangles are split by a cut, each contributes two crossings; if just one is split, it contributes two and at least one matching edge crosses; separating the whole triangles gives three matching crossings. The prism is therefore 3-edge-connected.

In every other induction case, put $n=N-2$ and use the smaller cubic base. Each insertion color has at most $n/2-1$ old vertices and touches at most $3(n/2-1)$ edges, out of $3n/2$ edges. At least three edges avoid that color. Choose distinct such edges for the two new vertices, subdivide each by its corresponding vertex, and join the new vertices. All new edges join different colors, and all degrees are $3$. A cut with old vertices on both sides retains the old crossings because each old edge is replaced by a path. If all old vertices lie together, a side containing one new vertex has three crossings, and a side containing both has four. This completes the even induction.

For odd sizes, start at $N=3$ with triangle multiplicities $2,2,1$. At $N=5$ a singleton color exists. Use its vertex as a center, arrange the other four on a properly colored four-cycle by placing duplicate colors opposite, and add all four spokes. A split rim gives at least two rim crossings and one spoke; a non-split rim leaves only the center cut. Thus this wheel is 3-edge-connected. For odd $N\ge7$, remove a vertex $x$ from a largest class, whose size is at least two. The remaining even host retains at least three colors and maximum class size at most $(N-1)/2$, so it has the cubic base above. The remaining size of $x$'s color is strictly less than $(N-1)/2$; its incident edges account for less than all $3(N-1)/2$ edges. Choose an edge $uv$ avoiding it, replace $uv$ by $ux,xv$, and add a second $ux$ edge. Now $x$ has degree $3$, $u$ has degree $4$, and all other degrees remain $3$. Cuts splitting old vertices retain at least three crossings, and the cut isolating $x$ has three. This proves the odd construction and its edge count.

### Why the four-vertex exception costs one more read

The color formula shows that for $k=3$ the first three colors are distinct and a repeated color occurs exactly under $\mathcal E(C)$, yielding class sizes $(2,1,1)$. Indeed, if $c_1=c_3$, then $w_3+w_1=\ell_1[c_1]+\ell_2[c_2]$: even middle length makes $w_3$ equal to $w_0$ or $w_1$, and odd middle length gives the fourth color. For three distinct labels, $[c_3]=[c_1]+[c_2]$ reverses this parity condition. The criterion is independent of $L_1,L_3$.

Label the repeated class $A,D$ and the other vertices $B,C$. With only $2q$ edges the degree lower bound forces a $q$-regular graph. The total degree $2q$ at $A,D$ then accounts for every edge, leaving a weighted $K_{2,2}$. Its multiplicities must be $AB=DC=a$ and $AC=DB=q-a$. The two mixed pair cuts have sizes $2a$ and $2(q-a)$; at least one is less than $q$ for odd $q$.

Both cuts are legal differences. If the three run labels are distinct, the preceding section shows that every run subset is convex. If $c_1=c_3$, the only nonconvex derivative is $(1,0,1)$. Choose the linear functional $\lambda:V_4\to\mathbb F_2$ with $\lambda([c_1])=1$ and $\lambda([c_2])=0$. The prefix potential $\lambda\circ\chi$ has tree-edge derivative $(1,0,1)$, so this unique illegal cut keeps the same-colored $A,D$ together. Both mixed cuts separate them and are therefore legal. This proves the extra-read lower bound, also for $q=1$.

For every odd $q=2t+1\ge1$, an explicit upper construction is

$$
AB=DC=t+1,\qquad AC=DB=t,\qquad BC=1.
$$

It uses $2q+1$ permitted edges, has degrees $q,q,q+1,q+1$ in the order $A,D,B,C$, and its three pair cut sizes are $2q,q,q+2$. Every nontrivial cut has at least $q$ edges. This also covers all four-vertex boundaries.

### Noiseless partitions, a separating example and exact alternating counts

Without noise, the preceding exact partition formula becomes

$$
R_{\rm mid}(C;0,0)=N-\max_{\mathcal P}|\mathcal P|,
$$

where every nonempty proper union $U$ of blocks must still have nonconvex $\partial_{\mathcal T}U$, and each block must additionally be a singleton or contain at least two colors. The latter condition is exactly connectivity of its permitted induced multipartite graph, so each block can be spanned by permitted edges. Conversely, the components of any successful query graph satisfy both conditions and need at least $N-|\mathcal P|$ edges. This proves the formula in both directions. For $c=(a,b,a)$ with all $L_j$ even the colors are $(0,a,b,a)$. Two reads and the singleton degree bound would force a matching, leaving a mixed pair cut with no crossing. That cut is legal by the preceding argument, so recovery fails. Three permitted edges forming a spanning tree suffice. The preceding unrestricted alternating formula gives two reads, establishing a strict separation.

In fact, for alternating two-axis labels with arbitrary holds the noiseless fixed budget is

$$
\boxed{R_{\mathrm{mid,alt}}(C;0,0)=
\begin{cases}
3,&k=3,\ L_2\text{ even},\\
\lceil(k+1)/2\rceil,&\text{all other nonempty cases}.
\end{cases}}
$$

To prove this, retain the preceding cumulative parities $p_j=\sum_{i<j}L_i\bmod2$ and circular order: root, new vertices with $p_j=0$ in increasing $j$, then those with $p_j=1$ in decreasing $j$. Each contiguous run difference gives a nonempty arc avoiding the root. Tree-edge derivatives distinguish these $k(k+1)/2$ differences, and there are exactly $k(k+1)/2$ such arcs. Thus the nonzero legal cuts are exactly the arc cuts.

In this coloring argument, write $a,b$ for the two axes' classes in $V_4$. The order has two circular blocks with disjoint palettes $\{a,b\}$ and $\{0,a+b\}$, each alternating internally. Here is a direct check. Between successive occurrences of the same cumulative parity, either one even-length run keeps that parity, changing the color by $a+b$, or an excursion to the other parity has exactly its two boundary runs odd and every intervening run even. Including the endpoint colors again makes the difference $a+b$. The first $p=0$ vertex has color $a$ and the first $p=1$ vertex has color $a+b$; the root has color $0$ and adjoins this end of the reversed group. If there are no $p=1$ vertices, that block consists just of the root. This proves internal alternation and the disjoint palettes.

First let $N=2s$, placing the larger palette block at positions $0,\ldots,M-1$, with $s\le M<2s$. The diameters $(i,i+s)$, $0\le i<s$, form a pairwise crossing matching. If $s$ is odd or $M=s$, all its edges join different colors. Otherwise $s$ is even and the bad diameters have exactly the indices $0,\ldots,M-s-1$. Cover these indices by disjoint consecutive pairs, including the first good index in the last pair if their number is odd, and swap the far endpoints within each pair. These indices exist since $M<2s$. After swapping, distances within one palette block are odd, and cross-palette edges are always permitted. The chord crossing graph is $K_s$ minus a matching, hence connected for $s\ge3$. An arc cut missed by all matching edges would split the matching into two nonempty sets of chords with no crossings between them, contradicting connectivity. Thus $s$ reads suffice. For $N=4$, palette sizes $2,2$ permit the diameter matching; sizes $3,1$ make its unique crossing perfect matching unavailable, while each other matching misses an arc cut. This $3,1$ split occurs exactly when $L_2$ is even, and the four-vertex construction above gives three reads. For $N=2$, one edge suffices directly.

For odd $N\ge7$, delete an endpoint of a largest palette block, apply the even matching to the remaining circle, and reconnect the deleted vertex to an old vertex of a different color. Every arc cut restricts to a nontrivial arc cut of the old circle or has a side consisting just of the new vertex. The old matching detects the former and the new edge detects the latter, using $\lceil N/2\rceil$ reads. For $N=3$, use a two-edge spanning tree. For $N=5$ with palette sizes $3,2$, the same deletion reduces to the balanced four-vertex case. For sizes $4,1$, place the alternating four-vertex block at $0,1,2,3$ and use $(0,3),(1,2),(2,4)$. All are permitted; their components are $\{0,3\}$ and $\{1,2,4\}$, neither an arc, so no arc cut is missed. This covers every odd boundary and attains the singleton degree bound outside the exception.

For adaptive queries with marked erasures only, each preceding one-increment comparison still has nonidentity relative class and is available as a midpoint read. The same threshold binary search and the adversary erasing the first $f$ answers give $R_{\mathrm{mid,adapt,alt}}(C;0,f)=\lceil\log_2(k+1)\rceil+f$.

### The exact factor of two for a TFT ordered target

For $C=(i,j,k)$ without holds, $kji=1$, so the full signed literal product is exactly $(-1)^{h_1+h_2+h_3}$. Its first and last prefix types have the same color, making the direct full-interval shortest projective arc constant. The three distinct run labels give the full legal difference set $\mathbb F_2^3$. Each singleton cut at those two endpoints is legal and changes the target, so the target-distance condition forces degree at least $q$ at each endpoint. No permitted edge joins them, and their incident-edge sets are disjoint. At least $2q$ physical reads are necessary. For attainment, choose any prefix type of another color as an intermediate vertex and repeat each of the two permitted edges $q$ times. Their parities sum to the target row; each group has at most $e$ flips and $f$ erasures, so $q=2e+f+1$ decodes both groups. The unrestricted interval oracle instead repeats the target itself $q$ times. Two different target values require distance at least $q$, proving that its budget is exactly $q$.

The same statement holds for the ordered product of one signed token from each run of a three-distinct-run word when $L_2$ is odd. Write $\alpha_j$ for the type of creation vertex $j$. Then $\alpha_0=0$, $\alpha_1=\mathbf e_1$ and $\alpha_3=\ell_1\mathbf e_1+\mathbf e_2+\mathbf e_3$. The repeated-color vertices are $0,3$ if $\ell_1=1$ and $1,3$ if $\ell_1=0$; their type difference is $(1,1,1)$ in both cases. Both endpoint singleton cuts change this target, so the $2q$ lower bound and the intermediate-vertex construction apply unchanged. The corresponding direct interval's known scalar reference sign can differ from the target's known scalar reference sign. Multiplying the decoded result by their ratio corrects this explicitly without changing the read count.

This is the same $\mathbb Z_2$ sign action as in the preceding TFT discussion, with queries restricted to nonidentity relative classes in the $Q_8$ model. All six permutations of three coordinate tokens supply the same occurrence row in TFT's signed observation; here each corresponding pure-central endpoint arc is constant under the minimum-arc observation. The target result uses the actual legal differences and prescribed midpoint observation, without a converse about generic Lie-group fibers.

### Support conditions for transfer through frozen RH

Every upper bound works pointwise. At finite height a lower bound additionally requires its witnesses to occur; neither geometry nor the permitted edges acquire an arithmetic correction. For the nonexceptional noisy formula, retain one legal path pair for each singleton cut, as above. In the odd-$q$ four-vertex exception, add a pair for each of the two mixed pair cuts, at most four more histories. These witnesses also suffice for the noiseless separating example. The target's $2q$ lower bound needs just the two endpoint singleton witness pairs. If $\lambda>0$ is the smallest length of the selected phase cylinders, the frozen classical RH, Landau estimate and empty-arc argument give the sufficient condition $D_T\le\lambda$, including equality, for the corresponding lower bounds. Singleton witnesses alone do not transfer general noiseless partition minima or adaptive threshold lower bounds.

To transfer all the results here at once, use the [preceding full-support condition](#ou-one-zero-axis-interval-signs): with total coarse length $m=\sum_jL_j$,

$$
D_T\le\frac16\min(r,1-r)^{2m-2}
$$

ensures that every legal fine history occurs, supporting the partition, alternating and threshold formulas together. Frozen RH supplies the arithmetic input to the existing Landau and discrepancy estimates; support coverage is the additional condition for their finite-height application. The empty word still costs zero. At $r=0,1$, the degenerate supports must be evaluated on their actual legal fibers rather than assigned these full-support lower bounds.

## Midpoint budgets for one prescribed ordered product {#ou-one-zero-axis-midpoint-targets}

`MODEL / ARGUED` TFT motivates reading the central sign of a chosen ordered word rather than every token sign. The [preceding central action](#ou-one-zero-axis-interval-signs) reduces this to one parity target: select the run-tree edges whose runs occur oddly in the target, and let $T$ be their odd-degree boundary, with $|T|=2s$. Let $a\ge b\ge c\ge d$ be its four color counts, including zeros. Retain the [prescribed minimum-arc midpoint model](#ou-one-zero-axis-midpoint-budgets): $0<r<1$, a known coarse word, coherent lifts in one gauge, support containing all legal fine paths, and fixed queries with distance requirement $q=2e+f+1$. The results below are written derivations in this model.

**Target-budget theorem.** Write $M$ for the minimum number of midpoint reads recovering just this ordered product. With all three directions visible, or with only distinct directions $\alpha,\beta$ visible, respectively,

$$
\boxed{M_{\rm all}=q\max(s,a),\qquad M_{\alpha,\beta}=q\max(t_0,t_1).}
$$

Here $t_0,t_1$ count terminals in the two fibers of the unique linear map $\lambda:V_4\to\mathbb F_2$ with $\lambda(\alpha)=\lambda(\beta)=1$; the second formula requires actual prefix vertices in both fibers. Optimizing the initial calibration once, with one fixed Hopf pole and closed ambient error balls of radius $\eta\ge0$, gives the exact optimum for nonempty $T$:

$$
\boxed{M_{\rm opt}(\eta)=
\begin{cases}
q\max(s,a),&0\le\eta<\sqrt{2/3},\\
q\max(a+d,b+c),&\sqrt{2/3}\le\eta<1,\\
\infty,&\eta\ge1.
\end{cases}}
$$

Empty $T$ always costs zero. A prescribed two-direction calibration with no actual vertices in one fiber cannot recover a nonempty target. The geometric error radius determines which directions guarantee classification; $e,f$ still count additional sign flips and marked erasures after classification.

### From ordered occurrences to terminal cuts

Suppose the target takes signed tokens from runs $j_1,\ldots,j_n$ in that order; repeated occurrences use the same unknown run bit $h_j$. Let $\epsilon_j$ be the occurrence count modulo two, and let $P_w^0$ be the known reference product in the target's original order. Centrality gives

$$
P_w(h)=(-1)^{\tau(h)}P_w^0,\qquad
\tau(h)=\sum_j\epsilon_jh_j=\sum_{v\in T}\phi(v),\qquad \phi(0)=0.
$$

The last equality replaces each selected tree edge's $h_j$ by its endpoint potentials; even incidences cancel, leaving the odd-degree boundary. It also shows that $|T|$ is even. Tree differentiation is bijective after fixing the root potential, so the nonroot terminal coefficients are unique, and evenness fixes the root coefficient. Conversely, every even vertex set is the boundary of a unique edge set: both spaces have dimension $k$, and the boundary map has zero kernel since every nonempty forest has an odd-degree leaf. Recovering $\tau$ and multiplying by $P_w^0$ restores the product with every reference factor in its original order.

Call a cut $U$ legal when its tree-edge derivative $\partial_{\mathcal T}U$ belongs to $S_C+S_C$, taking its complement to exclude the root when necessary. A fixed query multigraph $G$ recovers the target exactly when

$$
|\partial_GU|\ge q\quad\text{for every legal cut }U\text{ with }|U\cap T|\text{ odd}.
$$

Indeed, the query crossing count is the two histories' answer distance, and odd terminal intersection means different targets; evenness makes complementation harmless. At distance at most $2e+f$, erase at most $f$ differing positions and split the remaining differences into at most $e$ flips on each side to obtain a common record. Conversely, two legal explanations of one record differ in at most $2e+f$ positions. Thus every compatible explanation must have the same target; all run bits need not be recovered.

### Matchings and two-edge paths in the multipartite host

The preceding section proves that every vertex singleton cut is legal, using the complement for the root. Every terminal therefore needs degree at least $q$. Summing over all terminals counts each edge at most twice, giving $|E|\ge qs$; summing over the largest terminal color class counts each edge at most once, giving $|E|\ge qa$. This applies to any permitted complete multipartite host with at least two nonempty color classes.

If every terminal color count is at most $s$, arrange the $2s$ terminals in contiguous color blocks and pair position $i$ with $i+s$, $1\le i\le s$. A block of length at most $s$ cannot contain two positions at distance $s$, so these $s$ edges are permitted. If a dominant color has $a>s$ terminals, pair every minority terminal with a distinct dominant terminal, using $2s-a$ edges. Pair the remaining $2a-2s$ dominant terminals through one fixed host vertex of another color, using two edges per pair. This vertex may itself be a terminal: its internal incidences cancel in pairs. The total is $(2s-a)+(2a-2s)=a$ edges, still with boundary exactly $T$.

Repeat every constructed edge $q$ times. At least $2e+1$ unerased answers remain, at most $e$ wrong, so majority decodes each edge sign. Their sum gives $\tau$, proving the upper bound $q\max(s,a)$. Every edge is an interval between two actual cuts; consecutive edges of a path need not follow time order. In the unrestricted abstract interval benchmark, arbitrary terminal pairs are available, so the exact cost is $qs$.

With only $\alpha,\beta$ visible, the permitted color differences are exactly the two nonzero classes where $\lambda$ equals $1$. The host is therefore complete bipartite between its fibers, and the preceding result becomes $q\max(t_0,t_1)$. If one actual side is empty, a terminal on the other side is isolated; its legal singleton cut changes the target without changing any answer, proving impossibility.

### Strict visibility thresholds and optimal calibration

Let $n$ be the calibrated initial unit direction. Unsigned coordinate rotations only change coordinate signs, so the coarse word tracks $n$ at every cut and preserves each $n_x^2$. The preceding candidate midpoints have separation $2\sqrt{1-n_x^2}$, so coordinate direction $x$ is visible exactly when

$$
n_x^2<1-\eta^2.
$$

At equality the closed error balls already intersect, preventing guaranteed classification. Each invisible query admits a fixed report valid for both signs: the candidates' Euclidean midpoint. Its position is determined by the coarse word and calibration, independently of the unknown history, so retaining raw analog reports cannot improve worst-case exact decoding.

For $\eta<\sqrt{2/3}$, a body diagonal makes all three directions visible; every host with fewer directions is a subgraph, proving the first optimum. For $\eta\ge\sqrt{2/3}$, three visible directions would require all three coordinate squares to be strictly below $1-\eta^2\le1/3$, contradicting their sum $1$. For $\eta<1$, however, alignment on the omitted axis makes the other two visible. The three omitted-axis choices give the three partitions of four colors into pairs. The smallest maximum side count is $\max(a+d,b+c)$: the other two partitions have maximum at least $a+c$, whereas $a+d,b+c\le a+c$.

If an optimal split has no actual colors on one side, all actual colors lie among the other side's two colors. The root and first new vertex ensure at least two actual colors; another split separates them. There are then at most two terminal colors and the optimum remains $a$. A zero- or one-direction host is contained in some two-direction host and cannot improve the optimum. At $\eta\ge1$ no direction is visible, and every nonempty $T$ has a target-changing terminal singleton witness, proving impossibility.

This geometric threshold increases a nonempty target's budget by at most $4/3$. Put $F=\max(s,a)$ and $B=\max(a+d,b+c)$. Since $B\ge a$ and $2B\ge a+b+c+d=2s$, we have $F\le B$. If $a\ge s$, then $a\ge b+c+d$, so $B=a+d$ and $3d\le b+c+d\le a$, giving $B\le4F/3$. If $a\le s$, the inequality $a\le b+c+d$ gives $a+d\le b+c+2d\le2(b+c)$, while $b+c\le2(a+d)$. The two sides sum to $2s$, so their maximum is at most $4s/3$.

For six runs $(i,j,k,i,j,k)$, all of length two, the tree is a star; taking one token from every run gives terminal counts $(2,2,2,0)$ and budgets $3q,4q$, attaining equality.

### Exact identifiability with one visible direction

With only direction $\beta$ visible, the host consists of complete bipartite graphs between the two colors in each coset of $\operatorname{span}(\beta)$; vertices lacking the opposing color are isolated. An isolated terminal makes recovery impossible. If each component $K$ has even terminal count, write $t_{K,0},t_{K,1}$ for its two side counts. The exact budget is

$$
M_\beta=q\sum_K\max(t_{K,0},t_{K,1}).
$$

For the lower bound sum terminal degrees on each side of each component, then sum over components. The matching and two-edge-path construction within each component supplies the upper bound. Isolated nonterminals require no queries. If no terminal is isolated and the component counts are not all even, exactly two nontrivial components have odd counts, requiring all four colors.

**One-direction criterion.** In this two-odd-component case, the target is identifiable exactly when the run labels contain a consecutive triple $(a,\beta,a)$ with $a\ne\beta$. Indeed, apart from zero, the full host's kernel has just the cut consisting of one whole coset, unique up to complement. Its potential is a nonzero linear function of color with kernel $\operatorname{span}(\beta)$, so its tree derivative is $D_j=\mathbf1_{\{c_j\ne\beta\}}$. It changes the target because each component has odd terminal count.

By the [order-convex characterization of legal differences](#ou-one-zero-axis-per-word-budgets), this kernel difference is legal exactly when its support is order-convex. Arrows along the directed path align at an internal run exactly when its two neighboring labels agree, so directed chains extend precisely along alternating two-label intervals. If the support is not convex, a chain between non-$\beta$ endpoints omits an intermediate $\beta$; that alternating chain contains $(a,\beta,a)$. Conversely, such a triple is itself a three-element chain with its middle omitted. Thus absence of the triple supplies indistinguishable legal witnesses with opposite targets. Its presence makes the only nonzero kernel difference illegal, so the full host distinguishes all legal histories. Repeating all available edges $q$ times then recovers the target.

The general exact noisy budget in this odd-component case is an integer cut optimization, and need not equal $q$ times the noiseless budget. With $E_\beta$ the set of available simple edges,

$$
M_\beta=\min_{m_e\in\mathbb Z_{\ge0}}\left\{\sum_{e\in E_\beta}m_e:
\sum_{e\in\partial_{E_\beta}U}m_e\ge q\ \text{for every legal }U\text{ with }|U\cap T|\text{ odd}\right\}.
$$

This is the necessary and sufficient target-distance condition with edge multiplicities, proving both directions, with value $\infty$ if infeasible. Zero visible directions cannot read a nonconstant target; every nonempty $T$ is nonconstant on full legal support.

### Sharp nonlinear examples with sparse visibility

Take $c=(i,j,k,j,i)$ with all lengths even. The prefix tree is a star and the creation-vertex colors are $(0,i,j,k,j,i)$. With only $k$ visible, the host is edge $(0,3)$ and the four-cycle in cyclic order $1,2,5,4$. The target $\tau=h_1+h_2+h_5$ has terminals $\{0,1,2,5\}$. The only three-element directed chain is runs $2,3,4$, so a difference $x$ is legal exactly when it avoids $x_2=x_4=1,x_3=0$.

The root singleton cut has all-one derivative, is legal and changes the target, forcing at least $q$ copies of $(0,3)$. These guarantee the distance for every difference with $x_3=1$. At $x_3=0$, the legal target-changing potential supports on the cycle are exactly

$$
\{1\},\ \{2\},\ \{5\},\ \{1,2,5\},\ \{1,4\},\ \{5,4\}.
$$

The first three cuts and the complement of the fourth force every cycle vertex to have degree at least $q$, hence total cycle multiplicity at least $2q$. The last two adjacent-pair cuts cross the opposite-edge pairs $\{12,54\}$ and $\{25,41\}$; their complements give the same crossing conditions. These six crossing sets are exactly all two-element subsets of the four cycle edges. For even $q$, weight $q/2$ on every edge attains the bound. For odd $q$, total weight $2q$ would force every degree to be $q$, with alternating edge weights $u,q-u,u,q-u$. The opposite-edge sums are $2u,2(q-u)$, at least one below $q$. One weight $\lfloor q/2\rfloor$ and three weights $\lceil q/2\rceil$ make every pair sum at least $q$, proving the exact total budget $3q+(q\bmod2)$. In particular, the noiseless budget is four, whereas even $q$ requires just $3q$.

Terminal color counts do not even determine the noiseless budget for two odd components. Take $c=(i,j,i,j)$, lengths $(1,2,1,1)$ and only $j$ visible. The colors are $(0,i,k,0,j)$; call the available edges $A=04,B=12,C=34$. The prefix potentials give $A=h_1+h_3+h_4$, $B=h_2$, $C=h_4$.

The inverse table forbids $(h_1,h_2)=(1,1)$, $(h_2,h_3)=(0,0)$ and $(h_3,h_4)=(1,1)$. Splitting on $h_2=0,1$ gives exactly these legal states:

$$
\begin{array}{c|ccccc}
h&0100&0010&1010&0110&0101\\ \hline
ABC&010&100&000&110&111
\end{array}
$$

The targets $h_1,h_3$ each have one terminal of color $0$ and one of color $i$. In the table, $h_1=1$ exactly when $AB=00$; the state pairs $(0010,1010)$ and $(0100,1010)$ differ only on $A$ and $B$, respectively, with opposite targets, proving exact budget $2q$. For $h_3$, the pairs $(0100,0110)$, $(0100,1010)$ and $(0110,0101)$ differ only on $A,B,C$, respectively, and change the target. Each edge needs $q$ copies, and repeating all three suffices, proving exact budget $3q$. These are explicit legal witnesses and decoding arguments.

### TFT scope and finite-height witnesses

Here each occurrence uses its run's bit, whereas TFT fixes the lift sign of each indexed token. Both use occurrence parity and a reference product in the original order. The six permutations of three indexed tokens still give one invariant central row; whether a chosen target is fixed depends on that row on the actual legal fiber. The coordinate calibration and order-convex constraints here imply neither TFT's generic full-fiber converse nor an experimentally realized device.

Every upper bound remains valid on support subsets. The lower bounds for full visibility, two directions and even components need one legal history pair per terminal singleton cut, at most $2|T|$ witness histories. Arbitrary impossibility and nonlinear lower bounds require their corresponding cut witnesses to occur. If $\lambda>0$ is the smallest selected cylinder length, the preceding $D_T\le\lambda$, including equality, transfers these lower bounds; alternatively use the existing full-support condition $D_T\le\frac16\min(r,1-r)^{2m-2}$. Frozen RH and Landau supply only this support transfer, changing neither the strict geometric endpoints nor the target identity; degenerate $r=0,1$ still require their actual supports.
