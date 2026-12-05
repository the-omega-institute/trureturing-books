# TFT Rotation Axes, Parity Retention, and Complete-Call Risk {#ou-tft-rotation-parity}

`MODEL / ARGUED` The [coordinate-axis TFT parity readout](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity) transfers the entire hidden product of three signs into one directed spherical reading. What is lost when the three known axes and angles change, and which configurations retain all parity information? The largest singular value of three cross-product operators answers both questions. We first prove the one-call optimum and the exact perfection criterion for arbitrary axes and angles. At quarter turns, we then reduce every adaptive complete-call experiment exactly to independent four-letter sampling, obtaining its finite risk and local asymptotic constant. These are written derivations within the stated model, not formalized in this book.

Three fixed frequencies sampled at a common weighted prime give a source of parity signs. For the symmetric hypotheses below, use the same source under both hypotheses and flip a fixed sign under the second. A fresh uniform even sign mask prepares the required conditional law and preserves the product. The directed quarter-turn read with gain one recovers this product. [The prime-weighted three-sign law](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity)

## Hidden Resources, Rotation Order, and Directed Readout {#ou-tft-rotation-model}

Fix known unit axes $a,b,c\in\mathbb R^3$ and nonnegative $SO(3)$ rotation angles $\alpha,\beta,\gamma$. The unit-quaternion slots are

$$
X=\cos(\alpha/2)+\epsilon_1 a\sin(\alpha/2),\quad
Y=\cos(\beta/2)+\epsilon_2 b\sin(\beta/2),\quad
Z=\cos(\gamma/2)+\epsilon_3 c\sin(\gamma/2).
$$

Identify the axes with imaginary quaternions. The fixed word $XY^{-1}Z$ acts by $v\mapsto XY^{-1}Zv\overline{XY^{-1}Z}$, so its chronology is the $c$ rotation, inverse $b$ rotation, then $a$ rotation. The hidden hypothesis $h\in\{\pm1\}$ stays fixed across calls. Each call independently redraws a latent parity $\tau=\epsilon_1\epsilon_2\epsilon_3$ with $\mathbb E_h\tau=h\mu$, where $0\le\mu\le1$ is known; a negative original mean is first removed by a known sign relabeling. Conditional on $\tau$, the four compatible sign triples are uniform, with fresh masks on every call.

A complete call supplies the ordinary random-unitary qubit channel of this fresh triple. Controls, masks, latent parity, and any calibration label are hidden. Arbitrary ancillary systems, known operations, and adaptive choices are allowed between calls; there is no access between slots or coherent controlled access to the random unitary. Probe and analyzer may be calibrated separately, and known pre- and post-rotations are allowed. Observation of at most two original slots follows the [earlier two-slot access contract](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity): every sign pair is uniform, and the entire transcript of classical adaptive selection is independent of $h$. Repeating such observations across independent fresh triples remains uninformative.

Write $J_uv=u\times v$ and define the even part of Rodrigues' formula by

$$
A_u(\theta)=\cos\theta\,I+(1-\cos\theta)uu^{\mathsf T},\qquad
R_u(\epsilon\theta)=A_u(\theta)+\epsilon\sin\theta\,J_u.
$$

Below, $A_a,A_b,A_c$ use their respective angles. Conditional on $\tau$, every single-sign and two-sign product has mean zero; only the three-sign product survives. The conditional and hypothesis-averaged Bloch matrices are therefore

$$
\begin{aligned}
B_\tau&=A_aA_bA_c-\tau qK,\qquad
B_h=A_aA_bA_c-h\mu qK,\\
q&=\sin\alpha\sin\beta\sin\gamma,\qquad K=J_aJ_bJ_c.
\end{aligned}
$$

For unit input $v$ and directed unit analyzer $m$, the binary measurement has mean $m\cdot A_aA_bA_cv-h\mu q\,m\cdot Kv$. The two hypothesis means are separated by $2\mu|q\,m\cdot Kv|$. Reporting an unoriented line can identify opposite outputs; retaining direction is part of the readout contract.

## Singular Values of Three Cross Products {#ou-tft-rotation-singular-values}

Set

$$
r=a\cdot b,\qquad s=b\cdot c,\qquad z=a\cdot c,\qquad d=rs.
$$

The identity $J_bJ_c=cb^{\mathsf T}-sI$ gives

$$
K=(a\times c)b^{\mathsf T}-sJ_a,\qquad
L:=\|K\|_F^2=1-z^2+2rsz.
$$

Indeed, $\|J_a\|_F^2=2$, the squared norm of the rank-one term is $1-z^2$, and its cross term uses
$\langle(a\times c)b^{\mathsf T},J_a\rangle_F=(a\times c)\cdot(a\times b)=s-rz$.
The squared norm is consequently $1-z^2+2s^2-2s(s-rz)$, as claimed.

For any unit $u$, an oriented orthonormal basis represents $J_u$ as a planar quarter turn with a zero direction, giving $\operatorname{adj}(J_u)=uu^{\mathsf T}$. Adjugates multiply in reverse order, so

$$
\operatorname{adj}K=(cc^{\mathsf T})(bb^{\mathsf T})(aa^{\mathsf T})=d\,ca^{\mathsf T}.
$$

The rank of $K$ is at most two. If its singular values are $\sigma_1\ge\sigma_2\ge\sigma_3=0$, taking adjugates in a singular value decomposition shows that the sole potentially nonzero singular value of its adjugate is $\sigma_1\sigma_2$. Thus $\sigma_1\sigma_2=\|\operatorname{adj}K\|_F=|d|$; both sides vanish below rank two. Together with $\sigma_1^2+\sigma_2^2=L$, this gives

$$
\lambda_\pm:=\sigma_{1,2}^2
=\frac{L\pm\sqrt{L^2-4d^2}}2,\qquad
\lambda^2-L\lambda+d^2=0.
$$

The real singular values establish that the discriminant is nonnegative. Zero rank, rank one, repeated roots, and parallel axes are included without division by $d$ or $\sigma_2$.

## Exact One-Call Optimum {#ou-tft-rotation-one-call}

Define the geometric gain

$$
G=|q|\sqrt{\lambda_+}\in[0,1].
$$

Every $J_u$ is a Euclidean contraction, so $\lambda_+\le1$. The optimal one-call success probability for equal-prior discrimination of $h=\pm1$ is exactly

$$
P_{\mathrm{succ},1}^*=\frac{1+\mu G}{2}.
$$

To prove the upper bound with arbitrary ancillary systems, let $\Delta=\mathcal E_+-\mathcal E_-$. It vanishes on the identity and has Bloch part $-2\mu qK$. Rank at most two allows the orientation signs of a singular value decomposition to be absorbed into its diagonal entries. Known pre- and post-unitary rotations therefore reduce it to $\operatorname{diag}(D_1,D_2,0)$, with $|D_1|=2\mu G\ge|D_2|$. Its coefficients in the Pauli conjugation channels $\mathcal U_I,\mathcal U_X,\mathcal U_Y,\mathcal U_Z$ are respectively

$$
\frac{D_1+D_2}{4},\quad
\frac{D_1-D_2}{4},\quad
\frac{-D_1+D_2}{4},\quad
\frac{-D_1-D_2}{4}.
$$

Their sum is zero and the sum of their absolute values is
$\tfrac12(|D_1+D_2|+|D_1-D_2|)=|D_1|$.
Each unitary channel has diamond norm one, giving $\|\Delta\|_\diamond\le2\mu G$. Conversely, prepare the pure Bloch state along a unit top right singular vector of $K$, analyze along the corresponding left singular direction, and label outcomes using the known sign of $q$. The two output states have trace-norm distance $2\mu G$, attaining the bound. The equal-prior binary state discrimination formula gives the stated success probability. No ancilla is needed.

When $\mu=0$ or $G=0$, the two channels coincide. If $q=0$, the parity term vanishes even when individual slots remain random. If $K=0$, all its singular values vanish. For prescribed, unoptimized $v,m$, the success probability is $(1+\mu|q\,m\cdot Kv|)/2$; separate calibration of probe and analyzer is what permits the optimum $G$.

## Entire Parity Information and Two Actual Right Joins {#ou-tft-rotation-perfection}

The gain has the exact characterization

$$
\begin{aligned}
G=1
\quad\Longleftrightarrow\quad&
|\sin\alpha|=|\sin\beta|=|\sin\gamma|=1
\ \text{and}\ z=d\\
\quad\Longleftrightarrow\quad&
|\sin\alpha|=|\sin\beta|=|\sin\gamma|=1
\ \text{and}\ (a-rb)\cdot(c-sb)=0.
\end{aligned}
$$

Each factor is at most one, and the polynomial for the squared singular values evaluated at one is

$$
1-L+d^2=(z-d)^2.
$$

Hence $\lambda_+=1$ exactly when $z=d$. The second equivalence uses the projected inner product $z-rs$ and includes a zero projection. Applying the one-call argument to the conditional channels $\tau=\pm1$ amounts to setting $\mu=1$: they are perfectly distinguishable exactly when $G=1$. This is the geometric criterion for retaining the entire latent parity. For the actual hypotheses $h$, success also depends on the input bias $\mu$; at $\mu=0$ the hypotheses carry no information.

When $G=1$, take a unit probe attaining $\|Kv\|=1$. All three successive cross products must preserve norm, so each step's input is perpendicular to its axis. Represent each slot by its principal signed $\pm\pi/2$ rotation. The actual path on the unit sphere then consists of three minor great-circle arcs of length $\pi/2$, each on the great circle perpendicular to its axis. An angle with additional full turns has the same ordinary-channel endpoint as its principal representative; the minor-arc statement uses that representative and does not describe the extra traversal.

Let $v_1,v_2$ be the actual intermediate endpoints and put
$\xi_c=\epsilon_3\sin\gamma$, $\xi_b=-\epsilon_2\sin\beta$, $\xi_a=\epsilon_1\sin\alpha$, all in $\{\pm1\}$.
At $v_1$, the incoming and outgoing unit tangents are $\xi_c c\times v_1$ and $\xi_b b\times v_1$; at $v_2$, they are $\xi_b b\times v_2$ and $\xi_a a\times v_2$. Since the relevant axes are perpendicular to each endpoint, the identity

$$
(u\times v)\cdot(w\times v)=u\cdot w
\qquad(\|v\|=1,\ u\cdot v=w\cdot v=0)
$$

