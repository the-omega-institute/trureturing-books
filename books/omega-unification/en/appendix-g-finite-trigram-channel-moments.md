# Finite Zero Tables and Trigram Gate Moments

**How large a one-use signal survives in a finite zero table?** Use the base-2 and base-3 clocks, eight bins and lexicographic trigram order in the [two-prime route experiment](appendix-g-octant-path-clock-readouts.md#ou-quantum-depth-queries). Each step samples one of the first 10,000 positive ordinates in Odlyzko's table independently with replacement. Both clock labels use that occurrence. Assign the gate using a closed interval of radius $3\cdot10^{-9}$ about each tabulated value. Depths one and two have equal priors. The observer gets one ordinary channel call and may keep any quantum reference.

::: {.proposition #prop-ou-finite-zero-quantum-query title="A finite-zero bound for one quantum query" status="written-proof" proof="pf-ou-finite-zero-quantum-query" repository="https://github.com/the-omega-institute/trureturing-experiments" source="One quantum query with a finite zero table" request="https://github.com/the-omega-institute/trureturing-requests/issues/1634"}
With this calibration the optimal success probability satisfies $0.532092033<P_1<0.532092061$. A maximally entangled signal and four-dimensional reference have success strictly below $0.53209126$.
:::

::: {.proof #pf-ou-finite-zero-quantum-query}
Let $p$ be the normalized gate histogram and $p*p$ its two-step convolution under gate multiplication. With the signal index first, the unnormalized Choi difference is $C=\sum_g(p_g-(p*p)_g)\operatorname{vec}(U_g)\operatorname{vec}(U_g)^\dagger$. The replay checks every bin on both clocks using 128-bit Arb intervals, then computes in rational arithmetic. A matrix $G$ specifies a pure probe. Set $K=I_4\otimes G$. A symmetric $-I<S<I$ gives effects $(I\pm S)/2$ and the lower bound $1/2+\operatorname{tr}(SKCK^\top)/(4\operatorname{tr}(G^\top G))$ with the real witness $G$.

The upper certificate satisfies $Y\pm C>0$ and $\operatorname{tr}_{\rm signal}Y<uI$. On the positive and negative spectral spaces of $KCK^\dagger$, apply the two inequalities to get $\|KCK^\dagger\|_1\le\operatorname{tr}(KYK^\dagger)\le u\operatorname{tr}(G^\dagger G)$. Purification and Schmidt decomposition reduce arbitrary probes to four reference dimensions, so $1/2+u/4$ bounds the optimum. A separate $B\pm C>0$ gives $1/2+\operatorname{tr}(B)/16$ for a maximally entangled probe. The source lists rational witnesses $G,S,Y,u,B$, checks positive definiteness by all leading principal minors, and verifies the three strict bounds by integer comparison. [Versioned table conventions and matrix certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/zero-query.md)
:::

::: {.proposition #prop-ou-trigram-query-moments title="Which gate-frequency errors are visible in one or two calls?" status="written-proof" proof="pf-ou-trigram-query-moments" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Which gate-frequency errors can one or two uses see?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1635"}
Write $s,t\in\{-1,1\}^3$ for the two labels and $\chi_A$ for the product of coordinates selected by mask $A$. Set $c_{AB}=\mathbb E[\chi_A(s)\chi_B(t)]$. The full one-call channel statistics determine precisely the $49$ moments with $A,B\in\{0,\ldots,6\}$, including the constant normalization. The map on the $64$ weights has a $15$-dimensional kernel. For strictly positive weights, the one-step channel agrees with the channel at any specified depth $d\ge2$ exactly when the $48$ nonconstant moments in this set vanish. The full channel statistics of two parallel calls sharing the same sampled gate determine all $64$ moments.
:::

::: {.proof #pf-ou-trigram-query-moments}
Let $T_{ij}(x)=e_ix\bar e_j$ for the coordinate quaternion units. The trace identity $\operatorname{tr}(x\mapsto ax\bar b)=4\operatorname{Re}(a)\operatorname{Re}(b)$ gives an orthonormal basis $\operatorname{vec}(T_{ij})/2$. In this basis entry $(i,j),(k,l)$ of the normalized Choi state is $c_{m_i\oplus m_k,m_j\oplus m_l}/16$, where $(m_0,m_1,m_2,m_3)=(0,1,2,4)$ and $\oplus$ is bitwise exclusive or. The masks on one side range from zero to six. They occur independently on the two sides. Distinct Walsh characters are orthogonal, giving linear rank $49$.

If the full-support average of unitary conjugations preserves the Hilbert–Schmidt norm of a traceless matrix, every conjugation must give the same output. The matrix then commutes with every relative gate product. Varying each label in a fixed coset of the Klein four-group yields the projective classes of all sixteen $T_{ij}$. These span the full matrix algebra, whose commutant is scalar. Compactness of the unit sphere gives a strict contraction on traceless matrices. If the channel equals its $d$th power, iteration sends every traceless output to zero. This completely depolarizing channel is characterized by vanishing of the $48$ nonconstant visible moments. Idempotence gives the converse.

Give each of two calls a maximally entangled reference. Reusing the gate produces the mean tensor square of its pure Choi projector. Two one-call masks can yield any mask by exclusive or, including $7=1\oplus6$. Character inversion now recovers the weights from statistics estimated over repeated trials. In the finite zero table above, $46$ visible nonconstant moments and all $15$ invisible moments are nonzero. The squared Frobenius distance of the normalized Choi state from $I_{16}/16$ is $65641/50000000$. [Mask counts and finite-sample replay](https://github.com/the-omega-institute/trureturing-experiments/blob/0595cd756736088e8c73814e7850633e213a4541/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/trigram-query-moments.md)
:::

## Parity recovery from successive reversal calls {#ou-native-three-call-parity-recovery}

`MODEL / ARGUED` Use one hidden parity pair, a uniform initial gate in its sixteen-member block, and one independent native reversal reset $P$ between every two successive ordinary channel calls. The [two-call optimum](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk) is $2/5$ for the joint decision. For three calls, the [adaptive and parallel certificates](#ou-native-adaptive-parallel-three-call) prove that every parallel strategy has success below $0.550707$ while an adaptive tester achieves more than $0.567452$. Write $J_n$ for the maximum equal-prior probability of guessing both bits with $n$ calls, allowing arbitrary coherent memories and adaptive controls. Then

$$
J_n\le\min\left\{1,\frac14\left(\frac85\right)^{n-1}\right\}.
$$

Indeed on each block the transition entries satisfy $P_{gh}\le(8/5)D_{gh}$, where $D_{gh}=1/16$. For any fixed strategy and true block, average the nonnegative correct-decision probability conditional on the full gate history. The stated entrywise bound gives a factor at most $(8/5)^{n-1}$ compared to the independent-draw experiment. In that experiment every call averages to the same depolarizing channel for all blocks and the draws are independent. Its entire output law is therefore independent of the hidden pair, with equal-prior success $1/4$. This proves the upper bound for all the stated strategies.

### Three calls with a common block-basis measurement

Independently choose a fair sign product as a reference on each side. The four reference rotors on one side form an orthonormal basis. Feed each of three calls its own maximally entangled label input, using the [fixed bilateral isometry](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query) to measure both output factors in their chosen reference bases. Call a side matched if its reference sign equals the unknown true sign. A matched side reports its actual label. A mismatched side reports an independent uniform basis outcome, since the absolute overlaps with all four reference rotors are $1/2$. The latter report is uniform even conditional on the entire true gate history.

For each adjacent pair of calls, record the binary indicators of equality of the two measured labels on the left and right. List their outcomes in the order $(1,1),(1,0),(0,1),(0,0)$. Given the four possible match patterns, their probabilities are

| Match pattern | $(1,1)$ | $(1,0)$ | $(0,1)$ | $(0,0)$ |
|---|---:|---:|---:|---:|
| Both | $1/10$ | $0$ | $0$ | $9/10$ |
| Left only | $1/40$ | $3/40$ | $9/40$ | $27/40$ |
| Right only | $1/40$ | $9/40$ | $3/40$ | $27/40$ |
| Neither | $1/16$ | $3/16$ | $3/16$ | $9/16$ |

For a matched side, its equality occurs with probability $1/10$ by the reset law, and when both match the equality indicators coincide. A mismatched side's successive uniform reports have equality probability $1/4$, independently of the other side. The category distribution in the table is the same conditional on the preceding measured labels and all earlier outcomes. Indeed the true transition category distribution is independent of the current actual labels, and the new uniform mismatched reports are independent of the actual gate transitions. Thus the equality pairs for the two gaps are independent given the match pattern. The same argument shows that for any number of gaps, their reported initial labels are uniform and each next reported label is uniform among the alternatives of its equality category.

For the two gaps in the three-call experiment let the four displayed rows be $p_h$. Equal prior match patterns give the maximum-likelihood success probability

$$
\frac14\sum_{e,f\in\{(1,1),(1,0),(0,1),(0,0)\}}\max_h p_h(e)p_h(f)=\frac{5843}{12800}.
$$

For verification the sixteen maxima, in the stated order, form the symmetric matrix

$$
\begin{pmatrix}
1/100&3/256&3/256&9/100\\
3/256&81/1600&9/256&243/1600\\
3/256&9/256&81/1600&243/1600\\
9/100&243/1600&243/1600&81/100
\end{pmatrix}.
$$

The reference pair is selected uniformly, so each true block induces the same uniform match-pattern prior in this experiment. Guess the true bits by composing the reference signs with the maximum-likelihood match pattern. The success probability is therefore identical in each true block. In particular the full three-call Bayes and worst-block optima are both at least $5843/12800$, which strictly exceeds the two-call optimum $2/5$. The universal upper bound above gives $J_3\le16/25$.

### A coherent three-call measurement with success above one half

Retain all three maximally entangled label probe outputs coherently before measuring. On either side the two native orthonormal bases have cross Gram matrix with entries of magnitude $1/2$. Changing row and column signs and permuting labels puts this real Hadamard matrix into the character Fourier transform $H_{xy}=(-1)^{x\cdot y}/2$ on $\mathbb F_2^2$. These changes preserve the label projectors and every equality relation. On each side perform the reversible relabeling

$$
(g,d,e)=(x_1+x_2+x_3,x_1+x_2,x_2+x_3).
$$

It conjugates $H^{\otimes3}$ to $H_g\otimes U$, where $U=\operatorname{SWAP}(H\otimes H)$, as follows by substituting the inverse $(x_1,x_2,x_3)=(g+e,g+d+e,g+d)$ in the Fourier characters. The two $g$ registers are independently uniform and can be discarded. On the remaining four registers ordered $(d_L,e_L,d_R,e_R)$, define the diagonal projector $\Pi$ by retaining precisely basis vectors $(a,b,c,d)$ with $(a=0)\Leftrightarrow(c=0)$ and $(b=0)\Leftrightarrow(d=0)$. It has rank $100$. With $s,t\in\{0,1\}$ encoding the two parity choices, put $V_{st}=U^s\otimes U^t$ and $\Pi_{st}=V_{st}\Pi V_{st}^t$. The conditional state is exactly $\Pi_{st}/100$, because each of the two successive increments independently ranges uniformly over the ten permitted pairs.

Let $T=\sum_{s,t}\Pi_{st}$. The four positive effects $T^{-1/2}\Pi_{st}T^{-1/2}+\Pi_{\ker T}/4$ sum to the identity, with the inverse square root taken as zero on the kernel. This square-root measurement has success $\operatorname{tr}(\Pi T^{-1/2}\Pi T^{-1/2})/100$ in every block by covariance under $U\otimes I$ and $I\otimes U$. Its exact value satisfies

$$
0.52315868629008<S_{\rm PGM}<0.52315868629010.
$$

Here is a finite certificate. The nonzero spectrum of $T$ consists of $k/4$, with $k$ in the ordered list $\mathcal K=(2,3,4,5,6,7,8,9,10,12,13,16)$ and multiplicities $(10,26,33,25,34,8,1,8,24,33,1,16)$. The kernel has dimension $37$. For the spectral projectors $F_k$ at $k/4$, define $C_{kl}=\operatorname{tr}(\Pi F_k\Pi F_l)$. The upper triangle of this symmetric matrix is as follows, with omitted pairs zero.

| $k$ | Nonzero $(l,C_{kl})$ for $l\ge k$ |
|---:|---|
| 2 | $(2,3/16),(3,3/20),(5,1/5),(6,3/40),(9,9/20),(12,3/16)$ |
| 3 | $(3,99/64),(5,507/640),(7,21/160),(8,3/20),(9,27/32),(10,6/5),(13,39/640)$ |
| 4 | $(4,33/16),(6,3/16),(12,6)$ |
| 5 | $(5,16409/6400),(6,39/20),(7,63/160),(8,1/10),(9,9/32),(10,36/25),(13,117/1280)$ |
| 6 | $(6,117/16),(7,21/20),(10,87/40)$ |
| 7 | $(7,49/32),(9,63/160)$ |
| 8 | $(8,1/4)$ |
| 9 | $(9,81/32)$ |
| 10 | $(10,2037/200)$ |
| 12 | $(12,297/16)$ |
| 13 | $(13,169/256)$ |
| 16 | $(16,16)$ |

The exact value is $S_{\rm PGM}=\frac1{25}\sum_{k,l\in\mathcal K}C_{kl}/\sqrt{kl}$. To reproduce the certificate, set $B=64T$ by the four explicit projectors above. This is an integer matrix. Check $B\prod_{k\in\mathcal K}(B-16kI)=0$, the trace powers $\operatorname{tr}(B^a)=\sum_k m_k(16k)^a$ through $a=12$ including the zero eigenvalue, and

$$
6400\operatorname{tr}(\Pi B^a\Pi B^b)=\sum_{k,l\in\mathcal K}6400C_{kl}(16k)^a(16l)^b,\qquad 0\le a,b\le11.
$$

These matrix identities can be checked by repeated multiplication modulo the ten primes $1000003,1000033,1000037,1000039,1000081,1000099,1000117,1000121,1000133,1000151$. Their product exceeds $2^{199}$. The norm bound $\|B\|\le256$ bounds the polynomial entries by $256^{13}$ and the trace-power discrepancies by $2^{105}$. Since $C_{kl}\ge0$ and the table sums to $100$, the discrepancies in the last identity are bounded by $2\cdot6400\cdot100\cdot256^{22}<2^{197}$. Hence modular zero implies integer zero. The trace powers and the invertible Vandermonde moment systems determine the multiplicities and table. Bounding $\sqrt{kl}$ between consecutive multiples of $10^{-32}$ by integer squaring gives the stated interval. This certifies the value of the displayed measurement, which is a lower bound for the unrestricted three-call optimum. [The square-root measurement](https://doi.org/10.1080/09500349414552221)

The equal-prior optimum of the unrestricted experiment also equals its maximum worst-block score. Known conjugation of each gate by $K_{v,1}$ with $v=(i+j)/\sqrt2$ transforms the left sign triple to $(a_2,a_1,-a_3)$, flipping its sign product. The analogous right conjugation flips the other bit. Both preserve the reset law because they preserve label equality. Randomizing these four known conjugations and undoing the bit flips on the final report makes each block attain the original strategy's mean success. Taking suprema proves the equality for arbitrary allowed strategies.

### Strict advantage of three adaptive calls over parallel calls {#ou-native-adaptive-parallel-three-call}

For the same joint parity task let $J_3^{\rm par}$ be the optimum with three parallel payloads and arbitrary finite reference. The unrestricted $J_3$ permits processing between calls. Exact rational certificates give

$$
\begin{aligned}
\frac{2203019181}{4000821760}&\le J_3^{\rm par}\le\frac{6883827}{12500000},\\
\frac{319447561849805}{562949953421312}&\le J_3\le\frac{91}{160}.
\end{aligned}
$$

The respective intervals are approximately $[0.55064167,0.55070616]$ and $[0.56745286,0.56875]$. The code and integer witnesses are in `docs/project/native-three-query`. Run `python3 verify_adaptive.py`, `python3 verify_parallel.py`, `python3 verify_pgm.py` and `python3 verify_marginal.py` in that directory with NumPy and, for the last script, SymPy. Their strict separation proves that three-call adaptive strategies have higher optimal success than arbitrary parallel strategies. The same bounds hold for maximum worst-block success by the known sign conjugations above. Both optima lie in finite intervals. [Integer witnesses and reproducible verifiers](https://github.com/the-omega-institute/trureturing-books/tree/bd5db90f92645a5a5fea96f0d50635aec0cc06fd/docs/project/native-three-query)

**Adaptive certificate.** Work in the fixed physical two-spin basis, using $U(q)=q_0I+i(q_1X+q_2Y+q_3Z)$, which relabels each known parity sign from the convention in the preceding spin construction. Within each slot the row-vectorized normalized one-sided Choi basis is specified by the quaternion columns $Q_+/2$ below, with the opposite basis $Q_+H/2$ and $H$ the order-four Walsh transform. Scalar signs cancel in the projectors.

$$
Q_+=\begin{pmatrix}-1&-1&-1&1\\1&1&-1&1\\1&-1&1&1\\-1&1&1&1\end{pmatrix}.
$$

Use the same reversible label coordinates $(g,d,e)$ as in the square-root protocol. The physical process Choi operator (unnormalized channel Choi trace four per slot) is $W_{st}=I_{16}\otimes\Pi_{st}/25$ in these coordinates. The factor $1/25$ is $4^3/1600$ and the sixteen-dimensional factor consists of the two $g$ coordinates. This coordinate change acts on the process matrix and its tester together.

For any three-call tester effects $T_{st}\succeq0$, their sum satisfies the causal normalization stated for the one-bit bound below, now with ququart wires. Its trace is $64$. In the physical Pauli expansion of this sum, a string coefficient is forced to vanish if $B_3$ is nonidentity, or if $B_3,A_3$ are identity and $B_2$ is nonidentity, or if $B_3,A_3,B_2,A_2$ are identity and $B_1$ is nonidentity. Together with the trace, these zero coefficients are equivalent to the recursive linear normalization equations. This follows by partial trace of the Pauli expansion one wire at a time. Positivity of the sum gives positivity of the recursive marginals. Standard quantum tester realization then applies to the resulting effects.

A reduced Pauli string on the eight nongauge qubits is encoded by $(x,z)$ as $i^{\operatorname{popcount}(x\mathbin{\&}z)}X^x Z^z$. The coordinate transform is Clifford on the six one-sided physical input/output qubits. For their order $B_1,A_1,B_2,A_2,B_3,A_3$, its images of the consecutive $X,Z$ generators, encoded by $x+64z$, are

$$
(1148,2216,3304,1108,1407,2730,4074,1365,1331,2594,3874,1297).
$$

The integer verifier constructs the physical coordinate matrix from $Q_+$ and the three-slot relabeling and checks these images by conjugation. The inverse binary map then classifies whether a reduced string with identity gauge factor is forbidden by the causal criterion.

The upper witness stores $Z$ on the 256-dimensional reduced space, with identity coefficient $455/512$ and all $30960$ other Pauli coefficients on those forbidden strings. The four integer-square decompositions certify $Z-\Pi_{st}\succeq0$. Specifically, the stored lower triangular integer matrices $L_{st}$ give residuals $Z-\Pi_{st}-L_{st}L_{st}^t/2^{48}$ with positive diagonal dominance margins $(7580899435,7400307748,7400315940,7562824920)/2^{48}$. Thus $Y=I_{16}\otimes Z/100$ dominates $W_{st}/4$. Its pairing with any normalized causal tester sum equals $(455/512)64/100=91/160$, by the forbidden coefficients. Positivity gives the required upper bound on the correct-decision pairing.

The lower witness stores four reduced positive matrices $t_{st}$ with common denominator $2^{46}$. Their integer square residual margins are $(149300803,159339769,146214875,141959051)/2^{48}$. The stored sum has trace four and every forbidden Pauli coefficient zero. Hence the lifted $T_{st}=I_{16}\otimes t_{st}$ form a feasible causal tester in physical coordinates. The integer trace calculation gives $4\sum_{s,t}\operatorname{tr}(t_{st}\Pi_{st})/25=319447561849805/562949953421312$. The quantum tester realization gives an ordinary adaptive three-call protocol with exactly this success. The verifier checks all reconstruction, normalization, dominance and rational score identities from the saved integer data. [Quantum tester realization](https://doi.org/10.1103/PhysRevA.80.022339)

**Parallel certificate.** Here the three physical spins on each side can be grouped before and after the parallel calls by the reversible coordinate unitary $V|g,a,b\rangle=|g+a,g+a+b,g+b\rangle$, with binary addition. The uniform initial Pauli label acts only on the gauge qubit $g$ and completely depolarizes it. The two other qubits on each side retain the correlated errors. With the spin convention $C_+=(I-i(X+Y+Z))/2$ and $C_-=C_+^\dagger$, in these coordinates $C_+^{\otimes3}$ factors into a gauge unitary and the real matrix

$$
W=\frac12\begin{pmatrix}1&-1&-1&-1\\1&-1&1&1\\1&1&-1&1\\1&1&1&-1\end{pmatrix},
$$

while $C_-^{\otimes3}$ uses $W^t$. The gauge outputs can be replaced by an independent maximally mixed pair, with any initial gauge correlations absorbed into a reduced input and reference. Consequently the parallel optimum equals that for a 16-dimensional channel with 100 equally probable errors on the four retained qubits. To specify them, index the Pauli matrices by $(I,X,Z,Y)$ so that projective multiplication is XOR. For $x,y\in\{0,1,2,3\}$ let $E_{xy}$ be the four-dimensional factor in $V^t(\sigma_y\otimes\sigma_{x\oplus y}\otimes\sigma_x)V=I_2\otimes E_{xy}$. The 100 reduced errors are $E_{xy}\otimes E_{x'y'}$, with $(x=0)\Leftrightarrow(x'=0)$ and $(y=0)\Leftrightarrow(y'=0)$. They are Hilbert-Schmidt orthogonal. A common Clifford conjugation permutes these errors because it preserves zero versus nonzero Pauli increments, so the fixed $W$ or $W^t$ factors may be placed after the errors. Let $P_{st}$ project onto the span of the resulting normalized vectorized matrices divided by four. The reduced channel Choi matrix (trace sixteen) is $4P_{st}/25$. The exact verifier constructs these projectors with dyadic entries and checks their rank and orthogonality.

For parallel tester effects $M_{st}$ the sum is $I_{16}\otimes\rho$ with $\rho\succeq0$ and $\operatorname{tr}\rho=1$. The stored dual matrix $F$ obeys $F\succeq P_{st}/25$ and $\operatorname{tr}_{\rm out}F\preceq(6883827/12500000)I$. Both follow from integer-square witnesses and diagonal dominance, which proves the upper bound for any such tester. The stored four positive integer matrices $A_{st}$ (common denominator $10^8$) define $A=\sum A_{st}$ and $R=\operatorname{tr}_{\rm out}A$. Integer verification gives $16A=I_{16}\otimes R$ for this witness. With $d=\operatorname{tr}A=1600328704$, the normalized effects $16A_{st}/d$ sum to $I_{16}\otimes R/d$. The positive tester is realizable by a parallel input with arbitrary finite reference and a known final measurement. Its trace score $\sum\operatorname{tr}(16A_{st}P_{st})/(25d)$ equals the displayed lower fraction. The two separate exact certificates for ordinary adaptive and parallel calls establish their strict gap without relying on numerical optimization tolerances.

### Three calls for a specified sign product

Let $L_3$ denote the unrestricted optimal correct probability for the left sign product alone, under the uniform hidden pair. The following exact bounds establish a strict gain over $7/10$:

$$
0.70662694<L_3\le\frac{119+28\sqrt3+2\sqrt{15}}{200}<0.876217.
$$

Use the Pauli matrices $\sigma=(I,X,Y,Z)$ and $U(q)=q_0 I-i(q_1X+q_2Y+q_3Z)$. The complex-linear isometry $q\mapsto(I\otimes Y)\operatorname{vec}(U(q))/\sqrt2$, with row vectorization, represents the bilateral gate as $U(u_a)\otimes U(u_b)$ on two spins. Each left or right parity class consists, up to scalar phase, of the four $\sigma_j C_s$, where $C_+=(I-i(X+Y+Z))/2$ and $C_-=C_+^\dagger$. Every transition either keeps both labels with probability $1/10$, or independently changes both sides to one of their three other labels with probability $9/10$.

On the three left spins prepare the state $(77|000\rangle+11|011\rangle+5|101\rangle-62|110\rangle)/\sqrt{9919}$. On the right spins of the first two slots prepare the singlet and use any state on the third. A singlet test after two calls identifies the first stay/change branch $z=0,1$ perfectly, from the normalized trace of the relative one-sided unitary. Two distinct labels of a fixed parity are orthogonal in this trace. Discard the third right output. Conditional on $z$, the left transitions are first $I$ or $K/3$, then $(I+3K)/10$. The two conditional left states for the hidden left parity are denoted $\rho_{+,z},\rho_{-,z}$. Their differences commute with every collective Pauli operator, by uniform initial labels, and have two unitarily equivalent four-dimensional blocks. In the even basis $(000,011,101,110)$ the blocks are $G_0/(20\cdot9919)$ and $G_1/(60\cdot9919)$, where

$$
G_0=\begin{pmatrix}50204&-2801&-3353&47585\\-2801&-46816&-47740&-770\\-3353&-47740&-48664&-1694\\47585&-770&-1694&45276\end{pmatrix},
\quad
G_1=\begin{pmatrix}-43428&-8403&3353&-47585\\-8403&53592&47740&770\\3353&47740&41888&-5082\\-47585&770&-5082&-52052\end{pmatrix}.
$$

These blocks follow by summing the pure output projectors for the $4^3$ left histories, with probabilities $\tfrac14(I\text{ or }K/3)_{ab}((I+3K)/10)_{bc}$ and unitary $(\sigma_a C_s)\otimes(\sigma_b C_s)\otimes(\sigma_c C_s)$. The collective $X$ exchanges the even and odd bases and commutes with the differences. Conditional binary spectral measurements thus achieve

$$
\frac12+\frac{\|G_0\|_1+3\|G_1\|_1}{400\cdot9919}.
$$

Here $\|G\|_1$ is the sum of absolute eigenvalues. The two characteristic polynomials are respectively $x^4-9131130843x^2+1154767965120x+446868820689984$ and $x^4-9262766915x^2-2517710783280x+722956515290102016$. Each changes sign across the four intervals $[a,a+1]/1000$, with starts $(-95619866,-166849,293315,95493398)$ and $(-95694882,-9011728,8735215,95971393)$ respectively. Their degrees prove that these bracket all roots and give the displayed strict lower bound by summing absolute values. Randomized sign conjugation gives this score in every hidden block.

For an upper bound, grant the complete right trajectory in advance and absorb its known actions into the apparatus. Both changes occur with probability $81/100$, and the other patterns contribute at most $19/100$ to correct probability. In the both-changed case there are three ordinary left-qubit calls with first label uniform and each successive label uniformly different. Write the unnormalized three-slot Choi difference as

$$
D=\frac1{36}\sum_{a\ne b,\,b\ne c}\left(J_a^+\otimes J_b^+\otimes J_c^+-J_a^-\otimes J_b^-\otimes J_c^-\right),
\quad J_j^s=|\operatorname{vec}(\sigma_j C_s)\rangle\langle\operatorname{vec}(\sigma_j C_s)|,
$$

with wire order $(B_1,A_1,B_2,A_2,B_3,A_3)$, $A$ input and $B$ output, and unnormalized row vectorization. The identity $D(D^2-I/27)(D^2-5I/108)=0$ gives

$$
A=|D|=\sqrt3(15D^2-324D^4)+\tfrac{\sqrt{15}}5(-24D^2+648D^4).
$$

Set $M=\operatorname{tr}_{B_3}A$, $B_0=\operatorname{tr}_{A_3}M/2$, $R_1=M-B_0\otimes I_{A_3}$, $N=\operatorname{tr}_{B_2}B_0$, $E_0=\operatorname{tr}_{A_2}N/2$ and $R_2=N-E_0\otimes I_{A_2}$. Exact matrix multiplication gives $\operatorname{tr}_{B_1}E_0=(4\sqrt3/9+\sqrt{15}/18)I_2$. It also gives annihilating polynomials for $R=R_1/\sqrt3$ and $S=R_2/\sqrt3$:

$$
R(R-lI)(R+2lI)(R-mI)(R^2-uR+vI)=0,\qquad(S-bI)(S+3bI)=0,
$$

where $l=(20-2\sqrt5)/405$, $m=\sqrt5/135$, $u=(-20-\sqrt5)/405$, $v=(-14+4\sqrt5)/10935$ and $b=(40+11\sqrt5)/1620$. To reproduce these identities use the explicit $D$ sum and partial traces, expanding products with $\sqrt5^2=5$ after dividing each residual by $\sqrt3$. They involve matrices of order at most $64$ and rational coefficients in $1,\sqrt5$. Since $l>m>0$, $u<0$, $v<0$ and $l^2-ul+v=(120-8\sqrt5)/32805>0$, these identities give $R_1\le\lambda_1 I$ and $R_2\le\lambda_2 I$ with $\lambda_1=\sqrt3 l$ and $\lambda_2=\sqrt3 b$.

For any deterministic three-slot quantum tester, its positive normalization is $I_{B_3}\otimes\Xi_3$ with $\operatorname{tr}_{A_3}\Xi_3=I_{B_2}\otimes\Xi_2$, $\operatorname{tr}_{A_2}\Xi_2=I_{B_1}\otimes\rho$, $\operatorname{tr}\rho=1$. Take $B=B_0+\lambda_1 I_{16}$ and $E=E_0+(2\lambda_1+\lambda_2)I_4$. The inequalities $\operatorname{tr}_{B_3}A\le B\otimes I_{A_3}$, $\operatorname{tr}_{B_2}B\le E\otimes I_{A_2}$ and $\operatorname{tr}_{B_1}E=(56\sqrt3+4\sqrt{15})I_{A_1}/81$ telescope against the tester normalization. Since $A\ge\pm D$, equal-prior both-changed success is at most $1/2+(14\sqrt3+\sqrt{15})/81$. Weighting by $81/100$ and adding $19/100$ gives the stated universal bound. This upper proof uses the standard causal tester constraints for arbitrary finite memory and feedback. [Quantum comb framework](https://doi.org/10.1103/PhysRevA.80.022339)

## Repeated parity decisions on disjoint pairs of payloads {#ou-native-disjoint-pair-recovery}

`MODEL / ARGUED` Keep a uniform hidden parity pair fixed and start uniformly within its native block. Between every consecutive gate call apply one independent native reversal reset $P=(I+K\otimes K)/10$ as in [the two-query risk theorem](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk). Use $2m$ calls, grouping calls $(1,2),(3,4),\ldots,(2m-1,2m)$ into disjoint pairs. For each pair use the real two-payload input $\operatorname{vec}(K_{i,i})/2$ and the sixteen coordinate-ray measurement of that theorem. Conditional on the parity block, its output law is uniform on a set of ten ray pairs. Each successive pair has this same law conditional on the past, since the distribution of the displaced rays under the reset is independent of the initial gate label in the block. Hence the $m$ outcomes are independent conditional on the hidden bits.

For bits $s,t$, let $a_s,b_t$ denote the two target rays, using $j$ for $+1$ and $k$ for $-1$. The ten-point support $A_{st}$ consists of $(a_s,b_t)$ and all nine pairs with both coordinates different from their targets. Any two distinct supports intersect in six points. If just one bit differs, there are three nontarget values on the unchanged side and two rays differing from both targets on the changed side. If both bits differ, two points use the two respective target pairs and four points avoid both targets on both sides. The intersection of any three supports has four points, exactly the pairs of rays in $\{1,i\}^2$, which also form the fourfold intersection. Indeed if three blocks are selected, one of their left bits occurs twice while the two relevant right bits differ. A ray in the repeated left target would then require two different right targets. A ray in the other left target would require a right target in its own block but avoid both right targets in the other two. Both are impossible. A neutral left ray forces the right ray to be neutral too.

For this prescribed measurement, every compatible hypothesis has the same likelihood $10^{-m}$, so the Bayes-optimal rule selects any compatible block. Its success probability follows by inclusion-exclusion on the four product supports $A_{st}^m$:

$$
S_m=1-\frac32\left(\frac35\right)^m+\frac34\left(\frac25\right)^m.
$$

Uniform tie breaking gives the same success probability in every block by target relabeling symmetry, so it also attains the worst-block optimum for these prescribed observations. This is a lower bound for arbitrary $2m$-call strategies and tends to one. For example four calls give success $29/50$. The fixed two-payload construction with the other factor marking stay or change similarly gives a chosen-bit experiment. Under the two bit values the two ten-point supports have intersection six points, because the unchanged branch resolves the bit exactly while each changed-branch nonidentity marker allows two neutral left rays shared by both bits. Its optimal success after $m$ pairs is $1-\tfrac12(3/5)^m$. Both paired strategies have error of order $(3/5)^m$.

## Error exponents for arbitrarily many native calls {#ou-native-all-call-error-exponent}

`MODEL / ARGUED` Let $n\ge1$, $N=n-1$, and use the same uniform hidden parity pair and independent native reset between consecutive ordinary calls. Prepare one maximally entangled ququart and reference in each slot, keep all $n$ outputs, and optimize the joint final measurement. Write $E_n^{\rm Choi}$ for the minimum equal-prior error in this experiment. Then

$$
\frac{(7/10)^N}{4}\le E_n^{\rm Choi}\le
\frac{2(7/10)^N+(5/8)^N}{1+2(7/10)^N+(5/8)^N},
\qquad
\lim_{n\to\infty}-\frac{\log E_n^{\rm Choi}}n=\log\frac{10}{7}.
$$

The exponent exceeds the disjoint-pair exponent $\frac12\log(5/3)$ per call. The following proof establishes exact pairwise state overlaps and bounds the optimal joint measurement using those overlaps. Logarithms in this section are natural.

### Exact overlaps and the joint error exponent

Identify each side's four labels with $V=\mathbb F_2^2$. The two orthonormal parity bases on either side have cross Gram matrix $F_{xy}=(-1)^{x\cdot y}/2$ after sign changes and label permutations, which preserve all gate projectors and equality indicators. Let $F_n=F^{\otimes n}$. Each pair of initial labels is uniform on $V^2$, and each of the $N$ subsequent independent increments is uniform on the ten-point set $\{(0,0)\}\cup\{(a,b):a\ne0,\ b\ne0\}$. In the two-sided Choi coordinates used above, let $Q_{00}$ be the coordinate projector on the set of paths $(x,y)\in V^n\times V^n$ such that

$$
x_i=x_{i+1}\quad\Longleftrightarrow\quad y_i=y_{i+1}\qquad(1\le i<n).
$$

For $s,t\in\{0,1\}$ put $Q_{st}=(F_n^s\otimes F_n^t)Q_{00}(F_n^s\otimes F_n^t)$. All four conditional output states are $\rho_{st}=Q_{st}/r$ with $r=16\cdot10^N$. For distinct hypotheses $h,k$, the overlaps are

$$
\frac{\operatorname{tr}(Q_hQ_k)}r=
\begin{cases}
(7/10)^N,&\text{one bit differs},\\
(5/8)^N,&\text{both bits differ}.
\end{cases}
$$

For a one-bit change fix the unchanged-side path. If it has $j$ nonzero increments, there are $4\cdot3^j$ compatible paths on the other side. All squared entries of $F_n$ equal $4^{-n}$. There are $\binom Nj4\cdot3^j$ such unchanged-side paths, giving the trace overlap $64\cdot28^N/4^n=16\cdot7^N$. For a two-bit change every squared entry of $F_n\otimes F_n$ equals $16^{-n}$, giving the trace overlap $r^2/16^n$. Dividing by $r$ gives the displayed formulas. Since the states are normalized projections, these are also their exact Chernoff traces $\operatorname{tr}(\rho_h^u\rho_k^{1-u})$ for every $0<u<1$.

For equal-rank projectors $P,Q$ of rank $r$, let $\lambda_j$ be the eigenvalues of $PQP$ on $\operatorname{ran}P$. The principal-angle decomposition into two-dimensional planes, common directions and orthogonal directions gives $\|P-Q\|_1=2\sum_j\sqrt{1-\lambda_j}$. Thus their normalized equal-prior binary error is

$$
\frac1{2r}\sum_j(1-\sqrt{1-\lambda_j})\ge\frac{\operatorname{tr}(PQ)}{4r}.
$$

Here $1-\sqrt{1-z}\ge z/2$ for $0\le z\le1$. Revealing the right bit and then asking for the left bit can only decrease the minimum original joint error. In each revealed case the remaining pair differs in one bit, giving $E_n^{\rm Choi}\ge(7/10)^N/4$.

For achievability put $T=\sum_hQ_h$ and use the square-root effects $T^{-1/2}Q_hT^{-1/2}$, extending by arbitrary positive effects that sum to the kernel projector. On the positive spectrum of $T$ the inverse square root is the usual one. The success conditional on $h$ satisfies

$$
\begin{aligned}
S_h&=\frac1r\operatorname{tr}[(Q_hT^{-1/2}Q_h)^2]\\
&\ge\left(\frac{\operatorname{tr}(Q_hT^{-1/2})}r\right)^2
\ge\frac{r}{\operatorname{tr}(Q_hT)}
=\frac1{1+2(7/10)^N+(5/8)^N}.
\end{aligned}
$$

The first inequality is Cauchy–Schwarz on the rank-$r$ compression. The next is scalar Jensen for the convex function $x^{-1/2}$ with spectral weights $\operatorname{tr}(Q_hF_\lambda)/r$, where $F_\lambda$ are the spectral projections of $T$. The weight at zero is zero because $\ker T$ is orthogonal to every $\operatorname{ran}Q_h$. The upper bound for error follows. Both bounds include $n=1$, when all four states are identical. For $n\to\infty$, the error is bounded above and below by fixed positive multiples of $(7/10)^N$, giving the exponent. The fixed-probe binary decision has exponent $\log(10/7)$ for a one-bit difference and $\log(8/5)$ for a two-bit difference, by the same principal-angle formula and the upper scalar bound $1-\sqrt{1-z}\le z$.

### A common quantum process for arbitrary causal testers

Let $E_n=1-J_n$ be the unrestricted minimum error with arbitrary causal controls and finite quantum memory. Set $p_N=(9/10)^N$, and define

$$
\lambda_n=1+\frac{b_n}{2^n},\quad b_n=\begin{cases}8,&4\mid n,\\4,&4\nmid n,\end{cases}\qquad
c_n=\frac{3}{3^N\lambda_n}.
$$

A normalized common quantum process gives the converse

$$
E_n\ge p_N(c_n-c_n^2/4)
=\frac{3}{\lambda_n}(3/10)^N-\frac{9}{4\lambda_n^2}(1/10)^N>0.
$$

For one side, write $\Pi_s$ for the support projector of all paths in parity basis $s$ having every increment nonzero. Conditional on the event that every reset changes both labels, which has probability $p_N$, the two sides have independent path laws. In the unnormalized one-sided process Choi convention put $A_s=2^n\Pi_s/(4\cdot3^N)$. The true joint process is $W_{st}=4^nQ_{st}/r$ and satisfies $W_{st}\succeq p_N A_s\otimes A_t$.

There are three pair partitions of the label set, $(0,1;2,3),(0,2;1,3),(0,3;1,2)$, with labels identified with the elements of $V$. For each partition $(a,b;c,d)$ form the four real orthonormal vectors $(e_a+e_b),(e_a-e_b),(e_c+e_d),(e_c-e_d)$ divided by $\sqrt2$, numbered $0,1,2,3$. Write $v_{\ell,r}$ for these vectors, where $\ell$ indexes the three partitions, and $\pi$ for the permutation exchanging $0,3$ and $1,2$. The supports of $v_{\ell,r}$ and $v_{\ell,\pi(r)}$ in the coordinate basis are disjoint. They are disjoint in the Fourier basis as well, because $a+b=c+d$ in $V$ and the two relative signs are opposite. Every vector is a real unit quaternion and hence specifies an ordinary unitary gate factor. The normalized Choi vectors of the twelve alternating histories

$$
w_{\ell,r}=v_{\ell,r}\otimes v_{\ell,\pi(r)}\otimes v_{\ell,r}\otimes\cdots
$$

lie in both $\operatorname{ran}\Pi_0$ and $\operatorname{ran}\Pi_1$. Set $S_n=\sum_{\ell,r}|w_{\ell,r}\rangle\langle w_{\ell,r}|$ and $C_n=2^n S_n/12$. The latter is a normalized causal process realized by choosing one of these twelve deterministic unitary sequences uniformly. Its tensor product with any of the normalized one-sided processes is a valid joint process, even when measured by a tester entangling the two sides and using feedback.

We compute the frame norm $\|S_n\|=\lambda_n$ from the Gram matrix of these twelve words. The diagonal $4\times4$ blocks are identities. Every cross-frame one-slot inner product equals $\pm1/2$, so the Gram matrix is $I+2^{-n}B_{n\bmod4}$ with zero diagonal blocks in $B$. For residue zero all off-diagonal blocks are all-ones matrices, giving largest eigenvalue $8$. For residue one, if $V_0$ is the $4\times12$ matrix of the three initial frames, $B_1=2(V_0^\top V_0-I)$ and $V_0V_0^\top=3I_4$, giving largest eigenvalue $4$. Residue three applies $\pi$ simultaneously to the rows and columns of $B_1$. For residue two, set $u=(1,-1,-1,1)^\top$ and $v=(1,1,1,1)^\top$. The upper off-diagonal blocks in the displayed partition order are $uu^\top,-vu^\top,vv^\top$, obtained by multiplying the signs of the initial and alternating overlaps. Since $u^\top v=0$ and both squared norms are $4$, these act on three orthogonal pairs of directions with eigenvalues $\pm4$ and leave six zero directions. This gives the formula in every residue class.

Since $S_n\preceq\lambda_n\Pi_s$ for both parities, $A_s\succeq c_nC_n$. In particular $0<c_n\le1$, using the fact that both process operators have the same trace. Write $R_s=A_s-c_nC_n\succeq0$. For any deterministic tester normalization the products $C_n\otimes R_t$ and $R_s\otimes C_n$ have total probability $1-c_n$ by linearity, and $C_n\otimes C_n$ has probability one. Expand the positive all-change branch as

$$
A_s\otimes A_t=c_n C_n\otimes R_t+c_n R_s\otimes C_n+c_n^2 C_n\otimes C_n+R_s\otimes R_t.
$$

In the first term the process depends only on the right bit, and the left bit is uniform, so the joint success is at most half the term's mass. The second term has the same property for the right bit, and the third has neither bit, so its joint success is exactly one quarter of its mass. The remaining positive terms contribute nonnegative error. Thus $E_n\ge p_N[c_n(1-c_n)+3c_n^2/4]$, as stated. At $n=1$ this gives $3/4$, the exact single-call error. It excludes perfect discrimination at every finite deterministic call budget, including strategies with a bounded stopping time that can be padded with ignored calls.

Since the maximally entangled probe gives an admissible parallel strategy, $E_n\le E_n^{\rm Choi}$. With $\lambda_n\to1$, the two bounds imply

$$
\log(10/7)\le\liminf_{n\to\infty}-\frac{\log E_n}{n}\le
\limsup_{n\to\infty}-\frac{\log E_n}{n}\le\log(10/3).
$$

The same bounds hold for the fully optimized parallel experiment by inclusion of the three strategy classes. The optimal causal and parallel error exponents within these intervals remain to be determined.

### The same achievable exponent with classical feedback

This exponent is attainable even when the apparatus measures each fresh Choi output immediately. In the native-basis equality table above, accept a candidate parity pair for the current gap exactly when the two equality indicators coincide. A correct candidate is always accepted, a candidate with one wrong bit is accepted with probability $a=7/10$, and a candidate with both wrong bits with probability $b=5/8$. The next equality category has its tabulated distribution conditional on the past and any initial actual label, which follows from the independent reset flag and the uniform new reports on each mismatched side.

Choose a private uniform $R\in\mathbb F_2^2$ and visit the candidates in order $R,R+01,R+10,R+11$. The first call at a new candidate supplies the starting report. Each later call tests the candidate using the previous and current reports. Upon rejection, advance immediately and clear the report. The next call is another setup call. After exactly $n$ calls, output the current candidate, even if it was reached just after the final rejection. The actual candidate cannot be rejected. All calls use fresh maximally entangled ququart probes with local measurements in the chosen native parity bases. Classical memory consists of the translation, candidate cursor and most recent pair of labels or an empty marker.

For $q\in\{a,b\}$ let $C_q=1+G_q$, with $\Pr(G_q=k)=(1-q)q^{k-1}$ for $k\ge1$. This is the number of calls consumed by a wrong candidate, including setup. The conditional distribution of each new test is independent of the preceding reports, including at a random new-candidate start, so successive wrong-candidate lifetimes are independent given the true and initial reference bits. The private translation makes the true candidate's position uniform on four positions. Its predecessor lifetime sums have laws $0,C_a,C_a+C_b,C_b+C_a+C_a$, with independent copies in the sums. The resulting fixed-budget error $e_n^{\rm seq}$ is

$$
e_n^{\rm seq}=\frac{\Pr(C_a>n)+\Pr(C_a+C_b>n)+\Pr(C_b+C_a+C_a>n)}4.
$$

If $F_q(z)=(1-q)z^2/(1-qz)$, the probability generating function of $C_q$, summing the tails yields

$$
\sum_{n\ge0}e_n^{\rm seq}z^n=\frac{3-F_a(z)-F_a(z)F_b(z)-F_a(z)^2F_b(z)}{4(1-z)}.
$$

The generating function has a double pole at $1/a$ and a simple pole at $1/b$, with pole part $-342675/[24010(1-az)]+3750/[2401(1-az)^2]+1728/[125(1-bz)]$. The remaining polynomial has degree at most two. Extracting coefficients gives $e_0^{\rm seq}=e_1^{\rm seq}=3/4$, $e_2^{\rm seq}=27/40$, and for $n\ge3$,

$$
e_n^{\rm seq}=\frac{7500n-61035}{4802}(7/10)^n+\frac{1728}{125}(5/8)^n
\sim\frac{3750}{2401}n(7/10)^n.
$$

The leading term proves the exponent $\log(10/7)$ per call with a fixed amount of classical memory and no coherent memory between calls. The finite-budget error is the same for each true block and each initial gate label.

### Exact recovery with an unbounded stopping time

The finite-budget converse is compatible with zero error at a finite expected cost. Repeat the disjoint-pair experiment above, keeping the set of hidden blocks compatible with every observation. Stop at the first singleton and report it. Let $\tau$ count pairs until that event. For each true block and integer $m\ge0$,

$$
\Pr(\tau>m)=3(3/5)^m-2(2/5)^m,
\qquad \mathbb E[\tau]=\frac{25}{6}.
$$

Indeed each false block survives $m$ observations with probability $(6/10)^m$, by the twofold support intersection. Any two or all three false blocks survive simultaneously with probability $(4/10)^m$. Inclusion-exclusion gives the tail formula. The tail tends to zero and summing it for $m\ge0$ gives $3/(1-3/5)-2/(1-2/5)=25/6$. The true block always survives, so the terminating decision has zero error with probability one. This strategy uses exactly $25/3$ ordinary calls in expectation. Its memory can be bounded independently of $\tau$ by preparing and measuring one pair at a time and retaining a four-bit mask of compatible blocks. For any deterministic finite cap, the probability of reaching the cap before resolution remains positive.

## Physical Clifford reduction of the native tester cones {#ou-native-clifford-tester-reduction}

`MODEL / ARGUED` Retain the $n$-call native model above. The bilateral gate is unitarily equivalent to two spin gates with quaternion coordinates $q_0 I-i(q_1X+q_2Y+q_3Z)$. On each side the two parity bases are the projective Pauli cosets of $C=(I-i(X+Y+Z))/2$ and $C^\dagger$. In the physical Choi space, collective input and output Pauli actions on each side and common Clifford conjugations give an exact symmetry reduction of the causal and parallel tester optimization. The reduced affine tester constraints are the transforms of their physical constraints.

Multiplying every gate in a one-sided history by a fixed Pauli on the left or right permutes its labels within a parity basis and preserves all reset equalities. Conjugating every gate by a fixed Clifford permutes the three unsigned coordinate axes. The parity of this permutation determines whether the native sign product is preserved or reversed, because the signed axis permutation is orientation preserving. Each such action on the Choi operator arises from known one-wire input and output unitaries in every slot, so it preserves positivity, all recursive partial-trace equations of ordinary causal testers, and parallel input-state normalization. Averaging a tester over these actions, with the report labels permuted along with the hidden bits, preserves its score. An individual effect with report $00$ needs only be invariant under the subgroup fixing $00$. The other effects are obtained by conjugations flipping the respective bits. An upper dual operator can be averaged over the full group when the objective and all four domination constraints are invariant.

### Odd call count

For odd $n$, put $D=2^{n-1}$ and $d=D^2$. On the physical spin space of one wire history the collective $X^{\otimes n}$ and $Z^{\otimes n}$ anticommute. Pair eigenvectors of the latter by the former to obtain a unitary identification with $\mathbb C^2\otimes\mathbb C^D$, under which the collective matrices become $X\otimes I_D$ and $Z\otimes I_D$. Also $Y^{\otimes n}$ becomes $(-1)^{(n-1)/2}Y\otimes I_D$. Averaging over collective Paulis separately on input and output retains only the identity on the two-dimensional factors, leaving one side's Choi multiplicity space of dimension $d$.

For a one-qubit Clifford $g$, write $g_\epsilon=g$ if $n\equiv1\pmod4$ and $g_\epsilon=\bar g$ if $n\equiv3\pmod4$. Its tensor power in the chosen coordinates equals $g_\epsilon\otimes R(g)$, because their conjugation actions on $X\otimes I_D$, $Z\otimes I_D$ agree. The residual factor $R(g)$ is unitary and obeys the representation product law. The collective Paulis have scalar residual factors, and scalar phases cancel on $R(g)\otimes\overline{R(g)}$. Consequently this Choi multiplicity representation descends to the six unsigned-axis permutations, $S_3$.

Use the identity, $C$, and $S=\operatorname{diag}(1,i)$ as representatives of the identity, three-cycle and transposition conjugacy classes. Their trace magnitudes are $2,1,\sqrt2$. Taking traces of the tensor factorization gives the character $(d,1,D)$ on these three classes. The trivial, sign and standard characters on them are $(1,1,1)$, $(1,1,-1)$ and $(2,-1,0)$. Their multiplicities are therefore

$$
m=\left(\frac{d+2+3D}{6},\frac{d+2-3D}{6},\frac{d-1}{3}\right).
$$

A fully invariant two-sided operator is described by nine Hermitian multiplicity matrices of orders $m_i m_j$, each tensored with identity on the corresponding product of irreducible representation spaces. A seed effect or a seed dominance residual commutes with the two independent cyclic subgroups of order three. The one-sided charge multiplicities are

$$
a=\left(\frac{d+2}{3},\frac{d-1}{3},\frac{d-1}{3}\right),
$$

by the restricted character $(d,1,1)$. Thus there are nine possible seed positivity blocks of orders $a_i a_j$. Zero-size blocks are omitted. At $n=1$ only the scalar remains. At $n=3$ these vectors are $(5,1,5)$ and $(6,5,5)$, giving largest blocks of orders $25$ and $36$ respectively.

The gauge identification can be chosen as the real permutation of computational basis vectors

$$
|g,z_1,\ldots,z_{n-1}\rangle\longmapsto |g+z_1,\ldots,g+z_{n-1},g+\sum_i z_i\rangle,
$$

with binary additions. Its inverse uses $g$ equal to the sum of all physical bits. A reduced Pauli with binary $X,Z$ exponents $u,v\in\mathbb F_2^{n-1}$ and identity on the gauge decodes to physical exponents $(u,\sum_i u_i)$ and $(v+(\sum_i v_i)\mathbf1,\sum_i v_i)$, respectively. This follows by applying the coordinate map to bit translations and pulling characters back by its inverse. Decode each of the four physical spin rails this way. For a causal tester with effects $T_{st}=(I_{16}/4)\otimes M_{st}$ in these coordinates, the reduced sum $M_*=\sum_{st} M_{st}$ has trace $d$. Its Pauli coefficients vanish precisely at the decoded strings forbidden by the recursive normalization, namely those whose last nonidentity output factor $B_j$ has all later input and output factors equal to identity. All strings with identity on the gauge exhaust the remaining coefficients, and the gauge-dependent coefficients already vanish. Thus these conditions are equivalent to the recursive affine constraints by the same partial-trace argument used for three calls. Positivity of the effects makes their sum and the recursive marginals positive, so the ordinary tester realization applies. For the parallel tester the reduced condition instead has the exact form $M_*=I_{\text{retained output}}\otimes\sigma$ with $\sigma\succeq0$ and $\operatorname{tr}\sigma=1$. The physical input density is $(I_4/4)\otimes\sigma$.

For a parallel input density the residual one-wire representation may be computed with the same representatives. The matrices $R(C)$ and $R(S)$ obey $R(C)^3=I$ and $R(S)^2=I$ because $C^3=-I$ and $S^2=Z$. Their conjugacy relation holds up to a scalar since the projective Pauli quotient is $S_3$, and $\operatorname{tr}R(C)=1$ forces that scalar to be one. The character is $(D,1,\eta\sqrt D)$ where $\eta=(-1)^{\lfloor(n+1)/4\rfloor}$, obtained from $\operatorname{tr}R(S)=(1+i)^n/\operatorname{tr}S_\epsilon$. The corresponding input multiplicities are $(D+2+3\eta\sqrt D)/6$, $(D+2-3\eta\sqrt D)/6$ and $(D-1)/3$. Their two-sided products give the density blocks.

### Even call count

For even $n\ge2$, put $D=2^{n-2}$, $d=D^2$, and $\varepsilon=(-1)^{n/2}$. The collective $X,Z$ commute. Their simultaneous eigenspaces each have dimension $D$, by the rank formula for $(I+xX^{\otimes n})(I+zZ^{\otimes n})/4$ and the zero traces of the nonidentity product Paulis. The three axis eigenvalues $(x,y,z)$ are signs of product $\varepsilon$, since $(XZ)^{\otimes n}=\varepsilon Y^{\otimes n}$. Conjugation by a Clifford permutes the triple without signs, since $n$ is even. There is one fixed triple $f=(\varepsilon,\varepsilon,\varepsilon)$ and an orbit of three other triples, each distinguished by the one axis whose eigenvalue is $\varepsilon$.

The independent physical Pauli averages on input and output decompose a one-sided Choi operator into blocks indexed by ordered pairs of these sectors, each of dimension $d$. The simultaneous Clifford permutation action on ordered pairs has five orbits. The orbit representatives are $(f,f),(f,b),(b,f),(b,b),(b,c)$ with $b,c$ distinct nonfixed sectors. Their sizes are $1,3,3,3,6$ and their stabilizers are $S_3,C_2,C_2,C_2,\{1\}$. Within each orbit the operator is determined by its representative, which must commute with the representative's stabilizer.

The restricted trace on a sector with signs $(x,y,z)$ is

$$
\operatorname{tr}(P_{xyz}g^{\otimes n})=\tfrac14\big[(\operatorname{tr}g)^n+x(\operatorname{tr}Xg)^n+y(\operatorname{tr}Yg)^n+z(\operatorname{tr}Zg)^n\big].
$$

This follows by expanding the sector projector. For $C$ the scalar trace is $1$ and the three other traces are $-i$, so the trace on $f$ is $1$. For the transposition $S$ the scalar and $Z$ traces are $1+i,1-i$, while the other two vanish. At $f$ and the nonfixed sector distinguished by $Z$ the trace is $(1+i)^n/2$, of modulus $\sqrt D$. These two sectors are fixed by $S$. On the corresponding Choi ordered pairs the representation traces multiply with complex conjugation on the input factor. On $(f,f)$ the resulting $S_3$ character is $(d,1,D)$ as above. On each of the three $C_2$ orbit representatives the two traces are $(d,D)$ using the same choice of $S$. The square of this action is the identity on the pair block because both $Z$ eigenvalues equal $\varepsilon$. At $(f,f)$ every collective Pauli scalar cancels between input and output, giving the actual quotient representation.

The one-sided full invariant algebra thus has the following multiplicity block orders.

| Orbit | Multiplicity orders |
|---|---|
| $(f,f)$ | $(d+2+3D)/6$, $(d+2-3D)/6$, $(d-1)/3$ |
| $(f,b),(b,f),(b,b)$ | $(d+D)/2$, $(d-D)/2$ for each |
| $(b,c)$, $b\ne c$ | $d$ |

For a seed operator invariant under the three-cycles, the fixed pair $(f,f)$ has charge orders $(d+2)/3,(d-1)/3,(d-1)/3$. The remaining pairs form five orbits of size three with trivial stabilizers and each contributes one block of order $d$. The two-sided block orders are the pairwise products of these one-sided lists. In both the full and seed reductions the greatest possible order is $d^2=16^{n-2}$. The physical causal equations continue to constrain the collection of these blocks together.

The parallel input density can also be reduced using the four wire sectors. The fixed-sector three-cycle matrix $C_f$ satisfies $C_f^3=I$ and has trace one. Rescaling the transposition generator by $i^{-n/2}$ gives an involution of trace $\sqrt D$. The conjugacy relation follows from the trace-one three-cycle as in the odd case. Hence the fixed-sector multiplicities are $(D+2+3\sqrt D)/6$, $(D+2-3\sqrt D)/6$ and $(D-1)/3$. The nonfixed orbit has an involution with multiplicities $(D+\sqrt D)/2,(D-\sqrt D)/2$. All orbit blocks are related by the physical Clifford action. At $n=2$ the four wire sectors are one-dimensional, in contrast with the odd-call tensor-factor decomposition.

### Temporal Fourier form and exact sector ranks

Let $V=\mathbb F_2^2$ label the gate bases as above, and use all temporal matrix operations in $\mathbb F_2$. For $m\ge0$ let $D_m$ be the $m\times(m+1)$ incidence matrix $(D_m x)_j=x_j+x_{j+1}$, and $A_m=D_mD_m^\top$, the adjacency matrix of a path. The equations $A_m v=0$ force the even coordinates to vanish and all odd coordinates to agree, with the last equation forcing the odd coordinates to vanish exactly when $m$ is even. For even $m$ the inverse $B_m=A_m^{-1}$ satisfies

$$
(B_m)_{ij}=\begin{cases}1,&i\text{ odd},\ j\text{ even},\ i<j,\text{ or the transposed case},\\0,&\text{otherwise}.\end{cases}
$$

Direct multiplication gives $A_mB_m=I$. Define $U_m[d,e]=2^{-m}(-1)^{\sum_{ij}(B_m)_{ij}d_i\cdot e_j}$ on $V^m$ for even $m$, including the scalar $U_0=1$. Thus $U_m$ is a Fourier involution for a nondegenerate alternating temporal form.

For odd $n$, take $m=n-1$ and coordinates $g=\sum_i x_i$, $d=D_m x$. Their inverse is $x_i=g+\sum_{j\text{ even}}d_j+\sum_{j<i}d_j$ on each side. The row Gram matrix of the coordinate transformation equals $\operatorname{diag}(1,A_m)$, so the Fourier kernel in these coordinates factors exactly as $F\otimes U_m$. The support $Q_{00}$ depends only on the increments, and its reduced projector $\Pi$ has rank $10^m$. Let $\Pi_{st}=(U_m^s\otimes U_m^t)\Pi(U_m^s\otimes U_m^t)$. After grouping the two $g$ registers, $Q_{st}=I_{16}\otimes\Pi_{st}$ and $W_{st}=4^nQ_{st}/(16\cdot10^m)$. For $n=3$ this is precisely the two-increment Fourier swap.

For even $n$, take $m=n-2$ and retain the two charge coordinates $g=\sum_{i<n}x_i$, $c=\sum_i x_i$ with the first $m$ increments $d$. Write $\eta(d)=\sum_{j\text{ odd}}d_j$. The inverse on $i<n$ is the same as the odd formula, while $x_n=c+g$. In particular the last increment is $c+\eta(d)$. The row Gram matrix on $(g,c)$ is $\begin{pmatrix}1&1\\1&0\end{pmatrix}$ and is orthogonal to the increment rows, whose Gram matrix is $A_m$. Its inverse on $(g,c)$ is $\begin{pmatrix}0&1\\1&1\end{pmatrix}$. Thus after Fourier transforming the $g$ register and denoting its coordinate by $p$, a parity change sends

$$
|p,c\rangle\otimes |v\rangle\longmapsto(-1)^{p\cdot c}|c,p\rangle\otimes U_m|v\rangle.
$$

This identity follows by summing the two $g$ Fourier characters in the kernel. All four projectors share the 256 sectors $(p_L,c_L,p_R,c_R)\in V^4$, each of dimension $16^m$. In such a sector define $a_0=c_L,a_1=p_L,b_0=c_R,b_1=p_R$. The block of $Q_{st}$ is the conjugate by $U_m^s\otimes U_m^t$ of the coordinate projector on increments $(d,e)$ satisfying $(d_j,e_j)\in\mathcal A$ for $1\le j\le m$ and $(a_s+\eta(d),b_t+\eta(e))\in\mathcal A$, where $\mathcal A=\{(0,0)\}\cup\{(u,v):u,v\ne0\}$. The phases on the charge coordinates cancel in conjugation.

Write $k=n/2$, $q=5^{-k}$, and $\alpha(a)=3$ at $a=0$ and $-1$ otherwise. The exact rank of this block is

$$
R(a_s,b_t)=\frac{10^{n-1}}{16}\left[1+(-1)^k q(\alpha(a_s)+\alpha(b_t))+q\alpha(a_s)\alpha(b_t)\right].
$$

Indeed the $k-1$ even-numbered gaps can be chosen in $10^{k-1}$ ways. The remaining $k$ odd-numbered gap increments, including the last one, must sum to $(a_s,b_t)$. Uniform increments on $\mathcal A$ have Fourier eigenvalues $1,-1/5,1/5$ for a character trivial on both, nontrivial on just one, or nontrivial on both factors. Fourier inversion on $V^2$ gives the displayed $k$-fold convolution count. If $k$ is even, the rank at $(0,0)$ is $10^{n-1}(1+15q)/16$, with all other ranks $10^{n-1}(1-q)/16$. If $k$ is odd, the ten pairs in $\mathcal A$ have rank $10^{n-1}(1+3q)/16$, and the other six have rank $10^{n-1}(1-5q)/16$. The latter vanish only at $n=2$. Summing over the sectors gives $16\cdot10^{n-1}$. These are the exact support ranks of the Choi projectors, with the process eigenvalues obtained by the factor $4^n/(16\cdot10^{n-1})$.

The temporal Fourier changes above transform process operators across all time slots. The physical symmetry reduction separately ensures that the original tester normalization is preserved. In particular, arbitrary independent permutations of the nonzero increment labels cannot be substituted for the allowed physical wire symmetries.

### Fixed-degree trace moments by a finite transfer matrix

For any fixed length $\ell\ge1$ and cyclic word of hypotheses $h_1,\ldots,h_\ell$, put $h_{\ell+1}=h_1$, $\delta_j=h_j+h_{j+1}$ and $f_{st}=F^s\otimes F^t$. For $z=(z^1,\ldots,z^\ell)\in(V^2)^\ell$ with $z^{\ell+1}=z^1$ define

$$
L=2^{\sum_j|\delta_j|},\qquad \nu(z)=L\prod_{j=1}^\ell f_{\delta_j}[z^j,z^{j+1}],\qquad
E[z,w]=\prod_{j=1}^\ell\mathbf1_{\mathcal A}(w^j+z^j).
$$

Here $|\delta_j|$ is the number of its nonzero bits. The integer $\nu(z)$ belongs to $\{0,1,-1\}$. Put $T=E\operatorname{diag}(\nu)$ and let $\mathbf1$ be the all-ones column. Then for every $n\ge1$,

$$
\operatorname{tr}(Q_{h_1}\cdots Q_{h_\ell})=L^{-n}\nu^\top T^{n-1}\mathbf1.
$$

To prove this identity, write each $Q_h=F_h^{\otimes n}Q_{00}F_h^{\otimes n}$ with $F_h=f_h$. Inside the cyclic trace, adjacent Fourier factors combine into $f_{h_j+h_{j+1}}^{\otimes n}$. Expand in the coordinate basis of the $\ell$ copies of the retained path set. At each time slot the product of the $\ell$ cyclic Fourier entries is $\nu(z)/L$. From one slot to the next all $\ell$ increments must belong to $\mathcal A$, giving $E[z,w]$. The initial site weight and the successive transition-site weights sum to the displayed matrix product. The matrix order $16^\ell$ is fixed independently of $n$, with at most $10^\ell$ nonzero entries in each row. For fixed $\ell$ the numerator is therefore computable using $O(n160^\ell)$ signed integer additions on integers of $O(\ell n)$ bits. By the characteristic polynomial of $T$, the sequence also satisfies a constant-order linear recurrence. Every fixed-degree polynomial trace in the four noncommuting projectors has this property, while the full tester constraints retain their dependence on the number of slots.

## Physical recovery of a Hopf base point {#ou-hopf-physical-recovery}

`MODEL / ARGUED` Fix a complex dimension $d\ge2$. A normalized real vector $q=(a,b)\in\mathbb R^{2d}$ encodes the pure complex state $\psi=a+ib\in\mathbb C^d$ and its Hopf base point $\tau_q=|\psi\rangle\langle\psi|$. Regard $q$ itself as a ket of a $2d$-dimensional complex quantum system. From $k\ge1$ identical copies of this input, allow any completely positive trace-preserving channel $\mathcal E$ to a $d$-dimensional system. With $D(\rho,\sigma)=\tfrac12\|\rho-\sigma\|_1$, the exact uniform approximation error is

$$
\inf_{\mathcal E}\sup_{q\in S^{2d-1}}D\bigl(\mathcal E((|q\rangle\langle q|)^{\otimes k}),\tau_q\bigr)
=\frac{d-1}{2^k(k+d)}.
$$

The maximum uniform pure-target fidelity $\inf_q\operatorname{tr}(\mathcal E((|q\rangle\langle q|)^{\otimes k})\tau_q)$ is one minus this number. In addition, among instruments that report either the exact target on success or a heralded failure, the largest guaranteed success probability is $1-2^{-k}$. For the quaternion Hopf map to a pure qubit these formulas give $1/[2^k(k+2)]$ and $1-2^{-k}$, respectively.

### Fiber averaging and the conjugate component

The unitary on $\mathbb C^{2d}$ given by $(a,b)\mapsto(a+ib,a-ib)/\sqrt2$ sends the real input to $2^{-1/2}(\psi\oplus\bar\psi)$. The two summands lie in orthogonal $d$-dimensional subspaces. Multiplying $\psi$ by a phase $e^{i\theta}$ preserves $\tau_q$ and multiplies the two components by opposite phases. For $k$ copies the uniform average over this fiber phase cancels all cross terms between components with different numbers of ordinary (first-summand) factors. In particular the all-conjugate block has weight $2^{-k}$ and normalized state $(\tau_q^\top)^{\otimes k}$. The other positive blocks have total weight $1-2^{-k}$. The supremum error of any channel is at least its error averaged over the fibers and the uniformly distributed pure base points. Equivalently, a uniform fidelity guarantee is bounded by that average fidelity.

Denote $M_k=\binom{k+d-1}{d-1}$ and the symmetric projection on $k$ copies by $P_k$. For the all-conjugate block the input belongs to the $M_k$-dimensional symmetric subspace. If $J$ is the unnormalized Choi matrix of a channel from this subspace to $\mathbb C^d$, its average target fidelity equals

$$
\int \operatorname{tr}\big[J(|\psi\rangle\langle\psi|^{\otimes k}\otimes |\psi\rangle\langle\psi|)\big]\,d\psi
=\frac{\operatorname{tr}(J P_{k+1})}{M_{k+1}}
\le\frac{M_k}{M_{k+1}}=\frac{k+1}{k+d}.
$$

The transpose on the Choi input turns the conjugate copies into the ordinary copies in this expression. Here the Haar integral of a tensor power of a pure-state projector equals $P_j/M_j$ by unitary invariance and irreducibility of the symmetric power, or by integrating monomials in the occupation-number basis. The bound uses $J\succeq0$ and $\operatorname{tr}J=M_k$. On all other blocks the fidelity is at most their total trace. Consequently the average fidelity is at most $1-2^{-k}(d-1)/(k+d)$. Since a pure target satisfies $D(\rho,\tau)\ge1-\operatorname{tr}(\rho\tau)$, some input incurs at least the stated error.

### Attainment and exact heralded success

Measure the two summands on each copy. If any ordinary component is obtained, return it as the target state. Otherwise the $k$ conjugate copies are in the symmetric subspace. On that subspace use the measurement-and-preparation channel

$$
\mathcal T_k(\rho)=M_k\int\langle\bar\phi^{\otimes k},\rho\bar\phi^{\otimes k}\rangle\,|\phi\rangle\langle\phi|\,d\phi.
$$

The Haar projector identity makes it trace preserving there, and it extends to the orthogonal input complement by a fixed preparation. For conjugate input $\bar\psi^{\otimes k}$ its target fidelity is $M_k/M_{k+1}$. Covariance under the stabilizer of $\psi$ makes its output $(k\tau_q+I_d)/(k+d)$. Thus the overall output is

$$
\left(1-\frac{d}{2^k(k+d)}\right)\tau_q+\frac{I_d}{2^k(k+d)}.
$$

Its trace distance and fidelity attain both uniform bounds. This channel works for every real unit input.

For heralded exact recovery, the same summand measurement already succeeds whenever at least one ordinary component is present. For the converse, suppose the success branch of an arbitrary instrument has output $p(q)\tau_q$ on every input. After fiber averaging, every positive contribution must still be supported on the one-dimensional target ray because their sum is. In particular the all-conjugate branch is exact. Restrict its trace-nonincreasing map to the symmetric input subspace with positive Choi matrix $J_s$. Its mean success probability is $\operatorname{tr}J_s/M_k$, whereas its mean target fidelity is at most $\operatorname{tr}J_s/M_{k+1}$ by the preceding argument. Exactness equates these two quantities, and $M_{k+1}>M_k$ forces $J_s=0$. Therefore the mean success probability over the real inputs is at most $1-2^{-k}$, bounding the worst-input guarantee. The constructive instrument attains this probability for each input. In fact the upper bound holds pointwise for every exact instrument. For each success Kraus operator in the direct-sum coordinates write its components on $(z\oplus w)^{\otimes k}$ as homogeneous complex polynomials $P_j(z,w)$ of degree $k$. Exactness implies $z_iP_j-z_jP_i=0$ when $w=\bar z$ on the unit sphere, and hence for all realified inputs by homogeneity. Since $(z,w)=(a+ib,a-ib)$ is an invertible complex-linear change of variables, this is a polynomial identity in the independent complex variables $z,w$. For $d\ge2$, divisibility by the distinct coordinate variables gives $P_j=z_j f$ with one common homogeneous polynomial $f$. Every success Kraus operator therefore vanishes on pure powers from the all-conjugate subspace, which span its symmetric power. On the symmetric input space the success effect is bounded above by the orthogonal complement of this subspace, so its expectation is at most $1-2^{-k}$ for every real input. When $d=1$ the target is constant and the error is zero with certainty.

For the real unit quaternion $q=w+xi+yj+zk$, take $\psi=(w-ix,z-iy)$ and Pauli axes $(\sigma_i,\sigma_j,\sigma_k)=(Z,X,Y)$. Its three Bloch components are $(w^2+x^2-y^2-z^2,2(wz+xy),2(xz-wy))$, exactly the coordinates of $qi\bar q$. The preceding real-coordinate identification is a fixed orthogonal coordinate change, so the theorem applies directly to this Hopf projection. A different fixed imaginary axis follows by a known quaternion frame rotation. The result concerns identical preparations of a real quaternion state. An ordinary native gate with unobserved changes in its history supplies a different statistical experiment.

### A single coordinate Hopf axis on the native rotor promise

Write the three Bloch axes as $(\sigma_i,\sigma_j,\sigma_k)=(X,Y,Z)$ in this subsection, which differs from the preceding notation by a fixed output rotation. The native rotor $u_a=(1+a_1i+a_2j+a_3k)/2$ satisfies $H_i(u_a)=a_3j$ for positive sign product and $H_i(u_a)=-a_2k$ for negative sign product, by quaternion multiplication. Its $i$ component is zero. Let $A_j=X\otimes X$ and $A_k=-X\otimes Z$ in the input quaternion-coordinate order $(w,x,y,z)$. Their expectations are $2(xy+wz)$ and $2(xz-wy)$. These two real symmetric involutions anticommute. The assignment of the output $Y,Z,X$ to $A_j,A_k,-iA_jA_k=I\otimes Y$ extends to a unital matrix $*$-homomorphism. Its trace-dual $\Gamma_i$ is a CPTP map, implemented by an input basis change followed by partial trace. The $I\otimes Y$ expectation is zero on real kets. Thus $\Gamma_i$ gives exactly the pure Hopf output on every one of the eight native rotors.

This channel is uniquely determined on the whole input matrix algebra by its native outputs. In the positive native basis the desired $Y$ expectation is always $+1$ or $-1$. A Hermitian contraction attaining either bound on a unit vector has that vector as an eigenvector, by positivity of $I\mp A$. The four orthonormal vectors force the adjoint's $Y$ image to equal $A_j$. The negative basis forces the $Z$ image to equal $A_k$. A unital CP map sending a unitary to a unitary is multiplicative on it. In a Stinespring form $\Phi(O)=V^\dagger(O\otimes I)V$, the identity $\Phi(O^\dagger O)-\Phi(O)^\dagger\Phi(O)=0$ gives $(O\otimes I)V=V\Phi(O)$ by the squared norm of the difference. Applying this to both forced images fixes the $X$ image and the map.

No single channel on one native rotor can have both $H_i$ and $H_j$ pure qubit marginals, even when its output includes additional systems. For $H_i$, the $k$-component image under the adjoint must be $A_k=-X\otimes Z$. For $H_j$, the corresponding image is $B=I\otimes X$, since its real expectation is $2(yz+wx)$ and it is forced by the positive native basis. The two output observables on different marginals commute. Their adjoint images are unitary, so multiplicativity as just proved forces the images to commute too. Yet $A_kB=-BA_k$. Any pair of distinct coordinate Hopf axes has the same obstruction by cyclic relabeling. Classically both nonparallel Hopf readings determine a quaternion ray, since the relative quaternion must commute with both axes and hence be $\pm1$. The obstruction concerns physical simultaneous extraction from one copy.

On the full real unit quaternion sphere the one-copy obstruction also rules out an exact heralded output of two axis states with positive success probability. For an oriented unit imaginary axis $u$, a fixed spinor representation provides a real-linear isometry $V_u$ from quaternion coordinates to the complex two-dimensional ket space, with ray equal to the Hopf output. If an exact success branch outputs both pure states, each of its Kraus operators $A$ has $Aq$ proportional to $V_uq\otimes V_vq$ for every real $q$, by positivity and purity of both marginals. If $A$ is nonzero choose a real $q$ with $Aq\ne0$. The real vectors $r$ for which $Ar=0$, $V_ur$ is complex-collinear with $V_uq$, or $V_vr$ is complex-collinear with $V_vq$ form a finite union of proper real linear subspaces. Choose $r$ outside it. Then $A(q+r)=Aq+Ar$ has tensor rank two, since both factors of the two nonzero product vectors are linearly independent. Exactness on the normalized real $q+r$ requires tensor rank at most one. This contradiction proves $A=0$, and hence the success branch vanishes. Extra output systems can first be traced out. Two separately supplied copies, each used in the one-axis heralding construction, give an exact pair with success $1/4$.

### Exact loss of two-call native information

Apply $\Gamma_i$ separately to each factor of the fresh-Choi output in each slot of the native reversal experiment. Conditional on a parity, the four labels give two copies of each antipodal Hopf eigenstate. For two calls put $Z_+=\sigma_j\otimes\sigma_j$ and $Z_-=\sigma_k\otimes\sigma_k$ on a side. A same-label pair has density $R_s=(I+Z_s)/4$, while a label change gives $C_s=(I-Z_s/3)/4$ by summing the twelve ordered unequal pairs. The stay and change branches have weights $1/10$ and $9/10$ and factor between the two sides conditioned on that branch. Hence the compressed process state is

$$
\rho^H_{st}=\frac1{16}\left[I-\frac{Z_s\otimes I+I\otimes Z_t}{5}+\frac{Z_s\otimes Z_t}{5}\right].
$$

The $Z_+$ and $Z_-$ commute and have all four joint eigenvalue pairs in $\{\pm1\}^2$. Thus the four hypotheses commute in the product of their Bell bases. For eigenvalue pairs $a,b$ their likelihood is $[1-(a_s+b_t)/5+a_s b_t/5]/16$, equal to $1/10$ if $a_s=b_t=-1$ and $1/20$ otherwise. Nine outcomes admit a hypothesis of likelihood $1/10$ and the other seven have maximum $1/20$. The exact optimal joint success is $5/16$. For the specified left bit, averaging the right bit gives a difference of likelihoods $(a_+-a_-)(b_++b_--2)/160$. Its absolute sum is $4\cdot8/160=1/5$. The optimal binary success is $11/20$.

For the uncompressed fresh-Choi data let $P_s$ be the rank-four projector onto $\{|u_a\rangle^{\otimes2}:s(a)=s\}$. The conditional state is $[I-P_s\otimes I-I\otimes P_t+2P_s\otimes P_t]/160$. The cross Gram matrix of the two retained-vector bases is the all-ones matrix divided by four, since each original overlap is $\pm1/2$. Thus $P_+,P_-$ have a one-dimensional common range and mutually orthogonal three-dimensional exclusive ranges. Their joint eigenvalue categories $(1,1),(1,0),(0,1),(0,0)$ have dimensions $1,3,3,9$. A joint eigendirection has positive likelihood $1/160$ for hypothesis $(s,t)$ exactly when the two selected projector eigenvalues agree. All directions admit a compatible hypothesis except common on one side and neither on the other, of total dimension 18. The optimal joint score is $(256-18)/(4\cdot160)=119/320$. The difference for a specified left bit is $(P_+-P_-)\otimes(P_++P_--I)/160$ and its trace norm is $6\cdot10/160=3/8$, giving the score $19/32$. Discarding the right side leaves the state $(3I-2P_s)/40$ and score $23/40$.

| Two-call experiment | Joint score | Specified-bit score |
|---|---:|---:|
| Coordinate-axis Hopf compression | $5/16$ | $11/20$ |
| Fresh Choi data | $119/320$ | $19/32$ |
| Unrestricted ordinary native calls | $2/5$ | $7/10$ |

The unrestricted values are the two-call optima established above and in the [native two-query theorem](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk). All rows use the same hidden prior and one reset. A recovery channel from the compressed experiment to the uncompressed fresh Choi family would preserve the availability of its optimal measurements and is impossible by either strict score inequality.

### All-call exponent after Hopf compression

For $n$ calls put $N=n-1$. On either side a changed native label keeps its Hopf sign with probability $1/3$ and flips it with probability $2/3$. Thus the two Hopf sign increments are independent across gaps and have joint law $q_{00}=q_{01}=q_{10}=1/5$, $q_{11}=2/5$, obtained by adding the common stay branch of probability $1/10$ to the changed branch. The initial signs are uniform. In each parity's product axis basis the compressed state has path eigenvalues $p(x,y)=\tfrac14\prod_{j=1}^N q_{x_j+x_{j+1},y_j+y_{j+1}}$ for binary paths $x,y$. It is full rank, with at most $n$ distinct eigenvalues. Since the minimum eigenvalue is $1/(4\cdot5^N)$, the four states all dominate $(4/5)^N I/4^n$ and incur joint error at least $3(4/5)^N/4$.

For two hypotheses differing in one bit, the unchanged side has the same basis and every squared cross overlap on the changed side is $2^{-n}$. If both bits differ it is $4^{-n}$ for the full path bases. For $0<u<1$ summing the initial bits and the independent increments gives the exact Chernoff traces $c_1(u)^N$ and $c_2(u)^N$, where

$$
c_1(u)=\frac12\sum_b\left(\sum_a q_{ab}^{u}\right)\left(\sum_a q_{ab}^{1-u}\right),\qquad
c_2(u)=\frac14\left(\sum_{a,b}q_{ab}^{u}\right)\left(\sum_{a,b}q_{ab}^{1-u}\right).
$$

Both functions are log-convex sums of positive exponential terms and are symmetric under $u\mapsto1-u$. Their minima occur at $1/2$, giving $c_1=(7+2\sqrt2)/10$ and $c_2=(11+6\sqrt2)/20<c_1$.

Let $e_n^H$ be the optimal equal-prior joint error for these compressed Choi states. Its exact exponent is

$$
\lim_{n\to\infty}-\frac{\log e_n^H}{n}=-\log\frac{7+2\sqrt2}{10}.
$$

For the converse, consider a one-bit pair with spectral bases $e_i,f_j$ and eigenvalues $p_i,r_j$. Define classical laws $P_{ij}=p_i|\langle e_i,f_j\rangle|^2$ and $R_{ij}=r_j|\langle e_i,f_j\rangle|^2$. For a binary effect $B$ guessing the first state, split $\langle e_i,f_j\rangle$ using $B$ and $I-B$. The inequality $|z+w|^2\le2(|z|^2+|w|^2)$ and $\min(p_i,r_j)\le p_i,r_j$ give $\sum\min(P,R)\le2[\operatorname{tr}(\rho_2 B^2)+\operatorname{tr}(\rho_1(I-B)^2)]\le4e_{\rm bin}$. In the path coordinates these classical laws factor into identical initial distributions and $N$ independent increment-site distributions $P(a,a',b)=q_{ab}/2$ and $R(a,a',b)=q_{a'b}/2$. The normalized tilted law $\sqrt{PR}/c_1$ is symmetric under exchanging $a,a'$, so its log-likelihood ratio has mean zero and bounded variance. For $N$ sites, Chebyshev's inequality bounds its sum in absolute value by $O(\sqrt N)$ with probability at least $1/2$. Therefore $\sum\min(P^{\otimes N},R^{\otimes N})\ge\tfrac12 c_1^N\exp(-O(\sqrt N))$. Revealing the unchanged bit and asking for the other bit gives the same exponent bound for the original joint error.

For achievability apply the nonasymptotic multiple-state discrimination bound of Ke Li, Theorem 2, to the four prior-weighted compressed states. If each has at most $n$ distinct eigenvalues, the bound on optimal error is $90n^2$ times the sum over pairs of their spectral overlap terms weighted by the smaller eigenvalue. Each term of this sum is bounded above by the overlap weighted by the geometric mean of the two eigenvalues, including the prior factor $1/4$. Hence $e_n^H\le(90n^2/4)(4c_1^N+2c_2^N)$. Together the two bounds give the stated exponent. [Multiple-state discrimination bound](https://doi.org/10.1214/16-AOS1436)

The loss of information from this physical Hopf map persists in the exponent. The uncompressed fresh-Choi exponent above is $\log(10/7)$, while the compressed exponent is strictly smaller since $c_1>7/10$.

### Equal Hopf endpoints and distinct physical transport

The norm-preserving algebra identification of the quaternions with the even Clifford algebra sends $(i,j,k)$ to $(-e_2e_3,-e_3e_1,-e_1e_2)$. Its complex-linear extension is a unitary between the four-dimensional amplitude spaces. Conjugating each payload wire, preparation, control and effect by that fixed unitary preserves every circuit probability for each gate history. This follows from cancellation of adjacent inverse factors and cyclicity of trace, so averaging the same history law also preserves every causal tester probability.

For a bilateral gate $G(q)=Lq\bar R$ and a fixed imaginary axis $i$, its base reading obeys $H_i(G(q))=L H_{\bar R i R}(q)\bar L$. Consequently this gate descends to a map of the fixed single-axis Hopf quotient exactly when $\bar R iR=\pm i$. Indeed a right fiber rotation of $q$ must leave the new axis invariant, which requires that axis to commute with $i$. This is not a condition on the full native channel equality. For example, $u=(1+i+j+k)/2$ cycles $i,j,k$. The equal-base inputs $1,i$ have different base readings after $q\mapsto u q\bar u$, because the outputs are $1,j$ with base readings $i,-i$. Thus the quotient cannot represent this native action without an additional transported axis record.

At the octant endpoint, the direct arc $i\to k$ has lift $D=(1-j)/\sqrt2$ and the two orthogonal arcs $i\to j\to k$ have lift $W=(1+i)(1+k)/2$. Both send the Bloch vector $i$ to $k$, but $D^{-1}W=(1+i)/\sqrt2$. A transverse input $j$ gives outputs with Bloch vectors $j$ and $-i$, hence fidelity $1/2$, trace distance $1/\sqrt2$, and equal-prior optimal decision success $(1+1/\sqrt2)/2$. This is also the full one-use unitary-channel optimum, since the relative spinor has eigenvalues $e^{\pm i\pi/4}$ and every purified probe gives its overlap as a convex combination of these eigenvalues. The minimum possible overlap modulus is $1/\sqrt2$, attained by the transverse probe. Equal endpoints of the geometric routes are therefore compatible with distinct transport on the full physical input space.

## Minimal-copy recovery of multiple Hopf axes {#ou-hopf-multiaxis-recovery}

`MODEL / ARGUED` Fix oriented unit imaginary quaternion axes $u_1,\ldots,u_m$ with $m\ge1$. For a real unit quaternion $q$ supplied as a ket in $\mathbb C^4$, write $V_jq$ for the pure spinor whose ray encodes the Hopf reading along $u_j$. In a fixed matrix representation $Q(q)$ of the quaternion, choose a unit spinor $\chi_j$ for $u_j$ and take $V_jq=Q(q)\chi_j$. Extend $V_j$ complex-linearly to the input amplitudes. The target is the joint pure state with vector $F(q)=\bigotimes_{j=1}^m V_jq$, or the same vector together with a retained copy of the entire rotor $q$. We ask for exact heralded success on the continuous real unit-sphere promise.

Without rotor retention, no exact success branch is possible with fewer than $m$ copies. At $m$ copies the exact optimum is

$$
p_m=\|B_m\|^{-2},\qquad B_m=\left(\bigotimes_{j=1}^m V_j\right)P_{\mathrm{sym}}^{(m)},
$$

where $P_{\mathrm{sym}}^{(m)}$ projects onto the symmetric $m$-copy input subspace. If the rotor must also be an output, replace $m$ by $m+1$ in the threshold and insert $I_4$ as the retained factor in the tensor product defining $B_{m+1}$. Both optima are achieved uniformly by the scaled single Kraus operator $B/\|B\|$. These formulas include repeated or opposite axes.

### Exact success and the polynomial degree threshold

Each coordinate polynomial of $F$ is homogeneous of degree equal to the number of target factors, denoted by $h$. Its coordinate polynomials have greatest common divisor one. Indeed each linear target factor has at least two independent coordinates, and an irreducible polynomial dividing every product chosen from the factors must divide every coordinate of at least one factor. This also holds for the additional rotor factor.

For $k$ inputs, every exact success Kraus operator $A$ has output $f_A(q)=Aq^{\otimes k}$, a homogeneous polynomial vector of degree $k$. Since the output is a positive sum and the target is pure, $f_A(q)$ must be collinear with $F(q)$ for every real unit $q$. Pairwise vanishing of the two-vector minors extends by homogeneity to all real $q$, and hence to complex polynomial identities. In the rational function field this implies $f_A=gF$ for some rational function $g$. In lowest terms the denominator of $g$ divides all coordinates of $F$ and is therefore constant. Thus $g$ is a polynomial, necessarily homogeneous of degree $k-h$ or zero. If $k<h$ it must vanish. If $k=h$, every nonzero success Kraus operator is a scalar multiple of $B_h$ on the symmetric input space, because pure powers span that space. The probability of the success event equals the sum $\lambda$ of the squared scalar coefficients, as $\|F(q)\|=1$ for real unit $q$. Trace nonincrease is equivalent on this subspace to $\lambda B_h^\dagger B_h\preceq I$. This proves the threshold and equality formula. Extra output systems can be traced out before applying the argument.

### Two axes at two copies

For two axes put $c=u_1\cdot u_2$, and choose their spinors in a common frame as $(1,0)$ and $(\alpha,\beta)$, with $\alpha^2=t=(1+c)/2$, $\beta^2=1-t$ and nonnegative coefficients. Under matrix vectorization $\mathbb C^4\simeq\mathbb C^2_L\otimes\mathbb C^2_R$, the axis map is $V_\chi=\sqrt2(I_L\otimes\langle\bar\chi|)$. Hence, writing $V=V_{u_1}$ and $W=V_{-u_1}$, we have $VV^\dagger=WW^\dagger=2I$, $VW^\dagger=0$ and $V_{u_2}=\alpha V+\beta W$. Expanding the two-copy symmetric projection as half the sum of identity and swap gives

$$
B_2B_2^\dagger=2I+2t S,
$$

where $S$ swaps the output qubits. Its eigenvalues on the symmetric and antisymmetric spaces are $3+c$ and $1-c$. Therefore the exact success probability is $1/(3+c)$. The parallel, perpendicular and antiparallel cases give $1/4,1/3,1/2$. The threshold proof gives zero success from one copy, even with heralding.

### Two requested axes from three copies

Write $r=\sqrt{(1+c)/2}$, $d=(1+r)/2$, $e=(1-r)/2$. For two requested pure qubits and no retained rotor, the maximum uniform success probability from three copies is

$$
P_3^*(r)=
\begin{cases}
3/[4(1+r^3)],&0\le r\le1/2,\\
3(1+3r+4r^2)/[4(1+r)^2(1+r+r^2)],&1/2\le r\le1.
\end{cases}
$$

For the proof, each exact Kraus vector has the multiplier $\ell_j q$ by the degree lemma. The resulting success effect has the form $P_{\rm sym}^{(3)}(V_1^\dagger V_1\otimes V_2^\dagger V_2\otimes H)P_{\rm sym}^{(3)}$, where $H=\sum_j\ell_j^\dagger\ell_j\succeq0$, and its physical success probability is $q^\dagger Hq$. Averaging under the transitive left quaternion action (compensated by the same rotation of the two output spinors) preserves exactness and cannot reduce the worst-case probability. The averaged $H$ is $I_L\otimes h_R$. Consequently the probability is constant and equals $\operatorname{tr}(h_R)/2$, since real unit quaternion inputs are maximally entangled between $L$ and $R$. Choose the two right spinors as $(\sqrt d,\sqrt e)$ and $(\sqrt d,-\sqrt e)$. The right rotation $iZ=\operatorname{diag}(i,-i)$ exchanges their rays, with the output swap compensating this exchange. Averaging this symmetry gives $h_R=\operatorname{diag}(a,b)$ with $a,b\ge0$.

Let $p_1,p_2$ be the two spinor projections. After reordering input left and right qubits, the success effect is the restriction of $I_{L^{\otimes3}}\otimes M$ to the paired symmetric subspace, where $U_\pi$ permutes the three right slots and

$$
M=\frac46\sum_{\pi\in S_3} U_\pi(p_1\otimes p_2\otimes h_R)U_\pi^\dagger .
$$

The restriction has the same distinct eigenvalues as $M$. Indeed the three-qubit permutation representation has a four-dimensional trivial multiplicity space and a two-dimensional standard multiplicity space, with no alternating representation. Both representations occur on the left as well; the paired invariant subspace contains the trivial product and the unique invariant of standard tensor standard for each pair of multiplicity directions. Thus every eigenvalue of each multiplicity block of $M$ is retained.

On the symmetric right block the matrix is $4a|v_0\rangle\langle v_0|+4b|v_1\rangle\langle v_1|$, with $v_0=dD_0-eD_2/\sqrt3$ and $v_1=dD_1/\sqrt3-eD_3$, where $D_j$ is the normalized symmetric three-qubit vector with $j$ ones. The vectors are orthogonal. On the standard block, $Z^{\otimes3}$ separates occupations one and two. The trace of the unsymmetrized operator $4p_1\otimes p_2\otimes h_R$ in those occupation spaces is $8de\,a+4d^2b$ and $4e^2a+8de\,b$, respectively. Subtract the corresponding symmetric diagonal entries $4bd^2/3$ and $4ae^2/3$ and divide by two. The four potentially nonzero eigenvalues of $M$ are therefore

$$
4a(d^2+e^2/3),\quad 4b(d^2/3+e^2),\quad
4de\,a+4d^2b/3,\quad 4e^2a/3+4de\,b .
$$

The final two each occur twice. They must all be at most one. Put $A=3/[4(3d^2+e^2)]$, $B=3/[4(d^2+3e^2)]$. The first two inequalities are $a\le A$, $b\le B$. In this rectangle the fourth is redundant, since one minus its value at $(A,B)$ is $3d(d-e)^3/[(3d^2+e^2)(d^2+3e^2)]\ge0$. The third at $(A,B)$ exceeds one by $3e(d-e)^3/[(3d^2+e^2)(d^2+3e^2)]$. Its boundary line has slope $-3e/d$. Maximizing $(a+b)/2$ therefore selects $(a,b)=(3e/[4d(d^2+3e^2)],B)$ for $r\le1/2$, and $(a,b)=(A,3(3d^2+e^2-3de)/[4d^2(3d^2+e^2)])$ for $r\ge1/2$. At the common endpoint both choices are optimal. Substitution gives the displayed formula. To attain it take the four success Kraus operators $\sqrt{h_j}(V_1\otimes V_2\otimes\langle i,j|)P_{\rm sym}^{(3)}$ for $i,j\in\{0,1\}$, $h_0=a$, $h_1=b$. The complementary effect completes an instrument. Opposite, $120^\circ$-separated and identical axes give $3/4,2/3,1/2$, respectively.

### Retaining the full rotor and two axes at three copies

For $B_3=(I_4\otimes V_{u_1}\otimes V_{u_2})P_{\mathrm{sym}}^{(3)}$, reorder the output as three left spins and the retained first right spin. Write $a=(1,0)$, $b=(\alpha,\beta)$, $P_a=aa^\dagger$, $P_b=bb^\dagger$. Let $S_{ij}$ swap left factors $i,j$ and set $C=S_{12}S_{13}$. Contracting the six input permutations of the three-copy symmetrizer against the two right spinors gives

$$
B_3B_3^\dagger=\frac23\bigl[I\otimes I+S_{12}\otimes P_a+S_{13}\otimes P_b+tS_{23}\otimes I+\alpha C\otimes ab^\dagger+\alpha C^\dagger\otimes ba^\dagger\bigr].
$$

In this contraction the identity contributes $I$, the three transpositions contribute $P_a,P_b,tI$, and the two cycles contribute $\alpha ab^\dagger$ and its adjoint. The permutation representation of the three left spins contains four trivial representations and two standard two-dimensional representations, as is seen by separating computational basis strings by weight. In a trivial representation the remaining two-dimensional matrix before the scaling $2/3$ is $\begin{pmatrix}2+4t&2\alpha\beta\\2\alpha\beta&2\end{pmatrix}$. Its scaled eigenvalues are $\lambda_\pm=2(3+c\pm\sqrt{2(1+c)})/3$.

In each standard representation use

$$
S_{12}=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad
S_{13}=\begin{pmatrix}-1/2&\sqrt3/2\\\sqrt3/2&1/2\end{pmatrix},\quad
S_{23}=\begin{pmatrix}-1/2&-\sqrt3/2\\-\sqrt3/2&1/2\end{pmatrix}.
$$

Substituting these in the four-dimensional block and using $\alpha^2=t$, $\beta^2=1-t$ gives characteristic polynomial $x^2[x^2-4(2-t)x/3+4(1-t)(4-t)/9]$. Thus its two remaining eigenvalues are $\mu_\pm=(3-c\pm\sqrt{2(1+c)})/3$. Since $\lambda_+-\mu_+=[3(1+c)+\sqrt{2(1+c)}]/3\ge0$ for $-1\le c\le1$, the exact first-threshold optimum is

$$
p_3^{\rm retain}=\frac{3}{2(3+c+\sqrt{2(1+c)})}.
$$

For $c=1,-1,0$ it is respectively $1/4,3/4,3/[2(3+\sqrt2)]$. The polynomial threshold excludes all smaller copy counts.

### Permutation spectrum for general axis sets

For $m$ axes without retention let $G$ be the Gram matrix of the spinors $\bar\chi_1,\ldots,\bar\chi_m$. Write $U_\pi$ for the output-qubit permutation placing input slot $i$ into slot $\pi(i)$, and $f_\pi=\langle\bigotimes_i\bar\chi_i,U_\pi\bigotimes_i\bar\chi_i\rangle$. Expanding the input symmetrizer under the same left-right vectorization gives

$$
B_mB_m^\dagger=\frac{2^m}{m!}\sum_{\pi\in S_m} f_\pi U_\pi.
$$

Here $f_\pi=\prod_iG_{i,\pi^{-1}(i)}$ with the usual conjugate-linear first inner product. In particular its eigenvalue on the fully symmetric output space is $2^m\operatorname{per}(G)/m!$. The norm can instead come from other permutation representations.

### Three distinct or repeated axes at the copy threshold

For three arbitrary axes the symmetric output eigenvalue of the permutation sum is always maximal, giving

$$
p_3=\frac{3}{6+2\|u_1+u_2+u_3\|^2}.
$$

To prove this, put $a=|G_{12}|^2$, $b=|G_{23}|^2$, $f=|G_{31}|^2$, $s=a+b+f$, and $z=G_{12}G_{23}G_{31}$. The rank-at-most-two condition gives $\operatorname{Re}z=(s-1)/2$. Hence $\operatorname{per}(G)=2s$, and the spinor overlap formula gives $s=(3+\|u_1+u_2+u_3\|^2)/4\ge3/4$. On the standard two-dimensional permutation representation the three transpositions are traceless reflections at mutual angle $120^\circ$, while the two cycles are rotations by $\pm120^\circ$. Their weighted sum with the identity has eigenvalues $1-\operatorname{Re}z\pm\sqrt{\Delta}$, where $\Delta=a^2+b^2+f^2-ab-bf-fa+3(\operatorname{Im}z)^2$. Indeed the traceless reflection sum squares to $(a^2+b^2+f^2-ab-bf-fa)I$, the imaginary cycle difference squares to $3(\operatorname{Im}z)^2 I$, and these terms anticommute by the reflection-cycle matrices displayed above.

The symmetric eigenvalue dominates if $(5s-3)/2\ge\sqrt{\Delta}$. The left side is positive and its squared difference from $\Delta$ is $3E$, where

$$
E=2s(s-1)+(1-a)(1-b)(1-f).
$$

For $s\ge1$ this is nonnegative, with equality exactly at $\{a,b,f\}=\{1,0,0\}$. For $3/4\le s<1$, set $h=1-s$ and $x=\sqrt a$. From $abf=|z|^2\ge h^2/4$ and $b+f=1-h-a$, we have $a>0$ and $x(1-h-x^2)\ge h$, or $h\le x(1-x)$. Expanding $E$ and using $bf\ge h^2/(4a)$ yields

$$
E\ge F_a(h)=a(1-a)-(1+a)h+(7a+1)h^2/(4a).
$$

For $a<1/2$ the discriminant is $4a(2a-1)<0$. At $a=1/2$ the sole root $h=1/3$ lies outside $h\le1/4$. For $a>1/2$ the derivative satisfies $F_a'(h)\le(1-a-8a^2)/(8a)<0$ on $0\le h\le1/4$, and $F_a(x(1-x))=(1-x)^2(7x^2-4x+1)/4>0$. This proves strict dominance for $s<1$. Rescaling the largest eigenvalue $2s$ by $2^3/3!$ and inverting gives the claimed optimum. The greatest probability over all triples is $1/2$ for three axes with zero sum (the planar trine), the least is $1/8$ for three coincident axes, and orthogonal triples give $1/4$.

### Five-axis permanent counterexample

For a concrete five-axis example use the rank-two permanent-on-top counterexample of Hoang Anh Tran. Let $H=\mathbf1\mathbf1^\dagger+vv^\dagger$ with $v=\sqrt2(i,-1,-i,1,0)^\top$, and normalize its Gram vectors to unit spinors. The Gram $G$ obtained this way divides each permutation product for $H$ by $3^4=81$. In the unnormalized sum $M_H=\sum_\pi(\prod_iH_{i,\pi^{-1}(i)}) U_\pi$, each fixed Hamming-weight subspace is invariant. Its characteristic polynomials are

| Weight | Characteristic polynomial |
|---|---|
| 0, 5 | $x-504$ |
| 1, 4 | $(x-504)(x-384)(x-320)(x-240)(x-160)$ |
| 2, 3 | $x^3(x-512)(x-504)(x-448)(x-384)(x-320)(x-240)(x-160)$ |

For an exact replay, index the weight-$k$ basis by $k$-subsets $S$ of $\{1,\ldots,5\}$. For every permutation $\pi$ add $\prod_i H_{i,\pi^{-1}(i)}$ at matrix position $(\pi(S),S)$, then form the determinants $\det(xI-M_H)$ of the resulting blocks of sizes at most ten. This gives the listed integer polynomials. Equivalently one can conjugate all permutation weights, which replaces the matrices by their complex conjugates and retains the spectra. The symmetric-sector eigenvalue is $\operatorname{per}(H)=504$, whereas the weight-two and weight-three blocks have eigenvalue $512$. Consequently

$$
\|B_5\|^2=\frac{2^5}{5!}\frac{512}{81}=\frac{2048}{1215},\qquad p_5=\frac{1215}{2048}.
$$

The value from the symmetric sector alone would be $135/224>p_5$. Thus the known rank-two permanent counterexample produces a strict operational difference for the exact five-axis state recovery problem. [Tran, permanent-on-top counterexample](https://doi.org/10.7153/mia-2022-25-01)

The physical output-retention and classical-coordinate tasks also differ. A POVM on a finite-dimensional symmetric input space has a finite scalar trace measure, with at most countably many atoms. Every input distribution is dominated by that measure because $\operatorname{tr}(\rho M(A))\le\operatorname{tr}M(A)$. The full rotor ray varies over the uncountable space $\mathbb{RP}^3$, so no finite-copy POVM can guarantee a positive probability of reporting its exact classical coordinate for all $q$. The retained quantum rotor in the preceding theorem is a pure output system and satisfies a different requirement.

### Antipodal quotas at every copy count

Fix one axis $u$, and demand $a$ outputs along $u$ and $b$ along $-u$ with $a,b\ge0$ and $a+b\ge1$. For $k$ input copies the exact optimal probability is

$$
p_{a,b}(k)=2^{-k}\sum_{r=a}^{k-b}\binom kr,
$$

with empty sums zero. In the spinor basis of $u$, the real quaternion input decomposes into two orthogonal summands, each of squared norm $1/2$. Their normalized component rays give respectively $V_uq,V_{-u}q$. Denote the independent complexified linear coordinates of these components by $z,w$. The target polynomial has degree $a$ in $z$ and $b$ in $w$. By the polynomial factorization above, each exact success Kraus polynomial has no monomials with either $z$ degree below $a$ or $w$ degree below $b$. Its linear map therefore annihilates the corresponding sectors of the symmetric input space. The success effect is bounded by the projection onto the remaining sectors, whose weight on the real input is exactly the binomial sum. Measuring each summand separately and keeping enough copies of both output types attains the bound for every input.

The same protocol is optimal for expected-copy cost with an unbounded stopping time. For any sequential exact protocol, stopping by $k$ is an exact $k$-copy success operation after padding unused inputs. Its stopping tail is bounded below by $1-p_{a,b}(k)$, and the quota protocol attains every one of these bounds at once. For one target the optimal expected cost is 2, for two equal-axis targets it is 4, and for two antipodal targets it is 3, by summing the respective tails $2^{-k}$, $(k+1)2^{-k}$, and $2^{1-k}$ for $k\ge1$ with initial tail one. All finite quotas terminate almost surely with finite mean. For two arbitrary axes with $g=(1+u\cdot v)/2$, a constructive expected-copy bound is $3+\sqrt g$. On each fresh input, use either of two success Kraus operators $\sqrt{t/2}V_u,\sqrt{t/2}V_v$ with $t=1/(1+\sqrt g)$. Their total effect is bounded by identity, since the sum of the two spinor projections has largest eigenvalue $1+\sqrt g$. Each success type has probability $t/2$. Repeat until a first target appears, taking mean $1/t$ copies, and obtain the remaining target using the single-axis filter with mean 2.

For general distinct axes ($r=|\langle\chi_1,\chi_2\rangle|<1$), write $P_k^*(r)$ for the optimal worst-input exact pair success. For every $k\ge3$,

$$
2^{1-k}\le1-P_k^*(r)\le [k+5-8P_3^*(r)]\,2^{-k}.
$$

In particular the exact failure exponent is $\lim_{k\to\infty}-k^{-1}\log(1-P_k^*(r))=\log2$. For the converse, every success Kraus operator annihilates $K_i=\operatorname{Sym}^k(\ker V_i)$ by the degree factorization. Each kernel is the left qubit tensored with one right spinor orthogonal to $\bar\chi_i$. Choose phases of these two orthogonal-complement spinors so their overlap is $r$. The corresponding isometries $C,D$ from $\operatorname{Sym}^k(\mathbb C^2)$ into the input have $C^\dagger D=r^k I$. Put $s=r^k<1$, $a=C^\dagger q^{\otimes k}$, $b=D^\dagger q^{\otimes k}$. Maximal entanglement gives $\|a\|^2=\|b\|^2=2^{-k}$ and $\operatorname{Re}\langle a,b\rangle=2^{-k}s$. The projection onto $K_1+K_2$ is $[C\ D]\begin{pmatrix}I&sI\\sI&I\end{pmatrix}^{-1}[C\ D]^\dagger$. Its expectation on the physical input is $(\|a\|^2+\|b\|^2-2s\operatorname{Re}\langle a,b\rangle)/(1-s^2)=2^{1-k}$. The success effect is bounded above by the complementary projection, proving the pointwise lower bound on failure.

To obtain the upper bound on failure, use the three-copy optimum as a base. With $k\ge4$, measure the first input to extract axis one with probability $1/2$. On success obtain axis two from the remaining $k-1$ copies with probability $1-2^{-(k-1)}$. On failure run the recursive pair procedure on the remaining copies. Its success probabilities satisfy $A_k=(1-2^{-(k-1)})/2+A_{k-1}/2$ with $A_3=P_3^*(r)$. Multiplying the failure recurrence by $2^k$ gives the upper bound. At $r=0$ the antipodal quota attains the converse for all positive $k$, and at $r=1$ the identical-axis quota gives $1-P_k^*(1)=(k+1)2^{-k}$, with the same exponent.

The no-error classical-coordinate limitation also holds for every finite stopping time, and pointwise. For any nonconstant continuous sign-invariant coordinate $g(q)$ and any claimed exact report $y$, the effect $M(\{y\})$ of a no-error POVM annihilates all real pure powers $q^{\otimes k}$ for which $g(q)\ne y$, by positivity. This set contains a nonempty open subset of the real sphere. Pure powers from any such open set span the complex symmetric input space, since an annihilating functional is a homogeneous polynomial vanishing on an open real cone. Therefore each exact-report effect is zero on the accessible space. For a protocol stopping at an arbitrary finite count $k$, the event of stopping at that count together with its report defines a sub-POVM on the first $k$ copies, and the preceding argument applies to it. Countable summation over $k$ gives zero probability of exact classical finite termination at every input. In contrast, the quota protocols give pure quantum outputs with almost surely finite termination.

## Joint harmonic recovery on a known Hopf circle {#ou-hopf-circle-joint-harmonics}

`MODEL / ARGUED` Fix an oriented unit imaginary quaternion $a$. The supplied pure phase state $\psi(\theta)=(|0\rangle+e^{i\theta}|1\rangle)/\sqrt2$, with a common calibrated reference, is equivalent up to a fixed unitary and a scalar phase to the real quaternion circle $q_a(\theta)=\cos(\theta/2)+a\sin(\theta/2)$. Indeed the unitary $2^{-1/2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}$ sends $\psi(\theta)$ to $e^{i\theta/2}(\cos(\theta/2),\sin(\theta/2))^\top$. The input can be restricted to the [actual RH phase support](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-finite-phase-access) with one occurrence retained throughout a run.

For each requested axis $u_i$ and integer harmonic $h_i$, the ray of the spinor representing $q_a(h_i\theta)u_i\overline{q_a(h_i\theta)}$ has coordinates $\sqrt{1-t_i}|0\rangle+\sqrt{t_i}e^{ih_i\theta}|1\rangle$ after a known basis choice and known relative phase correction, where $t_i=(1-a\cdot u_i)/2$. This follows by diagonalizing the spin representation of rotations about $a$, whose two half-angle eigenvalues have relative phase $e^{ih_i\theta}$. A negative harmonic is changed to a positive one by a fixed $X$ and $t_i\mapsto1-t_i$. Remove factors of constant ray, which occur at $h_i=0$ or $t_i\in\{0,1\}$ and can be prepared freely. For the remaining $m$ factors let $h_i\ge1$, $0<t_i<1$, and put $D=\sum_i h_i$. Denote the target by $F(z)=\bigotimes_i(\sqrt{1-t_i}|0\rangle+\sqrt{t_i}z^{h_i}|1\rangle)$, $z=e^{i\theta}$.

If $m=0$ all outputs are fixed and no copies are needed. Otherwise the first nonzero heralded exact recovery occurs at $D$ identical input copies. If $p_k=2^{-N}\binom Nk$ and
$$
Q(x)=\prod_{i=1}^m(1-t_i+t_ix^{h_i})=\sum_{s=0}^D q_s x^s,
$$
then the exact first-threshold success probability is
$$
P_D=\min_{s:q_s>0}\frac{2^{-D}\binom Ds}{q_s}.
$$
For general $N\ge D$ the greatest equal success or full-circle worst-phase success is the finite linear program
$$
\max_{w\ge0}\ \sum_{b=0}^{N-D}w_b,\qquad
\sum_{b=0}^{N-D}w_bq_{k-b}\le p_k\quad(0\le k\le N),
$$
where $q_s=0$ outside its range. These probabilities apply even if exactness and equal success are imposed only on the actual zero phases.

### Primitive degree and the exact capacity constraints

Expand $F(z)=\sum_{s=0}^D z^s f_s$, in which $f_s$ are pairwise orthogonal because the output binary strings of differing total harmonic charge are disjoint. Their squared norms equal $q_s$. On the symmetric input space the supplied state is $\sum_{k=0}^N\sqrt{p_k}z^kD_k$. Every exact successful Kraus output is a polynomial with degree at most $N$. Collinearity minors vanish identically by the infinite zero-phase support. Using the nonzero constant all-zero target coordinate gives a polynomial multiplier $g_\nu$ so each successful output has the form $g_\nu(z)F(z)$. The all-one target coordinate is a nonzero monomial of degree $D$, hence $\deg g_\nu\le N-D$. This proves the degree lower bound.

Let $g_\nu(z)=\sum_{b=0}^{N-D} c_{\nu,b}z^b$, let $H_{bc}=\sum_\nu\overline{c_{\nu,b}}c_{\nu,c}$, and let $S_s$ embed coefficient slot $b$ into input charge $b+s$. Its success function and effect are
$$
s_H(\theta)=v(z)^\dagger H v(z),\qquad
E_H=\operatorname{diag}(p)^{-1/2}\left(\sum_{s=0}^D q_s S_s H S_s^\dagger\right)\operatorname{diag}(p)^{-1/2},
$$
where $v(z)=(1,z,\ldots,z^{N-D})^\top$. The effect formula follows by comparing coefficients, $A_\nu D_k=p_k^{-1/2}\sum_{b+s=k}c_{\nu,b}f_s$, and using orthogonality of the $f_s$. Thus $H\succeq0,E_H\preceq I$ are necessary and sufficient. Factorization of $H$ realizes every feasible matrix by these Kraus operators. Setting the diagonal entries $w_b=H_{bb}$, the effect inequalities imply the convolution constraints, while the circle average of $s_H$ is $\sum_b w_b$. Any constant success identity on the actual infinite support extends to the circle. Conversely a feasible diagonal $H$ achieves that constant as a valid success instrument, with Kraus maps $K_bD_k=\sqrt{w_b/p_k}f_{k-b}$. Extending by zero on the input nonsymmetric complement and adding a complementary failure effect completes the instrument. At $N=D$ there is just one scalar $w_0$, which gives the stated formula. In general the actual-support minimax without equal success is exactly the optimization over $H\succeq0,E_H\preceq I$ with $v(z_o)^\dagger H v(z_o)\ge P$ for every actual occurrence. These inequalities are retained on their prescribed support.

When all $m$ targets are equatorial ($t_i=1/2$), the threshold probability simplifies to $2^{m-D}$. In this case $2^mq_s$ counts subsets of the harmonic blocks whose total length is $s$. Partition a $D$-element set into blocks of lengths $h_i$. Sending a chosen subset of blocks to its union injects these choices into the $s$-element subsets, giving $2^mq_s\le\binom Ds$ with equality at $s=0,D$. Thus requesting both the first and second harmonic needs three input copies and succeeds optimally with probability $1/2$ at that threshold. Retaining an additional known-circle rotor copy appends the first-harmonic equatorial factor. Two transverse orthogonal axes at the first harmonic have $D=2$ and probability one at two copies.

For arbitrary target latitudes, exact deterministic recovery with finitely many copies is possible precisely when all active factors have $h_i=1$ and $t_i=1/2$ and $N\ge m$. Indeed if the optimum is one, summing all capacity inequalities makes each an equality. Thus $((1+x)/2)^N=Q(x)\sum_b w_bx^b$, so every complex root of each nonconstant factor in $Q$ must be $-1$. This forces the stated harmonic and latitude. The converse keeps the appropriate number of inputs and uses known local basis rotations. Probability one at every actual phase also extends as a polynomial identity.

For two nonconstant latitude factors of a common harmonic $j$ whose axial components are $c,-c$, their first-threshold optimum follows by substituting the three charges of $Q$:
$$
P_{2j}(c)=\frac{2^{2-2j}}{\max\{1-c^2,\,2(1+c^2)/\binom{2j}{j}\}}.
$$
The smaller denominator over $0\le c^2<1$ is attained at the unique intersection $c^2=(\binom{2j}{j}-2)/(\binom{2j}{j}+2)$, and the probability there is $(\binom{2j}{j}+2)/2^{2j}$.

For three active first-harmonic axes with axial components $c_i=a\cdot u_i$ and $\sum_i c_i=0$, the formula is
$$
P_3=\frac1{1+(c_1^2+c_2^2+c_3^2)/6+|c_1c_2c_3|}.
$$
To see this put $e_2=\sum_{i<j} c_ic_j=-\sum_i c_i^2/2$ and $e_3=c_1c_2c_3$. The four normalized charge ratios $8q_k/\binom3k$, in order, are $1+e_2+e_3$, $1-e_2/3-e_3$, $1-e_2/3+e_3$, $1+e_2-e_3$. Since $e_2\le0$, the larger middle ratio is maximal. In particular, for three mutually orthogonal axes and $a=(u_1-u_2)/\sqrt2$, the components are $(1/\sqrt2,-1/\sqrt2,0)$, giving $6/7$. On the full quaternion sphere the corresponding three-axis optimum is $1/4$ by the preceding theorem. This comparison quantifies the effect of supplying the known-circle promise.

The first-threshold ratio and the uniform convolution condition specialize the known number-shift and stochastic covariant transformation criteria. [Gour and Spekkens](https://doi.org/10.1088/1367-2630/10/3/033023) · [Marvian and Spekkens](https://doi.org/10.1088/1367-2630/15/3/033001)

### Sharp angular and finite-budget examples

For two prescribed axes $u,v$ with $\gamma=u\cdot v$ and positive harmonics $h,k$, optimize the circle axis $a$ with both factors active. Put $D=h+k$, $B=\binom Dh$, $L=(1-\gamma)/2$, and
$$
(M_0,y_0)=
\begin{cases}
(4/(B+2),(B-2)/(B+2)),&h=k,\\
(4B/(B+1)^2,((B-1)/(B+1))^2),&h\ne k.
\end{cases}
$$
The maximum first-threshold probability is $2^{2-D}/\max(M_0,1-L)$, attained when $a\cdot u=-a\cdot v=\sqrt{\min(L,y_0)}$. For the proof let $c_1=a\cdot u,c_2=a\cdot v$, and $M=4\max_s q_s/\binom Ds$. The larger endpoint ratio is $1+c_1c_2+|c_1+c_2|$, at least $1-L$ because $c_1c_2\ge-L$ by the minimum eigenvalue of $(uv^\top+vu^\top)/2$. If $h=k$, the three charge masses sum to one, giving $M\ge4/(B+2)$. If $h\ne k$, divide the four masses $q_0,q_h,q_k,q_D$ by $M/4$ to obtain $A,B_1,B_2,C$ with $A,C\le1$, $B_1,B_2\le B$, and $AC=B_1B_2$. Thus $B_1+B_2\le B+1/B$: when $B_1\le1/B$ this follows from $B_2\le B$, and otherwise maximize $x+1/x$ on $[1/B,B]$. Consequently $4/M\le B+2+1/B$, giving $M\ge M_0$. At opposite axial components of squared magnitude $y$, the largest ratio is $\max(1-y,2(1+y)/B)$ for equal harmonics and $\max(1-y,(1+\sqrt y)^2/B)$ for different harmonics. Every $0\le y\le L$ is attained by mixing the normalized $u-v$ direction with a perpendicular to their plane, with the coincident and antipodal cases obtained directly by the same axial component requirement. The decreasing and increasing terms cross at $y_0$, proving the bound and its attainment.

For three mutually orthogonal axes at first harmonic, with all factors active, the global angular optimum is
$$
\max_a P_3=\frac6{7-v_0},\qquad 3v_0^3-32v_0^2+87v_0-6=0,\quad 0<v_0<1/9.
$$
It lies between $0.8659004314$ and $0.8659004315$. Write $c_i=a\cdot u_i$, so $\sum_i c_i^2=1$, and set $s=\sum_i c_i$, $p=c_1c_2c_3$. Reversing all signs permits $s\ge0$. Expansion of $Q$ gives the largest normalized charge ratio
$$
M=\max\big((1+s^2)/2+|s+p|,\ (7-s^2)/6+|s/3-p|\big).
$$
The probability is $1/M$. By taking the average and the triangle inequality, $M\ge(5+s^2+4s)/6$. Thus for $s\ge s_c=\sqrt6-2$ we have $M\ge7/6$. For $0\le s\le s_c$, the maximal feasible product is
$$
p_{\max}(s)=\frac{5s^3-9s+\sqrt2(3-s^2)^{3/2}}{54}.
$$
Indeed the constrained maximum on the sphere and sum plane is attained, the two constraint gradients are independent, and subtracting the Lagrange multiplier equations forces two components equal. The larger of the two product values is obtained at $((s+2d)/3,(s-d)/3,(s-d)/3)$, where $d=\sqrt{(3-s^2)/2}$. The displayed function is strictly decreasing on $[0,s_c]$, as differentiation shows, and $p_{\max}(0)>0$, $p_{\max}(1/3)<1/9$. There is a unique $s_0\in(0,1/3)$ with $p_{\max}(s_0)=s_0/3$. For $s\le s_0$ the middle ratio is at least $(7-s_0^2)/6$. For $s_0<s<s_c$ it is bounded below by $(7-s^2)/6+s/3-p_{\max}(s)$, which strictly increases there. At $s=s_0$ and the maximizing product, the outer ratio is strictly smaller than the middle one because $s_0<1/3<\sqrt2-1$. This proves the optimum, with $v_0=s_0^2$ giving the cubic after squaring $p_{\max}(s_0)=s_0/3$. The cubic is strictly increasing on $(0,1/9)$, and rational endpoint substitution certifies the decimal interval. The maximizing triple has all components of magnitude less than one. Orienting $a$ exactly along one of the prescribed axes makes that factor constant and leaves two equatorial factors requiring only two copies. The angular optimum above treats all three active factors.

For the joint equatorial first and second harmonics, the exact equal-success probability at all budgets $N\ge3$ is
$$
P_N=1-2^{-\lfloor(N-1)/2\rfloor}.
$$
Here $Q(x)=(1+x+x^2+x^3)/4$. For any residue $r$ modulo four, sum the capacity inequalities over $k\equiv r$, giving $P_N\le4\sum_{k\equiv r}p_k$ because every block of four consecutive charges contributes each residue once. For $N\ge1$ the root-of-unity filter gives $\sum_{k\equiv r}p_k=1/4+2^{-N/2-1}\cos(N\pi/4-r\pi/2)$. Its minimum over $r$ yields the asserted bound. Keeping one input intact and using the remaining $N-1$ in the second-harmonic stopped walk attains it, because the fair walk exits $(-2,2)$ in each next two-step block with probability one half conditional on still being at zero. The degree bound handles $N<3$.

### Optimal expected cost for equatorial joint outputs

For a protocol allowed to stop at an unbounded number $T$ of consumed copies, with exact joint output and almost-sure termination at every actual occurrence, the following pointwise bound holds:
$$
\mathbb E_\theta T\ \ge\ \max\left(D,\sum_{i=1}^m 4t_i(1-t_i)h_i^2\right).
$$
For equatorial factors equality is attained at each phase, and the exact optimal expected cost is $\sum_i h_i^2$. In particular the joint first and second harmonics cost five copies in expectation, and producing the second harmonic alone costs four. This remains optimal under the variable-success actual-support objective, even though finite-budget success can improve there.

Use root fidelity $\mathcal F(\rho,\sigma)=\|\sqrt\rho\sqrt\sigma\|_1$, which is multiplicative on product states, nondecreasing under common quantum channels, and for ensembles with classical orthogonal flags equals the sum of their branch fidelities weighted by square roots of branch probabilities. Fix two phases $\theta,\theta+\delta$ in the complete circle and truncate the stopping protocol after $N$ inputs. Include its stop or continue status as an orthogonal classical flag throughout the calculation. At stage $k$, appending a single independent phase copy only to the continue branch multiplies that branch fidelity by $|\cos(\delta/2)|$. Its weighted fidelity before appending is at most $\sqrt{\Pr_\theta(T>k)\Pr_{\theta+\delta}(T>k)}$ by the upper bound one on normalized-state fidelity. Subsequent phase-independent processing cannot decrease total fidelity. For continuous classical histories the two flagged blocks are represented by operator-valued measures, and their fidelity is the integral of the subnormalized branch fidelities with respect to a common dominating measure. Starting with fixed memory, iteration gives for the complete memory states at stage $N$
$$
1-\mathcal F_N\le(1-|\cos(\delta/2)|)\sum_{k=0}^{N-1}\sqrt{\Pr_\theta(T>k)\Pr_{\theta+\delta}(T>k)}.
$$
The finite success event $T\le N$ pulls back to a trace-nonincreasing CP map on $N$ inputs by padding every earlier stop with unused inputs. After discarding other output systems, purity of the terminal target implies the unnormalized identity $\Lambda_N(\rho_\theta^{\otimes N})=s_N(\theta)|F(z)\rangle\langle F(z)|$ on the actual support. Both sides have matrix entries that are finite Laurent polynomials, hence the identity holds on the whole circle. At a zero of $s_N$, the formula gives a zero output. Writing $s_N(\theta)=\Pr_\theta(T\le N)$, the final stop/continue flag and pure stop output therefore give, by discarding the failure state and using fidelity monotonicity,
$$
1-\mathcal F_N\ge\sqrt{s_N(\theta)s_N(\theta+\delta)}
\bigl(1-|\langle F(e^{i\theta}),F(e^{i(\theta+\delta)})\rangle|\bigr).
$$
Indeed the remaining failure contribution to root fidelity is at most $\sqrt{(1-s_N(\theta))(1-s_N(\theta+\delta))}$, and the sum of this bound and $\sqrt{s_N(\theta)s_N(\theta+\delta)}$ without the target overlap is at most one. No termination beyond the actual support is required. Divide by $1-|\cos(\delta/2)|$ and let $\delta\to0$. The finite-stage probabilities are continuous trigonometric polynomials, and the overlap of factor $i$ has squared modulus $1-4t_i(1-t_i)\sin^2(h_i\delta/2)$, so the ratio of fidelity deficits tends to $\sum_i4t_i(1-t_i)h_i^2$. This gives
$$
s_N(\theta)\sum_i4t_i(1-t_i)h_i^2\le\sum_{k=0}^{N-1}\Pr_\theta(T>k).
$$
The primitive degree also forces $T\ge D$ almost surely. At each actual phase, almost-sure termination makes $s_N\to1$. The increasing tail sum tends to $\mathbb E_\theta T$, proving the bound even for unbounded mean. For each equatorial factor the [optimal stopped harmonic walk](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-exact-harmonic-preparation) attains mean $h_i^2$. Running them consecutively with fresh same-occurrence inputs and retaining the completed pure outputs attains the sum.

The fidelity accounting uses standard probability-weighted postselection information identities. [Combes, Ferrie, Jiang and Caves](https://doi.org/10.1103/PhysRevA.89.052117)

### Unequal latitudes and charge centering

A complex root $\zeta$ of $Q$ bounds the full-circle mean failure probability at budget $N$ by
$$
1-\bar P_N\ \ge\ \left(\frac{|1+\zeta|}{2\max(1,|\zeta|)}\right)^N.
$$
Indeed for any feasible success operation its diagonal weights form $W(x)=\sum_b w_bx^b$ and the residual polynomial $R(x)=((1+x)/2)^N-Q(x)W(x)$ has nonnegative coefficients and coefficient sum $1-\bar P_N$. Evaluation at $\zeta$ and the triangle inequality give the bound. It also holds below the degree threshold with $W=0$.

For a single active first-harmonic latitude, write $A=\max(t,1-t)$, $c=|1-2t|$. Reflect charge if necessary and use the root $-A/(1-A)$. This gives the exact equal-success law and full-circle optimal expected cost
$$
P_N=1-\left(\frac c{1+c}\right)^N\quad(N\ge1),\qquad
C_{\rm wc}=1+c.
$$
The one-copy diagonal successful filter $\operatorname{diag}(\sqrt{(1-t)/A},\sqrt{t/A})$ produces the target with probability $1/(2A)$, so independent retries attain the formula at every budget and the geometric mean cost $2A$. The upper bound on each finite-stage circle-average success also bounds the circle-average expected stopping cost below by the sum of its lower tail bounds. In particular, the exact cost of a tilted first-harmonic Hopf reading on the known circle is $1+|a\cdot u|$ in this full-circle problem. For active axes this approaches two near a pole, where the target becomes constant and can be prepared for zero copies. The local variance bound $1-(a\cdot u)^2$ tends to zero near that pole.

For a single harmonic $h$ at any latitude, put $A=1-t\ge B=t$ after reflecting charge and define $P_\ell=p_{r+\ell h}$ on one residue path. Its capacities are $A w_\ell+B w_{\ell-1}\le P_\ell$. An optimal allocation is obtained successively from the left, taking $w_{-1}=0$ and $w_\ell=\min((P_\ell-Bw_{\ell-1})/A,P_{\ell+1}/B)$ for every edge. To justify this, increase the first currently unfixed edge to its allowed maximum. The increase $\Delta$ requires reducing the following edge by at most $(B/A)\Delta$ while keeping that edge nonnegative, and all later constraints are relaxed by this reduction. Thus the objective cannot decrease. Induction fixes every edge. This is a finite-budget formula for arbitrary active latitude.

The local variance bound may have a strict gap even when it exceeds the degree threshold. For $t=1/4,h=2$, the exact equal-success probabilities at budgets two, three and four are $1/3,2/3,2/3$. The greedy capacities above give these values. Summing the corresponding initial tails proves $C_{\rm wc}\ge10/3$, whereas the local bound is three. An exact recycling protocol attains cost four. On two inputs use a successful map $D_0\mapsto|0\rangle,D_1\mapsto0,D_2\mapsto|1\rangle/\sqrt3$ and a complementary map $D_0\mapsto0,D_1\mapsto|0\rangle,D_2\mapsto\sqrt{2/3}|1\rangle$. Their squared effects sum to identity. The former produces the required state with probability $1/3$. The latter leaves a first-harmonic state of the same latitude with probability $2/3$. One more fresh input and the CNOT walk step produce the second harmonic or a constant ray, each with probability one half. Reset on the constant outcome. A cycle costs $8/3$ copies in expectation and succeeds with probability $2/3$, giving total mean four.

More generally, set $\mu=\sum_i t_i h_i$ and $\sigma^2=\sum_i t_i(1-t_i)h_i^2$. Full-circle almost-sure stopping admits a stronger averaged lower bound. Let $w_{n,b}$ be the squared coefficient norms of the purified stopping amplitudes at step $n$, so $\sum_{n,b} w_{n,b}=1$ and the circle-average copy cost is $\bar C=\sum_{n,b}n w_{n,b}$. Then
$$
\bar C\ \ge\ 4\sigma^2+4\sum_{n,b} w_{n,b}(b+\mu-n/2)^2
\ \ge\ 4\sigma^2+4\operatorname{dist}(\mu,\tfrac12\mathbb Z)^2.
$$
Use the centered input $e^{-i\theta/2}\psi(\theta)$, whose inner product with its derivative vanishes and whose squared derivative norm is $1/4$. Purify the phase-independent instruments and keep the recorded branches orthogonal. The total squared derivative norm is unchanged by a common isometry and increases by exactly $\Pr_\theta(T>k)/4$ when appending the centered copy on continuing branches. The environment-valued amplitude of a stopped branch at step $n$ factors as $e^{-i\mu\theta}F(z)$ tensored with $g_n(z)e^{i(\mu-n/2)\theta}$, with $g_n$ a vector polynomial of degree at most $n-D$. The centered target has derivative squared norm $\sigma^2$ and zero derivative inner product, so the stopped derivative energy splits into $\sigma^2$ times its probability plus the environment derivative energy. All continuing energy is nonnegative. Integrating the inequality at a finite horizon and using Fourier orthogonality for the environment multiplier gives the first bound after monotone summation in the horizon. Since $b$ and $n$ are integers, its lattice term gives the second. Attainment of $4\sigma^2$ in the full-circle problem requires $\mu\in\tfrac12\mathbb Z$ and each nonzero $w_{n,b}$ to have $b=n/2-\mu$ with $0\le b\le n-D$. These constraints depend on both the charge center and the primitive degree.

## Exact uniform-charge synthesis {#ou-hopf-uniform-charge-synthesis}

`MODEL / ARGUED` For an integer $m\ge1$, define the pure finite-charge target
$$
\eta_m(\theta)=m^{-1/2}\sum_{k=0}^{m-1}e^{ik\theta}|k\rangle,
$$
with mutually orthogonal charge vectors. From the same-occurrence equatorial copies, its exact optimal pointwise expected copy cost on the actual RH support is
$$
\inf\mathbb E_\theta T=\frac{m^2-1}{3}.
$$
There is a single stopped protocol which simultaneously attains every finite-budget uniform-success optimum and this cost. At budget $N$, with $B_N$ binomial $(N,1/2)$, the optimum is
$$
P_N=m\min_{r\bmod m}\Pr(B_N\equiv r\pmod m).
$$
The finite-budget optimum here is for constant success on the actual support or for the full-circle worst case. The pointwise expected-cost conclusion also allows variable success on the actual support.

For the converse, the primitive polynomial argument applies with $D=m-1$ and charge probabilities $q_k=1/m$ for $0\le k\le D$. Every stopped finite success map is exact on the entire circle by the same Laurent-polynomial identity. Each shifted copy of the uniform charge distribution contributes equal mass to every residue modulo $m$. Summing the capacity constraints over one residue gives $P_N\le m\Pr(B_N\equiv r)$ for every $r$. For the expected-cost bound, the overlap deficit in the preceding stopped-fidelity proof is $1-|\langle\eta_m(\theta),\eta_m(\theta+\delta)\rangle|=\tfrac12 V\delta^2+o(\delta^2)$, where the variance of the uniform charge is $V=(m^2-1)/12$. For any finite $N$ the proof gives $s_N(\theta)4V\le\mathbb E_\theta\min(T,N)$. Almost-sure termination at an actual phase gives the stated lower bound.

To attain both bounds, the case $m=1$ uses the known constant state. Otherwise first use $D$ copies. Center the charge at $D/2$ and use the known Dicke basis to obtain the vector with coefficients $\sqrt{r_x}e^{ix\theta}$ for $x=-D/2,-D/2+1,\ldots,D/2$, where $r_x=2^{-D}\binom D{x+D/2}$. The $r_x$ are symmetric and unimodal. On the continuing branch use the unnormalized masses $r_x$ at each subsequent test. Let $a=\min_x r_x$, the common endpoint mass of the interval. A charge-diagonal filter multiplies the coefficient at $x$ by $\sqrt{a/r_x}$ when $r_x>0$ and by zero otherwise. Its successful output has mass $ma$ and the exact uniform-charge ray. The complementary filter leaves masses $r_x-a$, still symmetric and unimodal, with endpoints zero.

On failure append two fresh centered input copies. Compress every total-charge sector to one known vector. Within a sector all amplitudes have the same phase factor $e^{ix\theta}$, and their remaining coefficient vector is known from the preceding diagonal masses. A fixed isometry on the occupied vector of each sector therefore realizes the compression. The resulting masses are the convolution of the residual with the two-copy charge law $(1/4,1/2,1/4)$ at charges $-1,0,1$. They are again supported in the original $m$-site interval and are symmetric unimodal. Indeed a symmetric unimodal nonnegative sequence is a nonnegative sum of centered interval indicators, whose convolutions are symmetric unimodal by their overlap counts. The same test can be repeated. For a normalized conditional continuing state the filter ratios remain the same.

After each test the continuing mass is supported strictly inside the original interval. It is dominated by the mass of the two-copy lazy walk killed at the endpoints, since the filter deletes all endpoint mass and can delete interior mass as well. In any block of $m$ two-copy increments the path of all positive increments exits the interior with probability at least $4^{-m}$. This proves a geometric tail bound for the continuing mass and almost-sure termination.

At a budget $N$ equal to a test time, the active charge distribution misses at least one residue modulo $m$. Between tests, one extra copy enlarges its support to at most $m-1$ consecutive charge sites, again missing a residue. The original binomial charge distribution at $N$ is the sum of this active residual and all earlier success distributions convolved with their unused input charge distributions. This follows inductively from the mass splitting by each charge filter and the independent input convolutions, expressing all charges in the same uncentered $N$-copy lattice. Each successful uniform interval remains uniform modulo $m$ under further convolution. Thus every residue has mass at least $P_N/m$, and a missing active residue has mass exactly $P_N/m$. This is equality in the residue bound at every budget. Below $D$ the input itself misses a residue and success is zero.

Finally track the centered second moment of the active unnormalized masses. The initial $D$ copies contribute $D/4$. Each appended centered copy increases the moment by one quarter times the active probability, since the fresh charge has mean zero and variance $1/4$. Each successful filter removes $V$ times its success probability. Consequently at a test horizon $N$,
$$
\frac14\mathbb E_\theta\min(T,N)=V\Pr_\theta(T\le N)+\sum_x x^2 r_x^{\rm rem}(N),
$$
where $r^{\rm rem}$ is the residual active mass after that test. Its second moment tends to zero by bounded charge support and the geometric mass bound. The limit proves $\mathbb E_\theta T=4V$. All filters and sector compressions use the known masses at the relevant deterministic test index. Only the supplied independent phase copies carry the unknown phase. At powers of two the same mean is also attained by independently producing the binary harmonics $1,2,\ldots,m/2$ and using their binary charge basis, because their squared orders sum to $(m^2-1)/3$.

## Sharp stopped scalar Li estimation {#ou-hopf-stopped-scalar-li}

`MODEL / ARGUED` Keep the same signed full occurrence law $p_o=A/(b^2+\gamma_o^2)$, the Cayley phase $\theta_o$, and same-occurrence independent pure input copies. Processing has no occurrence label or other phase-bearing input. It may return a numerical score after an almost-surely finite number $T$ of copies. Define $C=\mathbb E_p T$, $V=\operatorname{Var}_p(Y)$, and require occurrencewise exactness $\mathbb E[Y\mid o]=d_n(o)/p_o$. For fixed $b,A$ and $n\to\infty$, the optimal order of $CV$ in this scalar class is
$$
\inf CV=\Theta(n^4\log^2 n).
$$
The upper bound is achieved by a bounded numerical score without an unknown arithmetic parameter. The lower bound also allows unbounded scores of finite variance. This class uses direct phase-copy measurements. The one-selected-harmonic native-bit lottery [has its own allocation theorem](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-li-copy-allocation).

### Sequential nested Fourier-prefix tests

Write $F_j(\theta)=|\sum_{k=0}^{j-1}e^{ik\theta}|^2$, $\delta=b^2-1/4$, and $d_j=1-\cos(j\theta)$. The finite Fejér identity gives $d_n(o)/p_o=(F_n(\theta_o)+2\delta d_n(\theta_o))/(2A)$. Let $M=2^m$ be the least power of two at least $n$. In its binary charge basis put $u_n=n^{-1/2}\sum_{j=0}^{n-1}|j\rangle$. For $0\le l\le m$ let $P_l$ denote the orthogonal projector onto the Schmidt support of $u_n$ on the first $l$ low bits, with $P_0=1$ and $P_m=|u_n\rangle\langle u_n|$. For $l<m$, set $k=2^l$ and $r=n\bmod k$. When $r=0$ the support is spanned by the uniform vector on $[0,k)$. Otherwise it is spanned by the two uniform vectors on $[0,r)$ and $[r,k)$, as follows by grouping the low-bit indices under each high-bit block.

At each $l=0,\ldots,m-1$, prepare $\psi(2^l\theta)$ by the exact stopped harmonic walk, append it as the next high bit, and test $P_{l+1}$. A rejection returns $B=0$ and ends the batch immediately. Acceptance of all tests returns $B=1$. Since the supports satisfy $\operatorname{ran}P_{l+1}\subseteq\operatorname{ran}P_l\otimes\mathbb C^2$, the consecutive success projections compose to the last one. Preparing all factors would give the uniform charge state $\eta_M(\theta)$, hence the actual sequential probability is
$$
\Pr(B=1\mid\theta)=|\langle u_n,\eta_M(\theta)\rangle|^2=\frac{F_n(\theta)}{Mn}.
$$
Earlier rejections require no later harmonic preparations. The conditional mean copy count is $C_{\rm main}(\theta)=\sum_{l=0}^{m-1}4^l s_l(\theta)$, where $s_0=1$ and for $1\le l<m$ the survival probability $s_l$ is $F_k/k^2$ when $r=0$, or $F_r/(kr)+F_{k-r}/(k(k-r))$ when $r>0$. This follows by taking the squared overlap with each disjoint uniform interval vector. Fresh independent copies at the same occurrence and the phase-independent mean $4^l$ for the next harmonic give the cost identity by summing over reached stages.

For $\delta=0$, return $Y=Mn B/(2A)$. Then $\mathbb E Y=\lambda_n$, and $V=Mn\lambda_n/(2A)-\lambda_n^2$ by $B^2=B$. When $\delta\ne0$ and $n\ge2$, choose independently of the occurrence a correction branch with probability $q=1/n$. In the main branch return $Y=Mn B/[2A(1-q)]$. In the correction branch prepare $\psi(n\theta)$, measure $X$ and return $Y=2\delta D/(Aq)$, where $D$ is the indicator of a minus result. Retain all outcomes. The conditional mean is exactly $(F_n+2\delta d_n)/(2A)$. With $\mu_j=\mathbb E_pF_j$ and $\nu_n=\mathbb E_p d_n$, the moments and costs are
$$
C=(1-q)\mathbb E_p C_{\rm main}+qn^2,\qquad
V=\frac{Mn\mu_n}{4A^2(1-q)}+\frac{2\delta^2\nu_n}{A^2q}-\lambda_n^2.
$$
For $n=1$ the main score is the known constant $1/(2A)$ and the correction can be added directly using one copy.

The zero count gives $\lambda_j=\Theta(j\log j)$ as $j\to\infty$. For the upper bound, split at height $j$, using $d_j\le\min(2,j^2/[2(\gamma^2+1/4)])$ and count the dyadic shells above $j$. For the lower bound the interval $\gamma\in[j,2j]$ contains $\Theta(j\log j)$ occurrences with $d_j$ bounded below by a positive constant. Since $\mu_j=2A\lambda_j-2\delta\nu_j$ and $\nu_j\le2$, $\mu_j$ has the same order. The survival formulas give $\mathbb E_p s_l=O(\log(2+k)/k)$ and hence $\mathbb E_p C_{\rm main}=O(n\log n)$. At the penultimate prefix at least one interval has length at least $k/2$ with $k=M/2$, proving the matching lower bound. Thus $C=\Theta(n\log n)$ and $V=\Theta(n^3\log n)$ by the literal second moments, since $\lambda_n^2=O(n^2\log^2 n)$. For fixed $n$ the conditional cost is at most $(M^2-1)/3+n^2$ and the numerical score is bounded, so the original full-law moments follow by dominated convergence. There is no change of occurrence weights.

### An expected-copy lower bound on the actual phases

For any allowed stopped scalar procedure, let $C_\theta=\mathbb E_\theta T$ and let $Q_\theta$ be its final score law. The two-phase stopped-fidelity argument used above, retaining the stop/continue flag at every finite horizon, gives for any two actual phases
$$
1-\mathcal F(Q_\theta,Q_\phi)\le (1-|\cos((\theta-\phi)/2)|)\sqrt{C_\theta C_\phi}.
$$
Indeed sum the fidelity deficit allocated to the continuing branches, bounded at step $k$ by $(1-|\cos((\theta-\phi)/2)|)\sqrt{\Pr_\theta(T>k)\Pr_\phi(T>k)}$. The common processing increases fidelity. Then use Cauchy–Schwarz on the tail sums. As $N\to\infty$, the stopped subprobability laws increase to the terminal score laws and the continuing mass tends to zero at both phases, so their flagged fidelities converge to the displayed classical fidelity.

Put $S_\theta=\mathbb E_\theta[(Y-\lambda_n)^2]$. For densities $a,b$ of the two score laws relative to a common dominating measure, write their mean difference as the integral of $(y-\lambda_n)(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)$. Cauchy–Schwarz and $(\sqrt a+\sqrt b)^2\le2(a+b)$ give
$$
|f_n(\theta)-f_n(\phi)|^2\le4(S_\theta+S_\phi)(1-\mathcal F(Q_\theta,Q_\phi)),
$$
where $f_n=d_n/p_o$ on the actual support.

Choose the two groups of positive actual phases $n\theta\in[1/2,1]$ and $n\phi\in[2\pi-1/4,2\pi+1/4]$. The zero count and the inverse-square original weights give each group mass $\Theta(\log n/n)$, using $\gamma=1/[2\tan(\theta/2)]$. Write $m_n$ for the smaller mass. Uniformly on those fixed intervals, $F_n(x/n)/n^2\to(\sin(x/2)/(x/2))^2$. These limiting ranges are separated by a positive gap, and the bounded correction $2\delta d_n$ does not affect that separation. Thus any two occurrences from opposite groups have $|f_n(\theta)-f_n(\phi)|\ge c n^2$ for some $c>0$ and all large $n$, while $|\theta-\phi|\le7/n$. By Markov's inequality each group contains an occurrence with both $C_\theta\le4C/m_n$ and $S_\theta\le4V/m_n$, since the two bad sets have total mass at most $m_n/2$. Substituting these two occurrences into the inequalities above and using $1-\cos(x/2)\le x^2/8$ gives
$$
c^2 n^4\le\frac{784 CV}{m_n^2 n^2}.
$$
Since $m_n=\Theta(\log n/n)$, this proves the claimed lower order. It uses only actual phase pairs and the stipulated occurrencewise score means. The construction and converse account for supplied-copy counts, while the processing apparatus, phase source preparation and its physical time are separate resources. For independently supplied complete batches the mean has variance $V/L$ for $L$ batches. At fixed RMS tolerance the leading expected copy order is therefore $O(n^4\log^2 n)$ with the stated estimator.

## Exact phase recovery through ordered coordinate projections {#ou-native-ordered-code-projections}

`MODEL / ARGUED` Let $Jv=(v,v)/\sqrt2$ embed the phase-bearing two-dimensional code in the quaternion coordinate order $(w,x,y,z)$. The actual signed critical-line source can be represented in this code by $v_\gamma=(s,\gamma)/\sqrt{s^2+\gamma^2}$, with $s=1/2$. The fixed unitary $2^{-1/2}\begin{pmatrix}-i&1\\i&1\end{pmatrix}$ maps $v_\gamma$ to the Cayley phase state up to the scalar $(\gamma-is)/\sqrt{\gamma^2+s^2}$. The phase family has infinitely many distinct rays. The promised input can therefore be either supplied in this code or obtained by a fixed unitary encoding of the supplied phase state.

A specified contraction $A$ on the physical amplitude space, including a sequence of selected projectors and fixed gates, permits exact heralded restoration of the original code state with maximum total probability
$$
p_{\rm rec}=\lambda_{\min}(J^\dagger A^\dagger AJ).
$$
For every recovery Kraus operator $K_\nu$ with its output expressed in code coordinates, purity requires $K_\nu AJ$ to send every promised line into itself. A nonscalar two-dimensional matrix has at most two eigenlines, so $K_\nu AJ=c_\nu I$ and the total success is constant $p=\sum_\nu |c_\nu|^2$. Trace-nonincreasingness gives $pI\preceq J^\dagger A^\dagger AJ$. If the latter is positive definite, the filter $\sqrt{p_{\rm rec}}(AJ)^+$, with the Moore–Penrose inverse, attains the bound. If it is singular, no nonzero exact success is possible. For a recorded instrument $(A_r)_r$ the corresponding total optimum is $\sum_r\lambda_{\min}(J^\dagger A_r^\dagger A_rJ)$, attained by its separate recovery filters. In particular a binary projective measurement after a known unitary $G$ has total recovery probability $1-(\lambda_{\max}(M)-\lambda_{\min}(M))$, where $M=J^\dagger G^\dagger PGJ$ is the first compressed effect.

Use the [64 bilateral native rotors](../../quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) $G(q)=Lq\bar R$, with left signs $\alpha$ and right signs $\beta$, each in $\{\pm1\}^3$. Here let $P=\operatorname{diag}(I_2,0_2)$ and $Q=JJ^\dagger=\tfrac12\begin{pmatrix}I&I\\I&I\end{pmatrix}$. Each is an orthogonal projector. Their two-outcome measurements retain either the range or the complementary range. Over the 64 known addresses the compressed effects have the exact distribution
$$
\begin{array}{c|c|c}
\text{first projector}&\text{compressed effect}&\text{number of addresses}\\ \hline
P&I/2&32\\
P& (I\pm X)/2,\ (I\pm Z)/2&8\ \text{each}\\
Q& (I\pm X)/2,\ (I\pm Z)/2&16\ \text{each}
\end{array}
$$
with $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $Z=\operatorname{diag}(1,-1)$. The scalar $P$ class is exactly $\beta_1\beta_2\beta_3=+1$. An integer replay is as follows. For the two code columns take $j_0=(1,0,1,0)$ and $j_1=(0,1,0,1)$. For each of the eight left and eight right triples form the columns of the integer matrix $C$ by multiplying the quaternions
$$
C_j=\tfrac14(1,\alpha_1,\alpha_2,\alpha_3)\,j_j\,(1,-\beta_1,-\beta_2,-\beta_3).
$$
They give $GJ=C/\sqrt2$. Write the first two rows as $U$ and the last two as $V$. The two compressed effects are $U^\top U/2$ and $(U+V)^\top(U+V)/4$. Substitution of the sign triples gives the displayed table. On the scalar $P$ class, $U,V$ are signed permutation matrices and $U^\top V$ is one of $X,-X,Z,-Z$, each at eight addresses.

With both outcome records retained, the first $P$ measurement preserves the phase deterministically on the 32 scalar addresses and has zero exact recovery probability on the remaining ones. A further $Q$ measurement still permits deterministic restoration on the scalar class. Its four recorded branches are scaled isometries of probability $1/4$, because $P$ and its complement each meet the two $Q$ ranges by the same squared overlap $1/2$. If $Q$ is measured first, every recorded branch has rank at most one by the table, so a later $P$ readout cannot restore the pure phase at any of the 64 addresses.

Even in the scalar class, if one measures $P$ first and erases its outcome before the second measurement, exact restoration from the two measured projections has probability zero. With the second $Q$ outcome retained, the two erased histories share the same output plane. In its natural coordinates their two Kraus matrices are $U/2$ and $V/2$ up to a sign. The matrices are invertible and $U^\top V$ is a nonscalar Pauli matrix. Purity of an exact recovered state on the infinitely many distinct input lines forces any successful recovery Kraus $K$ to satisfy $KU=cI$ and $KV=dI$. If one scalar is nonzero then $K$ is invertible and $V$ is proportional to $U$, contradicting the table. If both vanish then so does $K$ on this output plane. This conclusion applies to both second outcomes. The erased channel on each good address can equivalently be decoded to the dephasing map $\rho\mapsto(\rho+W\rho W^\dagger)/2$, $W=U^\top V$. It retains the observable along its Pauli axis while losing the perpendicular Bloch components.

The known circle $q_a(\theta)=\cos(\theta/2)+a\sin(\theta/2)$ has heap continuation $[q_a(\theta),1,q_a(\theta)]=q_a(2\theta)$. Under the pure-copy interpretation, retaining both first- and second-harmonic states needs at least three copies, has exact first-threshold success $1/2$, and has optimal mean cost five. These follow from the [joint harmonic theorem](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics). The phase recovery calculation identifies the projected preparation conditions under which that theorem can be applied after a native gate and the costs of its rejected source preparations.

### Optimal recovery along a minimal arc of code planes {#ou-native-code-plane-arc-optimality}

Let $E_0,F$ be equally dimensional subspaces, with largest principal angle $\Theta\in[0,\pi/2]$. Require exact recovery on all of a two-dimensional code's promised rays as above, or on all rays in the higher-dimensional version. Among sequences of $m\ge1$ selected orthogonal projections with last range $F$, with no intervening unitary transport, the greatest uniform probability of exact recovery of the original pure code is
$$
p_m=\cos^{2m}(\Theta/m).
$$
For the upper bound choose a unit principal vector in $E_0$ at angle $\Theta$ from $F$. Normalize its successive projection images, or assign success zero if an image vanishes. If the angles between successive normalized vectors are $\alpha_j=\arccos\|P_jx_{j-1}\|$, their sum is at least $\Theta$ by the projective angular triangle inequality. The squared norm of the projected vector is $\prod_j\cos^2\alpha_j$, at most $\cos^{2m}(\Theta/m)$ by concavity of $\log\cos$ and its monotonicity. This bounds the worst squared norm and thus the uniform exact recovery probability. To attain it, choose principal vectors of the two subspaces with angles $\theta_i$, and interpolate on their mutually orthogonal principal planes at fractions $j/m$ along the short arcs. Each successive projection multiplies the $i$th transported coordinate by $\cos(\theta_i/m)$. The final Gram eigenvalues are $\cos^{2m}(\theta_i/m)$ and their minimum attains the bound. Zero angles use a fixed common vector, and the case $m=1,\Theta=\pi/2$ has zero success.

Here all 64 $GE_0$ with $E_0=\operatorname{ran}J$ have largest angle $\pi/2$ from $E_0$, by the rank-one $Q$ table. With last range $E_0$, two selected projections therefore have optimum $1/4$. The specified $P,Q$ achieves this for the 32 scalar addresses. The other 32 require a different intermediate plane for equality, which the principal-plane construction supplies if the projector can be freely chosen. This is a sharp projection-transport extension of the orthogonal-endpoint circular midpoint calculation. More generally each switch between a $P$-type outcome and a $Q$-type outcome multiplies the prefix Gram by $1/2$; adjacent identical outcomes leave it unchanged and opposite outcomes of the same type annihilate it. The first measurement thus determines the rank of any nonzero such path.
