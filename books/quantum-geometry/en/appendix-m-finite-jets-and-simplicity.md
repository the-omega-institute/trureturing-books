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

The quantifier is one $F_k$ for each $k$, not a single function passing all orders. A known complete finite degree permits a matrix as large as the full root count; without such a source bound, no prescribed order cap suffices. These functions do not carry the required Euler product or arithmetic explicit formula, are not counterexamples for $\Xi$, and supply no missing arithmetic input to an independent RH route.

**Two probes moving with a heat collision: complete manual derivation.** The obstruction in a fixed high half-plane does not imply failure for two probes approaching a collision. Let $F(t,z)$ be jointly holomorphic near $(0,a)$, with $a\in\mathbb R$, satisfying $F_t=-F_{zz}$ and $F(\bar t,\bar z)=\overline{F(t,z)}$, and suppose

$$
F(0,a+w)=a_mw^m+a_{m+1}w^{m+1}+\cdots,\qquad
a_m\ne0,\quad m\ge1,\quad b=a_{m+1}/a_m\in\mathbb R.
$$

For real times and nonzero-value points, retain $h_t=-F_z/F$ and the original-real-axis kernel $K_t(z,w)=(h_t(z)-\overline{h_t(w)})/(z-\overline w)$. If $m\ge2$, fix $A>B$ above the largest root of the Hermite polynomial below. For all sufficiently small $\tau>0$, the function values at

$$
z_A(\tau)=a-2b\tau+iA\sqrt\tau,\qquad
z_B(\tau)=a-2b\tau+iB\sqrt\tau
$$

satisfy $F(-\tau,z_A(\tau))\ne0$ and $F(-\tau,z_B(\tau))\ne0$. Their order-two matrix $[K_{-\tau}(z_j(\tau),z_k(\tau))]_{j,k\in\{A,B\}}$ has positive diagonal entries but strictly negative determinant. The choice $A=4m$, $B=2m$ works for every $m\ge2$. The following proof gives both the scaled limit and its error; it requires neither a finite global zero divisor nor reality of remote zeros.

First define the local model by integer-coefficient polynomials:

$$
\begin{aligned}
Q_m(u)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{m!}{j!(m-2j)!}u^{m-2j},\\
P_m(y)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{(-1)^jm!}{j!(m-2j)!}y^{m-2j},\qquad Q_m(iy)=i^mP_m(y).
\end{aligned}
$$

Comparing coefficients gives $Q_{m+1}=uQ_m+2Q_m'$, $Q_m'=mQ_{m-1}$ and $P_{m+1}=yP_m-2mP_{m-1}$. The polynomial $P_m$ is the characteristic polynomial of the real symmetric tridiagonal matrix $J_m$ with zero diagonal and adjacent off-diagonal entries $\sqrt{2j}$, $1\le j<m$: expanding the determinant along its last row gives the same recurrence and initial values $P_0=1,P_1=y$. Thus all roots are real. The first coordinate of an eigenvector determines every subsequent coordinate through the successive rows; if it vanishes, the vector is zero. Every eigenspace has dimension at most one, so diagonalizability of a real symmetric matrix makes all roots simple. Alternating coordinate signs conjugates $J_m$ to $-J_m$, giving opposite root pairs; for $m\ge2$ the matrix is nonzero, so at least one nonzero pair occurs. The maximum absolute row sum bounds each root modulus by $2\sqrt{2(m-1)}<2m$.

Write the positive roots as $r_j>0$ and let $w_0\in\{0,1\}$ record the zero root. Then $Q_m(u)=u^{w_0}\prod_j(u^2+r_j^2)$. For $y>\max_jr_j$, put

