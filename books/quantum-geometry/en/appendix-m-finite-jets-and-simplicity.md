# Finite jets and the boundary of global simplicity {#sec-appm-finite-jets-and-simplicity}

[Nyman multiplicity sampling](appendix-m-nyman-multiplicity-sampling.md) recovers weights from sufficiently many exact readings when a multiplicity bound is given. Without a complete finite spectral bound, even preserving an arbitrarily prescribed finite bank of samples, derivatives and positive matrices permits a multiple zero far away. Infinite exact sampling and all-height readings with error will also give different boundaries for simplicity. The following is a complete manual derivation, not separately checked in Lean. It identifies an information boundary in an analytic comparison class; the actual arithmetic function carries additional structure.

## What is preserved and what changes {#sec-appm-finite-jets-statement}

Consider the real even entire function

$$
F(z)=C\prod_{j\ge1}(1-u_jz^2)^{m_j},\qquad
C\in\mathbb R\setminus\{0\},\quad u_j>0,\quad
m_j\in\mathbb Z_{\ge1},\quad \sum_jm_ju_j<\infty,
$$

with infinitely many pairwise distinct $u_j$. Weighted summability gives locally uniform convergence of the product, with zeros exactly $\pm u_j^{-1/2}$ of multiplicity $m_j$. It does not by itself imply entire order one.

Fix $R\ge0$, finitely many arbitrary complex sample points $s_\ell$, nonnegative integer orders $k_\ell$, and an integer $M\ge2$. We construct functions $F_n$ in the same class such that

$$
F_n\longrightarrow F\quad\text{locally uniformly},\qquad
F_n^{(k)}(s_\ell)=F^{(k)}(s_\ell)\quad(0\le k\le k_\ell).
$$

All zeros and their multiplicities in $|z|\le R$ remain exactly the same, while $F_n$ has exact multiplicity $M$ at $\pm T_n$, where $T_n\to\infty$. All zeros remain real; if the base has only simple zeros, every zero except the inserted pair remains simple. Any specified finite positive order is preserved. We can simultaneously retain any prescribed finite logarithmic-derivative jets at nonzero-value points, ordinary or confluent Pick matrices at upper-half-plane nodes, and shifted-function samples. These matrices are **exactly equal entry by entry**, beyond merely remaining positive definite.

## A finite polynomial compensates every sample exactly {#sec-appm-finite-jets-compensator}

Square the sample points, include their complex conjugates and zero, and call the resulting finite set $B$. Assign positive integers $r_c$ with $r_{\bar c}=r_c$, and put

$$
W(w)=\prod_{c\in B}(w-c)^{r_c},\qquad d=\deg W\ge1.
$$

This is a real monic polynomial. For nonzero $s_\ell$, take $r_{s_\ell^2}\ge k_\ell+1$; at zero take $2r_0\ge k_\ell+1$. Samples sharing a square use one sufficiently large multiplicity. The zero of $z^2-s^2$ at nonzero $s$ is simple, whereas the zero at the origin has order two. Thus divisibility of $F_n-F$ by $W(z^2)$ gives every requested derivative equality; extra symmetric samples are harmless.

Choose $d$ distinct old positive zeros $a_i$ beyond both the protected disk and every sample modulus. Cancel one copy of each factor, writing

$$
P_0(w)=\prod_{i=1}^d(1-w/a_i^2),\qquad F(z)=H(z)P_0(z^2).
$$

Here $H$ is the entire product after cancellation, with no unresolved removable singularities. The roots $b_i=a_i^2$ of $P_0$ are distinct and positive. Choose disjoint closed intervals $[\ell_i,r_i]\subset(R^2,\infty)$ around them, with opposite endpoint signs of $P_0$ and no squared zero of $H$ inside except possibly the old remaining copies at $b_i$. If the base is simple, $H$ has no zeros at the corresponding locations in any interval.

Every class in $A=\mathbb R[w]/(W)$ has a unique representative of degree less than $d$. Use its coefficients as coordinates. Let $L$ be the real matrix of multiplication by $w$, and let $p$ be the coefficient vector of the remainder of $P_0$. Put

$$
Q_\epsilon(w)=(1-\epsilon w)^M,\qquad
B_\epsilon=(I-\epsilon L)^M.
$$

Since $B_0=I$, this matrix is invertible for sufficiently small real $\epsilon$, and its inverse tends to $I$. Let $R_\epsilon$ have degree less than $d$ and coefficient vector $(B_\epsilon^{-1}-I)p$, and set $P_\epsilon=P_0+R_\epsilon$. Equality in the quotient algebra gives a real polynomial $S_\epsilon$ with

$$
Q_\epsilon P_\epsilon-P_0=W S_\epsilon.
$$

Consequently $R_\epsilon\to0$ coefficientwise, and $P_\epsilon$ retains the leading coefficient of $P_0$. Since $W(0)=0$ and $Q_\epsilon(0)=1$, it also retains $P_\epsilon(0)=P_0(0)=1$, even if zero was not originally requested. Single-center Taylor data are the special case $W(w)=w^d$: matching the remainder below degree $d$ preserves derivatives at zero through order $2d-1$.

For rational $W,P_0,\epsilon$, the compensation can be performed entirely over the rationals. Set $t=1/\epsilon$, take sufficiently large positive $t$, and define

$$
V_t(w)=\frac{W(w)-W(t)}{w-t},\qquad
J_t(w)=\frac{tV_t(w)}{W(t)}.
$$

The first division is exact polynomial division, and

$$
(1-w/t)J_t(w)=1-\frac{W(w)}{W(t)},\qquad
R_\epsilon=\operatorname{rem}_W\bigl((J_t^M-1)P_0\bigr).
$$

This supplies an explicit remainder construction of the inverse above. Reducing after each multiplication avoids high-degree intermediate powers.

**Real-root stability and a sufficient budget.** Let $\eta$ be the minimum of $|P_0|$ over all interval endpoints, choose $B_0\ge1$ strictly greater than every right endpoint, and put

$$
c=\max\{1,\lVert L\rVert_\infty\},\qquad
p_* =\lVert p\rVert_\infty,\qquad
S_B=\sum_{j=0}^{d-1}B_0^j.
$$

The matrix norm is the maximum absolute row sum. The geometric and binomial series give

$$
\lVert B_\epsilon^{-1}-I\rVert_\infty
\le(1-\epsilon c)^{-M}-1\le2M\epsilon c
\quad(0<M\epsilon c\le1/2).
$$

The last step follows from $(1-\epsilon c)^M\ge1-M\epsilon c$. Thus $|R_\epsilon|\le2M\epsilon c p_*S_B$ at the endpoints. Choosing

$$
0<\epsilon<\min\left\{\frac1{2Mc},
\frac{\eta}{4Mc(1+p_*)S_B},\frac1{B_0}\right\}
$$

preserves every nonzero endpoint sign. The intermediate value theorem gives a root in each interval. Since $P_\epsilon$ has degree exactly $d$, these distinct positive roots exhaust all complex roots and are simple. Its value one at zero then expresses it as a product of $d$ normalized positive-root factors. Repeating the sign argument in arbitrarily smaller fixed isolating intervals shows that the new roots tend to the old ones.

Now define

$$
\begin{aligned}
F_\epsilon(z)&=H(z)P_\epsilon(z^2)Q_\epsilon(z^2),\\
F_\epsilon(z)-F(z)&=H(z)W(z^2)S_\epsilon(z^2).
\end{aligned}
$$

The second line is an entire-function identity, so it preserves the requested derivatives even at samples that are themselves zeros. The condition $1/\epsilon>B_0$ separates the inserted points from every replacement root. Avoiding the countable set $\{u_j:j\ge1\}$ also ensures $H(\pm\epsilon^{-1/2})\ne0$, giving exact inserted multiplicity $M$. Choose admissible $\epsilon_n\downarrow0$ and put $T_n=\epsilon_n^{-1/2}$.

