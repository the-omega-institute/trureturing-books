# Pick matrices and zero localization

Finite jets leave room for remote roots. [The finite-jet comparison](appendix-m-finite-jets-and-simplicity.md) explains why exact samples and finite positivity alone cannot control global simplicity. Here we ask which extra information lets a Pick matrix decide where the zeros lie. For polynomials, degree and root mass bound what a finite matrix must see. For infinite products, the probe order and the axis in the kernel matter.

## When a complete degree bound makes finite positivity decisive {#sec-appm-complete-degree-pick}

Why can the infinite support in the finite-jet comparison make every finite kernel strictly positive despite a multiple zero? Three questions must be separated: whether the total spectral size is known, whether every zero is real, and whether each zero is simple. For real polynomials with a complete degree bound, finite positivity does decide real-rootedness. The following is a **complete manual derivation, without additional Lean verification**; the polynomial need not be even here.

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

**An infinite real spectrum rejects every finite budget.** Return to the [infinite paired product](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity) and write $a_j=u_j^{-1/2}$. At $iy$,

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

## Every pair of heights can pass while three heights fail {#sec-appm-pairwise-pick-localization}

The real-zero products in the finite-jet comparison give positive definite matrices of every order without ensuring simplicity. To use positivity in the reverse direction to localize zeros on the real axis, matrix size also matters: even exact tests at **every pair** of safe imaginary-axis heights can miss nonreal zeros. The following complete manual derivation makes no additional Lean verification claim. Here we temporarily enlarge the comparison class to real-even entire functions allowing nonreal zeros.

For $a,b>0$, define the normalized quartic and its readings by

$$
\begin{aligned}
Q(z)&=\frac{((z-a)^2+b^2)((z+a)^2+b^2)}{(a^2+b^2)^2},&
h&=-Q'/Q,\\
c&=a^2-b^2,& k&=4a^2b^2,\\
D(y)&=(y^2+c)^2+k,&
d(y)&=\frac{\operatorname{Im}h(iy)}y
=\frac{4(y^2+c)}{D(y)}.
\end{aligned}
$$

$Q(0)=1$, and its four zeros $\pm a\pm ib$ are nonreal and simple. Take distinct imaginary-axis probes only at $y_i>b$, using the matrix relative to the **original real axis**,

$$
P_{ij}=\frac{h(iy_i)-\overline{h(iy_j)}}{i(y_i+y_j)}
=\frac{y_i d(y_i)+y_j d(y_j)}{y_i+y_j}.
$$

The denominator remains $y_i+y_j$, without shifting the origin to the strip boundary. This family has a sharp threshold: all distinct two-height matrices are positive semidefinite if and only if $a\ge2b$. In that range they are all positive definite, whereas **every** distinct three-height matrix has exactly two positive eigenvalues and one negative eigenvalue. The quantifiers concern imaginary-axis probes throughout $y>b$, not arbitrary complex nodes or a different lower cutoff.

**The exact two-height threshold.** Expanding the numerator of $Q$ gives $z^4-2cz^2+(a^2+b^2)^2$; differentiation gives $h(iy)=iyd(y)$. Since $y^2+c>a^2>0$, every one-height reading is positive. A general two-height matrix satisfies

$$
\det P_2=-\frac{(d(x)-d(y))(x^2d(x)-y^2d(y))}{(x+y)^2}.
$$

Put $A=(x^2+c)(y^2+c)$. Substitution and separate common-denominator factorizations of the two differences give

$$
\det P_2=
\frac{16(x-y)^2(A-k)\{cA+k(x^2+y^2+c)\}}
{D(x)^2D(y)^2}.
$$

If $a\ge2b$, then $c>0$, $A>a^4\ge k$, and the second bracket is positive, so distinct heights give a positive definite matrix. Conversely, if $0<a<2b$, let $x,y$ approach $b$ from above. The two sign-determining factors tend respectively to

$$
\begin{aligned}
A-k&\longrightarrow a^2(a^2-4b^2)<0,\\
cA+k(x^2+y^2+c)&\longrightarrow
a^2(a^4+3a^2b^2+4b^4)>0.
\end{aligned}
$$

