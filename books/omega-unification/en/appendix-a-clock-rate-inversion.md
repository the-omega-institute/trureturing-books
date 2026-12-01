# Recovering Clock Rates from Arrival Proper Time

These inversions use the static lapse model on the minimal arc body.

## How far apart can clock-rate distributions be when the speed sweep has measurement error? {#ou-lapse-speed-noise}

`ARGUED` Fix the two equal-length Clairaut routes $\Gamma_1,\Gamma_2$ of G.10. Let $s$ denote arclength in the actual spatial metric $g_B$ and $L$ their common length. In the static metric $g=-c^2n^2dt^2+g_B$, $c$ is the speed of light and $n$ is a smooth lapse shared by the routes. Fix clock-rate bounds $0<m<M$ and require $m\le n\le M$. Along route $i$, the measure $\mu_i=(n\circ\Gamma_i)_*ds$ assigns to each set $E$ of clock rates the length of the route on which the rate lies in $E$. On each run, hold the coordinate speed $v=ds/dt$ constant and let $\tau_i(v)$ be the total proper time on the carried clock at arrival. Substituting $dt=ds/v$ gives the scan reading

$$
v\tau_i(v)=\int_{[m,M]}\sqrt{\lambda^2-z}\,d\mu_i(\lambda),
\qquad z=(v/c)^2,\quad 0<v<cm.
$$