$$
\begin{aligned}
g(y)&=\frac{P_m'(y)}{P_m(y)}
=\frac{w_0}{y}+\sum_j\frac{2y}{y^2-r_j^2}>0,\\
g'(y)&=-\frac{w_0}{y^2}-\sum_j\frac{2(y^2+r_j^2)}{(y^2-r_j^2)^2}<0,\\
(yg(y))'&=-\sum_j\frac{4yr_j^2}{(y^2-r_j^2)^2}<0.
\end{aligned}
$$

The nonzero root pair makes the last two inequalities strict. Since $-Q_m'(iy)/Q_m(iy)=ig(y)$, the model matrix is

$$
L_m=\begin{pmatrix}
g(A)/A&(g(A)+g(B))/(A+B)\\
(g(A)+g(B))/(A+B)&g(B)/B
\end{pmatrix}.
$$

Both diagonal entries are positive, whereas direct factorization gives

$$
\det L_m=
\frac{(Ag(A)-Bg(B))(Ag(B)-Bg(A))}{AB(A+B)^2}<0.
$$

The first factor is negative because $yg(y)$ strictly decreases; the second is positive because $g(B)>g(A)>0$ and $A>B$. Two probes therefore already detect one negative direction, which a single positive diagonal reading cannot detect. For $m=1$, $Q_1=u$ and $g(y)=1/y$ give a positive semidefinite rank-one limiting matrix with determinant zero.

The model must still be transferred to the original analytic function. Set $s=\sqrt\tau$. The heat equation gives the Taylor coefficient of $t^kw^\ell$ as $(-1)^k(\ell+2k)!a_{\ell+2k}/(k!\ell!)$, so every term of parabolic weight $\ell+2k<m$ vanishes. Convergence of the joint Taylor series therefore makes

$$
\frac{F(-s^2,a+su)}{a_ms^m}
=Q_m(u)+bsQ_{m+1}(u)+O(s^2)
$$

extend holomorphically across $s=0$, locally uniformly for bounded $u$. This starts with an existing jointly holomorphic heat family; it does not assert convergent heat evolution for arbitrary analytic initial data. Apply the real horizontal drift correction and use $Q_{m+1}=uQ_m+2Q_m'$ to obtain

$$
\begin{aligned}
G(s,u)&=\frac{F(-s^2,a-2bs^2+su)}{a_ms^m}
=Q_m(u)(1+bsu)+O(s^2),\\
r_s(u)&=-\frac{G_u(s,u)}{G(s,u)}
=-\frac{Q_m'(u)}{Q_m(u)}-bs+O(s^2).
\end{aligned}
$$

On sufficiently small closed neighborhoods of $iA,iB$, the polynomial $Q_m$ is nonzero. The locally uniform expansion and its $u$ derivative keep $G$ nonzero for small $s$ and justify the quotient expansion. The real constant $-bs$ cancels from the kernel numerator, and the drift center remains real. Hence

$$
\begin{aligned}
s^2K_{-s^2}(a-2bs^2+su,a-2bs^2+sv)
&=\frac{r_s(u)-\overline{r_s(v)}}{u-\overline v},\\
\tau\bigl[K_{-\tau}(z_j(\tau),z_k(\tau))\bigr]_{j,k\in\{A,B\}}
&=L_m+O(\tau).
\end{aligned}
$$

The denominators are $i(A+B)$, $2iA$ or $2iB$, all nonzero. Reality makes the matrix Hermitian; continuity transfers the positive diagonals and negative determinant to the original family. Without the drift correction, the same limit holds, but the entry error supplied by this expansion is generally only $O(\sqrt\tau)$.

**Error margin and scope.** At the fixed rational choice $A=4m,B=2m$, the identity $g=P_m'/P_m$ makes every entry of $L_m$ rational. Write $L_m=\left(\begin{smallmatrix}\alpha&c\\c&\beta\end{smallmatrix}\right)$ and $\Delta=c^2-\alpha\beta>0$. Then $v=(c,-\alpha)$ satisfies $v^TL_mv=-\alpha\Delta$. If the maximum absolute entry error of the scaled matrix is bounded by $E\tau$, then

$$
v^*\bigl(\tau[K_{-\tau}]+\tau N\bigr)v
\le-\alpha\Delta+(E\tau+\tau\|N\|_{\max})(c+\alpha)^2.
$$

Thus a strict margin making the right side negative tolerates a Hermitian measurement perturbation $N$ of the original matrix; $\|N\|_{\max}$ denotes its maximum absolute entry. The constant $E$ and the expansion's valid time range depend on the original analytic germ and fixed bank, rather than giving a uniform effective bound for an unknown function. Even when a finite-time matrix already has negative determinant, the fixed model vector need not yet have a negative reading: the margin must actually hold. For $m=1$, the zero limiting determinant does not control the sign of smaller corrections. A negative reading at an arbitrary finite time is not itself a converse multiplicity criterion, because the analytic background and other zeros also contribute.

**From one negative direction to the full inertia.** Two probes reveal one negative direction. Can all negative directions at the same collision be counted exactly? The following continues the manual derivation, with no additional Lean verification claim. Write inertia as the counts of positive, negative and zero eigenvalues $(n_+,n_-,n_0)$.

First take distinct real supports $r_1,\ldots,r_d$ with positive weights $\omega_\ell$, and require the weighted support to be invariant under $r\mapsto-r$; one zero support is allowed. Put $R=\max_\ell|r_\ell|$, choose distinct fixed heights $x_1,\ldots,x_n>R$, and set

$$
\begin{aligned}
g(x)&=\sum_{\ell=1}^d\frac{\omega_\ell}{x-r_\ell},\\
L_{ik}&=\sum_{\ell=1}^d
\frac{\omega_\ell}{(x_i-r_\ell)(x_k+r_\ell)}
=\frac{g(x_i)+g(x_k)}{x_i+x_k}.
\end{aligned}
$$

The last equality follows by a common denominator and reflection pairing; reflection also makes $L$ real symmetric. Write $V(x)=\prod_{i<k}(x_k-x_i)$ and let $V(r_S)$ be the Vandermonde product for a subset $S$ in its inherited order. The two Cauchy matrices $A_{i\ell}=1/(x_i-r_\ell)$ and $B_{i\ell}=1/(x_i+r_\ell)$ give $L=A\operatorname{diag}(\omega)B^T$, hence

$$
\det L=(-1)^{n(n-1)/2}V(x)^2
\sum_{\substack{S\subset\{1,\ldots,d\}\\|S|=n}}
\frac{V(r_S)^2\prod_{\ell\in S}\omega_\ell}
{\prod_{i=1}^n\prod_{\ell\in S}(x_i^2-r_\ell^2)}.
$$

To check the sign, the two square minors are

$$
\det A_S=\frac{(-1)^{n(n-1)/2}V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i-r_\ell)},\qquad
\det B_S=\frac{V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i+r_\ell)},
$$