Continuity retains these signs in a neighborhood. Choose distinct $x,y>b$ there to obtain a negative determinant. Although $(x-y)^2=0$ at the limiting coincident pair, the sign at nearby distinct probes is strictly negative. This also proves that equality $a=2b$ belongs to the positive definite regime.

**A negative direction at three heights.** Write

$$
V=\prod_{i<j}(y_j-y_i),\quad S=\sum_i y_i^2,\quad
E=\sum_{i<j}y_i^2y_j^2,\quad T=\prod_i y_i^2.
$$

The exact identity is

$$
\det P_3=-\frac{64kV^2\{(c^2+k)(c^2-k+cS+E)+cT\}}
{\prod_{i=1}^3D(y_i)^2}.
$$

To verify it, put $v(y)=(1,y,y^2,y^3)^T$ and

$$
M=\begin{pmatrix}
c(c^2+k)&0&c^2+k&0\\
0&c^2-k&0&c\\
c^2+k&0&c&0\\
0&c&0&1
\end{pmatrix}.
$$

Multiplication by $x+y$ and expansion give $P(x,y)=4v(x)^TMv(y)/(D(x)D(y))$. Let $W$ have rows $v(y_i)^T$, and let $e_1,e_2,e_3$ be the elementary symmetric polynomials in the three heights. The signed maximal minors of $W$ are $V$ times the coefficients of $\prod_i(t-y_i)$, up to one common sign. The Cauchy–Binet expansion therefore gives

$$
\begin{aligned}
q&=(-e_3,e_2,-e_1,1)^T,\\
\det(WMW^T)&=V^2q^T\operatorname{adj}(M)q,\\
q^T\operatorname{adj}(M)q
&=k(c^2+k)\{k-(e_2-c)^2-ce_1^2+2e_1e_3\}-kce_3^2\\
&=-k\{(c^2+k)(c^2-k+cS+E)+cT\}.
\end{aligned}
$$

The penultimate line follows from the even-coordinate and odd-coordinate $2\times2$ blocks of $M$, whose determinants are $-k(c^2+k)$ and $-k$. For the last line use $S=e_1^2-2e_2$, $E=e_2^2-2e_1e_3$, and $T=e_3^2$. Restoring the three factors $4/D(y_i)^2$ gives the stated determinant.

When $a\ge2b$, we have $c>0$ and $y_i^2>b^2$, so

$$
c^2-k+cS+E>
c^2-k+3cb^2+3b^4
=a^4-3a^2b^2+b^4\ge5b^4>0.
$$

For the last step put $u=a^2/b^2\ge4$ and use $u^2-3u+1-5=(u-4)(u+1)\ge0$. All remaining factors are positive, and distinct heights give $V\ne0$, hence $\det P_3<0$. Its leading two-height block is positive definite and its Schur complement is negative, proving inertia exactly $(2,1)$. The first failing matrix size in this family is three.

**One counterexample with an infinite real spectrum.** At $a=2,b=1$ and heights $2,3,4$, direct substitution gives

$$
\begin{aligned}
P&=\begin{pmatrix}
28/65&229/650&524/1885\\
229/650&3/10&919/3770\\
524/1885&919/3770&76/377
\end{pmatrix},\\
\det P&=-\frac{3024}{1154798125},\\
w&=(30455,-86640,62611)^T,&
w^TPw&=-\frac{26115264}{13}=-\gamma<0.
\end{aligned}
$$

For $R>0$, let $H_R(z)=\prod_{n\ge0}(1-z^2/(R2^n)^2)$. Its inverse-square sum is $4/(3R^2)$, so the product converges locally uniformly and has infinitely many distinct simple real zero pairs. The imaginary-axis kernel of one real pair $\pm t$ is

$$
K_t(ix,iy)=\frac{2(t^2+xy)}{(t^2+x^2)(t^2+y^2)}.
$$

This is the positive semidefinite Gram kernel of the two real-root features. Each feature has modulus at most $1/t$, so each entry has absolute value at most $2/t^2$. The paired logarithmic-derivative series converges locally off the divisor and gives kernel additivity. Thus all two-height matrices for $F=QH_R$ remain positive definite, while every added kernel entry has absolute value at most $8/(3R^2)$. At the chosen triple,

