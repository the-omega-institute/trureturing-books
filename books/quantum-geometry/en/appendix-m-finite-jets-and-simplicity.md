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