where each abbreviated product runs over all $n$ heights in its first index. The ordinary plus-sign Cauchy formula has a direct proof: after clearing all denominators, the determinant is alternating in each variable family and has total degree $n(n-1)$, so it is a constant times the two Vandermonde products. Taking the residue at $x_n=-r_n$ cancels the cross factors and reduces the constant inductively to one at $n=1$. Replacing the second variable family by $-r$ gives the minus-sign formula. Now expand $A\operatorname{diag}(\omega)B^T$ by determinant multilinearity: repeated selected columns give zero, and grouping the remaining terms by their selected subset gives precisely the Cauchy–Binet sum above.

For $n\le d$, every summand is strictly positive. Thus each leading principal minor $\Delta_k$ satisfies

$$
\operatorname{sgn}\Delta_k=(-1)^{k(k-1)/2},
\qquad 1\le k\le n\le d,\qquad \Delta_0=1.
$$

Nonzero leading minors allow symmetric elimination, giving $L=TDT^T$ with $T$ invertible unit lower triangular and $D_{kk}=\Delta_k/\Delta_{k-1}$. At each step, eliminate the first column and row together using their nonzero pivot and recurse on the Schur complement; the pivot products are exactly the corresponding leading minors. The pivot signs are therefore $+,-,+,-,\ldots$. Invertible congruence preserves inertia, so

$$
\operatorname{inertia}(L)=
\begin{cases}
(\lceil n/2\rceil,\lfloor n/2\rfloor,0),&n\le d,\\
(\lceil d/2\rceil,\lfloor d/2\rfloor,n-d),&n>d.
\end{cases}
$$

The second line also uses the feature factorization's rank bound $d$ and nonsingularity of any principal $d$-node block: that block's positive and negative subspaces already exhaust the full matrix's nonzero rank. Reordering the heights does not affect the result. Reflection pairing with equal reflected weights is necessary for the symmetry and inertia argument.

