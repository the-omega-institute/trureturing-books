# First Visible Order and Optimal Native Slot Readout

`MODEL / ARGUED` Two actual paths can match their complete clocks and signed spin returns while differing in the chronological order of marks sensed along them. The [path pairs (PO1)–(PO8)](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-path-order) give such a Thue–Morse family. This page determines its first visible mark order and the largest signal retained when each native slot reads only its own mark. One signed central rank attains the optimum. It also supplies an exact common ternary simulator for adaptive classical setting choices and arbitrary quantum inputs. Adding one fixed marker preserves an order difference under free changes of cut, reversal, and relabeling, detected by the trace of a two-dimensional connection.

The results below are written derivations within the stated model and are not formalized in this book. The actual geometry and mirrored sensing follow PO1–PO8. Finite arithmetic and phase flags follow [PF1–PF6](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-path-fed-parity).

## The common sampler and first visible order {#ou-ordered-mark-law}

Fix the registered starting point $P$, put $U_0=A,V_0=B$, and define

$$
U_{n+1}=U_nV_n,\qquad V_{n+1}=V_nU_n,\qquad m=2^n,\quad n\ge1.
$$

Each letter is an actual waist-sphere loop from PO1. Both words use the same mirrored nonnegative forms $\alpha,\beta$ and schedule within each letter. Write $a_W=\alpha(\dot\gamma_W)$ and $b_W=\beta(\dot\gamma_W)$. Then $a_W+b_W$ is independent of $W$, and its integral over each letter block is one. Draw $k$ independent time proposals with density $\rho=(a_W+b_W)/m$, then sort them chronologically. A sampled mark is $A$ or $B$, encoded as $s_i=+1$ or $-1$. Coincident times and points of zero density have probability zero. Both paths share the proposal law, starting point, and normalization. Proposal times remain private, and a full mark record here is the sorted sign string.

Let $\mathbb P_W^{(k)}$ denote the law of all ordered marks. For any $\ell=\ell_1\cdots\ell_k$, its exact expression retains repeated sampling within a block

$$
\mathbb P_W^{(k)}(\ell)
=\frac{k!}{m^k}
\sum_{\substack{h_1+\cdots+h_m=k\\
W_1^{h_1}\cdots W_m^{h_m}=\ell}}
\frac1{h_1!\cdots h_m!}.
\tag{OM1}
$$

Here $h_j\ge0$, and a zeroth power is the empty word. Ordering the $h_j$ times within one block gives $1/h_j!$. Equivalently, (OM1) is $k!m^{-k}[\ell]\prod_j\exp(X_{W_j})$, where $X_A=X,X_B=Y$ are noncommuting variables.

Put

$$
K_n=2^{(n-1)(n-2)/2},\qquad k=n+1,\qquad
c_n=\frac{(n+1)!K_n}{m^{n+1}},\qquad
b_j=(-1)^j\binom nj\quad(0\le j\le n).
$$

The full mark laws satisfy

$$
\begin{aligned}
\mathbb P_{U_n}^{(r)}&=\mathbb P_{V_n}^{(r)}&& (0\le r\le n),\\
\mathbb P_{U_n}^{(n+1)}(s)-\mathbb P_{V_n}^{(n+1)}(s)
&=\frac{c_n}{2}\sum_{j=0}^n b_js_{j+1}.
\end{aligned}
\tag{OM2}
$$

The proof continues PO8 directly. Set $P_n=\prod_{U_n}\exp(X_{W_j})$, $Q_n=\prod_{V_n}\exp(X_{W_j})$, and $D_n=P_n-Q_n$. Then $D_{n+1}=D_nQ_n-Q_nD_n$, with $(Q_n)_1=2^{n-1}(X+Y)$. The leading term of $D_1$ is $[X,Y]$. Thus every difference below degree $n+1$ vanishes, and the leading term is

$$
(D_n)_{n+1}
=\frac{K_n}{2}\sum_{j=0}^n(-1)^j\binom nj
(X+Y)^j(X-Y)(X+Y)^{n-j}.
\tag{OM3}
$$

The initial case follows from $[X,Y]=[(X-Y),X+Y]/2$. Taking the right commutator of (OM3) with $2^{n-1}(X+Y)$ gives the next formula by the binomial recurrence, with $K_{n+1}=2^{n-1}K_n$. Each mark word receives coefficient $s_{j+1}$ from the factor $X-Y$ at position $j+1$. Substitution in (OM1) proves (OM2) and shows that this order is visible. The case $r=0$ is the common empty record.

## The exact optimum when each slot reads its own mark {#ou-ordered-native-optimum}

Fix a left prime $p$, its registered unit axis $e$, and a finite nonempty zero catalogue. Let $\mu=m_p(T)$ be the exact calibration mean from PF2. The setting class uses the same axis $e$ at every slot. Each slot has a preselected function $r_i\colon\{\pm1\}\to[-1,1]$ whose target depends only on its own sorted mark $s_i$. The functions remain fixed within a call. Between calls they may be chosen classically from previous public outputs. Private mixtures of settings are also allowed. Define

$$
\alpha_k=\left(\frac{|\mu|}{2}\right)^k,\qquad
B_n=\binom n{\lfloor n/2\rfloor},\qquad
\Delta=\alpha_k2^nc_nB_n
=\frac{|\mu|^{n+1}c_nB_n}{2}.
\tag{OM4}
$$

The exact maximum coefficient difference in this class is

$$
\max_{r_1,\ldots,r_k}
\left|\alpha_k\mathbb E_{U_n}\prod_i r_i(s_i)
-\alpha_k\mathbb E_{V_n}\prod_i r_i(s_i)\right|=\Delta.
\tag{OM5}
$$

The proof uses the entire convex domain of each unary function. Its two values form a square with vertices $+1,-1,+s,-s$, so every function is a mixture of these four. The product readout is linear in each slot, and it suffices to check vertex settings. Their products are $\pm\prod_{i\in J}s_i$. By (OM2) and orthogonality under uniform signs, the expectation difference is nonzero only for $J=\{j+1\}$, when it equals $\pm2^nc_nb_j$. The largest absolute value is (OM5). This also gives a finite exact replay rule through (OM1) and the four-vertex expansion.

Choose either central index $j_*$ with $\binom n{j_*}=B_n$ and set

$$
r_{j_*+1}(s)=(-1)^{j_*}s,\qquad r_i=1\quad(i\ne j_*+1).
\tag{OM6}
$$

The word $V_n$ interchanges $A,B$ throughout $U_n$, so the common sampler couples their signs by $s\mapsto-s$. Each single mark has opposite expectations under the two paths. The optimal coefficients are therefore exactly

$$
d_U=+\Delta/2,\qquad d_V=-\Delta/2.
\tag{OM7}
$$

The optimum concerns a fixed common singleton axis and one scalar function per slot. Jointly programming a slot from several marks, changing the slot axes, or controlling settings quantum mechanically within a call defines a larger experiment class.

## The forward native product, flags, and rank-two normalization {#ou-ordered-native-product}

`MODEL` We posit a $k$-gate experiment. A path sensor traverses the actual word $W$, while the two-qubit register stays at $P$ with identity storage. After the return, execute $k$ forward native gates in order $1,\ldots,k$, each lasting the same $\delta_{\rm nat}$. Zeros, offsets, six fair phase switches, and auxiliary randomness are independent across slots and independent of path proposals and quantum inputs. All marks, native labels, and slot signs remain private. Only the total flag and final quantum output are public.

Use the base phases of PF2 and write $\varepsilon_{i,p}$ for the switch of the selected coordinate. Choose the slot sign by

$$
\Pr(F_i=f\mid\varepsilon_i,s_i)
=\frac{1+f\operatorname{sgn}(\mu)r_i(s_i)\varepsilon_{i,p}}2,
\qquad \operatorname{sgn}(0)=0.
\tag{OM8}
$$

Every probability is valid because $|r_i|\le1$, including boundary values. When $\mu=0$, use a fair slot sign without division. For the actual gate label $\xi_i\in\{\pm1\}^6$, the switch average from PF2 gives

$$
\Pr(\xi_i,F_i=f\mid s_i)
=2^{-7}\bigl(1+f|\mu|r_i(s_i)\xi_{i,p}\bigr).
$$

Split the label into left and right triples $\xi_{i,L},\xi_{i,R}$ and put $u_\zeta=(1+\zeta_1i+\zeta_2j+\zeta_3k)/2$. The actual gate matrix is $\mathsf G_i=U(u_{\xi_{i,L}})\otimes\overline{U(u_{\xi_{i,R}})}$, and one execution applies $\mathsf G_k\cdots\mathsf G_1$. The unweighted slot average is complete depolarization $\mathcal D_4=\mathcal D\otimes\mathcal D$. Its sign-weighted block is $|\mu|r_i(\mathscr L_C\otimes\mathcal D)/2$, where $C=[e]_\times$, $\mathscr L_R(I)=0$, and $\mathscr L_R(\sigma(v))=\sigma(Rv)$. Slots are independent conditional on all marks. With $F=\prod_iF_i$, the weighted Bloch product in the actual forward order and the full channel are

$$
\begin{aligned}
R(s)&=\left(\frac{|\mu|}{2}r_k(s_k)C\right)\cdots
\left(\frac{|\mu|}{2}r_1(s_1)C\right),\\
\Upsilon_W(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f d_W(\mathscr L_{C^k}\otimes\mathcal D)(A)\right],\\
d_W&=\alpha_k\mathbb E_W\prod_i r_i(s_i).
\end{aligned}
\tag{OM9}
$$

The product uses forward slots throughout. Its rightmost matrix acts first, preserving the actual execution order. Expanding $\mathbf1_{\{F=f\}}=(1+f\prod_iF_i)/2$, the unweighted term gives $\mathcal D_4^k=\mathcal D_4$, and conditional independence gives $R(s)$ for the weighted term. The total flag is fair for every input, and the bracket is the conditional channel given the flag. The identity tensors with any auxiliary system. Discarding the flag gives exactly $\mathcal D_4$.

Choose an oriented orthonormal basis $(a,b,e)$ with $e\times a=b$. Let $\Pi=I-ee^{\mathsf T}$ and let $Q_k$ be the known rotation through $k\pi/2$ about $e$. Since $C^2=-\Pi$,

$$
C^k=Q_k\Pi,\qquad \operatorname{rank}\Pi=2,\qquad\det Q_k=1.
\tag{OM10}
$$

For either parity of $k$, first undo $Q_k$, then undo a rotation through $\pi$ about $e$ when $f=-1$. The left conditional channel becomes the Bloch matrix $\operatorname{diag}(d_W,d_W,0)$. Its Pauli probabilities are

$$
P_d(+)=\frac14+\frac d2,\qquad
P_d(-)=\frac14-\frac d2,\qquad P_d(0)=\frac12.
\tag{OM11}
$$