Every changed zero lies outside the protected disk, including preservation of multiplicities on its boundary. Only finitely many summable factors change, so the functions remain in the same class. The fixed $H$, coefficient convergence of $P_\epsilon$ and $Q_\epsilon\to1$ give locally uniform convergence throughout the plane. If the base is simple, $H$ has no zeros in the replacement intervals, so no other multiplicity increases.

Cancelling and multiplying finitely many factors preserves finite positive order: on sufficiently large circles a fixed nonzero polynomial's modulus is bounded above and below by positive multiples of its leading power, changing $\log\max_{|z|=r}|F(z)|$ by only $O(\log r)$. Counting positive zeros with multiplicity, at every height

$$
|N_{F_\epsilon}(T)-N_F(T)|\le d+M,
$$

and above all changed locations the difference is exactly $M$. This preserves a leading asymptotic and an $O(1)$ or larger counting error class, without retaining the original sharp error constant or the exact count at every height.

## Two strict positivity properties allow multiple zeros {#sec-appm-finite-jets-positivity}

For $z$ in the upper half-plane define $h_F(z)=-F'(z)/F(z)$. The logarithmic derivative must sum opposite zeros in pairs:

$$
\begin{aligned}
h_F(z)&=\sum_j\frac{2m_ju_jz}{1-u_jz^2},\\
K_F(z,w)&=\frac{h_F(z)-\overline{h_F(w)}}{z-\overline w}
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \frac1{(\sigma u_j^{-1/2}-z)(\sigma u_j^{-1/2}-\overline w)}.
\end{aligned}
$$

The paired logarithmic derivative converges locally uniformly away from the real zeros. The kernel series converges absolutely because its tail terms are bounded by a constant times $m_ju_j$. At distinct upper-half-plane nodes $z_1,\ldots,z_q$, the quadratic form is

$$
\sum_{i,k}c_i\overline{c_k}K_F(z_i,z_k)
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \left|\sum_i\frac{c_i}{\sigma u_j^{-1/2}-z_i}\right|^2.
$$

If it vanishes, the rational function $\sum_i c_i/(x-z_i)$ vanishes at infinitely many distinct real support points. Its numerator after clearing denominators has degree at most $q-1$ and vanishes identically; evaluating the cleared identity at each $z_i$ gives every $c_i=0$. Every finite matrix is strictly positive definite, also after the finite factor changes. For confluent features $r!/(x-z_i)^{r+1}$, clear denominators again and use linear independence of principal parts at distinct poles. Strictness holds for nonrepeated $(z_i,r)$ indices; repeating a feature gives duplicate rows. Integer multiplicities are positive atomic masses here, without needing to equal one. The complex residue of $h_F$ at an $M$-fold zero is $-M$.

**Every fixed matrix order can still miss nonreal zeros: manual derivation.** The formula above obtains positivity at all orders from real zeros. For the converse, even allowing probes throughout a whole high half-plane does not permit a fixed order cap independent of the complete degree. For each integer $k\ge1$ there is a normalized real-even polynomial $F_k$ whose zeros are all simple and lie in $|\operatorname{Im}z|\le1$, exactly four of them nonreal, yet every $K_{F_k}$ matrix at at most $k$ distinct nodes in

$$
D=\{z:\operatorname{Im}z\ge2\}
$$

is strictly positive definite. The denominator remains $z-\overline w$ for the original real axis; the axis is not moved to height two. Here is the complete construction, a written argument in an analytic comparison class, not Lean verification.

Fix $k$ distinct nodes $z_i\in D$ and real anchors $t_j\in[j,j+1/4]$. Put $u_\rho=(1/(z_i-\rho))_i$, $C_T=(1/(z_i-t_j))_{ij}$ and $G_T=C_TC_T^*$. Rational interpolation gives

$$
\begin{aligned}
u_\rho&=C_T\alpha(\rho),\\
\alpha_j(\rho)&=
\prod_{\ell\ne j}\frac{\rho-t_\ell}{t_j-t_\ell}
\prod_{i=1}^k\frac{t_j-z_i}{\rho-z_i}.
\end{aligned}
$$

Indeed, $1/(z-\rho)-\sum_j\alpha_j(\rho)/(z-t_j)$ equals

$$
\frac{\prod_\ell(\rho-t_\ell)}{\prod_i(\rho-z_i)}
\frac{\prod_i(z-z_i)}{(z-\rho)\prod_\ell(z-t_\ell)}.
$$

The two sides have the same residues at every pole and tend to zero at infinity, so they agree; evaluate at each $z_i$. If $C_Tc=0$, clearing denominators gives a numerator of degree at most $k-1$ with $k$ distinct roots. It vanishes identically; residues give $c=0$. Thus $G_T$ is strictly positive definite.

Let $\mathcal R=\{2+i,2-i,-2+i,-2-i\}$. For $\rho\in\mathcal R$, $|\rho-t_\ell|\le\ell+3$ and $|t_j-t_\ell|\ge|j-\ell|/2$. For $z\in D$, $|\rho-z|\ge1$, so $|(t_j-z)/(\rho-z)|\le j+4$. Define the positive integers

$$
\begin{aligned}
A_j&=\prod_{\ell\ne j}\frac{\ell+3}{|j-\ell|}
=\binom{k+3}{k-j}\binom{j+2}{3},\\
S_k&=4^{k-1}\sum_{j=1}^k A_j^2(j+4)^{2k}.
\end{aligned}
$$

Then $\|\alpha(\rho)\|_2^2\le S_k$. Cauchy–Schwarz gives $|v^*u_\rho|^2\le S_kv^*G_Tv$ for every vector $v$. This holds uniformly over all distinct banks, including arbitrarily close nodes, boundary nodes and nodes tending to infinity; no minimum probe separation is required.

Take $Q(z)=((z-2)^2+1)((z+2)^2+1)/25$. It satisfies $Q(0)=1$ and has precisely the zeros $\mathcal R$. Each conjugate pair contributes $u_\rho u_{\bar\rho}^*+u_{\bar\rho}u_\rho^*$ to the kernel. From $2\operatorname{Re}(a\bar b)\ge-|a|^2-|b|^2$ and the four feature columns, each anchor group gives the matrix inequality $K_Q\ge-4S_kG_T$.

Set $M=4S_k+1$ and choose, for $1\le r\le M$ and $1\le j\le k$,

$$
\begin{aligned}
t_{j,r}&=j+\frac{r}{4(M+1)},\\
F_k(z)&=Q(z)\prod_{r=1}^M\prod_{j=1}^k
\left(1-\frac{z^2}{t_{j,r}^2}\right).
\end{aligned}
$$

These positive real roots are distinct, as are their negatives, so all zeros are simple. Let $G_r$ be the Gram matrix of group $r$ of positive real roots. Sum the $M$ inequalities $K_Q\ge-4S_kG_r$ and add all the positive semidefinite real-root kernels to obtain

$$
K_{F_k}\ge\left(1-\frac{4S_k}{M}\right)\sum_rG_r
=\frac1M\sum_rG_r>0.
$$

Pad a smaller distinct bank to $k$ nodes and take its positive definite principal submatrix. Repeated nodes guarantee only positive semidefiniteness. The interpolation coefficients depend on the bank: this comparison is not finite-rank kernel domination at all orders, and gives no uniform positive eigenvalue bound as nodes coalesce.

**Larger matrices necessarily detect negative directions.** Put $d=2kM+4$ and list all distinct zeros as $\lambda_1,\ldots,\lambda_d$. At any $d$ distinct nodes in $D$, $C_{ij}=1/(z_i-\lambda_j)$ is invertible by the same numerator-degree argument. Partial fractions give

