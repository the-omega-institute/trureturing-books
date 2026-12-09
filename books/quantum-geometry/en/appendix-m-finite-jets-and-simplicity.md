# Finite jets and the boundary of global simplicity {#sec-appm-finite-jets-and-simplicity}

[Nyman multiplicity sampling](appendix-m-nyman-multiplicity-sampling.md) recovers weights from sufficiently many exact readings when a multiplicity bound is given. Without a complete finite spectral bound, even preserving an arbitrarily prescribed finite bank of samples, derivatives and positive matrices permits a multiple zero far away. The following is a complete manual derivation, not separately checked in Lean. It identifies an information boundary in an analytic comparison class; the actual arithmetic function carries additional structure.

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