The signs $+,-$ select $I,\sigma(e)$ respectively. Given $0$, choose $\sigma(a),\sigma(b)$ fairly. Restoring the known rotations and a fair flag, and depolarizing the right qubit, exactly simulates (OM9). The four eigenvalues of the normalized left Choi matrix are $1/4+d/2,1/4-d/2,1/4,1/4$. Here $|d_W|\le\alpha_k\le\pi^{-k}<1/2$, since $|\mu|\le2/\pi$ and $k\ge2$. Thus all channel and simulator probabilities are valid. Conversely, prepare a Bell state of the left qubit and an auxiliary qubit. After the known corrections, a Bell measurement exactly extracts (OM11), merging the last two Pauli outcomes into zero. This retains both nonzero Bloch directions of the rank-two channel.

## A common ternary simulator and exact finite risk {#ou-ordered-native-risk}

If $\Delta=0$, then $\mu=0$, every setting has zero coefficient, and the common law $P_0$ suffices. Assume henceforth that $\Delta>0$. First consider vertex settings. Only singleton vertices have different laws under the two paths. Their laws are necessarily $P_t,P_{-t}$ with $|t|\le\Delta/2$. Starting with $Z\sim P_{\Delta/2}$, keep or reverse its sign using an independent known coin with keep probability $(1+2t/\Delta)/2$. This maps the two hypotheses simultaneously to $P_t,P_{-t}$ and leaves zero unchanged. Every other vertex has the same coefficient under both paths. Discard $Z$ and generate its common $P_d$, whose coefficient is determined exactly by (OM1). For a private four-vertex mixture, draw the vertex first and then apply this processing. This simulates every allowed scalar setting.

By (OM9)–(OM11), the processing from the common experiment $P_{\Delta/2},P_{-\Delta/2}$ to each setting is independent of the unknown path and holds for arbitrary quantum inputs and auxiliary systems. Substitute it at each adaptive classical choice and pad unused samples to the budget. The Bell experiment with the optimal fixed setting (OM6) also extracts every ternary sample. Hence the optimal equal-prior average error with at most $N$ fresh calls is exactly

$$
\begin{aligned}
R_N^*&=\frac{1-\operatorname{TV}
(P_{\Delta/2}^{\otimes N},P_{-\Delta/2}^{\otimes N})}{2}\\
&=\frac12\sum_{u+v+w=N}\frac{N!}{u!v!w!}\,
4^{-(u+v)}2^{-w}\\
&\quad\cdot\min\left\{
(1+\Delta)^u(1-\Delta)^v,
(1-\Delta)^u(1+\Delta)^v\right\}.
\end{aligned}
\tag{OM12}
$$

In particular, $R_0^*=1/2$ and $R_1^*=1/2-\Delta/4$. The ternary score has mean $\pm\Delta/2$. A zero threshold for its sample mean gives the Hoeffding error bound $\exp(-N\Delta^2/8)$. In the other direction,

$$
\chi^2(P_{\Delta/2}\Vert P_{-\Delta/2})
=\frac{2\Delta^2}{1-\Delta^2},\qquad
\operatorname{TV}\le\frac12
\sqrt{\left(1+\frac{2\Delta^2}{1-\Delta^2}\right)^N-1}.
\tag{OM13}
$$

Thus for fixed $0<\delta<1/2$, as $\Delta\downarrow0$, the smallest budget is $\Theta(\Delta^{-2})$. Explicit necessary and sufficient budgets are respectively

$$
N\ge\frac{\log(1+4(1-2\delta)^2)}
{\log(1+2\Delta^2/(1-\Delta^2))},\qquad
N\ge\frac{8\log(1/\delta)}{\Delta^2}
\tag{OM14}
$$

Round the sufficient budget up. When $\Delta=0$, the risk is $1/2$ at every budget. When $\Delta>0$, the ternary laws have common positive support, so no finite budget achieves zero error. Zero calls suffice for $\delta\ge1/2$.

## Extension to different preselected slot axes {#ou-ordered-fixed-axes-extension}

Each slot may also preselect a different left native coordinate. Write the three coordinate calibrations as $\mu_a=m_{p_a}(T)$ and put $\mu_*=\max_a|\mu_a|$. In this extended class, the value $\Delta_*$ obtained by replacing $|\mu|$ with $\mu_*$ in (OM4) gives the exact optimal risk (OM12). If slot $i$ selects axis $e_i$ with calibration $\mu_i$, replace $\alpha_k$ in (OM9) by $\prod_i(|\mu_i|/2)$ and replace $C^k$ by

$$
M=[e_k]_\times\cdots[e_1]_\times,\qquad
\|M\|_{\rm op}\le1,\qquad\operatorname{rank}M\le2.
$$

Here is a common simulator for this larger class. An orientation-preserving singular value decomposition gives $M=O_1\operatorname{diag}(q_1,q_2,0)O_2^{\mathsf T}$, with $O_1,O_2\in SO(3)$ and $0\le q_i\le1$. The zero singular direction absorbs the determinant signs of both orthogonal factors. Draw independent signs $E_1,E_2$ with means $q_1,q_2$. The matrix $Z_E=\operatorname{diag}(E_1,E_2,E_1E_2)$ is a known proper rotation, and

$$
\mathbb E Z_E\operatorname{diag}(d,d,0)
=d\operatorname{diag}(q_1,q_2,0).
$$

Preprocess the channel (OM11) by $O_2^{\mathsf T}$ and postprocess it by random $Z_E$ followed by $O_1$. This gives Bloch matrix $dM$. Generate the negative block of the fair flag by a known $\pi$ rotation in the core plane. The product gain is at most $(\mu_*/2)^k$, so every singleton vertex has symmetric coefficients of magnitude at most $\Delta_*/2$, and all other vertices retain a common law. Composing the earlier coin simulator with this rotation processing gives a common simulator from $P_{\Delta_*/2},P_{-\Delta_*/2}$. Mixtures and adaptive classical choices between calls follow sequentially. Using (OM6) on a coordinate attaining $\mu_*$ achieves (OM12) with $\Delta$ replaced by $\Delta_*$. If $\mu_*=0$, every setting has zero signal. Axes are chosen before a call and independently of unread marks. Coherent operations between slots or axes that depend on marks require separate analysis.

## Small orders, arithmetic scaling, and resources {#ou-ordered-native-scales}

The first two orders have the following exact constants. The table retains the exact finite calibration $\mu=m_p(T)$.

| $n$ | $m$ | $k$ | $c_n$ | Optimal local expectation difference $2^nc_nB_n$ | $\Delta$ | $(d_U,d_V)$ |
| --- | --- | --- | --- | --- | --- | --- |
| $1$ | $2$ | $2$ | $1/2$ | $1$ | $|\mu|^2/4$ | $(|\mu|^2/8,-|\mu|^2/8)$ |
| $2$ | $4$ | $3$ | $3/32$ | $3/4$ | $3|\mu|^3/32$ | $(3|\mu|^3/64,-3|\mu|^3/64)$ |

For $n=1$, (OM2) is $(s_1-s_2)/4$. For $n=2$, it is $3(s_1-2s_2+s_3)/64$, and the optimal setting uses $-s_2$ only in the central slot. The earlier ABA indicator in PF4 gives coefficient difference $3|\mu|^3/128$, so the new difference is exactly four times larger. The earlier interface has coefficients $(3|\mu|^3/128,0)$ on these paths. The new coefficients are the symmetric pair in the table. Their finite risks are given by PF6 and (OM12), respectively.

Frozen classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line input. The [fixed-prime Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) and [zero-counting normalization](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) give

$$
\mu=a_T\ell_p+O(e_T),\qquad
\ell_p=-\frac{2\log p}{\pi\sqrt p}\ne0,\qquad
e_T=o(a_T),\quad a_T\sim(\log T)^{-1}.
$$

For fixed $n,p$, $\Delta\sim c_nB_n|\ell_p|^{n+1}a_T^{n+1}/2$, and the call order at fixed error is $(\log T)^{2(n+1)}$. At finite $T$, (OM4) and (OM8) always use the actual $\mu$. A coordinate with zero calibration gives a flagged channel with zero signal. The Landau asymptotic supplies the scale and nonvanishing at sufficiently large heights.

Each optimal call still draws and sorts $k$ time proposals. Once the central rank is selected, only that time requires local sensing. All other slot targets are constant. A fresh composite contains one actual path of $m$ blocks and $k$ native gates. A budget of $N$ therefore uses $kN$ gates, $kN$ time proposals, and $N$ sensed marks. The model posits that sensing, storage, and setting fit into the common schedule. The stationary register accumulates $t_{\rm p}+mD+k\delta_{\rm nat}+t_{\rm r}$. For the moving carrier, replace $mD$ with the common proper-time integral in PO2. Equal fixed repetition counts preserve equal times. Physical costs of calibration, proposal generation, and controller processing require a separate implementation.

## Signal and sample size with access to every mark {#ou-ordered-full-mark-comparison}

Giving the observer all $k=n+1$ marks defines the classical experiment (OM1). Let $S_0,\ldots,S_n$ be independent fair signs and put $\mathcal V_n=\binom{2n}{n}$. By (OM2), the exact total variations of the full record and the best single-rank mark are

$$
\begin{aligned}
\operatorname{TV}_{\rm all}
&=2^{n-1}c_n\mathbb E\left|\sum_{j=0}^nb_jS_j\right|,\\
\operatorname{TV}_{\rm rank}&=2^{n-1}c_nB_n.
\end{aligned}
\tag{OM15}
$$

For $n=1,2$, $\operatorname{TV}_{\rm all}$ is $1/2,3/8$, respectively, and equals $\operatorname{TV}_{\rm rank}$. In general, Vandermonde's identity gives $\sum_jb_j^2=\mathcal V_n$. Stirling's formula yields

$$
B_n\sim2^n\sqrt{\frac2{\pi n}},\qquad
\mathcal V_n\sim\frac{4^n}{\sqrt{\pi n}},\qquad
\frac{\max_j|b_j|}{\sqrt{\mathcal V_n}}\longrightarrow0.
$$

The characteristic function of the normalized sign sum is $\prod_j\cos(tb_j/\sqrt{\mathcal V_n})$. Its logarithm is $-t^2/2+O(t^4B_n^2/\mathcal V_n)$, proving convergence to a standard normal. The second moment is always one, so the absolute values are uniformly integrable. Their first moments therefore converge to $\sqrt{2/\pi}$. Consequently,

$$
\frac{\operatorname{TV}_{\rm rank}}{\operatorname{TV}_{\rm all}}
\sim\left(\frac\pi n\right)^{1/4},\qquad
\frac{\operatorname{TV}_{\rm native}}{\operatorname{TV}_{\rm all}}
\sim\alpha_k\left(\frac\pi n\right)^{1/4},\qquad
\operatorname{TV}_{\rm native}=\Delta/2.
\tag{OM16}
$$

The fixed-error sample order for raw marks can also be determined. Each $U_n,V_n$ consists of adjacent complementary block pairs, forming $Q=m/2$ boxes. Each box has proposal mass $1/Q$ and contains equal-mass $A,B$ blocks. Conditional on box counts and their order, $l\ge1$ draws in one box produce a sorted binomial pattern. Each pattern has probability $\binom lj/2^l\le1/2$. The last inequality starts at $l=1$ and follows by successive averaging of neighboring binomial probabilities.