$$
K_{F_k}=CJC^*,\qquad
\operatorname{inertia}(K_{F_k})=(2kM+2,2,0),
$$

where $J$ is identity on real roots and $\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$ on each nonreal conjugate pair. The inertia triple counts positive, negative and zero eigenvalues. Invertible congruence preserves inertia, so every such complete bank has two negative directions. Explicitly, take $z_\ell=(\ell+2)i$, $0\le\ell<d$, list the first conjugate pair first, and solve $C^*v=(1,-1,0,\ldots,0)$. Then $v^*K_{F_k}v=-2$. This is an exact finite construction, without claiming that all coordinates of this large vector have been evaluated for every $k$, or that $d$ is the smallest failing order.

**An infinite simple real tail retains the obstruction.** At that fixed imaginary-axis bank, adding a real zero pair $\pm t$ adds the kernel entry

$$
\frac{2(t^2+xy)}{(t^2+x^2)(t^2+y^2)}
\quad(z=ix,\ w=iy),
$$

whose absolute value is at most $2/t^2$. The added kernel is positive semidefinite at arbitrary complex nodes. Multiplication by $H_R(z)=\prod_{n\ge0}(1-z^2/(R2^n)^2)$ therefore retains strict positivity through order $k$ and adds at most $8\|v\|_1^2/(3R^2)$ at the fixed negative vector. Take $L=\sum_i(|\operatorname{Re}v_i|+|\operatorname{Im}v_i|)$ and $R=k+2+2L$; this bound is strictly below two, while $R>k+1$ avoids all existing real roots. The product converges locally uniformly, all zeros remain simple, and the four nonreal zeros and this negative witness survive.

