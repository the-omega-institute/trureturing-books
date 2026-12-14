# The first Cayley angular-threshold correction

`MODEL / ARGUED`. On the lowest Cayley guard branch the first correction to the normalized gap $g_\eta/(\rho-\eta)$ has a uniform $O(t^2)$ remainder even at arbitrarily small positive relative slack. A weighted average over four active cells determines the correction. As the report error increases, one family of leading frames replaces another in class I, and a second family ties for the minimum in class III. We locate both first-order switches exactly. At each sufficiently small finite launch the two class I frame types still [switch exactly once](#ou-native-cayley-finite-switch) near their first-order crossing. Cancellation at the angular threshold also determines the order of the slopes in the three classes.

For a sufficiently small positive reduced rational $t$, use the launch $q=(1,t,t,t^2)/(1+t^2)$. In the [guarded comparison](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution) take $0<\tau\le\tau_*=(2t+t^2+t^4)/(1+t^2)^2$. Write $d=t^2/\sqrt{1+t^4}$ for the sine of half the relative rotation angle, $\rho$ for the exact angular threshold of the actual menu and $g_\eta$ for the minimax interval gap at report error $0\le\eta\le\rho$. Put

$$
\kappa=\sqrt{3/5},\qquad u=\frac{\rho-\eta}{\rho},\qquad
a=\kappa(1-u)=\frac{\kappa\eta}{\rho}.
$$

Let $f(a)$ be the [exact lowest-guard profile](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-low-guard-exact-profile) and $C_*$ the coefficient of $t$ in $2\rho/d$ computed below. Write $H(a)$ for the minimum weighted contribution of the actual settings after [equalizing the four cells](#ou-native-cayley-slack-equalization). Its [explicit formula](#ou-native-cayley-slack-switches) uses only the profile parameter and the guard class. With $F_1(a)=H(a)+(a/\kappa)C_*f'(a)$, for $0<u\le1$ we obtain

$$
\frac{g_\eta}{\rho-\eta}
=\frac{2}{\kappa u}
 \left[f(a)+t\left(F_1(a)-\frac{C_*}{\kappa}f(a)\right)\right]+O(t^2).
$$

We vary $u$ with the launch and actual menu fixed. The error bound is uniform in the launch, all six menus and the entire slack range. The key estimate before division is

$$
\frac{g_\eta}{d}=f(a)+tF_1(a)+O(t^2u),\qquad 0\le u\le1.
$$

At $u=0$ both $g_\rho$ and the slack vanish, so the quotient is undefined. For each fixed launch and menu the [left limit](#ou-native-cayley-slack-slope) exists. With primes denoting derivatives in $a$, the positive slope per unit of remaining angular slack is

$$
\begin{aligned}
 \mathcal L&=\lim_{\eta\uparrow\rho}\frac{g_\eta}{\rho-\eta}
 =\frac{3\sqrt{15}}{4+\sqrt6}+t\beta+O(t^2),\\
 \beta&=-2\bigl[H'(\kappa)+C_*f''(\kappa)\bigr].
\end{aligned}
$$

For the guard classes defined below the linear coefficients are

$$
\begin{aligned}
 \beta_{\rm I}&=\frac{483\sqrt6-1036}{4\sqrt{15}(4+\sqrt6)},\\
 \beta_{\rm II}&=\frac{381\sqrt6-820}{4\sqrt{15}(4+\sqrt6)},\\
 \beta_{\rm III}&=\frac{380\sqrt6-832}{4\sqrt{15}(4+\sqrt6)}.
\end{aligned}
$$

They satisfy $\beta_{\rm I}>\beta_{\rm II}>\beta_{\rm III}>0$. At the same sufficiently small $t$ the actual slopes $\mathcal L$ decrease strictly in this order, reversing the order of the angular threshold coefficients $C_*$.

## The three coefficients {#ou-native-cayley-low-guard-threshold-correction}

On the lowest guard branch the angular threshold has the uniform expansion

$$
\frac{2\rho}{d}=\kappa+t C_*+O(t^2),\qquad
C_*=\frac{52+b\sqrt6}{15\sqrt{15}}.
$$

Put $D_t=(1+t^2)^2$, $\tau_2=t(1+t)^2/D_t$ and $\tau_3=t(1-t^2)/D_t$. In order of decreasing guard margin the three classes have coefficients given by

$$
b=\begin{cases}
1 & \tau_2<\tau\le\tau_* \quad(\mathrm{I}),\\
13 & \tau_3<\tau\le\tau_2 \quad(\mathrm{II}),\\
24 & 0<\tau\le\tau_3 \quad(\mathrm{III}).
\end{cases}
$$

A letter enters at equality. We first equalize the first variations of the angular discrepancies in four cells at threshold, then use the same letters to compute the scalar gap at each relative slack.

Use the full frame domain ($r=\pi$) of the [finite signed queries](appendix-g-prime-moment-resolution.md#ou-zeta-transport-finite-signed-queries). The alphabet consists of the letters with overlap $W$ satisfying $\min(W,1-W)\ge\tau$. Pair every admitted input $V$ with every admitted analyzer $N$ and use both route labels $\sigma=\pm1$ for each pair. The flat frame $A$ and the midpoint frame $B$ of the curved routes range independently over $SO(3)$ and stay fixed across queries. Let $U$ rotate about $k$ through $2\arctan(t^2)$ and put $Kv=k\times v$. The two scalar centers are

$$
x=N^{\mathsf T}AV,\qquad y=N^{\mathsf T}BU_\sigma V,\qquad
U_\sigma=U^{\sigma/2}=I+\sigma dK+O(d^2).
$$

Order the polar angles $\arccos x,\arccos y$ as $p_{\min}\le p_{\max}$. The scalar report interval at angle $p$ is the cosine image of $[p-\eta,p+\eta]\cap[0,\pi]$. For $S(x)=\sqrt{1-x^2}$ the signed separation is

$$
\begin{aligned}
\Psi_\eta(x,y)
 &=|x-y|\cos\eta-(S(x)+S(y))\sin\eta\\
 &=2\sin\frac{p_{\min}+p_{\max}}{2}\sin\left(\frac{p_{\max}-p_{\min}}{2}-\eta\right).
\end{aligned}
$$

For disjoint intervals the facing endpoints are unclipped. When the intervals intersect, $\Psi_\eta\le0$ since $0\le\eta\le\rho\le\pi/2$. Thus the interval distance is $(\Psi_\eta)_+$. Writing $\mathcal Q$ for the query set, we obtain

$$
2\rho=\min_{A,B}\max_{\mathcal Q}(p_{\max}-p_{\min}),\qquad
g_\eta=\min_{A,B}\max_{\mathcal Q}\Psi_\eta(x,y).
$$

The second formula drops the positive part because every frame pair has a query with discrepancy at least $2\rho\ge2\eta$. Compactness gives both minima. At an angular minimizing pair all discrepancies are at most $2\rho$, so $g_\rho=0$ and the Lipschitz bound for cosine gives $0\le g_\eta\le2(\rho-\eta)$.

### The first variation in a fixed frame

The guarded comparison gives $2\rho/d=\kappa+O(t)$. This precision suffices for [finite-frame stability](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability). At $\eta=\rho$ an angular minimizing pair also minimizes the interval gap, so its midpoint frame $B$ lies within $O(t)$ of $\mathcal M_\kappa$. Write $[X]_\times v=X\times v$. Use the representative $B_*=\mathsf T/4$ and write its signed copies and their small rotations as

$$
\begin{aligned}
 \mathsf T&=\begin{pmatrix}3&1&s\\-s&s&2\\-1&-3&s\end{pmatrix},\qquad s=\sqrt6,\\
 B_0&=D_e P B_* Q,\qquad B=D_e P B_*\exp(t[X]_\times)Q.
\end{aligned}
$$

Here $P$ permutes rows, $D_e=\operatorname{diag}(e_i,e_j,e_k)$ changes their signs, and $Q=\operatorname{diag}(\alpha,\beta,1)$ changes the first two column signs. The five signs are $\pm1$ with $\det(D_e P Q)=1$. The third column determines the row signs after the row order is fixed. The first two columns then determine $\alpha,\beta$. Thus the representation covers exactly the 96 proper frames. For $B$ at an angular minimum the chart coordinate $X$ is uniformly bounded.

Let $F=|N^{\mathsf T}BKV|/S(N^{\mathsf T}BV)$. The centers in these charts stay a fixed distance from the poles. Write $p_A$ for the flat polar angle and $p_\pm$ for the curved angles at the two labels. The derivative of $\arccos$ and the difference of the two curved centers give $|p_+-p_-|/(2d)=F+O(d)$. For any flat frame the triangle inequality gives $\max_{\pm}|p_A-p_\pm|/d\ge |p_+-p_-|/(2d)$. Taking $A=B$ and expanding at each label gives $\max_{\pm}|p_A-p_\pm|/d=F+O(d)$. Here $d=O(t^2)$.

Use the cells $(1,j),(2,i),(2,j),(3,i)$ in the original row order of $\mathsf T$. Their leading ratios $F$ all equal $\kappa$. The other two horizontal input cells have ratio $1/\sqrt7$, and the vertical inputs have ratio zero. In an active physical cell with analyzer row $r$ and input column $\ell$, let $h$ be the other horizontal column, $(u_0,v,z)=((B_0)_{r\ell},(B_0)_{rh},(B_0)_{rk})$, and $\lambda=\kappa u_0/S(u_0)$. Orient the settings toward their limiting axes. If their derivatives at zero are $n$ and $w$, the setting contribution to the derivative of $|N^{\mathsf T}BKV|-\kappa S(N^{\mathsf T}BV)$ is

$$
G=n\cdot\bigl(\operatorname{sgn}(v)(B_0)_h+\lambda(B_0)_\ell\bigr)
 -\frac25\operatorname{sgn}(v)u_0 w_h+\lambda z w_k.
$$

The skew term gives $-\operatorname{sgn}(v)u_0 w_h$. Differentiating the sine adds $\lambda v w_h=(3/5)\operatorname{sgn}(v)u_0 w_h$ and the stated vertical term. The column notation $(B_0)_h,(B_0)_\ell$ refers to whole column vectors. Reorienting either setting complements both polar angles and preserves both the absolute discrepancy and the signed separation.

The frame contribution $L_c(X)$ in cell order is obtained by differentiating the first two columns in the chart. The row and column signs cancel in the differentiated absolute scores. Thus

$$
\begin{aligned}
20L(X)&=
\begin{pmatrix}s&-5s&2\\10&6&2s\\6&10&-2s\\-5s&s&-2\end{pmatrix}X,\\
\omega&=(1,s/4,s/4,1),\\
S_*&=(\sqrt{15},\sqrt{10},\sqrt{10},\sqrt{15})/4.
\end{aligned}
$$

The first three rows of the displayed matrix have determinant $-1024$ and $\omega\cdot L(X)=0$. Write $h_c=\max G$ over the actual settings of cell $c$. The analyzer and input terms maximize independently because all ordered pairs are available. In the ratio $F$ the leading numerator is $\kappa$ times the leading denominator, so the quotient rule gives derivative $(L_c(X)+G)/S_{*,c}$. The strict gaps in the other cells and bounded chart coordinates give the uniform Taylor expansion

$$
\max F=\kappa+t\max_c\frac{L_c(X)+h_c}{S_{*,c}}+O(t^2).
$$

The linear coefficient is at least the mean of the four ratios with weights $\omega_c S_{*,c}$, namely $C_0=(\omega\cdot h)/(\omega\cdot S_*)$. Since $C_0 S_*-h$ is orthogonal to $\omega$, the rank-three system $L(X)=C_0 S_*-h$ has a unique solution. It equalizes the four ratios. The two-label lower bound at a minimizing pair and a trial with $A=B$ in the chart of the smallest $C_0$ prove $C_*=\min_{B_0} C_0$. There are finitely many menus and equality frames. The corresponding equalizing chart coordinates are bounded, so the Taylor bounds are uniform even at a menu cutoff.

### Computing the coefficient from the admitted letters

In this calculation only, let $a,a'$ denote sign triples. Write $L=(1+a)/2$, $R=(1+a')/2$ and $r=\bar q Lq\bar R$. The overlap is $W=\operatorname{Re}r=(1+a^{\mathsf T}\operatorname{Ad}_q a')/4$. Since $q(0)=1$ and $q'(0)=i+j$, we have $r'(0)\overline{r(0)}=\operatorname{Ad}_L(i+j)-(i+j)$. The derivative of the readout $r i\bar r$, after orienting its limiting axis $E$ positively, is twice the cross product of this imaginary quaternion with $E$. Using $\operatorname{Ad}_L v=(a(a\cdot v)-v+a\times v)/2$ gives the transverse derivatives of the 24 distance-one letters. They are $\{2,-2\}\times\{0,-4\}$ for $j$ in coordinates $(i,k)$ and $\{0,-4\}\times\{2\}$ for $k$ in coordinates $(i,j)$. All these letters remain admitted throughout this branch. The distance-three letters have negative overlap for small $t$.

For sign distance zero or two, substitute the two triples into $D_t(1-W)$ or $D_tW$, respectively. The positive margins, multiplied by $D_t$, are

$$
\begin{aligned}
 (P_1,P_2,P_3)&=(2t+t^2+t^4,\ t(1+t)^2,\ t(1-t^2)),\\
 (P_4,P_5,P_6)&=(t^2(3+t^2),\ t^2(1+t)^2,\ t^2(1-t)^2).
\end{aligned}
$$

For $P_7=0$, the first nonzero coefficient in increasing degree of each $P_r-P_{r+1}$ is positive. Thus for small positive $t$ the levels are strictly ordered and every menu occurs. The following table gives the indices of these polynomials and the derivatives in $(j,k)$ for the two signs of $a$. A dash marks a nonpositive margin. Simultaneous negation of both triples preserves the margin and accounts for the remaining rows.

| $a$ | No flip | Flip $12$ | Flip $13$ | Flip $23$ | Derivative for $a$ | Derivative for $-a$ |
|---|---:|---:|---:|---:|---|---|
| $+++$ | 6 | — | 3 | — | $(2,0)$ | $(2,2)$ |
| $++-$ | 5 | — | — | 2 | $(-2,2)$ | $(-2,0)$ |
| $+-+$ | 4 | 1 | — | — | $(2,2)$ | $(-2,4)$ |
| $+--$ | 4 | — | 2 | 3 | $(2,4)$ | $(-2,2)$ |

More precisely, for $P_{\ell+1}<D_t\tau\le P_\ell$ the alphabet contains the 24 distance-one letters and every letter of index at most $\ell$ in the table, including simultaneous negations. For $\ell=1,\ldots,6$ the actual letter counts are $26,30,34,38,40,42$ respectively. At sign distance zero or two the limiting readout is a signed $i$ axis and the oriented derivative depends only on the left triple.

Let $H_E(x,y)$ be the support function of the oriented derivative list for axis $E$, using the transverse coordinate orders above. Thus $H_j(x,y)=2|x|+4\max(-y,0)$ and $H_k(x,y)=4\max(-x,0)+2y$. For $H_i$, class I starts with $(2,2),(-2,4)$, class II adds $(-2,2),(-2,0),(2,4)$ and class III adds $(2,0)$. The last three margin levels only repeat derivatives. This gives the stated guard intervals for the three support functions.

For a finite calculation of the weighted maximum, set $I$ and $J$ equal to 20 times the weighted input and analyzer contributions to $\omega\cdot h$. Then $C_0=(I+J)/(15\sqrt{15})$. With $\chi=\alpha\beta$, the four input terms before weighting are

$$
\begin{aligned}
 &H_j(-2\chi,s\beta), && H_i(2s\chi,-6\alpha),\\
 &H_j(2s\chi,6\beta), && H_i(-2\chi,-s\alpha).
\end{aligned}
$$

The four analyzer coefficient vectors of $20G$, in original row order with the tested coordinate set to zero, are $(0,-4s,-8),(-4,0,-12),(-12,0,-4),(-8,-4s,0)$. For each vector move its coordinates by $P$, multiply each transverse component in row $l$ by $e_l e_r$ for the tested row $r$, and apply $H_r$. Sum with the weights $\omega$ to obtain $J$. Exchanging original rows 1 and 3 interchanges vectors with equal weights, so the analyzer table needs only the destination of original row 2 and the relative signs $(e_i e_j,e_i e_k)$.

| Class | Input $++$ | Input $+-$ | Input $-+$ | Input $--$ |
|---|---:|---:|---:|---:|
| I | $20-7s$ | $20+2s$ | $20+8s$ | $20+17s$ |
| II | $20-3s$ | $20+8s$ | $20+10s$ | $20+20s$ |
| III | $20$ | $20+10s$ | $20+10s$ | $20+20s$ |

| Class | Destination | Analyzer $++$ | Analyzer $+-$ | Analyzer $-+$ | Analyzer $--$ |
|---|---|---:|---:|---:|---:|
| I | $i$ | $16+18s$ | $16+32s$ | $16+24s$ | $16+26s$ |
| I | $j$ | $24s$ | $32+24s$ | $16+24s$ | $16+24s$ |
| I | $k$ | $32+8s$ | $32+24s$ | $32+16s$ | $32+16s$ |
| II | $i$ | $16+32s$ | $16+32s$ | $16+26s$ | $16+32s$ |
| II | $j$ | $32+24s$ | $32+24s$ | $16+24s$ | $32+24s$ |
| II | $k$ | $32+24s$ | $32+24s$ | $32+16s$ | $32+24s$ |
| III | $i$ | $16+32s$ | $16+32s$ | $16+32s$ | $16+32s$ |
| III | $j$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |
| III | $k$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |

The common row sign is determined by the determinant constraint for any chosen column signs, row order and relative row signs. The two table minima therefore combine freely. Comparing the entries using $s^2=6$ gives $I+J=52+s,52+13s,52+24s$ at the three minima. The minimizing leading frames number $2,2,16$, counting the two orders of the outer rows. This count applies to the first variation.

## The four active cells at relative slack {#ou-native-cayley-slack-equalization}

At threshold we equalized angular discrepancies, dividing by the polar sine in each cell. For the scalar gap we keep the same four cells in their original order, numbering them $1,2,3,4$. Cells $1,4$ lie in the two outer rows and cells $2,3$ share the middle row. Both the sines and the weights now vary along the exact profile.

Return to $a=\kappa\eta/\rho$. Write the profile's $p,q$ as $P=p(a)$ and $Q=1-P$ to distinguish them from the launch quaternion. Denote the row permutation by $\Pi$ and use $s$ now for the difference of the two horizontal magnitudes in an outer row. Set

$$
\begin{aligned}
 c&=\sqrt{2PQ}, & s&=P-Q,\\
 D&=\sqrt{1-Q^2}, & E&=\sqrt{1-c^2},\\
 f(a)&=P-aD=c-aE, & 2/3&\le P\le3/4 .
\end{aligned}
$$

The [exact profile](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-low-guard-exact-profile) gives a unique root $P$, strictly increasing in $a$ and analytic past both endpoints. With the threshold sign convention put

$$
\begin{aligned}
 B(P)&=\begin{pmatrix}P&Q&c\\-c&c&s\\-Q&-P&c\end{pmatrix},\\
 \Gamma_a(Y)&=D_e\Pi B(P)\exp([Y]_\times)\operatorname{diag}(\alpha,\beta,1),
 \qquad B_0=\Gamma_a(0).
\end{aligned}
$$

At $P=3/4$ we recover $B_*$. Fix the column signs $(\alpha,\beta)$, the row order and the relative row signs $(\epsilon,\delta)=(e_i e_j,e_i e_k)$. Then $e_i\epsilon\delta=\det(\Pi)\alpha\beta$ fixes $e_i$ uniquely. Conversely the three absolute row pairs in the first two columns are distinct, so they identify the order. The third column recovers the row signs, leaving the column signs determined. The $6\cdot4\cdot4=96$ chart centers thus give exactly $\mathcal M_a$, including both endpoints.

### The two weights

Write $w_o,w_m$ for the outer and middle weights, respectively. Define

$$
\begin{aligned}
 r&=aQ/D,\qquad \nu=ac/E,\qquad \tau_h=aP/D,\\
 w_o&=s(1+\nu),\qquad w_m=c(1-r).
\end{aligned}
$$

We first show that $r,\nu$ increase strictly along the profile. Since $a=(P-c)/(D-E)$ and $D^2-E^2=Q(3P-1)$,

$$
r=\frac{Q(P-c)}{D(D-E)}
 =\frac{P-c}{3P-1}\left(1+\frac ED\right).
$$

The two nonnegative factors on the right have respective derivatives in $P$

$$
\frac{3c-1+(3P-1)s/c}{(3P-1)^2}>0,\qquad
\frac{sD^2-QE^2}{ED^3}>0.
$$

Here $dc/dP=-s/c$, $s\ge Q$ and $D>E$. Put $\ell_0=QE/(cD)$, so $r=\nu\ell_0$ and

$$
\frac{d}{dP}\log\ell_0
=-\frac1Q+s\left(\frac1{E^2}+\frac1{c^2}\right)-\frac Q{D^2}<0.
$$

Indeed $s\le1/2$, $E^2\ge5/9$ and $c^2\ge3/8$ bound the middle term by $67/30<3\le1/Q$. Thus $\nu=r/\ell_0$ also increases strictly. Evaluating at the endpoints and using $P/D=\sqrt{P/(2-P)}$ gives

$$
0\le r\le1/5,\qquad 0\le\nu\le3/5,\qquad 0\le\tau_h\le3/5.
$$

Both weights stay bounded away from zero. At fixed $a$ the partial derivatives of $P-aD$ and $c-aE$ in $P$ are $w_m/c$ and $-w_o/c$. Differentiate along the profile in $a$ and add with weights $w_o,w_m$. The terms in $p'(a)$ cancel, giving

$$
-f'(a)=\frac{w_oD+w_mE}{w_o+w_m}.
$$

### Expansion of a single query

To separate frames and settings from the support coordinates below, denote the actual frames by $A_f,B_f$ and the oriented analyzer and input by $n_0,v_0$. At every frame pair minimizing $g_\eta$ the [finite-frame estimate](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability) with $\varepsilon=0$ gives

$$
 B_f=\Gamma_a(tX),\qquad \|X\|=O(1),\qquad A_f-B_f=O(d^2).
$$

The first representation uses the $O(t)$ distance to a chart center and the smooth local inverse of the rotation exponential at zero. These estimates also hold for trials $A_f=B_f=\Gamma_a(tX)$ with bounded $X$. For each label $\sigma$ the center formulas give

$$
\begin{aligned}
 (x-y)/d&=-\sigma n_0^{\mathsf T}B_f K v_0+O(d),\\
 x,\ y&=n_0^{\mathsf T}B_f v_0+O(d),\\
 2\sin\eta/d&=a+t\theta+O(t^2),\qquad
 \theta=\frac a\kappa C_* .
\end{aligned}
$$

The last line uses $\eta=\rho a/\kappa$ and the threshold expansion. Since $d=O(t^2)$ and $\cos\eta=1+O(d^2)$, to first order we need only expand $|n_0^{\mathsf T} B_f K v_0|-(a+t\theta)S(n_0^{\mathsf T} B_f v_0)$. All leading center magnitudes are at most $3/4$, and the four active skew magnitudes are $P$ or $c$. Thus the polar sines and the active absolute values stay in their smooth ranges.

Let $\mu$ index the physical analyzer row, $\ell$ the horizontal input axis and $h$ the other horizontal axis. Write $u_0=(B_0)_{\mu\ell}$, $v=(B_0)_{\mu h}$ and $z_0=(B_0)_{\mu k}$, and denote the full columns by $b_\ell,b_h$. For coordinate unit vectors $\mathbf e_\mu,\mathbf e_\ell$ write

$$
n_0=\mathbf e_\mu+tn+O(t^2),\qquad
v_0=\mathbf e_\ell+tw+O(t^2).
$$

The input has unit length, so $w_\ell=0$. Since $K\mathbf e_\ell=\pm\mathbf e_h$, $K\mathbf e_h=\mp\mathbf e_\ell$ and $K\mathbf e_k=0$, the setting derivatives of the skew magnitude and the center are $\operatorname{sgn}(v)(n\cdot b_h-u_0w_h)$ and $n\cdot b_\ell+vw_h+z_0w_k$, respectively. For $\lambda=au_0/S(u_0)$ their combined contribution is

$$
\begin{aligned}
G={}&n\cdot\bigl(\operatorname{sgn}(v)b_h+\lambda b_\ell\bigr)\\
 &-\operatorname{sgn}(v)u_0\left(1-\frac{a|v|}{S(u_0)}\right)w_h
 +\lambda z_0 w_k .
\end{aligned}
$$

For the frame variation the row and column signs cancel in $|v|-aS(u_0)$. Write $X=(x_1,x_2,x_3)$ and denote the columns of $B(P)$ by $b_1^\circ,b_2^\circ,b_3^\circ$. Right multiplication by the exponential varies the first two columns by $x_3b_2^\circ-x_2b_3^\circ$ and $-x_3b_1^\circ+x_1b_3^\circ$ to first order. Substitution in $\operatorname{sgn}(v)\,dv+\lambda\,du_0$ gives, in cell order,

$$
\begin{aligned}
 L_1&=(Q-rP)x_3+c(rx_1-x_2),\\
 L_2&=(1-\nu)c x_3+s(x_1+\nu x_2),\\
 L_3&=-(1-\nu)c x_3+s(x_2+\nu x_1),\\
 L_4&=-(Q-rP)x_3+c(rx_2-x_1).
\end{aligned}
$$

Thus each actual query in active cell $l$ satisfies

$$
\frac{\Psi_\eta}{d}
=f(a)+t\bigl[L_l(X)+G-\theta S_l\bigr]+O(t^2),
\qquad (S_l)_{l=1}^4=(D,E,E,D).
$$

The finite alphabet and bounded chart coordinates give a uniform second-order error. The two other horizontal cells have leading score $Q-aS(P)$. Since $S(Q)-S(P)=(P-Q)/(S(Q)+S(P))$ and $S(Q)+S(P)\ge P+Q=1$, this falls short of $f(a)$ by at least $(P-Q)(1-\kappa)$. Vertical inputs have leading score $-aS(z_0)$, with $f(a)+aS(z_0)$ strictly positive on the compact interval. Only value estimates are needed for these five cells.

### Equalization and frame localization

Put $h_l=\max G$ in each active cell. Each cell is represented, and the ordered pairs fill the product of the two setting lists. Hence the analyzer and input terms maximize independently. Define

$$
H_\Gamma(a)=\frac{w_o(h_1+h_4)+w_m(h_2+h_3)}{2(w_o+w_m)},
\qquad H(a)=\min_\Gamma H_\Gamma(a).
$$

The identities $L_1+L_4=-w_m(x_1+x_2)$ and $L_2+L_3=w_o(x_1+x_2)$ make the weighted sum zero. If all four forms vanish, then $x_2=-x_1$. On this plane the determinant of $L_1,L_2$ in $(x_1,x_3)$ is

$$
(1-\nu)\bigl[c^2(1+r)-s(Q-rP)\bigr]=(1-\nu)(Q+rP)>0.
$$

Thus the image of $L$ is the entire three-dimensional hyperplane of weighted sum zero. The difference map $T=(L_l-L_4)_{l=1}^3$ is invertible because four equal values must all vanish. The weights are positive, so every nonzero $X$ makes some $L_l(X)>0$. Compactness of the parameter interval and unit sphere bounds $T^{-1}$ uniformly and gives $\max_l L_l(X)\ge c_0\|X\|$ for a constant $c_0>0$.

Since the weighted mean of the $S_l$ is $-f'(a)$, each chart has a unique $X_0=X_0(a)$ satisfying

$$
 L_l(X_0)+h_l-\theta S_l=H_\Gamma(a)+\theta f'(a)
 \qquad(1\le l\le4).
$$

The weighted mean fixes the right side. Subtracting the fourth equation from the first three and applying $T^{-1}$ bounds $X_0$ uniformly. At $A_f=B_f=\Gamma_a(tX_0)$ the four cell maxima of $\Psi_\eta/d$ have equal first-order terms and differ by at most $O(t^2)$. Individual queries in the same cell can have different first-order terms.

In a chart attaining $H$, the trial $A_f=B_f=\Gamma_a(tX_0)$ gives $g_\eta/d\le f+tF_1+O(t^2)$. In the chart of an actual minimizing pair, maximizing within each cell and using linearity gives

$$
\frac{g_\eta}{d}=f+t\left[H_\Gamma+\theta f'
 +\max_l L_l(X-X_0)\right]+O(t^2).
$$

Comparison with the trial bound gives a common constant $C_2$ such that

$$
0\le H_\Gamma-H+c_0\|X-X_0\|\le C_2t .
$$

This proves $g_\eta/d=f+tF_1+O(t^2)$ on the full interval. The coordinate error is $O(t)$ in $X$, hence $O(t^2)$ in the rotation vector $tX$. Both frames therefore lie within $O(t^2)$ of $\Gamma_a(tX_0)$. We next determine the charts attaining $H$, then use this distance bound near threshold to sharpen the remainder to $O(t^2u)$.

## The explicit correction and its two switches {#ou-native-cayley-slack-switches}

The input terms depend on the column signs, the analyzer terms on the row order and relative row signs. The determinant condition permits independent minimization. To write the coefficients of $G$, use $A,B,C,D_1$ as scalars and set

$$
\begin{aligned}
 A&=Q(1-\tau_h), & B&=c(1-\nu), & C&=rc, & D_1&=\nu s,\\
 N&=Q+rP, & V&=\nu P-Q, & W&=P-\nu Q .
\end{aligned}
$$

Here $V,W$ control the two transverse components of the middle row. Write $x_+=\max(x,0)$ and define

$$
\begin{aligned}
 F&=(3-N/w_m)w_o-(1-\nu),\\
 I_0&=4w_o A+4w_m B,\\
 J&=4w_o N+w_m\bigl[4(W+V_+)+2w_o\bigr].
\end{aligned}
$$

All three classes share the term $I_0+J$. We will prove

$$
\begin{aligned}
 &2(w_o+w_m)H(a)-I_0-J\\
 &\quad=\begin{cases}
 -4w_oC-2w_mD_1-4w_ow_m+2w_m\min(F,0)&(\mathrm{I}),\\
 -2w_mD_1-2w_ow_m&(\mathrm{II}),\\
 0&(\mathrm{III}).
 \end{cases}
\end{aligned}
$$

The switches occur at $F=0$ and $V=0$, in that order. The first changes the preferred destination of the middle row from $i$ to $k$ in class I. At the second, $j$ joins $k$ in class III.

### Support functions and input terms

The bounds on $r,\nu,\tau_h$ give the comparisons

$$
\begin{aligned}
 2A&\ge1/5>2/15\ge C, &
 2B&\ge\sqrt6/5>3/10\ge D_1,\\
 W+V&=w_o, & W-V&=1-\nu,\\
 w_m&\ge\sqrt6/5>29/60\ge N .
\end{aligned}
$$

Thus $W>|V|$ and $w_m>N$. We also need $2N\ge w_m$. The difference is $r(2P+c)-(c-2Q)$ and vanishes at $P=2/3$. For $P>2/3$, rationalizing the two differences gives

$$
\frac{c-2Q}{P-c}=\frac{2Q(P+c)}{P(c+2Q)}.
$$

Since $D\le\sqrt{15}/4$ and $E\ge\sqrt5/3$ give $D(D-E)<1/4$,

$$
\frac{2P+c}{D(D-E)}>4(2P+c)>4>
\frac{2(P+c)}{P(c+2Q)} .
$$

The last expression is at most $85/22$ by $2/3\le P\le3/4$, $Q\ge1/4$ and $3/5<c\le2/3$. Multiplying by $Q(P-c)$ and substituting for $r$ proves the strict inequality.

Use the oriented derivative lists from the threshold calculation, indexing the support on axis $i$ by class. Maximizing the dot products with $(x,y)$ gives

$$
\begin{aligned}
 H_j&=2|x|+4(-y)_+,\qquad H_k=4(-x)_++2y,\\
 H_{\rm I}&=3y+|2x-y|,\qquad H_{\rm III}=2|x|+4y_+,\\
 H_{\rm II}&=\begin{cases}
 H_{\rm III} & y\ge0,\\
 \max(2x+2y,-2x) & y\le0.
 \end{cases}
\end{aligned}
$$

Put $X=|x|$, $Y=|y|$ and $h=\min(4X,2Y)$. Subtraction from class III in each quadrant gives the following differences. The formulas agree on the axes.

| $(\operatorname{sgn}x,\operatorname{sgn}y)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| $H_{\rm III}-H_{\rm I}$ | $h$ | $2Y$ | $0$ | $2Y+h$ |
| $H_{\rm III}-H_{\rm II}$ | $0$ | $h$ | $0$ | $0$ |

Put $\chi=\alpha\beta$. The coefficients of $w_h,w_k$ in $G$ give the four unweighted input terms in order,

$$
\begin{aligned}
 &H_j(-\chi A,\beta C), && H_i(\chi B,-\alpha D_1),\\
 &H_j(\chi B,\beta D_1), && H_i(-\chi A,-\alpha C).
\end{aligned}
$$

In class III each negative column sign adds $4(w_o C+w_mD_1)$ to $I_0$. For the other classes subtract the tabulated differences in the second and fourth terms. The bounds $2A>C$ and $2B>D_1$ give $h=2D_1$ in the second term and $h=2C$ in the fourth. An entry $(m,n)$ in the table denotes the weighted sum $I_0+m w_o C+n w_m D_1$.

| $(\alpha,\beta)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| I | $(-4,-2)$ | $(2,0)$ | $(2,4)$ | $(8,6)$ |
| II | $(0,-2)$ | $(2,4)$ | $(4,4)$ | $(8,8)$ |
| III | $(0,0)$ | $(4,4)$ | $(4,4)$ | $(8,8)$ |

For instance, in class I at $++$ the second and fourth terms have coordinate signs $+-$ and $--$, giving subtractions of $2w_mD_1$ and $4w_o C$. For $P>2/3$ both $C,D_1$ are positive, so $++$ alone minimizes in each class. At $P=2/3$ both vanish and all four choices tie.

### The analyzer and the destination of the middle row

With the tested component set to zero, the four coefficient vectors of $n$ in $G$ before row permutation and sign changes are

$$
 (0,-w_m,-N),\qquad (-V,0,-W),\qquad
 (-W,0,-V),\qquad (-N,-w_m,0).
$$

For example, the first vector comes from the first column of $B(P)$ plus $r$ times its second column. Permute coordinates by $\Pi$, multiply transverse component $l$ in tested row $\mu$ by $e_\mu e_l$, and apply $H_\mu$ to the two transverse coordinates. Exchanging the outer rows only interchanges terms of equal weight.

In class III split each support into its even and odd parts under simultaneous reversal of the two coordinates. In axis order $i,j,k$ the even parts are $2|x|+2|y|$, $2|x|+2|y|$, $2|x|$. The odd parts are $2y$, $-2y$, $-2x+2y$. They have opposite coefficients in the two directions between $i$ and $k$, and between $j$ and $k$. Between outer rows the weighted transverse component is $-w_oN$ in either direction. From an outer row to the middle row it is $-w_ow_m$, and in reverse it is $-w_m(V+W)=-w_ow_m$. Opposite directions carry the same sign product, so the odd parts cancel in pairs.

Let $d_0$ be the destination of the original middle row and $J_{d_0}$ the class III weighted analyzer sum. With $U_0=W+|V|$, summing the even parts yields

$$
\begin{aligned}
 J_k&=4w_o(N+w_m)+2w_m U_0=J,\\
 J_j&=2w_o(w_m+2N)+4w_m U_0,\\
 J_i&=2w_o(2w_m+N)+4w_m U_0.
\end{aligned}
$$

Since $U_0-w_o=|V|-V$, the differences are

$$
\begin{aligned}
 J_j-J_k&=2w_m(|V|-V),\\
 J_i-J_k&=2w_o(w_m-N)+2w_m(|V|-V).
\end{aligned}
$$

Thus $k$ always minimizes in class III, $j$ ties exactly for $V\ge0$ and $i$ is strictly worse throughout. All four relative row signs give the same value.

### Row signs in classes I and II

Only the support at physical axis $i$ changes on passing from III to I or II. First take $d_0=k$ or $j$, so $i$ is an outer row. The arguments of its support are $(-\epsilon X,-\delta Y)$ with $(X,Y)=(N,w_m),(w_m,N)$ respectively. In both cases $2X\ge Y$, so $h=2Y$ in the quadrant table. Subtracting the new value from $J_{d_0}$ and dividing by $w_o$ gives

| $(\epsilon,\delta)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| I | $4Y$ | $0$ | $2Y$ | $2Y$ |
| II | $0$ | $0$ | $2Y$ | $0$ |

Even at $2N=w_m$ the unique maximizing signs for the reduction are $++$ and $-+$ respectively. Put $b_0=4$ in class I and $b_0=2$ in class II. The best value for destination $j$ exceeds that for $k$ by

$$
 2w_m(|V|-V)+b_0 w_o(w_m-N)>0.
$$

Now take $d_0=i$. The middle row has two cells, so we add the reductions at $(-\epsilon V,-\delta W)$ and $(-\epsilon W,-\delta V)$. Put $v=|V|$, $w=W$ and $h=\min(2w,4v)$. Since $w>v$, the minimum in the quadrant table for magnitudes $(w,v)$ is $2v$. Substitution according to the sign of $V$ gives the following total reductions divided by $w_m$.

| Class | Condition | $++$ | $+-$ | $-+$ | $--$ |
|---|---|---:|---:|---:|---:|
| I | $V\ge0$ | $2w+4v+h$ | $0$ | $2w+2v$ | $h+2v$ |
| II | $V\ge0$ | $0$ | $0$ | $h+2v$ | $0$ |
| I | $V<0$ | $2w$ | $h+4v$ | $2w+2v+h$ | $2v$ |
| II | $V<0$ | $h$ | $0$ | $0$ | $2v$ |

For $V\ge0$ the maxima in the first two rows are at most $4w_o,2w_o$ since $h\le2w$ and $w_o=w+v$. Destination $k$ achieves a reduction of $b_0w_ow_m$, so $i$ still costs at least $2w_o(w_m-N)$ more. For $V<0$ the class II maximum is $h\le4v$. After multiplication by $w_m$ this can cancel at most the $4w_mv$ term in $J_i-J_k$, leaving $k$ strictly better.

It remains to compare class I for $V<0$. Since $w>v$, only $-+$ gives the largest reduction. Here $w-2v=P-2Q+\nu(2P-Q)\ge0$, so $h=4v$. Using $w_o=w-v$ and $1-\nu=w+v$, the best value for $i$ minus the best value for $k$ is

$$
\begin{aligned}
 &2w_o(w_m-N)+4w_mv+4w_ow_m-w_m(2w+6v)\\
 &\qquad=2w_m\bigl[(3-N/w_m)w_o-(1-\nu)\bigr]=2w_m F.
\end{aligned}
$$

### Order of the switches and frame counts

In this paragraph a dot denotes differentiation along the profile in $P$. Since $\dot V=P\dot\nu+\nu+1>0$, $V(2/3)=-1/3$ and $V(3/4)=1/5$, there is a unique root $P_V$ of $V$. To show that $F$ too increases strictly, first bound the variation of $N/w_m$. The decrease of $\ell_0$ gives $\ell_0\le\sqrt{10}/8<2/5$ and $\dot r\le(2/5)\dot\nu$. We have

$$
\frac{N}{w_m}=\frac Qc+\frac{r}{c(1-r)},\qquad
\frac{d}{dP}\frac Qc=-\frac{Q}{c^3},\qquad |\dot c|<1,
$$

so $r\le1/5$ and $c^2\ge3/8$ imply

$$
\frac{d}{dP}\frac N{w_m}
 \le\frac{\dot r}{c(1-r)^2}+\frac{r|\dot c|}{c^2(1-r)}
 \le\frac{5\dot\nu}{2\sqrt6}+\frac23 .
$$

Since $w_o\le4/5$, $\dot w_o=2(1+\nu)+s\dot\nu$ and $3-N/w_m>2$,

$$
\dot F=(3-N/w_m)\dot w_o-w_o\frac{d}{dP}\frac N{w_m}+\dot\nu
 \ge4-\frac8{15}+\left(1-\frac2{\sqrt6}\right)\dot\nu>0.
$$

At $P=2/3$ we have $F=-1/6$. At $P_V$ we have $w_o=1-\nu$, hence $F=(2-N/w_m)w_o>0$. The unique root $P_F$ of $F$ therefore satisfies

$$
 2/3<P_F<P_V<3/4,\qquad
 a_\bullet=\left.\frac{P-c}{D-E}\right|_{P=P_\bullet},
 \qquad u_\bullet=1-a_\bullet/\kappa
 \quad(\bullet=F,V).
$$

Thus $a_F<a_V$ and $u_F>u_V$. In particular $F$ is positive wherever $V\ge0$. Adding the analyzer minima to the $++$ column of the input table gives the stated formula for $H$.

Write the destination $d_0$ followed by the two signs $(\epsilon,\delta)$ in order. In class I the choices are $(i,-+)$ for $F<0$, $(k,++)$ for $F>0$ and both at equality. Class II always takes $(k,-+)$. Class III takes $k$ throughout and also $j$ for $V\ge0$, with all four pairs of relative signs for each destination. Each choice allows both orders of the outer rows. Including the column signs gives the counts below.

| Profile position | I | II | III |
|---|---:|---:|---:|
| $P=2/3$ | $8$ | $8$ | $32$ |
| $2/3<P<P_V,\ P\ne P_F$ | $2$ | $2$ | $8$ |
| $P=P_F$ | $4$ | $2$ | $8$ |
| $P_V\le P\le3/4$ | $2$ | $2$ | $16$ |

These are the leading frames among the 96 that minimize the first variation. The threshold rescaling term $\theta f'$ is common to all of them. These first-order switches and counts alone do not determine the switch locations or multiplicities of exact optimal frame pairs at fixed positive $t$. Controlling increments of the remainder will let us both handle vanishing slack and resolve the actual class I switch near $a_F$.

## A uniform remainder up to threshold {#ou-native-cayley-slack-uniform}

Dividing the global $O(t^2)$ error by $u$ would lose uniformity near threshold. To gain a factor of $u$, we first show that the remainder vanishes at the endpoint, then compare the remainders of the same actual queries at different error levels.

### Cancellation at threshold

At $a=\kappa$ we have $P=3/4$ and

$$
\begin{aligned}
 (r,\nu,\tau_h)&=(1/5,3/5,3/5),\\
 (w_o,w_m,N,V,W)&=(4/5,\sqrt6/5,2/5,1/5,3/5).
\end{aligned}
$$

Now $(w_o,w_m,w_m,w_o)=(4/5)\omega$. Multiplying the present weighted sums by $25$ therefore recovers the two tables with factor $20$ in the [threshold calculation](#ou-native-cayley-low-guard-threshold-correction). In class order I, II, III the scaled input and analyzer minima are respectively

$$
\begin{aligned}
 &(20-7\sqrt6,\ 20-3\sqrt6,\ 20),\\
 &(32+8\sqrt6,\ 32+16\sqrt6,\ 32+24\sqrt6).
\end{aligned}
$$

Undoing the scale and taking the weighted mean, with $D=\sqrt{15}/4$ and $E=\sqrt{10}/4$, gives

$$
\begin{aligned}
 -f'(\kappa)&=\frac{3\sqrt{15}}{2(4+\sqrt6)},\\
 H(\kappa)&=\frac{52+b\sqrt6}{10(4+\sqrt6)}
            =-C_*f'(\kappa).
\end{aligned}
$$

Hence $F_1(\kappa)=0$. Measuring relative slack from the exact threshold makes the first-order change of $2\eta/d$ cancel the first-order setting contribution.

### Fixing the query list near threshold

Take $\delta_0>0$ small enough that $V,F>0$ on the closed interval $K_0=[\kappa-\delta_0,\kappa]$. Keep column signs $++$ and both outer orders. The retained charts have $(k,++)$ in class I, $(k,-+)$ in class II and either $j$ or $k$ with any relative signs in class III. In each class all these charts have $H_\Gamma=H$ throughout $K_0$. Every other chart has $H_\Gamma-H>0$ at the endpoint. Finiteness and continuity give a common positive lower bound after shrinking $K_0$. Thus $H_\Gamma-H\le C_2t$ places every minimizing pair in a retained chart for sufficiently small $t$.

In each active cell of a retained chart, a unique oriented derivative vector maximizes the support for each role. For inputs the maximizing vectors in transverse coordinate order are

| Cell | Axis and arguments | I | II | III |
|---|---|---:|---:|---:|
| $1$ | $j,\ (-A,C)$ | $(-2,0)$ | $(-2,0)$ | $(-2,0)$ |
| $2$ | $i,\ (B,-D_1)$ | $(2,2)$ | $(2,2)$ | $(2,0)$ |
| $3$ | $j,\ (B,D_1)$ | $(2,0)$ | $(2,0)$ | $(2,0)$ |
| $4$ | $i,\ (-A,-C)$ | $(-2,4)$ | $(-2,0)$ | $(-2,0)$ |

The table uses $C,D_1>0$, $2A>C$ and $2B>D_1$. For the analyzer on axis $i$, the class I arguments $(-N,-w_m)$ select $(-2,4)$ and the class II arguments $(N,-w_m)$ select $(2,2)$. Both choices are strict since $2N>w_m$. In class III the magnitudes are $(N,w_m)$ or $(w_m,N)$, so the signs select a unique corner of the rectangle. Since $w_m,N,V,W>0$, both arguments for $j$ and the first argument for $k$ are nonzero. Their maximizing vectors are unique as well.

Several actual letters can realize the same derivative vector and differ at higher orders. In each cell keep every admitted letter realizing the selected derivative in its role. Take all ordered input and analyzer pairs from these two lists and retain both labels. This list stays fixed throughout $K_0$. Every other active query misses the maximum in at least one role. Compactness and finiteness then give a common $m_0>0$ with $h_l-G\ge m_0$ for these queries.

### Transporting the two frames together

In each retained chart the fixed derivative choices make $h_l$ analytic on $K_0$. The inverse $T^{-1}$ is analytic and bounded with bounded first derivative. The equalization equations give the same properties for $X_0(a)$. Define

$$
 B_1(a)=\Gamma_a(tX_0(a)).
$$

Take any minimizing pair $A_f,B_f$ at $a_0\in K_0$ and construct $B_1$ in its own chart. Put $R(a)=B_1(a_0)^{\mathsf T}B_1(a)$ and transport the pair to $A_f R(a),B_f R(a)$. Both frames remain proper and agree with the initial pair at $a_0$. Write $O_{C^1}$ for bounds on both values and first derivatives in $a$. The bounds on $R,R'$ and the distances after equalization give

$$
\begin{aligned}
 B_f R-B_1(a)&=(B_f-B_1(a_0))R=O_{C^1}(t^2),\\
 A_f R-B_1(a)&=(A_f-B_1(a_0))R=O_{C^1}(t^2),\\
 (A_f-B_f)R&=O_{C^1}(d^2).
\end{aligned}
$$

Fix an actual query $(\sigma,v_0,n_0)$ and let $x=n_0^{\mathsf T}A_f Rv_0$, $y=n_0^{\mathsf T}B_f RU_\sigma v_0$ and $m=n_0^{\mathsf T}B_1(a)v_0$. Subtracting before division by $d$ gives

$$
\begin{aligned}
\frac{x-y}{d}
 &=n_0^{\mathsf T}\left[\frac{(A_f-B_f)R}{d}
        -B_f R\frac{U_\sigma-I}{d}\right]v_0\\
 &=-\sigma n_0^{\mathsf T}B_1(a)K v_0+O_{C^1}(t^2),\\
 x,\ y&=m+O_{C^1}(t^2).
\end{aligned}
$$

The mutual offset between the two frames is small enough that the first term remains $O_{C^1}(d)$ after division. In active cells the leading skew magnitude is at least $\sqrt6/4$ and the leading center magnitude at most $3/4$. Taking absolute values and evaluating the polar sines therefore preserve these error bounds.

During transport $\rho$ is fixed, so $2\eta/d=a+t\theta+O_{C^1}(t^2)$. Since $\eta,\eta'=O(d)$, the same expansion holds for $2\sin\eta/d$ and $\cos\eta=1+O_{C^1}(d^2)$. Thus for every active query

$$
\frac{\Psi_\eta}{d}
=|n_0^{\mathsf T}B_1(a)K v_0|-(a+t\theta)S(m)+O_{C^1}(t^2).
$$

Expand the explicit part on the right in $t$. Each letter is analytic in $t$ by its fixed quaternion formula. For a fixed alphabet the exponential defining $B_1$ uses that alphabet's $X_0(a)$. On the product of $K_0$ and a sufficiently small closed $t$ interval, the explicit part has uniformly bounded $\partial_t^2$ and $\partial_a\partial_t^2$. This extends each letter's formula with the admitted list held fixed and requires no $t$ derivative of $\rho$. Taylor expansion of the explicit part and of its $a$ derivative, followed by equalization, gives

$$
\begin{aligned}
 \frac{\Psi_\eta}{d}
 &=f(a)+t[L_l(X_0)+G-\theta S_l]+O_{C^1}(t^2)\\
 &=f(a)+t[F_1(a)-(h_l-G)]+O_{C^1}(t^2).
\end{aligned}
$$

### Two comparisons and normalization

For retained queries $h_l-G$ vanishes identically on $K_0$. For small enough $t$ every other active query scores at least $m_0t/2$ less after division by $d$. The five inactive cells have fixed leading deficits, so value bounds alone exclude them. At each transported pair the maximum signed separation is nonnegative. Its maximum interval gap divided by $d$, less $f+tF_1$, is therefore exactly the maximum of the remainders on the fixed list.

Write $R_\xi(a)$ for the remainder of query $\xi$ on this list. For any $a,b\in K_0$,

$$
 \left|\max_\xi R_\xi(b)-\max_\xi R_\xi(a)\right|
 \le\max_\xi|R_\xi(b)-R_\xi(a)|
 \le C_1 t^2|b-a|.
$$

The maximum inherits the same Lipschitz bound even when the maximizing letters or label change. Put

$$
 J_2(a)=g_{\rho a/\kappa}/d-f(a)-tF_1(a).
$$

Transport a minimizing pair at $a$ to give a trial at $b$. Equality at the start and the trial bound at the end give $J_2(b)-J_2(a)\le C_1t^2|b-a|$. Starting instead at a minimizer at $b$ gives the reverse inequality, even if the two starting charts differ. Since $g_\rho=f(\kappa)=F_1(\kappa)=0$,

$$
 |J_2(a)|\le C_1 t^2(\kappa-a)=C_1\kappa t^2u
 \qquad(a\in K_0).
$$

Elsewhere $u\ge\delta_0/\kappa$, so the global $O(t^2)$ value estimate already gives $O(t^2u)$, including both switches. The functions $f,F_1$ are analytic near threshold and vanish there. Thus $f/u,F_1/u$ are bounded there, and continuity and compactness bound them on the remaining interval. For $u>0$ multiply by

$$
\frac{d}{\rho u}
 =\frac{2}{\kappa u}\left(1-\frac{t C_*}{\kappa}+O(t^2)\right).
$$

This gives the normalized formula at the opening with error $O(t^2)$, with no restriction on how fast $u$ tends to zero with $t$.

## A local switch of class I frames at a finite launch {#ou-native-cayley-finite-switch}

Compare two types of midpoint frame near $a_F$. In the notation above, type $i$ has $(i,-+)$ and type $k$ has $(k,++)$, specifying the middle destination $d_0$ and the relative row signs $(\epsilon,\delta)$. Both types have column signs $++$ and allow either order of the outer rows. The chart containing $B_f$ determines the type. The flat frame $A_f$ ranges freely over $SO(3)$.

There are constants $h,t_0,C_3>0$ independent of launch and guard with the following property. Take any reduced rational $t$ with $0<t<t_0$ and any guard margin $\tau_2<\tau\le\tau_*$. Fix this launch and its 26 letters and let

$$
\begin{aligned}
 J_F&=[a_F-h,a_F+h]\subset(0,a_V),\\
 \eta&=\rho a/\kappa,\qquad a\in J_F .
\end{aligned}
$$

Let $G_i(a),G_k(a)$ be the actual minima of the maximum interval gap within the two types. Throughout $J_F$ we have $g_\eta=\min(G_i,G_k)$. The difference $G_i-G_k$ has exactly one zero $a_t$ on this interval. It lies in the interior and satisfies $|a_t-a_F|\le C_3t$.

Only type $i$ minimizes for $a<a_t$, both attain the minimum at $a=a_t$, and only type $k$ minimizes for $a>a_t$. Uniqueness concerns the crossing of the two minima. It leaves open which outer orders attain them and how many frame pairs minimize.

### Localization within each chart

At each $a$ the 96 centers are distinct. By continuity and compactness their pairwise distances are uniformly bounded below by a positive constant on $J_F$. Fix $R_0>0$ small enough that the images of the closed ball $\|Y\|\le R_0$ under the charts $\Gamma_a$ are disjoint and the rotation exponential has a smooth local inverse. In each chart put

$$
 G_\Gamma(a)=\min_{\substack{A_f\in SO(3)\\ \|Y\|\le R_0}}
 \max_{\mathcal Q}\Psi_\eta(x,y),\qquad B_f=\Gamma_a(Y).
$$

The objective is continuous on a fixed compact parameter domain, so the minimum is attained and varies continuously with $a$. The minimum within a type is the smaller of its two values of $G_\Gamma$. We need to locate the minimizing pairs of a type even when it loses globally. For this purpose we compare a trial and a lower bound inside the same ball.

Use the [cell estimates in the finite-frame stability proof](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability). For the set $\mathcal P_l$ of actual setting pairs in active cell $l$ put

$$
 \mathcal H_l(Y)=\max_{(n_0,v_0)\in\mathcal P_l}
 \left[|n_0^{\mathsf T}B_f K v_0|\cos\eta
 -\frac{2\sin\eta}{d}S(n_0^{\mathsf T}B_f v_0)\right].
$$

The skew magnitudes and polar sines stay uniformly away from zero. By the [four-cell expansion](#ou-native-cayley-slack-equalization), each term has derivative $L_l+O(t+R_0)$ in $Y$ throughout the ball. Bounding increments of the individual terms before taking the maximum gives

$$
 \mathcal H_l(Y)-\mathcal H_l(Z)
 =L_l(Y-Z)+O\bigl((t+R_0)\|Y-Z\|\bigr).
$$

The equalizing coordinate $Y_0=tX_0(a)$ lies inside the ball because $X_0$ is uniformly bounded. Write $Z_\Gamma=H_\Gamma+\theta f'$. Since $t^2=O(d)$, equalization gives $\mathcal H_l(Y_0)=f+tZ_\Gamma+O(d)$ for every $l$. Applying $\max_l L_l(X)\ge c_0\|X\|$ and choosing first $R_0$ and then $t$ small gives

$$
 \max_l\mathcal H_l(Y)
 \ge f+tZ_\Gamma+\tfrac12 c_0\|Y-Y_0\|-O(d).
$$

Take the trial $A_f=B_f=\Gamma_a(Y_0)$. The maximum actual score in each active cell divided by $d$ differs from $\mathcal H_l(Y_0)$ by $O(d)$, and the other five cells have fixed leading deficits. Hence $G_\Gamma/d\le f+tZ_\Gamma+O(d)$.

At any minimizing pair in this ball each report moves its center by at most $\eta$, so $|x-y|\le G_\Gamma+2\eta=O(d)$. Remove the contribution of $U_\sigma-I=O(d)$ and test actual settings approaching the three axes in each role. Both bases have uniformly bounded inverses and all nine pairs occur, so $A_f-B_f=O(d)$.

Choose $(n_l,v_l)$ attaining $\mathcal H_l(Y)$ in each cell and put $m_l=n_l^{\mathsf T}(A_f-B_f)v_l$. By $\max_\pm|u\pm v|=|u|+|v|$, the larger absolute center difference over both labels is $|m_l|+d|n_l^{\mathsf T}B_f K v_l|+O(d^2)$. Both polar sines differ from $S(n_l^{\mathsf T}B_f v_l)$ by $O(d)$, so

$$
 \mathcal H_l(Y)+|m_l|/d-O(d)
 \le G_\Gamma/d\le f+tZ_\Gamma+O(d).
$$

The growth bound gives $\|Y-Y_0\|=O(d)$. The increment estimate now gives $\mathcal H_l(Y)=f+tZ_\Gamma+O(d)$ in every cell, so all four $m_l$ are $O(d^2)$.

Replacing the settings by their limiting axes costs $O(t\|A_f-B_f\|)$. In the original row order, columns $i,j$ lack only rows 1 and 3 respectively. Write $A_{f,\ell},B_{f,\ell}$ for column $\ell$ of the two frames. The missing difference in $(A_{f,\ell}+B_{f,\ell})\cdot(A_{f,\ell}-B_{f,\ell})=0$ has coefficient of magnitude $2P+O(t)$, so the other two entries control it. The third column follows by cross products. Thus $\|A_f-B_f\|\le O(d^2)+O(t)\|A_f-B_f\|$. Absorbing the last term gives

$$
\begin{aligned}
 G_\Gamma/d&=f+tZ_\Gamma+O(t^2),\\
 B_f&=\Gamma_a(tX_0+O(t^2)),\qquad A_f-B_f=O(d^2).
\end{aligned}
$$

### The queries retained by each type

At $a_F$ the [first-order comparison](#ou-native-cayley-slack-switches) gives exactly four charts attaining $H$, two for each type. By finiteness and continuity, after shrinking $h$ all other charts have a common positive lower bound on $H_\Gamma-H$ throughout $J_F$. For a global minimizer the [finite-frame estimate](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability) places $B_f$ inside one of the balls. Its cost must equal that ball's minimum. The first-order margin times $t$ dominates the uniform second-order errors, so $g_\eta=\min(G_i,G_k)$.

The two orders of each type share the same $Z_\Gamma$, denoted by $Z_i,Z_k$ for the respective types. The input sums agree and the analyzer sums differ by $2w_m F$, giving

$$
 \Delta(a)=Z_i-Z_k=\frac{w_m F}{w_o+w_m}.
$$

On $J_F$ we have $P>2/3$ and $V<0$. Put $v=-V,\ w=W$, so $w-2v=P-2Q+\nu(2P-Q)>0$. Both types use the four vectors in the class I column of the [input table near threshold](#ou-native-cayley-slack-uniform), namely $(-2,0),(2,2),(2,0),(-2,4)$, since $C,D_1>0$ and $2A>C,\ 2B>D_1$. Applying the row permutation and signs to the analyzer coefficients gives the following transverse coordinates and maximizing derivatives. Exchanging the outer rows only reorders terms of equal weight.

| Type | Tested axis | Support arguments | Maximizing derivative |
|---|---|---|---|
| $i$ | $j$ | $(w_m,N)$ | $(2,0)$ |
| $i$ | $k$ | $(-w_m,N)$ | $(-4,2)$ |
| $i$ | $i$ | $(-v,-w),\ (w,v)$ | $(2,2),\ (2,2)$ |
| $k$ | $i$ | $(-N,-w_m)$ | $(-2,4)$ |
| $k$ | $j$ | $(-N,-w_m)$ | $(-2,-4)$ |
| $k$ | $k$ | $(v,-w),\ (-w,v)$ | $(0,2),\ (-4,2)$ |

On axis $i$ the difference of the two candidate scores is $(x,y)\cdot[(2,2)-(-2,4)]=2(2x-y)$. For type $i$ the two signs are positive by $w>2v$ and $2w>v$, respectively. For type $k$ the sign is negative by $2N>w_m$. Both arguments on axis $j$ and the first on axis $k$ are nonzero, so these choices are strict too.

In each chart every cell therefore has a fixed, unique maximizing derivative in each role. Keep every actual letter realizing it, all ordered pairs from the two lists and both labels. Every omitted active query loses strictly in at least one role. Compactness and finiteness give a uniform margin $h_l-G\ge m_0>0$.

### Transport within the same chart

In any fixed chart of either type the selected derivatives make $h_l$ and $X_0$ analytic with bounded first derivatives on $J_F$. Again put $B_1(a)=\Gamma_a(tX_0(a))$. Starting from a pair attaining $G_\Gamma$ at $a_0\in J_F$, use the [joint transport above](#ou-native-cayley-slack-uniform) and multiply both frames on the right by $R(a)=B_1(a_0)^{\mathsf T}B_1(a)$. Then

$$
\begin{aligned}
 B_f R-B_1(a)&=(B_f-B_1(a_0))R=O_{C^1}(t^2),\\
 (A_f-B_f)R&=O_{C^1}(d^2).
\end{aligned}
$$

Remove the chart factors from $B_f R$ by multiplying on the left by $(D_e\Pi B(P))^{\mathsf T}$ and on the right by $\operatorname{diag}(\alpha,\beta,1)$. The resulting rotation is within $O(t^2)$ of $\exp([tX_0(a)]_\times)$. Smoothness of the rotation logarithm near the identity gives a rotation vector $tX_0(a)+O(t^2)$ of norm less than $R_0$ throughout $J_F$. Thus the transported pair is admissible in the very same chart.

Keep $\rho$ and the actual alphabet fixed, with the curved route acting in the order $B_f R U_\sigma$. The two offset estimates above are precisely the bounds used in the transport expansion for each query. In active cells the skew magnitudes and sines stay away from zero, and the explicit part still has bounded mixed derivative $\partial_a\partial_t^2$. Taylor expansion of the explicit part requires no derivative of an optimizer or a maximum. Equalizing in this chart gives

$$
 \Psi_\eta/d=f+t[Z_\Gamma-(h_l-G)]+O_{C^1}(t^2).
$$

The maximum interval gap of the transported trial divided by $d$, less $f+tZ_\Gamma$, is exactly the maximum of the remainders on the fixed list. Every other active query falls short by at least $m_0t/2$ and the five inactive cells have fixed leading deficits. The maximum is Lipschitz with constant at most $C_4t^2$ since the absolute difference of two maxima is bounded by the largest absolute difference of corresponding entries.

Put $E_\Gamma=G_\Gamma/d-f-tZ_\Gamma$. Transport from $a$ to $b$ gives equality at the start and an upper bound at the end, so $E_\Gamma(b)-E_\Gamma(a)\le C_4t^2|b-a|$. Transport back from a minimizer at $b$ for the opposite bound.

Within a type the subtracted term is common to both orders. Taking the smaller of the two remainders preserves the bound by the same inequality as for maxima, applied after negation. Thus

$$
\begin{aligned}
 L_t(a)&=(G_i-G_k)/d=t\Delta(a)+R_t(a),\\
 \|R_t\|_\infty+\operatorname{Lip}_{J_F}R_t&\le C_5t^2.
\end{aligned}
$$

### A unique crossing

A value bound alone can only confine the zeros to a neighborhood of $a_F$. To rule out repeated crossings, recall that $F(P_F)=0$ and $\dot F(P_F)>0$, where the dot denotes differentiation in $P$. Hence

$$
 \Delta'(a_F)=
 \left.\frac{w_m}{w_o+w_m}\right|_{a_F}\dot F(P_F)p'(a_F)>0.
$$

Shrink $h>0$ independently of $t$ so that $\Delta'\ge m>0$ on $J_F$. For $a<b$ the Lipschitz estimate gives

$$
 L_t(b)-L_t(a)\ge (tm-C_5t^2)(b-a)>0
$$

for sufficiently small $t$. Since $\Delta(a_F)=0$, the left endpoint value is at most $-tmh+C_5t^2<0$ and the right endpoint value is at least $tmh-C_5t^2>0$. Continuity and strict increase give a unique interior zero with $m|a_t-a_F|\le|\Delta(a_t)|\le C_5t$. This gives the location bound with $C_3=C_5/m$.

The sign of the difference determines the minimizing type on either side. At the zero each of the two disjoint unions of charts attains the global minimum, so both types occur.

## The slope from the left at a finite launch {#ou-native-cayley-slack-slope}

Fix $t$ and the actual menu. The uniform bound on the normalized remainder constrains possible limits. To prove existence, put $e=\rho-\eta$ and use $z=\sin e$ as the variable for $0<e<\rho$. Then

$$
\begin{aligned}
 \cos\eta&=\cos\rho\sqrt{1-z^2}+\sin\rho\,z,\\
 \sin\eta&=\sin\rho\sqrt{1-z^2}-\cos\rho\,z.
\end{aligned}
$$

Here $\cos\rho,\sin\rho$, the actual settings and $U_\sigma$ are constants. Both centers are polynomial in the frame entries. Each square root and absolute value can be expressed by a squared equality and a nonnegativity constraint. Thus $\Psi_\eta$ is semialgebraic in $z$ and the two frames, with real coefficients. The equations $A^{\mathsf T}A=I$ and $\det A=1$ define the compact semialgebraic set $SO(3)$.

We use the Tarski–Seidenberg projection theorem, which says that coordinate projections of semialgebraic sets are semialgebraic. See Bochnak, Coste and Roy, [*Real Algebraic Geometry*](https://doi.org/10.1007/978-3-662-03718-8) (Springer, 1998, §2.2). Let $M_z(A_f,B_f)$ be the maximum signed separation over the queries. Its graph is specified by requiring every score to be at most the proposed value and at least one to equal it. This maximum is continuous and attains its minimum on $SO(3)^2$. Thus $(z,y)$ lies on the graph of the minimum if and only if

$$
\begin{aligned}
 &\exists\,(A_f,B_f)\in SO(3)^2 \quad M_z(A_f,B_f)=y,\\
 &\nexists\,(\widetilde A,\widetilde B)\in SO(3)^2
                 \quad M_z(\widetilde A,\widetilde B)<y .
\end{aligned}
$$

The first condition is a projection and the second the complement of a projection. Intersecting them and dividing by $z>0$ shows that $g_{\rho-e}/z$ is semialgebraic as a function of $z$. It lies between $0$ and $2e/z$, hence is bounded near zero. If its lower and upper limits differed, a level strictly between them would give disjoint semialgebraic sets of arguments below and above that level, both accumulating at zero. A semialgebraic subset of the line is a finite union of intervals and points, since finitely many nonzero polynomials have only finitely many real roots. Both sets would therefore contain an interval $(0,\varepsilon)$, a contradiction. Since $z/e\to1$, the limit of $g_{\rho-e}/e$ exists.

Now let $u\downarrow0$ at fixed $t$. The error bound in the normalized formula is independent of $u$ and remains $O(t^2)$ in the limit. Since $a-\kappa=-\kappa u$, any differentiable function $\varphi$ vanishing at the endpoint satisfies $\varphi(a)/u\to-\kappa\varphi'(\kappa)$. Applying this to $f$ and $F_1-C_*f/\kappa$ gives the constant and linear coefficients of the slope

$$
\begin{aligned}
 -2f'(\kappa)&=\frac{3\sqrt{15}}{4+\sqrt6},\\
 -2\left[F_1'(\kappa)-\frac{C_*}{\kappa}f'(\kappa)\right]
 &=-2\bigl[H'(\kappa)+C_*f''(\kappa)\bigr].
\end{aligned}
$$

This slope measures the gap per unit of remaining angular slack $e$. The left derivative of $g_\eta$ with respect to $\eta$ is its negative.

The linear coefficient can be evaluated with just first derivatives of the profile parameters. On $K_0$ we have $A+N=2Q$, $V>0$ and $F>0$, so $T_0=2(w_o+w_m)H$ reduces to

$$
T_0=8w_oQ+4w_m B+\lambda_1 w_o C+\lambda_2 w_m D_1+\lambda_3 w_o w_m,
$$

where $(\lambda_1,\lambda_2,\lambda_3)$ equals $(-4,-2,2),(0,-2,4),(0,0,6)$ in classes I, II, III respectively. Over a common denominator the numerator of $H+C_*f'$ vanishes at $\kappa$. Thus the linear coefficient is

$$
\left.\frac{2C_*(w_oD+w_mE)'-T_0'}{w_o+w_m}\right|_{a=\kappa},
\qquad
p'(a)=\frac{c(D-E)}{w_o+w_m}.
$$

### Closed forms for the linear coefficients

For the endpoint calculation put $x=\sqrt6,\ y=\sqrt{15}$ and $M=w_oD+w_mE$. Primes denote derivatives in $a$ and dots denote derivatives along the profile in $P$. The preceding formula and the threshold values give

$$
\begin{aligned}
 (c,D,E)&=(x/4,y/4,xy/12),\\
 (B,C,D_1)&=(x/10,x/20,3/10),\\
 M&=3y/10,\qquad w_o+w_m=(4+x)/5,\\
 p'(\kappa)&=y(3x-7)/16,\\
 \dot a&=1/p'(\kappa)=16(7+3x)/(5y).
\end{aligned}
$$

Thus $\beta=p'(\kappa)(2C_*\dot M-\dot T_0)/(w_o+w_m)$. Using $\dot c=-s/c,\ \dot D=Q/D,\ \dot E=s/E$ gives

$$
\begin{aligned}
 (\dot Q,\dot s,\dot c,\dot D,\dot E)
 &=(-1,2,-x/3,1/y,x/y),\\
 \dot r&=\dot a Q/D-a/D^3=16(1+x)/25,\\
 \dot\nu&=\dot a c/E+a\dot c/E^3=(80+48x)/25.
\end{aligned}
$$

Applying the product rule to the weights and input coefficients yields

$$
\begin{aligned}
 75(\dot w_o,\dot w_m)&=(360+72x,-72-32x),\\
 75(\dot B,\dot C,\dot D_1)&=(-216-70x,72+7x,210+72x),\\
 \dot M&=D\dot w_o+w_o\dot D+E\dot w_m+w_m\dot E\\
 &=12(7+x)/(5y).
\end{aligned}
$$

Separate the four contributions to $T_0$ before applying their coefficients. We obtain

$$
\begin{aligned}
 (U_1,U_2,U_3,U_4)&=(8w_o Q+4w_m B,\ w_o C,\ w_m D_1,\ w_o w_m),\\
 375(\dot U_1,\dot U_2)&=(-864-288x,\ 396+118x),\\
 375(\dot U_3,\dot U_4)&=(324+162x,\ 144+232x).
\end{aligned}
$$

Take the dot product of $(1,\lambda_1,\lambda_2,\lambda_3)$ with $(\dot U_1,\dot U_2,\dot U_3,\dot U_4)$. The subscript $b$ below lists the three values in order $1,13,24$. Using $y^2=15$ and $x^2=6$ gives

$$
\begin{aligned}
 \tfrac{375}{4}(\dot T_0)_b&=
 (-702-155x,\ -234+79x,\ 276x),\\
 \tfrac{375}{4}\,2C_*\dot M&=2(52+bx)(7+x).
\end{aligned}
$$

Writing $R_b=\tfrac{375}{4}(2C_*\dot M-\dot T_0)$, we find

$$
\begin{aligned}
 (R_1,R_{13},R_{24})&=(1442+273x,\ 1118+207x,\ 1016+164x),\\
 \beta&=\frac{(3x-7)R_b}{20y(4+x)}.
\end{aligned}
$$

Expanding the numerator with $x^2=6$ gives the three radicals at the opening. Since $54>49$, the common factor has $3x-7>0$. Also $R_1-R_{13}=324+66x$, $R_{13}-R_{24}=102+43x$ and $R_{24}>0$, proving strict decrease and positivity of the three coefficients.

At the same sufficiently small $t$, the difference of actual positive slopes between successive classes is $t$ times the corresponding positive coefficient difference plus $O(t^2)$. The error bound is uniform over all six menus. Thus class I has a strictly larger slope than class II, which in turn has a strictly larger slope than every class III menu. All four class III menus have the same slope exactly.

To see the exact equivalence, put $Z_L=\bar qLq\bar L$. Then $r=Z_L(L\bar R)$, and the no-flip address with that left factor has $r=Z_L$. For two sign flips, multiplication gives $L\bar R\in\{\pm i,\pm j,\pm k\}$, so conjugation by $L\bar R$ sends $i$ to $\pm i$. The two readouts are therefore equal up to sign at every launch.

By the address table, the flips $13,23,12,13$ in its four row orders, and their simultaneous negations, supply such a distance-two address for each of the eight left factors by level $3$. Levels $4$ through $6$ add only the corresponding no-flip addresses. For any frame pair and either route, replacing an input or analyzer by its negative changes $(x,y)$ to $(-x,-y)$. Each polar angle $p$ becomes $\pi-p$, and both scalar report intervals are reflected, including any clipping. The angular discrepancy and interval distance are preserved. The four menus thus give equal maxima for every frame pair, and consequently the same $\rho$, $g_\eta$ and left slope at a fixed launch.