Let $R$ be the number of occupied boxes and $u(s)=2^{-k}$ the uniform mark law. Conditional on box counts, each pattern has ratio at most $2^{k-R}$ to $u$. When all boxes are distinct, every mark is independently fair. Revealing boxes one at a time, the conditional probability that draw $i+1$ hits an earlier box is at most $i/Q$. Hence

$$
\frac{(Q)_k}{Q^k}
\le\frac{\mathbb P_W^{(k)}(s)}{u(s)}
\le\mathbb E2^{k-R}
\le\prod_{i=0}^{k-1}\left(1+\frac iQ\right).
\tag{OM17}
$$

Here $(Q)_k/Q^k$ is the probability that all boxes are distinct, interpreted as zero for $k>Q$. For $k=n+1$ and $n\to\infty$, a collision union bound and the exponential bound on the right give $\mathbb P_W^{(k)}(s)=2^{-k}(1+O(k^2/m))$ uniformly over all mark strings under both paths.

Put $H_n=2^nc_n\sqrt{\mathcal V_n}$. Then $H_n\to0$, since $c_n=(n+1)!2^{-(n^2+5n-2)/2}$. Squaring and summing (OM2), and replacing its denominator using (OM17), gives

$$
\chi^2(\mathbb P_{U_n}^{(k)}\Vert\mathbb P_{V_n}^{(k)})\sim H_n^2.
\tag{OM18}
$$

The affinity $A_n=\sum_s\sqrt{\mathbb P_{U_n}^{(k)}(s)\mathbb P_{V_n}^{(k)}(s)}$ also satisfies

$$
1-A_n=\frac12\sum_s
\frac{(\mathbb P_{U_n}^{(k)}(s)-\mathbb P_{V_n}^{(k)}(s))^2}
{(\sqrt{\mathbb P_{U_n}^{(k)}(s)}+\sqrt{\mathbb P_{V_n}^{(k)}(s)})^2}
\sim H_n^2/8.
$$

For $N$ independent full mark records, the chi-squared divergence is $(1+\chi^2)^N-1$, and the affinity is $A_n^N$. The former and the total-variation upper bound give the necessary order $\Omega(H_n^{-2})$. The latter and $1-\operatorname{TV}\le A_n^N$ give the sufficient order $O(H_n^{-2})$. Thus the raw mark record count at fixed error is exactly $\Theta(H_n^{-2})$.

The ratio of the two repetition counts is therefore

$$
\Theta\left(\frac{H_n^2}{\Delta^2}\right)
=\Theta\left(\alpha_k^{-2}\frac{\mathcal V_n}{B_n^2}\right)
=\Theta(\alpha_k^{-2}\sqrt n).
\tag{OM19}
$$

This compares orders as $n\to\infty$ with nonzero calibration. Counting $k$ proposals per repetition gives the same ratio for total proposals. Counting sensed marks gives one per optimal native call and $k$ per full record, with ratio $\Theta(\alpha_k^{-2}/\sqrt n)$. The full-mark interface publishes more information, and the native interface also uses $k$ gates. These counts specify proposals, sensing, and gates separately without assigning them the same physical price.

## Free cuts, reversal, and free thin homotopy {#ou-ordered-free-cut-trace}

Write $\mathcal B$ for the regular actual body. Allow the starting point of a loop to move to any angular position, together with orientation-preserving reparametrization, full traversal reversal, and any ambient isometry of $\mathcal B$, including spatial orientation reversal. A fixed marker leaves distinct paths in this scope of equivalence while preserving all the low-degree spatial readouts. For every $n\ge1$, put

$$
\begin{aligned}
M&=BA^3B^3,&\widehat U_n&=U_nM,&\widehat V_n&=V_nM,\\
m'&=2^n+7,&a_n&=2^{n-1}+3,&b_n&=2^{n-1}+4.
\end{aligned}
\tag{OM20}
$$

Each word contains $a_n$ copies of $A$ and $b_n$ copies of $B$. In the same $P$-registered representative of PO1, both have length $m'\ell_0$, where $\ell_0$ is the single-block length, and duration $m'D$. They share $t_{\rm ref},\tau,C_{\rm leg},U_P$ at every time and have the same full returns $G_0^{m'}$ and signed $S_0^{m'}$. For any one fixed finite family of smooth spatial one-forms, all iterated integrals through degree $n$ still agree. Indeed, appending the common suffix right-multiplies the PO8 difference by $\mathcal S(M)$, whose constant term is one, and introduces no lower-degree term. The clock profiles are compared in this common $P$-registered representative. An arbitrary re-cut can begin inside a leg and changes the time origin. The trace and cyclic mark law below are independent of that cut.

### The marker fixes cyclic registration

The words $U_n,V_n$ consist of adjacent complementary letter pairs. Their internal runs have length at most two, and their initial and final runs have length one. Each marked word therefore has exactly one run $A^3$. The neighboring $B$ runs have lengths $1$–$2$ before it and $3$–$4$ after it. A rotation identifying the words must align this $A^3$. Deleting the common marker would then give $U_n=V_n$, contradicting their different first letters. Reversal exchanges the unequal neighboring $B$ runs and cannot align them either. Globally swapping $A,B$ exchanges the unequal total counts $a_n,b_n$. This excludes rotations, reversal, label swap, and all their combinations.

### A two-dimensional free thin-homotopy invariant

Retain the common mirrored normalized probes $\alpha,\beta$, extending them by zero outside their supporting tubes to all of $\mathcal B$. For any $t>0$, take the auxiliary real $SL_2$ connection there

$$
\mathcal A_t=t(E_{12}\alpha+E_{21}\beta),\qquad
dH=H\mathcal A_t,\qquad H(0)=I_2.
$$

Its transports around the two complete letters are

$$
A(t)=\begin{pmatrix}1&t\\0&1\end{pmatrix},\qquad
B(t)=\begin{pmatrix}1&0\\t&1\end{pmatrix}.
$$

This is a mathematical auxiliary connection along the actual paths. The spin return in PO1 continues to use the original Levi–Civita connection. Write $P_n(t),Q_n(t)$ for the shear products along $U_n,V_n$, and put $R=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$. Complementation gives $Q_n=RP_nR$. Starting from $P_1=A(t)B(t)$, direct multiplication gives $P_n=\left(\begin{smallmatrix}a&b\\b&d\end{smallmatrix}\right)$ for odd $n$ and $P_n=\left(\begin{smallmatrix}a&b\\c&a\end{smallmatrix}\right)$ for even $n$. Consequently,

$$
\begin{aligned}
P_n-Q_n&=
\begin{cases}
\delta_n\operatorname{diag}(1,-1),&n\text{ odd},\\
\delta_n\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right),&n\text{ even},
\end{cases}\\
\delta_1&=t^2,\qquad
\delta_{n+1}=
\begin{cases}
2b\delta_n,&n\text{ odd},\\
(b+c)\delta_n,&n\text{ even}.
\end{cases}
\end{aligned}
\tag{OM21}
$$

The entries here belong to the current $P_n$. After an odd step the two off-diagonal entries are $2ab,2bd$. After an even step the two diagonal entries are $a^2+b^2,a^2+c^2$. Their differences give the recurrence. For $t>0$, the entries $b,c$ are positive, so every $\delta_n>0$. Each off-diagonal entry has linear term $2^{n-1}t$, and the recurrence also gives

$$
\delta_n(t)=2^{n(n-1)/2}t^{n+1}+O(t^{n+2}).
$$

The marker product and the trace difference are exactly

$$
\begin{aligned}
M(t)&=\begin{pmatrix}1+9t^2&3t\\4t+9t^3&1+3t^2\end{pmatrix},\\
\mathcal T_n(t)&=\operatorname{tr}(P_n(t)M(t))
-\operatorname{tr}(Q_n(t)M(t))\\
&=\begin{cases}6t^2\delta_n(t),&n\text{ odd},\\
(t+9t^3)\delta_n(t),&n\text{ even}.
\end{cases}
\end{aligned}
\tag{OM22}
$$

Thus one fixed choice $t=1$ separates every $n$. Re-cutting conjugates loop transport, as does a gauge transformation, so both preserve its trace. If a smooth free homotopy $F\colon S^1\times[0,1]\to\mathcal B$ has differential of rank at most one, then $F^*(d\mathcal A_t+\mathcal A_t\wedge\mathcal A_t)=0$. Cutting the cylinder gives flat transport on a rectangle. Transport along the moving base point conjugates the two boundary loop transports. Their traces therefore agree, and (OM22) is an exact obstruction to free thin homotopy. All paths lie in the same strongly convex waist-sphere cap of PO1. Contracting along the unique short geodesics to $P$ makes them trivial under both ordinary based and ordinary free homotopy.

The obstruction also survives the stated ambient isometries. A free thin homotopy preserves the integral of every one-form, by Stokes' theorem and $F^*d\omega=0$. Let $[A],[B]$ denote the oriented integration currents along the two lobes. Both paths have current $a_n[A]+b_n[B]$, supported on the embedded figure-eight whose lobes meet only at $P$. Suppose an ambient isometry, followed by an optional full reversal, made one path freely thin-homotopic to the other. Equality of currents forces the isometry to preserve this support and its unique vertex of valence four, $P$, inducing a signed permutation of the two lobes. The positive unequal weights $a_n,b_n$ force the effective permutation to fix each lobe and its direction. With no full reversal, the letter order is preserved. With full reversal, both lobe directions must also reverse, leaving the positive word in reverse order.

Both cases preserve the shear trace. Indeed, label swap is simultaneous conjugation by $R$, and $A(t)^{\mathsf T}=B(t)$ makes the trace of a reversed word equal the trace of its complement. Physical full reversal also inverts loop transport, and $\operatorname{tr}(H^{-1})=\operatorname{tr}H$ in $SL_2$. Together with (OM22), this excludes these free thin equivalences. The current argument also applies to ambient diffeomorphisms.

### Exact unitary trace from one rational extension {#ou-ordered-rational-projective-trace}

`MODEL / ARGUED` One fixed rational unitary encoding separates every marked pair of the same actual-body family (OM20), for all $n\ge1$. Encoders generated by the original 64 gates fail already at $n=1$ with this same marker and squared trace. The [existing single-generator extension](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate) suffices. The interface reads each $A,B$ label along the route and controls a coherent register kept at $P$. This deterministic control interface is separate from the random flags in (OM8).

Write $\mathsf U(q)$ for the two-dimensional unitary representation of unit quaternions, with $\mathsf U(pq)=\mathsf U(p)\mathsf U(q)$ and $\operatorname{tr}\mathsf U(q)=2\operatorname{Re}q$. Fix

$$
\begin{aligned}
g&=(3+4i)/5,& a&=g^2=(-7+24i)/25,& b&=(-7+24j)/25,\\
q(A)&=a,&q(B)&=b,&q(W_1\cdots W_L)&=q(W_1)\cdots q(W_L),\\
\chi(W)&=\left|\frac{\operatorname{tr}\mathsf U(q(W))}{2}\right|^2
=\bigl(\operatorname{Re}q(W)\bigr)^2.
\end{aligned}
\tag{OM25}
$$

Both $a,b$ have norm one. We prove $\chi(\widehat U_n)\ne\chi(\widehat V_n)$ for every $n\ge1$. Squaring the trace removes the sign of the quaternion representative.