For the heat collision, use all $m$ real roots of $P_m$, including the negative roots and possible zero, with $d=m$ and $\omega_\ell=1$. Their distinctness and modulus bound below $2m$ were proved above, so rational heights $x_i=2m+i$, $1\le i\le n$, are available. Every entry of

$$
L_{ik}=\frac{P_m'(x_i)/P_m(x_i)+P_m'(x_k)/P_m(x_k)}{x_i+x_k}
$$

is then rational; approximating Hermite roots is unnecessary. The preceding analytic expansion works on every fixed finite bank by choosing root-free neighborhoods of all the $ix_i$. Consequently, for $z_i(\tau)=a-2b\tau+ix_i\sqrt\tau$,

$$
\tau[K_{-\tau}(z_i(\tau),z_k(\tau))]_{i,k=1}^n
=L+O(\tau).
$$

If $n\le m$, the model has no zero eigenvalues. Continuity of Hermitian eigenvalues transfers its entire inertia for all sufficiently small $\tau>0$, rather than only one negative direction. Set $q=\lfloor m/2\rfloor\ge1$. Then $2q$ probes recover all $q$ model negative directions, while any smaller such fixed bank has at most $q-1$. Even multiplicity therefore needs $m$ probes, whereas odd multiplicity needs only $m-1$. This minimum concerns distinct fixed imaginary-axis model heights above the root strip and their small-time limit; it makes no claim about arbitrary complex probes, confluent jets or nodes inside the strip. Moreover, the same order-$n$ inertia occurs for every $m\ge n$: it provides no upper bound on an unknown multiplicity and does not distinguish $m=2q$ from $m=2q+1$. A complete negative-direction count still requires independently acquired multiplicity information.

Rational elimination also supplies an explicit negative subspace. If the columns of $U$ are the even-position standard basis vectors, then $V=T^{-T}U$ satisfies $V^TLV=\operatorname{diag}(D_{22},D_{44},\ldots)\prec0$. To control the full inertia of the actual matrix, take any positive $M\ge\max_{i,k}|L_{ik}|$ and put

$$
B=nM,\qquad \delta_0=\frac{|\det L|}{B^{n-1}}>0
\qquad(n\le m).
$$

The row-sum bound puts every eigenvalue's modulus below or equal to $B$, and their absolute product is $|\det L|$, so every modulus is at least $\delta_0$. Rational heights allow rational $M,\delta_0$. If the maximum entry error is bounded by $E\tau$ on an acquired interval $0<\tau<\tau_1$, and $N_\tau$ is Hermitian noise in the original matrix, a sufficient condition is

$$
n\tau\bigl(E+\|N_\tau\|_{\max}\bigr)<\delta_0.
$$

The left side bounds the total scaled perturbation's operator norm, so the straight-line path from $L$ to the perturbed matrix encounters no zero eigenvalue. The constants $E$ and $\tau_1$ must be supplied separately. An $O(\tau)$ expansion and a rational model gap alone give no uniform effective detection time for an unknown actual multiple zero.

**Why the model's zero modes do not transfer with a fixed sign.** For $n>m$, continuity preserves at least $\lceil m/2\rceil$ positive and $\lfloor m/2\rfloor$ negative directions. The analytic background can determine the remaining signs. Consider the real polynomial heat family

$$
F_c(t,z)=z^2-2t+c(z^4-12tz^2+12t^2),\qquad c\ne0.
$$

Direct differentiation gives $F_t=-F_{zz}$. For either sign of $c$, the zero at $(t,z)=(0,0)$ has exact multiplicity two and $b=0$. The scaled polynomial is $Q_2(u)+c\tau Q_4(u)$. Put $v=c\tau$ and $R_v(y)=P_2(y)-vP_4(y)$, and at $x=(4,5,6)$ set

$$
A(v)_{ik}=\frac{R_v'(x_i)/R_v(x_i)+R_v'(x_k)/R_v(x_k)}{x_i+x_k}.
$$

This is the actual scaled order-three matrix, since $Q_2(iy)+vQ_4(iy)=-R_v(y)$. Here $P_2=y^2-2$ and $P_4=y^4-12y^2+12$. Substitution into these rational functions gives

$$
\begin{aligned}
w&=(7,-23,17)^T,& A(0)w&=0,& \sum_iw_i&=1,\\
w^TA'(0)w&=-2,&
\left.\frac{d}{dv}\det A(v)\right|_{v=0}
&=\frac4{49\cdot529\cdot289}>0.
\end{aligned}
$$