$$
w^TP_Fw\le-\gamma+\frac{8\lVert w\rVert_1^2}{3R^2}.
$$

At $R=400$ the added upper bound is $2691187203/5000<26115264/13$, so this fixed triple still has a negative direction. This one normalized real-even entire function has only simple zeros in $|\operatorname{Im}z|\le1$ yet passes every two-height test. An arbitrary real-spectrum factor may mask a negative direction; only the chosen triple is retained, without transferring the quartic's every-triple assertion to the product.

The explicit dyadic product $H_R$ has order zero: split $\sum_n\log(1+r^2/(R2^n)^2)$ at $2^n\le r/R$. There are $O(\log(e+r/R))$ terms each at most $O(\log(e+r/R))$, followed by a bounded geometric tail, giving an $O(\log^2(e+r/R))$ bound for the logarithmic maximum modulus. Alternatively, take a sufficiently remote tail of [the order-one product $F_*$](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-arithmetic-boundary). Then $2\sum_{t>R}m_t/t^2\to0$ retains the same negative vector. Removing finitely many real pairs and adding the quartet changes the count by only $O_R(1)$, preserving its order-one growth and existing counting main term. This preserves neither an Euler product, an arithmetic explicit formula, nor identity with the same $\Xi$ function. The example identifies the matrix quantifiers needed for localization; it neither challenges the established classical RH and Dirichlet GRH proofs nor decides actual zero simplicity or general Hecke, Dedekind, or Artin GRH.

## Why all-order positivity high above the zeros must retain the original axis {#sec-appm-original-axis-pick-localization}