First consider the native alphabet. Every factor of a native gate is a Hurwitz unit, so the factors of native gate words stay in this group. Hurwitz units modulo $\{\pm1\}$ form $A_4$, acting by conjugation as even permutations of the four vertices of a regular tetrahedron. The classes of $1,i,j,k$ form its normal Klein subgroup $K$. Nonidentity elements have order two or three, and every element of order two lies in $K$. For any one-sided encoders obtained from native gate words, let $x,y$ be the classes of $q(A),q(B)$ in $A_4$. The first marked pair has classes $xy^2x^3y^3$ and $yxyx^3y^3$. If $x$ has order three, then $x^3=1$, and cyclic rotation reduces both words to $xy^5$. If $x=1$ or $y=1$, they agree directly. If both have order two, they commute in $K$. The remaining case has $x$ of order two and $y$ of order three. The first class is $xy^2x$, conjugate to $y^2$, and the second is $(yx)^2$. Since $A_4/K$ has order three, $yx\notin K$, so both classes have order three. The squared real parts for projective orders one, two and three are respectively $1,0,1/4$. Thus every case gives the same $\chi$.

The obstruction also holds factorwise for the full bilateral observable. If the bilateral product along a route is $(q_L,q_R)$, then

$$
\left|\frac{\operatorname{tr}\bigl(\mathsf U(q_L)\otimes
\overline{\mathsf U(q_R)}\bigr)}4\right|^2
=(\operatorname{Re}q_L)^2(\operatorname{Re}q_R)^2.
$$

When both encoders have Hurwitz factors, the squared traces of the first marked pair agree separately on each side. Thus no fixed native-derived encoder separates every marked pair under this marker and trace observable.

Here is the full recurrence for (OM25). Put $p_n=q(U_n)$ and $q_n=q(V_n)$, with integer numerators

$$
\begin{aligned}
p_n&=\frac{r_n+x_ni+y_nj+z_nk}{25^{2^n}},&
q_n&=\frac{r_n+y_ni+x_nj-z_nk}{25^{2^n}},\\
(r_0,x_0,y_0,z_0)&=(-7,24,0,0),&
s_n&=x_n+y_n,&d_n&=x_n-y_n,\\
r_{n+1}&=r_n^2-2x_ny_n+z_n^2,&
x_{n+1}&=(r_n-z_n)s_n,&y_{n+1}&=(r_n+z_n)s_n,\\
s_{n+1}&=2r_ns_n,&d_{n+1}&=-2s_nz_n,&z_{n+1}&=s_nd_n.
\end{aligned}
\tag{OM26}
$$

Swapping $i,j$ and negating $k$ is a quaternion automorphism taking $p_n$ to $q_n$. Expanding $p_nq_n$ gives (OM26), and $q_np_n$ gives its swapped counterpart. Every imaginary numerator remains divisible by four, and $r_n$ stays odd, so $s_n$ never vanishes. Starting from $d_0=24,z_0=0$, the recurrence gives $d_n\ne0,z_n=0$ for even $n$, and $d_n=0,z_n\ne0$ for odd $n$.

Exact multiplication gives the marker quaternion

$$
T=q(M)=ba^3b^3=
\frac{1937282249+3391245000i+4162254432j+2162160000k}{25^7}.
$$

Denote these four integer numerators by $T_0,T_i,T_j,T_k$. We have $T_i-T_j=-771009432\ne0$ and $T_k\ne0$. For $L=2^n+7$, the difference of the marked scalar numerators is

$$
25^L\bigl(\operatorname{Re}(p_nT)-\operatorname{Re}(q_nT)\bigr)
=-d_n(T_i-T_j)-2z_nT_k\ne0.
\tag{OM27}
$$

Only the first term is nonzero for even $n$, and only the second for odd $n$. We must also exclude opposite scalars. The integer quaternion numerator of each letter is $(1,0,0,0)$ modulo four. Hence the scalar numerators of both marked words of length $L$ are one modulo four. Their sum is two modulo four and cannot vanish. Together with (OM27), this excludes both equality and opposite signs, so their squares differ. This proves every $n\ge1$.

The trace has the required symmetries. Cyclic re-cutting and gauge changes conjugate the loop product. For a cut inside a lobe, take the auxiliary unitary connection $\mathcal C=\theta(i\alpha+j\beta)$ with $dH=H\mathcal C$, where $\cos\theta=-7/25,\sin\theta=24/25$. Its full-lobe transports are $a,b$, so the moving-base-point conjugacy argument applies. Global label swap is conjugation by $(i+j)/\sqrt2$. The anti-automorphism $J(q)=k\bar q\bar k$ fixes $i,j$ and preserves real parts, so reversing the entire positive word also preserves its trace. Label swap, word reversal and re-cutting here act on the entire marked word. Physically reversing traversal of this same connection inverts the loop product, and a unit quaternion and its inverse have the same real part. These operations and their combinations preserve $\chi$, and connect to the scope of ambient isometries established by the preceding current argument.

An exact gate certificate connects (OM25) to the actual alphabet. Write $(u,v)$ for $Z\mapsto uZ\bar v$, multiplying factor pairs componentwise in the same order. Put $s=(1+i+j+k)/2$ and take native letters $h=(s,s)$ and $e=(s,-js)$, where $-js=(1-i-j+k)/2$. With the existing extension $t=(g,g)$,

$$
\begin{aligned}
c&=he^{-1}=(1,j),&
w&=tctc^{-1}=(g^2,1)=(a,1),\\
hwh^{-1}&=(sas^{-1},1)=(b,1),&sis^{-1}&=j.
\end{aligned}
\tag{OM28}
$$

Indeed, $jgj^{-1}=g^{-1}$, so the right factor of $w$ is $gjgj^{-1}=1$. A native inverse is one letter of the original eight-by-eight alphabet. Products in (OM28) act from the rightmost factor first, so $w$ applies $c^{-1},t,c,t$ in time order. Expanded, $w$ uses two extension letters and four native letters. Padding the $a$ macro with the identity word $hh^{-1}$ makes it use the same two extension letters and six native letters as $hwh^{-1}$. Stipulating a common duration for each slot type gives matching gate schedules for both labels and all $L$ blocks. Thus one added generator suffices, and the first-pair obstruction proves that at least one is necessary. Minimality concerns the number of added generators required by this encoding and trace contract.

`MODEL` Read the label at each traversed lobe and apply its macro while preserving register coherence. The forward column-vector circuit has total product $\mathsf U(q(W_L))\cdots\mathsf U(q(W_1))$. The identity for $J$ above gives it the same trace as (OM25). Prepare the left qubit and a reference qubit in $|\Phi\rangle=(|00\rangle+|11\rangle)/\sqrt2$. The right action is the identity at macro boundaries. The probability of projecting back onto the same Bell state is

$$
\begin{aligned}
\Pr(\Phi\mid W)&=
\bigl|\langle\Phi|(\mathsf U(q(W))\otimes I_2)|\Phi\rangle\bigr|^2
=\chi(W),\\
\Pr(\Phi\mid\widehat U_1)&=(118510574777/25^9)^2,\\
\Pr(\Phi\mid\widehat V_1)&=(2609318894777/25^9)^2.
\end{aligned}
\tag{OM29}
$$

Both rational values follow by directly multiplying $abT,baT$ and taking their scalar parts, and both lie in $[0,1]$. Their difference gives a signal in repeated Bell readouts, with sampling error at any finite repetition count. The model explicitly uses label control along the route, coherent storage, Bell preparation and readout.

### A fixed bilateral program for every finite word {#ou-ordered-fixed-fractran}

`MODEL / ARGUED` After clearing denominators, can one fixed first-divisible list read every finite binary word of the rational TFT gates $a,b$? Two bilateral rules suffice. On the encoding below, exactly one rule fires for each letter, then both fail. This covers the entire marked free-cut family as well.

For a general prescribed gate string, a native bilateral gate has an integer numerator divided by $4$, and the extension has an integer numerator divided by $25$. Write step $j$ as an integer linear map $N_j/d_j$ and multiply the initial integer lift $Z_0$ by $D=\prod_{j=1}^r d_j$. After the first $k$ steps the lift is $(D/\prod_{j=1}^kd_j)N_k\cdots N_1Z_0$, which remains integral at every step. Selecting the intended word from one fixed list also requires proof that the other rules are rejected. We give that proof below for $a,b$.

Let $\mathcal H_{\mathbb Z}$ be the Lipschitz integer quaternions, with $N(q)=q\bar q$. Set

$$
X_A=3+2i,\qquad X_B=3+2j,\qquad N(X_A)=N(X_B)=13,
$$

and let $C_A=25a$, $C_B=25b$, so $N(C_A)=N(C_B)=625$. Use the fixed ordered program $[R_A,R_B]$. For $s\in\{A,B\}$, rule $R_s$ sends an integer state $Q$ to

$$
R_s(Q)=\frac{C_sQ\bar X_s}{25\cdot13}
$$

exactly when every coordinate of the full numerator $C_sQ\bar X_s$ is divisible by $325$. No cancellation is performed before this coordinatewise test.

Choose an integer seed $u$ with $13\nmid N(u)$, including $u=1$. For $W=w_1\cdots w_L$, put

$$
P_k=C_{w_k}\cdots C_{w_1},\qquad
S_k=X_{w_L}\cdots X_{w_{k+1}},\qquad
Q_k=25^{L-k}P_k uS_k,
$$

for $0\le k\le L$, with empty products equal to $1$. The complete encoded input is $Q_0$. The next required letter at $Q_k$ is $w_{k+1}$. If $s=w_{k+1}$, then $S_k=S_{k+1}X_s$ and

$$
C_sQ_k\bar X_s
=25^{L-k}13P_{k+1}uS_{k+1},
$$

so the full numerator is divisible by $325$ and $R_s(Q_k)=Q_{k+1}$. This proves the matching transition over the integers.

The same state rejects the other rule. Reduce modulo $13$ and identify $\mathcal H_{\mathbb Z}/13\mathcal H_{\mathbb Z}$ with $M_2(\mathbb F_{13})$ by

$$
\rho(w+xi+yj+zk)=
\begin{pmatrix}w+5x&y+5z\\-y+5z&w-5x\end{pmatrix},
$$

where $i\mapsto\operatorname{diag}(5,-5)$, $j\mapsto\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ and $k=ij$. These two basis matrices square to $-I$ and anticommute, so $\rho$ preserves multiplication. The four basis images are independent and $\det\rho(q)=N(q)$ modulo $13$. In particular, $u$, every $C_s$, every $P_k$ and $25$ are invertible in this quotient. The two right factors split as

$$
\rho(X_A)=(0,1)^{\mathsf T}(0,6),\qquad
\rho(X_B)=(3,11)^{\mathsf T}(1,5),
$$