To retain entire order one and an RH-shaped counting main term as well, instead use the paired tail of [the simple real-zero function $F_*$ below](#sec-appm-finite-jets-arithmetic-boundary), beyond sufficiently large $R$. Its inverse-square tail tends to zero, so the same bound preserves the negative witness. Removing finitely many supports and adding the finitely many zeros of $F_k$ changes the eventual count by $O_{k,R}(1)$ and retains order one. Arbitrary uncontrolled real-spectrum additions need not preserve a specified negative witness.

The quantifier is one $F_k$ for each $k$, not a single function passing all orders. A known complete finite degree permits a matrix as large as the full root count; without such a source bound, no prescribed order cap suffices. These functions do not carry the required Euler product or arithmetic explicit formula, are not counterexamples for $\Xi$, and supply no missing arithmetic input to an independent RH route. We now return to the original all-real-zero class and the exact preservation of finite readings.

**Preserving the same matrix.** Suppose $F_\epsilon$ and $F$ have equal derivatives through order $p+1$ at a nonzero-value point $s$, and write $D=F_\epsilon-F$. In a neighborhood where both are nonzero,

$$
h_{F_\epsilon}-h_F=-\frac{D'F-DF'}{F_\epsilon F}.
$$

The vanishing order of $D$ is at least $p+2$, so the right side vanishes to order at least $p+1$: the $h$ jets through order $p$ agree. Preserving $F,F'$ at finitely many upper-half-plane nodes therefore preserves the whole ordinary Pick matrix exactly. More derivatives preserve any requested finite confluent matrix; $z-\bar w$ never vanishes in the upper half-plane, including at $z=w$. Include all required finite orders in $W$ beforehand; equality of entire-function values alone does not ensure equality of logarithmic derivatives.

For any fixed $a>0$, put $E_a(z)=F(z+ia)$ and $E_a^\#(z)=\overline{E_a(\bar z)}=F(z-ia)$. For $z=x+iy$ with $y>0$ and each real zero $\lambda$,

$$
|z+ia-\lambda|^2-|z-ia-\lambda|^2=4ay>0.
$$

The numerator $F(z+ia)$ is nonzero. If $F(z-ia)=0$, strictness is immediate. Otherwise every root factor in the ratio of absolute paired products exceeds one. Keeping any one factor gives a fixed lower bound strictly greater than one, and product convergence makes the ratio tend to a finite nonzero value. Hence

$$
|E_a(z)|>|E_a^\#(z)|\qquad(\operatorname{Im}z>0).
$$

This also holds for every $F_n$, however large the inserted $M$. Finitely many shifted-function readings can also be included as extra samples in $W$. Neither the strict Hermite–Biehler inequality nor finite positive definite kernels alone require the unshifted zeros to be simple.

## When a complete degree bound makes finite positivity decisive {#sec-appm-complete-degree-pick}

Why can the preceding infinite support make every finite kernel strictly positive despite a multiple zero? Three questions must be separated: whether the total spectral size is known, whether every zero is real, and whether each zero is simple. For real polynomials with a complete degree bound, finite positivity does decide real-rootedness. The following is a **complete manual derivation, without additional Lean verification**; the polynomial need not be even here.

Let a nonzero real polynomial $p$ have $d$ distinct complex roots $r_j$, with positive integer multiplicities $m_j$, including $q$ distinct nonreal conjugate pairs. Conjugation induces an involution $\sigma$ with $r_{\sigma(j)}=\overline{r_j}$ and $m_{\sigma(j)}=m_j$. Take $n$ distinct upper-half-plane probes $z_i$, none a root of $p$, and define

$$
\begin{aligned}
h_p(z)&=-\frac{p'(z)}{p(z)}=-\sum_{j=1}^d\frac{m_j}{z-r_j},\\
(K_p)_{ik}&=\frac{h_p(z_i)-\overline{h_p(z_k)}}{z_i-\overline{z_k}},\\
C_{ij}&=\frac1{z_i-r_j},\qquad
W_{jk}=\begin{cases}m_j,&k=\sigma(j),\\0,&k\ne\sigma(j).\end{cases}
\end{aligned}
$$

The kernel denominator has imaginary part $\operatorname{Im}z_i+\operatorname{Im}z_k>0$. Reindexing the conjugated partial fractions and subtracting directly gives

$$
(K_p)_{ik}=\sum_j\frac{m_j}{(z_i-r_j)(\overline{z_k}-r_j)},
\qquad K_p=CWC^*.
$$

**Conjugate pairs create negative directions; repeated real roots only change positive weights.** A real root gives $W$ a positive block $(m_j)$; a nonreal conjugate pair gives a block $\left(\begin{smallmatrix}0&m_j\\m_j&0\end{smallmatrix}\right)$ with eigenvalues $m_j,-m_j$. Thus $W$ has inertia $(d-q,q,0)$, counting positive, negative and zero eigenvalues in that order. Columns correspond to distinct roots; multiplicity must not be treated as distinct columns.

When $n\ge d$, $C$ has full column rank. If $Cv=0$, multiply $\sum_jv_j/(z-r_j)$ by $Q(z)=\prod_j(z-r_j)$ to obtain a polynomial of degree at most $d-1$. It vanishes at at least $d$ distinct nonpole points, so it is zero; evaluation at $r_j$ gives $v_j\prod_{\ell\ne j}(r_j-r_\ell)=0$, hence $v=0$. Choose an invertible row transformation $S$ with $SC=[I_d;0]$. Then $SK_pS^*=\operatorname{diag}(W,0_{n-d})$. Hermitian congruence preserves inertia, giving

$$
\operatorname{inertia}(K_p)=(d-q,q,n-d),\qquad n\ge d.
$$

A constant polynomial has $d=q=0$ and the zero matrix. For arbitrary $n$, the negative index is at most $q$: a negative definite subspace for $K_p$ maps injectively under $C^*$ to one for $W$. With too few samples, this upper bound need not be attained.

In particular, if $\deg p\le M$ is known and there are $M$ distinct upper-half-plane probes avoiding the roots, then

$$
K_p\succeq0\quad\Longleftrightarrow\quad p\text{ has only real roots},
\qquad \operatorname{rank}K_p=d.
$$

The same $M\times M$ matrix is positive definite if and only if $p$ has degree exactly $M$ and $M$ simple real roots. Positive semidefiniteness alone does not exclude repetition: for example, $p(z)=z^M$ has a rank-one bank when $M\ge2$. The complete degree bound and nonpole probes are premises. With known coefficients one can check $p(z_i)\ne0$ and replace excluded points; unknown nonreal roots cannot simply be assumed to avoid a predetermined bank.

**Every smaller prescribed bank can miss a nonreal pair.** Fix $M\ge2$, $1\le n<M$, and any $n$ distinct upper-half-plane probes. Choose distinct real numbers $a,b_1,\ldots,b_{M-2}$ and set

$$
p_s(z)=((z-a)^2+s)\prod_{j=1}^{M-2}(z-b_j),\qquad s\ge0.
$$

The product is empty when $M=2$. At $s=0$ there are $M-1$ distinct real support points, with weight two at $a$. Any $n$ columns of the corresponding $n$-row Cauchy matrix form an invertible square matrix by the denominator-clearing argument above. It therefore has full row rank, and its positive-weight factorization gives $K_0\succ0$. Put

$$
\eta=\min_i\operatorname{Im}z_i>0,\qquad
\rho=\min_i|z_i-a|>0,\qquad
\lambda_0=\lambda_{\min}(K_0)>0.
$$

For $u=z-a$, the other real-root contributions cancel, giving the exact identity

$$
h_{p_s}(z)-h_{p_0}(z)=\frac{2s}{u(u^2+s)}.
$$

If $0<s\le\rho^2/2$, every probe avoids the new roots, and the absolute difference at each probe is at most $4s/\rho^3$. Since $|z_i-\overline{z_k}|\ge2\eta$, it follows that

$$
|(K_s-K_0)_{ik}|\le\frac{4s}{\eta\rho^3},\qquad
\|K_s-K_0\|_{\rm op}\le\frac{4ns}{\eta\rho^3}.
$$

The second bound uses the maximum absolute row sum for a Hermitian matrix. The Rayleigh quotient therefore gives $\lambda_{\min}(K_s)\ge\lambda_0-4ns/(\eta\rho^3)$. Every parameter satisfying

$$
0<s<\min\left\{\frac{\rho^2}{2},
\frac{\lambda_0\eta\rho^3}{4n}\right\}
$$

keeps the prescribed matrix positive definite although $p_s$ has exactly the nonreal pair $a\pm i\sqrt{s}$. One may take integer $a,b_j$ and sufficiently small positive rational $s$; clearing coefficient denominators gives an integer polynomial of the same degree without changing $h_p,K_p$.

Thus, for $M\ge2$, among real polynomials of degree at most $M$, $M$ probes are necessary and sufficient when positive semidefiniteness of the prescribed bank is the sole acceptance condition. A zero-probe condition is vacuous, and a nonreal quadratic pair already gives a counterexample. The case $M=1$ is exceptional because real polynomials of degree at most one are real-rooted without any probe. This is not a lower bound for all algorithms using coefficients, other data or nonlinear reconstruction.

The bridge from finite positivity to zero localization here is complete root-count control, without assuming RH. A finite degree cannot be silently assigned to the completed Riemann function; infinite products require separate convergence, normalization and global spectral control. Simplicity remains another layer of information: positive definiteness can read it under a complete finite degree bound, whereas the preceding infinite real support can make every finite bank positive definite despite multiple zeros. Next, infinitely many exact samples supply a different completeness condition.

## Why a root-mass budget saves one probe {#sec-appm-mass-budget-pick}

The preceding minimal probe count concerns the uncentered $K_p$ alone. Using the complete integer degree bound as a mass budget saves one finite probe. This gives a direct bridge between finite Cauchy features, Schur complements and Nevanlinna reduction. The following remains a **complete manual derivation, without additional Lean verification**.

First take the quadratic $p_s(z)=(z-a)^2+s$, with real $a,s$. At an upper-half-plane point $z$ that is not a root, put $H=h_{p_s}(z)$. Direct calculation gives

$$
\begin{aligned}
K_{p_s}(z,z)&=\frac{2(|z-a|^2-s)}{|(z-a)^2+s|^2},\\
K_{p_s}(z,z)-\frac{|H|^2}{2}&=\frac{-2s}{|(z-a)^2+s|^2}.
\end{aligned}
$$

For $s>0$ there is a nonreal conjugate pair: the first line can remain positive, whereas the second is negative. At $s=0$ the repeated real root gives zero in the second line; for $s<0$ the two simple real roots give a positive value. The subtraction uses the known total degree two; its anchor is not arbitrary.

Retain $C,W,h_p,K_p$ from the preceding section. Suppose $p$ has degree $N\le M$, where the integer $M\ge2$, and take $n\ge M-1$ distinct upper-half-plane probes avoiding the roots. Write $H_i=h_p(z_i)$ as a column vector $H$, and define

$$
G_M=K_p-\frac{HH^*}{M},\qquad
A_M=\begin{pmatrix}K_p&-H\\-H^*&M\end{pmatrix}.
$$

Then $G_M\succeq0$ if and only if every root of $p$ is real. More precisely, if $d$ counts distinct roots and $q$ counts distinct nonreal conjugate pairs, the inertia in positive, negative, zero order is

$$
\operatorname{inertia}(G_M)=
\begin{cases}
(d-q-1,q,n+1-d),&N=M,\\
(d-q,q,n-d),&N<M.
\end{cases}
$$

Consequently, at $n=M-1$, $G_M\succ0$ if and only if all roots are real and simple and $N\in\{M-1,M\}$. With exact degree $M$, this gives a finite simplicity certificate; semidefiniteness alone still permits repeated real roots. Constant polynomials belong to the second case, with $d=q=0$ and $G_M=0$.

**A constant feature row supplies one direction.** Let $\mathbf1$ be the all-ones column in root coordinates. The preceding factorization also gives

$$
\begin{aligned}
CW\mathbf1&=-H,&\mathbf1^*W\mathbf1&=N,\\
T&=\begin{pmatrix}C\\\mathbf1^*\end{pmatrix},&
A_N&=TWT^*.
\end{aligned}
$$

A polynomial satisfies $(iy)h_p(iy)\to-N$. Send an additional probe $iy$ to infinity and multiply its Cauchy feature row by $iy$: the row tends to the constant row because $(iy)/(iy-r_j)\to1$. The corresponding column is multiplied by $-iy$. Thus the bottom entry of $A_N$ is the actual total mass at infinity. When $M>N$, $A_M$ adds positive slack $M-N$; $M$ must not be called the actual total mass.

If $d\ge2$ and $Tv=0$, then $\sum_jv_j=0$ and the rational function $\sum_jv_j/(z-r_j)$ vanishes at every probe. Multiplying by $\prod_j(z-r_j)$ gives a numerator whose leading coefficient is $\sum_jv_j=0$, so its degree is at most $d-2$. Its $n\ge d-1$ distinct nonpole zeros force it to vanish identically; evaluation at each $r_j$ then gives $v=0$. For $d=1$, the constant row proves injectivity directly. Hence $T$ has full column rank with one fewer finite probe than the ordinary Cauchy matrix.

When $N=M$, $d\le M$, so the full-column-rank factorization and the same congruence argument as above give $\operatorname{inertia}(A_M)=(d-q,q,n+1-d)$. Explicit block elimination gives

$$
\begin{pmatrix}I&H/M\\0&1\end{pmatrix}
A_M
\begin{pmatrix}I&0\\H^*/M&1\end{pmatrix}
=\operatorname{diag}(G_M,M).
$$

Removing the positive scalar pivot proves the first inertia formula. If $0<N<M$, integrality gives $d\le N\le M-1\le n$, so the ordinary $C$ already has full column rank. Now

$$
A_M=
\begin{pmatrix}C&0\\\mathbf1^*&1\end{pmatrix}
\operatorname{diag}(W,M-N)
\begin{pmatrix}C&0\\\mathbf1^*&1\end{pmatrix}^{*}.
$$

This feature matrix also has full column rank: its top block first eliminates the root coordinates, and its bottom row then eliminates the slack coordinate. The positive slack adds one positive direction; removing the pivot $M$ proves the second formula. The case $N=0$ is direct. In both cases the negative index is exactly $q$, proving the real-rootedness criterion. At $n=M-1$, comparison of $d$ with the total degree $N$ gives the stated strictness and simplicity classification.

**Every smaller prescribed centered bank can still miss a pair.** Fix $0\le n<M-1$ probes and use the preceding $p_s=((z-a)^2+s)\prod_{j=1}^{M-2}(z-b_j)$, with all real $a,b_j$ distinct. At $s=0$ there are $M-1$ distinct real supports. A row relation for $T$ corresponds to

$$
\alpha_\infty+\sum_{i=1}^n\frac{\alpha_i}{z_i-x}
$$

vanishing at these supports. Clearing its $n$ denominators gives a numerator of degree at most $n$ with at least $n+1$ zeros, hence the zero polynomial. Its value at infinity and its principal parts give every coefficient zero. Thus $T$ has full row rank; positive weights give $A_0\succ0$ and its Schur complement $G_{M,0}\succ0$. Continuity keeps both positive definite for sufficiently small $s>0$, although $p_s$ now has the nonreal pair $a\pm i\sqrt{s}$.

For $n\ge1$, retain $\eta,\rho$ from above but set $\lambda_0=\lambda_{\min}(A_0)>0$. The same logarithmic-derivative difference bounds give

$$
\begin{aligned}
\|A_s-A_0\|_{\rm op}&\le Bs,&
B&=\frac4{\rho^3}\max\{n/\eta+1,n\},\\
0<s&<\min\{\rho^2/2,\lambda_0/B\}.
\end{aligned}
$$

The last line is a sufficient positivity budget. For $n=0$, the empty-bank criterion is vacuous and no undefined $\eta,\rho$ is used. This proves the sharp threshold $M-1$ for this centered semidefinite test, not a lower bound for every algorithm with coefficients or other data.

**Covariance and reciprocal transformation.** When all roots are real and $N>0$, let $c_j$ be column $j$ of $C$ and put $\mu=-H/N$. Expansion gives

$$
\begin{aligned}
G_N&=\sum_jm_j(c_j-\mu)(c_j-\mu)^*,\\
G_M&=G_N+(1/N-1/M)HH^*.
\end{aligned}
$$

Centering removes one total-mass direction. If every sampled $H_i\ne0$, define $g=-N/h_p-z=Np/p'-z$. Direct divided differences give

$$
K_g=N\operatorname{diag}(1/H_i)G_N\operatorname{diag}(1/H_i)^*.
$$

This expresses the same finite certificate as an infinity-normalized reciprocal Nevanlinna reduction; no novelty is claimed for that method. The augmented-bank criterion itself does not require $H_i\ne0$. Budget and probe count must be used together: in the quadratic example, replacing the anchor two by $\alpha>2$ while retaining one probe changes the centered scalar's numerator to $2(1-2/\alpha)|z-a|^2-2s$, which can again be positive for small $s>0$.

**An infinite real spectrum rejects every finite budget.** Return to this page's infinite paired product and write $a_j=u_j^{-1/2}$. At $iy$,

$$
\begin{aligned}
h_F(iy)&=iyd_F(y),&
d_F(y)&=\sum_j\frac{2m_j}{a_j^2+y^2}>0,\\
y^2d_F(y)&=\sum_j\frac{2m_jy^2}{a_j^2+y^2}\longrightarrow\infty.
\end{aligned}
$$

Weighted summability makes every reading finite. The divergence needs no termwise asymptotic of an infinite total mass. For any finite set of supports, its summands increase to $2m_j$, and every omitted summand is nonnegative. Choose enough supports first and then take $y$ large enough: that finite prefix exceeds any prescribed bound. Monotonicity keeps it above the bound thereafter.

Thus every fixed finite $M>0$ satisfies

$$
G_M(iy,iy)=d_F(y)\left(1-\frac{y^2d_F(y)}M\right)<0
\quad\text{for all sufficiently large }y.
$$

For example, in the simple-real-zero paired product $a_j=j,m_j=1$, if $M$ is a positive integer and $y\ge M+1$, the first $M+1$ summands are each at least one, already proving negativity. The finite budget fails even when every zero is real and simple. This finite-dimensional bridge therefore supplies no finite root mass for $\Xi$: an actual arithmetic route needs a separately justified normalization or complete infinite-tail control. It neither decides actual zero multiplicities nor gives new Hecke, Dedekind or Artin GRH results. The next section's infinite exact sampling uses a different completeness premise.

## When infinitely many exact readings determine every multiplicity {#sec-appm-infinite-pick-uniqueness}

The finite-sampling obstruction does not imply that infinite sampling also fails. Continue with the paired-product class above, write $a_j=u_j^{-1/2}$, and normalize the two functions being compared by $F(0)=G(0)=1$. Put

$$
\begin{aligned}
h_F(iy)&=iS_F(y),&
S_F(y)&=\sum_j\frac{2m_jy}{a_j^2+y^2}>0,\\
d_F(y)&=K_F(iy,iy)=\frac{S_F(y)}y
=\sum_j\frac{2m_j}{a_j^2+y^2},& y&>0.
\end{aligned}
$$

Thus one diagonal reading determines the full complex value $h_F(iy)=iyd_F(y)$. This uses the real-even paired structure; a diagonal reading of a general Pick function does not determine its real part.

Let the heights $y_n>0$ be pairwise distinct and satisfy

$$
\sum_{n\ge1}\frac{y_n}{1+y_n^2}=\infty.
$$

If $d_F(y_n)=d_G(y_n)$ for every $n$, then $F=G$, including every zero multiplicity. Here is the complete manual proof, with no additional Lean verification claim.

Every paired summand of $h_F$ has positive imaginary part in the upper half-plane, so $\operatorname{Im}h_F>0$. The Cayley transform

$$
B_F(z)=\frac{h_F(z)-i}{h_F(z)+i},\qquad
|h_F+i|^2-|h_F-i|^2=4\operatorname{Im}h_F>0
$$

is holomorphic and satisfies $|B_F|<1$. Hence $D=B_F-B_G$ is holomorphic, bounded by two, and vanishes at every $iy_n$.

First establish the finite division estimate. If a holomorphic function $f$ on the unit disk satisfies $|f|\le C$ and $f(b)=0$, division by $b_b(w)=(w-b)/(1-\bar b w)$ has a removable singularity. On $|w|=r>|b|$, the quotient is bounded by $C/\min_{|w|=r}|b_b(w)|$; the maximum principle carries this bound inside the circle. As $r\uparrow1$, the denominator tends uniformly to one, so the quotient remains bounded by $C$. Divide successively at distinct zeros and map the disk back to the upper half-plane. For every finite $N$ this gives

$$
|D(z)|\le2\prod_{n=1}^N
\left|\frac{z-iy_n}{z+iy_n}\right|,
\qquad \operatorname{Im}z>0.
$$

Fix $z=x+iv$ with $v>0$. Unless it is a sample node, let $r_n\in(0,1)$ denote the successive factor moduli. Then

$$
1-r_n^2=\frac{4vy_n}{|z+iy_n|^2},\qquad
\log r_n\le-\frac{1-r_n^2}{2},\qquad
|z+iy|^2\le2\max\{1,|z|^2\}(1+y^2).
$$

The assumed divergence forces $\sum_n(1-r_n^2)=\infty$, so the finite products tend to zero and $D(z)=0$; at sample nodes it already vanishes. The Cayley transform is invertible, hence $h_F=h_G$. Neither entire function vanishes in the upper half-plane, so $(F/G)'=0$ there. Taking $z=iy\to0$ and using normalization makes the constant ratio one. The entire identity theorem gives $F=G$ throughout the plane. Without normalization, only a constant ratio and the common zero divisor are determined.

Integer heights $y_n=n$ satisfy the divergence condition because $n/(1+n^2)\ge1/(2n)$, although these sample nodes have no accumulation point in the upper half-plane. If the readings agree only at the first $N$ integer heights, the bound at $z=i/2$ is explicit:

$$
|B_F(i/2)-B_G(i/2)|
\le2\prod_{n=1}^N\frac{2n-1}{2n+1}
=\frac{2}{2N+1}.
$$

This bounds approximation of a transformed interior reading; it does not identify the function or certify global simplicity from finitely many samples. The divergence condition is sufficient. Its failure, for example at $y_n=2^n$, does not establish nonuniqueness in this paired-product class with positive integer weights.

## Why fixed absolute noise still permits multiple zeros {#sec-appm-infinite-pick-noise}

Uniqueness from infinitely many exact data and stable decisions from noisy data are different questions. Take a function $G$ in the same class with only simple zeros and $G(0)=1$, fix an integer $M\ge2$, and choose $T>0$ outside its positive zero support. Set

$$
G_T(z)=G(z)(1-z^2/T^2)^M.
$$

Its zeros at $\pm T$ have exact multiplicity $M$, and all other zeros remain simple. Normalization, real-even symmetry, inverse-square summability and infinite support persist. For $T>R$ the protected disk's zero divisor is unchanged, and $G_T\to G$ locally uniformly as $T\to\infty$ through values avoiding the old support. A finite polynomial factor also preserves any existing finite positive order. The positive-zero counts satisfy

$$
N_{G_T}(X)-N_G(X)=M\mathbf1_{\{X\ge T\}}.
$$

Thus any existing smooth counting main term and its $O(1)$ or larger error class persist, but the exact all-height count does not. The strict finite Pick positivity and shifted Hermite–Biehler inequality proved above hold for both functions.

Nevertheless, at every $y>0$ exactly,

$$
d_{G_T}(y)-d_G(y)=\frac{2M}{T^2+y^2},\qquad
\sup_{y>0}|d_{G_T}(y)-d_G(y)|=\frac{2M}{T^2}.
$$

The supremum is approached as $y\downarrow0$. Given any fixed absolute tolerance $\varepsilon>0$, choose $2M/T^2<\varepsilon$. The same all-height report $r(y)=d_G(y)$ is then compatible with both the simple $G$ and nonsimple $G_T$ under the error model $|r(y)-d(y)|\le\varepsilon$. A method sound for the whole comparison class therefore cannot certify global simplicity from this report and tolerance alone, even when the report covers every positive height. The two exact profiles differ at every height, so there is no conflict with exact uniqueness. This insertion alone does not exclude tolerances decaying with height; the equal-count replacement below addresses fixed polynomial decay.

## Polynomially decaying errors at one fixed reference function {#sec-appm-infinite-pick-weighted-noise}

Remote insertion leaves a $y^{-2}$ tail, so the preceding example's $(1+y^2)$-weighted error has supremum at least $2M$. To control every fixed polynomial weight, use an equal-count replacement: replace simple zeros by equally many repeated zeros while preserving increasingly many finite block moments. The following is again a **manual derivation, without additional Lean verification**. We construct one fixed normalized simple paired product $F$ and nonsimple products $F_n$ in the same class such that, for every fixed real $q\ge0$,

$$
\sup_{y>0}(1+y^2)^q|d_{F_n}(y)-d_F(y)|\longrightarrow0.
$$

Also $F_n\to F$ locally uniformly, and the zeros and multiplicities in every fixed compact disk eventually agree exactly. This is not a claim about every preassigned simple function, nor an additional claim of exact preservation of arbitrary finite point or derivative samples.

**A finite block with the same count.** Reuse the classical first-kind Chebyshev polynomial $T_N(\cos\theta)=\cos(N\theta)$. For $N\ge2$ and $A>h>0$, put

$$
K=2^{1-N}h^N,\qquad
P(x)=K T_N((x-A)/h),\qquad Q(x)=P(x)+K.
$$

Both are monic of degree $N$. Their roots, listed with multiplicity, are

$$
\begin{aligned}
a_j&=A+h\cos\frac{(2j+1)\pi}{2N},\\
b_j&=A+h\cos\frac{(2j+1)\pi}{N},\qquad 0\le j<N.
\end{aligned}
$$

The $a_j$ are distinct. For even $N$, $Q$ has $N/2$ distinct double roots; for odd $N$, it has $(N-1)/2$ distinct double roots and the simple endpoint $A-h$. Second-order vanishing at the interior cosine extrema and the nonzero endpoint value of $T_N'$ give these multiplicities, which exhaust the degree. Every root lies in the positive interval $[A-h,A+h]$. Since $P,Q$ have identical coefficients except at the constant term, Newton's identities give

$$
\sum_{j=0}^{N-1}b_j^k=\sum_{j=0}^{N-1}a_j^k\quad(0\le k<N),
\qquad
\sum_{j=0}^{N-1}(b_j^N-a_j^N)=-NK.
$$

These are **squared-ordinate moments of a finite block**, not convergent power moments of the entire infinite spectrum; $k=0$ is equality of total count. Preserving the $N$th power moment as well would determine every coefficient by Newton's identities, excluding distinct monic polynomials.

**The all-height bound and its critical weight.** Set $s=y^2$ and $b=A-h$. The diagonal difference between the normalized paired blocks $p(z)=P(z^2)/P(0)$ and $q_*(z)=Q(z^2)/Q(0)$ is exactly

$$
\Delta(y)=d_{q_*}(y)-d_p(y)
=\frac{2KP'(-s)}{P(-s)Q(-s)}.
$$

Normalization constants cancel from logarithmic derivatives. Since every root is at least $b$,

$$
\left|\frac{P'(-s)}{P(-s)}\right|\le\frac{N}{s+b},\qquad
|Q(-s)|\ge(s+b)^N,\qquad
|\Delta(y)|\le\frac{2NK}{(y^2+b)^{N+1}}.
$$

For $b\ge1$ and $0\le q\le N+1$, use $(1+s)^q\le(b+s)^q$ to obtain

$$
\sup_{y>0}(1+y^2)^q|\Delta(y)|\le2NK b^{q-N-1}.
$$

Expanding the finite resolvents at infinity, the first unequal moment also gives

$$
\lim_{y\to\infty}y^{2N+2}\Delta(y)=(-1)^{N+1}2NK\ne0.
$$

Thus at $q=N+1$ the weighted supremum is **exactly** $2NK$: translating a fixed block cannot reduce it. For $q>N+1$ the supremum is infinite. The smallest example, $P(x)=(x-A)^2-r^2$ and $Q(x)=(x-A)^2$, with $A>r>0$, gives

$$
\Delta(y)=-\frac{4r^2}{(A+y^2)((A+y^2)^2-r^2)},
$$

with critical weight $q=3$ and limiting absolute coefficient $4r^2$.

**Fix the reference first, then change one block.** Start with any normalized simple product $H$ in this comparison class. Its positive squared ordinates form a locally finite set, since otherwise inverse-square summability would fail. Set $N_n=n+2$, choose rational

$$
(e^{2^n}+1)^2<A_n<(e^{2^n}+2)^2,\qquad n\ge1,
$$

outside that set, and choose rational $0<h_n\le1$ so that the closed interval $I_n=[A_n-h_n,A_n+h_n]$ avoids the old support. The intervals are mutually disjoint by their separated heights. Local finiteness suffices; no uniform lower bound on old spectral gaps is needed. Define $P_n,Q_n,p_n,q_{*,n}$ with these parameters and define once

$$
\begin{aligned}
F(z)&=H(z)\prod_{j\ge1}p_j(z),\\
F_n(z)&=H(z)q_{*,n}(z)\prod_{j\ge1,\ j\ne n}p_j(z).
\end{aligned}
$$

The added inverse-square sum is at most $\sum_nN_n/(A_n-h_n)<\infty$, so this directly defines entire functions and their complete divisors, without assuming a quotient is holomorphic. All zeros of $F$ are simple; $F_n$ has precisely the stated double roots in block $n$. Outside the replaced block, every zero and multiplicity is unchanged. The changed block tends to infinity, so compact divisors eventually agree. On each fixed disk $p_n,q_{*,n}\to1$, because the sum of their factor errors is at most a constant times $N_n/(A_n-h_n)\to0$. For large $n$, $p_n$ has no zeros there, so $F_n=Fq_{*,n}/p_n\to F$ uniformly on that disk.

Every common logarithmic-derivative term cancels: $d_{F_n}-d_F$ is exactly block $n$'s $\Delta$. Fix $q\ge0$. Eventually $N_n\ge q$ and $b_n=A_n-h_n\ge1$. Since $h_n\le1$ and $2N_nK_n\le2$, the bound is at most $2/b_n\to0$. The same $n$ controls any prescribed finite collection of weights. **For each fixed $q$, the bound holds eventually**; an individual difference still has infinite weighted norm when $q>N_n+1$.

The removed and inserted blocks each contain $N_n$ positive zeros counted with multiplicity. Their counting functions agree exactly below and above the changed band and differ by at most $N_n$ inside it. Their first $N_n-1$ squared-ordinate power moments also agree exactly. The total added count is $O((1+\log\log T)^2)$. For every $\epsilon>0$, the negative $\epsilon$th powers of the added ordinates are summable. The inequality $\log(1+x^2)\le C_\epsilon x^\epsilon$, for $0<\epsilon\le2$, shows that the added product has order zero. A paired product attains its maximum modulus on radius $r$ at $ir$, so multiplication adds logarithmic maximum moduli and preserves any finite positive order of $H$.

In particular, take [the explicit simple function $F_*$ in the next section](#sec-appm-finite-jets-arithmetic-boundary) for $H$. Every function then has order one and the same RH-shaped counting main term with $O(\log T)$ error. Infinitely many distinct real supports and positive multiplicities also ensure all the strict finite Pick matrices and shifted Hermite–Biehler inequalities proved above. Double zeros remain possible.

For fixed $q\ge0$ and any $\varepsilon>0$, sufficiently large $n$ makes the same exact reference report $r(y)=d_F(y)$ compatible with both simple $F$ and nonsimple $F_n$ under the error contract

$$
|r(y)-d(y)|\le\varepsilon(1+y^2)^{-q}\qquad(y>0).
$$

Even across the entire continuum of heights, this positive-tolerance contract therefore cannot certify global simplicity throughout the comparison class. Exact reports still distinguish the two divisors. Relative errors, faster-than-polynomial decay and additional arithmetic identities are outside this conclusion.

## The precision threshold for transverse approach to the real axis {#sec-appm-transverse-pick-precision}

The preceding readings stay on the imaginary axis. Allowing the center to range over every real number and the height to approach zero reveals an integer multiplicity signal that cannot be arbitrarily reduced. This is still a **manual derivation, without additional Lean verification**. Retain the normalized pure paired products

$$
F(z)=\prod_j(1-z^2/a_j^2)^{m_j},\qquad
a_j>0\text{ distinct},\quad m_j\in\mathbb N_{>0},\quad
\sum_j\frac{m_j}{a_j^2}<\infty,
$$

with infinite support and no additional zero-free exponential factor. Write $m_F(x)$ for the multiplicity at $x$, or zero when it is not a zero. The full diagonal reading and extended nonnegative supremum are

$$
\begin{aligned}
k_F(x,y)&=K_F(x+iy,x+iy)
=\sum_j\sum_{\sigma\in\{-1,1\}}
\frac{m_j}{(x-\sigma a_j)^2+y^2},\\
E_p(F,G)&=\sup_{x\in\mathbb R,\ 0<y\le1}
y^p|k_F(x,y)-k_G(x,y)|\in[0,\infty].
\end{aligned}
$$

This is not a truncated spectral sum, and $p$ may be any real number. There are three regimes: for $p<2$, different divisors give $E_p=\infty$; at $p=2$, they give $E_2\ge1$; for every fixed $p>2$, one fixed simple reference can instead have nonsimple approximants with $E_p\to0$. The critical exponent is exactly two.

**The boundary limit reads integer multiplicity.** Inverse-square summability first makes the real support locally finite. Fix $x$ and take $R>2(|x|+1)$. For $|\lambda|>R$ and $0<y\le1$, each support term obeys

$$
0\le\frac{m_F(\lambda)y^2}{(x-\lambda)^2+y^2}
\le\frac{4m_F(\lambda)y^2}{\lambda^2}.
$$

The tail sum therefore tends to zero. Among the finitely many remaining terms, the one at $\lambda=x$ equals $m_F(x)$, and every other term tends to zero. Thus

$$
\lim_{y\downarrow0}y^2k_F(x,y)=m_F(x).
$$

If two divisors differ at some $x$, the difference limit is a nonzero integer, giving $E_2\ge1$. Multiplying by the unbounded $y^{p-2}$ proves the claim for $p<2$. If one arbitrary real-valued report $r(x,y)$ satisfies the error contract for both functions,

$$
y^2|r(x,y)-k_F(x,y)|\le\varepsilon
\qquad(x\in\mathbb R,\ 0<y\le1),
$$

the triangle inequality gives $E_2(F,G)\le2\varepsilon$. Consequently $\varepsilon<1/2$ determines the divisor uniquely, and the pure-product convention determines the normalized function. Integer multiplicities supply the unit gap; arbitrary positive real weights have no such gap, and the divisor does not determine a zero-free exponential factor.

**The half-unit endpoint is attained exactly.** Take $a>0$, $0<\delta\le\min(a/2,1)$ and $b=a+\delta$. Choose any common simple infinite product avoiding $a,b$, and call it $H$. Put

$$
F(z)=H(z)(1-z^2/a^2)(1-z^2/b^2),\qquad
G(z)=H(z)(1-z^2/a^2)^2.
$$

The former is simple; the latter has exact doubles at $\pm a$. With $f_y(t)=y^2/(t^2+y^2)$, cancellation of the common background gives

$$
D(x,y)=y^2(k_G-k_F)(x,y)
=f_y(x-a)-f_y(x-b)+f_y(x+a)-f_y(x+b).
$$

Since $D$ is even in $x$, consider $x\ge0$. The last two terms have nonnegative difference, so $D\ge-1$. If $x\ge\delta/2$, then

$$
(x+a)^2-(x-b)^2=(a+b)(2x-\delta)\ge0,
$$

so $f_y(x+a)\le f_y(x-b)$; cancellation gives $D\le f_y(x-a)\le1$. If $0\le x<\delta/2$, both differences are positive. Integrate

$$
|f_y'(t)|=\frac{2y^2|t|}{(t^2+y^2)^2}
\le\frac1{2|t|}\qquad(t\ne0)
$$

over the two intervals of length $\delta$, each at distance at least $a-\delta/2$ from zero. This gives $0\le D\le\delta/(a-\delta/2)\le2/3$. Hence, for all $x$ and $y>0$, we have $|D|\le1$, while $D(a,y)\to1$. Therefore $E_2(F,G)=1$ exactly. The midpoint report $r=(k_F+k_G)/2$ is compatible with opposite simplicity answers at $\varepsilon=1/2$. A report is not promised to be the kernel of an integer-multiplicity product; this endpoint example addresses precisely that arbitrary-report model.

**Weaker transverse weights permit ambiguity again.** Since $|f_y'|\le1/y$, each pair of shifted terms differs by at most both one and $\delta/y$. Consequently

$$
|k_G-k_F|(x,y)\le\min\left(\frac2{y^2},\frac{2\delta}{y^3}\right),
\qquad
E_p(F,G)\le2\delta^{\min(p-2,1)}\quad(p>2).
$$

For $2<p<3$, split the two bounds at $y=\delta$; for $p\ge3$, use $y^{p-3}\le1$. On a fixed resolution strip $\eta\le y\le1$, with $0<\eta\le1$, even the unweighted error is at most $2\delta/\eta^3$ and can be arbitrarily small despite full real-center coverage.

To fix the reference function, start with any simple product $H$ in this class. In each interval $(e^{2^n}+1,e^{2^n}+2)$ choose $a_n$ outside its support, then choose $0<\delta_n\le\min(2^{-n},a_n/2,1)$ so that $[a_n,b_n]$ avoids the old support, where $b_n=a_n+\delta_n$. Local finiteness ensures these choices, and the bands are disjoint. Define directly

$$
\begin{aligned}
F(z)&=H(z)\prod_{j\ge1}(1-z^2/a_j^2)(1-z^2/b_j^2),\\
F_n(z)&=H(z)(1-z^2/a_n^2)^2
\prod_{j\ge1,\ j\ne n}(1-z^2/a_j^2)(1-z^2/b_j^2).
\end{aligned}
$$

The added inverse-square sum is finite, so this defines entire functions directly. Every zero of $F$ is simple; $F_n$ only merges the two positive supports in band $n$ into a double at $a_n$, with the symmetric negative change. Each compact divisor eventually agrees exactly. On that compact disk the replaced factors both tend to one and the denominator is eventually zero-free, giving $F_n\to F$ locally uniformly. Common kernel terms cancel, and the preceding estimates yield

$$
E_2(F_n,F)=1\quad\text{for every }n,\qquad
E_p(F_n,F)\longrightarrow0\quad\text{for each fixed }p>2.
$$

For each fixed $\alpha>0$, convergence is also uniform over all $p\ge2+\alpha$, since the supremum of these errors is $E_{2+\alpha}$. However, every $n$ satisfies $\sup_{p>2}E_p(F_n,F)=1$: fix an observation where $|D|$ is close to one, then let $p\downarrow2$. Convergence for each fixed exponent cannot be replaced by uniform convergence up to the critical endpoint.

Counting positive zeros with multiplicity gives exactly

$$
N_{F_n}(T)-N_F(T)=\mathbf1_{[a_n,b_n)}(T).
$$

Counts agree outside the band and differ by one inside it. No additional preservation of finite derivative samples or higher moments is asserted here. The added support has count $O(1+\log\log T)$, and its negative powers of every positive degree are summable. The preceding maximum-modulus estimate therefore makes the added product order zero. Taking [the next section's $F_*$](#sec-appm-finite-jets-arithmetic-boundary) for $H$ gives order-one examples with the same RH-shaped counting main term and $O(\log T)$ error. Strict finite Pick positivity and the shifted Hermite–Biehler inequality persist as well.

This boundary requires every real center and arbitrarily small positive heights. It is an identifiability result, not a finite query algorithm, and uses different data from the weighted-noise example on the fixed imaginary axis. Transfer to actual $\Xi$ also requires the full response identity and coordinate normalization. The comparison argument determines no actual zero multiplicity and settles no broader arithmetic GRH.

## Explicit comparison classes and the arithmetic boundary {#sec-appm-finite-jets-arithmetic-boundary}

Take $F(z)=\sin(\pi z)/(\pi z)$ with removable value one at zero. The [paired sine product](https://dlmf.nist.gov/4.22.E1) gives $u_j=1/j^2$ and $m_j=1$, so the base has order one and only simple zeros. Choose integer anchors beyond both the disk and every sample modulus, and half-integers $T_n\to\infty$; set $\epsilon_n=T_n^{-2}$ and use the tail satisfying the budget. The inserted points never coincide with old zeros. If $W$ has rational coefficients, the whole compensation formula admits exact rational checking.

We can also retain the smooth main term of Riemann zero counting. Put

$$
g(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}
\quad(T\ge2\pi e),\qquad g(a_n)=n\quad(n\ge1),
$$

where strict increase and unboundedness uniquely determine $a_n>2\pi e$. Then $a_n\sim2\pi n/\log n$, so

$$
F_*(z)=\prod_{n\ge1}(1-z^2/a_n^2)
$$

converges, has only simple real zeros, and satisfies $F_*(0)=1$. For $T\ge2\pi e$ its positive-zero count is exactly $\lfloor g(T)\rfloor$. Its order is exactly one: $N(t)=O(t\log(e+t))$ and integration by parts give

$$
\log\max_{|z|=r}|F_*(z)|
\le\sum_n\log(1+r^2/a_n^2)
=\int_0^\infty\frac{2r^2N(t)}{t(t^2+r^2)}\,dt
=O(r\log r).
$$

Split the integral at $r$ for the final bound; the boundary terms vanish at zero and infinity. Jensen's formula gives $\log\max_{|z|=2r}|F_*(z)|\ge N(r)\log2$, proving order at least one. Finite compensation preserves this order and changes the count by at most $d+M$. Thus order-one growth, normalization, real zeros, this smooth main term with an $O(1)$ error class, finite exact samples and the stated positivity properties together still permit global nonsimplicity. This is a synthetic comparison function, not an arithmetic $L$-function.

**The precise finite adaptive-query consequence.** Suppose a deterministic procedure depends on an unknown function only through queries for finite point/derivative, kernel or shifted data as above, and exact zero divisors in finite disks. Queries may depend on earlier exact answers. If it stops after finitely many queries on a simple base, collect the points, orders and maximum disk radius from that realized run, then apply the compensation. The nonsimple function gives exactly the same answers. Induction over deterministic states gives the same queries, termination and output. Consequently, a procedure sound for the whole specified comparison class cannot certify global simplicity on that base from only these data. The comparison function depends on the finite transcript; no single nonsimple function is claimed to match all future queries.

This leaves finite proofs about an explicitly specified arithmetic function available. A known complete finite degree, Euler product, exact prime-side explicit formula, global derivative or covering bounds, and independently proved structural theorems supply information outside the sampling model. Certified covering can prove simplicity on a fixed compact region; the construction inserts its obstruction beyond that region. An infinite sample sequence with a finite accumulation point also determines the entire function by the identity theorem.

For $\Xi(z)=\xi(1/2+iz)$, the [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies real-zero localization, and its classical paired product supplies this analytic interface without assuming simplicity. Comparison functions preserve the prescribed finite readings and compact zero divisor, but not its Euler product, complete arithmetic explicit formula or identity as the same arithmetic function. The derivation decides no actual $\Xi$ multiplicity and does not replace Alpöge's theta-lift, spanning and determinant inputs. The control at all heights required by the [Burnol–Li defect](appendix-m.md#rem-appm-burnol-li-multiplicity-penalty) remains additional global information.