For example, the derivative requires only $\left.\partial_v(R_v'/R_v)\right|_0=-(P_4/P_2)'=-2y-16y/(y^2-2)^2$. In the invertible basis $(e_1,e_2,w)$, the leading order-two block retains one positive and one negative direction near zero. Its cross terms with $w$ are $O(v)$, while the final diagonal entry is $-2v+O(v^2)$. The final Schur complement is therefore also $-2v+O(v^2)$. For all sufficiently small $\tau>0$,

$$
\operatorname{inertia}(A(c\tau))=
\begin{cases}(1,2,0),&c>0,\\(2,1,0),&c<0.\end{cases}
$$

The same local double collision thus gives opposite signs for the extra direction. The $c>0$ initial polynomial already has distant nonreal roots. This refutes only an exact full-inertia claim for oversized banks under local heat hypotheses alone; it is not a counterexample under an additional global real-divisor assumption.

These probes have heights proportional to $\sqrt\tau$ and eventually leave every fixed positive-height region, consistently with the high-half-plane counterexample above. This is a structural connection between local heat deformation and the original-axis Pick kernel. It supplies none of the compact RH proof's arithmetic upper-bound, spanning or determinant inputs, and neither establishes nor excludes multiple zeros of the actual $\Xi$. Classical RH and Dirichlet GRH retain their established proof status; this bridge does not resolve actual zero simplicity or the open general Hecke, Dedekind and Artin GRH frontiers.

We now return to the original all-real-zero class and the exact preservation of finite readings.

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

## How peak jets detect signed poles at one fixed height {#sec-appm-fixed-height-pole-certificate}

Repeated zeros with positive weights can preserve every positive Pick matrix; an uncancelled pole of a quotient instead contributes a negative weight to its logarithmic-derivative kernel. These are different observation problems. The complete manual derivation below recovers the negative direction of each negative support even against an infinite positive background, keeping every ordinary sample on one prescribed high horizontal line. The costs are derivative order, sample spacing and precision; no additional Lean verification is claimed.

Fix $Y>0$, distinct real points $p_1,\ldots,p_\kappa$, $\kappa\ge1$, and negative-atom weights $m_j>0$. The positive support $\mathcal L\subset\mathbb R\setminus\{p_j\}$ is finite or countable, with weights $w_\lambda>0$; it may be empty. For $\operatorname{Im}z>0$, consider

$$
\begin{aligned}
h(z)&=az+b+\sum_{\lambda\in\mathcal L}w_\lambda
 \left(\frac1{\lambda-z}-\frac\lambda{1+\lambda^2}\right)
 -\sum_{j=1}^\kappa m_j
 \left(\frac1{p_j-z}-\frac{p_j}{1+p_j^2}\right),\\
a&\ge0,\qquad b\in\mathbb R,\qquad
\sum_{\lambda\in\mathcal L}\frac{w_\lambda}{1+\lambda^2}<\infty.
\end{aligned}
$$

On each compact subset of the upper half-plane, the normalized summands and each fixed derivative are bounded by a constant times $w_\lambda/(1+\lambda^2)$. Thus the series converges normally and admits the following termwise differences and derivatives. Keep the original real-axis denominator throughout:

$$
\begin{aligned}
K(z,w)&=\frac{h(z)-\overline{h(w)}}{z-\bar w}\\
&=a+\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda}{(z-\lambda)(\bar w-\lambda)}
 -\sum_{j=1}^\kappa\frac{m_j}{(z-p_j)(\bar w-p_j)}.
\end{aligned}
$$

For each negative support, a positive separation $\delta_j$ and a bound $B_j\ge0$ on the complete positive mass must already be available:

$$
|\lambda-p_j|\ge\delta_j>0,\qquad
\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda Y^2}{(\lambda-p_j)^2+Y^2}\le B_j.
$$

Summability ensures that the full sum exists; an unknown constant or a finite partial sum is not a known upper bound. Put