The [infinite-sampling argument](appendix-m-finite-jets-and-simplicity.md#sec-appm-infinite-pick-uniqueness) compares exact readings of two functions already known to have real zeros. Now allow nonreal zeros, but confine the complete divisor to a known horizontal strip. Can samples above that strip decide whether every zero is real? The following is a **complete manual derivation, without additional Lean verification**; finite interpolation and bounded-holomorphic uniqueness are classical tools.

Consider the complete normalized paired product

$$
F(z)=\prod_j(1-z^2/a_j^2)^{m_j},\qquad
a_j\ne0,\quad m_j\in\mathbb Z_{\ge1},\quad
\sum_j\frac{m_j}{|a_j|^2}<\infty,\qquad
|\operatorname{Im}a_j|\le b.
$$

Assume $b\ge0$, at least one factor, distinct zero pairs $\{a_j,-a_j\}$, and a complete divisor invariant under conjugation, including multiplicities. Finite products are allowed; no extra zero-free exponential factor is included. Summability gives locally uniform convergence, a real even entire function and $F(0)=1$. Put $h=-F'/F$. It is meromorphic in the upper half-plane, with residue $-m$ at a zero of multiplicity $m$; its paired logarithmic-derivative series converges locally uniformly off the divisor.

Write $H_\eta=\{z:\operatorname{Im}z>\eta\}$. If $y>b$, every zero $\lambda$ satisfies

$$
\operatorname{Im}\frac1{\lambda-z}
=\frac{y-\operatorname{Im}\lambda}{|\lambda-z|^2}>0,
\qquad z=x+iy.
$$

Thus $h:H_b\to H_0$ is holomorphic; this is a mapping property on the entire safe half-plane. Real-even symmetry also gives $h(iy)=iyd(y)$, where $d(y)=\operatorname{Im}h(iy)/y>0$.

Fix $\eta\ge b$ and distinct heights $y_n>\eta$. Put $t_n=y_n-\eta$ and assume $\sum_n t_n/(1+t_n^2)=\infty$, for example $y_n=\eta+n$. Keep the denominator anchored to the **original real axis**, and define

$$
P_N(j,k)=\frac{h(iy_j)-\overline{h(iy_k)}}{i(y_j+y_k)}
=\frac{y_jd(y_j)+y_kd(y_k)}{y_j+y_k},\qquad 1\le j,k\le N.
$$

Then every zero of $F$ is real if and only if $P_N$ is positive semidefinite for every $N$. One exact real diagonal reading at each height supplies the whole matrix; a general non-even function does not permit this recovery of the complex value. The requirement covers **every finite order**, with no degree bound, finite total mass or simplicity assumption.

**Finite interpolation, including singular semidefinite matrices.** For distinct unit-disk nodes $\alpha_j$ and unit-disk targets $\beta_j$, put

$$
T_{jk}=\frac{1-\beta_j\overline{\beta_k}}
{1-\alpha_j\overline{\alpha_k}},\qquad
\theta_c(v)=\frac{v-c}{1-\bar c v}.
$$

If $T$ is positive definite, set $A_j=\theta_{\alpha_1}(\alpha_j)$ and $B_j=\theta_{\beta_1}(\beta_j)$. The transformed Pick matrix is $DTD^*$, where $D_j=\sqrt{(1-|\beta_1|^2)/(1-|\alpha_1|^2)}(1-\overline{\alpha_1}\alpha_j)/(1-\overline{\beta_1}\beta_j)$; its first row and column are one. For $j\ge2$ set $c_j=B_j/A_j$. The Schur complement of the first entry is

$$
A_j\overline{A_k}\,
\frac{1-c_j\overline{c_k}}{1-A_j\overline{A_k}}.
$$

The reduced Pick matrix is therefore positive definite, and its diagonal gives $|c_j|<1$. Inductively construct a disk-valued holomorphic $g$ with $g(A_j)=c_j$, then take $f(v)=\theta_{\beta_1}^{-1}(\theta_{\alpha_1}(v)g(\theta_{\alpha_1}(v)))$. It interpolates all original data; one node uses a constant function.

If $T$ is only positive semidefinite, replace the targets by $r\beta_j$, $0<r<1$. The new matrix is

$$
T_r=r^2T+(1-r^2)S,\qquad
S_{jk}=\frac1{1-\alpha_j\overline{\alpha_k}}.
$$

$S$ is positive definite: expand its quadratic form into squared power moments; the first $N$ moments and the Vandermonde determinant at distinct nodes already exclude a nonzero null vector. Construct $f_r$ and let $r\uparrow1$. Taylor coefficients of bounded disk functions have absolute value at most one. A diagonal subsequence makes each coefficient converge, and geometric tail bounds give uniform convergence on compact subdisks. The limit matches every target; its first value is strictly inside the disk, so the maximum principle excludes a boundary-valued constant limit. This proves disk-valued interpolation also for singular banks.

For half-plane nodes $z_j$ and targets $w_j\in H_0$, take $\alpha_j=(z_j-i)/(z_j+i)$ and $\beta_j=(w_j-i)/(w_j+i)$. The disk and half-plane matrices are congruent through nonzero diagonal entries $(z_j+i)/(w_j+i)$. Thus every semidefinite $P_N$ has a holomorphic interpolant $q_N:H_0\to H_0$.

**One extension from all finite interpolants.** First map the source domain $H_0$ conformally to the unit disk, then apply the same coefficient compactness argument to $(q_N-i)/(q_N+i)$ along a subsequence with $N\to\infty$. Their fixed interior-disk value at $iy_1$ keeps the limit strictly disk-valued. The inverse Cayley transform gives $q:H_0\to H_0$ matching every $h(iy_n)$. Compatibility of the finite interpolants must be obtained this way, rather than assumed.

On $H_\eta$, both $B_h=(h-i)/(h+i)$ and $B_q=(q-i)/(q+i)$ are bounded by one. The finite Blaschke division proved in the infinite-sampling argument, in shifted coordinates $\zeta=z-i\eta$, gives

$$
|B_h(z)-B_q(z)|\le2\prod_{n=1}^N
\left|\frac{\zeta-it_n}{\zeta+it_n}\right|.
$$

The estimate from the infinite-sampling argument and $\sum_n t_n/(1+t_n^2)=\infty$ force the right side to zero. Hence $h=q$ on $H_\eta$, and the meromorphic identity theorem extends equality to connected $H_0$. Thus $h$ has no upper-half-plane pole. A nonreal zero of $F$, together with conjugation symmetry, would give an upper-half-plane zero. The local factorization $F(z)=(z-\lambda)^mG(z)$, $G(\lambda)\ne0$, gives a genuine pole $h=-m/(z-\lambda)-G'/G$, a contradiction. Conversely, the absolutely convergent real-support Gram expansion above makes every $P_N$ semidefinite. With infinite distinct real support they are even strictly positive definite, while positive integer multiplicities need not equal one.

The safe mapping condition cannot be replaced by positive imaginary parts only at the nodes. For $\eta=1$, the function $h_{\mathrm{bad}}(z)=z+\sinh(\pi z)/(z-i/2)$ is holomorphic on $H_1$ and satisfies $h_{\mathrm{bad}}(iy_n)=iy_n$ at every $y_n=1+n$. Every original-axis matrix is the all-ones matrix. Yet it has a genuine pole at $i/2$, so it does not map all of $H_1$ into $H_0$. This is a negative control among general meromorphic functions, not a counterexample in the stated canonical-product class.

**Moving the denominator loses the information being tested.** If instead one uses

$$
P_N^\eta(j,k)=\frac{h(iy_j)-\overline{h(iy_k)}}
{i(y_j+y_k-2\eta)},
$$

all orders are semidefinite whether the strip's zeros are real or not. Here is a direct proof. For one zero put $g_\lambda(z)=1/(\lambda-z)$ and $\delta=\eta-\operatorname{Im}\lambda\ge0$, with $\zeta=z-i\eta$ and $\omega=w-i\eta$. Its shifted kernel is

$$
\frac{g_\lambda(z)-\overline{g_\lambda(w)}}
{z-\bar w-2i\eta}
=g_\lambda(z)\overline{g_\lambda(w)}
\left(1+\frac{2\delta i}{\zeta-\bar\omega}\right),\qquad
\frac{i}{\zeta-\bar\omega}
=\int_0^\infty e^{i\zeta t}\overline{e^{i\omega t}}\,dt.
$$

This is a sum of a constant-feature Gram kernel and a nonnegative integral-feature Gram kernel. Sum with multiplicities over the complete divisor; the fixed strip bound and inverse-square summability give absolute convergence. Every shifted order therefore passes automatically and cannot establish localization to the original real axis.

Even with the original denominator, **all high scalar diagonals are insufficient**. Take $0<b<\eta$ and $F(z)=1+z^2/b^2$, with zeros $\pm ib$. At every $z=x+iy$ with $y>b$,

$$
\frac{\operatorname{Im}h(z)}y
=\frac{2(x^2+y^2-b^2)}{|z^2+b^2|^2}>0,\qquad
\det P_2=-\frac{4b^2(y_1-y_2)^2}
{(y_1^2-b^2)^2(y_2^2-b^2)^2}<0
\quad(y_1\ne y_2).
$$

The relational two-point test detects nonreal roots missed by every scalar test. With the same $0<b<\eta$, no prescribed finite matrix can replace the all-order quantifier. Fix a base $H$ with infinite distinct real support and distinct nodes $z_1,\ldots,z_q\in H_\eta$. Its corresponding matrix has minimum eigenvalue $\delta_*>0$. Multiply by a remote quartet factor

$$
Q_{R,b}(z)=\frac{((z-R)^2+b^2)((z+R)^2+b^2)}{(R^2+b^2)^2},
\qquad F_R=H Q_{R,b}.
$$

It has nonreal zeros at $\pm R\pm ib$. If $S=\max_j|z_j|$ and $R>2(S+b)$, conjugate reindexing expresses the original-axis kernel perturbation as four terms, each bounded by $4/R^2$. Its matrix operator norm is at most $16q/R^2$. Choosing also $16q/R^2<\delta_*$ keeps the prescribed matrix strictly positive definite. All high scalar diagonals remain positive as well: the quartet factor is the product of two translated two-root factors, to which the displayed scalar formula applies. Each finite prefix admits such a counterexample; each fixed nonreal function eventually has a failing prefix on the chosen infinite sequence. These quantifiers cannot be interchanged.

The criterion localizes zeros while permitting repeated real zeros. For actual $\Xi$, one must supply the complete canonical product, zero strip and response identity in the same coordinate, then independently acquire every original-axis matrix inequality; the criterion does not acquire arithmetic positivity. Deriving these inequalities from the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) is a valid consequence, but supplies no independent proof and settles neither simplicity nor general Hecke, Dedekind or Artin GRH. We now return to this page's original **real-zero paired-product class** to examine the different information boundary created by error in the readings.
