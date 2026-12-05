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

`MODEL / ARGUED` Use one hidden parity pair, a uniform initial gate in its sixteen-member block, and one independent native reversal reset $P$ between every two successive ordinary channel calls. The [two-call optimum](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk) is $2/5$ for the joint decision. Write $J_n$ for the maximum equal-prior probability of guessing both bits with $n$ calls, allowing arbitrary coherent memories and adaptive controls. Then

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

## Repeated parity decisions on disjoint pairs of payloads {#ou-native-disjoint-pair-recovery}

`MODEL / ARGUED` Keep a uniform hidden parity pair fixed and start uniformly within its native block. Between every consecutive gate call apply one independent native reversal reset $P=(I+K\otimes K)/10$ as in [the two-query risk theorem](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk). Use $2m$ calls, grouping calls $(1,2),(3,4),\ldots,(2m-1,2m)$ into disjoint pairs. For each pair use the real two-payload input $\operatorname{vec}(K_{i,i})/2$ and the sixteen coordinate-ray measurement of that theorem. Conditional on the parity block, its output law is uniform on a set of ten ray pairs. Each successive pair has this same law conditional on the past, since the distribution of the displaced rays under the reset is independent of the initial gate label in the block. Hence the $m$ outcomes are independent conditional on the hidden bits.

For bits $s,t$, let $a_s,b_t$ denote the two target rays, using $j$ for $+1$ and $k$ for $-1$. The ten-point support $A_{st}$ consists of $(a_s,b_t)$ and all nine pairs with both coordinates different from their targets. Any two distinct supports intersect in six points. If just one bit differs, there are three nontarget values on the unchanged side and two rays differing from both targets on the changed side. If both bits differ, two points use the two respective target pairs and four points avoid both targets on both sides. The intersection of any three supports has four points, exactly the pairs of rays in $\{1,i\}^2$, which also form the fourfold intersection. Indeed if three blocks are selected, one of their left bits occurs twice while the two relevant right bits differ. A ray in the repeated left target would then require two different right targets. A ray in the other left target would require a right target in its own block but avoid both right targets in the other two. Both are impossible. A neutral left ray forces the right ray to be neutral too.

For this prescribed measurement, every compatible hypothesis has the same likelihood $10^{-m}$, so the Bayes-optimal rule selects any compatible block. Its success probability follows by inclusion-exclusion on the four product supports $A_{st}^m$:

$$
S_m=1-\frac32\left(\frac35\right)^m+\frac34\left(\frac25\right)^m.
$$

Uniform tie breaking gives the same success probability in every block by target relabeling symmetry, so it also attains the worst-block optimum for these prescribed observations. This is a lower bound for arbitrary $2m$-call strategies and tends to one. For example four calls give success $29/50$. The fixed two-payload construction with the other factor marking stay or change similarly gives a chosen-bit experiment. Under the two bit values the two ten-point supports have intersection six points, because the unchanged branch resolves the bit exactly while each changed-branch nonidentity marker allows two neutral left rays shared by both bits. Its optimal success after $m$ pairs is $1-\tfrac12(3/5)^m$. Both paired strategies have error of order $(3/5)^m$.