$$
\begin{aligned}
q_j&=\frac{Y^2}{Y^2+\delta_j^2},&m_*&=\min_jm_j,\\
r&=\max_{j\ne l}\frac{Y}{\sqrt{Y^2+(p_j-p_l)^2}},&
e_N&=(\kappa-1)r^N,\\
T_N&=\sum_jB_jq_j^{N-1},&
\gamma_N&=m_*(1-e_N)^2-T_N.
\end{aligned}
$$

For $\kappa=1$, set $r=e_N=0$. Since $q_j,r<1$, an integer $N\ge2$ can be chosen with $e_N<1$ and $\gamma_N>0$. This is a sufficient order condition evaluated from acquired inputs, not a minimality claim. Let $\zeta_j=p_j+iY$ and define the peak functions on the real support by

$$
f_j(\lambda)=\left(\frac{iY}{\zeta_j-\lambda}\right)^N.
$$

Write $A_N$ for their signed Gram matrix. Its positive part $P_N$ is positive semidefinite, and the complete tail satisfies

$$
\sum_{\lambda\in\mathcal L}w_\lambda|f_j(\lambda)|^2
\le B_jq_j^{N-1},\qquad
\|P_N\|_2\le\operatorname{Tr}P_N\le T_N.
$$

The negative part is $V_N\operatorname{diag}(m_j)V_N^*$, where $V_N(j,l)=f_j(p_l)$. Its diagonal entries equal one and its off-diagonal moduli are at most $r^N$. The absolute row and column sums of $V_N-I$ are at most $e_N$, so its operator norm is at most $e_N$ and the smallest singular value of $V_N$ is at least $1-e_N$. Hence

$$
A_N=P_N-V_N\operatorname{diag}(m_j)V_N^*
\preceq-\gamma_N I_\kappa.
$$

This matrix is exactly the confluent observation

$$
A_N(j,l)=\frac{Y^{2N}}{((N-1)!)^2}
\partial_z^{N-1}\partial_{\bar w}^{N-1}K(\zeta_j,\zeta_l).
$$

The constant kernel $a$ disappears because $N\ge2$. This confluent matrix is not itself a matrix of $\kappa$ ordinary point values.

### Distinct ordinary points on the same horizontal line

Take a nonzero real step $s$, put $k=N-1$, and use $N$ points at each center:

$$
\begin{aligned}
z_{j,l}&=p_j+ls+iY,\quad 0\le l\le k,&
C_{j,l}&=\frac{(iY)^N(-1)^l\binom{k}{l}}{k!s^k},\\
f_{j,s}(\lambda)&=\sum_{l=0}^k\frac{C_{j,l}}{z_{j,l}-\lambda}
=\frac{(iY)^N}{\prod_{l=0}^k(\zeta_j+ls-\lambda)}.
\end{aligned}
$$

To verify the last identity, multiply by all the denominators. At $\lambda=\zeta_j+ls$, the remaining denominator product is $(-1)^ll!(k-l)!s^k$, and both numerators agree. Their degrees are at most $k$, so agreement at $k+1$ points proves the identity. Also $\sum_lC_{j,l}=0$, which kills the constant kernel exactly at the finite-difference stage.

Place the coefficients in disjoint row blocks to obtain a $\kappa\times\kappa N$ matrix $C$. The compression $A_{N,s}=CK_sC^*$ of the ordinary sample matrix $K_s$ is exactly the signed Gram matrix of the $f_{j,s}$. To bound the error, put

$$
\begin{aligned}
g_j(\lambda)&=\frac{Y}{|\zeta_j-\lambda|},&
D_j&=B_j+\sum_l\frac{m_lY^2}{(p_l-p_j)^2+Y^2},\\
D&=\sum_jD_j,&\eta&=\frac{N(N-1)|s|}{2Y}.
\end{aligned}
$$

Every shifted denominator has modulus at least $Y$, so $|f_{j,s}|,|f_j|\le g_j$. Telescope the differences of the remaining $N-1$ reciprocal factors, using

$$
\left|\frac1{d+ls}-\frac1d\right|
\le\frac{l|s|}{Y|d|},\quad d=\zeta_j-\lambda,
\qquad |f_{j,s}-f_j|\le\eta g_j,
$$

so each Gram-product difference is at most $2\eta g_jg_l$. Cauchy–Schwarz for the total-variation measure on the positive and negative supports, retaining the entire positive tail, gives