Fix a common arclength interval of length $B>0$ inside the regular band where the angular tracks are disjoint. Fix a speed cap $0<v_*<cm$ and put $q=(v_*/(cm))^2<1$. [Constant-speed sweeps and clock-rate distributions in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

For an integer $K\ge0$, take $\lambda_j=m+j\Delta$ for $0\le j\le K+2$, with $\Delta=(M-m)/(K+2)$. The row of ones and the rows $(\lambda_j^{1-2k})_j$ for $0\le k\le K$ give $K+2$ rows and $K+3$ columns, hence a nonzero real null vector $d$. The first row balances its positive and negative parts. Scale $d=d^+-d^-$ so that $\sum_j d_j^+=\sum_j d_j^-=1$.

Put $A=B/4$. Give plateau $j$ lengths $b_j+A d_j^+$ and $b_j+A d_j^-$ on the respective routes. The common lengths $b_j>0$ and two common end collars at rate $m$ together occupy $B/4$. Ascend from $m$ to $M$ in steps of arclength $B/[4(K+2)]$ each, then return from $M$ to $m$ over $B/4$. Each profile thus occupies exactly $B$.

Rescale the same smooth monotone shape $\theta:[0,1]\to[0,1]$, rising from $0$ to $1$ with flat ends, for every transition. Each rise has height $\Delta$ and the single return has height $M-m$, so both have absolute arclength derivative at most $4(M-m)\|\theta'\|_\infty/B$. Use the smooth extension of G.10. Write $h_i(s)$ for the two clock-rate profiles and set both equal to $m$ outside the chosen interval. In the regular band, arclength on both routes is the same smooth function $s(u)$ of the meridian coordinate $u$. Let $\omega$ denote angular position and take the fixed angular cutoffs $0\le\chi_i\le1$ with disjoint supports, each equal to $1$ on its own track. Set $n_K=m+\sum_{i=1}^2\chi_i(\omega)[h_i(s(u))-m]$ there and $n_K=m$ outside the band. This gives one smooth field $m\le n_K\le M$ shared by both routes for each $K$. Since $s(u)$ and the cutoffs have bounded derivatives on the fixed regular band, $\|\nabla_{g_B}n_K\|_\infty$ is bounded independently of $K$.

The transitions, common plateau lengths and collars cancel from the difference, giving $\mu_1-\mu_2=A\sum_j d_j\delta_{\lambda_j}$. Compare the probability measures $\mu_i/L$ in the Wasserstein distance $W_1$ with cost $|\lambda-\lambda'|$. Distance to the set $\{\lambda_j:d_j>0\}$ is $1$-Lipschitz. It vanishes on the positive part of the difference and is at least $\Delta$ on the negative part. The absolute difference of its integrals therefore gives $W_1(\mu_1/L,\mu_2/L)\ge A\Delta/L$.

The moment rows cancel the integrated Taylor terms for $0\le k\le K$. Write $R_K(\lambda,z)$ for the remaining tail of $\lambda\sqrt{1-z/\lambda^2}$. All nonconstant coefficients of $\sqrt{1-x}$ are negative, and letting $x\uparrow1$ shows that their magnitudes sum to $1$. Thus for every $0<v\le v_*$,

$$
0\le -R_K(\lambda,z)\le\lambda(z/\lambda^2)^{K+1}\le m q^{K+1}.
$$

The positive and negative parts each have mass $A$, so both tail integrals lie in $[-Amq^{K+1},0]$. Hence the scan discrepancy satisfies $D_K=\sup_{0<v\le v_*}|v\tau_1(v)-v\tau_2(v)|\le Amq^{K+1}$.

At absolute error radius $Amq^{K+1}/2$, the pointwise midpoint of the scans is compatible with both distributions. By the triangle inequality, any reconstruction from this midpoint has $W_1$ error at least $A\Delta/(2L)$ for one of them.

The distribution gap has a lower bound proportional to $1/(K+2)$, while the upper bound on $D_K^\alpha$ decays exponentially for every $\alpha>0$. Even with the common spatial gradient bound, no finite $C$ gives a uniform Hölder estimate $W_1(\mu_1/L,\mu_2/L)\le C D_K^\alpha$ on this class, including the Lipschitz case $\alpha=1$.

## How accurately does a fixed subcritical speed window determine the clock-rate distribution? {#ou-lapse-speed-log-stability}

`ARGUED` Traverse each route of length $L$ at constant coordinate speed $v$ in the static metric above. For $P_i=\mu_i/L$, the probability $P_i(E)$ is the fraction of arclength spent at rates in $E$. Fix $0<m<M$ and a window $I=[z_0,z_1]$ with $0\le z_0<z_1<m^2$. Dividing the arrival readings throughout the window by the route length gives

$$
s_i(z)=\frac{v\tau_i(v)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z}\,dP_i(\lambda),
\qquad z=(v/c)^2,\qquad \delta=\sup_{z\in I}|s_1(z)-s_2(z)|.
$$

If the window includes zero, $s_i(0)$ is the limit from positive speeds. Take $C_0=2M$. For all sufficiently small $\delta>0$, a constant $C$ depending only on the lapse bounds and the window gives

$$
W_1(P_1,P_2)\le \frac{C}{\log(C_0/\delta)}.
$$

At $\delta=0$ the distributions coincide. The estimate holds for any two probability measures on $[m,M]$. Reversing a lapse profile preserves the fraction of arclength spent at every rate and hence every arrival reading. The two clocks can still accumulate different proper times partway along the routes. [Equal rate distributions in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

First put $t=z-z_0$ and push both measures forward by $\lambda'=\sqrt{\lambda^2-z_0}$. The kernel becomes $\sqrt{(\lambda')^2-t}$ on $[0,z_1-z_0]$, with lapse bounds $\sqrt{m^2-z_0}$ and $\sqrt{M^2-z_0}$. The return map $r\mapsto\sqrt{r^2+z_0}$ has derivative at most one, so taking any coupling back to the original rates can only decrease its cost. In the proof let $m,M,z_1$ denote the translated bounds and window width, keeping the original $C_0$. Write $\eta=\delta/C_0$.

**From the real interval to a complex disk.** Set $F=s_1-s_2$, $R=m^2/2$ and $b=\min(z_1,m^2/16)>0$. On $|z|<m^2$ the square-root branch positive at zero has a power series that converges uniformly in $\lambda$ on each compact subdisk. Thus $F$ is analytic, with $|F(z)|\le2\sqrt{M^2+R}$ on $|z|\le R$. Interpolate $F$ by the Lagrange polynomial $p_N$ at $x_j=jb/N$ for $0\le j\le N$, $N\ge1$. For $|z|\le b$ each numerator factor in the cardinal polynomial $\ell_j$ has magnitude at most $2b$, and its denominator has magnitude $(b/N)^N j!(N-j)!$. Since $N!\ge(N/e)^N$,