with the displayed columns and rows denoted by $a_s,b_s^{\mathsf T}$. The four row-column contractions $b_s^{\mathsf T}a_t$, ordered as $(s,t)=(A,A),(A,B),(B,A),(B,B)$, are $(6,1,5,6)$ in $\mathbb F_{13}$. Thus for $k<L$ we have $\rho(S_k)=\lambda a_{w_L}b_{w_{k+1}}^{\mathsf T}$ with $\lambda\ne0$, so its right kernel is determined by its rightmost factor. For a nonzero rank-one $2\times2$ matrix, the image of its adjugate is its kernel. Modulo $13$, the product $S_k\operatorname{adj}(X_s)$ vanishes exactly when $\ker X_s=\ker S_k$. The rows $(0,6)$ and $(1,5)$ are not proportional, so their right kernels are distinct. Hence

$$
S_k\bar X_s\equiv0\pmod {13}
\quad\Longleftrightarrow\quad s=w_{k+1}
$$

for $k<L$. Since $\bar X_s$ is the adjugate of $X_s$ in this representation, the invertible left factors and the unit $25^{L-k}$ cannot change this zero test. Thus precisely the matching numerator vanishes modulo $13$, while its integer calculation above supplies the factor $25$. A mismatching rule is not coordinatewise divisible by $325$, so the unchanged priority $R_A$ before $R_B$ selects exactly the next letter.

At $k=L$, $S_L=1$ and $Q_L=P_Lu$ is invertible modulo $13$. Hence both $C_sQ_L\bar X_s$ are nonzero modulo $13$, so both rules fail. This also covers $L=0$. There are exactly $L$ firings and then exact stopping.

At the halt,

$$
\frac{Q_Lu^{-1}}{25^L}=q(w_L)\cdots q(w_1).
$$

The preceding identity $J(q)=k\bar q\bar k$ recovers $q(W)$ from this reversed product and preserves the scalar part. For $u=1$ the OM29 observable is therefore exactly

$$
\chi(W)=\frac{\operatorname{Re}(Q_L)^2}{N(Q_L)}.
$$

The existing marked inputs $\widehat U_1,\widehat V_1$ therefore give exactly the two probabilities in OM29, and the argument of (OM27) continues to separate the marked pair for every $n\ge1$.

The state norm at every stage is

$$
N(Q_k)=25^{2(L-k)}625^kN(u)13^{L-k}
=25^{2L}N(u)13^{L-k}.
$$

Thus each firing divides the squared norm by $13$, and equal-length words with the same seed have the same logged norm. On every realized state the minimum of the four coordinate valuations $v_{13}$ is zero because the state is nonzero modulo $13$. With $v_{13}(0)=\infty$, subtracting twice this minimum from $v_{13}(N(Q_k))$ recovers $L-k$. Nonzero rational rescaling $Q\mapsto tQ$ adds $2v_{13}(t)$ and $v_{13}(t)$ to the two valuations respectively, so their difference is a rational-ray invariant. The actual integer rule still depends on the chosen scale. For fixed $u$, the displayed norm bound gives $O(L+1)$ bits for the four coordinates of the input and every state, and the run takes exactly $L$ firings.

