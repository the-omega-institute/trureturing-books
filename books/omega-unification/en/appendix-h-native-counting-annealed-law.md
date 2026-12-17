# Can the averaged matter trace detect a single retained mark after counting zeros? {#sec-ou-apph-native-counting-annealed-law}

Yes. Keep the same native edge flow. Retaining one zero mark for the whole history and mixing afresh with the source posterior both give mean alignment $3/4$ on the first bond. But take the other three sides of the left square. When the product of cutoff height and gain tends to infinity, the first law gives a **strictly smaller** mean alignment along this detour. After averaging the trace and taking the logarithm, both original mixed probes distinguish the laws at degree six for every order and slice count except one vertical-first slice. The proof evaluates the two signed return tests together and controls the combined contribution of all denominators and overlaps.

## 1. Question and theorem {#sec-ou-apph-counting-annealed-theorem}

Section and equation numbers follow the [original question and theorem](https://github.com/the-omega-institute/trureturing-books/blob/9c96d603246682f3a0492ff3e78660c885d1456b/books/omega-unification/en/appendix-h-native-counting-annealed-law.md#L5-L57) and [proof](https://github.com/the-omega-institute/trureturing-books/blob/9c96d603246682f3a0492ff3e78660c885d1456b/books/omega-unification/en/appendix-h-native-counting-annealed-law.md#L59-L655).

For the prerequisites see [this revision of Books](https://github.com/the-omega-institute/trureturing-books/tree/13ff624588c011397bd9cda531ff7b1769835210/books/omega-unification). Use the recalibrated laws $P^\lambda$, $\lambda=\lim T\kappa_T$, and the source-posterior diagnostic $P_\star$ of the [zero-counting theorem, §§1–4](appendix-h-native-zero-counting-limit.md#sec-ou-apph-native-zero-experiment). Work at instruction epochs with the $22$ steps of [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) and the original readings of [H.8.1](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-theorem). Write

$$
\begin{aligned}
X&=X_{01},\qquad Y=X_{0\to5\to4\to1},\\
U&=X_{05},\qquad V=X_{12}+X_{14},\\
D(\lambda)&=\delta E Y,\qquad \Xi(\lambda)=\delta\operatorname{Cov}(U,V),\\
G_M^{\mathcal R}(\lambda)&=\mathcal R\log E_{P^\lambda}Z_M-
                              \mathcal R\log E_{P_\star}Z_M .
\end{aligned}
\tag{1}
$$

$X_P$ is the real part of the transported doublet inner product along $P$, before probing, divided by $\rho^2$. Take $\delta$ as persistent minus diagnostic. Multiply only the columns at $x_1,x_0$ by real amplitudes $p_x,p_y$, respectively. The operation $\mathcal R$ extracts $[p_xp_y]$ at the origin or takes $\frac14\sum_{a,b=\pm1}ab\,f(a,b)$. Use the normalized ordinary interacting $192$-mode trace $Z_M$ for one generation at unit pair strength. Take identity temporal links, no insertions, zero sources and no scalar energy, before Gauss projection. Both laws use the same history-independent data

$$
\rho,g>0,\quad t\in\mathbb R\setminus\{0\},\quad \mu_{\rm M}\in\mathbb C,\quad
m_1=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2>0
$$

with the same complex Yukawa parameters. The assertion under test is

> For every actual positive limiting product, including infinity, every admissible set of fixed matter data, every allowed matching order and every positive integer slice count or exact evolution, both probes satisfy $\mathcal R\log E_{P^\lambda}Z_M=\mathcal R\log E_{P_\star}Z_M$ near $\beta=0$.

::: {.theorem #thm-ou-apph-native-counting-annealed-law title="Separation of the zero-counting laws by the averaged matter trace" status="written-proof" proof="pf-ou-apph-native-counting-annealed-law" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Question and theorem, lines 5–57" request="https://github.com/the-omega-institute/trureturing-requests/issues/2350"}
The assertion is false. For the $24$ Hurwitz units $\mathcal H$ and the native source marginal $\mu$,

$$
D(\infty)<-\mu(\mathcal H)/25000 .
\tag{2}
$$

$D,\Xi$ are continuous on $[0,\infty]$, real analytic at every finite product and zero at product zero. Both admit even analytic extensions across zero. $D$ has at most finitely many zeros in $(0,\infty)$. For $\lambda\ge10^9$ we have $D(\lambda)<-\mu(\mathcal H)/50000$. This is a sufficient bound with no claim of optimality.

Put $v=M^{-2}$, with $v=0$ for exact evolution. Compare the horizontal matching containing $01,45$ and the vertical matching containing $05,14,23$ in application order in the forward hopping half. The other horizontal matching may intervene. For all the indicated data,

$$
\begin{aligned}
d_M&=\begin{cases}
(2+5v+8v^2)/240 &\text{horizontal first},\\
(1-v^2)/120 &\text{vertical first},
\end{cases}\\
G_M^{\mathcal R}(\lambda)
 &=-\beta^6 t^4 m_1\rho^2 d_M D(\lambda)
   +\beta^8 H_M^{\mathcal R}(\lambda)+O(\beta^9).
\end{aligned}
\tag{3}
$$

Whenever $D(\lambda)\ne0$, both probes separate at degree six for every order and count including exact evolution except one vertical-first slice. All these differences have sign $-\operatorname{sgn}D(\lambda)$ on a common interval of small positive $\beta$. At fixed matter data one interval works throughout $10^9\le\lambda\le\infty$. With one vertical-first slice the sixth coefficient is always zero. The full eighth coefficient in §7 and, if necessary, higher degrees then matter. We assume no nonvanishing of $\Xi$ at positive products.

For example, use nonempty right-closed equal-count cutoffs with $\kappa_T=1$, and take $\rho=g=t=1$, $\mu_{\rm M}=0$, $y_e=1$ with all other Yukawas zero. Take one horizontal-first slice, so $m_1=1$ and $d_1=1/16$. Both original differences have limiting sixth coefficient strictly greater than $\mu(\mathcal H)/400000$. Below we also pass this separation to finite cutoffs. Even for finite positive products, taking $\kappa_T=10^9/T$ gives a counterexample with both sixth coefficients strictly greater than $\mu(\mathcal H)/800000$.

At a nonempty actual cutoff replace $P^\lambda$ in (1) by $P_T$. If $T\kappa_T\ge10^9$ and $\eta=\sup_{0\le x\le1}|N(Tx)/N(T)-x|\le10^{-9}$, then again $\delta E Y<-\mu(\mathcal H)/50000$. For the matter data in this example, at these cutoffs and for the limiting laws with $10^9\le\lambda\le\infty$, both differences exceed $\beta^6\mu(\mathcal H)/(128\cdot100000)$ for $0<\beta\le10^{-39}$, for every order and count including exact evolution except one vertical-first slice.
:::

::: {.proof #pf-ou-apph-native-counting-annealed-law}
The proof splits the detour loss into a return difference and a nonnegative bridge variance. At infinite product the minimum-overlap contribution on the units is close to the diagnostic reading. The strict margin comes from including both ways of passing through denominator three and back to the units, with bounds for everything else. We then carry the sign into the original trace.

<a id="ou-counting-annealed-law"></a>

**2. Two margins, one mark and two joins**

Use Hamilton quaternions on the signed sphere $Q=S^3\cap\mathbb Q^4$. Each of $\alpha,b$ ranges over the eight imaginary sign triples $\pm i\pm j\pm k$. Count the $64$ ordered addresses $a=(\alpha,b)$ separately even when successors coincide. At each step take

$$
v_b=(3+b)/\sqrt{12},\quad u_b=v_b^2=(1+b)/2,\quad
q'=M_aq=v_\alpha q\bar v_b,\quad s=q\cdot q'=(9+\alpha\cdot(qb\bar q))/12 .
$$

Use the principal half step and strict guard $0<s<1$ at each instruction. This removes only fixed slots and admits $1/2$. There is no additional guard after squaring. Write the least denominator as $2^j3^m d_0$ with $(d_0,6)=1$. Set $h=3^m d_0$, $Z_0=\sum_Q h^{-6}$, $\mu(q)=h^{-6}/Z_0$, $e=\max(0,-\nu_3(s))$. On legal addresses use

$$
\begin{aligned}
F(s)&=\begin{cases}
27^{-e}&e\ge1,\\
148/9&s=1/2,\\
74/9&\text{otherwise},
\end{cases}\\
D_F(q)&=(400/3)3^{-6m},\qquad
L(q,a)=\frac{d_0^{-6} F(s)}{(400/3)Z_0},\qquad
r_s=\sum_{q,a:\,s_a(q)=s} L(q,a).
\end{aligned}
\tag{4}
$$

Forbidden slots have mass zero. The [height and overlap count](appendix-a-native-factor-halving.md#ou-factor-half-height) uses even level $2m$ here because the norm of the primitive numerator is the square of the denominator. It gives $\sum_a F=D_F$ over legal slots and $0<Z_0<\infty$. The inverse address $(-\alpha,-b)$ preserves $s,d_0$, so $L$ is reversible with source marginal $\mu$.

Classical RH [@thm-ou-ch03-imported-rh] (see the [Prelude, §0.2](README.md#sec-ou-0-2) for Levent Alpöge’s proof) supplies only the location $1/2+i\gamma_\ell$. The [zero-counting theorem, §2](appendix-h-native-zero-counting-limit.md#ou-native-zero-rank) uses in addition equal conjugate multiplicities, absence of zero ordinate and the right-closed positive count with analytic multiplicities

$$
N(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+\frac78+O(\log T).
$$

That section treats endpoint multiplicities and tied ranks. An empty cutoff has no probability law. Give each signed slot $0<|\gamma_\ell|\le T$ mass $p_\ell=1/(2N(T))$. At each finite positive $\kappa_T$ solve again for $T_{s\ell}=A_s B_\ell s^{\kappa_T|\gamma_\ell|}$ with margins $r_s,p_\ell$. The margins on all present rows and columns are strictly positive and the kernel lies in $[2^{-T\kappa_T},1]$, as required for the two-margin existence and [uniqueness](appendix-h-native-weight-canonicality.md#ou-native-weight-unique) results used there. The common weight $F(s)A_s/r_s$ changes with the calibration.

Draw one uniform rank $u\in(0,1)$ and an independent fair sign. At a cutoff put $p(s\mid u)=T_{s\ell}/p_\ell$ using rank $\lceil N(T)u\rceil$ within that sign. By the [counting theorem, §§3–4, (3)–(9)](appendix-h-native-zero-counting-limit.md#ou-native-zero-columns), in the limit use

$$
p(s\mid u)=
\begin{cases}
A_s^\lambda s^{\lambda u}/\sum_t A_t^\lambda t^{\lambda u}
       &\lambda<\infty,\\
\mathbf1_{J_s}(u)&\lambda=\infty,
\end{cases}
\quad
J_s=\left(\sum_{t<s}r_t,\sum_{t\le s}r_t\right).
\tag{5}
$$

At finite product $\sum_s A_s^\lambda=1$ and $\int p(s\mid u)\,du=r_s$. At infinity the intervals cover a set of full measure. Choices at endpoints and on the remaining null set do not affect the mixture. Use the positive rows of

$$
L_u(q,a)=L(q,a)p(s\mid u)/r_s,\quad
\pi_u(q)=\sum_a L_u(q,a),\quad K_u(q,a)=L_u(q,a)/\pi_u(q)
\tag{6}
$$

for each column. Zero rows contribute nothing. Each column flow is reversible with total mass $\sum_s p(s\mid u)=1$, so $\pi_u$ is stationary. Integrating gives $\int L_u\,du=L$ and $\int\pi_u\,du=\mu$. The posterior of the rank at a source is $\pi_u(q)\,du/\mu(q)$. Mixing the rows with it gives $K_\star=L/\mu=F/D_F$. At infinity each supported row is uniform on all available slots of the chosen overlap. Integrating out the rank in each stratum $s$ gives precisely the **unnormalized** edge flow $L\mathbf1_{\{s_a=s\}}$.

Order the sites of the open $3\times2\times1$ box as $(0,0),(1,0),(2,0),(2,1),(1,1),(0,1)$, suppressing the last coordinate. At site $j$ take $\rho H(q_{2j})e_2$ with the quaternion matrix $H$ of H.7.2. On $[i,j)$ let $l_{ji},r_{ji}$ multiply $v_\alpha,v_b$, respectively, later steps on the left, and use inverses on reversal. The link is $(I_3,H(l_{ji}))$ with $q_j=l_{ji}q_i\bar r_{ji}$. Use successive two-step blocks for the tree. Write $A,B,C,D,E$ for the right products on the segments divided at $0,2,8,10,16,22$, using $D$ without an argument for the segment. Put

$$
I=\mathbf1_{\{q_{16}=q_0\}},\qquad
J=\mathbf1_{\{q_{16}=q_8,\ q_{22}=q_2\}} .
$$

For $5\to0$ use $[10,16)$ if $I=1$, otherwise reverse $[0,10)$. For $4\to1$ use $[16,22)$ if $J=1$, otherwise reverse $[2,8)$. Both compare signed endpoints. Change frames at each site by $H(q_{2j})^\dagger$ as in [H.8.2, steps 1–2](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof). Both joins obey the endpoint equation. Weak links become $H(r)$ and columns become $\rho e_2$. Thus

$$
\begin{aligned}
X&=\operatorname{Re}A,\\
Y&=\operatorname{Re}[(\bar B+J(E-\bar B))\bar C(CBA+I(\bar D-CBA))],\\
U&=\operatorname{Re}[CBA+I(D-CBA)],\\
V&=X_{12}+\operatorname{Re}[B+J(E-B)] .
\end{aligned}
\tag{7}
$$

Use a common finite index set of tuples $\xi$ of seven right transports, of size $b_*\le4\cdot8^{22}$. For each tuple take

$$
\omega(\xi)=\int_0^1\sum_{q_0,a_0,\ldots,a_{21}}
\mathbf1_{\{\text{tuple}=\xi\}}\pi_u(q_0)
\prod_{i=0}^{21}K_u(q_i,a_i)\,du ,
\tag{8}
$$

using $\mu,K_\star$ for the diagnostic. The sum retains all legal records. At finite product every legal record has positive mass. At infinity precisely the legal constant-overlap records have positive mass. One such preimage suffices for a tuple to have positive mass. Retain zero weights elsewhere. The finite-window total variation convergence in the counting theorem gives convergence of (8).

<a id="ou-counting-annealed-bridges"></a>

**3. Two bridges and a six-step rotation**

Fix a column or use the diagnostic. Write $\pi$ for the source mass and $K$ for the row. On closed parts we may use unnormalized mass. Put $r=\sqrt3/2$. Simultaneous negation of the two triples preserves row weights, so given the past the next left and right factors both have mean $r$. Iterating from the last step gives conditional mean $r^n$ for an ordinary right product of length $n$, in particular $EX=r^2$. Word by word $\operatorname{Re}(v_{b'}v_b)=(9-b'\cdot b)/12\in[1/2,1]$.

First set $J$ to zero in (7). The detour loss relative to the direct bond is $I(X-\operatorname{Re}(DCB))$. On $J=1$ fix $q_2=y,q_8=q_{16}=x,q_{22}=y$, the first two steps and $[8,16)$. By Markov factorization and reversibility, reversed $[2,8)$ and forward $[16,22)$ are independent identically distributed six-step bridges from $x$ to $y$. The mass ratio on reversal depends only on endpoints and cancels on normalization. Let $m_{xy}$ be the common conditional mean of $\bar B,E$. If $I=1$, the $J$ correction in $Y$ uses $(E-\bar B)\bar C\bar D$ with conditional mean zero. If $I=0$ it uses $(EB-1)A$ with conditional mean $(|m_{xy}|^2-1)A$. Hence the total loss is

$$
r^2-EY=E[I(X-\operatorname{Re}(DCB))]
       +E[J(1-I)X(1-|m_{xy}|^2)] .
\tag{9}
$$

These expectations use probability, so multiply by total mass for the unnormalized version. The second term is nonnegative. The same exchange of bridges gives $EV=r^2+r^6$.

To estimate (9), introduce a real matrix $P$ and a quaternion matrix $Q_b$ on the positive-mass states. The subscript indicates the right-letter weight, with no triple held fixed. Write

$$
\begin{aligned}
P_{xy}&=\sqrt{\pi_x/\pi_y}\sum_{a:x\to y}K(x,a),\\
(Q_b)_{xy}&=\sqrt{\pi_x/\pi_y}\sum_{a:x\to y}K(x,a)\bar v_b,\\
R_n&=\operatorname{Re}(Q_b^n),\quad p_n(x)=(P^n)_{xx},\quad
c_n(x)=(Q_b^n)_{xx}.
\end{aligned}
\tag{10}
$$

Matrices multiply columns from the left. Both are self-adjoint, $c_n$ is real and $|(Q_b^n)_{xy}|\le(P^n)_{xy}$. The conjugates give the inverse of the right product taken with later steps on the left. View quaternion left multiplication as a real four-dimensional operator. The quaternion trace below sums real parts on the diagonal, a quarter of the real operator trace. Taking entrywise real parts preserves positive semidefiniteness on real vectors.

Write the terms of (9) as $\sum_x\pi_x A_x,\sum_y\pi_y B_y$, grouping the first by $q_0=x$ and the second by $q_2=y$. Put $p_j^*=\sup_x p_j(x)$ on the closed part under consideration. Concatenation gives

$$
\begin{aligned}
A_x&=(R_2 P^{14}-P^2 R_{14})_{xx},\\
B_y&=\sum_x p_8(x)\left((P^6)_{xy}^2-|(Q_b^6)_{xy}|^2\right)\\
   &\qquad\cdot\left(r^2-\sqrt{\pi_x/\pi_y}\,(R_2)_{yx}\right),\\
0&\le B_y\le r^2p_8^*(p_{12}(y)-c_{12}(y)).
\end{aligned}
\tag{11}
$$

Indeed starting at $q_2=y$ the joint mass of the three segments $y\to x\to x\to y$ is $\pi_y(P^6)_{yx}p_8(x)(P^6)_{xy}$, the two bridge square roots canceling. The conditional mean has modulus $|(Q_b^6)_{xy}|/(P^6)_{xy}$, with unreachable pairs contributing zero. The last bracket reads the first two steps backwards from $y$, subtracting the part ending at $x$. Since $X\ge1/2$ it lies between zero and $r^2$. After bounding the return factor by $p_8^*$, summing the preceding bracket over $x$ gives the difference of the two twelve-step diagonal entries.

**Uniform norm bound.** We have $\|P\|\le1,\ \|Q_b\|\le r$. The first follows from stationarity and Jensen's inequality. For the second fix one address and its inverse. We have $M_a^6=1$ since $v_\alpha^6=v_b^6=-1$. It rotates by $\pi/3$ on the complement of its fixed plane (see [the two planes of a half step](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)), so moving points form six-cycles. Along a cycle $s,d_0$ are fixed and (6) or the diagnostic gives the same edge mass in both directions throughout. Removing the square roots in (10) amounts to working on $\ell^2(\pi)$. In the equal-weight inner product on each cycle, the shift $S$ multiplied by $\bar v_b$ is unitary and $S^6=-1$. Thus $(S+S^*)/2$ has spectrum in $[-r,r]$. For directed edge mass $w$ the cycle contributes the operator $w(S+S^*)$ to the quadratic form. Counting once per inverse pair and cycle, the weights $2w$ of the local squared norms at each point sum to $\pi_x$. Proving the bound first for finitely supported vectors and extending gives the norm estimate with all address multiplicities retained.

All decimals in the estimates are exact rational bounds. Suppressing $x$ on diagonal entries, we have

$$
-0.07p_2\le A_x\le(1+r^{12})p_2,\qquad
0\le B_x\le r^2 p_2^*p_2,\qquad p_2\le1/2 .
\tag{12}
$$

Each inverse pair has equal weights and distinct successors, so no successor has probability above $1/2$. The same holds for two-step return. Even diagonal entries $p_{2k}$ decrease weakly. Entrywise $P^2/2\le R_2\le P^2$. With $\mathbf e_x$ the coordinate vector, self-adjointness gives

$$
\begin{aligned}
|(P^2R_{14})_{xx}|
&\le r^{12}\|Q_bP^2\mathbf e_x\|\|Q_b\mathbf e_x\|
\le r^{12}\sqrt{p_6 p_2},\\
|(P^2R_{14})_{xx}|&\le\sqrt{p_4c_{28}}
\le r^6\sqrt{p_4p_{16}}.
\end{aligned}
$$

The last step uses $Q_b^{28}\preceq r^{12} Q_b^{16}$. Hölder on the spectral measure of $P^2$ at $\mathbf e_x$ gives $p_4\le p_2^{6/7}p_{16}^{1/7}$. Put $w=p_{16}/p_2$. Then $A_x/p_2\ge w/2-r^6 w^{4/7}\ge-(3/8)(27/56)^{7/3}>-0.07$, minimizing by differentiation. Positive reversible rows give $p_2>0$. This proves (12).

<a id="ou-counting-annealed-levels"></a>

**4. Denominator levels and coincident successors**

Through §6 divide masses by $\mu(\mathcal H)$, giving total mass one to $d_0=1,m=0$. Each $d_0$ is closed. Under the diagnostic, $m$ has transitions

| Start | Down one | Same | Up one |
| --- | --- | --- | --- |
| $0$ | $0$ | $a_0=74/75$ | $\ell=1/75$ |
| $m\ge1$ | $0.81$ | $0.18$ | $0.01$ |

To prove the table we must relate the overlap count to the destination level. At $m=0$ the reverse of an $e=0$ slot can only be at level zero. Modulo three $q$ is invertible and $e=1$ means $\alpha$ is not parallel to $qb\bar q$, so $\alpha q b$ is nonzero by the cross product. The denominator goes up one level. At $m>0$ use the [aligned-side count at positive levels](appendix-a-native-factor-halving.md#ou-factor-half-height). After an axial left multiplication and relabeling the left triples, the primitive numerator is $P_0=\eta+3Z$ with $\eta$ an imaginary sign triple. The aligned choices on either side are $\pm\eta$. If neither side is aligned then $\alpha\eta b$ is nonzero modulo three, giving a rise by one. Indeed $\alpha\eta$ has nonzero scalar part. If $\alpha\eta b=0$, then $\alpha\eta\eta=0$ forces $b$ proportional to $\eta$. For any nonzero quaternion $z$, the imaginary vectors killed by left multiplication by $z$ form a totally isotropic subspace, since elements of nonzero norm are invertible. Such a subspace for a nondegenerate ternary form has dimension at most one.

One aligned side gives $e=2m$, possible only at the same level by the reverse count. With both sides aligned, $9\mid |P_0|^2$ gives $\eta\cdot\operatorname{Im}Z\equiv1\pmod3$, so $\eta Z\eta\equiv\eta\pmod3$. Hence $\eta P_0\eta\equiv0\pmod9$ and $(3+\alpha)P_0(3-b)$ is divisible by nine. A step or its inverse raises the level by at most one, so this is a fall by exactly one. Multiplying the $36,24,4$ slots by the row weights from (4) at $e=2m+1,2m,2m-1$ gives the positive levels in the table. At level zero use $48$ slots with $e=1$ and the compensated weight of $16$ with $e=0$.

Consequently by reversibility the level-one mass divided by the level-zero mass is $4/243$. Subsequent ratios are $1/81$. All positive levels together carry $1/60$ of the level-zero mass. Every positive-level diagnostic point has

$$
p_2\le0.81\ell+0.18^2+0.01\cdot0.81<0.052 .
\tag{13}
$$

**Mass of the other denominators.** For $n=d_0>1$, $m=0$, there are at most $24 n^2\prod_{p\mid n}(1+1/p)$ points. We prove the bound to avoid an additional arithmetic assumption on the tail. $X_0=nq$ is a Hurwitz integer (coordinates all integers or all odd halves), of norm $n^2$ and primitive at each $p\mid n$. Indeed the least denominator contains at most one factor of two and an even denominator requires all numerator coordinates odd. Closure of Hurwitz integers under products and conjugation follows by multiplying the basis $1,i,j,(1+i+j+k)/2$.

For $p^k\Vert n^2$, work modulo $p^k$ with

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}a&b\\b&-a\end{pmatrix},
\qquad a^2+b^2=-1 .
$$

The set of squares modulo $p$ and the set of minus one minus squares each have $(p+1)/2$ elements, hence intersect. Adjusting the next digit of a nonzero coordinate at each stage lifts the solution. The two matrices anticommute, square to minus one and together with the identity and their product give a basis (use the unit $a^2+b^2$ on the symmetric traceless part). Conjugation is the adjugate and norm is determinant. $X_0$ has a unit entry and zero determinant, so elimination gives a rank-one direct summand as kernel. Dividing the number of primitive vectors by the number of units counts $p^k+p^{k-1}$ such lines. If $X_0,Y_0$ have the same kernels everywhere then $X_0\bar Y_0\equiv0\pmod{n^2}$ since the image of the adjugate lies in the kernel. Thus $X_0\bar Y_0/n^2$ is a Hurwitz unit, giving at most $24$ points per list of kernels. This proves the count.

The level-zero mass for all $d_0>1$ is therefore below $0.00256$. Indeed, put $S_k=\sum_{(n,6)=1}n^{-k}$. Expand the prime product and allow all divisors to obtain the upper bound $S_4 S_5-1$. Take $n=1,5,7,11,13,17,19$ and bound each remaining progression by

$$
b^{-k}+\frac{b^{1-k}}{6(k-1)}\qquad(b=23,25)
$$

to get $S_4<1.002155,\ S_5<1.000391$.

**Two-step return at level zero.** For $d_0>1$ the diagnostic satisfies

$$
p_2\le a_0^2\,20/256+\ell\cdot0.81<0.087 .
\tag{14}
$$

There are exactly $24$ norm-one vectors modulo three (one or four nonzero coordinates), represented bijectively by $\mathcal H$. By left multiplication by a suitable unit and rotation of the left addresses we may take $q=c+z\equiv1\pmod3$, with $z$ imaginary. Both $c,z$ are nonzero by the congruence and $d_0>1$. The within-level slots now have $\alpha=\pm b$. Their two kinds of successors are

$$
A_b=v_bq\bar v_b,\qquad
B_b=\bar v_bq\bar v_b=\frac{c+z\cdot b}{2}
      +z-\left(\frac c2+\frac{z\cdot b}{6}\right)b .
$$

The real parts differ modulo three, so the two kinds are disjoint. For distinct triples $A_b=A_{b'}$ requires $z$ parallel to $3(b-b')-b'\times b$. Each unoriented axis comes from only one pair. Indeed, for one mismatch put it first, writing $(1,Y,Z),(-1,Y,Z)$, with direction $(3,-Z,Y)$. For two mismatches write $(X,1,Z),(X,-1,-Z)$ with direction $(0,3+XZ,3Z-X)$, giving the four ratios $\pm2,\pm1/2$ between the last two coordinates. Use cyclic permutations to position the specified coordinate. Three mismatches give the body diagonals. The three cases are disjoint. The last case gives precisely two fixed slots, removed with the corresponding $B_b$ weights doubled.

Distinct $B_b$ can coincide only on the plane $z\cdot b=-3c$. Opposite $b$ cannot collide and otherwise the coefficients of two independent directions in the imaginary parts must vanish. This plane contains at most two vertices. If it contains three including an adjacent pair, it runs along an edge direction. Its projection onto the other two coordinates passes through two corners of a square and avoids the origin, giving a face. With no adjacent or antipodal pair, all three distances correspond to two mismatches and the normal is a body diagonal. The first case gives $10c^2=1$, the second $28c^2=1$, neither rationally possible. When $z$ itself is along a body diagonal, a plane meeting even one vertex could also have all coordinates of $z$ equal to $\pm c$, contrary to the congruence. Thus doubling introduces no further collisions.

Conditionally on staying at the same level, count weights in units of $1/16$. With no deletions the sum of squared successor multiplicities is at most $16+2+2$, and with deletions it is $12+2\cdot4$. Same-level point masses are equal so squared weights give the return probability. Adding the bound via the next level gives (14).

<a id="ou-counting-annealed-units"></a>

**5. The unit group and the diagnostic**

First restrict to $d_0=1$. Level zero is exactly $\mathcal H$. At a unit $x$ the eight slots with $s=1/2$ have $\alpha=-xb\bar x$ and successor $x\bar u_b$. The remaining legal slots, $24$ each at $2/3,5/6$, go up one level. At infinite product the minimum-overlap part on the units has mass $a_0$. Let $W$ denote the transition on the units by uniform right multiplication by the eight $\bar u_b$. Put $\mathcal U f(x)=xf(x)$. Here (10) gives

$$
P=W,\qquad Q_b=Q_0=(W+\mathcal U^* W\mathcal U)/\sqrt3 ,
\tag{15}
$$

since $\bar v_b=(1+\bar u_b)/\sqrt3$.

**Spectrum on the units.** Split functions into even and odd under central sign. In the even space, functions constant on each of the three cosets of the quaternion group $\{\pm1,\pm i,\pm j,\pm k\}$ give eigenvalues $1,-1/2,-1/2$. The other nine dimensions give zero. Indeed the eight multipliers split equally between the other two cosets, taking one of each of four antipodal pairs. An odd function on each coset is a linear combination of the four coordinates since representatives of the four pairs form an orthonormal basis. The four multipliers leading to a specified other coset have mean $1/2$ since their imaginary sign vectors sum to zero. Thus on each coordinate the three coefficients see a matrix with zero diagonal and off-diagonal entries $1/4$. The odd spectrum is $1/2$ four times and $-1/4$ eight times. The coset description follows directly since $(1+i+j+k)/2$ cycles coordinates by conjugation and cubes to $-1$.

On the two orthogonal quaternion lines of constants and $\bar x$, $Q_0$ has eigenvalue $r$. On their orthogonal complement $\|Q_0\|\le r/2$. Indeed $\mathcal U$ exchanges parities. On the even part without constants the bounds for $W$ are $[-1/2,0]$, and for the other summand $[-1/4,1/2]$. On the odd part without $\bar x$ these bounds exchange. Add and divide by $\sqrt3$.

Put $C_0=(r^2-5r^{14}/4)/24$. An overline denotes the equal-weight mean over the units and subscript $0$ here denotes (15). We have

$$
\overline A_0\ge C_0-(r/2)^{14}/8>C_0-0.000002 .
\tag{16}
$$

Indeed $R_2$ is positive semidefinite with eigenvalue $r^2$ on constants, so $\operatorname{tr}(R_2W^{14})\ge r^2$. On the two principal lines of $Q_0^{14}$ the trace of $W^2$ is $1+1/4$. Bound the remaining term using $\operatorname{tr}(W^2)/24=1/8$. All traces here and below follow the convention after (10).

By translation symmetry $p_n$ equals the average trace of $W^n$. Positive semidefiniteness of $W^6$ bounds its entries by $p_6=(1+6/64+8/4096)/24<0.046$. In the subtraction involving $R_2$ in (11), use the square of this maximum times the row sum $r^2$. With $p_8\ge(1+6/256)/24$, $p_{12}\ge1/24$ and $c_{12}\le2r^{12}/24+(r/2)^{12}$ we get

$$
a_0\overline B_0\ge
a_0 r^2\frac{1+6/256}{24}
\left(\frac{1-2r^{12}}{24}-(r/2)^{12}-0.046^2\right)>0.00077 .
\tag{17}
$$

**The diagnostic can leave the units.** Temporarily normalize $\pi$ within $d_0=1$ to a probability. Each unit has mass $p=(60/61)/24$ and each other point has mass at most $p/729$. The principal vector of $P$ is $\sqrt\pi$. The two principal vectors of $Q_b$ are $\sqrt\pi,\sqrt\pi\,\bar x$, with respective eigenvalues $1$ for $P$ and $r,r$ for $Q_b$. Sign symmetry gives orthogonality. For the second quaternion eigenvector use $\bar v_b\bar q'=\bar q\bar v_\alpha$ and simultaneous negation. Write $\Pi,\Gamma$ for the respective orthogonal projections. Then

$$
\|P-\Pi\|\le b_P=0.555,\qquad
\|Q_b-r\Gamma\|\le b_Q=0.51 .
\tag{18}
$$

Split the units from the positive levels. The blocks on the units are $a_0W,a_0Q_0$. The norm of a block between adjacent levels is bounded by the square root of the product of the two level transition probabilities. Indeed in the original weighted inner product apply Cauchy-Schwarz to each outgoing sum, then sum using reversed edges. The quaternion multipliers preserve norms. Thus the off-diagonal block has norm at most $\sqrt{0.81\ell}$. Within the positive levels the bound is $0.18+2\sqrt{0.01\cdot0.81}=0.36$, by separating upward, same-level and downward transitions. For a vector orthogonal to the respective global principal space write $u,w$ for the norms on the units and positive levels. The projection of the first part onto the principal space of the units has norm at most $w/\sqrt{60}$, since on both blocks the restricted principal vectors are orthogonal with squared norm ratio $60:1$ between blocks. Hence the absolute quadratic form is at most

$$
a_0 k u^2+2\sqrt{0.81\ell}\,uw+(0.36+a_0 k/60)w^2,\qquad
k=1/2\ \text{or}\ r/2 .
$$

In either case the principal eigenvalue is $2k$. Subtract the two diagonal coefficients from $b_P$ or $b_Q$, respectively. Both differences are positive and their product exceeds $0.81\ell$, proving (18).

At a unit $x$ we have $p_2\le a_0^2/8+0.81\ell<0.133$. Hence

$$
p_{2j}\le p+b_P^{2j-2}(0.133-p)\quad(j\ge1),\qquad
\sqrt{p_4}<0.264,\quad\sqrt{p_4-p}<0.169 .
$$

At positive levels $p_8\le p/729+b_P^8<p$, so on the whole $d_0=1$ part we have $p_8^*\le p+b_P^6(0.133-p)<0.044$. Use this bound in (11) even when $x,y$ are on different levels.

Replacing $P^{14},Q_b^{14}$ by $\Pi,r^{14}\Gamma$ in $A_x$ costs at most

$$
0.264\, b_P^{12}\,0.169<0.000039,\qquad
0.264^2 b_Q^{12}<0.000022 ,
$$

respectively. Indeed $\|R_2\mathbf e_x\|,\|Q_b^2\mathbf e_x\|\le\sqrt{p_4}$ and $\|(P^2-\Pi)\mathbf e_x\|=\sqrt{p_4-p}$. The first principal term is $r^2p$ and the second is

$$
r^{14}p\left(1+E_x(q_2\cdot x)\right)\ge (5/4)r^{14}p .
$$

From a unit the mean next state is $(a_0/2+3\ell/4)x$ by cube rotation symmetry and the mean overlap. At positive levels the mean is $3q/4$ since either triple can be negated separately without changing weights and all slots are legal. Thus the two-step projection is $a_0(a_0/2+3\ell/4)/2+\ell(3/4)^2\ge1/4$. Using $c_{12}\ge2pr^{12}$ and (11), the diagnostic averages on the units satisfy

$$
\begin{aligned}
\overline A_\star&\le (60/61)C_0+0.000061,\\
\overline B_\star&\le r^2(p+b_P^6(0.133-p))
          (p(1-2r^{12})+b_P^{10}(0.133-p))<0.00088 .
\end{aligned}
\tag{19}
$$

At positive levels (18) gives $p_j\le p/729+b_P^j$ for positive even $j$. The principal term of $P^2R_{14}$ has modulus at most $2r^{14}p/729$ and the remainder at most $b_Q^{14}$. By (11) the total diagnostic contribution to the loss here in the mass units of §4 is at most

$$
\frac1{60}\left(\frac{p}{729}+b_P^{16}+
 2r^{14}\frac{p}{729}+b_Q^{14}
 +0.044 r^2(p/729+b_P^{12})\right)<0.000005 .
\tag{20}
$$

<a id="ou-counting-annealed-sign"></a>

**6. Two kinds of bridges through denominator three and the full mixture**

Fix $s=2/3$ or $5/6$, still at $d_0=1$. Since $e=1$, the table and proof of §4 show that this flow only alternates between the units and $m=1$. Each unit has $24$ slots of the given kind. Each point on the other side has four slots back to the units, two of each overlap by pairing under $\alpha\mapsto-\alpha$, since these are the only two ascending overlaps from units. Thus the other side has $12$ times as many points as the units. Each side has source mass $1/150$, uniform within that side. Both sides must be included.

Given the first step from a unit $x$, the two equally probable second steps are reversal and repetition of the same address. Both are legal, preserve the overlap and exhaust the two slots. Repetition gives

$$
q_2=xh,\qquad h=u_{\bar x\alpha x}\bar u_b,\qquad
c=\operatorname{Re}h=3s-2,\qquad A=u_b .
$$

Thus $c=0$ or $1/2$. The pair $(\bar x\alpha x,b)$ is uniform at the prescribed dot product. Cube rotations make $h$ uniform on the six signed imaginary coordinate units or the eight units of real part $1/2$. Rotations fixing $h$ force $E(\bar u_b\mid h)$ into the real plane spanned by $1,h$. Its inner products with $1,h$ both equal $1/2$, the latter by $h u_b=u_{\bar x\alpha x}$. The mean is therefore $(1+h)/(2(1+c))$.

Let $W_c$ denote uniform right multiplication by these $h$. On the unit side the two-step blocks are

$$
P^2:\ T_c=(1+W_c)/2,\qquad
Q_b^2:\ S_c=\frac12+\frac{W_c+\mathcal U^*W_c\mathcal U}{4(1+c)},
\qquad R_2:\ L_c=\frac12+\frac14 W_c .
\tag{21}
$$

Scalars stand for multiples of the identity. Work on each quaternion coset for $c=0$ and the whole unit group for $c=1/2$, of dimensions $n=8,24$, respectively. In both cases $S_c$ equals $3/4$ on constants and $\bar x$, and lies between zero and $b_c$ on their complement, with $b_0=1/2,\ b_{1/2}=7/12$. Positivity follows by compression of a square. In the first case $W_c$ acts by $1,-1/3,0$ on constants, the remaining even functions and odd functions, respectively, since each point moves uniformly to all six points other than itself and its antipode. Exchanging parities on the complement gives the bound. In the second case use the upper bound $1/2$ on the sum of the two operators from §5.

Write $A_c^-,A_c^+$ for the averages of $A_x$ on the two sides, units first. Put $t_c=1+(1+c)/2$, the trace of $T_c$ on the two principal lines, and $z=3/4$. Then

$$
\begin{aligned}
A_c^-&\ge\frac{\operatorname{tr}(L_cT_c^7)-t_c z^7-(n/2-t_c)b_c^7}{n},\\
A_c^+&\ge\frac{\tfrac12\operatorname{tr}(T_c^8)-2z^7-(n-2)b_c^7}{12n}.
\end{aligned}
\tag{22}
$$

The first line uses $\operatorname{tr}T_c=n/2$ and the bounds for $S_c$. On the other side use $R_2\ge P^2/2$ entrywise, $0\preceq P^2\preceq1$ and $R_{14}\succeq0$. The positive powers of $P^2$ have equal traces on both sides, as do those of $Q_b^2$, since the rectangular block and its adjoint exchange order. In the coset decomposition both neighbors of an intermediate point lie in the same coset. Equivalently sum the traces over all cosets before dividing by the total point count.

Here are lower bounds to substitute into (22), omitting only nonnegative spectral terms.

| $c$ | $\operatorname{tr}(L_cT_c^7)$ at least | $\operatorname{tr}(T_c^8)$ at least | $A_c^-+A_c^+$ strictly above |
| --- | --- | --- | --- |
| $0$ | $z+2(1/2)^7$ | $1$ | $0.070$ |
| $1/2$ | $z+4(5/8)z^7+9(1/2)^8$ | $1+4z^8$ | $0.026$ |

Thus these two overlaps contribute strictly more than $0.096/150=0.00064$, already dropping their nonnegative $B_x$.

**Combining all masses.** Within $d_0=1$ the positive-level mass still unaccounted for at infinite product is $1/60-1/75=1/300$, with loss bounded below by $-0.035/300>-0.000117$ by (12). For $d_0>1$ use the same pointwise lower bound $-0.035$ from (12) for persistence, and (13)–(14) for the diagnostic upper bound. The possible loss in the comparison of persistent minus diagnostic losses on these parts is bounded by

$$
0.00256\left[
0.035\frac{61}{60}+f(0.087)+\frac{f(0.052)}{60}\right]<0.000373,\qquad
f(u)=(1+r^{12}+0.087r^2)u .
$$

Here (13)–(14) give $p_2^*<0.087$ over all levels at each $d_0>1$. This bound also applies to the terms returning to a positive level.

By (16) and (19), $a_0\overline A_0-\overline A_\star\ge(a_0-60/61)C_0-0.000063>0.000010$. Applying (17), (19), (20) and (22) gives

$$
\frac{-D(\infty)}{\mu(\mathcal H)}
>0.000010+0.00077-0.00088-0.000005
 +0.00064-0.000117-0.000373
>1/25000 .
\tag{23}
$$

The minus sign comes from computing the loss in (9). This proves (2) with no change of prior on any component.

**An explicit finite product.** In this paragraph write $\Lambda>0$ for the product and $\theta$ for relative height. At a finite limiting product take $\Lambda=\lambda$, uniform $\theta$, and $\eta=0$. At an actual nonempty cutoff take $\Lambda=T\kappa_T$, with distribution function $C_T(x)=N(Tx)/N(T)$ for $\theta$ and $\eta=\sup_{[0,1]}|C_T(x)-x|$. Equal heights give identical columns. In both cases write the column probabilities on the whole interval as

$$
p_s(\theta)=\frac{A_s s^{\Lambda \theta}}{\sum_t A_t t^{\Lambda \theta}} .
$$

For comparison only, within $d_0=1$ split slots into four classes, the three individual overlaps $1/2,2/3,5/6$ and the remaining slots. Within each column restrict the reversible flow by class, start with the respective source masses and normalize positive rows, summing with the original masses. Leave $d_0>1$ unsplit. Each class retains whole six-cycles so (12) still holds. For the three singletons the within-class rows coincide with those at infinite product, as do the integrated edge masses. For the remaining classes we used only (12), the integrated source masses and the diagnostic bounds. Thus the lower bound in (23) still holds for this comparison law.

Given the column share the first edge drawn from the actual law. Continue sharing actual draws until the class changes. At a change draw the comparison step from the row conditioned on the original class. This gives the required comparison row at each step up to separation. By stationarity the probability of separation over $22$ steps is at most $21$ times the probability of an adjacent class change. The mean error in $Y$ is at most twice this bound.

Given the middle state and column for adjacent steps, the incoming step read backwards and the outgoing step are independent with the same law. Compare one value $s$ and a set $E$ on one side of it with $|\log t-\log s|\ge g_0>0$ for $t\in E$. Write $p_s,p_E$ for the column marginals and $a,b$ for the corresponding row probabilities at the middle state. The crossing probability in one specified direction is bounded by

$$
E_{\pi_\theta}(ab)\le E_{\pi_\theta}\frac{ab}{a+b}
\le \frac{p_s p_E}{p_s+p_E}\le w(1-w),\qquad
w=\frac{p_E}{p_s+p_E}.
$$

Take zero for a zero denominator and omit empty sets. For the middle inequality write the fraction as $a-a^2/(a+b)$ and apply Cauchy-Schwarz. Marginals follow by summing the stationary reversible flow. Even for crossings of interest only at some states we may enlarge to all states here. The ratio $p_E/p_s$ is a sum of positive exponentials whose logarithmic slopes have the same sign and modulus at least $\Lambda g_0$. Thus $w$ is monotone and $|w'|\ge\Lambda g_0 w(1-w)$, bounding the uniform integral of $w(1-w)$ by $1/(\Lambda g_0)$. Its total variation is at most $1/2$, so integration by parts adds at most $\eta/2$ for the actual column average.

Class changes matter only within $d_0=1$. Reversing the incoming edge lets us compute both overlaps at the middle state $q$. By §§4–5, the overlap $1/2$ has $e=0$ and occurs in this set only on the units. There the other two values $2/3,5/6$ have log distance at least $\log(4/3)=\int_1^{4/3}dx/x>1/4$ from it. Every remaining class change involves $2/3$ or $5/6$. Both have $e=1$, so by the count in §4 the level of the middle state satisfies $m\in\{0,1\}$.

By the denominator parity argument in §4, $P_q=3^m q$ is a Hurwitz integer. Thus $z_b=P_q b\overline{P_q}$ is also a Hurwitz integer and $\overline{z_b}=-z_b$. Its zero real part rules out odd halves, so the three imaginary coordinates of $z_b$ are integers. Multiplicativity of the quaternion norm $N_{\mathbb H}(x)=x\bar x$ gives

$$
\begin{aligned}
N_{\mathbb H}(P_q)&=N_{\mathbb H}(\overline{P_q})=3^{2m},\\
N_{\mathbb H}(z_b)&=N_{\mathbb H}(P_q)N_{\mathbb H}(b)N_{\mathbb H}(\overline{P_q})\\
&=3^{2m}\cdot3\cdot3^{2m}=3^{4m+1}.
\end{aligned}
$$

Modulo two each coordinate of $\alpha$ is one and each integer equals its square, so $\alpha\cdot z_b\equiv N_{\mathbb H}(z_b)\equiv1\pmod2$. Thus $s=(9\cdot3^{2m}+\alpha\cdot z_b)/(12\cdot3^{2m})$ has even numerator. Its reduced denominator divides $6\cdot3^{2m}$ and hence divides $54$ at both levels. Distinct overlaps at this middle state therefore satisfy $|\log t-\log s|\ge|t-s|\ge1/54$, using $1/x\ge1$ on $(0,1]$ for the first inequality.

First take $s=1/2$, $E=\{2/3,5/6\}$ and $g_0=1/4$. Then for each $s\in\{2/3,5/6\}$ take $g_0=1/54$ and use the two sets of legal overlaps $E=\{t\mid\log t-\log s\ge g_0\}$ and $E=\{t\mid\log s-\log t\ge g_0\}$. These five comparisons cover all class changes. Counting both directions, the absolute difference of the actual and comparison means of $Y$ is bounded by

$$
42\cdot2\left(\frac{4+4\cdot54}{\Lambda}+\frac52\eta\right).
$$

By §4, $\mu(\mathcal H)\ge60/(61\cdot1.00256)>0.97$. For $\Lambda\ge10^9,\ \eta\le10^{-9}$ this error is less than $\mu(\mathcal H)/50000$. Combining with (23) proves the finite bound in the theorem and the same bound at actual cutoffs meeting these conditions. Equation (2) of the counting theorem gives $\eta\to0$, with no effective cutoff height asserted here.

<a id="ou-counting-annealed-trace"></a>

**7. Carrying the sign into the logarithm of the averaged trace**

**Original trace and bounds.** Use exactly the sixteen slots, two spins, pair matrix, link representation and gates of [H.6.1–4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots). Write $\tau=2^{-192}\operatorname{Tr}$ on the exterior algebra for the six sites. $V_i$ retains $-g(A_i+A_i^\dagger)$, pair creation and annihilation and the complex sterile Majorana data. Store the seven edges once each and use $h_e$ of that section. With identity temporal links,

$$
\begin{aligned}
\epsilon&=\beta/M,\qquad
B_g=\left(\prod_e^{\rm ordered}e^{-\epsilon t h_e/2}\right)
                \prod_i e^{-\epsilon V_i/2},\\
Z_M&=\tau((B_g^\dagger B_g)^M),\qquad
Z_\infty=\tau\!\left(\exp[-\beta(\sum_i V_i+t\sum_e h_e)]\right).
\end{aligned}
\tag{24}
$$

Covariance in [H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace) simultaneously conjugates all gates by a direct sum of exterior powers, also at zero amplitudes. Hence (8) supplies all the data for $\mathfrak Z=\sum_\xi\omega(\xi) Z_M(\xi)$. First write the adjoint at real parameters as the reversed product of Hermitian gates. Then continue both halves with the same complex parameters, multiplying creation and annihilation in the Dirac terms by the same respective amplitude.

By [H.8.2, step 3](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof) take on the unit amplitude bidisc

$$
\begin{aligned}
C_*&=32\cdot7|t|+12g\sum_\sigma|w_{16}(\sigma)|
 +12\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}2m_1}\,\rho\right),\\
R&=\log(3/2)/C_* .
\end{aligned}
\tag{25}
$$

Here $w_{16}$ is the vertex weight of H.6.3 with constants $36,1$. The edge norm is $32$, the upper-triangular pair norm squared is $2m_1\|\phi\|^2+|\mu_{\rm M}|^2$, and the time fractions sum to one per generator. Hence the norms of the multipliers of $\beta$ in the exponents in (24) sum to at most $C_*$ independently of count, order and tuple. The bound $|Z_M-1|\le e^{|\beta|C_*}-1$ also holds for the average. For $|\beta|\le R$ the distance to one is at most $1/2$. The logarithm through zero has modulus at most $\log2$ and Lipschitz constant two on this trace disc. Amplitude Cauchy extraction and the four-point operation with total absolute weight one preserve the bound. Cauchy's formula again bounds the difference tail from degree $n$ by

$$
2\log 2\,\frac{(|\beta|/R)^n}{1-|\beta|/R},\qquad |\beta|<R .
\tag{26}
$$

In the same proof the palindrome agrees with the exact step through degree two. Replacing factors successively gives

$$
|Z_M-Z_\infty|\le (|\beta|C_*)^3 e^{|\beta|C_*}/(3M^2).
$$

Thus when (8) converges the averaged traces converge uniformly on every compact $\beta$ set, with bounds independent of count and order. One may take logarithms and both probes on $|\beta|\le R$, then extract each coefficient at the origin. On real $\beta$ the positive definite evolution has inverse norm at most $e^{|\beta|C_*}$, so the average trace on the real unit amplitude square is at least $e^{-|\beta|C_*}$. The four real logarithms therefore converge uniformly on compact real intervals. For the other probe first use Cauchy's formula on the trace in the amplitudes, then substitute into $\mathfrak Z_{xy}/\mathfrak Z-\mathfrak Z_x\mathfrak Z_y/\mathfrak Z^2$ at the origin to get the same uniformity. Subscripts denote amplitude derivatives. This allows $M\to\infty$ and the cutoff limit jointly or in either order. The estimate for exact evolution is unchanged even when the order varies.

**Degree six and the full eighth coefficient.** On each tuple list the multipliers $G_j$ of $\beta$ in all exponents in written multiplication order. Exact evolution uses just one. Define

$$
\begin{aligned}
z_n&=\sum_{\sum a_j=n,\ a_j\ge0}
\frac{\tau(G_1^{a_1}\cdots G_s^{a_s})}{\prod a_j!},\\
f_0&=0,\qquad f_n=z_n-\sum_{j=1}^{n-1}(j/n)f_j z_{n-j}\quad(n\ge1).
\end{aligned}
$$

These are the trace and fixed-background log coefficients. Using $E z_n$ throughout gives the log coefficients of the averaged trace. The tuple calculations of [H.8.2, steps 3–5](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof) use precisely this box, link orientation, half-step order, sixteen-vertex and pair normalization. Sublattice hopping parity and creation-annihilation balance kill odd degrees through seven. Degree two is deterministic with no mixed term. Factoring out its exponential leaves $E f_8+\tfrac12\operatorname{Var}f_4$ at degree eight, with the algebraic square in the amplitude variables.

For both probes the mixed two-hop terms are real-linear in the first right transport and have equal means. Both fourth-order readings are $3K_M/4$, with $K_M=t^2 m_1\rho^2(1+2v)/12$. In the four-hop part of degree six the only difference can come from one weak doublet taking the detour while the singlet goes straight. The ordered three-hop weight in H.8.2, step 4, is zero for horizontal first and $1/4$ for vertical first. The two insertions give $p_xp_y$, hence (3) for both probes. The probabilistic inputs here are only (7), $E A=r^2$ and summation over a common tuple set. The calculation permits zero tuple masses.

Let $L_M$ be $f_4$ with only hopping retained in the recurrence. By H.8.2, step 5, up to a deterministic term

$$
f_4=L_M+K_M(p_xp_yX+p_y U+p_x V+X_{23}+X_{34}+X_{45}).
$$

The last three tree bonds have conditional mean $r^2$ given the earlier history, hence zero covariance with $X$. Both probes kill $(p_xp_yX)^2$. Thus the complete answer at degree eight is

$$
\begin{aligned}
H_M^{\mathcal R}(\lambda)&=\mathcal R\,\delta E f_8+
 K_M\delta\operatorname{Cov}(X,L_M)+K_M^2\Xi(\lambda),\\
f_8&=z_8-z_2z_6-z_4^2/2+z_2^2z_4-z_2^4/4,\\
\Xi(\lambda)&=\delta E[U(V-r^2-r^6)],\\
[y_e\bar y_e y_d\bar y_d]H_M^{\mathcal R}
 &=6\left(t^2\rho^2(1+2v)/12\right)^2\Xi(\lambda).
\end{aligned}
\tag{27}
$$

The last extraction uses complexified real coordinates. Four Yukawa factors and at least four hops exhaust all eight positions, leaving no room for sixteen-vertices or sterile insertions. This part of the fixed-background log adds across leptons and quarks because their even operators act on separate occupation factors. Zero hops are deterministic, two hops still cancel and the $L_M$ feedback is only quadratic, leaving the cross term from $m_1^2$. This extraction leaves (24) intact. In particular $\delta E X^2=\Delta_\lambda/9>0$ at $\lambda>0$ from the [counting theorem, §7](appendix-h-native-zero-counting-limit.md#ou-native-zero-preparation) does not itself supply the sign in (27).

**How does the second moment on the first bond enter the covariance?** Here $\Delta_\lambda=P^\lambda(X=1)-P_\star(X=1)$. Put $u_0=\operatorname{Re}(CBA)$ and let $b_6,d_6,e_6$ be the real parts of $B,D,E$. For the actual limiting family,

$$
\begin{aligned}
\Xi(\lambda)={}&r^8\Delta_\lambda/9+r^4\delta E b_6^2\\
 &+\delta E[I(d_6-u_0)(X_{12}+b_6-r^2-r^6)]\\
 &+\delta E[J(1-I)u_0(e_6-b_6)] .
\end{aligned}
$$

Indeed fix the mark, condition on the record of segment $B$ and read outwards at its endpoints. Then $A,C$ are conditionally independent with means $r^2$, giving $E[u_0 b_6]=r^4 E b_6^2$. Conditioning only on $[2,4)$ leaves lengths two and six on its sides, so $E[u_0 X_{12}]=r^8 E X^2$ by stationarity. Both facts hold for the diagnostic as well. Substitute (7), cancel the common constant using $Eu_0=r^{10}$ and drop the zero mean of $IJd_6(e_6-b_6)$ by the bridge exchange of §3. This proves the identity. The first term is strictly positive at positive products, but the six-step second moment and both join corrections could cancel it.

When $D\ne0$ the nonexceptional orders and counts have $d_M\ge1/128$. Applying (26) from degree eight gives the sign of the leading term of (3) simultaneously on

$$
0<\beta\le R/2,\qquad 4\log(2)\,\beta^2<
 R^8 |t|^4 m_1\rho^2 |D|/128 .
\tag{28}
$$

Include any exceptional case with $H_1^{\mathcal R}\ne0$ by also imposing $4\log(2)\,\beta<R^9 |H_1^{\mathcal R}|$, taking the sign of its eighth coefficient. At $D=0$ apply (27) and the tail from degree nine individually in the same way. At fixed $\lambda$ if $\Xi\ne0$, then for fixed remaining data all the finitely many exceptional eighth coefficients are simultaneously nonzero outside a proper real algebraic subset of Yukawas by (27). Each polynomial has a known nonzero monomial, so their product is nonzero.

For the specific example in §1 ($\rho=g=t=y_e=1$, $\mu_{\rm M}=y_\nu=y_u=y_d=0$) one can take $0<\beta\le10^{-39}$. By H.6.3 each $2p$-bit factor has $\binom{p}{l}^2$ nonzero words with $l$ ones in the first half. After removing its constant, the sum of absolute weights is $\sum_l\binom{p}{l}^2 l!(p-l)!=2^p p!$. Hence $\sum_\sigma |w_{16}(\sigma)|=36\cdot2^6\cdot6!\cdot2^2\cdot2!$, $C_*<2\cdot10^8$ and $R>2\cdot10^{-9}$. Since

$$
4\log(2)\,10^{-78}<
\frac{(2\cdot10^{-9})^8\cdot0.97}{2\cdot128\cdot50000},
$$

the tail from degree eight is smaller than half the sixth-order term. Thus for $10^9\le\lambda\le\infty$, except one vertical-first slice, both original differences exceed $\beta^6\mu(\mathcal H)/(128\cdot100000)$. This also holds at actual cutoffs satisfying the product and counting error bounds of §6. The interval is a mathematical guarantee of separation only.

<a id="ou-counting-annealed-limits"></a>

**8. Analyticity at finite products, zeros and limits**

**Inverting the margin equation directly.** At any finite real center $\lambda_0\ge0$ let $p_s(u)$ denote its column in (5). The kernel bounds $[2^{-\lambda_0},1]$ and the row margin give uniform positive lower and finite upper bounds on $p_s(u)/r_s$. For a complex increment $\zeta$ and a bounded complex sequence $w$ put

$$
P_s(w,\zeta,u)=
\frac{p_s(u)\exp(w_s+\zeta u\log s)}
     {\sum_t p_t(u)\exp(w_t+\zeta u\log t)},\qquad
F_s(w,\zeta)=\int_0^1 P_s(w,\zeta,u)\,du/r_s-1 .
$$

Use the supremum norm on the closed subspace $\sum_s r_s w_s=0$. The map $F$ takes values in the same subspace. Since $|\log s|\le\log2$, in a small ball the denominator is uniformly close to one. The exponential and reciprocal series converge absolutely and uniformly in this norm, using the ratio bound when dividing by $r_s$. At the origin the derivative in $w$ is $1-B$, where

$$
B_{st}=\int_0^1p_s(u)p_t(u)\,du/r_s .
$$

The stochastic matrix $B$ preserves $r$ and satisfies $B_{st}\ge\epsilon r_t$ for $0<\epsilon<1$ obtained by decreasing the product of two ratio lower bounds. Subtracting the constant row $\epsilon r$ gives $\|B\|\le1-\epsilon$ on the mean-zero subspace, so $C=(1-B)^{-1}=\sum_{j\ge0}B^j$ is bounded. Choose a small closed ball and then shrink $|\zeta|$ so that $w\mapsto w-CF(w,\zeta)$ has derivative norm at most $1/2$ there and sends zero to a point of norm at most half the radius. Iteration from zero converges uniformly to the unique fixed point in the ball. Each coordinate is holomorphic in $\zeta$ and uniform convergence and Cauchy's formula give a local norm-convergent power series.

For real parameters the resulting positive columns have both correct margins. At nonnegative products they therefore agree with (5) by uniqueness. Reflecting $u\mapsto1-u$ and absorbing the extra row factor into the scaling changes a positive product to its negative while preserving the hidden-rank law. Specifically, the reflected column at $\lambda$ uses row factors $A_s^\lambda s^\lambda$ with $s^{-\lambda u}$. Near zero it gives the extension just constructed by continuity and local uniqueness. Thus hidden-rank expectations are even near zero.

Shrink the complex disc so the ratio of each column entry to its central value is within $1/4$ of one uniformly. This holds also for source masses in (6), and row probability ratios have modulus below two. Every cylinder integrand is bounded by $2^{23}$ times its central value, permitting holomorphic summation and integration over starts, words and ranks. This proves real analyticity at finite products for (8), bounded record expectations, both moments in (1) and coefficients such as (27), directly from the counting-family margin equation.

**The quadratic term near zero.** Again use $\Lambda$ for the finite product and $\theta$ for relative height, with mean $\bar \theta$ and variance $\sigma_\theta^2$. On a diagnostic record put

$$
\begin{aligned}
s_i&=s_{a_i}(q_i),\qquad
l_i=\log s_i-\sum_s r_s\log s,\qquad
\widehat l_i=E_\star[l_i\mid q_i],\\
J_2&=\left(\sum_{i=0}^{21}l_i-\sum_{i=1}^{21}\widehat l_i\right)^2
       -\sum_{i=0}^{21}l_i^2+\sum_{i=1}^{21}\widehat l_i^2 .
\end{aligned}
$$

For every bounded record function $\mathcal O$,

$$
\delta E\mathcal O=\tfrac12\Lambda^2\sigma_\theta^2 E_\star[\mathcal O J_2]+O(\Lambda^3\|\mathcal O\|_\infty).
\tag{29}
$$

In the finite limiting law $\sigma_\theta^2=1/12$ and evenness raises the remainder to fourth order. Substituting $Y$ and $U(V-r^2-r^6)$ gives the two quadratic coefficients, without asserting they are nonzero.

Indeed the column and row mass ratios to diagnostic values are $g_s=p_s(\theta)/r_s$ and $h_i=\sum_a K_\star(q_i,a)g_{s_a(q_i)}$. Both average to one over columns. Normalize $\sum_s A_s=1$. The row margins give $A_s/r_s=1+O(\Lambda)$ uniformly. Expanding the denominator gives $g_s=(A_s/r_s)[1+\Lambda \theta(\log s-\sum_t r_t\log t)+O(\Lambda^2)]$. Subtracting the column average gives $g_{s_i}-1=\Lambda(\theta-\bar \theta)l_i+O(\Lambda^2)$, and likewise for $h_i-1$ with $\widehat l_i$. The initial source factor cancels, giving conditional record mass ratio $\prod_{i=0}^{21}g_{s_i}/\prod_{i=1}^{21}h_i$. Expand in the deviations of these factors from one. All linear terms average to exactly zero. The quadratic term is half the square of the signed sum minus half the sum of numerator squares plus half the sum of denominator squares. The bounds $0\le \theta\le1$ and bounded $\log s$ make the remainder uniform over cutoffs, proving (29).

**Infinity and subsequences.** Given finite positive $\lambda_j\to\infty$, choose strictly increasing $T_j$ so that at $\kappa_T=\lambda_j/T$ the tuple law (8) at $T_j$ is within $1/j$ in total variation of the tuple law of $P^{\lambda_j}$. This uses the counting theorem at each fixed product. Along these cutoffs the products tend to infinity, so the same theorem gives convergence to the tuple law of $P^\infty$. The triangle inequality proves the desired continuity. For arbitrary gains compactify $[0,\infty]$ by $\lambda/(1+\lambda)$. Each subsequence has a further subsequence with converging product. Hence the cluster points of (8), both moments, and coefficients and readings for fixed data are exactly the images of product cluster points, using §7 for fixed count or convergence to exact evolution. If count and order also vary use joint cluster points of all three parameters, adjoining infinity as the limit point of the positive integers. Different cluster points may have coincident images.

At zero product $p(s\mid u)=r_s$ and the laws agree completely. By (2) and continuity, $-D>\mu(\mathcal H)/50000$ for all sufficiently large products including infinity, allowing a uniform interval in (28). The same bound eventually holds along actual cutoffs with $T\kappa_T\to\infty$. At any other limit with $D\ne0$ one can use half its limiting modulus. Even analyticity at zero gives a finite positive even starting degree for $D$ and $\Xi=O(\lambda^2)$. Since $D$ is not identically zero, isolation of zeros and the strict sign at infinity give finiteness of its positive zeros. By the same analyticity, $\Xi$ and each eighth coefficient at fixed data either vanish identically at finite products or have only finitely many zeros on each bounded closed interval. If nonzero at infinity they have only finitely many zeros in the whole domain. We have not determined whether $D$ has positive zeros, its starting sign or degree near zero, or whether $\Xi$ cancels throughout the family, its value at infinity or its sign. Continuity at zero also precludes a uniform positive separation margin over all positive products.

**All-order tests and boundaries.** For the two average traces $A,B$ from (8), form at the amplitude origin and at the four sign settings, respectively,

$$
\begin{aligned}
N_T&=(A A_{xy}-A_x A_y)B^2-(B B_{xy}-B_x B_y)A^2,\\
N_S&=A_{++}A_{--}B_{+-}B_{-+}-B_{++}B_{--}A_{+-}A_{-+}.
\end{aligned}
$$

Here $T$ denotes the Taylor operation. Positivity of real traces gives each difference the sign of its numerator. The first nonzero numerator coefficient gives the corresponding leading coefficient with multiplier one or $1/4$, respectively. The proof in [H.8.2, steps 8–9](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof) uses only finite tuples, the positive definite step at real probe settings, the palindrome, generators affine in the amplitudes and masses independent of $\beta,M$. Equations (8) and (24) satisfy these conditions, including when some weights vanish. Specifically let $d=2^{192}$ and $s_M=26M$ or $s_\infty=1$. Each numerator vanishes identically at a given order and count exactly when its coefficients from zero through $3(5b_*d^{s_M})^4-1$ all vanish. For identity at every count it suffices to perform these tests for $1\le M\le3(5b_*d)^4$. No effective zero test for infinite sums is assumed.

For a common strict interval over all counts, any required numerator vanishing identically precludes such an interval. After ruling this out, apply H.8.2, step 9, for each order and probe. If the first nonzero coefficient polynomial of the numerator is nonzero at $v=0$, only finitely many exceptional counts need separate treatment. If the order rises at exact evolution, divide out the common lowest degree $\beta^j$ and call the analytic function near $(\beta,v)=(0,0)$ so obtained $g_0$. Write $k$ for the vanishing order of $g_0(\beta,0)$ and $s_i$ for the power sums of order $i$ of the $k$ roots in a small circle with multiplicity. In each case of a rise, the necessary and sufficient condition is that for all sufficiently small positive $v$ the signatures (positive minus negative inertia) of the two matrices $(s_{i+j+a})_{0\le i,j<k}$ for $a=0,1$ sum to zero. This is that step's test excluding positive roots tending to zero. The remaining cases have no all-order classification here. In particular sixth-order cancellation does not establish a one-slice identity.

Both differences vanish at $\beta=0$. Removing either probed column or taking $\rho=0$ or $m_1=0$ removes at least one amplitude. Normalized alignment is undefined at zero radius. At $t=0$ the sites are deterministic after framing and the log adds. If $C_*=0$ all generators vanish. For just one effective tilt, including the zero-gain extension or a cutoff with a single absolute height, the scaled array is $r_s p_\ell$ and the laws coincide. A parity insertion gives zero trace at the origin, invalidating this log. A pure-link scalar energy could change the relative weights in the average.

The theorem uses instruction epochs. Under the global raw clock of [the counting theorem, §9](appendix-h-native-zero-counting-limit.md#ou-native-zero-clock), integrating out age multiplies each record weight under either law by $\tau_0/\bar\tau$ before grouping by tuple in (8). Here $\tau_0=-\log(q_0\cdot q_1)$ is the full duration of the current instruction and the common edge flow gives $\bar\tau=E\tau_0=\sum_s r_s(-\log s)>0$. At $q_0=1$ the overlaps $1/2,2/3$ both have positive mass and give different durations, so the sampling measure on records changes.

With $E$ denoting expectation under either epoch law, the raw-time average trace is $E(\tau_0 Z_M)/\bar\tau$. Given the first step and the retained rank when present, the second right factor has conditional mean $r$ by §3 and the first has real part $r$. Hence $E(\tau_0 X)/\bar\tau=r^2=3/4$. Since $f_2$ is independent of the background (§7), the fourth coefficient of the log of this average is $E(\tau_0 f_4)/\bar\tau$. Applying $\mathcal R f_4=K_M X$ on each tuple still gives $3K_M/4$ for both probes. The change of sampling measure alone does not establish that either probe distinguishes the two clocks.

:::

## 9. Physical scope {#sec-ou-apph-counting-annealed-scope}

The original averaged reading retains part of the distinction between the actual joint laws. It selects no physical prior, gain, action, blocking, spatial incidence, weak embedding, radius, energy scale, clock or vacuum for [Chapter 15, Question 1](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-zero-counting-limit). This is a written deduction with no new kernel verification. The [master connection](https://github.com/the-omega-institute/trureturing-books/blob/13ff624588c011397bd9cda531ff7b1769835210/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L26-L51) places minimal arc cells, horizontal gauge links, the vertical Higgs and chiral matter bridge and Regge hinge deficits in one oscillatory functional,

$$
\begin{aligned}
\mathcal Z_{\rm AF\text{-}GUT}
 &=\sum_{\{\Delta\mathcal T_\epsilon,U_\ell,\Phi_H,\psi\}}
       \exp(i\Phi_{\rm tot}),\\
\Phi_{\rm tot}
 &=\Phi_{\rm arc\text{-}gauge}[U_\ell]
   +\Phi_{\rm Higgs\text{-}Zitter}[U_\ell,\Phi_H,\psi]\\
 &\quad+\frac1{8\pi}\sum_h N_h\delta_h(\Delta\mathcal T_\epsilon).
\end{aligned}
$$

Here $N_h$ are loads and $\delta_h$ are deficits. The common stiffness $g_A^{-2}(\mu_{\rm arc})=\kappa_{\rm arc}\operatorname{Tr}_{\rm Weyl}(X_A^2)$ at the arc scale remains a postulate, with $\kappa_{\rm arc}$ defined separately from the counting gain. No identification of the positive finite-box thermal trace with this functional has been established.

The [four original problems](https://github.com/the-omega-institute/trureturing-books/blob/13ff624588c011397bd9cda531ff7b1769835210/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L351-L359) and the [Prelude](README.md#sec-ou-0-1) still stand at **4/4 MODEL and 0/4 first principles**. Without post-hoc fitting the same action must still meet the following requirements.

1. Determine the absolute scale, lattice-to-continuum and heavy thresholds, higher-loop gauge terms and Planck-cell gravitational operators. Close the inverse-coupling spread of about $3.664$ at $10^{13}$ to $10^{17}\,\mathrm{GeV}$, account for the matching of the squared sine of the weak mixing angle from the threshold-free $0.2076$ to $\sin^2\widehat{\theta}_W(M_Z)=0.23129$, and derive the Higgs quartic near $0.129$, mass near $125.2\,\mathrm{GeV}/c^2$ and $v_{\rm EW}/M_P\sim10^{-17}$.
2. Give a chiral $\mathrm{SU}(2)_L\times\mathrm U(1)_Y$ operator on the discrete minimal-arc complex addressing the Nielsen–Ninomiya doubling obstruction. Select exactly three generations by a mathematical mechanism such as an index or acceptance-window cohomology theorem and give a strictly local, gauge-invariant interacting four-dimensional measure with a doubler-free continuum limit.
3. In the same vacuum derive from $D_{\rm int}(\Phi_H)$ the three-generation Yukawa spectra spanning five decades, heavy-sector feedback, CKM and PMNS mixing, CP violation and the neutrino mass operator. Determine whether Planck-suppressed dimension-six $c_6 qqq\ell/M_P^2$ is forbidden to all orders or can give ultra-rare proton decay on a lifetime scale of $10^{45}$ years.
4. Derive diffeomorphism-covariant massless spin-two propagation with helicities $\pm2$ in the Lorentzian continuum and $G_N$ normalization from Regge deficits and $\nu_0$ clock loads. Control the electroweak potential, vacuum energy and cutoff dependence and derive the positive sign and $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ noncircularly without assuming the cosmic horizon radius.