$$
\begin{aligned}
|v^*(A_{N,s}-A_N)v|
&\le2\eta\left(\sum_j|v_j|\sqrt{D_j}\right)^2
\le2\eta D\|v\|_2^2,\\
\|A_{N,s}-A_N\|_2&\le\frac{N(N-1)|s|D}{Y}=:E_s.
\end{aligned}
$$

The same summable domination justifies the infinite Gram rearrangements. Choose $E_s<\gamma_N$; for $\kappa>1$, also choose $|s|<\min_{j\ne l}|p_j-p_l|/(2N)$ so that different point blocks are disjoint. Within each block $s\ne0$ ensures distinctness. All $\kappa N$ points have imaginary part **exactly $Y$**, and

$$
CK_sC^*\preceq-\Gamma I_\kappa,\qquad
\Gamma=\gamma_N-E_s>0.
$$

Thus $C^*$ is injective and its image is a $\kappa$-dimensional negative subspace for $K_s$. Conversely, every ordinary matrix is a positive semidefinite form minus a form of rank at most $\kappa$, so it has at most $\kappa$ negative directions. This noiseless matrix therefore has exactly $\kappa$ negative eigenvalues, and the supremal negative index on the single fixed horizontal line also equals $\kappa$. This is a sufficient $\kappa N$-point design, not a minimum sample count. In a meromorphic canonical quotient, the $m_j$ are positive integer pole depths; they change weights without adding independent support columns.

### Precision costs, strict endpoints and normalization

If a Hermitian error in the ordinary matrix has entries bounded by $\epsilon$, the absolute coefficient sum in each row is

$$
L_{N,s}=\sum_l|C_{j,l}|
=\frac{Y^N2^{N-1}}{(N-1)!|s|^{N-1}}.
$$

Each compressed-error entry is at most $\epsilon L_{N,s}^2$, so its operator norm is at most $\kappa\epsilon L_{N,s}^2$. Thus

$$
\kappa\epsilon L_{N,s}^2<\Gamma
$$

preserves at least $\kappa$ negative directions. Arbitrary noise can create additional negative signs in the remaining modes; the noisy matrix need not have index exactly $\kappa$. Decreasing $|s|$ improves the difference error but amplifies acquisition noise. Qualitative recovery at fixed height is not a uniformly stable finite measurement algorithm. Pole centers, separations, complete mass bounds and negative weights are inputs, not data automatically acquired from an unknown response by this argument.

For a complete infinite-tail example, take $p=0,m=Y=1$, with unit positive atoms at $\lambda_n=10n$. Since $n^{-2}\le[n(n-1)]^{-1}$ for $n\ge2$, telescoping gives $\sum_{n\ge1}n^{-2}\le2$. Hence $B=1/50$, $\delta=10$ and $q=1/101$ are valid; already $N=2$ gives $\gamma_N=1-1/5050>0$.

The order cannot be separated from positive mass. Take just one negative atom $-m$ at $p$ and one positive atom $M$ at $p+d$, with $d\ne0$ and $a=0$. Then

$$
q=\frac{Y^2}{d^2+Y^2},\qquad
J_N=-m+Mq^N.
$$

At $M=mq^{-N}$ the energy is zero, so a strict margin is necessary. For any prescribed cutoff $N_0$, taking $M\ge mq^{-N_0}$ makes every diagonal peak energy through that order nonnegative despite the negative atom. This refutes a mass-independent order bound for this peak test; it asserts neither positivity of the complete mixed-jet matrix nor positivity of every small ordinary bank.

Zero-free factors also require control. The pole-free function $F(z)=e^{z^2}$ has $h=-F'/F=-2z$ and $K=-2$, with one negative direction on every horizontal line; it violates $a\ge0$. A real-linear exponential factor changes only the cancelling real constant $b$, whereas a quadratic exponential changes $a$. Negative signs from arbitrary normalizations therefore cannot all be attributed to poles.

**An infinite pole set can be exponentially quiet.** The finite-$\kappa$ hypothesis and the acquired separation and mass bounds cannot be dropped from the preceding certificate. A complete manual counterexample is

