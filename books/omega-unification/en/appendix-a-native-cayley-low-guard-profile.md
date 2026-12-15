# The exact lowest-guard Cayley profile

`MODEL / ARGUED`. The lowest Cayley guard branch has an exact limiting scalar separation at every relative angular slack. A single parameter gives the value, and exactly 96 proper frames attain it. At finite launches, nearly optimal frame pairs stay close to this family, and the limiting normalized gap approximates the finite one uniformly down to arbitrarily small positive slack. At sufficiently small Class I launches, preserving the full finite-launch gap curve requires at least 40 horizontal queries, and 66 suffice. [Query bounds](#ou-native-cayley-40-query-lower-bound) [Guarded Cayley comparison](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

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

## Pointwise and minimax queries {#ou-native-cayley-query-reduction}

For every sufficiently small positive reduced rational launch parameter $t$, the three lowest-guard classes have $128,242,288$ labelled queries, respectively, identifying center pairs up to common sign. At any fixed report error $0\le\eta<\pi/2$, reproducing the largest interval gap at every frame pair requires every query. For the minimax gap $g_\eta$ and the threshold $\rho$, both lines approaching the $k$ axis can be omitted as inputs while keeping all analyzers and both labels. This leaves $96,198,240$ queries and preserves $g_\eta$ and $\rho$ exactly throughout $0\le\eta\le\rho$.

### Counting lines and labels

Use the [finite-launch admission table](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-low-guard-threshold-correction). Set $q=(1,t,t,t^2)/(1+t^2)$ and $Q=\operatorname{Ad}_q$, and write
$$
 C=\frac{1-t^2}{1+t^2},\qquad T=\frac{2t}{1+t^2}.
$$
For left and right sign triples $(x,y,z),(u,v,w)$ let $L=(1+xi+yj+zk)/2$ and $R=(1+ui+vj+wk)/2$. The native line is spanned by $r i\bar r$ for $r=\bar q Lq\bar R$, so in $Q$ coordinates it is spanned by $\operatorname{Ad}_L Q\operatorname{Ad}_{\bar R}i$. The last conjugation sends $i$ to $vk$ if $uvw=+1$ and to $-wj$ if $uvw=-1$. Here $Qj=(0,C,T)$ and $Qk=(T,-TC,C^2)$. The images of $(i,j,k)$ under $\operatorname{Ad}_L$ are $(zj,xk,yi)$ if $xyz=+1$ and $(-yk,-zi,-xj)$ if $xyz=-1$. Orient the dominant coordinate positively to obtain
$$
\begin{array}{c|cc}
 &uvw=+1&uvw=-1\\ \hline
 xyz=+1&(C^2,xT,-zTC)&(zT,0,C)\\
 xyz=-1&(yTC,C^2,-zT)&(C,-yT,0).
\end{array}
$$
The dominant coordinate separates the three limiting axes. Within each formula the free signs distinguish its lines. The two forms approaching $i$ also differ in their third coordinate. Within each limiting axis the derivative at $t=0$ already distinguishes all the lines in these forms. Returning to the original coordinates adds the same derivative of $Q^{-1}$ on that axis, so the distinct derivatives in the admission table count the exact lines. The distance-one letters give four lines approaching $j$ and two approaching $k$ throughout. The admitted distance-zero and distance-two letters supply $2,5,6$ lines approaching $i$ in the three classes. None of the input lines equals $k$. Its only possible form in $Q$ coordinates would be $(zT,0,C)$, whereas $Qk$ has second coordinate $-TC$.

Let $m$ be the number of lines. An ordered analyzer and input pair $([N],[V])$ and a label $\sigma\in\{-1,1\}$ specify a query. Reversing $N$ or $V$ reverses both scalar centers, reflecting the cosine intervals and preserving the gap. The equality witnesses below distinguish these $2m^2$ queries.

### Unique attainment of the pointwise maximum

For a designated query choose $A_0V=N$ and $BU_\sigma V=-N$. Put $A=H A_0$ with $H$ a rotation about $N$. For $[V']\ne[V]$, the orbit of $H A_0V'$ is a nondegenerate circle, so it meets each $\{N',-N'\}$ at finitely many rotation angles. Avoid all these angles at once. For the input line $[V]$ only the analyzer line $[N]$ can saturate the flat center. The opposite label on this pair cannot put the two centers at opposite poles, since
$$
 (U_\sigma-U_{-\sigma})V=2\sigma d\,k\times V\ne0.
$$
Thus only the designated query has polar discrepancy $\pi$. For two polar angles $\alpha,\beta$, the [interval endpoint formula](appendix-a-native-cayley-threshold-correction.md) gives the exact gap as
$$
 2\sin\frac{\alpha+\beta}{2}\,
 \sin\left(\left(\frac{|\alpha-\beta|}{2}-\eta\right)_+\right).
$$
For $\eta<\pi/2$ this is at most $2\cos\eta$, with equality exactly when $|\alpha-\beta|=\pi$. The same frame pair therefore witnesses, simultaneously for every such $\eta$, that deleting the designated query changes the pointwise maximum. At $\eta=\pi/2$ all intervals intersect and the gap is identically zero.

### Deletion with the same minimax gap

Remove the two inputs approaching $k$. Write $\mathcal D_\eta^{\mathrm{red}}$ for the retained pointwise maximum and $g_\eta^{\mathrm{red}}$ for its minimum. Take a minimizing frame pair $A,B$, which exists by compactness. Then $\mathcal D_\eta^{\mathrm{red}}\le g_\eta=O(d)$ and $\eta=O(d)$, so the two centers at any retained query differ by $O(d)$. Since $U_\sigma-I=O(d)$, this gives $N^{\mathsf T}(A-B)V=O(d)$. The retained analyzers approach a basis. For retained inputs $v_i,v_j$ approaching $i,j$ it follows that $(A-B)v_i,(A-B)v_j=O(d)$. Proper rotations preserve cross products. With $E=A-B$ we have
$$
 E(v_i\times v_j)=(Ev_i)\times(Av_j)+(Bv_i)\times(Ev_j).
$$
The basis $v_i,v_j,v_i\times v_j$ is uniformly well conditioned, giving $E=O(d)$.

The row lower bound in the [finite-launch frame estimate](#ou-native-cayley-finite-frame-stability) uses the first two columns. For each row use the axis input associated to the smaller magnitude $m$ and the analyzer along that row's axis. The larger center difference across the two labels contains the skew term with leading magnitude $dM$, where $M$ is the larger horizontal entry magnitude. The same row estimate thus gives
$$
 d\,\mathcal F_a(B)\le \mathcal D_\eta^{\mathrm{red}}+O(dt),
 \qquad a=\kappa\eta/\rho.
$$
Since $g_\eta/d=f(a)+O(t)$, linear stability places $B$ within $O(t)$ of a leading minimizing frame.

The four active cells in that estimate are also in the first two columns and retain every setting and both labels in their cells. Use its chart coordinate $X$, active-cell scores $H_i$ and equalized value $\gamma$. The trial $A=B=B(X^\#)$ on the full menu still gives $g_\eta/d\le\gamma+O(d)$. At a maximizing setting for each $H_i$, use the larger center difference across both retained labels to obtain
$$
 H_i(X)+\frac{|N_i^{\mathsf T}EV_i|}{d}-O(d)
 \le \frac{\mathcal D_\eta^{\mathrm{red}}}{d}
 \le\gamma+O(d).
$$
The first inequality also holds at $\eta=\rho$ because a signed endpoint difference is bounded by its interval gap. The four-cell linear growth bound gives $X-X^\#=O(d)$, so the four measured offsets are $O(d^2)$. Replacing settings by their limiting axes adds $O(t\|E\|)$. In each horizontal column the entry that was not measured is controlled by $(A_j+B_j)\cdot(A_j-B_j)=0$. Its coefficient has magnitude $2p\ge4/3$ at the leading frame and stays uniformly away from zero nearby. The third column follows by subtracting cross products. Absorbing $O(t\|E\|)$ gives $A-B=O(d^2)$.

Restore either omitted input $V$. Since $k\times V=O(t)$, the exact rotation about $k$ gives $U_\sigma V-V=O(dt)$. The two centers differ by $O(d^2+dt)=O(dt)$. Every entry of the leading frame has magnitude at most $3/4$, so both centers have magnitude at most $3/4+O(t)$. The arccosine has bounded derivative there and the polar discrepancy is $O(dt)$. For $\rho/2\le\eta\le\rho$, the restored intervals intersect since $\rho/d\to\kappa/2>0$. For $0\le\eta<\rho/2$, we have $a<\kappa/2$. Monotonicity of $f$ and the uniform estimate give $g_\eta/d\ge f(\kappa/2)/2>0$. Each restored gap is $O(dt)$, strictly below $g_\eta$.

At the reduced minimizing pair the full maximum after restoration is at least $g_\eta$. For $\eta<\rho$ only a retained query can attain it, so $g_\eta^{\mathrm{red}}=g_\eta$. At $\eta=\rho$ both minima are zero. On the compact frame domain the angular threshold is the first zero of the minimized gap, so the reduced threshold is still $\rho$. Keeping $m$ analyzer lines, $m-2$ input lines and both labels gives $2m(m-2)$ queries.

### Twelve queries for the leading profile {#ou-native-cayley-leading-query-minimum}

For a nonempty subset $\mathcal R$ of the full menu, write $g_{\mathcal R}$ and $\rho_{\mathcal R}$ for its minimized gap and angular threshold. There are twelve combinations of limiting analyzer axis $h\in\{1,2,3\}$, limiting horizontal input axis $\ell\in\{1,2\}$ and label $\sigma=\pm1$. If every combination has a representative, then uniformly for $0\le b\le\kappa$,
$$
 \frac{g_{\mathcal R}(bd/2)}{d}=f(b)+O(t),\qquad
 \frac{2\rho_{\mathcal R}}d=\kappa+O(t).
$$
Use the common report error $bd/2$ and let $S(u)=\sqrt{1-u^2}$. If any combination is missing, the leading threshold decreases strictly, and for sufficiently small $t$, $g_{\mathcal R}(\eta)<g_\eta$ at every $0\le\eta<\rho$. Twelve queries are therefore necessary and sufficient to recover the leading profile and threshold. The minimum for exact reproduction of the whole curve at a finite launch remains open.

**Sufficiency.** Orient each direction toward its limiting axis, so $N=e_h+O(t)$ and $V=e_\ell+O(t)$. At a minimizing pair for either the angular threshold or the interval gap, each tested center difference is $O(d)$. This follows from the angular discrepancy in the first problem and from moving each center by at most $\eta$ in the second. The full menu supplies an $O(d)$ upper bound on each minimum. With $F=A-B$, one representative in each horizontal position gives
$$
 |F_{h\ell}|\le O(d)+O(t\|F\|).
$$
The third column of a proper frame is the cross product of its first two. Absorbing $O(t\|F\|)$ gives $F=O(d)$. The two labels at a position may use different exact directions since each center difference satisfies
$$
 x_\sigma-y_\sigma=F_{h\ell}-\sigma d(BK)_{h\ell}+O(dt).
$$
Use $\max(|u-v|,|u+v|)=|u|+|v|$. In each row choose the horizontal input of smaller magnitude $m$. The larger entry has magnitude $M$, giving an absolute center difference of at least $dM-O(dt)$. Both polar sines are $S(m)+O(t)$ with $m\le1/\sqrt2$. Dividing the resulting interval-gap lower bound by $d$ gives $(M-bS(m))_+-O(t)$. The angular-threshold lower bound multiplied by $2/d$ gives $M/S(m)-O(t)$. Maximizing over rows and applying the [exact profile](#ou-native-cayley-low-guard-exact-profile) proves the interval bound. For the angular threshold, take $b$ up to $\kappa$ from below. Since $f(b)>0$, each frame has a row with $M-\kappa S(m)\ge0$. The full menu provides the two matching upper bounds.

**Necessity.** It suffices to give trial frames for the largest subset omitting a single combination. For a proper signed row permutation $P$ and a signed horizontal permutation $T$, set $\chi=\det T$ and $Q_0=\operatorname{diag}(T,\chi)$. Since $Q_0KQ_0^{\mathsf T}=\chi K$, the trial frames $PAQ_0,PBQ_0$ permute the limiting cells and multiply labels by $\chi$. This moves any omission to the reference position below. The actual directions differ from their limits by $O(t)$. For a fixed trial $A=B\exp(dH)$, the center difference divided by $d$ is $(B(H-\sigma K))_{h\ell}+O(t)$ and both centers equal $B_{h\ell}+O(t)$. For trial frames with centers away from the poles, the signed interval difference divided by $d$ is therefore $|(B(H-\sigma K))_{h\ell}|-bS(B_{h\ell})+O(t)$, and the polar discrepancy divided by $d$ is $|(B(H-\sigma K))_{h\ell}|/S(B_{h\ell})+O(t)$. These estimates are uniform over the finite settings.

Take $0<b\le\kappa$ and use the [leading frame and its differentials](#ou-native-cayley-low-guard-frame-stability) at profile parameter $b$. Let
$$
 B_0=\begin{pmatrix}c&c&-s\\ p&-q&c\\ q&-p&-c\end{pmatrix},
 \qquad q=1-p,\quad s=p-q,\quad c^2=2pq .
$$
Order the four active cells as $(1,1),(1,2),(2,2),(3,1)$. At the third cell keep one label $\sigma_0$. Write $H_vu=v\times u$ and take $B=B_0\exp(\epsilon H_X)$, $A=B\exp(d\epsilon H_Y)$, where $\epsilon>0$ is independent of $t$. Multiplying the active entries of $B_0H_Y$ by the corresponding signs of $B_0K$ gives, for $Y=(x,y,z)$,
$$
 (cz+sy,\ cz+sx,\ pz-cx,\ pz-cy).
$$
Set $Y=\sigma_0(-c/p,s/c,s/p)$. Using $ps+c^2=p$, these entries become $\sigma_0(s/c,0,1,0)$. Thus after maximizing the retained labels within each cell, the derivative in $\epsilon$ due to the relative frame offset is $\mathbf v=(s/c,0,-1,0)$ for the scaled signed gap.

Let $L$ be the differential in $X$ of the four leading scores $|(BK)_{h\ell}|-bS(B_{h\ell})$, in the cell order just given. This is the cited display of differentials with its first two entries exchanged. Put $r=bq/S(q)$ and $\nu=bc/S(c)$. The first pair sums to $s(1+\nu)(y-x)$ and the last pair to $c(1-r)(x-y)$. Hence the image of the rank-three map $L$ is the hyperplane orthogonal to $\omega=(w,w,1,1)$ with $w=c(1-r)/(s(1+\nu))$. Since
$$
 \omega\cdot\mathbf v=\frac{1-r}{1+\nu}-1<0,
$$
choose $X$ so that all entries of $L(X)+\mathbf v$ equal their negative weighted mean. The active scores then fall strictly below $f(b)$. All other cells retain a fixed leading deficit, including the third column with its $O(\epsilon)$ offset. First fix small $\epsilon$, then take $t$ small so that the strict margins absorb the $O(t)$ setting errors. At $0<b<\kappa$ taking positive parts still gives a strict decrease from $f(b)>0$. At $b=\kappa$ all retained signed scores are below a common negative constant. Dividing by the corresponding polar sines then gives a bound $\kappa-\delta$ on all retained polar discrepancies divided by $d$, for a constant $\delta>0$ independent of $t$.

At $b=0$ use a separate explicit trial. Put the omission at $(h,\ell,\sigma)=(1,1,-1)$. Let $B$ be conjugation by the quaternion $7+2i-2j+3k$, and let $A=B\exp(dH_v)$ with $v=(0,-2,1)/12$. The rotation matrix and leading signed differences in the horizontal cells are as follows, with labels ordered $+1,-1$ within each entry.
$$
 B=\frac1{66}\begin{pmatrix}40&-50&-16\\34&40&-40\\40&16&50\end{pmatrix},
 \qquad
 792\big((BH_v-BK)_{h\ell},(BH_v+BK)_{h\ell}\big)
 =\begin{pmatrix}
 (518,-682)&(440,-520)\\
 (-520,440)&(374,-442)\\
 (-76,308)&(440,-520)
 \end{pmatrix}_{h\ell}.
$$
Omit the numerator $-682$. All retained horizontal numerators then have magnitude at most $520$, and the third column has magnitude at most $80$ at the same denominator. Therefore $g_{\mathcal R}(0)/d\le65/99+O(t)<2/3=f(0)$.

Finally, each map $b\mapsto g_{\mathcal R}(bd/2)/d$ is $1$-Lipschitz, since the two intervals move by at most the change in report error each. The fixed angular-threshold decrease leaves a compact comparison interval $[0,\kappa-\delta']$ with $0<\delta'<\delta$. The pointwise strict losses and the Lipschitz bounds give simultaneous strictness there by a finite cover. Above that interval the reduced gap has reached zero, and the full gap remains positive for $\eta<\rho$.

### A finite-query lower bound for Class I {#ou-native-cayley-class-i-finite-query-bound}

For sufficiently small positive reduced rational launch parameters $t$, take a Class I menu with $\tau_2<\tau\le\tau_*$. If a single query subset $\mathcal R=\mathcal R(t)$ satisfies $g_{\mathcal R}(\eta)=g_\eta$ at every $0\le\eta\le\rho$, then $|\mathcal R|\ge38$. The exact reduction above gives the upper bound $96$. The subset may depend on the launch and guard, and it is shared across report errors at that launch. The proof tests the same subset at several fixed relative errors.

**Frames and losses.** Take $0\le a<\kappa$ and $\eta=\rho a/\kappa$ and use the four active cells. Write $P=p(a)$, $Q=1-P$, $c=\sqrt{2PQ}$, $s=P-Q$, $D=\sqrt{1-Q^2}$ and $E=\sqrt{1-c^2}$, with $a=(P-c)/(D-E)$. Set
$$
 r=aQ/D,\quad \nu=ac/E,\quad o=s(1+\nu),\quad m=c(1-r),\qquad
 W=(o,m,m,o).
$$
Permute the rows of $B_*=\left(\begin{smallmatrix}P&Q&c\\-c&c&s\\-Q&-P&c\end{smallmatrix}\right)$ to their physical axes and apply signed row and column diagonals to obtain $B_0=D_e\Pi B_* C$, where $C=\operatorname{diag}(\alpha,\beta,1)$. A chart code gives the three row destinations, the relative row signs $e_i e_j,e_i e_k$ and the column signs $\alpha,\beta$. The determinant fixes the common row sign. Number the four cells in the original row and column order $(1,j),(2,i),(2,j),(3,i)$. Let $\Gamma$ denote the chart at this frame, $G$ the setting contribution of one query and $h_l=\max G$ over the full menu in cell $l$. Put $T_\Gamma=\sum_l W_lh_l$ and $T_*=\min_\Gamma T_\Gamma$, using all six row orders and sixteen sign choices. The first-order correction to the full gap divided by $d$ is $T_*/[2(o+m)]+\theta f'(a)$, with $\theta=aC_*/\kappa$. [Expansion and equalization of the four active cells](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-slack-equalization)

For a subset let $u_l$ be the smallest $W_l(h_l-G)$ among its retained queries in a cell, allowing either label. Every horizontal cell contains both labels by the twelve-query result. The image of the four frame differentials $L_l$ is $W^\perp$. Thus the four first-order coefficients can be equalized to their weighted mean. Applying this equalization to the subset in any chart gives the necessary condition
$$
 \sum_l u_l\le \Delta_\Gamma:=T_\Gamma-T_*.
$$
Here $f(a)>0$, and the five inactive cells have a strict leading deficit. Taking positive parts and including the inactive cells therefore preserves a strict first-order decrease. If $\Gamma$ attains $T_*$, every active cell must retain a pair attaining $G=h_l$ under at least one label.

A further test uses the two labels of an outer cell. Let $u\le v$ be the smallest weighted losses under its two labels. Write $\chi=\alpha\beta$ and $H_Yz=Y\times z$. Add the relative frame rotation $A=B\exp(dt C^{\mathsf T}H_Y C)$ to the equalizing trial. This adds $-\sigma\chi g_l(Y)$ to the first-order coefficient of a query in cell $l$, where the four entries of $B_*H_Y$ multiplied by the signs of the corresponding entries of $B_*K$ are
$$
 (g_1,g_2,g_3,g_4)=(Pz-cx,\ cz-sy,\ cz+sx,\ Pz+cy),
 \qquad Y=(x,y,z).
$$
The center difference divided by $d$ changes by $t(B_0C^{\mathsf T}H_YC)_{\mu\ell}$. The axis identity $CKC^{\mathsf T}=\chi K$ gives the remaining sign $\chi$ after differentiation of the absolute value. The choices $Y=(-c/P,-s/c,s/P)$ and $Y=(s/c,c/P,s/P)$ give $(1,s/c,0,0)$ and $(0,0,s/c,1)$, respectively. Scale the relevant vector by $(v-u)/(2o)$ with the sign that decreases the score under the better label. Both losses in the outer cell become $(u+v)/2$, while the loss at the affected middle cell falls by at most $m(s/c)(v-u)/(2o)$. Re-equalizing proves that the left side of the necessary condition can be increased by at least
$$
 \phi(v-u),\qquad \phi=\frac{r+\nu}{2(1+\nu)}.
$$
The test moves one outer cell at a time. The setting and frame expansions have error $O(t^2)$ after division by $d$, using $d=O(t^2)$. In a minimizing leading chart at $a>0$ we have $\phi>0$, so each label of an outer cell must retain a pair attaining $h_l$.

**Counting with the minimizing frames.** Name the actual oriented lines by their derivatives, using $A,B$ near $i$, $C,D,E,F$ near $j$ and $G,H$ near $k$. The transverse coordinates in these orders are
$$
 ((2,2),(-2,4)),\quad ((2,0),(-2,0),(2,-4),(-2,-4)),\quad ((0,2),(-4,2)).
$$
Different derivatives at one axis give distinct actual lines here. A two-letter code specifies the analyzer and input lines in that order. The letters $C,D,E$ in codes are distinguished by context from the column diagonal and polar sines above. Choose a fixed parameter on either side of the switch $a_F$ inside its strict support neighborhood. The two minimizing row orders on each side give the following unique maximizing setting pairs in cells $1,2,3,4$. [Support data near the switch](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-finite-switch)

| Chart | Cell 1 | Cell 2 | Cell 3 | Cell 4 |
|---|---|---|---|---|
| $jik-+++$ | CD | AA | AC | HB |
| $kij-+++$ | HD | AA | AC | CB |
| $ikj++++$ | BD | GA | HC | FB |
| $jki++++$ | FD | HA | GC | BB |

Eight distinct outer pairs require both labels, and six middle pairs require at least one label each. Testing $a=0$ raises the count to $32$. Here the rows of $3B_*$ are $(2,1,2),(-2,2,1),(-1,-2,2)$, and $3W=(1,2,2,1)$. The minimum of $9 T_\Gamma$ over the six row orders and sixteen sign choices is $34$. For each analyzer $A,B,C,F,G,H$, the four input groups $\{A\},\{B\},\{C,E\},\{D,F\}$ each require a pair. For each such analyzer and input group, remove all its pairs and test whether the resulting lower bound for $9u_l$ exceeds $9\Delta_\Gamma$ in any chart and cell. The finite calculation below yields all $24$ disjoint groups at this endpoint. The eight outer pairs above belong to distinct groups, yielding $24+8=32$.

**Finite certificate and the last six queries.** Write $\mathcal L(l,\mathcal S)$ for the smallest weighted loss after omitting $\mathcal S$ from cell $l$. An asterisk includes all inputs for that analyzer in the cell. Each row gives a strict rational upper bound on $\Delta_\Gamma$ and strict rational lower bounds on the specified losses.

| $P$ | Chart | Upper bound on $\Delta_\Gamma$ | Lower bounds on $\mathcal L$ |
|---|---|---:|---|
| $3/4$ | $jik++++$ | $0.340$ | $(3,BC)>0.479$ |
| $3/4$ | $ijk++++$ | $0.288$ | $(3,FC)>0.391$ |
| $1353/2000$ | $jik+-++$ | $0.4855$ | $(1,D*)>0.5138$ |
| $1353/2000$ | $kij+-++$ | $0.4855$ | $(4,D*)>0.5138$, $(4,DB)>0.4479$, $(1,GD)>0.0258$, $(1,\{GD,GF\})>0.4609$ |
| $1353/2000$ | $jki--++$ | $0.4886$ | $(1,E*)>0.5138$ |
| $1353/2000$ | $ikj--++$ | $0.4886$ | $(4,E*)>0.5138$ |
| $1353/2000$ | $ikj+++-$ | $0.0724$ | $(1,BE)>0.0258$, $(3,HF)>0.0609$ |
| $1353/2000$ | $jki+++-$ | $0.0724$ | $(1,FE)>0.0258$, $(3,GF)>0.0609$ |
| $1353/2000$ | $kij+-+-$ | $0.5548$ | $(1,GE)>0.0258$, $(3,BF)>0.0609$, $(4,DA)>0.4738$ |

The table follows from the single-query formula. For analyzer axis $\mu$, horizontal input axis $\ell$ and the other horizontal axis $h$, put $u=(B_0)_{\mu\ell},v=(B_0)_{\mu h},z=(B_0)_{\mu k}$. For analyzer derivative $n$ put $R_j=\sum_{p\ne\mu}n_p(B_0)_{pj}$, and write the transverse input derivative as $(x,y)$. Compute the weighted score
$$
 J=W_l\left[\operatorname{sgn}(v)(R_h-ux)+\frac{au}{S(u)}(R_\ell+vx+zy)\right],
$$
where $S(u)=D$ in an outer row and $S(u)=E$ in the middle row. Loop over the listed derivatives on the two axes, keep their maximum in each cell and sum the four maxima for $T_\Gamma$. Subtract the maximum over entries outside $\mathcal S$ from the cell maximum to compute $\mathcal L$. At $a=0$ use integer $9J$ and run the same deletion test for each analyzer and input group. At the other two parameters set $M=10^{15}$. For every radicand $x$, take $n=\lfloor\sqrt{\lfloor M^2x\rfloor}\rfloor$ to enclose the square root in $[n/M,(n+1)/M]$, then use rational interval endpoints for the arithmetic. Take maxima and minima separately on the lower and upper endpoints. This gives $T_*$ in $(2.17797958,2.17797960)$ at $P=3/4$ and $(3.70883743,3.70883745)$ at $P=1353/2000$. The latter also gives $\phi>0.0435$. The first two rows are strict, so they hold at one common fixed $P<3/4$ close enough to the endpoint, where the gap has positive leading term.

Thus BC and FC are required within two groups already counted. The analyzers D and E are each required on both horizontal input axes, bringing the count to $36$. Since $0.0258+0.0609>0.0724$, one also needs BE or HF and needs FE or GF. Under a budget of $37$, BE or HF consumes the only extra query because BC is specified and HD already occupies its group under both labels. Then FE is absent since FC is specified, GF occurs exactly once, and GD is absent. GE is absent since GC is specified, and BF is absent since both labels of BD are specified. The requirement for D with input axis $i$ leaves exactly one of DA and DB. In $kij+-+-$, omitting DA would make the total loss exceed $0.0258+0.0609+0.4738=0.5605>0.5548$. Thus DA is required and DB is absent. Finally apply the outer-cell two-label test in $kij+-++$. One label has loss at least $0.0258$. The other loses at least $0.4609$ because GD is absent and GF has only one label. Cell 4 loses more than $0.4479$. The left side of the necessary condition therefore exceeds
$$
 0.4479+0.0258+0.0435(0.4609-0.0258)=0.49262685>0.4855,
$$
contradicting the allowance of this chart. The tests use finitely many fixed parameters and charts, and their strict first-order deficits dominate the $O(t^2)$ remainders. This gives a common sufficiently small launch range even when $\mathcal R$ varies with $t$.

### Joint optimization of the four active cells {#ou-native-cayley-joint-query-bound}

In the same Class I regime, a subset that preserves the full gap at every $0\le\eta\le\rho$ contains at least **39 queries with horizontal inputs**. The upper bound remains $96$. The joint first-order change of the four active cells gives a test of each proposed subset.

Fix $0\le a<\kappa$ and $\eta=\rho a/\kappa$. Suppose $\mathcal R$ represents all twelve limiting analyzer-axis, horizontal-input-axis and label combinations. In chart $\Gamma$, let $h_l^+$ and $h_l^-$ be the maxima of the setting coefficient $G=J/W_l$ among retained queries of the respective labels in cell $l$. Put
$$
 M_l=\frac{h_l^++h_l^-}{2},\qquad
 \delta_l=\frac{h_l^+-h_l^-}{2},\qquad
 z=(1,-c/s,c/s,-1),\qquad \gamma=s(1-r).
$$
Then
$$
 \frac{g_{\mathcal R}(\eta)}d
 =f(a)+t\left[\theta f'(a)+
 \frac{\min_\Gamma\bigl(W\cdot M+\gamma|z\cdot\delta|\bigr)}{2(o+m)}\right]+O(t^2).
$$

**The two rotations.** Write $L_l(X)$ for the common-frame differential. The relative rotation contributes $-\sigma\chi g_l(Y)$ as above. Reversing $Y$ by the common sign $-\chi$ lets us write the maximum over the two labels as $M_l+|\delta_l+g_l(Y)|$. In each active cell this term is added to $L_l(X)-\theta S_l$, with $(S_1,S_2,S_3,S_4)=(D,E,E,D)$. For fixed $Y$, the image $W^\perp$ of $L$ allows a common rotation equalizing all four coefficients to their weighted mean. The weighted mean of $-S_l$ is $f'(a)$.

The first three rows of the relative differential $g$ have determinant $s(c^2+sP)=sP>0$, and $z$ annihilates $g$. Thus $v=\delta+g(Y)$ ranges over the hyperplane $z\cdot v=z\cdot\delta$. Since $W_l\ge\gamma|z_l|$, one has $\sum_l W_l|v_l|\ge\gamma|z\cdot\delta|$. Equality is achieved by placing the residual in the second cell, with $v_2=(z\cdot\delta)/z_2$. These choices give bounded $X,Y$ for each fixed $a$ and each chart. The five inactive cells have a strict leading deficit, including the retained vertical inputs. Since $f(a)>0$, positive-part clipping leaves the largest active score unchanged for small $t$. This gives the stated trial value in each chart.

For the reverse bound, the full gap provides a reduced upper bound $g_{\mathcal R}(\eta)/d\le f(a)+O(t)$. At a minimizing frame pair let $F=A-B$. The retained horizontal representatives give $F=O(d)$ by the two-column argument in the [twelve-query result](#ou-native-cayley-leading-query-minimum). The two labels in each horizontal cell give the same row bound as in the [finite-frame estimate](#ou-native-cayley-finite-frame-stability), with $O(t)$ error after dividing by $d$. Stability of the leading profile places $B$ within $O(t)$ of a chart center. In each of the four active cells the two labels now give a maximum signed gap, divided by $d$, of $f(a)+|F_{\mu\ell}|/d+O(t)$. This follows by taking the two signs of $(BK)_{\mu\ell}$ in the leading center difference. The two absolute values have maximum $|(BK)_{\mu\ell}|+|F_{\mu\ell}|/d$. The upper bound forces $F_{\mu\ell}=O(dt)$ at those entries. The column identity $(A_\ell+B_\ell)\cdot F_\ell=0$ controls the remaining entry of each horizontal column because its coefficient has magnitude $2P+O(t)$. Subtracting the cross products of the horizontal columns gives $F=O(dt)$. The minimizer therefore has bounded common and relative rotation coordinates at scales $t$ and $dt$, where the same first-order expansion applies with error $O(t^2)$. Minimizing its active maximum yields the reverse bound.

**The deletion tests.** Let $U$ be the $96$ queries with analyzer in $A,\ldots,H$ and input in $A,\ldots,F$, with both labels. Append $0$ or $1$ to a pair code to denote the labels $+1$ or $-1$ respectively. For a listed set $\mathcal C$ in the table below, evaluate $M,\delta$ for the horizontal complement $U\setminus\mathcal C$ in the listed chart. Each complement represents the twelve combinations. The optimized numerator can be computed as the maximum of the two sums
$$
 \sum_{l=1}^4\left(\frac{W_l+\varepsilon\gamma z_l}{2}\,h_l^+
                   +\frac{W_l-\varepsilon\gamma z_l}{2}\,h_l^-\right),
 \qquad \varepsilon\in\{-1,1\}.
$$
Both sums have nonnegative weights. Deleting further horizontal queries can therefore only decrease the numerator as long as every combination remains represented. At the test parameters below, the full minimum $T_*$ exceeds the complement numerator by more than $1/1000$. The upper-bound trial in that chart applies also to a subset with vertical inputs because their leading deficits are strict. It follows that a preserving subset must meet each $\mathcal C$.

To reproduce the inequality in each row, use the chart construction and the score $G=J/W_l$ above. Enclose $P$ and each subsequent arithmetic result in integer multiples of $10^{-15}$, rounding lower endpoints down and upper endpoints up. For a square root of an interval $[u/10^{15},v/10^{15}]$, enclose it between $\lfloor\sqrt{10^{15}u}\rfloor/10^{15}$ and $\lceil\sqrt{10^{15}v}\rceil/10^{15}$. Take maxima over all full settings in each cell and take the minimum weighted sum over all 96 charts, using lower endpoints to bound $T_*$ from below. Then take the label-specific cell maxima outside $\mathcal C$ and use the upper endpoints of the two displayed sums to bound the complement. The smallest resulting lower bound on the difference is $1047472310680/10^{15}$, at $P=107/160$, chart $kij+-++$, and $\mathcal C=\{BA1,DA0,DB0\}$.

| $P$ | Chart | $\mathcal C$ |
|---:|---|---|
| $109/160$ | $jik-+++$ | AA0, AC0, AE0 |
| $6767/10000$ | $jki--+-$ | AA0, BA0, EC1, EE1, GB1 |
| $27/40$ | $jki+++-$ | AA0, BA0, GD0, GF0 |
| $6767/10000$ | $kij--++$ | AA0, BC0, BE0, GD0 |
| $74999/100000$ | $kji--+-$ | AA0, ED0, EE0, EF0, FE0, FF0, GC1, GD1, GE0, GE1, GF1, HC1, HE1, HF1 |
| $107/160$ | $jik-+++$ | AA1, AC1 |
| $3383/5000$ | $jik++++$ | AA1, BC1, BE1 |
| $331/480$ | $kij-++-$ | AB0, CA1 |
| $3383/5000$ | $kij-++-$ | AB0, HC0, HE0 |
| $6767/10000$ | $kij-++-$ | AB1, CA0 |
| $2/3$ | $kij-+-+$ | AB1, HC1, HE1 |
| $3383/5000$ | $jik-+++$ | AC0, AC1 |
| $353/480$ | $ijk--+-$ | AC0, AE0, AE1, AF0, CF1, EB0, ED1, EF1, GA1, GB1, HA1 |
| $3383/5000$ | $kij++++$ | AC0, AE0, BA0 |
| $3383/5000$ | $ikj-++-$ | AC0, AE0, CA1, GB0 |
| $74999/100000$ | $kij--++$ | AC0, BC0, EA0, EB0, GC1, GD0, GD1 |
| $119/160$ | $ijk--+-$ | AC1, AD1, AE0, AE1, AF1, CF0, EB1, EF0, GA0, GB0, HA0 |
| $2/3$ | $kij+---$ | AC1, AE1, BA1, BC1, BE1 |
| $3383/5000$ | $jik--++$ | AC1, AE1, BA1, GB1 |
| $74999/100000$ | $kij--++$ | AC1, BC1, EA1, EB1, GC0, GD0, GD1 |
| $119/160$ | $ikj--++$ | AD0, AD1, EA0, EB0, EB1 |
| $74999/100000$ | $ijk--++$ | AD0, EA1, GA0, GB0 |
| $3383/5000$ | $ijk-+++$ | AD1, CC0, CE0, DA0, EC0, EC1, EE0, EE1 |
| $74999/100000$ | $ijk--++$ | AD1, EC1, GA1, GB1 |
| $353/480$ | $ikj--+-$ | AE0, AE1, EA0, EA1, EB1, GB1, GF1 |
| $6767/10000$ | $ikj+++-$ | AE0, BC0, BE0, FA0 |
| $57/80$ | $ikj--+-$ | AE0, EA1, EB1, GD1, GF0, GF1 |
| $119/160$ | $ikj--+-$ | AE1, EA0, EA1, EB0, GB1, GF0, GF1 |
| $107/160$ | $jik-++-$ | AF0, HA0 |
| $3383/5000$ | $kij-++-$ | AF1, HC0, HE0 |
| $6767/10000$ | $jki+++-$ | BA0, FC0, FE0, FE1 |
| $107/160$ | $kij+-++$ | BA1, DA0, DB0 |
| $89/120$ | $ikj+++-$ | BE0, BE1, HF0, HF1 |
| $111/160$ | $ikj+++-$ | BE1, GB1, HF1 |
| $6767/10000$ | $kji--++$ | CA0, EA0, EC0, EE0, FC0, FE0 |
| $6767/10000$ | $kji--++$ | CA1, EA1, EC1, EE1, FC1, FE1 |
| $3383/5000$ | $jik-++-$ | CC1, CE1, HA1 |
| $3383/5000$ | $kij+-+-$ | DA0, DA1, DB1, FA1, GC0, GD0, GE0, GE1, GF0 |
| $161/240$ | $kij+-+-$ | DA0, DA1, DB1, GC1, GE0, GE1 |
| $3383/5000$ | $kji++++$ | DA0, DA1, EC0, EE0, FA0 |
| $3383/5000$ | $kji++++$ | DA0, DA1, EC1, EE1, FA1 |
| $3383/5000$ | $kji++++$ | DA1, EC0, EC1, EE0, EE1, FC1, FE1 |
| $1353/2000$ | $kji+++-$ | DB0, DB1, ED0, ED1, EF0, EF1 |
| $107/160$ | $kij+-++$ | DB0, DB1, GD0, GD1, GF0 |
| $3383/5000$ | $ijk++++$ | DC1, DE1, EA0, EA1, FA1 |
| $107/160$ | $jik+-++$ | DD0, DD1, DF0, DF1, GA1, GB1 |
| $59/80$ | $ikj--++$ | EA0, EB0, GC0 |
| $74999/100000$ | $kji--++$ | EA0, GC0, GD0, GD1, GE0, GF0 |
| $74999/100000$ | $ikj--++$ | EA1, EB1, GA0, HA0 |
| $74999/100000$ | $ikj--++$ | EA1, EB1, GC1 |
| $11/16$ | $jki--+-$ | EC0, ED0, EE0, EF0, FE0, GB0, HF0 |
| $359/480$ | $jki--++$ | EC0, ED0, EF0, GA0, GC0 |
| $74999/100000$ | $kji--++$ | EC0, GC1, GD0, GD1, GE1, GF1 |
| $74999/100000$ | $jki--++$ | EC1, ED1, EE1, EF1, GC0, HC0 |
| $359/480$ | $jki--++$ | EC1, ED1, EF1, GA1, GC1 |
| $331/480$ | $ikj+++-$ | FA0, HF0 |
| $179/240$ | $kji++++$ | FA1, FC1 |
| $331/480$ | $ikj+++-$ | FA1, HF1 |
| $6767/10000$ | $jki+++-$ | FC0, FE0, GF1 |
| $337/480$ | $jki+++-$ | FE0, GD1, GF0, GF1 |
| $2/3$ | $ikj-+--$ | GA0, HC0, HE0 |
| $323/480$ | $ikj++++$ | GA1, HC1, HE1 |
| $2/3$ | $jki-+--$ | GC0, GE0, HA0 |
| $6767/10000$ | $ikj--++$ | GC1, GE1, HA1 |
| $119/160$ | $ikj++++$ | HA1, HC1 |

**The 38-query budget.** The preceding lower-bound proof gives these requirements on the horizontal selection.

- Meet each of the twelve analyzer-axis, horizontal-input-axis and label combinations.
- For every analyzer in $A,B,C,F,G,H$, meet the four input groups $A$, $B$, $\{C,E\}$ and $\{D,F\}$. For each analyzer in $D,E$, meet the two input groups $\{A,B\}$ and $\{C,D,E,F\}$. Each group admits both labels. These 28 groups partition $U$.
- Select both labels of each of CD, HB, HD, CB, BD, FB, FD and BB, and at least one label of each of BC and FC.

Impose these requirements and the 65 table rows, all as sets that the selection must meet. Each prescribed label is a singleton set. The following recursion decides whether the sets can be met with at most 38 queries. Order queries by analyzer, input and label suffix. Assign successive powers of two starting at $1$ to these queries, and order the required sets by size and then by the sum of their powers of two. Remove duplicates and sets that contain an earlier set. At a search node let $S$ be the set already selected and $V$ the remaining available queries. Start with $S=\varnothing$ and $V=U$.

~~~text
search(S, V):
    repeat:
        if size(S) + number of original quota groups disjoint from S > 38:
            return false
        for each required set still disjoint from S, intersect it with V
        if there are no such sets: return true
        if an intersection is empty: return false
        F = union of the singleton intersections
        if F is empty: break
        move F from V to S
    C = first smallest intersection in the order of the required sets
    for q in C, in query order:
        remove q from V
        if search(S union {q}, V): return true
    return false
~~~

Here the quota groups are the 28 disjoint groups of the second requirement. The budget test counts at least one additional query in each unmet group. Singleton intersections force their only available query. At a branch, any completion must meet $C$. Its first query in $C$ determines the branch because earlier queries have been removed. With memoization on the input $(S,V)$, this search evaluates 447057 distinct calls and returns false. The finitely many tests have fixed parameters and strict first-order deficits, so a common sufficiently small launch range works even when the selected subset depends on the launch or guard.

### An 82-query menu for the full error interval {#ou-native-cayley-82-query-menu}

For every sufficiently small positive reduced rational Class I launch, a single set of **82 horizontal queries** preserves $g_\eta$ for all $0\le\eta\le\rho$. Together with the joint lower bound, the minimum lies between $39$ and $82$.

Keep both labels for inputs A, B, C and D with all eight analyzers. For inputs E and F, keep both labels with analyzers A, B, C and H, and keep label $-1$ with analyzer G. This gives $64+18=82$ queries. An intermediate list of $72$ keeps the same $64$ queries on inputs A–D and only label $-1$ on E and F with analyzers A, B, G and H.

**Uniform signed comparison.** For a retained list $\mathcal R$ write
$$
 w_0=2(o+m),\qquad T_{\mathcal R,\Gamma}=W\cdot M+\gamma|z\cdot\delta|.
$$
At a reduced minimizing pair in chart $\Gamma$, the same weighted comparison used for the joint formula gives
$$
 \frac{g_{\mathcal R}(\eta)}{d}\ \ge\
 f(a)+t\left(\theta f'(a)+T_{\mathcal R,\Gamma}/w_0\right)-O(t^2).
$$
The full equalized trial gives the reverse upper estimate with $T_*$ in place of $T_{\mathcal R,\Gamma}$. Both estimates are uniform on $0\le a\le\kappa$. Indeed, both lists represent the twelve limiting combinations. The two-column argument gives $F=O(d)$ uniformly, and the maximum over both labels in each row bounds the leading row score up to $O(t)$. Uniform linear stability puts $B$ within $O(t)$ of a chart center. The active signed scores force four entries of $F$ to be $O(dt)$, their complementary horizontal entries follow from column orthogonality with pivot magnitude $2P+O(t)$, and the cross product gives $F=O(dt)$. The two rotation coordinates are therefore uniformly bounded. Active skew magnitudes $P$ and $c$ stay positive and the center magnitudes stay below $3/4+O(t)$, so the signed expansion has a uniform $O(t^2)$ remainder. The clipped maximum bounds every signed score from above, which allows the reduced lower estimate at $a=\kappa$ as well. The full upper estimate uses the [uniform expansion](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-slack-equalization).

**Errors away from the zero endpoint.** Set $A_0=Q-rP$, $B_1=c(1-\nu)$, $C_0=rc$, $D_1=\nu s$, and
$$
 X=oC_0,\qquad Y=mD_1,\qquad Z=\gamma C_0 .
$$
In the four active cells the input coefficients in transverse coordinates are $(-\chi A_0,\beta C_0)$, $(\chi B_1,-\alpha D_1)$, $(\chi B_1,\beta D_1)$ and $(-\chi A_0,-\alpha C_0)$, with $\chi=\alpha\beta$. These are the [signed input coefficients](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-slack-switches). Flip $\beta$ from $-1$ to $+1$ and retain the row order, relative row signs and $\alpha$. The common row sign adjusts to keep the frame proper. This leaves the analyzer supports unchanged. For the horizontal input axes, the support functions of the derivative lists are $H_j(x,y)=2|x|+4\max(-y,0)$ and $H_i(x,y)=3y+|2x-y|$. The flip decreases the $j$ supports by $4C_0$ and $4D_1$. Since $2A_0>C_0$ and $2B_1>D_1$, reversing $x$ in $H_i$ changes the value by $2\operatorname{sgn}(x)y$. The two $i$ supports change by $2D_1$ in cell 2 and $-2C_0$ in cell 4. Thus the full numerator in a $\beta=-1$ chart exceeds that of its reflection by $6X+2Y$.

For the $72$ queries in a $\beta=-1$ chart, removing E and F lowers the setting maximum by $4C_0$ in cell 1 and by $4D_1$ in cell 3 whenever the corresponding label is omitted. This follows by matching E with C and F with D, which keeps the first transverse coordinate. If the physical analyzer axis $j$ is on row 3, only one label is lost in each of these cells, and the numerator loses at most $2X+2Y$. If it is on row 1, the numerator loses at most $4X+2Y$. If it is on row 2, the half-loss is $2X+4Y$ and $\delta$ is supported on cell 1 with magnitude $2C_0$. The joint correction returns $2Z$, giving a loss of $2X+4Y-2Z$. In the three cases the reduced numerator exceeds $T_*$ by at least
$$
 4X,\qquad 2X,\qquad 4X+2Z-2Y
 =2cs\bigl[r(3+2\nu-r)-\nu(1-r)\bigr],
$$
respectively. Each lower bound is at least a positive constant times $a$ on the full parameter range. For the last one, put $\ell_0=QE/(cD)$ so $r=\nu\ell_0$. The ratio $\ell_0$ decreases from $\sqrt{5/32}$ to $1/3$ by the [profile weight estimate](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-slack-equalization). The bracket equals $\nu[(3\ell_0-1)+r(3-\ell_0)]$. Upon dividing by $a$, this expression has a positive continuous extension at zero and is positive at every $a>0$, including $\kappa$. The same property for $X/a$ follows from $C_0/a=cQ/D$.

Choose a fixed $L$ large enough that this $ta$ advantage dominates the $O(t^2)$ errors when $a\ge Lt$. Then every minimizing pair for the $72$ queries lies in a $\beta=+1$ chart. In either active $j$-input cell, a retained C or D query with the same analyzer and label exceeds its omitted E or F counterpart in signed normalized score by $4tC_0+O(t^2)$ or $4tD_1+O(t^2)$, respectively by cell. Both $C_0/a$ and $D_1/a$ extend positively through zero. Enlarge $L$ to make these differences positive at $a\ge Lt$. Inactive queries have a uniform leading signed deficit. Restoring the omitted queries thus leaves the clipped maximum at the reduced minimizing pair equal to the retained maximum, even at threshold. Taking minima gives equality for the $72$ queries on $Lt\le a\le\kappa$. Inclusion gives the same equality for the $82$ queries.

**The zero-error window.** For $0\le a\le Lt$, any omitted active setting from the $82$ list is an E or F input. Its C or D match remains available with the same analyzer and label. Their setting scores differ by at most $4C_0$ or $4D_1$, both $O(a)$. The two nonnegatively weighted sums defining the joint numerator give $T_{\mathcal R,\Gamma}=T_\Gamma+O(a)$. The uniform comparison implies $T_\Gamma-T_*=O(a+t)$ at a reduced minimizer. Thus, for sufficiently small $t$, its chart must attain the full first-order minimum at $a=0$, because the chart family is finite and the numerators are continuous there.

The following integer certificate identifies the endpoint charts. For each row order, the four entries give $9T_\Gamma$ in the relative row sign order $++,+-,-+,--$. Each entry repeats for the four column sign pairs. Compute the entries with the score $3G$ at $a=0$ using the integer matrix $3B_0$ and take the four cell maxima with weights $3W=(1,2,2,1)$.

| Row order | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| $ijk$ | 48 | 52 | 50 | 50 |
| $ikj$ | 36 | 44 | 40 | 40 |
| $jik$ | 46 | 38 | 34 | 50 |
| $jki$ | 36 | 44 | 40 | 40 |
| $kij$ | 46 | 38 | 34 | 50 |
| $kji$ | 48 | 52 | 50 | 50 |

Thus the eight minimizing charts have orders $jik$ or $kij$ and relative signs $-+$. Their middle row has analyzer axis $i$, where the $82$ queries retain both labels of E and F. In cell 1, the same integer score gives the following maximizing pairs.

| Charts | Cell 1 maximizers |
|---|---|
| $jik-+++$, $jik-+--$ | CD, CF |
| $jik-++-$, $jik-+-+$ | CC, CE |
| $kij-+++$, $kij-+--$ | HD, HF |
| $kij-++-$, $kij-+-+$ | HC, HE |

Every displayed pair survives under both labels. The other active horizontal cells have input axis $i$ or analyzer axis $i$ and retain all their settings. On the eight charts the smallest $3(h_l-G)$ among omitted active settings is $4$, by the same integer cell calculation. For each omitted active query choose a retained endpoint maximizer in its cell with the same label. The gap in $G$ stays at least $2/3$ for $0\le a\le Lt$ once $t$ is small, by continuity and finiteness. The common and relative rotation terms and the angular correction cancel when comparing the two scores, giving a strict signed advantage at least $(2/3)t-O(t^2)$ after division by $d$. Inactive queries still have a uniform leading deficit. Consequently restoration also leaves the maximum unchanged at every reduced minimizing pair on $0\le a\le Lt$. The two comparisons cover the whole error interval. The full gap is positive below $\rho$ and vanishes at $\rho$, so equality of the curves also gives equality of the angular thresholds.

### A 66-query menu for the full error interval {#ou-native-cayley-66-query-menu}

For every sufficiently small positive reduced rational Class I launch, one fixed menu of **66 horizontal queries** preserves $g_\eta$ exactly for every $0\le\eta\le\rho$ and preserves the angular threshold $\rho$. Together with the joint lower bound this gives $39\le N_{\min}\le66$.

For analyzers A, B, C and H, keep both labels for inputs A through F. This gives 48 queries. Add the following 18 queries, giving the analyzer first and the input second, with suffix 0 for $+1$ and 1 for $-1$.

~~~text
DA1 DB0 DC0 DD1 EA0 EC1 FA0 FB0 FB1 FC1 FD0 FD1 GA0 GA1 GB0 GC0 GC1 GF1
~~~

**Excluding a chart or restoring its queries.** The menu $\mathcal R$ covers all twelve limiting combinations. Analyzers A, C and H represent the three axes and retain both horizontal input axes under both labels. The preceding section used this coverage and the full trial bound to localize each reduced minimizer in a chart $\Gamma$ with bounded rotation coordinates at scales $t$ and $dt$. The same argument applies to $\mathcal R$. Put $T_{\mathcal R,\Gamma}=W\cdot M+\gamma|z\cdot\delta|$. The uniform signed comparison there, together with the full trial, gives
$$
 T_{\mathcal R,\Gamma}-T_*\le O(t)
$$
in a reduced minimizing chart. This uses $g_{\mathcal R}(\eta)\le g_\eta$ and the uniform bound on $2(o+m)$.

In each cell and label, let $h^{\mathrm{keep}}$ and $h^{\mathrm{omit}}$ be the maxima of $G$ over the retained and omitted queries. Skip groups with no omissions. Suppose that for every $P$ and every chart $\Gamma$ one has
$$
 \max\left\{T_{\mathcal R,\Gamma}-T_*,\
    \min_{\text{cell and label}}\bigl(h^{\mathrm{keep}}-h^{\mathrm{omit}}\bigr)
 \right\}\ge\epsilon>0 .
$$
A chart where the first term reaches $\epsilon$ cannot contain a reduced minimizer. In the remaining charts, compare each omitted active query with a retained one in its cell and label. The common rotation, relative rotation and angular terms cancel in the difference of their normalized signed scores. The retained query wins by at least $t\epsilon-O(t^2)$. The inactive horizontal cells and vertical inputs have uniform leading deficits. Restoring all omitted queries at a reduced minimizer therefore leaves the clipped maximum unchanged, including when it is zero. Taking minima gives $g_{\mathcal R}(\eta)=g_\eta$. The first zero of the full curve is $\rho$, so the angular thresholds agree.

**Rational interval certificate.** Cover the closed interval $[2/3,3/4]$ by $1024$ closed subintervals with endpoints $(8192+j)/12288$ and $(8193+j)/12288$, for $j=0,\ldots,1023$. On each interval use the $96$ matrices $B_0$ and the formula $G=J/W_l$ above for the four active cells. Evaluate $G$ directly as the bracket in that formula. The following evaluation order reproduces the certificate.

- Round endpoints outward to multiples of $10^{-15}$. For a product take the smallest and largest of the four endpoint products. For division round the reciprocal outward before multiplying. For a square root use the integer square roots of the scaled endpoints, rounding the lower down and the upper up. Use $c=\sqrt{2(PQ)}$, $E=\sqrt{1-c^2}$ and $a=(P-c)/(D-E)$.
- In each cell compute the interval maxima $h_l,h_l^+,h_l^-$ of the full, retained positive-label and retained negative-label $G$ lists by maximizing the two endpoints separately. Let $U$ be the smallest upper endpoint of $\sum_l W_lh_l$ over all charts. Then $T_*\le U$ even if the minimizing chart changes within the interval.
- In each chart divide the lower endpoint of $\sum_l W_l(h_l^++h_l^-)+\gamma|\sum_l z_l(h_l^+-h_l^-)|$ by 2 and round down to obtain $R$. For each nonempty omission group subtract the upper endpoint of its omitted maximum from the lower endpoint of its retained maximum. Let $D_{\min}$ be the least of these differences. Record $\max(R-U,D_{\min})$.

All $98304$ chart and interval combinations have positive records. The smallest is $9504329286926/10^{15}$ in chart $jki--++$ at $j=123$, where $10^{15}R=3719964708478734$ and $10^{15}U=3710460379191808$. This positive record may be used for $\epsilon$. The certificate includes both error endpoints and gives one common sufficiently small launch range.

### A 40-query lower bound for Class I {#ou-native-cayley-40-query-lower-bound}

For the same Class I menu and sufficiently small positive reduced rational launches, any fixed subset preserving the full minimax gap throughout $0\le\eta\le\rho$ contains at least **40 horizontal queries**. Together with the preceding construction, this gives $40\le N_{\min}\le66$.

Use the codes, charts and 65 deletion tests of the [joint four-cell optimization](#ou-native-cayley-joint-query-bound), and add the 29 tests below. In each row remove $\mathcal C$ from the full horizontal list and evaluate the joint numerator of the surviving queries in the given chart. Every complement still represents the twelve limiting combinations. Both sums in the joint formula have nonnegative label weights, so further deletions only decrease the numerator. Every listed $P$ is below $3/4$, so the full leading gap is strictly positive. If the complement numerator lies below the full minimum $T_*$, the strict first-order deficit rules out every subset missing $\mathcal C$. The inactive queries' leading deficits allow the comparison to include any retained vertical inputs.

| $P$ | Chart | $\mathcal C$ |
|---:|---|---|
| $359/480$ | $kij--++$ | AA1, EA0, EB0, GD1 |
| $57/80$ | $jki+++-$ | AA1, BA1, FE1, GF1, HF1 |
| $3383/5000$ | $kij+-++$ | AC1, AE1, BC1, BE1, DA1, DB1 |
| $41/60$ | $jki+++-$ | BA0, GD0, GF0, GF1 |
| $27/40$ | $jki--+-$ | EC1, ED1, EE1, EF1, FC1, FE1, GB1 |
| $3383/5000$ | $ikj-++-$ | AC1, AE1, CA0, GB1 |
| $6767/10000$ | $jik+-++$ | BC1, DD0, DD1, DF0, DF1, GB1 |
| $41/60$ | $ikj+++-$ | FA1, GB0 |
| $3383/5000$ | $jik++++$ | AA0, BC0, BE0 |
| $749999/1000000$ | $ijk--++$ | AD1, CC0, EA0, EC0, EC1, ED0, EE0 |
| $359/480$ | $kij--++$ | AA0, EA1, EB1, GD0 |
| $59/80$ | $jki--++$ | EC1, ED1, EE1, EF1, GA1 |
| $6767/10000$ | $ijk--++$ | CC1, CE1, EA1, EC1, EE1, FA1 |
| $749999/1000000$ | $kji--++$ | AA0, AB0, EA1, GD0, GD1 |
| $179/240$ | $kji--+-$ | AA0, AB0, BA0, ED0, EE0, EF0, FF0, GC1, GD1, GE0, GE1, GF1 |
| $3383/5000$ | $kij+-+-$ | BF0, DA0, DA1, DB0, FA0 |
| $749999/1000000$ | $jik+++-$ | AB1, BE1, BF0, BF1, FC1, FE1, FF1, HA1 |
| $749999/1000000$ | $kji--++$ | AA0, AB0, EA1, EC0, EC1 |
| $119/160$ | $ikj--+-$ | AE0, EA0, EA1, EB0, FA0, GF0, GF1 |
| $107/160$ | $jik-++-$ | AF1, CC0, CE0 |
| $179/240$ | $ikj--++$ | AD1, EA1, EB1, GA0 |
| $331/480$ | $jki+++-$ | BA1, FE1, GF0, GF1 |
| $2/3$ | $jik-++-$ | AD0, AF0, CC1, CE1 |
| $3383/5000$ | $jik+-++$ | DD0, DD1, DF0, DF1, GA0, GB0 |
| $3383/5000$ | $kij+-+-$ | BF1, DA0, DA1, DB1, FA1 |
| $119/160$ | $ikj--++$ | AD0, AD1, EA1, EB0, EB1 |
| $3383/5000$ | $jik+-+-$ | BF1, DC1, DE1, GA1, GB1, HA1 |
| $749999/1000000$ | $jik+++-$ | AB0, BE0, BF0, BF1, FC0, FE0, FF0, HA0 |
| $3383/5000$ | $jik+-+-$ | BF0, DC0, DC1, DE0, DE1, GA0, GB0 |

With the preceding section's outward rounding to $10^{-15}$ and evaluation order, take the upper endpoint of $W\cdot(h^++h^-)+\gamma|z\cdot(h^+-h^-)|$, divide by 2 and round upward. Subtract this upper bound from the minimum of the full-chart lower endpoints. The lower bounds on the 29 differences are all positive. The smallest is $1724892977405/10^{15}$ in the two rows at $P=3383/5000$ with chart $kij+-+-$.

Add the 29 required sets to the previous 123 requirements and run the joint-bound recursion with budget $39$. Removing duplicates and supersets leaves $128$ sets. The recursion evaluates $2203992$ calls and returns false. The 28 quota groups also give a second search. Each requires one query, and eight have two prescribed labels, giving a minimum of $36$. Distribute the three extra positions among the groups and enumerate the choices meeting each group's local requirements. This gives $2404$ nonempty allocations. Skip a required set if every choice in some group meets it. When only one group can meet a remaining set, discard its choices that miss the set. A set that no group can meet rules out the allocation. After propagation, branch on the smallest domain with more than one choice. Break ties by the earliest query in each quota group, using the query order above. All allocations are excluded in $3464$ calls. A smaller feasible selection could be extended to size $39$, so it too is excluded. The finitely many fixed parameters and strict deficits give a common sufficiently small launch range.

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
