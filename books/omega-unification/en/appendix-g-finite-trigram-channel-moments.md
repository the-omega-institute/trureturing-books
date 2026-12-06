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
