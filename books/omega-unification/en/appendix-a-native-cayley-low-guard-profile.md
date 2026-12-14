# The exact lowest-guard Cayley profile

`MODEL / ARGUED`. The lowest Cayley guard branch has an exact limiting scalar separation at every relative angular slack. A single parameter gives the value, and every optimizer is one of 96 proper frames. These frames solve the variational problem in the lowest branch of the guarded comparison. [Guarded Cayley comparison](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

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

At equal relative slack $0<u\le1$, take $a=\kappa(1-u)$. The published uniform comparison gives the lowest-branch limiting normalized gap as $2f(a)/(\kappa u)$, now specified by the exact parametric formula. Its value at zero angular error, $u=1$, is $4/(3\kappa)$. As $u$ tends to zero it tends to $-2f'(\kappa)$. Implicit differentiation gives $-f'=(E H_p-D G_p)/(H_p-G_p)$. At $a=\kappa$ we have $H_p=4/5$ and $G_p=-4/(5c)$, giving the limiting value $2(D+cE)/(1+c)=3\sqrt{15}/(4+\sqrt6)$. This agrees with the slope at the exact finite-launch threshold in the guarded comparison. [Relative-slack comparison and finite-launch error estimates](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)