$$
\sum_{j=0}^N|\ell_j(z)|\le (2N)^N\sum_{j=0}^N\frac{1}{j!(N-j)!}
=\frac{(4N)^N}{N!}\le(4e)^N,\qquad |p_N(z)|\le\delta(4e)^N.
$$

The contour formula for the interpolation remainder gives

$$
F(z)-p_N(z)=\frac{1}{2\pi i}\oint_{|\zeta|=R}
\frac{F(\zeta)}{\zeta-z}\prod_{j=0}^N\frac{z-x_j}{\zeta-x_j}\,d\zeta .
$$

Each numerator factor has magnitude at most $2b$, each denominator factor has magnitude at least $R-b$, and $|\zeta-z|\ge R-b$. The remainder is therefore bounded by $C\rho^{N+1}$ with $\rho=2b/(R-b)\le2/7$. Take $N=\lfloor\log(1/\eta)/(2\log(4e))\rfloor$. The interpolant is bounded by $C_0\eta^{1/2}$. With $\gamma=\min\{1/2,\log(1/\rho)/(2\log(4e))\}>0$ this gives $\sup_{|z|\le b}|F(z)|\le C\eta^\gamma$, a constant times $\delta^\gamma$.

**From Taylor coefficients to transport distance.** Put $x=\lambda^{-2}$, $J=[M^{-2},m^{-2}]$ and $\nu=(\lambda\mapsto\lambda^{-2})_*(\lambda\,d(P_1-P_2))$. The coefficient of $z^k$ in $F$ is $(-1)^k\binom{1/2}{k}\int_J x^k\,d\nu$. The binomial magnitudes start at $1$, with first ratio $1/2$ and subsequent ratios $(k-1/2)/(k+1)\ge1/4$ for $k\ge1$. The $k$th magnitude is thus at least $4^{-k}$. Cauchy's estimate at radius $b$ gives

$$
\left|\int_J x^k\,d\nu\right|\le C\eta^\gamma(4/b)^k,\qquad k\ge0.
$$

