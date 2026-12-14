# The exact lowest-guard Cayley profile

`MODEL / ARGUED`. The lowest Cayley guard branch has an exact limiting scalar separation at every relative angular slack. A single parameter gives the value, and exactly 96 proper frames attain it. At finite launches, nearly optimal frame pairs stay close to this family, and the limiting normalized gap approximates the finite one uniformly down to arbitrarily small positive slack. [Guarded Cayley comparison](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

## The profile and its minimizing frames {#ou-native-cayley-low-guard-exact-profile}

For a row of $B\in SO(3)$ let $M\ge m$ be the two absolute entries in its first two columns. With $\kappa=\sqrt{3/5}$ define $f(a)=\min_B\max_{\rm rows}(M-a\sqrt{1-m^2})_+$ for $0\le a\le\kappa$. For $p\in[2/3,3/4]$ put

$$
q=1-p,\qquad c=\sqrt{2pq},\qquad D=\sqrt{1-q^2},\qquad E=\sqrt{1-c^2}.
$$

There is a unique $p$ such that $p-aD=c-aE$, and $f(a)$ is this common value. Equivalently the graph is parametrized by $a=(p-c)/(D-E)$ and $f=(cD-pE)/(D-E)$. The three absolute row pairs of a minimizing frame are $(p,q),(c,c),(q,p)$ in any order. The signed product in the $(c,c)$ row has the opposite sign from both other products. Each first-column sign is free and the third column is the cross product of the first two. These choices give exactly 96 frames at every $a$, including both endpoints.

## Constructing an attaining frame

Write $H=p-aD$ and $G=c-aE$. On the parameter interval $D>E$ and

$$
H_p=1-aq/D>0,\qquad G_p=(1-2p)(1+ac/E)/c<0.
$$

At $p=2/3$ the difference $H-G=-a(D-E)$ is nonpositive. At $p=3/4$ both $p/D$ and $c/E$ equal $\kappa$, so $H-G=(\kappa-a)(D-E)\ge0$. The root $p(a)$ is unique and extends analytically past each endpoint by the implicit function theorem. Its derivative $(D-E)/(H_p-G_p)$ is positive. The common value $b=G$ has derivative $G_p p'(a)-E<0$. It ranges from $2/3$ to zero, so $b\ge0$ throughout. The proper frame

$$
B(p)=\begin{pmatrix}p&q&c\\-c&c&p-q\\-q&-p&c\end{pmatrix}
$$

has orthonormal first two rows and their cross product as its third row, using $p+q=1$ and $c^2=2pq$. The three scores are all $b$.

## The lower bound and equality

Take an arbitrary frame of objective at most $b$. For an absolute row pair $(x,y)$, with $x^2+y^2\le1$, both $x-a\sqrt{1-y^2}$ and $y-a\sqrt{1-x^2}$ are at most $b$. Indeed if $x\ge y$, subtracting the second score from the first gives $(x-y)(1-a(x+y)/(\sqrt{1-y^2}+\sqrt{1-x^2}))$, which is nonnegative since the denominator is at least $x+y$. The case $y\ge x$ follows by exchanging the coordinates.

Set $P=p^2$, $Q=q^2$ and $C=c^2$, so $P+Q+C=1$. Define $F(r)=(b+a\sqrt{1-r})^2$ on $[0,1]$. The inequality $x^2\le F(y^2)$ holds, and $F$ is concave by expansion because $ab\ge0$. Its values at $Q,C$ are $P,C$. The tangent slopes there are $-\tau,-\nu$, where $\tau=ap/D$ and $\nu=ac/E$. Thus every absolute row pair satisfies the following bounds in either coordinate order.

$$
x^2+\tau y^2\le P+\tau Q,\qquad x^2+\nu y^2\le(1+\nu)C.
$$

These lines also apply when $F$ is affine, which includes the two endpoints.

We have $0\le\tau\le\nu<7/10$ and $\tau\le3/5$. In fact $\tau\le\kappa\sqrt{p/(2-p)}\le3/5$ and $\nu\le2\sqrt3/5<7/10$. The difference is $\nu-\tau=ab(1/E-1/D)\ge0$. Completing the square gives $ab=a(c-aE)\le C/(4E)\le1/(3\sqrt5)$. Using $E\ge\sqrt5/3$ and $D\le\sqrt{15}/4$ then gives $\nu-\tau\le1/5-4/(15\sqrt3)<1/20$. In particular

$$
\beta=\frac{\nu-\tau}{1-\tau^2}<\frac1{12},
\qquad
0<\chi=\frac{1-\tau\nu}{1-\tau^2}\le1.
$$

The three signed products in the first two columns sum to zero, so one absolute product equals the sum of the other two. This also holds if some products vanish. Write the isolated pair as $(\sqrt X,\sqrt Y)$ with $X\ge Y$ by exchanging columns if needed. Write the other pairs as $(x,y),(z,w)$, ordered so that $xw\ge yz$. Then

$$
\sqrt{XY}=xy+zw,\qquad x^2+z^2=1-X,\qquad y^2+w^2=1-Y.
$$

The $\nu$ bound on the isolated row gives $Y\le C$. Put $d_0=C-Y$ and $\ell=C+\nu d_0-X$. Both are nonnegative and $d_0\le C$. The arithmetic-mean bound gives

$$
\sqrt{XY}\le C-(1-\nu)d_0/2-\ell/2.
$$

Use the $\tau$ bounds on $(x,y)$ and $(w,z)$ and the column norms. They give

$$
z^2-\tau y^2\ge(1-\tau)Q-\nu d_0+\ell,\qquad
y^2-\tau z^2\ge(1-\tau)Q+d_0.
$$

Taking the first inequality plus $\tau$ times the second and then the second plus $\tau$ times the first gives

$$
z^2\ge Q-\beta d_0+\frac{\ell}{1-\tau^2},\qquad
y^2\ge Q+\chi d_0+\frac{\tau\ell}{1-\tau^2}.
$$

Define positive comparison coordinates by $z_0^2=Q-\beta d_0$, $y_0^2=Q+\chi d_0$, $x_0^2=P-\tau\chi d_0$ and $w_0^2=P+\tau\beta d_0$. Here $C/Q=2p/q\le6$ gives $z_0^2\ge Q/2$, and $P-\tau(Q+\chi d_0)\ge4/9-(3/5)(5/9)=1/9$. The identities $\beta+\tau\chi=\nu$ and $\chi+\tau\beta=1$ give

$$
x_0^2+z_0^2=1-X-\ell,\qquad y_0^2+w_0^2=1-Y.
$$

The bounds on $z,y$ and the column norms imply $z\ge z_0$, $y\ge y_0$, $x^2\le x_0^2-\tau^2\ell/(1-\tau^2)$ and $w^2\le w_0^2-\tau\ell/(1-\tau^2)$. In particular $x,w>0$ because $xw\ge yz>0$. For $\theta=\arctan(z/x)$ and $\phi=\arctan(y/w)$, these comparisons imply $\theta\ge\theta_0$ and $\phi\ge\phi_0$ for the corresponding comparison angles. Also $\theta+\phi\le\pi/2$ by $xw\ge yz$. Since $xy+zw$ is the product of the lengths of $(x,z)$ and $(y,w)$ times $\sin(\theta+\phi)$, the norm bounds and monotonicity of sine yield $xy+zw\ge x_0y_0+z_0w_0$. Equality forces both lengths and both angles to agree.

Now $(x_0y_0)^2-PQ=\chi d_0[P-\tau(Q+\chi d_0)]\ge0$, so $x_0y_0\ge pq$. As $w_0\ge p$ and $z_0\ge q/\sqrt2\ge2q/3$,

$$
pq-z_0w_0\le p(q-z_0)=\frac{p\beta d_0}{q+z_0}\le\frac{3d_0}{20}.
$$

The last step uses $p/q\le3$ and $\beta<1/12$. Combining these comparisons gives

$$
C-3d_0/20\le xy+zw=\sqrt{XY}\le C-(1-\nu)d_0/2-\ell/2.
$$

Since $(1-\nu)/2>3/20$, this forces $d_0=\ell=0$ and $X=Y=C$. Equality in the planar comparison then forces $(x,y,z,w)=(p,q,q,p)$. This proves the lower bound and fixes the absolute pairs even at $b=0$. Their products have magnitudes $pq,C,pq$ with $C=2pq$, so the isolated product must have the opposite sign from the others. Conversely these sign choices and $P+Q+C=1$ give orthonormal columns. There are six row orders, two choices of isolated product sign and eight independent first-column signs. The second-column signs and the proper completion are then fixed. The three absolute pairs are distinct also at $a=0$ and at $a=\kappa$.

## Relative slack and threshold

At equal relative slack $u=(\rho-\eta)/\rho\in(0,1]$, take $a=\kappa(1-u)$. The published uniform comparison gives the lowest-branch limiting normalized gap as $2f(a)/(\kappa u)$, now specified by the exact parametric formula. Its value at zero angular error, $u=1$, is $4/(3\kappa)$. As $u$ tends to zero it tends to $-2f'(\kappa)$. Implicit differentiation gives $-f'=(E H_p-D G_p)/(H_p-G_p)$. At $a=\kappa$ we have $H_p=4/5$ and $G_p=-4/(5c)$, giving the limiting value $2(D+cE)/(1+c)=3\sqrt{15}/(4+\sqrt6)$. This agrees with the leading coefficient in the exact finite-launch threshold estimate in the guarded comparison. [Relative-slack comparison and finite-launch error estimates](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

## Sharp bounds over relative slack {#ou-native-cayley-low-guard-sharp-bounds}

The limiting normalized interval gap decreases strictly as the relative slack $u$ increases. Its minimum is $4/(3\kappa)$ at $u=1$, and its supremum for $0<u\le1$ is the limit $3\sqrt{15}/(4+\sqrt6)$ as $u\downarrow0$. At the exact threshold both the interval gap and the slack vanish.

To see this, differentiate along the root $a(p)$, with primes in this paragraph denoting derivatives in $p$. Both $D$ and $E$ increase. Also $q/D<3/8$, $a<4/5$, $-G_p\ge1/2$, and $D-E<1/4$ since $D<31/32$ and $E>23/32$. Therefore $H_p>7/10$ and $a'=(H_p-G_p)/(D-E)>24/5$. Put $r=aq/D$. Then $r'=a'q/D-a/D^3>0$ because $a/(qD^2)<18/5$. Similarly $\nu'=a'c/E+ac'/E^3>0$ since $c>3/5$, $E^2\ge5/9$, and $|c'|<1$ give $a|c'|/(cE^2)<12/5$.

Consequently $H_p=1-r$ decreases and $-G_p=(2p-1)(1+\nu)/c$ increases. The weight $(-G_p)/(H_p-G_p)$ on $D$ in $-f'(a)$ increases. Since $D>E$ and both increase, $-f'(a)$ increases strictly with $a$. Thus $f$ is strictly concave. As $f(\kappa)=0$, the ratio $f(a)/(\kappa-a)$ is the average of $-f'$ on $[a,\kappa]$ and increases strictly with $a$. Substituting $a=\kappa(1-u)$ gives the claim.

## Stability of the minimizing frames {#ou-native-cayley-low-guard-frame-stability}

Let $\mathcal M_a\subset SO(3)$ be the 96 minimizing frames and let $\mathcal F_a(B)$ denote the row objective defining $f(a)$. There are absolute constants $C_1,C_2>0$ such that for every $0\le a\le\kappa$ and $B\in SO(3)$,
$$
 C_1\,\operatorname{dist}(B,\mathcal M_a)
 \le \mathcal F_a(B)-f(a)
 \le C_2\,\operatorname{dist}(B,\mathcal M_a).
$$
The distance uses the Frobenius norm. In particular the stability is linear up to the threshold, where the objective uses its positive part at a zero minimum.

The objective is the maximum of zero and the six signed scores $|B_{r,3-j}|-a\sqrt{1-B_{rj}^2}$ for $j=1,2$. The sine term is $\|e_r\times B e_j\|$, where $e_r,e_j$ are the corresponding coordinate vectors. The triangle inequality gives the upper bound.

By signed row and column permutations it suffices to compute at the proper frame with first two columns $(c,p,q)^{\mathsf T}$ and $(c,-q,-p)^{\mathsf T}$. Its third column is $(-s,c,-c)^{\mathsf T}$ with $s=p-q$. In right exponential coordinates $(x,y,z)$, use the tangent matrix
$$
 \begin{pmatrix}
 0&-z&y\\ z&0&-x\\ -y&x&0
 \end{pmatrix}.
$$
Four scores equal $f(a)$. They are the two scores in the first row and the scores with input column 2 in row 2 and input column 1 in row 3. Their differentials are given by
$$
\begin{aligned}
 &(1-\nu)c z+s(y-\nu x),\\
 &-(1-\nu)c z+s(\nu y-x),\\
 &(-q+rp)z-c(y+rx),\\
 &(q-rp)z+c(x+ry),
\end{aligned}
\qquad r=aq/D,\quad \nu=ac/E.
$$
Indeed the first two column changes are $z B e_2-y B e_3$ and $-z B e_1+x B e_3$. Differentiating the complementary absolute entries and the sine terms gives the four displayed forms.

The averages of the first and last two forms are opposite positive multiples of $y-x$. Hence a strictly positive convex combination of all four is zero. On $x=y$, the first and third forms in coordinates $(z,x)$ have determinant $-(1-\nu)(q+rp)\ne0$, using $c^2=2pq$ and $s=p-q$. Thus the common kernel of the four forms is zero. Their maximum is bounded below by a positive multiple of $\|(x,y,z)\|$, uniformly in $a$, by compactness of the parameter interval and unit tangent sphere.

All four scores are smooth with bounded second derivatives in a fixed neighborhood of the displayed frames. Taylor's formula then proves the lower bound near $\mathcal M_a$. It applies also at $a=\kappa$ because the positive part cannot decrease any of the four signed scores. The finitely many equality frames vary continuously with $a$. On the compact set of pairs $(a,B)$ at a fixed positive distance from $\mathcal M_a$ the objective excess has a positive minimum, which extends the lower bound to all $B$.

## Nearly optimal frames at a finite launch {#ou-native-cayley-finite-frame-stability}

Use the finite Cayley comparison with $0<\tau\le\tau_*$ and $0\le\eta\le\rho$. The pair of frames is $A,B$ as in the guarded comparison, $d=\sin(\Phi/2)$, and $a=\kappa\eta/\rho$. Denote the largest interval gap for the pair by $\mathcal D_\eta(A,B)$, whose minimum is $g_\eta$. If $\mathcal D_\eta(A,B)\le g_\eta+\varepsilon$ and $\varepsilon/d$ is at most a sufficiently small fixed constant, then uniformly over the lowest guard branch
$$
 \operatorname{dist}(B,\mathcal M_a)=O(t+\varepsilon/d),
 \qquad \|A-B\|=O(d^2+\varepsilon).
$$
The estimates include the threshold $\eta=\rho$. [Guarded Cayley frame and interval definitions](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

The threshold expansion gives $2\eta/d=a+O(t)$. The leading-profile estimate and the Lipschitz bound of $f$ in its argument give $g_\eta=df(a)+O(dt)$. Here the same row variational formula is defined for all real arguments when $2\eta/d$ exceeds $\kappa$ by $O(t)$, and every row slope has magnitude at most one. Each pair of scalar centers differs by $O(d)$ because their intervals have gap $O(d)$ and each report moves a center by at most $\eta$. Testing settings that approach the three coordinate axes in both roles gives $A-B=O(d)$ by the bounded inverses of those two bases and $U_s-I=O(d)$.

For a row choose a coordinate-axis input associated to $m$ and its coordinate-axis analyzer, using the actual available settings approaching those axes, up to sign. The largest absolute center difference across the two labels is
$$
 |N^{\mathsf T}(A-B)V|+d\,|N^{\mathsf T}BKV|+O(d^2).
$$
The centers have magnitude $m+O(t)$, since $A-B=O(d)$. Their polar sines are $\sqrt{1-m^2}+O(t)$, with $m\le1/\sqrt2$. Each center moves by at most $\eta\sqrt{1-m^2}+O(dt)$ to its interval endpoints. Since $|N^{\mathsf T}BKV|=M+O(t)$, dropping the first term yields $d\mathcal F_a(B)\le\mathcal D_\eta(A,B)+O(dt)$ by maximizing over rows and taking positive parts. Thus the leading stability bound gives a frame $B_0\in\mathcal M_a$ at the required distance from $B$.

To sharpen the bound on $A-B$, retain the actual settings. Write $B_0=P B^\circ Q$ using the proper representative $B^\circ$ from the stability proof and signed permutations $P,Q$. In a small angle chart put $B(X)=P B^\circ\exp H(X)Q$, and index the cells in the coordinates of $B^\circ$. Since $Q$ preserves the first two coordinate axes as a set, it conjugates $K$ to $K$ or $-K$. The menu contains both route labels for every setting pair. Index the four active cells by $i$ and let $L_i$ be the four linear forms above in these coordinates. Define
$$
 H_i(X)=\max_{(N,V)\text{ in cell }i}
 \left[
 |N^{\mathsf T}B(X)KV|\cos\eta
 -\frac{2\sin\eta}{d}\sqrt{1-(N^{\mathsf T}B(X)V)^2}
 \right].
$$
Each maximum is over actual settings with those limiting axes up to sign, so every cell is represented. The sign choices for the calculation leave the absolute score invariant. The skew and the polar sine for these settings are bounded away from zero. For a chart of radius $R$, every smooth term in the maximum has derivative $L_i+O(t+R)$, using $2\eta/d=a+O(t)$. Bounding the increments of every term before taking its maximum gives
$$
 H_i(0)=f(a)+O(t),\qquad
 H_i(X)-H_i(Y)=L_i(X-Y)+O\bigl((t+R)\|X-Y\|\bigr).
$$

There is an $X^\#=O(t)$ in the chart at which the four values equal some $\gamma$. Indeed the map $T=(L_i-L_4)_{i=1}^3$ is uniformly invertible. Equality of the four linear values forces all to vanish by their positive dependence, and their common kernel is zero. The difference map $(H_i-H_4)_{i=1}^3=TX+E(X)$ has $E(0)=O(t)$ and Lipschitz constant for $E$ bounded by $C(t+R)$. For small fixed $R$ and small $t$, the map $-T^{-1}E$ contracts the closed ball into itself. The increment bound and the uniform lower bound for $\max_i L_i$ give $\max_i H_i(X)\ge\gamma+c_0\|X-X^\#\|$ for some $c_0>0$. The two other cells of the first two columns have leading scores smaller than $f(a)$ by at least $(p-q)(1-\kappa)$. The third input column has leading score $-a$ times the polar sine, which also has a uniform strict gap below $f(a)$ by compactness. These gaps persist in the chart for small $R$ and $t$.

Every entry of $B_0$ has magnitude at most $3/4$. The actual center magnitudes for both pairs are bounded by $3/4+O(R+t)$, since $B(X)-B_0=O(R)$, the setting errors are $O(t)$, and $A-B$ and $U_\pm-I$ are $O(d)$. For sufficiently small $R$ and $t$ this bound stays uniformly below one. Since $\eta=O(d)$, the facing interval endpoints are unclipped. Their signed separation for centers $x,y$ is $|x-y|\cos\eta-(\sqrt{1-x^2}+\sqrt{1-y^2})\sin\eta$. Its maximum over queries equals the interval objective, since at $\eta\le\rho$ some query has angular discrepancy at least $2\rho$.

For the trial $A=B=B(X^\#)$, $U_\pm=I\pm dK+O(d^2)$ and the polar sines change by $O(d)$. Thus the largest signed separation divided by $d$ is at most $\gamma+O(d)$, using the strict leading gaps in the inactive cells. This bounds $g_\eta/d$. For the given pair, take a setting $(N_i,V_i)$ attaining $H_i(X)$ in each active cell. The maximum over both labels of the absolute scalar center differences is $d|N_i^{\mathsf T}BKV_i|+|N_i^{\mathsf T}(A-B)V_i|+O(d^2)$. Since $A-B=O(d)$, the polar sines differ from those at the center for $B$ by $O(d)$. The signed separation then gives
$$
 H_i(X)+\frac{|N_i^{\mathsf T}(A-B)V_i|}{d}-O(d)
 \le \frac{\mathcal D_\eta(A,B)}{d}
 \le \gamma+O(d)+\frac{\varepsilon}{d}.
$$
It follows that $\|X-X^\#\|=O(d+\varepsilon/d)$ and therefore $H_i(X)=\gamma+O(d+\varepsilon/d)$ for all four cells. All four measured offsets are $O(d^2+\varepsilon)$. Replacing those settings by their limiting axes costs $O(t\|A-B\|)$. In each of the first two columns the untested entry has magnitude $p$ at $B_0$. The identity $(A_j+B_j)\cdot(A_j-B_j)=0$ controls that difference by the other two because its coefficient stays away from zero. The third column follows by subtracting cross products. Consequently $\|A-B\|\le C(d^2+\varepsilon)+Ct\|A-B\|$, which gives the stated bound. Both frames are within $O(d+\varepsilon/d)$ of $B(X^\#)$.

## Uniform approximation of the normalized gap {#ou-native-cayley-low-guard-uniform-gap}

Set $\lambda(r)=\rho r/\kappa$ and $J(r)=g_{\lambda(r)}/d-f(r)$. On the lowest branch the remainder satisfies the uniform difference bound

$$
 |J(b)-J(a)|\le Ct\,|b-a|
 \quad(0\le a,b\le\kappa),
 \qquad J(\kappa)=0.
$$

For $e=\rho-\eta>0$ and $u=e/\rho$, it follows that
$$
 g_\eta=df\bigl(\kappa(1-u)\bigr)+O(te),
 \qquad
 \frac{g_\eta}{e}=\frac{2 f\bigl(\kappa(1-u)\bigr)}{\kappa u}+O(t).
$$
The constants are uniform for $0<u\le1$ and $0<\tau\le\tau_*$. Hence the sharp limiting bounds above give the bounds $4/(3\kappa)-O(t)$ and $3\sqrt{15}/(4+\sqrt6)+O(t)$ for this normalized finite gap. At $e=0$ the interval gap is zero.

Take $r_0\in[0,\kappa]$ and start with a pair minimizing the interval gap at $\lambda(r_0)$. At $r_0=\kappa$ an angular minimizing pair also minimizes the interval gap, which is zero there. The frame estimates give $B-B_0(r_0)=O(t)$ and $A-B=O(d^2)$, where $B_0(r)$ is the analytic path of equality frames obtained by keeping the row order and signs of the selected $B_0(r_0)$ and varying $p(r)$. Transport both frames by
$$
 R(r)=B_0(r_0)^{\mathsf T}B_0(r),\qquad \lambda(r)=\rho r/\kappa.
$$
The path and its first derivative are bounded on $[0,\kappa]$.

For a fixed query, let $X(r)=N^{\mathsf T}AR(r)V$ and $Y(r)=N^{\mathsf T}BR(r)U_\sigma V$, with label $\sigma=\pm1$ and $U_\sigma=U^{\sigma/2}$. Write $\bar N,\bar V$ for the signed coordinate axes approached by $N,V$. The difference $X-Y$ is
$$
 -\sigma d\,\bar N^{\mathsf T}B_0(r)K\bar V+O_{C^1}(dt).
$$
Here $O_{C^1}$ bounds the quantity and its first derivative in $r$. This follows from $BR-B_0(r)=(B-B_0(r_0))R$, $(A-B)R=O_{C^1}(d^2)$, the setting errors $O(t)$, and $U_\sigma-I=\sigma dK+O(d^2)$. Both centers are $\bar N^{\mathsf T}B_0(r)\bar V+O_{C^1}(t)$, so they stay uniformly away from the poles. Also $\lambda(r)=dr/2+O_{C^1}(dt)$. The signed distance of the facing interval endpoints is
$$
 F(r)=|X(r)-Y(r)|\cos\lambda(r)
       -\bigl(\sqrt{1-X(r)^2}+\sqrt{1-Y(r)^2}\bigr)\sin\lambda(r).
$$
Its positive part is the interval gap.

For any query in an active row and input cell of $B_0(r)$, the leading skew magnitude is at least $2/3$ on the entire path or at least $c\ge\sqrt6/4$ when the input lies in the row of the two equal entries. Thus taking absolute values preserves the $C^1$ bound, and $F(r)=df(r)+O_{C^1}(dt)$. All active cells have these same leading scores throughout the path. In the two inactive cells of the first two columns the leading score falls below $f(r)$ by at least $(p-q)(1-\kappa)$. For input tending to the third axis the leading score is $-r$ times its polar sine, which stays strictly below $f(r)$ with a uniform gap by compactness. For these inactive queries the $C^0$ bound on $X-Y$ suffices. Their signed distances are below $df(r)$ by a fixed positive multiple of $d$ for small $t$.

For each transported pair the largest signed distance is nonnegative at every $r$. Indeed some query has angular discrepancy at least $2\rho\ge2\lambda(r)$ by the definition of $\rho$. The largest signed distance therefore equals the largest interval gap. After dividing by $d$ and subtracting $f(r)$, this maximum is the maximum of the same finite list of active-query remainders, each with derivative bounded by $Ct$. The maximum is Lipschitz with the same constant even when the query or its label changes. Transport from a minimizing pair at $a$ to $b$ to obtain $J(b)-J(a)\le Ct|b-a|$, and interchange $a,b$ for the reverse inequality. Taking $b=\kappa$ proves the two normalized-gap estimates since $d(\kappa-a)=O(e)$, $\rho=\kappa d/2+O(dt)$, and $f(\kappa(1-u))/u$ is bounded at zero.

## The first correction to the angular threshold {#ou-native-cayley-low-guard-threshold-correction}

On the lowest guard branch the angular threshold has the uniform expansion

$$
\frac{2\rho}{d}=\kappa+t\,\frac{52+b\sqrt6}{15\sqrt{15}}+O(t^2).
$$

Put $D_t=(1+t^2)^2$, $\tau_2=t(1+t)^2/D_t$ and $\tau_3=t(1-t^2)/D_t$. The value of $b$ is $1$ on $\tau_2<\tau\le\tau_*$, $13$ on $\tau_3<\tau\le\tau_2$, and $24$ on $0<\tau\le\tau_3$. A letter enters at equality. The bound is uniform for positive reduced rational launches $t$ sufficiently close to zero and all margins in the lowest branch.

### The first variation in a fixed frame

At an angular minimizing pair the interval gap vanishes at $\eta=\rho$. The finite-frame estimate puts its midpoint frame $B$ within $O(t)$ of $\mathcal M_\kappa$. Use the representative $B_*=\mathsf T/4$ and write its signed copies and their small rotations as

$$
\mathsf T=\begin{pmatrix}3&1&s\\-s&s&2\\-1&-3&s\end{pmatrix},
\qquad s=\sqrt6,\qquad
B_0=D_e P B_* Q,\qquad B=D_e P B_*\exp(t H(X))Q.
$$

Here $P$ permutes rows, $D_e=\operatorname{diag}(e_i,e_j,e_k)$ changes their signs, and $Q=\operatorname{diag}(\alpha,\beta,1)$ changes the first two column signs. The five signs are $\pm1$ with $\det(D_e P Q)=1$. The third column determines the row signs after the row order is fixed. The first two columns then determine $\alpha,\beta$. Thus the representation covers exactly the 96 proper frames. For $B$ at an angular minimum the chart coordinate $X$ is uniformly bounded.

Let $S(u)=\sqrt{1-u^2}$ and $F=|N^{\mathsf T}BKV|/S(N^{\mathsf T}BV)$. All centers in these charts lie a fixed distance from the poles. For the curved polar angles $p_\pm$, Taylor expansion gives $|p_+-p_-|/(2d)=F+O(d)$. The triangle inequality gives the same lower bound for $\max_{\pm}|p_A-p_\pm|/d$ for any flat frame. Taking $A=B$ attains $F+O(d)$ as an upper bound. Here $d=O(t^2)$.

Use the cells $(1,j),(2,i),(2,j),(3,i)$ in the original row order of $\mathsf T$. Their leading ratios $F$ all equal $\kappa$. The other two horizontal input cells have ratio $1/\sqrt7$, and the vertical inputs have ratio zero. In an active physical cell with analyzer row $r$ and input column $\ell$, let $h$ be the other horizontal column, $(u,v,z)=((B_0)_{r\ell},(B_0)_{rh},(B_0)_{rk})$, and $\lambda=\kappa u/S(u)$. Orient the settings toward their limiting axes. If their derivatives at zero are $n$ and $w$, the setting contribution to the derivative of $|N^{\mathsf T}BKV|-\kappa S(N^{\mathsf T}BV)$ is

$$
G=n\cdot\bigl(\operatorname{sgn}(v)(B_0)_h+\lambda(B_0)_\ell\bigr)
 -\frac25\operatorname{sgn}(v)u w_h+\lambda z w_k.
$$

The skew term gives $-\operatorname{sgn}(v)u w_h$. Differentiating the sine adds $\lambda v w_h=(3/5)\operatorname{sgn}(v)u w_h$ and the stated vertical term. The column notation $(B_0)_h,(B_0)_\ell$ refers to whole column vectors. Reorienting either setting complements both polar angles and preserves the absolute discrepancy.

The frame contribution $L_c(X)$ in cell order is obtained by differentiating the first two columns in the chart. The row and column signs cancel in the differentiated absolute scores. Thus

$$
20L(X)=
\begin{pmatrix}s&-5s&2\\10&6&2s\\6&10&-2s\\-5s&s&-2\end{pmatrix}X,
\qquad
\omega=(1,s/4,s/4,1),\qquad S_*=(\sqrt{15},\sqrt{10},\sqrt{10},\sqrt{15})/4.
$$

The first three rows of the displayed matrix have determinant $-1024$ and $\omega\cdot L(X)=0$. Write $h_c=\max G$ over the actual settings of cell $c$. The analyzer and input terms maximize independently because all ordered pairs are available. Taylor expansion, the strict gaps of the other cells, and bounded chart coordinates give $\max F=\kappa+t\max_c[(L_c(X)+h_c)/S_{*,c}]+O(t^2)$. The maximum is at least the weighted average with weights $\omega_c S_{*,c}$. The linear system $L(X)=C_0 S_*-h$ has a unique solution for $C_0=(\omega\cdot h)/(\omega\cdot S_*)$. It equalizes all four ratios. The two-label lower bound at a minimizing pair and a trial with $A=B$ in the chart of the smallest $C_0$ prove that the coefficient is $\min_{B_0} C_0$. There are finitely many menus and equality frames. The corresponding equalizing chart coordinates are bounded, so the Taylor bounds are uniform even at a menu cutoff.

### Computing the coefficient from the admitted letters

For sign triples $a,a'$ write $L=(1+a)/2$, $R=(1+a')/2$ and $r=\bar q Lq\bar R$. The overlap is $W=\operatorname{Re}r=(1+a^{\mathsf T}\operatorname{Ad}_q a')/4$. Since $q(0)=1$ and $q'(0)=i+j$, we have $r'(0)\overline{r(0)}=\operatorname{Ad}_L(i+j)-(i+j)$. The derivative of the readout $r i\bar r$, after orienting its limiting axis $E$ positively, is twice the cross product of this imaginary quaternion with $E$. Using $\operatorname{Ad}_L v=(a(a\cdot v)-v+a\times v)/2$ gives the transverse derivatives of the 24 distance-one letters. They are $\{2,-2\}\times\{0,-4\}$ for $j$ in coordinates $(i,k)$ and $\{0,-4\}\times\{2\}$ for $k$ in coordinates $(i,j)$. All these letters remain admitted throughout this branch. The distance-three letters have negative overlap for small $t$.

For sign distance zero or two, substitute the two triples into $D_t(1-W)$ or $D_tW$, respectively. The positive margins, multiplied by $D_t$, are

$$
(P_1,\ldots,P_6)=
(2t+t^2+t^4,\ t(1+t)^2,\ t(1-t^2),\ t^2(3+t^2),\ t^2(1+t)^2,\ t^2(1-t)^2).
$$

The first nonzero coefficient of each $P_r-P_{r+1}$ is positive, with $P_7=0$. Thus for small positive $t$ the levels are strictly ordered and every menu occurs. The following table gives the indices of these polynomials and the derivatives in $(j,k)$ for the two signs of $a$. A dash marks a nonpositive margin. Simultaneous negation of both triples preserves the margin and accounts for the remaining rows.

| $a$ | No flip | Flip $12$ | Flip $13$ | Flip $23$ | Derivative for $a$ | Derivative for $-a$ |
|---|---:|---:|---:|---:|---|---|
| $+++$ | 6 | — | 3 | — | $(2,0)$ | $(2,2)$ |
| $++-$ | 5 | — | — | 2 | $(-2,2)$ | $(-2,0)$ |
| $+-+$ | 4 | 1 | — | — | $(2,2)$ | $(-2,4)$ |
| $+--$ | 4 | — | 2 | 3 | $(2,4)$ | $(-2,2)$ |

Let $H_E(x,y)$ be the support function of the oriented derivative list for axis $E$, using the transverse coordinate orders above. Thus $H_j(x,y)=2|x|+4\max(-y,0)$ and $H_k(x,y)=4\max(-x,0)+2y$. For $H_i$, class I starts with $(2,2),(-2,4)$, class II adds $(-2,2),(-2,0),(2,4)$ and class III adds $(2,0)$. The last three margin levels only repeat derivatives. This gives the stated guard intervals for the three support functions.

For a finite calculation of the weighted maximum, set $I$ and $J$ equal to 20 times the weighted input and analyzer contributions to $\omega\cdot h$. Then $C_0=(I+J)/(15\sqrt{15})$. With $u_0=\alpha\beta$, the four input terms before weighting are

$$
H_j(-2u_0,s\beta),\qquad H_i(2su_0,-6\alpha),\qquad
H_j(2su_0,6\beta),\qquad H_i(-2u_0,-s\alpha).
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