gives absolute tangent inner products $|s|,|r|$ at the two joins. Thus both joins of this perfect path are right exactly when $r=s=0$; perfection then gives $z=rs=0$, so the axes are pairwise orthogonal. Exactly one right join occurs when exactly one of $r,s$ vanishes. Projected orthogonality also permits perfection with neither join right. For example,

$$
a=\frac{i+j}{\sqrt2},\qquad b=j,\qquad c=\frac{j+k}{\sqrt2},\qquad
r=s=\frac1{\sqrt2},\quad z=d=\frac12.
$$

At quarter turns, $G=1$, although both absolute tangent inner products are $1/\sqrt2$. Projected orthogonality and one or two actual right joins therefore have distinct meanings. These path statements use the fixed unit-sphere model; [actual geodesic right joins in the induced metric](appendix-a-induced-geodesic-orthogonal-clocks.md) have separate metric and path hypotheses. Arbitrary real axes also need not belong to the alphabet of the [six-rule coordinate-axis controller](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity).

### Native acute joins and midpoint fidelity {#ou-native-acute-joins-midpoint-fidelity}

`MODEL` On the signed unit quaternion sphere $S^3$ with its round metric, use one native gate per leg and follow the unique shortest great-circle arc between its endpoints. Require the signed overlap to lie in $(0,1)$. Let $G_{ab}(q)=h_aq\bar h_b/4$, where $h_a=(1,\pm1,\pm1,\pm1)$ and the final three signs are ordered lexicographically using $+,-$, with indices $0,\ldots,7$. The join angle at $B$ is the angle between the tangent rays pointing toward the preceding and following endpoints $A,C$. [Native bilateral gate convention in §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/922710c051722190bc2a6c31150f900aed569464/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

`ARGUED` When the two consecutive overlaps equal $c$, the tangent rays are represented by $A-cB$ and $C-cB$, each with squared norm $1-c^2$. The join cosine is therefore $(A\cdot C-c^2)/(1-c^2)$. The vertices reachable from $1$ are exactly the $24$ Hurwitz units. The eight signed coordinate units and sixteen half-integer units have pairwise inner products in $\{-1,-1/2,0,1/2,1\}$, so every acute leg has $c=1/2$ and length $\pi/3$. Two legs have total length $2\pi/3$, too short to reach the antipode of the start. The join cosine $(4A\cdot C-1)/3$ lies in $\{-1,-1/3,1/3,1\}$, and the angle differs from a right angle by at least $\arcsin(1/3)$. The main text's projective experiment also allows zero-overlap legs, which include right joins within a single orthonormal basis. [Identity-seed closure replay](#ou-native-identity-closure) · [Hurwitz-ray joins in the main text](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-clock-native-ray-corners)

<a id="ou-native-identity-closure"></a>

`CERT / NUM` On the integer scale $X=2q$, let $F_{ab}(X)=h_aX\bar h_b/4$. Start both reachable sets at $U_0=V_0=\{(2,0,0,0)\}$. The all-gate set after exactly $d+1$ steps is $U_{d+1}=\{F_{ab}(X):X\in U_d,\ 0\le a,b<8\}$ with unrestricted consecutive overlap. The set after exactly $d+1$ acute legs is $V_{d+1}=\{F_{ab}(X):X\in V_d,\ 0\le a,b<8,\ X\cdot F_{ab}(X)=2\}$. Both recurrences deduplicate by the full signed coordinates.

| Exact gate count $d$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| All gates, $U_d$ | 1 | 23 | 24 | 24 | 24 |
| Acute legs, $V_d$ | 1 | 8 | 23 | 24 | 24 |

For a budget of at most $d$ steps, take the union of layers zero through $d$. The all-gate counts are the same. The acute counts are $1,9,23,24,24$, since the one-step budget includes the seed. The equalities $U_2=U_3$ and $V_3=V_4$ give the two closures. Both consist of the eight signed coordinate vectors $\pm2e_i$ and the sixteen $(\pm1,\pm1,\pm1,\pm1)$, with $e_i$ the standard coordinate basis. To replay each layer, use the integer gate function in the linked certificate in the recurrences above. [Integer gate function and 24-state closure check](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`CERT / NUM` With $A=1$, among the $64^2$ ordered gate pairs exactly $576$ give two acute legs. The cosines $-1,-1/3,1/3,1$ occur $72,216,216,72$ times, respectively. The counts retain distinct gate addresses even when they have the same output. Both cosines closest to $0$ occur, so the gap is attained on both sides of a right angle. [Exact counts for two acute legs](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`MODEL` The cosine observer receives a single real report. The true value is known to be either a join cosine from this identity-seed acute model or the cosine $0$ of an exact right angle. The report adds an unknown error of absolute value at most $\varepsilon$ to the true value, with $\varepsilon\ge0$.

`ARGUED` Correct classification of every allowed report in the two classes is possible exactly when $\varepsilon<1/6$. The smallest distance across classes is $1/3$, so the closed intervals of radius $\varepsilon$ must be disjoint. At equality, either true cosine $0$ or $1/3$ can yield the report $1/6$. [Cosine gap and closed-error criterion](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`MODEL` Use the same gate table with fixed seed $p=(-1,2,2,0)/3$, signed overlap $2/3$ per leg, and shared positive constant arc speed $v$. A route is projectively simple when no two of its vertices are equal or antipodal. The endpoint and clock observer records only the signed start and finish and the duration of each leg, hence also the total time. Compare routes with a common signed endpoint. The two-gate right-join example from this seed resets the join vertex to $1$ and transports the gate table with the vertices to replay both legs. [Denominator-three right join and frame change in Appendix G](appendix-g-octant-gate-area.md#chart-resets-and-transport-in-the-parent-sphere) · [Replay for the two gates and the reset](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380699134)

`CERT / NUM` Each coordinate tuple in the table is $X_j=6q_j$. The first route uses gates $(2,7),(2,2),(2,2),(6,0)$ in order, and the second uses $(2,7),(6,6),(4,2),(4,2)$. The five projective vertices are distinct within each route. [Gate words, vertices, and integer replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

| Vertex index $j$ | One right join | Two right joins |
| --- | --- | --- |
| 0 | $(-2,4,4,0)$ | $(-2,4,4,0)$ |
| 1 | $(-4,0,4,-2)$ | $(-4,0,4,-2)$ |
| 2 | $(-4,-4,2,0)$ | $(-4,2,0,-4)$ |
| 3 | $(-4,-2,0,-4)$ | $(0,4,2,-4)$ |
| 4 | $(-2,0,4,-4)$ | $(-2,0,4,-4)$ |

`ARGUED` Consecutive integer dot products in the table are all $24$, so each leg lasts $\arccos(2/3)/v$. Both routes share signed endpoints and total time $4\arccos(2/3)/v$, giving identical endpoint and clock reports. The two lists of dot products across the joins are $(0,24,16)$ and $(16,16,24)$. The tangent projection formula yields join cosines $(-4/5,2/5,0)$ and $(0,0,2/5)$. Thus the same report is compatible with both right-join counts. A spherical isometry preserves each join angle, so no isometry carries the first timed route to the second. [Exact dot products for the four-leg witness](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

`CERT / NUM` At each vertex, apply all 64 gates, deduplicate by signed output, and keep the edges with consecutive integer dot product $24$. Extend each path after discarding previously visited vertices and their negatives. For each signed endpoint, record each path's number of right joins by counting dot products equal to $16$ across joins. At depths $1,2,3,4$ the path counts are $8,56,384,2600$, the signed endpoint counts are $8,43,89,94$, and the numbers of endpoints admitting both exactly one and exactly two right joins are $0,0,0,42$. Among all signed endpoints, four is the first depth with such a pair for this seed, gate table, overlap, and projective simplicity constraint. With revisits allowed, three legs already give $512$ paths ending at $90$ signed vertices, of which $8$ admit both types of path. [Enumeration by depth under both revisit rules](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

`MODEL` The midpoint observer knows the preparation is one of the two fixed routes in the table. At the end of the second leg, $t=2\arccos(2/3)/v$, use the known start $p$ as reference. Report only the squared fidelity $\kappa=|p\cdot q_2|^2$ plus an unknown error of absolute value at most $\varepsilon$, with $\varepsilon\ge0$.

`ARGUED` For the two routes in the table, $p\cdot q_2$ is $0$ and $4/9$, respectively, giving true fidelities $0$ and $16/81$. The report intervals $[-\varepsilon,\varepsilon]$ and $[16/81-\varepsilon,16/81+\varepsilon]$ are disjoint exactly when $\varepsilon<8/81$. In that range, $8/81$ is a separating threshold. At equality, either route can yield $8/81$. The guarantee covers the two displayed preparations and every error allowed for either. [Exact rational midpoint replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

## The Complete-Call Experiment at Quarter Turns {#ou-tft-rotation-pauli-experiment}

Now fix $\alpha=\beta=\gamma=\pi/2$. Then $A_u=uu^{\mathsf T}$, so

$$
B_h=d\,ac^{\mathsf T}-h\mu K,\qquad Kc=0,\qquad a^{\mathsf T}K=0.
$$

Choose independent oriented input and output frames with third axes $c$ and $a$, respectively. The operator $K$ acts only between their transverse planes. Its oriented transverse determinant is $d$ by $\operatorname{adj}K=dca^{\mathsf T}$, and that of $-K$ is also $d$. A proper in-plane singular value decomposition therefore reduces $-K$ to $\operatorname{diag}(k_1,k_2)$, where

$$
k_1=\sqrt{\lambda_+},\qquad k_1k_2=d,\qquad |k_2|=\sqrt{\lambda_-}.
$$

Take $k_2=d/k_1$ when $k_1>0$; when $k_1=0$, both are zero. These known frame corrections are independent of $h$ and turn the channel into the Bloch diagonal matrix $\operatorname{diag}(h\mu k_1,h\mu k_2,d)$. This is a Pauli channel with respective letter probabilities

$$
\begin{aligned}
p_h(I)&=\frac{1+d+h\mu(k_1+k_2)}4,&
p_h(X)&=\frac{1-d+h\mu(k_1-k_2)}4,\\
p_h(Y)&=\frac{1-d-h\mu(k_1-k_2)}4,&
p_h(Z)&=\frac{1+d-h\mu(k_1+k_2)}4.
\end{aligned}
$$

These probabilities are nonnegative because they represent the original random-unitary channel. Directly, $|k_2|\le k_1\le1$, $|d|\le1$, and

$$
(1\pm d)^2-(k_1\pm k_2)^2=(1-k_1^2)(1-k_2^2)\ge0,
\qquad |k_1\pm k_2|\le1\pm d.
$$

Given one letter with law $p_h$, apply its Pauli conjugation and undo the known frame changes. This simulates one original call on arbitrary inputs and ancillary systems. Conversely, send half of a Bell pair through the corrected channel and measure the corrected output jointly with the retained half in the Bell basis. The four Pauli letters produce four orthogonal Bell states, extracting exactly that letter. The correction includes both the input pre-rotation and output post-rotation, each independent of $h$.

Sequentially replacing at most $n$ fresh calls by independent letters makes any adaptive protocol a hypothesis-independent post-processing of $p_h^{\otimes n}$; pad unused calls with unused letters. Repeated Bell extraction gives the reverse simulation. Thus with arbitrary ancillas, known intermediate operations, and adaptive strategies, the exact optimal equal-prior finite risk is

$$
R_n^*=\frac12\sum_{w\in\{I,X,Y,Z\}^n}
\min\!\left\{\prod_{\ell=1}^n p_+(w_\ell),
\prod_{\ell=1}^n p_-(w_\ell)\right\},\qquad R_0^*=\frac12.
$$

Common simulation and environment extraction use the environment-parametrized and environment-seizable structure of Mark M. Wilde, Mario Berta, Christoph Hirche, and Eneet Kaur, *Amortized Channel Divergence for Asymptotic Quantum Channel Discrimination* (2020, [arXiv:1808.01498v2, Section VII.2, (239)–(240) and Definition 36](https://arxiv.org/html/1808.01498v2#S7.SS2)). Here the environment is the four-letter Pauli record; the common simulator and Bell extraction above directly prove the two-way finite-experiment equivalence. The earlier [parity-bit simulation and extraction](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity) is its coordinate-axis special case.

## Tags, Finite-Risk Bounds, and Boundary Cases {#ou-tft-rotation-risk-boundaries}

Group $I,Z$ under tag $+$ and $X,Y$ under tag $-$; within each group, give the letters in that order signs $t=+1,-1$. The tag probabilities and conditional sign means are

$$
w_\pm=\frac{1\pm d}{2},\qquad
\mathbb E_h[t\mid J=\pm]=h\mu g_\pm,\qquad
g_\pm=\frac{k_1\pm k_2}{1\pm d}.
$$

Define $g_\pm$ only when $w_\pm>0$ and omit zero-weight groups from every sum. The tag is independent of $h$, and $|g_\pm|\le1$. An explicit finite-risk bound follows from the single-letter affinity

$$
A(\mu)=\sum_{J:w_J>0} w_J\sqrt{1-\mu^2g_J^2}.
$$

The affinity of independent samples is $A(\mu)^n$. For the two product laws, use $\min(P,Q)\le\sqrt{PQ}$ termwise and Cauchy–Schwarz on $|P-Q|=|\sqrt P-\sqrt Q|(\sqrt P+\sqrt Q)$ to obtain

$$
\frac{1-\sqrt{1-A(\mu)^{2n}}}{2}
\le R_n^*\le\frac{A(\mu)^n}{2}\qquad(n\ge1).
$$

If $|d|=1$, then $|r|=|s|=1$, so $z=d$ and $k_1=1,k_2=d$. Only one tag group has positive weight, and its $g=1$. If $K=0$, the two product laws coincide; the same holds at $\mu=0$, with risk $1/2$ for every budget. If $G=1$, then $k_1=1,k_2=d$ and every positive-weight group has $g_J=1$. The letter is then exactly a sign of mean $h\mu$ together with an independent, hypothesis-independent tag. Dropping or independently redrawing that tag proves exact equivalence to the original parity-bit experiment, including one-call zero risk at $\mu=1$ and no signal at $\mu=0$.

For $|d|<1$, use the signed bias $\theta=h\mu$ as parameter. Its Fisher information coefficient at $\theta=0$ is

$$
\begin{aligned}
\mathcal I&=\sum_J w_Jg_J^2
=\frac12\left(\frac{(k_1+k_2)^2}{1+d}
+\frac{(k_1-k_2)^2}{1-d}\right)\\
&=\frac{\lambda_++\lambda_--2d^2}{1-d^2}
=1-\frac{(z-d)^2}{1-d^2}.
\end{aligned}
$$

At $|d|=1$, define $\mathcal I=1$ using the single-group experiment. Throughout the quarter-turn model, $\mathcal I=1$ exactly when $G=1$, and $\mathcal I=0$ exactly when $K=0$. In general the one-call gain is $G=k_1$, while the local coefficient for repeated weak-bias experiments is $\mathcal I$; their respective exact experiments determine these quantities.

## One-Angle Detuning Separates One and Two Right Joins {#ou-tft-rotation-detuned-right-joins}

`MODEL / ARGUED` In the same complete-call interface, one and two actual right joins can have the same one-call gain, and at quarter turns even the same complete statistical experiment. Changing one known angle makes their discrimination risks strictly different with two calls. We give the exact channel, the optimum over all allowed strategies for the two-right system, and an achievable strict improvement for the one-right system. The proof retains this page's fresh hidden masks and fixed known calibration; all control labels remain hidden.

Take right-handed coordinate axes $i,j,k$ and set

$$
\begin{aligned}
a&=i,\quad b=j,\quad c=sj+uk,\quad
u=\sqrt{1-s^2},\quad e=sk-uj,\\
|s|&<1,\quad \beta=\gamma=\pi/2,\quad 0<\alpha<\pi,\quad 0\le\mu\le1.
\end{aligned}
$$

Here $e\perp c$ and $c\times e=a$. In the order $c$, inverse $b$, then $a$, the actual trajectory of the calibrated input $e$ is

$$
e\ \longrightarrow\ \epsilon_3a
\ \longrightarrow\ \epsilon_2\epsilon_3k
\ \longrightarrow\ \epsilon_2\epsilon_3\cos\alpha\,k
-\epsilon_1\epsilon_2\epsilon_3\sin\alpha\,b.
$$

Each segment's input is perpendicular to its rotation axis, so the three segments are minor great-circle arcs on the unit sphere, of lengths $\pi/2,\pi/2,\alpha$. The incoming and outgoing unit tangent inner products at the joins are $-s\epsilon_2\epsilon_3$ and $0$: at the first join use $\epsilon_3c\times(\epsilon_3a)=-e$; at the second, the inverse-$b$ tangent is $-\epsilon_3a$. Thus every sign triple has exactly one right join when $s\ne0$ and exactly two when $s=0$. Input $-e$ negates every endpoint and tangent and gives the same conclusion. These join counts concern the displayed calibrated paths; the discrimination strategies below may change probes. Both systems have total spherical length $\pi+\alpha$. The [common-endpoint and equal-time constructions on one actual boundary](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-body-two-right-joins) have their own inverse-Gauss metric and path hypotheses.

The cross-product and even terms evaluate directly to

$$
K=J_aJ_bJ_c=be^{\mathsf T},\qquad
A_aA_bA_c=s\cos\alpha\,bc^{\mathsf T}.
$$

For the first identity, check the orthonormal basis $e,c,a$: $Ke=b$ and $Kc=Ka=0$. For the second, use $A_bA_c=sbc^{\mathsf T}$ and $A_ab=\cos\alpha\,b$.

Locally write $X,Z$ for the Pauli operators along $-e,c$, let $x=\Tr(X\rho)$ and $z=\Tr(Z\rho)$ be the input coordinates, and put $A=\mu\sin\alpha$, $B=s\cos\alpha$. The output lies along $b$, so reading its orthogonal eigenstates $\lvert t_b\rangle$ as a sign $t\in\{\pm1\}$ captures the entire output. The exact measure-and-prepare channel is

$$
\begin{aligned}
E_{h,t}&=\frac{I+t(hAX+BZ)}2,\\
\mathcal E_h^{(s)}(\rho)
&=\sum_{t=\pm1}\Tr(E_{h,t}\rho)\lvert t_b\rangle\langle t_b\rvert,
\qquad \mathbb E_h t=hAx+Bz.
\end{aligned}
$$

Since $A^2+B^2=\mu^2\sin^2\alpha+s^2\cos^2\alpha\le1$, these effects are positive. This identity determines the linear channel, so it also holds with the identity channel on an arbitrary ancillary system. Since $\|K\|=1$, the earlier [one-call optimum](#ou-tft-rotation-one-call) gives both systems the same exact risk $(1-A)/2$ and geometric gain $\sin\alpha$.

**Exact experiment with zero common term.** When $B=0$, draw an independent sign $L$ with $\mathbb E_hL=hA$, measure the input along $X$ to obtain $r$, output $t=rL$, and prepare $\lvert t_b\rangle$. The resulting effects are exactly $(I+thAX)/2$, so this simulates the channel while retaining arbitrary ancillas. Conversely, a $+X$ probe extracts $L$. Sequential replacement of fresh calls proves exact equivalence to independent $L$ sampling at every finite budget, including arbitrary ancillas and adaptation. At $\alpha=\pi/2$, every $s$ has $B=0,A=\mu$, proving equivalence of the full one-right and two-right experiments.

For the two-right system $s=0$, this equivalence holds at every $\alpha$. For two signs, the hypothesis probability differences are $A$ on $++$, $-A$ on $--$, and zero on the two mixed strings. Their total variation is therefore $A$. With random decisions at equal likelihood, the exact optimal two-call risk over all allowed strategies is

$$
R_{2,\mathrm{two\ right}}^*=\frac{1-A}{2}.
$$

**Strict separation with two calls.** For $s\ne0$, first feed $+X$ and obtain $r$. Feed the second call the pure state $\rho_r=(I+(X+rBZ)/\sqrt{1+B^2})/2$, obtain $t$, and guess $h=t$. Since

$$
\mathbb E_h r=hA,\qquad
\mathbb E_h[t\mid r]=\frac{hA+rB^2}{\sqrt{1+B^2}},\qquad
\mathbb E_h t=hA\sqrt{1+B^2}
$$

the error under either hypothesis is exactly

$$
R_{2,\mathrm{feedback}}=\frac{1-A\sqrt{1+B^2}}2
<R_{2,\mathrm{two\ right}}^*
\qquad(A>0,\ B\ne0).
$$

This value is also optimal in the following restricted class: prepare a fresh single-qubit input for each call, retain no quantum system, and use only the first classical sign as feedback, allowing classical randomization. To prove the bound, write $x,z$ for the first input and $x_r,z_r$ for the second input on branch $r$, with each coordinate pair's squared norm at most one. The joint probability difference is

$$
P_+(r,t)-P_-(r,t)
=\frac A2\left[rx+t\bigl((1+rBz)x_r+rBxz_r\bigr)\right].
$$

Put $w_r=(1+rBz)x_r+rBxz_r$. Summing absolute values over $t$ gives branch $r$ the total-variation contribution $A\max(|x|,|w_r|)/2$. Cauchy--Schwarz gives

$$
|w_r|\le\sqrt{(1+rBz)^2+B^2x^2}
\le\sqrt{1+B^2+2rBz}=:Q_r.
$$

Also $Q_r^2-x^2\ge(B+rz)^2\ge0$. Hence the total variation is at most $A(Q_++Q_-)/2\le A\sqrt{1+B^2}$, using concavity of the square root. The displayed strategy attains the bound with $x=1,z=0$, $x_r=1/\sqrt{1+B^2}$, $z_r=rB/\sqrt{1+B^2}$. Randomization mixes these experiments, and further processing after reading the orthogonal outputs cannot increase total variation.

**Parallel entangled inputs and the scope of optimality.** The restricted optimum need not be the general two-call optimum. Choose the computational basis for the Pauli coordinates, let $\lvert\Phi^+\rangle=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$, and let the known Hadamard operator $H$ exchange $X,Z$. Send the two inputs of $(I\otimes H)\lvert\Phi^+\rangle$ through independent calls. The individual means vanish, and

$$
\langle X\otimes X\rangle=\langle Z\otimes Z\rangle=0,\qquad
\langle X\otimes Z\rangle=\langle Z\otimes X\rangle=1.
$$

The tensor product of the effects therefore gives output signs with

$$
P_h(t_1,t_2)=\frac{1+2hABt_1t_2}{4},\qquad
R_{2,\mathrm{entangled}}=\frac{1-2A|B|}{2},
$$

using the guess $h=\operatorname{sgn}(B)t_1t_2$ when $B\ne0$ and a random guess when $B=0$; $2A|B|\le A^2+B^2\le1$ ensures valid probabilities. For $A>0$, this strictly improves on the restricted optimum exactly when $B^2>1/3$. For example, $\mu=1,s=9/10,\alpha=\pi/4$ gives entangled risk $1/20$, whereas the restricted optimum is $(1-\sqrt{281}/20)/2>1/20$. This compares a specified parallel entangled input with the defined feedback class. The one-right system's global two-call optimum with arbitrary quantum memory remains undetermined by these calculations.

Finally, common input dephasing $\rho\mapsto(\rho+X\rho X)/2$ preserves $X$ and removes $Z$. It therefore simulates the $B=0$ two-right channel from the one-right channel at every call budget. The strict two-call risk gap rules out a reverse simulation preserving every call budget. Known input and output frame rotations also preserve the separation: the Frobenius norms of the midpoint and half-difference of the two hypothesis Bloch matrices are $|B|$ and $A$, respectively, and are rotation invariant; the strategies rotate with the frames.

At $s=0$ or $\alpha=\pi/2$, $B=0$ and the strict improvement vanishes. At $\mu=0$, the hypotheses coincide and all risks are $1/2$. Extending the channel formula to $\alpha=0,\pi$ gives $A=0$ and no parity signal; the nondegenerate minor-arc conditions above then no longer apply. With $\Delta=\alpha-\pi/2$ and fixed $s$, the feedback strategy's exact improvement over the two-right optimum and its local expansion are

$$
\frac A2\left(\sqrt{1+B^2}-1\right)
=\frac{\mu s^2}{4}\Delta^2+O(\mu\Delta^4).
$$

An optional arithmetic input is $\mu(T)=|c_p(T)|\sim\log p/(\sqrt p\log T)$ from the [single-prime phase preparation](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity), whose critical-line input is supplied by the frozen classical RH theorem [@thm-ou-ch03-imported-rh]. At fixed parameters with $s\ne0$ and $\alpha\ne\pi/2$, the improvement is therefore asymptotic to $[\sin\alpha(\sqrt{1+s^2\cos^2\alpha}-1)/2]\log p/(\sqrt p\log T)$. These risks count complete calls at a known calibrated bias; the [prime-phase budget theorem](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-theorem) separately accounts for preparation cost.

## Sharp Local Risk for the Detuned Channel {#ou-tft-rotation-detuned-local-risk}

`MODEL / ARGUED` Does the two-call advantage persist through arbitrarily many weak signals? Fix the known axes and angles above, put $B=s\cos\alpha$ and $D=\sqrt{1-B^2}>0$, and let $A=\mu\sin\alpha\to0$. Write $R_n^{\rm q}(A,B)$ for the optimal equal-prior risk using at most $n$ fresh complete calls, allowing arbitrary quantum memory, adaptive operations, and parallel input entanglement. Whenever $nA^2\to v\in[0,\infty)$,

$$
\boxed{R_n^{\rm q}(A,B)\longrightarrow
\Phi\!\left(-\sqrt{\frac{v}{1-B^2}}\right)}.
$$

This is a written derivation at fixed $|B|<1$. An exact convex-mixture simulation gives the converse for every strategy; a parallel entangled probe independent of $h$ attains it. The fixed-$B$ assumption also enters the limits and error estimates below.

**Exact simulation and the quantum converse.** For $\ell=\pm1$, define fixed measure-and-prepare channels $\mathcal M_\ell$ with effects

$$
F_{\ell,t}=\frac{I+t(BZ+\ell DX)}2,\qquad
p_h(\ell)=\frac{1+h\ell A/D}{2}.
$$

The vector $(\ell D,0,B)$ has length one, so $F_{\ell,t}$ are orthogonal projections; the output is still prepared as $\lvert t_b\rangle$. Since $A^2+B^2\le1$, $p_h$ is a probability law, and averaging gives $\sum_\ell p_h(\ell)F_{\ell,t}=E_{h,t}$. Thus

$$
\mathcal E_h^{(s)}=\sum_{\ell=\pm1}p_h(\ell)\mathcal M_\ell
$$

is an exact linear channel identity, including arbitrary ancillary systems. Drawing a fresh sign of mean $hA/D$ and applying its fixed channel simulates each call. Sequential replacement makes every quantum strategy an $h$-independent post-processing of $n$ independent signs; pad unused calls with unread signs. The optimal sign-experiment risk therefore lower-bounds every such strategy, and its binomial likelihood limit is exactly $\Phi(-\sqrt v/D)$.

Moving the parameter into mixing probabilities is the mechanism of local classical channel simulation in Demkowicz-Dobrzański, Kołodyński, and Guţă, *The elusive Heisenberg limit in quantum-enhanced metrology* (2012, [arXiv:1201.3940, Figure 3 and (6)–(7)](https://arxiv.org/abs/1201.3940)), and of the environment parametrization in [Wilde et al., VII.2, (239)–(240)](https://arxiv.org/html/1808.01498v2#S7.SS2) cited above. Here the displayed identity proves exact simulation of the two hypotheses; attainability follows separately from the probe below.

**Attainment by a parallel superposition of Dicke states.** First suppose $B\ne0$ and $v>0$, so $n\to\infty$. In the computational basis of $Z$, let $\lvert D_{n,k}\rangle$ be the normalized equal superposition of strings containing exactly $k$ ones. Set

$$
\begin{aligned}
w_n&=\lfloor n^{1/4}\rfloor,\\
K_n&=\{k\in\{0,\ldots,n\}:|k-n/2|\le w_n\},\\
M_n&=|K_n|,\qquad
\lvert\psi_n\rangle=M_n^{-1/2}\sum_{k\in K_n}\lvert D_{n,k}\rangle,\\
J_Z&=\sum_{i=1}^n Z_i,\qquad J_X=\sum_{i=1}^n X_i.
\end{aligned}
$$

Symmetry of $K_n$ under $k\mapsto n-k$ gives $\langle J_Z\rangle=0$ and $\operatorname{Var}J_Z\le4w_n^2=o(n)$. Counting the strings obtained by flipping one bit gives

$$
\begin{aligned}
J_X\lvert D_{n,k}\rangle
&=\sqrt{(n-k)(k+1)}\lvert D_{n,k+1}\rangle\\
&\quad+\sqrt{k(n-k+1)}\lvert D_{n,k-1}\rangle,\\
\langle J_X\rangle
&=\frac2{M_n}\sum_{\substack{k,k+1\in K_n}}
\sqrt{(n-k)(k+1)}=n(1-o(1)).
\end{aligned}
$$

Omit a boundary state when its coefficient vanishes. The last step uses $M_n\to\infty$ and $w_n/n\to0$. Since $\|J_X\|\le n$, also $\operatorname{Var}J_X\le n^2-\langle J_X\rangle^2=o(n^2)$.

Send the $n$ inputs through independent calls and put $r_n=\sqrt{B^2+A^2}$. Each effect is equivalent to a projective measurement along $(BZ+hAX)/r_n$, producing a sign $q_i$, followed independently by retaining that sign with probability $(1+r_n)/2$ and otherwise flipping it, producing $t_i$. This is a mathematical decomposition of the effect. If $Q_h=\sum_iq_i$, its law is the spectral measurement of $(BJ_Z+hAJ_X)/r_n$, hence

$$
\begin{aligned}
\mathbb E_h(r_nQ_h)&=hA\langle J_X\rangle,\\
\sqrt{\operatorname{Var}_h(r_nQ_h)}
&\le |B|\sqrt{\operatorname{Var}J_Z}
+A\sqrt{\operatorname{Var}J_X}=o(\sqrt n).
\end{aligned}
$$

Here $A=O(n^{-1/2})$, giving $r_nQ_h/\sqrt n\to h\sqrt v$ in probability. Conditional on the entire projective sign string, the subsequent flips are independent, and for each fixed real $u$, uniformly over that string,

$$
\begin{aligned}
\mathbb E_h\!\left[
e^{iu(t_i-r_nq_i)/\sqrt n}\mid(q_j)_j\right]
&=1-\frac{u^2(1-r_n^2)}{2n}+O_u(n^{-3/2}),\\
\mathbb E_h\!\left[
e^{iu\sum_i(t_i-r_nq_i)/\sqrt n}\mid(q_j)_j\right]
&\longrightarrow e^{-u^2D^2/2}.
\end{aligned}
$$

The uniform remainder follows because a centered sign has absolute value at most two. Multiply the conditional characteristic function by $e^{iu r_nQ_h/\sqrt n}$ and average to obtain $\sum_i t_i/\sqrt n\Rightarrow N(h\sqrt v,D^2)$. Thresholding at zero gives error tending to $\Phi(-\sqrt v/D)$ under each hypothesis, with vanishing tie probability.

At $B=0$, use the preceding exact sign equivalence and a $+X$ probe directly, giving the same limit with variance one. When $A=0$, the hypotheses coincide, including $A=B=0$. If $nA^2\to0$, the sign converse and random guessing squeeze the risk to $1/2$. If $nA^2\to\infty$, first use a subbudget with $mA^2\to c$, then let $c\to\infty$; monotonicity gives risk tending to zero. For fixed $0<\delta<1/2$, squeezing integer budgets around the normal quantile $z_\delta=\Phi^{-1}(1-\delta)$ gives

$$
n_\delta^{\rm q}(A,B)\sim
\frac{z_\delta^2(1-B^2)}{A^2}.
$$

**The coefficient for fresh single-qubit classical feedback.** If each call receives a fresh single-qubit preparation unentangled with any auxiliary system and only classical records are retained, allowing feedback, randomization, and stopping, the optimal risk under the same $nA^2\to v$ tends to $\Phi(-\sqrt v)$. Thus the preceding two-call classical-feedback advantage does not change this class's weak-bias asymptotic coefficient.

To also cover phase budgets, allow signed coefficients $A_i$ tending uniformly to zero, a deterministic finite call cap, and a pathwise bound $\sum_iA_i^2\le V\to v$. Given the past, the input coordinates obey $x_i^2+z_i^2\le1$ and the output mean is $m_i+ha_i$, where $m_i=Bz_i$ and $a_i=A_ix_i$. Under a common reference law $Q$ with conditional output probability $(1+m_it_i)/2$, define

$$
\begin{aligned}
\xi_i&=\frac{a_it_i}{1+m_it_i},\\
\mathbb E_Q(\xi_i\mid\mathrm{past})&=0,\\
v_i&:=\mathbb E_Q(\xi_i^2\mid\mathrm{past})
=\frac{a_i^2}{1-m_i^2}\le A_i^2.
\end{aligned}
$$

The inequality uses $x_i^2\le1-z_i^2\le1-B^2z_i^2$. Choose a deterministic bound $q\ge\max_i|A_i|$ tending to zero, with $q>0$. Then $|\xi_i|\le\kappa:=q/(1-|B|)\to0$; $q=0$ gives an uninformative experiment. The original one-step density relative to $Q$ is exactly $1+h\xi_i$, eventually strictly positive, so the original pathwise constraints hold under $Q$ too.

After stopping, append signs solely in a comparison experiment, with reference mean zero and squared bias $\min(q^2,V-\sum_jv_j)$, until $\sum_iv_i=V$; then pad with fair signs to a deterministic length. At most $\lceil V/q^2\rceil$ biased signs are added. Deleting them recovers the original experiment, so completion can only lower optimal risk. Its densities relative to $Q$ are $D_h=\prod_i(1+h\xi_i)$, and conditional Taylor expansion gives

$$
\mathbb E_Q(e^{iu\xi_i}\mid\mathrm{past})
=1-\frac{u^2v_i}{2}+O_u(\kappa v_i).
$$

Condition successively in $\exp(iu\sum_{i\le k}\xi_i+u^2\sum_{i\le k}v_i/2)$ and telescope. The total error is at most $C_u e^{u^2V/2}\kappa V\to0$, proving $\sum_i\xi_i\Rightarrow N(0,v)$. The martingale differences of the quadratic terms also satisfy

$$
\begin{aligned}
\mathbb E_Q\left|\sum_i(\xi_i^2-v_i)\right|^2
&\le\sum_i\mathbb E_Q\xi_i^4\le\kappa^2V\to0,\\
\log D_h=\sum_i\log(1+h\xi_i)
&=h\sum_i\xi_i-\tfrac12\sum_i\xi_i^2
+O\!\left(\kappa\sum_i\xi_i^2\right).
\end{aligned}
$$

Thus $\min(D_+,D_-)\Rightarrow e^{-v/2-|N(0,v)|}$. Since $0\le\min(D_+,D_-)\le\sqrt{D_+D_-}=\prod_i\sqrt{1-\xi_i^2}\le1$, expectations converge, and the completed risk tends to $\tfrac12e^{-v/2}\mathbb E e^{-|N(0,v)|}=\Phi(-\sqrt v)$. All remainder bounds depend only on $q,V,B$, so this converse also holds uniformly for varying feedback policies. Always preparing $+X$ extracts independent signs of bias $hA$ and attains the fixed-call lower bound.

These results fix the geometry and count ordinary complete calls. Entangled input preparation has a separate cost; the [detuned phase budget](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-detuned) connects the same local coefficient to the specified arithmetic preparation cost.

## Complete Information Ordering at Fixed One-Call Gain {#ou-tft-rotation-fixed-gain-order}

`MODEL / ARGUED` In the quarter-turn model above, with known axes and fresh hidden masks, two geometries with the same optimal one-call contrast can carry different complete statistical information. Fix the input bias $\mu$ and write

$$
G=k_1,\qquad k=|k_2|,\qquad 0\le k\le G\le1.
$$

Here $G$ is the one-call geometric gain; the actual optimal one-call contrast is $\mu G$. If $d<0$, then $k_2=-k$: exchanging the two preceding tag groups puts both their weights and gains into the form for $d=Gk$, without changing the within-group sign $t$. Thus $(G,k)$ suffices to compare the complete experiments. For $G<1$, they take the form

$$
w_\pm=\frac{1\pm Gk}{2},\qquad
m_\pm=\frac{G\pm k}{1\pm Gk},\qquad
P_{h,G,k}(J,t)=\frac{w_J}{2}(1+h\mu m_Jt).
$$

The denominators are positive and $0\le m_-\le m_+\le1$; the upper bounds for $m_-$ and $m_+$ follow from $(1-G)(1+k)\ge0$ and $(1-G)(1-k)\ge0$, respectively. Direct multiplication gives $w_+m_+=(G+k)/2$ and $w_-m_-=(G-k)/2$, hence $\mathbb E m_J=G$. The one-call total variation is $\mu\mathbb E m_J=\mu G$, while the complete record also retains a reliability tag for each sign.

**At fixed $G$, a larger $k$ dominates a smaller $k$.** Fix $0<G<1$ and $k'>k$, using primes for the weights and gains at $k'$. Since

$$
\frac{\partial m_+}{\partial k}=\frac{1-G^2}{(1+Gk)^2}>0,\qquad
\frac{\partial m_-}{\partial k}=-\frac{1-G^2}{(1-Gk)^2}<0,
$$

the new interval $[m'_-,m'_+]$ strictly contains the old one. First construct an auxiliary coupling from the old tag:

$$
Q(+\mid J):=\Pr(J'=+\mid J)
=\frac{m_J-m'_-}{m'_+-m'_-},\qquad Q(-\mid J)=1-Q(+\mid J).
$$

These probabilities belong to $[0,1]$ and satisfy $\mathbb E[m'_{J'}\mid J]=m_J$. The gain mean under the resulting $J'$ marginal is $G$. Total mass one and this mean uniquely determine the probabilities on its two distinct endpoints, so that marginal is exactly $w'_{J'}$. All weights are positive, and Bayes' reverse kernel

$$
H(J\mid J')=\frac{w_JQ(J'\mid J)}{w'_{J'}}
$$

is therefore stochastic. Given the stronger record $(J',t)$, redraw the tag with $H$ and retain the sign. Then

$$
\begin{aligned}
\sum_{J'}H(J\mid J')\frac{w'_{J'}}2(1+h\mu m'_{J'}t)
&=\frac{w_J}{2}\sum_{J'}Q(J'\mid J)(1+h\mu m'_{J'}t)\\
&=\frac{w_J}{2}(1+h\mu m_Jt).
\end{aligned}
$$

This kernel is independent of both $h$ and $\mu$. For $k'=k$, use the identity kernel; at $k=0$, retain the two formal tags with identical gains, and the construction still applies. This directly proves Blackwell domination: hypothesis-independent random post-processing of the stronger experiment produces the weaker one. For this comparison concept, see David Blackwell, *Equivalent Comparisons of Experiments*, *The Annals of Mathematical Statistics* **24** (1953), 265–272, [DOI:10.1214/aoms/1177729032](https://doi.org/10.1214/aoms/1177729032). The kernel here is explicit; this section also determines its realizable range and risk endpoints for TFT axis geometries.

For any common prior, decision problem, and finite call budget, the stronger experiment can simulate the weaker experiment's decisions, so optimal risk cannot increase. In particular, $R_n^*(G,k')\le R_n^*(G,k)$ for every $n$. This includes the preceding adaptive quantum protocols: extract each stronger letter by a Bell measurement, apply the kernel, then simulate one old channel using the old letter and its known frame corrections. Replacing each call this way preserves ancillary systems and intermediate operations. Thus $k=0$ is the weakest experiment at fixed $G$, and $k=G$ is the strongest.

**Two calls strictly separate the interior geometries.** Conditional on two tags, let $u_1,u_2$ be their nonnegative gains. Relative to two independent uniform signs, the difference of the two hypothesis densities is

$$
(1+\mu u_1t_1)(1+\mu u_2t_2)
-(1-\mu u_1t_1)(1-\mu u_2t_2)
=2\mu(u_1t_1+u_2t_2).
$$

The average of $|u_1t_1+u_2t_2|$ over the four sign combinations is $\max(u_1,u_2)$, so total variation is exactly $\mu\mathbb E\max(m_{J_1},m_{J_2})$. Using $\max(x,y)=(x+y+|x-y|)/2$ gives

$$
\begin{aligned}
\mathbb E\max(m_{J_1},m_{J_2})
&=G+w_+w_-(m_+-m_-)\\
&=G+\frac{k(1-G^2)}2,\\
R_2^*(G,k)&=\frac{1-\mu[G+k(1-G^2)/2]}2.
\end{aligned}
$$

For $0<G<1$ and $\mu>0$, taking $k'>k$ strictly lowers the equal-prior two-call risk. A reverse simulation is therefore impossible, since it would also prevent any risk reduction for the two-call product experiments. The exact two-call error difference between the weakest and strongest experiments is

$$
R_2^*(G,0)-R_2^*(G,G)=\frac{\mu G(1-G^2)}4.
$$

This gap also explains why a direct readout optimal for one call need not be optimal for repeated use. Choose a transverse top right singular vector $v\perp c$ and corresponding analyzer $m\perp a$. The quarter-turn even part $d\,ac^{\mathsf T}$ contributes zero to this readout. After a known orientation relabeling, the direct reading is exactly a binary sign of mean $h\mu G$. Repeating it gives the $k=0$ experiment: its two identical-gain tags can be independently added or discarded. Thus when $0<G<1$, $k>0$, and $\mu>0$, full Bell extraction has the same optimal one-call contrast as this direct readout and strictly smaller two-call risk.

**Unit axes realize every parameter pair and both endpoints.** Take orthogonal unit vectors $b,e$ and put

$$
a=Gb+\sqrt{1-G^2}\,e,\qquad
c=kb+\sqrt{1-k^2}\,e.
$$

Then $r=G$, $s=k$, and $z=Gk+\sqrt{(1-G^2)(1-k^2)}$, so $d=Gk$ and

$$
L=1+d^2-(z-d)^2=G^2+k^2.
$$

The roots of the preceding squared-singular-value equation are therefore exactly $G^2,k^2$, in the required order because $G\ge k$. This proves that the triangle $0\le k\le G\le1$ is the exact realizable domain. At $k=G<1$, the stronger tag has weight $(1+G^2)/2$ and gain $2G/(1+G^2)$; the other has weight $(1-G^2)/2$ and gain $0$. At $k=0$, both gains equal $G$.

For $G<1$, the same parametrization gives sharp bounds for the zero-bias Fisher coefficient:

$$
\begin{aligned}
\mathcal I(G,k)&=G^2+\frac{k^2(1-G^2)^2}{1-G^2k^2},\\
\frac{\partial\mathcal I}{\partial(k^2)}
&=\frac{(1-G^2)^2}{(1-G^2k^2)^2}>0\quad(0<G<1),\\
G^2&\le\mathcal I(G,k)\le\frac{2G^2}{1+G^2}.
\end{aligned}
$$

For interior $G$, equality holds exactly at $k=0$ and $k=G$, respectively. Here $\mathcal I$ always denotes the coefficient for signed bias $\theta=h\mu$ at $\theta=0$. Applying the next section's local limit, fix $0<G\le1$ and $\delta\in(0,1/2)$, and write $q_\delta=\Phi^{-1}(1-\delta)$. The minimum call budgets at the two endpoints satisfy

$$
n_\delta(\mu;G,0)\sim\frac{q_\delta^2}{\mu^2G^2},\qquad
n_\delta(\mu;G,G)\sim\frac{q_\delta^2(1+G^2)}{2\mu^2G^2}
\quad(\mu\downarrow0).
$$

Read the boundaries through their actual experiments: $G=0$ forces $k=0$, yielding no information about $h$ and $\mathcal I=0$; at $G=1$, every positive-weight tag has unit gain, and all $k$ give exact equivalence to the original parity sign, with $\mathcal I=1$, including the zero-weight tag at $k=1$; at $\mu=0$, every geometry is uninformative about $h$. The two-call risk formula remains valid on these boundaries. Domination holds at every finite budget, strict two-call improvement uses a common equal prior, and the budget prefactors concern the weak-bias limit at fixed axes.

## Complete Experiment Order across Geometries {#ou-tft-rotation-complete-experiment-order}

`MODEL / ARGUED` When both $G$ and $k$ vary, optimal one-call contrast does not determine the order of complete calls. For any two known quarter-turn geometries, exact simulation is decided by the maximal reliability and one truncated expectation. Retain the hidden common parity preparation, independent fresh complete calls, and the same known bias magnitude $0<\mu\le1$; denote the candidate source and target geometries by $S,W$.

Write the gain of tag $J$ as a random reliability $R=m_J$. For $G<1$ and $k>0$, its two-point law is

$$
\begin{aligned}
\ell&=\frac{G-k}{1-Gk},&
u&=\frac{G+k}{1+Gk},\\
\Pr(R=u)&=w=\frac{1+Gk}{2},&
\Pr(R=\ell)&=1-w.
\end{aligned}
$$

At $k=0$, the two gains coalesce into the constant $R=G$; for $G=1$, take $R=1$ directly; $G=0$ forces $k=0$ and hence $R=0$. Below, $\ell_i,u_i$ always mean the minimum and maximum of the actual positive-mass support of $R_i$; both equal $G_i$ for a constant reliability. In every case, $\mathbb E R_i=G_i$.

Under the equal prior, the posterior mean given the complete record is $\mathbb E[h\mid J,t]=\mu tR$. Put $y=tR$, and let $q$ be the symmetric reference distribution obtained by drawing $R$ and then an independent uniform sign $t$. Then

$$
q_h(y)=q(y)(1+h\mu y),\qquad h\in\{\pm1\}.
$$

Conditional on $y$, the original record $(J,t)$ has a law independent of $h$: each contributing term has the same factor $1+h\mu y$. Coalescing records and restoring them with the reference conditional law are therefore exact simulations. This also covers coalescing and restoring the sign when $R=0$. An output of zero probability under one state causes no difficulty for this kernel.

Define the positive part $(a)_+=\max(a,0)$ and the stop-loss function

$$
C_i(x)=\mathbb E(R_i-x)_+,\qquad x\ge0.
$$

For two distinct values, $C_i(x)=(1-w_i)(\ell_i-x)_++w_i(u_i-x)_+$; for a constant reliability it is $(G_i-x)_+$. Write $S\succeq W$ when a random kernel independent of $h$ exactly simulates the target experiment from the source, the Blackwell domination used above ([Blackwell, 1953, DOI:10.1214/aoms/1177729032](https://doi.org/10.1214/aoms/1177729032)). The necessary and sufficient conditions are

$$
\boxed{\quad u_S\ge u_W,\qquad
C_S(\ell_S)\ge C_W(\ell_S).\quad}
$$

Equivalently, $C_S(x)\ge C_W(x)$ for every $x\ge0$. These finite conditions are computed directly from the two parameter pairs $(G,k)$; sufficiency follows from the finite random kernel constructed below.

**Necessity and the finite test.** If a kernel sends $q_{S,h}$ to $q_{W,h}$, averaging over the two states gives a reference joint law $(X,Y)$. Taking their difference and using $\mu>0$ gives $\mathbb E[X\mid Y]=Y$. Conditional Jensen for the convex function $(|z|-x)_+$ yields $C_S(x)\ge C_W(x)$. At $x=u_S$, this forces $u_W\le u_S$; at $x=\ell_S$, it gives the second finite condition.

Conversely, the two finite conditions already imply the mean comparison, so $G_S\ge G_W$ need not be added:

$$
G_W\le\ell_S+C_W(\ell_S)
\le\ell_S+C_S(\ell_S)=G_S.
$$

Let $D=C_S-C_W$. On each affine interval $[0,\ell_S]$ and $[\ell_S,u_S]$ of $C_S$, the function $D$ is concave. Its endpoint values satisfy $D(0)=G_S-G_W\ge0$, $D(\ell_S)\ge0$, and $D(u_S)=0$, so it is nonnegative throughout both intervals. Above $u_S$, both functions vanish. Omit coincident or zero-length intervals. This proves all the stop-loss inequalities.

**An explicit simulation kernel.** First suppose the source reliability is a constant $a>0$. Since $u_W\le a$, for each target value $Y=y$ set

$$
\Pr(X=a\mid Y=y)=\frac{1+y/a}{2},\qquad
\Pr(X=-a\mid Y=y)=\frac{1-y/a}{2}.
$$

Symmetry of the target reference law gives $X$ marginal mass $1/2$ at each source point, and $\mathbb E[X\mid Y]=Y$. If $a=0$, the conditions force the target to be constantly zero as well, and the trivial kernel suffices.

Now suppose $\ell_S<u_S$, abbreviate $\ell=\ell_S$, $u=u_S$, and let $w_S=\Pr(R_S=u)$. In the source grid $\{-u,-\ell,\ell,u\}$, coalesce the repeated zero if present. For $y\in[-u,u]$, interpolate between its adjacent bracketing grid points $a<b$: choose $X=a$ with probability $(b-y)/(b-a)$ and $X=b$ with probability $(y-a)/(b-a)$; at a grid point set $X=y$. This conditional law $Q_0(X\mid y)$ has mean $y$ and conditional total mass $(|y|-\ell)_+/(u-\ell)$ at the two outer points. Its marginal outer mass is therefore

$$
M=\frac{C_W(\ell)}{u-\ell}
\le\frac{C_S(\ell)}{u-\ell}=w_S.
$$

A second conditional law $Q_1$ interpolates only between $-u,u$, with $\Pr_{Q_1}(X=\pm u\mid y)=(1\pm y/u)/2$. It also has mean $y$, and its outer mass is one. If $M<1$, mix the two laws with weight

$$
\lambda=\frac{w_S-M}{1-M}\in[0,1],\qquad
Q=(1-\lambda)Q_0+\lambda Q_1
$$

If $M=1$, the inequality already forces $w_S=1$, so no mixing is needed. By reflection symmetry, the $X$ marginal has mass $w_S/2$ at each outer point and $(1-w_S)/2$ at each inner point, merging the latter into a single zero when $\ell=0$. The marginal is exactly $q_S$, and the conditional mean remains $Y$.

Write this finite joint law as $\pi(x,y)=q_W(y)Q(x\mid y)$, using the preceding conditional law in the constant case too. On each source output with $q_S(x)>0$, reverse it to obtain $H(y\mid x)=\pi(x,y)/q_S(x)$. Then

$$
\begin{aligned}
\sum_x q_{S,h}(x)H(y\mid x)
&=\sum_x(1+h\mu x)\pi(x,y)\\
&=q_W(y)\bigl(1+h\mu\mathbb E[X\mid Y=y]\bigr)\\
&=q_W(y)(1+h\mu y)=q_{W,h}(y).
\end{aligned}
$$

This proves sufficiency with a kernel independent of both $h$ and $\mu$. Restoring the original tags completes the simulation of the full letter record.

**Operational decision costs.** Under the equal prior, allow the decisions $+,-$, or abstain: an incorrect classification costs one, a correct classification zero, and abstention costs $c_x=(1-\mu x)/2$, where $0\le x\le1$. Given the record, optimal forced classification has risk $(1-\mu R)/2$. Taking the better of classification and abstention, then averaging, gives exactly

$$
L_i(x)=c_x-\frac\mu2 C_i(x).
$$

Comparing this family of actual decision risks therefore characterizes the complete experiment order. If the upper-support condition fails, choose $x=u_S$: the target has $C_W(u_S)>0=C_S(u_S)$. If the second condition fails, choose $x=\ell_S$. Either failure supplies a decision in which the target is strictly better, ruling out its simulation by the source. At $x=0$, the risk reduces to the forced classification risk $(1-\mu G_i)/2$, which tests only the mean.

For example, use the preceding coplanar unit-axis construction to realize

$$
\begin{aligned}
(G_S,k_S)&=(4/5,1/5),&
(\ell_S,u_S,w_S)&=(5/7,25/29,29/50),\\
(G_W,k_W)&=(7/10,2/5),&
(\ell_W,u_W,w_W)&=(5/12,55/64,16/25).
\end{aligned}
$$

The source $S$ has both larger $G$ and larger $u$, and its forced classification risk is smaller than that of $W$ by $\mu/20$. However,

$$
C_S(5/7)=\frac3{35}=\frac{12}{140}
<\frac{13}{140}=C_W(5/7).
$$

At abstention cost $c=(1-5\mu/7)/2$, the risk for $W$ is smaller by $\mu/280$. These two realizable geometries are therefore incomparable, directly falsifying the criterion that larger $G$ and larger $u$ suffice for domination.

For $\mu>0$, mutual simulation holds exactly when the reliability distributions coincide: two-way stop-loss inequalities give the same $C$, whose right derivative $C'_+(x)=-\Pr(R>x)$ and total mass one recover the entire distribution. Conversely, equal distributions allow each experiment's tags to be coalesced and restored. Thus this is a partial order on reliability distributions. For $0<G<1$, equality of distributions also means equality of $(G,k)$: the mean fixes $G$, and the preceding strict fixed-$G$ comparison fixes $k$. The uninformative $G=0$ experiment is minimal and dominates only its own uninformative class; all $k$ at $G=1$ belong to the maximal original parity-sign experiment. At $\mu=0$, every geometry is equivalent; a negative bias is first removed by a known sign relabeling.

By the preceding Bell extraction and channel simulation, applying the kernel at each call simulates every ordinary adaptive target protocol at any common finite budget, preserving known controls and ancillary systems. Domination therefore holds for any common prior and decision loss. The order of one specified product experiment when the one-call experiments are incomparable is a separate comparison problem; unknown axes, additional access to hidden records, and different preparation biases also fall outside this experiment contract. The next section instead fixes the geometry and sends the common bias to zero.

## Local Weak-Bias Limit and the Exact Budget Constant {#ou-tft-rotation-local-risk}

Fix the axes with $\mathcal I>0$ and let $\mu\downarrow0$. For integer budgets satisfying $n\mu^2\mathcal I\to s^2<\infty$, with $s\ge0$,

$$
R_n^*\longrightarrow\Phi(-s),
$$

where $\Phi$ is the standard normal distribution function. To prove this, the log-likelihood increment for one observation $(J,t)$ is

$$
\ell_\mu(J,t)=\log\frac{1+\mu t g_J}{1-\mu t g_J}
=2\mu t g_J+O(\mu^3).
$$

The finite alphabet and $|g_J|\le1$ make the remainder uniform, and denominators are positive for sufficiently small $\mu$. Under $h=+$, $\mathbb E(tg_J)=\mu\mathcal I$ and $\mathbb E[(tg_J)^2]=\mathcal I$. Using the odd powers in the logarithm expansion and the conditional mean of $t$ gives

$$
\mathbb E_+\ell_\mu=2\mu^2\mathcal I+O(\mu^4),\qquad
\operatorname{Var}_+(\ell_\mu)=4\mu^2\mathcal I+O(\mu^4).
$$

If $s>0$, then $n\to\infty$ and $n\mu^4\to0$. Every centered increment is $O(\mu)$, while the total variance tends to $4s^2>0$, satisfying the Lindeberg condition. The total log-likelihood under $h=+$ therefore converges to $N(2s^2,4s^2)$; under $h=-$, the symmetry $t\mapsto-t$ gives its reflection. The optimal test uses threshold zero and randomizes ties. The limit has no atom at zero, so ties have vanishing probability and the risk tends to $\Phi(-s)$.

If $s=0$, then $A(\mu)=1-\mu^2\mathcal I/2+O(\mu^4)$, whence $A(\mu)^{2n}\to1$. The finite-risk lower bound and $R_n^*\le1/2$ give the limit $1/2$, also covering fixed finite $n$. Zero calls always have risk $R_0^*=1/2$.

For fixed $\delta\in(0,1/2)$, let $n_\delta(\mu)$ be the minimum nonnegative integer budget giving risk at most $\delta$. At $\mu>0$, $A(\mu)<1$, so a finite budget exists. Write $q_\delta=\Phi^{-1}(1-\delta)>0$. For any $0<c_-<q_\delta^2<c_+$, risks at budgets $\lfloor c_\pm/(\mu^2\mathcal I)\rfloor$ tend respectively to values strictly above and strictly below $\delta$. Risk is nonincreasing with budget. Squeezing and letting $c_\pm\to q_\delta^2$ gives

$$
n_\delta(\mu)\sim
\frac{[\Phi^{-1}(1-\delta)]^2}{\mu^2\mathcal I}.
$$

This limit fixes the axes and sends the bias to zero. At finite $n$ and finite $\mu$, the exact answer remains the four-letter product law.

## Calibration Choices and Robust Directed Readout {#ou-tft-rotation-calibration-readout}

One explicit input choice is $\mu=|c_p(T)|$ from the [single-prime phase preparation](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity). Its earlier calibration gives $\mu\sim\log p/(\sqrt p\log T)$ for fixed prime $p$. For fixed quarter-turn axes with $\mathcal I>0$, substitution yields

$$
n_\delta(T)\sim
\frac{[\Phi^{-1}(1-\delta)]^2p}{\mathcal I(\log p)^2}\log^2T.
$$

The [growing-prime calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) and [clipped-score preparation](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration) can supply their own $\mu$. These are choices of input bias; the RH zero-phase calibration and hidden correlated parity preparation retain their stated premises. The geometric identities use the listed rotations and axis inner products alone.

For fixed probe and directed analyzer, let $\eta$ bound the absolute measurement-mean error. The two clean means are separated by $2\mu|q\,m\cdot Kv|$, so their error intervals are strictly disjoint exactly when $\eta<\mu|q\,m\cdot Kv|$. Optimal calibration raises this threshold to $\mu G$. This is a margin for a mean reading; finite-sample risk still comes from the corresponding experiment. If uncertainty instead concerns spherical directions or coordinate-box errors, use the error model of [spherical-cap and coordinate-box separation](appendix-g-spherical-cap-box-distance.md) to calculate the effective margin. Readout direction, axis and angle calibration, hidden resources, and the complete-call interface together determine the available information.

## Robust Prime-Phase Weights and Recordwise Sensitivity {#ou-tft-rotation-robust-prime-phase}

`MODEL / ARGUED` The clipped calibration above uses one particular cosine score. We now allow an unknown fixed phase frame at every prime and determine both the minimax weight and the separate scale for phase errors that change from record to record. All logarithms are natural and $T$ is sufficiently large. Put

$$
Y=\left\lfloor\frac{\sqrt T}{\log T}\right\rfloor,
\qquad w_p=\frac{\log p}{\sqrt p},
\qquad a_T=\frac{T}{2\pi N(T)},
\qquad \sum_{p\le Y}(c_p^2+s_p^2)=2.
$$

The real coefficients are selected before the offsets. Here $N(T)$ counts positive zero ordinates $0<\gamma\le T$ with analytic multiplicity, and $\mathbb E_T$ is their equally weighted average. Fix a known radius $0\le\eta<\pi/2$; the asymptotic guarantees below keep $\eta$ fixed. Let the offsets $\delta_p$ be fixed across fresh records, common to both hypotheses, and satisfy $|\delta_p|\le\eta$. For a zero ordinate $\gamma$ define

$$
X=\sum_{p\le Y}\bigl[c_p\cos(\gamma\log p+\delta_p)+s_p\sin(\gamma\log p+\delta_p)\bigr].
$$

Writing $A_p=(c_p-i s_p)e^{i\delta_p}$ and $Z=\sum_{p\le Y}A_p e^{i\gamma\log p}$ gives $X=\Re Z$ and $|A_p|^2=c_p^2+s_p^2$. The frozen classical RH theorem [@thm-ou-ch03-imported-rh] supplies the critical-line phases. The [earlier clipped-score proof](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration) derives from [C.1's sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) the following estimate for a reduced positive-integer ratio $x=A/B>1$ with $x\le T$:

$$
\mathbb E_Te^{i\gamma\log x}
=-a_T\frac{\Lambda(x)}{\sqrt x}
+O\!\left(\frac{\sqrt{AB}\,\log^2(3T)}{N(T)}\right),
$$

Here $\Lambda(x)=0$ except at integer prime powers; the average is exactly $1$ at $x=1$, and conjugation covers $x<1$. Since

$$
\sum_{p\le Y}|A_p|\sqrt p
\le\sqrt{2\sum_{p\le Y}p}=O(Y),
$$

the first moment is uniform in both the coefficients and the offsets:

$$
\begin{aligned}
\mathbb E_TX
&=-a_T\sum_{p\le Y}w_p(c_p\cos\delta_p+s_p\sin\delta_p)
+O\!\left(\frac{Y\log^2T}{N(T)}\right)\\
&=-a_T\sum_{p\le Y}w_p(c_p\cos\delta_p+s_p\sin\delta_p)
+O(T^{-1/2}).
\end{aligned}
$$

For the second moment, use $X^2=(\Re Z^2+|Z|^2)/2$. The diagonal of $|Z|^2$ is $\sum|A_p|^2=2$. The $p^2$ terms in $Z^2$ have total main term $O(a_T)$ because $\sum|A_p|^2(\log p)/p$ is bounded; unique factorization makes every product $pq$ and ratio $p/q$ with distinct primes nonresonant. After reciprocation where needed, all frequencies are at most $Y^2\le T$. The uniform error in all nonconstant terms, including $p^2$, is bounded by

$$
C\frac{\bigl(\sum_{p\le Y}|A_p|\sqrt p\bigr)^2\log^2T}{N(T)}
=O\!\left(\frac{Y^2\log T}{T}\right)=O(1/\log T).
$$

Thus

$$
\mathbb E_TX^2=1+O(1/\log T)
$$

uniformly for every normalized coefficient choice and every fixed offset frame. Here we also used $N(T)\sim T\log T/(2\pi)$ and $a_T=1/\log T+O(1/\log^2T)$. The moment error constants are in fact uniform over unrestricted real fixed offsets; the radius constraint enters the game below. The derivation uses precisely the RH phase input and the previous C.1 estimate, with no probabilistic independence assertion about the zero phases.

The [earlier Mertens calculation](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) gives $2\|w\|_2^2=(\log Y)^2+O(\log Y)$; combining this with $\log Y=\tfrac12\log T-\log\log T+o(1)$ gives $a_T\sqrt2\,\|w\|_2\to1/2$. If the offsets are known, Cauchy--Schwarz makes the leading signed drift largest at

$$
(c_p,s_p)=\frac{\sqrt2\,w_p}{\|w\|_2}(\cos\delta_p,\sin\delta_p),
$$

and the resulting maximum of $-\mathbb E_TX$ is $1/2+o(1)$. For unknown fixed offsets, let $D(c,s;\delta)$ denote the leading positive drift $a_T\sum w_p(c_p\cos\delta_p+s_p\sin\delta_p)$. The matched positive-cosine choice

$$
c_p=\frac{\sqrt2\,w_p}{\|w\|_2},\qquad s_p=0
$$

has $D\ge a_T\cos\eta\sqrt2\,\|w\|_2$, hence gives $\cos\eta/2+o(1)$ uniformly in the offsets. Conversely, average the two admissible common frames $\delta_p=+\eta$ and $\delta_p=-\eta$ over all $p$. Their average drift is $a_T\cos\eta\sum w_pc_p\le a_T\cos\eta\sqrt2\,\|w\|_2$. Therefore

$$
\max_{\sum(c_p^2+s_p^2)=2}\ \min_{|\delta_p|\le\eta}[-\mathbb E_TX]
=\frac{\cos\eta}{2}+o(1).
$$

This is the sharp fixed-offset minimax statement. It is a game in which the same unknown frame is used under both hypotheses and on every fresh record; it does not describe recordwise phase noise.

When only two moments are retained, reuse the [earlier two-point lemma](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration). Write $m=\mathbb E_TX<0$ and $v^2=\mathbb E_TX^2$. For $\alpha=-2m/v^2$, the odd bounded calibrator $g(X)=\operatorname{clip}_{[-1,1]}(\alpha X)$ obeys

$$
\mathbb Eg(X)\le\alpha m+\frac{\alpha^2v^2}{4}=-\frac{m^2}{v^2}.
$$

The bound is best possible from these moments alone: put mass $m^2/v^2$ at $v^2/m$ and the remaining mass at $0$. Every odd $|g|\le1$ then has absolute mean at most $m^2/v^2$, and the displayed clip attains it. For any coefficient choice, some admissible offset has $|m|\le\cos\eta/2+o(1)$. Indeed, if the actual mean changes sign along the common path $\delta_p=t$, $-\eta\le t\le\eta$, continuity gives a zero; otherwise orient the score so that $-m$ is nonnegative, average its two endpoint values, and apply the same Cauchy--Schwarz bound. If $m=0$, equal masses at $\pm v$ make every odd calibrator have mean zero; for $m>0$, reverse orientation. Together with $v^2=1+o(1)$, this gives the upper bound $\cos^2\eta/4+o(1)$ in the abstract moment-information game; the matched clip below attains the same guarantee. The worst-case laws range over general real distributions with the prescribed moments. This neither identifies the actual empirical zero-phase law with that extremal law nor determines its optimal clipped score.

For the matched choice, take

$$
f_\eta=\operatorname{clip}_{[-1,1]}(\cos\eta\,X).
$$

The pointwise inequality $|\operatorname{clip}_{[-1,1]}u-u|\le u^2/4$ and the preceding moments give, uniformly over fixed offsets,

$$
\mathbb E_Tf_\eta
\le\cos\eta\,\mathbb E_TX+\frac{\cos^2\eta}{4}\mathbb E_TX^2
\le-\frac{\cos^2\eta}{4}+o(1).
$$

Simultaneously shifting every phase by $\pi$ changes $X$ and $f_\eta$ to their negatives, so the preparation remains Haar-balanced. With the same parity masks and forward directed quarter-turn $j$ readout as in the earlier calibration, set

$$
\Pr(\tau=1\mid\gamma,h)=\frac{1+h f_\eta}{2}.
$$

Independently redraw the ordinate and this Bernoulli preparation on every trial, and draw two mutually independent fair masks independent also of the ordinate, $h$, and $\tau$; set $\epsilon_3=\tau\epsilon_1\epsilon_2$. Ordinates, parity labels, and control records remain hidden, with only a complete ordinary call supplied each time. The fixed frame is common to the two hypotheses, and the sign of the mean is known from the displayed bound. Write $\mu=-\mathbb E_Tf_\eta>0$; uniformly for sufficiently large $T$, $\mu\ge\cos^2\eta/8$. Relabeling the known negative sign makes the forward $j$ reading have mean $h\mu$. Hoeffding's bound for a majority of $n$ fresh complete calls is therefore

$$
\Pr(\text{wrong majority})
\le e^{-n\mu^2/2}
\le\exp\!\left[-\frac{n\cos^4\eta}{128}\right].
$$

For fixed target risk $r\in(0,1/2)$, it suffices to take $n\ge\lceil128\cos^{-4}\eta\log(1/r)\rceil$, giving $O_{\eta,r}(1)$ fresh full calls. This decision uses the common sign and lower bound, without needing the exact offset-dependent value of $\mu$. The preparation still pays for evaluating $\pi(Y)\sim2\sqrt T/(\log T)^2$ prime phases per trial, phase precision, zero drawing, and the control resources.

The quantifiers change when phase errors vary by record. Regard the raw score as $X(\theta)=\sum[c_p\cos(\theta_p+\delta_p)+s_p\sin(\theta_p+\delta_p)]$ on the full torus $(\mathbb R/2\pi\mathbb Z)^{\pi(Y)}$. Its exact modulus is

$$
W_T(\varepsilon):=\sup_{\theta,\,|e_p|\le\varepsilon}
|X(\theta+e)-X(\theta)|
=2\sin(\varepsilon/2)\sum_{p\le Y}\sqrt{c_p^2+s_p^2},
\qquad 0\le\varepsilon\le\pi.
$$

Indeed, write each summand as $r_p\cos(\theta_p-\phi_p)$. The cosine difference identity gives $|\Delta_p|\le2r_p\sin(\varepsilon/2)$. Set $e_p=\varepsilon$ in every coordinate and choose each midpoint phase so that all sine factors equal $+1$, or all equal $-1$, attaining equality; zero coefficients cause no difficulty. In particular, the optimal global Lipschitz constant for the coordinate maximum norm is exactly $\sum r_p$. For the matched positive-cosine weights, the prime number theorem gives $\vartheta(u):=\sum_{p\le u}\log p\sim u$, and partial summation gives

$$
\sum_{p\le Y}\frac{\log p}{\sqrt p}
=\frac{\vartheta(Y)}{\sqrt Y}+\frac12\int_2^Y\frac{\vartheta(u)}{u^{3/2}}\,du
\sim2\sqrt Y.
$$

Together with $\|w\|_2\sim\log Y/\sqrt2$, this yields

$$
\sum_{p\le Y}c_p\sim\frac{4\sqrt Y}{\log Y},
\qquad
W_T(\varepsilon)=\frac{8\sqrt Y}{\log Y}(1+o(1))\sin(\varepsilon/2).
$$

Since $\varepsilon/\pi\le\sin(\varepsilon/2)\le\varepsilon/2$ on $[0,\pi]$, the raw modulus tends to zero exactly when $\varepsilon=o(\log Y/\sqrt Y)$, whose order in $T$ is $\log^{3/2}T/T^{1/4}$. For fixed raw tolerance $\rho>0$ and sufficiently large $T$, the exact threshold for $W_T(\varepsilon)\le\rho$ is

$$
\varepsilon\le2\arcsin\!\left(\frac{\rho}{2\sum_{p\le Y}c_p}\right)
=\frac{\rho\log Y}{4\sqrt Y}(1+o(1)).
$$

The scalar map $x\mapsto\operatorname{clip}_{[-1,1]}(\cos\eta\,x)$ has Lipschitz constant $\cos\eta$. Thus even record-varying perturbations change each score by at most $B_T:=\cos\eta\,W_T(\varepsilon)$ and its mean by at most $B_T$. A common deterministic perturbation function of the ordinate, with independent fresh preparation randomness, preserves iid trials. A perturbation depending also on $h$ or the past need not preserve iid trials. Provided every call still freshly draws its ordinate, prepares parity, and draws fair masks as specified, the uniform pointwise bound gives the relabeled directed reading $U_k\in\{\pm1\}$ the conditional signed contrast

$$
h\,\mathbb E[U_k\mid\mathcal F_{k-1},h]\ge\mu-B_T\ge b>0,
$$

where $\mathcal F_{k-1}$ is the previous trial history. Conditional Hoeffding then still gives $\Pr(\text{wrong majority})\le e^{-nb^2/2}$. For example, $B_T\le\cos^2\eta/16$ permits $b=\cos^2\eta/16$. These sample bounds depend on the fresh preparation; without the conditional mean control they imply no majority-risk guarantee. The necessary error scale on the full torus concerns the raw score alone, and asserts neither a necessary scale for the actual zero samples nor optimal sensitivity of the clipped score.