Take a $1$-Lipschitz test $h$ and subtract a constant so that $h(m)=0$. Then $g(x)=\sqrt{x}\,h(x^{-1/2})$ satisfies $\int h\,d(P_1-P_2)=\int_J g\,d\nu$. Both the sup norm and the Lipschitz constant of $g$ are bounded independently of $h$, since $|h|\le M-m$ and $\sqrt{x}$ and $x^{-1/2}$ have bounded derivatives on $J$. Let $u:J\to[-1,1]$ be the increasing affine bijection and write $u(x)=\cos\theta$. Convolving the resulting even periodic function with the normalized even Jackson kernel of degree at most $K$ gives a cosine polynomial, hence a polynomial $p$ in $x$. The convolution error is bounded by the Lipschitz constant in $\theta$ times the first absolute moment of the kernel, giving $\|g-p\|_{\infty,J}\le C/K$. [First absolute moment of the Jackson kernel in §3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Write $p(x)=\sum_{j=0}^K p_jx^j=\sum_{k=0}^K a_k T_k(u(x))$. Cosine orthogonality gives $|a_k|\le2\|p\|_{\infty,J}\le C$. With $t=\max(1,4/b)$, use the weighted monomial norm $\|p\|_t=\sum_j|p_j|t^j$. Convolution of coefficients gives $\|pq\|_t\le\|p\|_t\|q\|_t$. Put $D=\|u\|_t$ and $A=2D+1>1$. Starting from $T_0=1,T_1=u$, the recurrence $T_{k+1}=2uT_k-T_{k-1}$ gives $\|T_k(u)\|_t\le A^k$ by induction, since $2D+A^{-1}\le A$. Summing the geometric series bounds $\sum_j|p_j|t^j$ by $CA^K$.

Use $\|\nu\|_{\rm TV}\le2M$ to bound the integral of $g-p$, and the moment estimates to bound the integral of $p$. Taking the supremum over $h$ in the dual formula for $W_1$ gives

$$
W_1(P_1,P_2)\le C/K+C\eta^\gamma A^K.
$$

Taking $K=\lfloor\gamma\log(1/\eta)/(2\log A)\rfloor$ bounds the second term by $C\eta^{\gamma/2}$ and yields the stated logarithmic estimate. If $\delta=0$, the analytic function $F$ vanishes on the interval, so all its Taylor coefficients vanish. Every polynomial then integrates to zero against $\nu$, and letting $K\to\infty$ gives $W_1=0$.

Return to the original lapse bounds and window. Suppose the raw readings $v\tau(v)$ have deterministic error at most $\varepsilon$ throughout the window. Divide the data by $L$. Probability measures on $[m,M]$ form a weakly compact set, and joint continuity of the kernel on the compact rectangle of rates and scan parameters makes weak convergence imply uniform convergence of scans. Some probability measure therefore has a scan nearest to the data in sup norm. The true scan is within $\varepsilon/L$ of the data, so the nearest scan and the true scan differ by $\delta\le2\varepsilon/L$.

Take $v_*=c\sqrt{z_1}$ and $q=z_1/m^2<1$ in the smooth route examples above. Restricting their scans to $[z_0,z_1]$ keeps the raw discrepancy at most $C_1q^{k+1}$ and the distribution gap at least $c_1/(k+2)$. Choose the least nonnegative $k$ with $C_1q^{k+1}\le2\varepsilon$. The pointwise mean of the two scans is compatible with both distributions, so the recovery error for one of them is at least $c_1/[2(k+2)]$. As $\varepsilon$ tends to zero, $k$ grows proportionally to $\log(C_1/(2\varepsilon))$. Thus for fixed lapse bounds, route length and a fixed subcritical window of positive width, the optimal worst-case $W_1$ error for deterministic continuum readings has reciprocal-logarithmic order. [Lower-bound examples for the speed sweep](#ou-lapse-speed-noise)

## How many speeds determine a distribution on at most $r$ clock rates? {#ou-lapse-finite-speed-sparse-rates}

`ARGUED` Fix an integer $r\ge1$, lapse bounds $0<m<M$ and a known route length $L>0$. Let the arclength distribution $\mu$ have total mass $L$, with $P=\mu/L$ supported on at most $r$ unknown rates in $[m,M]$. At any $2r-1$ distinct constant coordinate speeds $0<v_j<cm$, the exact Clairaut arrival readings $v_j\tau(v_j)$ determine the support and weights of $P$. The length supplies the normalization $\int 1\,dP=1$, and each speed supplies one equation

$$
\frac{v_j\tau(v_j)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z_j}\,dP(\lambda),\qquad z_j=(v_j/c)^2.
$$

Set $x=\lambda^2$, $f_0=1$ and $f_j(x)=\sqrt{x-z_j}$. On $x>\max_j z_j$, form the Wronskian of each prefix with functions in columns. Expand along the constant column. Factor the nonzero falling factorial $a_\ell=\prod_{h=0}^{\ell-1}(1/2-h)$ from derivative row $\ell$ and $(x-z_j)^{-1/2}$ from column $j$. With $t_j=(x-z_j)^{-1}$ the remaining entries are $t_j^{\ell-1}$, giving

$$
W(f_0,\ldots,f_k)=
\left(\prod_{\ell=1}^k a_\ell\right)\left(\prod_{j=1}^k(x-z_j)^{-1/2}\right)
\prod_{1\le i<j\le k}(t_j-t_i)\ne0 .
$$

Here $W(f_0)=1$, and the Vandermonde product is nonzero because the $z_j$ are distinct. By the Rolle argument of Chapter 10, a nontrivial combination of the first $s$ functions has at most $s-1$ distinct zeros. At each step divide the functions by the first and differentiate. Division preserves nonvanishing of the leading Wronskians, and expansion along the normalized constant column gives the corresponding Wronskians of the derivatives of the remaining functions. Rolle's theorem then gives the zero count by induction. [Finite mixtures in §10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)

Suppose two candidates give the same readings. Push their difference forward by $\lambda\mapsto x$. A nonzero difference has $s\le2r$ support nodes $x_i$. The first $s$ equations, including the mass row, have an invertible matrix $(f_j(x_i))_{0\le j<s,\,1\le i\le s}$. A row dependence would give a nontrivial combination vanishing at all $s$ nodes. Hence every weight of the difference is zero, a contradiction.

For sharpness, fix any $2r-2$ distinct positive subcritical speeds and any levels $m<\lambda_1<\cdots<\lambda_{2r}<M$. Evaluate the mass row and all probe rows at $x_i=\lambda_i^2$. Let $D_i$ be the determinant after deleting column $i$. Each $D_i$ evaluates the same continuous determinant on an increasing $(2r-1)$-tuple. The zero count makes this determinant nonzero throughout the connected domain of ordered tuples, so all $D_i$ have the same sign. Cofactor expansion gives a null vector $d_i=(-1)^iD_i$ with alternating signs and $r$ nodes of each sign. The mass row balances its positive and negative parts. Normalizing each part on the corresponding rates $\lambda_i$ gives two probabilities with disjoint $r$-point supports and identical readings. For $r=1$ only the mass row remains, which any two distinct point masses satisfy.

One smooth lapse field realizes these plateau distributions on the disjoint tracks of G.10. Both profiles start at $m$, visit all $\lambda_i$ in order and return to $m$, using identical smooth transitions of fixed arclength with all derivatives zero at the ends. Reserve the same total plateau length $A>0$ on each track and allocate it in proportion to its weights, allowing zero length at unused levels. Translating a transition in arclength preserves its distribution. Set the lapse to $m$ on the rest of each route. The angular cutoffs of G.10 extend both profiles to one field, with full arclength distributions $\mu_i=\beta+A P_i$ for the common background $\beta$ from transitions and the rest of the route. Subtracting the known contribution of $\beta$ from each reading and dividing by $A$ gives the finite-support problem above. A nonconstant continuous transition traverses an interval of rates and spends positive arclength in every open subinterval. The probe count concerns exact readings. The preceding logarithmic error bound concerns noisy readings across a continuous speed window. [Shared lapse construction in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

## How accurately do finitely many speeds resolve nearly coincident clock rates? {#ou-lapse-sparse-speed-noise}

`ARGUED` Fix lapse bounds $0<m<M$, an integer $r\ge1$ and $n=2r-1$ distinct constant coordinate speeds $0<v_i<cm$. Let $P,Q$ be probability laws on $[m,M]$, each supported on at most $r$ rates. With the known route length $L>0$, write the normalized proper-time readings and their largest discrepancy as

$$
S_i(P)=\frac{v_i\tau_P(v_i)}{L}=\int\sqrt{\lambda^2-z_i}\,dP(\lambda),
\qquad z_i=(v_i/c)^2,\qquad \delta=\max_{1\le i\le n}|S_i(P)-S_i(Q)|.
$$

Then $W_1(P,Q)\le C\delta^{1/n}$. The constant depends only on $m,M,r$ and the fixed $z_i$. The bound holds for arbitrarily close rates and arbitrarily small weights. If each normalized reading has deterministic error at most $\varepsilon$, the optimal worst-case $W_1$ recovery error is $\Theta(\varepsilon^{1/n})$ as $\varepsilon\downarrow0$.

**An upper bound through collisions.** Set $I=[m^2,M^2]$ and push $P-Q$ forward by $x=\lambda^2$ to obtain $\nu$. Equal masses allow us to set $u(m)=0$ for each $1$-Lipschitz test function $u$ in the dual formula for $W_1$. Extend $g(x)=u(\sqrt{x})$ from $I$ to the real line by its endpoint values. Then $\|g\|_\infty\le M-m$ and $\operatorname{Lip}(g)\le1/(2m)$. Choose a smooth nonnegative function $\rho$ supported on $[-1,1]$ with integral one. Put $g_\eta=g*\rho_\eta$, where $\rho_\eta(t)=\eta^{-1}\rho(t/\eta)$ and $0<\eta\le1$. The convolution averages values within distance $\eta$, so $\|g-g_\eta\|_\infty\le C\eta$. For $k\ge1$, the identity $\int\rho_\eta^{(k)}=0$ lets us replace $g(x-t)$ by $g(x-t)-g(x)$ in the derivative integral. The Lipschitz bound gives $\|g_\eta^{(k)}\|_\infty\le C_k\eta^{1-k}$.

If $\nu\ne0$, order its $s\le 2r$ support nodes as $x_1<\cdots<x_s$. Use the first $s$ functions from the preceding subsection, $f_0=1$ and $f_j(x)=\sqrt{x-z_j}$, to interpolate $g_\eta$ at these nodes by $p=\sum_{j=0}^{s-1}a_j f_j$. In terms of successive divided differences the equations are

$$
D_{kj}=[x_1,\ldots,x_{k+1}]f_j,\qquad
b_k=[x_1,\ldots,x_{k+1}]g_\eta,\qquad Da=b
\quad(0\le k,j<s).
$$

The divided difference of order $k$ of a function $F$ is the integral of $F^{(k)}(\sum_{\ell=1}^{k+1}t_\ell x_\ell)$ over the standard barycentric simplex, with measure of total mass $1/k!$. Hence $D$ extends continuously to every weakly increasing tuple in $I$, including repeated nodes. For $F=\sum_j a_j f_j$, the entries of $Da$ are the Newton coefficients of its interpolating polynomial. By the Newton form of Hermite interpolation, they all vanish exactly when $F,F',\ldots,F^{(d-1)}$ vanish at each node occurring $d$ times.

Every leading Wronskian is nonzero by the preceding calculation. At each step of the induction, dividing by the nowhere-zero first function preserves zero multiplicities, and the derivatives of the remaining normalized functions again have nonzero leading Wronskians. If a combination has $s$ zeros counted with multiplicity, the derivative after normalization retains at least $d-1$ zeros at each $d$-fold zero and has a zero between consecutive distinct zeros by Rolle's theorem. If this derivative vanishes identically, the normalized combination is constant and a single zero makes it identically zero. Induction down to one nowhere-zero function bounds the number of zeros of a nontrivial combination of the first $s$ functions by $s-1$, counting multiplicity. Thus $D$ is invertible on the entire compact set of weakly increasing tuples. Its inverse is uniformly bounded there, and we can take the largest bound over the finitely many $s\le2r$.

The value $b_0$ is uniformly bounded, and $|b_k|\le\|g_\eta^{(k)}\|_\infty/k!$ for $k\ge1$. Hence $\max_j|a_j|\le C\eta^{-(n-1)}$. The interpolant agrees with $g_\eta$ on the support of $\nu$. The mass term integrates to zero, and each remaining $\int f_j\,d\nu$ has magnitude at most $\delta$. Therefore

$$
\left|\int u\,d(P-Q)\right|
\le 2\|g-g_\eta\|_\infty+\left|\int p\,d\nu\right|
\le C\bigl(\eta+\delta\,\eta^{-(n-1)}\bigr).
$$

Take the supremum over $u$. For $0<\delta\le1$ choose $\eta=\delta^{1/n}$, and for $\delta=0$ let $\eta\downarrow0$. For $\delta>1$ use $W_1\le M-m$. When $r=1$, the coefficient bound is independent of $\eta$ and a single reading gives a Lipschitz estimate.

**A pair attaining the error rate.** Fix $\lambda_0=(m+M)/2$ and take $h>0$ small enough that $\lambda_j=\lambda_0+jh$ lies in $[m,M]$ for $0\le j\le n$. Place signed weights $(-1)^j\binom nj/2^{n-1}$ at $\lambda_j$ and call the positive and negative parts $P_+,P_-$. The even and odd binomial coefficients each sum to $2^{n-1}$, so both laws are probabilities with exactly $r$ atoms. Every coupling moves mass by at least $h$, giving $W_1(P_+,P_-)\ge h$. Write $K_i(\lambda)=\sqrt{\lambda^2-z_i}$. Up to sign, the discrepancy at speed $v_i$ is $2^{1-n}$ times the $n$th forward difference of $K_i$. Iterating the fundamental theorem of calculus gives

$$
|\Delta_h^n K_i(\lambda_0)|=
\left|\int_{[0,h]^n} K_i^{(n)}(\lambda_0+t_1+\cdots+t_n)\,dt_1\cdots dt_n\right|
\le h^n\|K_i^{(n)}\|_{\infty,[m,M]} .
$$

Since every fixed $z_i<m^2$, a fixed $B>0$ bounds the largest discrepancy by $Bh^n$. For sufficiently small $\varepsilon>0$ choose $h=(2\varepsilon/B)^{1/n}$. The midpoint of the two reading vectors lies within $\varepsilon$ of each in sup norm. By the triangle inequality, any estimate from this observation has $W_1$ error at least $h/2$ for one of the two laws. Conversely, the $r$ rates and their weights range over the compact product of $[m,M]^r$ and the probability simplex, allowing coincident rates and zero weights. The readings depend continuously on these parameters, so some law in the class minimizes the sup-norm distance to the observation. Its readings are within $2\varepsilon$ of the true readings, giving recovery error at most $C(2\varepsilon)^{1/n}$.

In the smooth route model $\mu=\beta+AP$, both bounds concern the plateau law $P$. Subtract the known background contribution $\int K_i\,d\beta$ from each raw reading $v_i\tau(v_i)$ and divide by the total plateau arclength $A$. For each lower-bound pair, both profiles visit every $\lambda_j$ with the same transitions, remaining background and total plateau length. Their individual plateau lengths follow $P_+$ and $P_-$. For unrestricted rate laws observed over a whole subcritical window of positive width, the optimal error has reciprocal-logarithmic order. [Error bound for a continuous speed window](#ou-lapse-speed-log-stability)

## How much of the order along a route can a fixed number of arrival readings resolve? {#ou-lapse-finite-budget-order}

`ARGUED` A constant-speed sweep gives the arclength spent in any given range of clock rates. To locate those rates in the prescribed static metric $g=-c^2n^2dt^2+g_B$, repeat the journey along a route labeled by arclength $s\in[0,L]$, setting the carried clock to zero at each departure.
Fix a closed interval $J\subset(0,L)$ of length $B>0$ in the smooth band where the two tracks are disjoint. The route profile $N(s)=n(\Gamma(s))$ satisfies $0<m\le N\le M$, $m<M$ and $\operatorname{Lip}(N)\le K$ for $K>0$, with known background value $m$ outside $J$.
Choose $q\ge1$ slownesses $p_j=dt/ds>1/(cm)$ in advance, independently of $N$, with the same coordinate duration $\int_0^L p_j\,ds=T$. Each run gives the exact arrival reading $\tau_N(p)=\int_0^L F(N(s),p(s))\,ds$, where $F(n,p)=\sqrt{n^2p^2-c^{-2}}$. [Speed control along a route in G.10](appendix-a-arc-body-transport.md#ou-clairaut-ordered-lapse)

**Identical readings with peaks at different positions.** Divide $J$ into $q+1$ cells of width $\ell=B/(q+1)$ with centers $s_i$. Fix a smooth bump $\beta$ supported in $[-1/8,1/8]$ with $0\le\beta\le1$ and $\beta(0)=1$. Write $D=\|\beta'\|_\infty$. For $x\in\partial[-1,1]^{q+1}$ set

$$
A=\min\{M-m,K\ell/D\},\qquad
N_x(s)=m+A\sum_{i=1}^{q+1}\beta\!\left((s-s_i)/\ell-x_i/4\right).
$$

Each peak translates within its cell, staying at least $\ell/8$ from either edge. Thus $N_x$ is smooth with absolute arclength slope at most $AD/\ell\le K$. Translation preserves the arclength distribution of rates in each cell, so every admissible constant speed gives the same reading for all $x$.
Write $Y(x)=(\tau_{N_x}(p_j))_{j=1}^q$. Each integrand is continuous in $x$ and bounded by the integrable function $Mp_j$, so $Y$ is continuous. Radial projection identifies the cube boundary with $S^q$ and preserves antipodes. By the Borsuk–Ulam theorem, every continuous map $S^q\to\mathbb R^q$ agrees at some pair of antipodes. Hence $Y(x)=Y(-x)$ for some $x$. [K. Borsuk, *Drei Sätze über die n-dimensionale euklidische Sphäre* (1933), pp. 177–190](https://doi.org/10.4064/fm-20-1-177-190)

For this $x$, some $|x_i|=1$. At $s_i-\ell/4$ and $s_i+\ell/4$ one profile takes the values $m,m+A$ and the other takes them in reverse order. Thus $\|N_x-N_{-x}\|_{\infty,J}=A$. Even with all constant-speed readings supplied, the triangle inequality gives uniform error at least $A/2$ on one of the two profiles for any estimate from the common data.
To realize the pair in one smooth static field, use the shared arclength coordinate $s(u)$ in the band of G.10. Multiply $N_x-m$ and $N_{-x}-m$ by the respective smooth angular cutoffs and add both to the background $m$. The cutoffs have disjoint supports and each equals one on its own track.

**Locating the rates with the same clock.** For $q\ge3$, divide $J$ into $k=\lfloor(q-1)/2\rfloor$ cells of width $\ell'=B/k$ with midpoints $z_i$. Make one baseline run at $p_0=T/L$ and two runs per cell at $p_0\pm d_i$. Take $r=\ell'/2$ and set $d_i(s)=\kappa r\psi((s-z_i)/r)$, where $\psi$ is smooth and compactly supported in $(-1,1)$ with $\int\psi=0$ and $\int\psi^2=1$.
The zero mean gives the same coordinate arrival $T$ for all $1+2k\le q$ runs. Fix $p_*\in(1/(cm),p_0)$ and a longitudinal coordinate acceleration cap $a_{\max}>0$. Choose $\kappa>0$ with $\kappa B\|\psi\|_\infty/2\le p_0-p_*$ and $\kappa\|\psi'\|_\infty\le a_{\max}p_*^3$. Then all slownesses lie in $[p_*,2p_0-p_*]$ and $|dv/dt|=|p'|/p^3\le a_{\max}$. The same $p_*,\kappa,\psi$ work at every budget.

Let $\Delta_i=2\tau_N(p_0)-\tau_N(p_0+d_i)-\tau_N(p_0-d_i)$ and $I_i=[z_i-r,z_i+r]$. Replacing the actual lapse on $I_i$ by a constant $n$ gives a calibration $H_i(n)$ computable in advance. Two applications of the fundamental theorem of calculus in the slowness variable give the exact identities

$$
\begin{aligned}
W_i(n,s)&=d_i(s)^2\int_{-1}^{1}(1-|t|)\,[-F_{pp}(n,p_0+t d_i(s))]\,dt,\\
H_i(n)&=\int_{I_i}W_i(n,s)\,ds,\qquad \Delta_i=\int_{I_i}W_i(N(s),s)\,ds .
\end{aligned}
$$

Here $-F_{pp}(n,p)=c^{-2}/[n(p^2-c^{-2}/n^2)^{3/2}]$ is positive and its denominator increases strictly with $n$. Indeed $\partial_n(-F_{pp})=-c^{-2}n(n^2p^2+2c^{-2})/(n^2p^2-c^{-2})^{5/2}$ has a strictly negative maximum on the compact timelike range. The triangular weight is nonnegative and $d_i$ is nonzero on an open interval, so $H_i$ is continuous and strictly decreasing. Thus $H_i(\max_{I_i}N)\le\Delta_i\le H_i(\min_{I_i}N)$, and $H_i^{-1}(\Delta_i)$ lies within the cell's actual lapse range.

At each $s\in J$ take $\widehat N(s)$ to be the estimate at the nearest midpoint. Every point in that cell is within $\ell'$ of $s$, giving $\|\widehat N-N\|_{\infty,J}\le\min\{M-m,KB/k\}$. Together with the $A/2$ lower bound, this gives optimal worst-case uniform error $\Theta(\min\{M-m,KB/q\})$ for $q\ge3$ predetermined exact readings, with comparison constants independent of $q$.
