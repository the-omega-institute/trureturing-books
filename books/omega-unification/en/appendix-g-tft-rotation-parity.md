# TFT Rotation Axes, Parity Retention, and Complete-Call Risk {#ou-tft-rotation-parity}

`MODEL / ARGUED` The [coordinate-axis TFT parity readout](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity) transfers the entire hidden product of three signs into one directed spherical reading. What is lost when the three known axes and angles change, and which configurations retain all parity information? The largest singular value of three cross-product operators answers both questions. We first prove the one-call optimum and the exact perfection criterion for arbitrary axes and angles. At quarter turns, we then reduce every adaptive complete-call experiment exactly to independent four-letter sampling, obtaining its finite risk and local asymptotic constant. These are written derivations within the stated model, not formalized in this book.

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