The earlier [word-specific guard compilation and literal 64-rule restriction](appendix-a-arc-body-transport.md#ou-short-waist-native-replay) retain their scopes. The guard compilation covers general finite normalized gate strings and builds a list with scalar prime tags that depends on the word. The literal native list repeatedly selects its initial first enabled gate. Here the two bilateral rules are fixed, and the encoded input varies with the word length. The coordinatewise test extends the [right-sided divisibility model of *Omega Math* §16.2](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#sec-om-ch16-omega-fractran-spinor-gate), with the bilateral gate convention of [§15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3). The [mod-$5$ nonvanishing induction in *Omega Math* §14.4](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/en/ch14-adelic-closure-and-hurwitz-primes.md#thm-ch14-reduced-word-non-scalar) supplies the rank-one method, with the particular mod-$13$ argument given in full above. This construction has evidence level `MODEL / ARGUED`. The [frozen scalar FRACTRAN semantics in §16.1](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#sec-om-ch16-scalar-fractran) still concern scalar programs.

The arithmetic state carries the complete word with its unread suffix on the right, so its raw intermediate orientation includes input that has yet to be consumed. Each firing consumes one letter, and the firing count gives the arithmetic beats. Output decoding recovers the same rational gate product and marked trace of OM28–OM29. The geometric microletter schedule, Bell preparation and route controller retain their separately specified models there.

Frozen classical RH continues to supply the separate arithmetic calibration of the prime-phase mean and Landau scale in (OM24). The deterministic unitary trace (OM25)–(OM29) uses rational gate products and route labels, without sampling zeros. These are distinct observable interfaces on the same actual-body route family. Each model separately specifies the physical costs of gate control, storage and readout.


### TFT ternary parity with identical two-slot marginals {#ou-ordered-tft-parity}

For arbitrary known axes and angles, see [rotation axes and parity retention](appendix-g-tft-rotation-parity.md#ou-tft-rotation-parity) for the readout gain, exact parity-retention criterion, and adaptive finite risk at quarter turns.

`MODEL / ARGUED` Any two of three original slots can carry no parity information, while one directed $j$-axis measurement of the fixed forward product $XY^{-1}Z$ recovers the product of all three signs exactly. Three conclusions connect this readout to arithmetic: six fixed bilateral divisibility rules realize it exactly; all eight inputs have the same radial norm log; and under a specified randomized prime-phase preparation, the optimal finite risk of complete calls equals that of a biased-sign experiment, with $\Theta(\log^2 T)$ calls at fixed error. We use the spherical probe and exact arithmetic models, comparing all coordinates in one registered oriented frame.

**Source slots and directed readout.** Fix a latent parity $t\in\{\pm1\}$, draw independent fair masks $\epsilon_1,\epsilon_2$, and set $\epsilon_3=t\epsilon_1\epsilon_2$. The three original labelled slots are

$$
X=\frac{1+\epsilon_1 i}{\sqrt2},\qquad
Y=\frac{1+\epsilon_2 j}{\sqrt2},\qquad
Z=\frac{1+\epsilon_3 k}{\sqrt2},\qquad
\mathcal T=XY^{-1}Z.
$$

Conditional on either $t$, each two-slot sign pair takes its four values with probability $1/4$: any two signs determine the third uniquely. Thus every subset of at most two original labelled slots is uniform, independently of $t$. Access may select slots in advance or choose at most two distinct slots of a fresh triple by a classical adaptive rule using observed signs and independent private randomness. The first sign is fair; conditional on its value, the sign in any distinct second slot remains fair. The entire selection and observation transcript is therefore independent of $t$. This access may reveal the selected signs and their rotors directly, while hiding the complete source input, unread slot and control record; it cannot inspect the raw integer encoding of that input.

Act on unit imaginary quaternions by $q:v\mapsto qv\bar q$. The rightmost factor acts first, so the actual chronology is $Z,Y^{-1},X$, giving

$$
j\ \xrightarrow{\ Z\ }\ -\epsilon_3 i
\ \xrightarrow{\ Y^{-1}\ }\ -\epsilon_2\epsilon_3 k
\ \xrightarrow{\ X\ }\ t j,\qquad
\langle j,\mathcal Tj\overline{\mathcal T}\rangle=t.
$$

This is the required one-axis readout. The sign of the directed Hopf vector must be retained: reporting only the unoriented line $\mathbb Rj$ identifies the two outputs. On the unit $S^2$, the three minor great-circle arcs each have length $\pi/2$; at both joins the incoming and outgoing tangents lie on distinct coordinate axes, giving two orthogonal turns. The coherent two-level version prepares the $+j$ eigenstate and measures $j$. Its two output eigenstates are orthogonal, so each readout again gives $t$ deterministically.

**Six fixed divisibility rules.** Apply the preceding subsection's bilateral $\Omega$-FRACTRAN coordinatewise convention and mod-$13$ representation to the signed axis alphabet $\mathcal A=\{\pm i,\pm j,\pm k\}$. Fix the list $[R_i,R_{-i},R_j,R_{-j},R_k,R_{-k}]$ and, for each $v\in\mathcal A$, put

$$
C_v=1+v,\qquad K_v=3+2v,\qquad
N(C_v)=2,\quad N(K_v)=13,\qquad
R_v(Q)=\frac{C_vQ\overline{K_v}}{13}.
$$

Rule $R_v$ fires exactly when all four integer coordinates of the complete numerator are divisible by $13$, with no cancellation before the test. For any finite chronological word $v_1\cdots v_L$ satisfying $v_{r+1}\ne-v_r$, fix seed $1$ and define

$$
P_k=C_{v_k}\cdots C_{v_1},\qquad
S_k=K_{v_L}\cdots K_{v_{k+1}},\qquad
Q_k=P_kS_k\quad(0\le k\le L),
$$

with empty products equal to $1$ and complete input $Q_0=S_0$. For the matching letter $v=v_{k+1}$, we have $S_k=S_{k+1}K_v$ and $K_v\overline{K_v}=13$. Thus $C_vQ_k\overline{K_v}=13P_{k+1}S_{k+1}$, giving exactly $Q_{k+1}$.

Every wrong rule must also fail. The representation $\rho$ above sends each $K_v$ to a nonzero rank-one matrix and each $C_v,P_k$ to an invertible matrix. For signed coordinate axes, $v\cdot w\in\{-1,0,1\}$, and the scalar part of $K_vK_w$ is $9-4v\cdot w$. It vanishes modulo $13$ exactly when $w=-v$, in which case the full product is $K_vK_{-v}=13$. Hence $K_vK_w\equiv0\pmod {13}$ exactly when $w=-v$. Since $\operatorname{adj}\rho(K_w)=\rho(K_{-w})$, the rank-one adjugate criterion shows that $K_v,K_w$ have the same right kernel exactly when $v=w$. The absence of adjacent inverse letters makes every adjacent rank-one contraction nonzero. Multiplying these contractions shows that every nonempty $S_k$ is nonzero rank one, with the right kernel of its rightmost letter $K_{v_{k+1}}$. Invertible left accumulation preserves the zero test, so

$$
C_vQ_k\overline{K_v}\equiv0\pmod {13}
\quad\Longleftrightarrow\quad v=v_{k+1}\qquad(k<L).
$$

At $k=L$, the state $Q_L=P_L$ is invertible modulo $13$ and every $\overline{K_v}$ is nonzero, so all six rules reject. This includes $L=0$. The program fires exactly $L$ times and halts, with normalized output $Q_L/\sqrt{2^L}$. This uses the rank-one method attributed in the preceding subsection and establishes kernel separation for the six signed axes.

The chronological labels in this experiment are $(v_1,v_2,v_3)=(\epsilon_3k,-\epsilon_2j,\epsilon_1i)$. Adjacent axes differ, satisfying the condition above. Norm multiplicativity gives $N(Q_k)=N(P_k)N(S_k)$, so the endpoint and common radial log are

$$
\frac{Q_3}{\sqrt8}=\mathcal T,\qquad
\frac{Q_3j\overline{Q_3}}8=tj,\qquad
N(Q_k)=2^k13^{3-k},\qquad
\log N(Q_k)=k\log2+(3-k)\log13.
$$

All eight sign triples have the same norm and log at each arithmetic beat $k=0,1,2,3$. The integer intermediate state contains the complete encoded unread suffix; its raw direction is not the probe direction of the consumed prefix alone. Decoding the endpoint gives the directed measurement above.

**Prime calibration and optimal finite risk.** Fix a prime $p$ and height $T$, with $N(T)>0$ counting positive nontrivial zero ordinates $0<\xi\le T$ with analytic multiplicity. The hidden hypothesis $h\in\{\pm1\}$ stays fixed across trials. Independently redraw an equally weighted ordinate $\xi$ on each trial and prescribe the conditional preparation

$$
\Pr(t=+1\mid\xi,h)=\frac{1+h\cos(\xi\log p)}2,
\qquad \epsilon_1,\epsilon_2\ \text{are independent fair masks},\qquad
\epsilon_3=t\epsilon_1\epsilon_2.
$$

The masks are also independent of $\xi,h,t$. This Bernoulli preparation is an input resource of the model: the hypothesis changes the parity preparation, with product and probe fixed. The two-slot source law stays uniform conditional on every hidden ordinate and either hypothesis. Complete calls hide the ordinate, sign labels and control record. Each provides only the ordinary operation of a fresh complete rotor $\mathcal T$, with no access between its slots. Define the raw cosine average

$$
c_p(T)=\frac1{N(T)}\sum_{0<\xi\le T}\cos(\xi\log p),\qquad
\mathbb E[t\mid h]=h c_p(T),\qquad
m_p(T)=\frac2\pi c_p(T).
$$

The last quantity is the sign mean in the earlier first-harmonic circular-offset model; this preparation uses the raw cosine directly, so its signal is $c_p$. Frozen classical RH [@thm-ou-ch03-imported-rh] supplies $\rho=1/2+i\xi$ and hence $p^{\rho-1/2}=e^{i\xi\log p}$. In the [sharp-cutoff Landau sum of Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), set $x=p$, $J_T(0)=T$ and $\Lambda(p)=\log p$. Divide by $\sqrt p\,N(T)$ and take real parts to obtain the signed finite calibration

$$
c_p(T)=-\frac{T}{2\pi N(T)}\frac{\log p}{\sqrt p}
+O_p\!\left(\frac{\log^2(3T)}{N(T)}\right),\qquad
|c_p(T)|\sim\frac{\log p}{\sqrt p\log T}.
$$

The asymptotic uses the same [zero-counting normalization](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias), namely $N(T)\sim T\log T/(2\pi)$; for fixed $p$ the remainder is negligible relative to the main term. RH supplies the critical-line phase here, and the cited analytic estimate supplies the scale of its mean. The randomized preparation and its access contract have been specified separately.

Every source observation of at most two slots has the same law under both hypotheses, including classical adaptive strategies across fresh triples. For complete calls, conditional on $t$, drawing two fresh fair masks reconstructs the full rooted rotor law independently of $h$. A parity bit of mean $h c_p(T)$ therefore simulates a complete ordinary call on arbitrary inputs and auxiliary systems. Conversely, the $j$ probe extracts that bit in one call. Sequential replacement of at most $n$ fresh complete calls, padding with unused bits, proves that the optimal equal-prior risk over arbitrary ancillas, known intermediate operations and adaptive strategies equals exactly the risk from $n$ independent parity bits.

Write $\mu=|c_p(T)|$, relabel the output by the known sign of $c_p(T)$ when nonzero, and put $b=(1+\mu)/2$, $a=(1-\mu)/2$. The two hypotheses have positive-sign probabilities $b,a$. For $0<\mu<1$, the binomial likelihood gives

$$
R_n^*=\frac12\sum_{r=0}^n\binom nr
\min\{b^ra^{n-r},a^rb^{n-r}\},\qquad R_0^*=\frac12.
$$

The single-bit affinity is $A=2\sqrt{ab}=\sqrt{1-\mu^2}$, and the $n$-bit affinity is $A^n$. To give the bounds in full, let $P,Q$ be the two product probability mass functions. Then $\sum\min(P,Q)\le\sum\sqrt{PQ}=A^n$, while Cauchy–Schwarz gives

$$
\begin{aligned}
\operatorname{TV}(P,Q)
&=\frac12\sum|\sqrt P-\sqrt Q|(\sqrt P+\sqrt Q)\\
&\le\frac12\sqrt{(2-2A^n)(2+2A^n)}
=\sqrt{1-A^{2n}},\\
\frac{1-\sqrt{1-(1-\mu^2)^n}}2
&\le R_n^*\le\frac12(1-\mu^2)^{n/2}.
\end{aligned}
$$

For fixed $0<\delta<1/2$, necessary and sufficient budgets for risk at most $\delta$ are, respectively,

$$
n\ge\frac{\log(1/[4\delta(1-\delta)])}{-\log(1-\mu^2)},\qquad
n\ge\frac{2\log(1/(2\delta))}{-\log(1-\mu^2)}.
$$

Round the sufficient budget up. Since $-\log(1-\mu^2)\sim\mu^2$, the minimum call count is $\Theta(\mu^{-2})=\Theta(\log^2 T)$, the latter equality for fixed prime and $T\to\infty$. At finite height use the actual $c_p(T)$: when $\mu=0$ every budget has risk $1/2$; when $\mu=1$ one call is perfect; zero calls always have risk $1/2$. For $0<\mu<1$, no finite budget has zero error because both bit-string laws have full support. A target error at least $1/2$ needs no calls.

The independent-slot experiment (OM9)–(OM14) and [Chapter 15.5's cubic bias for independent TFT slots](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) retain their independently prepared interfaces. Here the joint preparation places the phase bias in the three-sign parity correlation while keeping every two-slot marginal uniform; the product readout and conditional simulator proved above determine its finite risk. Simulation and extraction instantiate the environment-parametrized and environment-seizable structure of [Wilde–Berta–Hirche–Kaur, Section VII.2, (239)–(240) and Definition 36](https://arxiv.org/html/1808.01498#S7.SS2): the classical environment here is the parity bit, extracted by the $j$ probe. The specific ternary product and six-rule encoding were proved in this subsection. The six rules use signed axis rotors and inputs encoding unread words. The spherical probe, common frame, exact preparation, hidden control and complete-call access are resources of this model. This construction has evidence level `MODEL / ARGUED`.

### Growing prime sets and sharp parity calibration {#ou-ordered-growing-prime-calibration}

`MODEL / ARGUED` In the preceding interface of complete independent products, allowing the controlled prime set to grow with zero height raises the fixed-prime bias $1/\log T$ to $\sqrt{2/\pi}\,\log\log T/\log T$. We prove this coefficient optimal in a specified Fourier class of bounded functions with zero Haar mean, and give a direct preparation attaining the same asymptotic coefficient. The argument extends the smoothing used for [six-prime narrowing windows](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) and [Fejér shutters that narrow with height](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters), controlling both the growing dimension and the growing band.

**Admissible class and result.** All logarithms are natural, and $T$ is sufficiently large. Put

$$
H=\lfloor\log\log T\rfloor,\qquad
Y=\left\lfloor\frac{\log T}{20H}\right\rfloor,\qquad
\mathcal P=\{p\text{ prime}:p\le Y\},\qquad d=|\mathcal P|.
$$

Use normalized angular Haar measure $d\theta$ on $(\mathbb R/2\pi\mathbb Z)^d$. Let $\mathcal C_T$ consist of real trigonometric polynomials satisfying $\|f\|_\infty\le1$, $\int f\,d\theta=0$, and Fourier support in the box $|m_p|<H$ for every coordinate. Define

$$
\mu_T(f)=\frac1{N(T)}\sum_{0<\gamma\le T}
 f((\gamma\log p)_{p\in\mathcal P}),\qquad
A_T=\max_{f\in\mathcal C_T}|\mu_T(f)|,
$$

counting positive ordinates with analytic multiplicity. This finite-dimensional class is closed and bounded, hence compact; the continuous linear functional $\mu_T$ therefore attains its maximum absolute value. Frozen classical RH [@thm-ou-ch03-imported-rh] and the uniform estimate below give

$$
\begin{aligned}
A_T&=\frac{\sqrt{2/\pi}\,\log Y+O(1)}{\log T}
\sim\sqrt{\frac2\pi}\frac{\log\log T}{\log T},\\
\log Y&=\log\log T-\log\log\log T-\log20+o(1).
\end{aligned}
$$

Thus the additive precision also determines the coefficient of $\log\log\log T/\log T$ as $-\sqrt{2/\pi}$. Optimality is within $\mathcal C_T$ and the preceding preparation, hidden-record and complete-call interface.

On each trial independently redraw $0<\gamma\le T$. For the fixed hypothesis $h\in\{\pm1\}$, prepare a sign $\tau$ with

$$
\mathbb E[\tau\mid\gamma,h]=h f((\gamma\log p)_p).
$$

Draw two independent fair masks, independent also of $\gamma,h,\tau$ and the offsets, set $\epsilon_3=\tau\epsilon_1\epsilon_2$, and execute the same $XY^{-1}Z$ as above. Thus any two-slot joint law remains uniform conditional on the height and hypothesis. The preparation height, offsets, sign labels and control record remain hidden; the readout is the same directed $j$ probe. Let $n_\delta(T)$ be the minimum number of complete calls needed for equal-prior error at most a fixed $\delta\in(0,1/2)$, allowing a classical adaptive choice of $f\in\mathcal C_T$ from past observations at each call. Then

$$
n_\delta(T)\sim\frac\pi2[\Phi^{-1}(1-\delta)]^2
 \left(\frac{\log T}{\log\log T}\right)^2,
$$

where $\Phi$ is the standard normal distribution function. We prove the uniform arithmetic calibration, matching preparation and call constant in that order.

**A uniform Landau estimate on the growing band.** Put

$$
M=\exp\!\left((H-1)\sum_{p\le Y}\log p\right),\qquad
D=(2H-1)^d.
$$

The standard Chebyshev bound $\sum_{p\le Y}\log p\le2Y$ for sufficiently large $Y$ gives $M\le T^{1/10}$. Since $d\le Y$, we have $\log D\le Y\log(2H-1)=o(\log T)$, so $D=T^{o(1)}$. For any nonzero mode, conjugate if necessary to write its frequency as $x=\prod p^{m_p}=A/B>1$, with coprime $A,B\le M$. Unique factorization ensures $x\ne1$.

Choose the nearest prime power $q$ to $x$. For $x\ge2$, consecutive powers of $2$ supply a candidate at distance at most $x/2$; for $1<x<2$, take $q=2$. Thus the nearest $q$ always lies in $[x/2,2x]$. If $x\ne q$, the integer difference gives

$$
|x-q|\ge B^{-1},\qquad
|\log(x/q)|\ge\frac{|x-q|}{2x}\ge\frac1{2A},\qquad
\log x\ge\frac1A.
$$

Apply the [sharp-cutoff formula in C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), using RH to write $x^\rho=\sqrt x\,e^{i\gamma\log x}$. After division by $\sqrt x$, its two remainder terms are controlled by $\sqrt x\le\sqrt{AB}$ and $1/(\sqrt x\log x)\le\sqrt{AB}$. Off resonance, bound the retained near-frequency term using $|J_T(v)|\le2/|v|$ and $\Lambda(q)\le\log(2x)$. Uniformly throughout the band this yields

$$
\sum_{0<\gamma\le T}e^{i\gamma\log x}
=-\frac{T}{2\pi}\frac{\Lambda(x)}{\sqrt x}
 +O\!\left(\sqrt{AB}\log^2(3T)\right),
$$

where $\Lambda(x)=0$ unless $x$ itself is an integer prime power. At resonance $q=x$ and $J_T(0)=T$, with the same remainder bound. The primary reference is [Ford–Soundararajan–Zaharescu, (1.6), p. 4](https://arxiv.org/pdf/0805.2745#page=4); C.1 gives the uniform form used here. Unique factorization makes the resonant modes exactly $\pm k e_p$, where $e_p$ is the coordinate vector for $p$ and $1\le k<H$.

Every Fourier coefficient has absolute value at most $1$. Summing at most $D$ modes and dividing by $N(T)\asymp T\log T$ leaves $O(DM\log^2(3T)/N(T))=O(T^{-1/2})$ for sufficiently large $T$, uniformly over $f\in\mathcal C_T$. With real pairing $\langle f,g\rangle=\int fg\,d\theta$, we obtain

$$
\begin{aligned}
\mu_T(f)&=-\frac{T}{2\pi N(T)}\langle f,G_Y\rangle+O(T^{-1/2}),\\
G_Y(\theta)&=2\sum_{p\le Y}\log p\sum_{k\ge1}p^{-k/2}\cos(k\theta_p),\\
F_Y(\theta)&=2\sum_{p\le Y}\frac{\log p}{\sqrt p}\cos\theta_p.
\end{aligned}
$$

The terms with $k\ge H$ in $G_Y$ are orthogonal to $f$. Orthogonality across prime coordinates and harmonics gives

$$
\|G_Y-F_Y\|_2^2
=2\sum_{p\le Y}\frac{(\log p)^2}{p(p-1)}=O(1).
$$

The corresponding infinite series converges. Hence $|\langle f,G_Y\rangle|\le\int|F_Y|\,d\theta+O(1)$, with a constant independent of the growing dimension.

**Absolute moment and a matching Fejér preparation.** Under Haar measure the $\Theta_p$ are independent uniform angles. The independent centered summands $X_p=2(\log p)/\sqrt p\cos\Theta_p$ have total variance

$$
\sigma_Y^2=2\sum_{p\le Y}\frac{(\log p)^2}{p},\qquad
\sum_p\mathbb E|X_p|^3<\infty.
$$

The third-moment convergence follows by comparison with $\sum_{r\ge2}(\log r)^3/r^{3/2}<\infty$. To obtain an additive error, replace the $X_p$ one at a time by independent centered Gaussians $Z_p$ with matching variances. Their third absolute moments also have finite sum. The function $g(s)=\sqrt{1+s^2}$ has uniformly bounded third derivative and $0\le g(s)-|s|\le1$. At each replacement, condition on the remaining independent sum and expand to second order. The mean and variance terms cancel; the remainder is at most $\|g'''\|_\infty(\mathbb E|X_p|^3+\mathbb E|Z_p|^3)/6$. Summing gives $O(1)$ error. The absolute moment of the Gaussian sum therefore yields

$$
\int|F_Y|\,d\theta=\sqrt{\frac2\pi}\,\sigma_Y+O(1).
$$

The required Mertens sum follows from an elementary identity. Write $\psi(n)=\sum_{r\le n}\Lambda(r)=O(n)$. Divide $\sum_{r\le n}\Lambda(r)\lfloor n/r\rfloor=\log(n!)$ by $n$, use the Chebyshev bound for the rounding error and Stirling's formula to get $\sum_{r\le n}\Lambda(r)/r=\log n+O(1)$. Prime powers of exponent at least two contribute a bounded sum, giving $S(y)=\sum_{p\le y}\log p/p=\log y+O(1)$. Partial summation gives

$$
\begin{aligned}
\sigma_Y^2
&=2\log Y\,S(Y)-2\int_2^Y\frac{S(u)}u\,du
=(\log Y)^2+O(\log Y),\\
\sigma_Y&=\log Y+O(1),\qquad
\int|F_Y|\,d\theta=\sqrt{\frac2\pi}\log Y+O(1).
\end{aligned}
$$

Take the angularly normalized Fejér kernel and its product

$$
K_H(u)=\frac1H\left|\sum_{r=0}^{H-1}e^{iru}\right|^2,\qquad
\mathcal K_H(\theta)=\prod_{p\le Y}K_H(\theta_p),\qquad
f_* =\mathcal K_H*\operatorname{sgn}(F_Y),
$$

with $\operatorname{sgn}(0)=0$. The kernel is nonnegative with Haar integral one, so $\|f_*\|_\infty\le1$ and its Fourier support satisfies $|m_p|<H$. Adding $\pi$ to every coordinate reverses $F_Y$, so its sign and the convolution have zero Haar mean: $f_*\in\mathcal C_T$. The even kernel has multiplier $1-1/H$ on every first harmonic, whence

$$
\langle f_*,F_Y\rangle
=\left(1-\frac1H\right)\int|F_Y|\,d\theta.
$$

Since $\log Y=O(H)$, the smoothing loss is $O(1)$. Together with $\|G_Y-F_Y\|_2=O(1)$ and the upper bound, this proves $\max_{f\in\mathcal C_T}|\langle f,G_Y\rangle|=\sqrt{2/\pi}\log Y+O(1)$, with $f_*$ attaining the same additive precision. The standard positive-zero count

$$
N(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+O(\log T)
$$

gives $T/(2\pi N(T))=1/\log T+O(1/\log^2T)$. Substitution in the uniform formula proves the asserted $A_T$, absorbing $O(T^{-1/2})$ into $O(1)/\log T$.

Direct sampling requires no enumeration of the $D$ Fourier coefficients. Given the hidden height $\gamma$, independently draw offsets $U_p$ with density $K_H(u)\,du/(2\pi)$, take the sign of $F_Y((\gamma\log p+U_p)_p)$, and multiply by $h$ to obtain $\tau$. Use an independent fair sign at a tie. Its conditional mean is exactly $h f_*((\gamma\log p)_p)$; two fresh fair masks then complete the preceding three-slot preparation.

**Finite adaptive risk and its normal limit.** For each selected $f$, the preceding conditional simulator remains exact: a sign of mean $h\mu_T(f)$ and two fair masks simulate the complete product's ordinary action on arbitrary inputs and auxiliary systems; the $j$ probe extracts the sign in the reverse direction. If $A_T>0$, take a strongest sign $B$ with $\mathbb E[B\mid h]=hA_T$. Conditional on the past transcript and selected $f$, draw a sign $C$ by an $h$-independent rule, conditionally independently of the fresh $B$, with $\mathbb E[C\mid f,\text{past transcript}]=\mu_T(f)/A_T$. Then $BC$ has the required conditional mean. Fresh $B,C$ and masks at each step simulate the entire sequence of classically adaptive calls.

Consequently the optimal risk for at most $n$ calls is exactly the preceding $R_n^*$ with $\mu=A_T$. In one direction, the strongest independent signs simulate every strategy; in the other, a maximizing function supplied by compactness, negated if necessary, and the $j$ probe extract those signs. The explicit $f_*$ gives the same sharp asymptotic call constant without requiring an exact finite-height maximizer. If $A_T=0$, all admissible calls have zero signal; if $A_T=1$, one call is perfect. For $0<A_T<1$, every finite budget has strictly positive error.

More explicitly, write $a=A_T\to0$. Under the positive hypothesis the extracted positive-sign count is $K\sim\operatorname{Bin}(n,(1+a)/2)$. The log-likelihood ratio changes sign at $K=n/2$, with a fair decision at a tie. Thus

$$
R_n^*=\Pr_+(K<n/2)+\tfrac12\Pr_+(K=n/2),\qquad
\frac{n/2-n(1+a)/2}{\sqrt{n(1-a^2)/4}}
=-\frac{\sqrt n\,a}{\sqrt{1-a^2}}.
$$

When $n\to\infty$ and $na^2\to s^2$ with $s\ge0$, the centered Bernoulli triangular array has bounded summands and diverging total variance, so it satisfies Lindeberg's condition. The central limit theorem gives a standard normal limit for the standardized count, with threshold tending to $-s$; squeezing by the continuous limiting distribution also makes the tie mass vanish. Hence $R_n^*\to\Phi(-s)$. For bounded $n$ and $a\to0$ the risk directly tends to $1/2$. Set $z=\Phi^{-1}(1-\delta)>0$. Choose integer budgets approaching $(z-\varepsilon)^2/a^2$ and $(z+\varepsilon)^2/a^2$ for $0<\varepsilon<z$, use monotonicity of risk in $n$ to squeeze the minimum integer budget, and let $\varepsilon\downarrow0$. This gives $n_\delta(T)\sim z^2/A_T^2$ and the stated constant.

Each sample here is one independently prepared complete product. Each explicit $f_*$ preparation uses $d$ prime-phase evaluations, $d$ independent Fejér offsets, one sign score, two fair masks and the specified three-gate product. The quantity $n_\delta$ counts complete calls; total preparation cost must also include these operations that grow with $T$, zero sampling, required precision and hidden control. The evidence level is `MODEL / ARGUED`, and the proved optimal coefficient belongs to this Fourier class and call interface.

When preparation cost counts declared prime coordinates, the [sharp phase-budget theorem](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-theorem) gives the optimal risk with adaptive choices and stopping, and explains its difference from the complete-call optimum.

### Clipping a wider prime score for constant parity signal {#ou-ordered-clipped-prime-calibration}

`MODEL / ARGUED` In the same complete-product interface, directly clipping a score over a wider prime set gives a Haar-balanced preparation whose signal stays a constant distance from zero. For a sufficiently large finite height $T$, put

$$
Y=\lfloor\sqrt T\rfloor,\quad L=\log Y,\quad a_T=\frac{T}{2\pi N(T)},\quad
w_p=\frac{\log p}{\sqrt p},\quad F(\theta)=2\sum_{p\le Y}w_p\cos\theta_p,\quad
X=F/L,\quad f=\operatorname{clip}_{[-1,1]}X.
$$

Here $\operatorname{clip}_{[-1,1]}x=\max\{-1,\min\{1,x\}\}$ acts directly on the score without Fourier truncation. On the phase torus indexed by primes $p\le Y$, simultaneously shifting all phases by $\pi$ reverses $F,X,f$, so $|f|\le1$ and $\int f\,d\theta=0$ for normalized angular Haar measure. Below, $\mathbb E_T$ averages $0<\gamma\le T$ equally with analytic multiplicity, evaluating $\theta_p=\gamma\log p$.

Frozen classical RH [@thm-ou-ch03-imported-rh] and [C.1's sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) give the two required moments. The preceding nearest-prime-power derivation needs no $M$: for every reduced $x=A/B>1$ with $x\le T$, off resonance it still gives $|\log(x/q)|\ge1/(2A)$ and $\log x\ge1/A$, while $\log(3xT)\le2\log(3T)$. Thus the same derivation gives uniformly

$$
\mathbb E_T e^{i\gamma\log x}
=-a_T\frac{\Lambda(x)}{\sqrt x}
+O\!\left(\frac{\sqrt{AB}\log^2(3T)}{N(T)}\right).
$$

Here $\Lambda(x)=0$ unless $x$ is an integer prime power; the constant is independent of $A,B,T$. At resonance $J_T(0)=T$, in particular $\Lambda(p)=\Lambda(p^2)=\log p$; at $x=1$ the average is exactly $1$. This uses the preceding [Ford–Soundararajan–Zaharescu, (1.6), p. 4](https://arxiv.org/pdf/0805.2745#page=4) reference and C.1's uniform form, at every sufficiently large height.

Write $S_2=\sum_{p\le Y}w_p^2$. The preceding Mertens calculation gives $2S_2=L^2+O(L)$. In the first moment $\sqrt{AB}=\sqrt p$ and $\sum w_p\sqrt p=\sum\log p=O(Y)$, hence

$$
\mathbb E_TF=-2a_TS_2+O\!\left(\frac{Y\log^2(3T)}{N(T)}\right).
$$

For the second moment, product-to-sum gives

$$
F^2=2S_2+2\sum_{p\le Y}w_p^2\cos(2\theta_p)
+4\sum_{p<q\le Y}w_pw_q[\cos(\theta_p+\theta_q)+\cos(\theta_p-\theta_q)].
$$

For distinct primes, unique factorization makes neither $pq$ nor $\max(p,q)/\min(p,q)$ resonant, and both reduced representations have $\sqrt{AB}=\sqrt{pq}$; the diagonal $p^2$ gives $\sqrt{AB}=p$. All these frequencies are at most $Y^2\le T$. Consequently

$$
\begin{aligned}
\mathbb E_TF^2&=2S_2-2a_T\sum_{p\le Y}\frac{(\log p)^3}{p^2}
+O\!\left(\frac{(\sum_{p\le Y}\log p)^2\log^2(3T)}{N(T)}\right)\\
&=L^2+O(L)+O(a_T)+O(\log T).
\end{aligned}
$$

The last step uses convergence of $\sum_p(\log p)^3/p^2$, the Chebyshev bound and $N(T)\asymp T\log T$. Using the preceding $a_T=1/\log T+O(1/\log^2T)$ and $L=\tfrac12\log T+O(T^{-1/2})$ gives the uniform all-height normalization

$$
\mathbb E_TX=-\tfrac12+O(1/\log T),\qquad
\mathbb E_TX^2=1+O(1/\log T).
$$

For every real $x$, $|\operatorname{clip}_{[-1,1]}x-x|=(|x|-1)_+\le x^2/4$: for $|x|\ge1$ this is $(|x|-2)^2\ge0$, and otherwise it is immediate. Therefore

$$
\mu_T(f)=\mathbb E_Tf\le\mathbb E_TX+\tfrac14\mathbb E_TX^2
=-\tfrac14+O(1/\log T).
$$

Independently redraw the hidden ordinate on each trial, prepare parity with $\Pr(\tau=1\mid\gamma,h)=(1+hf((\gamma\log p)_p))/2$, and use two mutually independent fair masks, independent also of $\gamma,h,\tau$, with $\epsilon_3=\tau\epsilon_1\epsilon_2$ in the same $XY^{-1}Z$. Every two-slot marginal stays uniform conditional on the ordinate and hypothesis; the directed $j$ readout extracts $\tau$ in one call. Conditional on $\tau$, the same mask simulator reconstructs a complete ordinary call, so the preceding exact Bernoulli risk formula applies with $\mu=|\mu_T(f)|$, including arbitrary auxiliary systems, known intermediate operations and adaptive complete calls. Eventually $\mu\ge1/5$, giving

$$
R_n^*\le\tfrac12(1-\mu^2)^{n/2}\le\tfrac12e^{-n/50},\qquad
n\ge\left\lceil50\log\frac1{2\delta}\right\rceil
\ \Longrightarrow\ R_n^*\le\delta\quad(0<\delta<1/2).
$$

This guarantees $O_\delta(1)$ fresh complete calls at fixed error. Each preparation evaluates $\pi(Y)\sim2\sqrt T/\log T$ prime phases, clips one score, randomly prepares parity and draws two fair masks; zero sampling, actual phase precision and hidden control remain separate costs. The conclusion concerns the specified mathematical experiment and supplies no physical implementation or unrestricted performance claim. The preceding Fourier-box optimum remains scoped to its $\mathcal C_T$.

**Sharp guarantee from two moments alone.** For any real random variable $Z$, suppose $\mathbb EZ=m<0$ and $\mathbb EZ^2=s^2<\infty$. Set $\alpha=-2m/s^2>0$. The same pointwise bound gives the odd bounded calibrator

$$
g(Z)=\operatorname{clip}_{[-1,1]}(\alpha Z),\qquad
\mathbb Eg(Z)\le\alpha m+\alpha^2s^2/4=-m^2/s^2.
$$

Cauchy–Schwarz ensures $0<m^2/s^2\le1$. Give $Z=s^2/m$ probability $m^2/s^2$ and put the remaining mass at $0$; this law has exactly those two moments. Every odd $|g|\le1$ has $g(0)=0$, so under this law $|\mathbb Eg(Z)|\le m^2/s^2$, and the displayed clip takes value $-1$ at the nonzero atom, attaining the bound. The case $m^2=s^2$ includes a degenerate constant. Thus this is the universal two-moment information value for odd scalar calibrators; limiting parameters $m=-1/2,s^2=1$ give $1/4$. Sharpness ranges over real probability laws with the prescribed moments; it asserts neither equality of the actual zeta signal to $1/4$ nor optimality of this preparation for that measure.

### The first difference in the mark law after forgetting the cut

In the positive traversal experiment, sample $k$ times from the common density $(a_W+b_W)/m'$. Report just the cyclic class $[\ell]_{\rm cyc}$ of the ordered mark string. Its probability is

$$
\frac{k!}{(m')^k}\sum_{v\in[\ell]_{\rm cyc}}[v]\mathcal S(W),
$$

counting each distinct string once. An arbitrary re-cut pushes the times and their density together around the period. The sorted record changes by a rotation, so this law is independent of the cut. One can further identify strings under reversal and global label swap. Both quotient laws first differ at the same degree

$$
k_{\rm free}(n)=
\begin{cases}n+2,&n\text{ even},\\n+3,&n\text{ odd}.
\end{cases}
\tag{OM23}
$$

Here is the proof of vanishing at every lower degree and nonvanishing at the stated degree. Let $q$ be the quotient of the free associative algebra by the linear span of commutators, identifying words in each cyclic class. In this paragraph $P_n,Q_n,D_n$ are the formal series of (OM3). At every homogeneous degree $q(D_n)=0$, since $D_n=P_{n-1}Q_{n-1}-Q_{n-1}P_{n-1}$. Put $S=X+Y$ and $\partial(a)=[a,S]$. Equation (OM3) gives $d_n=(D_n)_{n+1}=K_n\partial^nX$. The linear term of the marker series $E=e^Ye^{3X}e^{3Y}$ is $3X+4Y=4S-X$. Thus $q(D_nE)$ vanishes through degree $n+1$. At degree $n+2$ its sole possible remainder is $q(d_n(4S-X))$.

The cyclic identities give

$$
q(\partial(a)b)=-q(a\partial(b)),\qquad
q(\partial^nX\,S)=0,\qquad
q(\partial^nX\,X)=(-1)^nq(\partial^nX\,X).
$$

The first follows by rotating $Sab$ to $abS$, the second uses $\partial(S)=0$, and the third moves all $n$ commutators to the other factor. Hence degree $n+2$ also vanishes for odd $n$. Conversely, substituting $X=tE_{12},Y=tE_{21}$ and taking trace is a linear functional on each homogeneous cyclic quotient. The first nonzero term in (OM22) is $2^{n(n-1)/2}t^{n+2}$ for even $n$ and $6\cdot2^{n(n-1)/2}t^{n+3}$ for odd $n$. This proves that the corresponding cyclic-class probabilities differ, establishing (OM23) for every $n\ge1$. The trace functional also preserves reversal and label swap. Aggregating these string orbits therefore retains the same first different degree. This quotient acts on strings observed in the positive traversal experiment. Physically reversing a path changes the signs of probe integrals and requires a sensing law defined for that traversal.

### The canonical cut reconnects to the native readout

With the fixed positive lobe labels, register the start at the beginning of the unique $A^3$ run. This local geometric marker gives the canonical representatives

$$
W_U^{\rm can}=A^3B^3U_nB,\qquad
W_V^{\rm can}=A^3B^3V_nB.
$$

They have a common prefix and suffix in chronological word order. Their series difference is $e^{3X}e^{3Y}D_ne^Y$, retaining leading term $d_n$. Thus (OM2) still holds word by word at $k=n+1$, with $c_n$ replaced by $c'_n=(n+1)!K_n/(m')^{n+1}$. The same central-rank setting (OM6) gives the exact coefficient gap in (OM9)

$$
\Delta'_n=|\mu|^{n+1}
\frac{(n+1)!K_n}{(2^n+7)^{n+1}}
\frac12\binom n{\lfloor n/2\rfloor}.
\tag{OM24}
$$

The four-vertex argument of (OM5) also makes this the maximum coefficient gap for the class of same-axis scalar functions of individual marks. The canonical cut explicitly adds geometric registration, allowing $n+1$ ordered marks to separate earlier than the records without a cut in (OM23). The marker breaks the complementary coupling of the two paths. Compute their coefficients separately by (OM1), and use their respective $P_{d_U},P_{d_V}$ for finite-risk calculations. The symmetric-alternative derivation of (OM12) applies to the preceding unmarked family.

Equation (OM24) uses the actual finite $\mu=m_p(T)$ and vanishes at zero calibration. The frozen classical RH input and fixed-prime Landau scale above continue to apply within this proved flagged interface. Path separation, the free thin-homotopy trace, and the combinatorial proof of (OM23) are geometric and algebraic deductions. The auxiliary $SL_2$ connection and the native flagged experiment each have explicit mathematical definitions. Physical sensing, storage, and control costs remain separate model resources.

The inputs used here are the concatenation rule of [Chen, *Iterated path integrals*](https://doi.org/10.1090/S0002-9904-1977-14320-6) and the direction from connection transport to loop holonomy studied by [Barrett](https://doi.org/10.1007/BF00671007) and [Caetano–Picken](https://doi.org/10.1142/S0129167X94000425). The needed rank-one homotopy invariance and moving-base-point conjugation were proved directly above. [Lejeune–Leroy–Rigo, Lemma 30](https://arxiv.org/abs/1812.07330) gives equality through degree $n$ and separation at degree $n+1$ for scattered subwords of the unmarked Thue–Morse pair, attributing the result to Ochsenschläger. Equation (OM1) retains within-block factorials, and (OM20)–(OM23) address the cyclic quotient and free thin homotopy after marking. The ternary extraction of PF5–PF6 and the [environment-parametrized channel method](https://arxiv.org/html/1808.01498#S7.SS2) apply to the native experiment above. The [Books TFT three-slot arithmetic readout](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) concerns its original ternary operation. This page posits and evaluates an experiment with $k$ forward slots.