$$
F_\omega(z)=\frac{\cos(\omega z)-1/2}{\cos(\omega z)+1/2},\qquad
h_\omega=-\frac{F_\omega'}{F_\omega},\qquad \omega>0.
$$

With $\delta=\pi/(3\omega)$, its zeros are $\delta(6n\pm1)$ and its poles are $\delta(6n\pm2)$, $n\in\mathbb Z$. They are all real, simple and disjoint: at a nonreal point a real cosine value has modulus greater than one, and the sine is nonzero at these real roots. Pairing the standard order-one Hadamard factors at opposite roots cancels their exponentials; evenness removes the remaining linear exponential. The value $F_\omega(0)=1/3$ fixes the constant. Thus this is a canonical quotient without a nonconstant zero-free gauge. Its complete kernel has positive unit masses at the zeros and negative unit masses at the poles, with the original real-axis denominator. Inverse-square summability justifies the paired logarithmic derivatives and kernel differences.

For $q=e^{i\omega z}$, direct differentiation gives

$$
\begin{aligned}
h_\omega(z)&=\frac{2i\omega q(1-q^2)}{1+q^2+q^4},\\
\sup_{\operatorname{Im}z\ge Y}|h_\omega(z)|&\le\frac{40}{11}\omega e^{-\omega Y},\\
\sup_{\operatorname{Im}z,\operatorname{Im}w\ge Y}|K_\omega(z,w)|&\le\frac{40}{11}\frac{\omega}{Y}e^{-\omega Y}.
\end{aligned}
$$

Here $Y>0$ and $\omega Y\ge\log2$. Indeed $|q|\le1/2$ gives $|1+q^2+q^4|\ge11/16$ and $|1-q^2|\le5/4$; the kernel bound uses $|z-\bar w|\ge2Y$. These bounds cover all real centers and all pairs above the line, including the complete infinite divisor.

Nevertheless, for any distinct integers $n_j$, put $x_j=(2n_j+1)\pi/\omega$ and $z_j=x_j+iY$. With $r=e^{-\omega Y}$,

$$
\begin{aligned}
b&=\frac{2\omega r(1-r^2)}{1+r^2+r^4}>0,\\
h_\omega(z_j)&=-ib,\qquad K_\omega(z_j,z_k)=-bP_{jk},\\
P_{jk}&=\frac{2i}{x_j-x_k+2iY}.
\end{aligned}
$$

The matrix $P$ is strictly positive definite: $P_{jk}=2\int_0^\infty e^{itz_j}\overline{e^{itz_k}}\,dt$, and a zero Gram norm would make a finite exponential polynomial vanish identically. Its derivatives at zero through order one less than the bank size give an invertible Vandermonde system at the distinct $x_j$. Consequently arbitrarily large banks on this single line are strictly negative definite. By contrast, the lattice $x_j=2n_j\pi/\omega$ gives $h_\omega(z_j)=+ib$ and $K_\omega=+bP$: every finite bank from that entire positive-phase lattice passes. A half-period shift reverses the inertia. This lattice has a convergent Blaschke sum; it is not the non-Blaschke sampling set used in uniqueness results.

For every fixed $Y>0$ and positive absolute tolerances for both $h$ and $K$, choosing $\omega$ sufficiently large makes the single midpoint transcript $(h_\omega/2,K_\omega/2)$ admissible for both this infinite-index model and the zero-response model. The transcript respects the exact divided-difference identity, even over the whole permitted half-plane. Thus deterministic bounded noise need not permit uniform index detection in this unrestricted class. The example depends on the tolerances: each fixed member is distinguishable with sufficient precision. Its spacing $\delta$ shrinks and its weighted divisor mass is not uniformly bounded as $\omega$ grows. It contradicts neither the finite-$\kappa$ certificate with its acquired inputs nor recovery by samples approaching the real divisor; it makes no claim about independent random noise and averaging.


For an actual self-dual completed quotient, the signed canonical identity, real normalization, complete factors and real-support hypotheses must first be proved, including the required gamma and trivial factors. Positive induced channels or Dirichlet GRH do not supply these inputs. This passage proves no actual Artin pole, Artin holomorphy, general Hecke, Dedekind or Artin GRH, actual zero simplicity, or an independent RH proof. Returning to the positive paired-product class, the next question is when infinitely many exact readings determine every multiplicity.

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
