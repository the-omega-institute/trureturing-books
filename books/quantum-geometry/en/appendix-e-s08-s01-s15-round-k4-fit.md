# E.8.1.16 Round Quaternion Reconstruction on Four Vertices with and without an Exact Edge {#sec-appe-round-k4-sharp-sectors}

**Manual derivation.** On four vertices there are six edge comparisons and four triangle holonomies. Their principal angles measure curvature, while a fit must use the same local frame at a vertex in all three comparisons involving that vertex. In the round metric on the physical group $S^3\cong\mathrm{SU}(2)$, requiring even one edge to be fitted exactly changes the sharp constant. For the cyclic quarter turn both minimum radii can be computed exactly.

Use the gain and potential conventions of [@thm-appe-round-quaternion-k4-bounds]. Thus $g_{ji}=g_{ij}^{-1}$, $g_{ii}=1$, and a potential $x=(x_i)_{i=0}^3$ consists of unit quaternions. Define

$$
\begin{aligned}
e&=\max_{i,j,k\ \mathrm{distinct}}d(1,g_{ij}g_{jk}g_{ki}),\\
R&=\min_x\max_{i<j}d(x_i g_{ij},x_j),\\
R_f&=\min_{x:\ x_i g_{ij}=x_j\ \text{on }f=ij}\max_{i<j}d(x_i g_{ij},x_j).
\end{aligned}
$$

All angles in formulas are in radians. The minima exist by compactness. The transformation $g_{ij}\mapsto h_i g_{ij}h_j^{-1}$ sends a potential to $x_i h_i^{-1}$ and preserves all face defects and all edge errors. Taking $h_0=1$, $h_i=g_{0i}$ makes the spokes at $0$ equal to $1$. Write $A,B,C$ for the resulting gains on $12,23,31$. The four defects are the principal angles of $A,B,C,ABC$. Write $C_{\mathrm{SU}(2)}(K_4)=\sup_{e>0}R/e$, taking the supremum over all gain assignments with positive defect. If $e=0$, all three rims are $1$ and the original gains fit exactly.

Put

$$
t_*=\frac1{\sqrt3},\qquad r_*=\arccos t_*,\qquad c_*=\frac{2r_*}{\pi},\qquad
q=\frac{\sqrt{17}-1}{8},\qquad \alpha=\frac{2\arccos q}{\pi}.
$$

The sharp unrestricted coefficient is $C_{\mathrm{SU}(2)}(K_4)=c_*=2\arccos(1/\sqrt3)/\pi$. For any prescribed exact edge $f$, the sharp coefficient for $R_f/e$ is $\alpha=2\arccos((\sqrt{17}-1)/8)/\pi$. At positive defect each bound has equality precisely for the cyclic quarter turn up to gauge. The proofs in this section are written derivations. Lean verification applies to the frozen statements cited in the text.

## E.8.1.16.1 Commuting curvature and the two possible lift sectors {#e81151-commuting-curvature-and-the-two-possible-lift-sectors}

Suppose $A,B,C$ commute. They lie in a common circle of the unit quaternions, which can be written $\exp(I\theta)$ for a fixed imaginary unit $I$. Orient the four faces as $(132),(023),(031),(012)$ and let $f_i\in[-\pi,\pi]$ be their signed principal angles. We have $\max_i|f_i|=e$ and $\sum_i f_i\in2\pi\mathbb Z$. If the sum is $\pm4\pi$, all faces are antipodal. Changing two endpoint signs makes the sum zero. Simultaneously reversing the angles by common conjugation reduces the nonzero remaining case to $\sum_i f_i=2\pi$.

For zero sum use the flat assignment as reference. For sum $2\pi$ use the cyclic quarter turn $Q$ with rims $I$ and spokes $1$ as reference. Subtract the reference face lifts, so $\delta_i=f_i$ in the first case and $\delta_i=f_i-\pi/2$ in the second. In both cases $\sum_i\delta_i=0$. The quotient gains have real antisymmetric lifts $a_{ij}$ with $a_{0i}=0$ and $(a_{12},a_{23},a_{31})=(\delta_3,\delta_1,\delta_2)$. Their signed face sums are exactly $\delta_i$.

The least additive worst-edge error for these lifts is

$$
D=\max\left\{\max_i\frac{|\delta_i|}{3},\ \max_{i<j}\frac{|\delta_i+\delta_j|}{4}\right\}.
$$

Indeed, summation around triangles and quadrilaterals gives the lower bounds. Conversely, use directed edge weights $a_{ij}-D$. Each simple directed cycle has nonpositive sum, since its length is two, three or four and its lift sum is respectively zero, a signed face sum or a signed sum of two faces. Define $\theta_j$ as the largest weight of a path from $0$ to $j$. Removing cycles shows that this maximum is finite, and extending a maximizing path gives $\theta_j\ge\theta_i+a_{ij}-D$. Applying this also to the reverse edge gives $|a_{ij}+\theta_i-\theta_j|\le D$. Thus a circle gauge makes all quotient edge angles have lifts in $[-D,D]$.

In the zero-sum case $D\le e/2$, and the reference potential gives $R\le e/2<c_* e$ for $e>0$. In the sum-$2\pi$ case put $s=e-\pi/2\ge0$. Each $\delta_i\le s$ and hence $\delta_i\ge-3s$. Each pair sum is between $-2s$ and $2s$ by taking its complement. Consequently $D\le s\le\pi/2$.

Choose an imaginary unit $J$ perpendicular to $I$ and identify a quaternion $a+Jb$ with $(a,b)\in\mathbb C^2$ using the $I$-circle. The unit columns

$$
v_0=(1,0),\qquad v_{j+1}=(t_*,\sqrt{1-t_*^2}\,\zeta^j),\quad
\zeta=\exp(2\pi I/3),\quad j=0,1,2,
$$

have complex Gram entries $v_i^*v_j=t_*Q_{ij}$ on every directed edge. For instance a rim entry equals $1/3+(2/3)(-1/2+I\sqrt3/2)=I/\sqrt3$. Right multiplication by a circle gain multiplies both coordinates by that gain. Thus when the quotient edge has angle $\beta_{ij}$ with $|\beta_{ij}|\le D$, the real residual cosine of these same physical potentials is $t_*\cos\beta_{ij}$. Undo the circle gauge to fit the original assignment. We obtain

$$
R\le F(D),\qquad F(u)=\arccos(t_*\cos u).
$$

For $0\le u\le\pi/2$, $F'(u)=t_*\sin u/\sqrt{1-t_*^2\cos^2 u}\le t_*$. Since $c_*>3/5>t_*$ (see [@thm-appe-round-quaternion-k4-bounds]),

$$
R\le r_*+t_*s\le c_* e,
$$

with strict inequality if $s>0$. If $s=0$, the four $f_i\le\pi/2$ sum to $2\pi$, so all are $\pi/2$. Hub normalization forces $A=B=C=I$. Reversing the common circle orientation gives the same gauge class. The lower bound in [@thm-appe-round-quaternion-k4-bounds] supplies equality at this assignment.

At the quarter turn one can also describe all minimizers. Let $H$ have zero diagonal and off-diagonal $Q_{ij}$ in the complex representation. Multiplication gives $H^2=3\mathbf 1_4$. For the Gram matrix $X$ of any four unit spinors, the average of the six residual cosines is $\operatorname{Tr}(HX)/12\le t_*$, because $X\succeq0$ and $\operatorname{Tr}X=4$. Equality forces the range of $X$ into the $+\sqrt3$ eigenspace. The matrix $V$ of the displayed columns satisfies $V^*V=\mathbf1_4+t_*H$ and spans this eigenspace by its row space. Hence $X=V^*MV$ for a positive semidefinite Hermitian $2\times2$ matrix $M$. The hub diagonal gives $M_{11}=1$, the average of the other three gives $M_{22}=1$, and the three individual equations give $\operatorname{Re}(M_{12}\zeta^j)=0$, hence $M_{12}=0$. Therefore $X=V^*V$. All physical factorizations differ by a common unitary in two complex dimensions. Fixing the hub potential at $1$ leaves exactly the family with the three rim spinors $(t_*,\sqrt{1-t_*^2}\,\exp(I\phi)\zeta^j)$, with arbitrary common phase $\phi$.

## E.8.1.16.2 Prescribing one exact edge {#e81152-prescribing-one-exact-edge}

Relabel the prescribed edge as $01$ and normalize at $0$. Common left multiplication lets us fix $x_0=x_1=1$. Set

$$
p=B,\quad q_1=AB,\quad s=1,\quad t=C^{-1},\qquad
x=(1,1,yB^{-1},z).
$$

Then the five remaining edge comparisons have cosines $y\cdot p,y\cdot q_1,z\cdot s,z\cdot t,y\cdot z$, using the real inner product. The four consecutive distances in the cycle $(p,q_1,t,s)$ are the four face defects. In particular the distance $d(q_1,t)$ uses the rim holonomy $ABC$.

For $e<\pi$ write the two pairs as

$$
p=a m+U,\quad q_1=a m-U,\qquad
s=b n+V,\quad t=b n-V
$$

with unit midpoints $m,n$, $U\perp m$, $V\perp n$, and $a,b\ge K=\cos(e/2)$. Put $D=d(m,n)$ and $h=2\sin(e/2)$. The matched chords have lengths at most $h$. In particular

$$
\|a m-b n\|\le h,\qquad
\sin(D/2)\le\tan(e/2),
$$

using $\|a m-b n\|^2=(a-b)^2+4ab\sin^2(D/2)$. Moving each midpoint toward the other by $\max(0,(D-r)/2)$ suffices whenever $D\le3r-e$ and $r\ge e/2$. The midpoint-to-center error starts at most $e/2$.

There is a second construction. Choose a unit $w$ perpendicular to $U,V,m-n$ in real four-space and orient it so $\sigma=m\cdot w=n\cdot w\ge0$. For $0\le u\le K$, set

$$
\lambda=u/K,\qquad
\beta=\sqrt{1-\lambda^2(1-\sigma^2)}-\lambda\sigma,\qquad
y=\lambda m+\beta w,\quad z=\lambda n+\beta w.
$$

Both are unit quaternions. Their four center cosines are at least $u$, and $y\cdot z=1-\lambda^2(1-m\cdot n)\ge1-2(u/K)^2$. Therefore

$$
R_f\le \arccos u_e,\qquad
u_e=\frac{\sqrt{K^4+8K^2}-K^2}{4},
$$

the positive solution of $1-2(u_e/K)^2=u_e$. At $e=\pi$ use $y$ perpendicular to $p,q_1$, then $z$ perpendicular to $s,t,y$, to fit within $\pi/2$.

For $e\in[\pi/2,\pi)$ this absolute bound is exact as a worst-case function of the defect. Take $A=C=\exp(Ie)$ and $B=\exp(I(\pi-e))$. Then $q_1=-s$, $p=-t$, and the two within-pair distances are $e$, the other two $\pi-e$. The midpoints are antipodal and both half-sum norms equal $K$. For any feasible cosine $u>0$, the center constraints give $y\cdot m\ge u/K$ and $z\cdot m\le-u/K$. Therefore

$$
u\le y\cdot z=1-\|y-z\|^2/2\le1-2(u/K)^2.
$$

This proves the lower bound. At $e=\pi$ the same family has $p=-q_1$ and $s=-t$, forcing a radius of at least $\pi/2$. If both pairs are nonantipodal, the same common perpendicular construction with $K$ replaced by $\min(a,b)>0$ gives a positive feasible cosine. For $e<\pi$, equality in the absolute bound requires $m=-n$ and $a=b=K$. If $m\ne-n$, the common perpendicular construction has a strict mutual-cosine margin at $u_e$, so $u$ can increase. If $m=-n$ but $a$ or $b$ exceeds $K$, use $y=(u_e/a)m+\sqrt{1-(u_e/a)^2}\,w$ and $z=-(u_e/b)m+\sqrt{1-(u_e/b)^2}\,w$ with $w\perp m,U,V$. Their mutual cosine is $\cos(\arcsin(u_e/a)+\arcsin(u_e/b))>u_e$. Again a small increase in $u$ is possible.

To prove the relative bound $R_f\le\alpha e$, first consider $e\ge\pi/2$. At $e=\pi/2$ the equation becomes $4q^2+q=1$. For $\pi/2<e<\pi/(2\alpha)$, both $u=\cos(\alpha e)$ and $u/K$ strictly decrease, the latter because its logarithmic derivative is $-\alpha\tan(\alpha e)+\tfrac12\tan(e/2)<0$. Hence $1-2(u/K)^2>u$. The absolute construction gives a strict fit. For $e\ge\pi/(2\alpha)$, the absolute bound is below $\pi/2$ if $e<\pi$ and at most $\pi/2$ at $e=\pi$, so strictness also holds.

**The sharp pinned error at each acute defect.** Fix the exact edge $f=01$ and a face defect $0<e<\pi/2$. Set $k=\cos e$. The largest possible pinned radius is
$$
\max_{\mathrm{defect}=e}R_f=\max\{2e/3,r_\square\},\qquad
\cos r_\square=\sqrt{k}\cos(r_\square/2)+\sqrt{(1-k)/2}\sin(r_\square/2).
$$
The equation has exactly one root in $(0,e)$. The two entries in the maximum are realized by a collapsed quadrilateral and a spherical square.

In the spoke gauge put $(p,q_1,t,s)=(B,AB,C^{-1},1)$. A pinned potential $(1,1,yB^{-1},z)$ fits at radius $r$ precisely when $y$ is within $r$ of $p,q_1$, $z$ is within $r$ of $t,s$, and $d(y,z)\le r$. All four consecutive sides of $(p,q_1,t,s)$ have length at most $e$. Its $p,t$ diagonal has length at most $2e<\pi$. Write $m=(p+t)/\|p+t\|$, $c=\cos(d(p,t)/2)\in[k,1]$ and $a=k/c$. Then $m\cdot q_1,m\cdot s\ge a$, so $d(q_1,s)\le2\arccos a$. For orthonormal real four-vectors $U,V,W$, form
$$
P,T=cU\pm\sqrt{1-c^2}\,V,\qquad Q,S=aU\pm\sqrt{1-a^2}\,W
$$
with the plus signs at $P,Q$. The four sides of $(P,Q,T,S)$ have length $e$, its first diagonal matches $d(p,t)$, and its other diagonal bounds $d(q_1,s)$ from above. Each such model is itself a gain assignment. Left multiply its four points by $S^{-1}$ to get $(p,q_1,t,1)$ and set $B=p,\ A=q_1p^{-1},\ C=t^{-1}$.

Any fit for the model gives one for the original points. To see this, denote the model points by $X_i$ and their original counterparts by $Y_i$. We have $Y_i\cdot Y_j\ge X_i\cdot X_j$. To add a unit model point $x$, seek $v$ in the closed target unit ball with $v\cdot Y_i\ge x\cdot X_i$. By convex separation of the image of that ball under the dot products from $(x\cdot X_i)_i+\mathbb R_{\ge0}^n$, feasibility is equivalent to
$$
\sum_i\lambda_i(x\cdot X_i)\le\Big\|\sum_i\lambda_iY_i\Big\|
\qquad(\lambda_i\ge0).
$$
Cauchy–Schwarz and the Gram inequalities prove it. Add a nonnegative multiple of $m$ to $v$ up to the far intersection of this ray with the unit sphere. All dot products with $Y_i$ increase or stay equal, and the resulting unit point has nonnegative $m$-projection. Apply this construction first to $y$, then to $z$ with the new $y$ included among the points. It preserves every required distance upper bound in the physical $S^3$.

For a candidate $0<r\le e$ set $u=\cos r,\ H=\cos(r/2),\ J=\sin(r/2)$ and
$$
f(v)=\frac{(u-Hv)_+^2}{1-v^2}\quad(k\le v<1),\qquad f(1)=0 .
$$
The condition $f(c)+f(a)\le J^2$ suffices. Take $y=HU+D,\ z=HU-D$ with $D\perp U$, $\|D\|=J$. Give $D$ components $\sqrt{f(c)},\sqrt{f(a)}$ along $V,W$ and put any remaining squared norm in the fourth direction. The four required endpoint dot products are at least $u$, and $d(y,z)=r$.

For the square $a=c=\sqrt{k}$ this test is exact. Reflect through the $U$ axis by $Lx=2(U\cdot x)U-x$ and average $y$ with $Lz$. The average has dot products at least $u$ with $P,Q$, and its transverse component has norm at most $\|y-z\|/2\le J$. Increase its axial component to the positive unit-sphere value. This point has polar angle $\vartheta\le r/2$ and still fits $P,Q$. At fixed $\vartheta$, the largest possible smaller dot product with $P,Q$ is
$$
\sqrt{k}\cos\vartheta+\sqrt{(1-k)/2}\sin\vartheta ,
$$
attained in transverse direction $(V+W)/\sqrt2$. Its maximizing angle has squared tangent $(1-k)/(2k)\ge\tan^2(e/2)$. Thus the expression increases through $[0,e/2]$, and its value at $r/2$ is attainable with $z=Ly$. As $r$ increases from $0$ to $e$, this value starts below $\cos 0$ and ends above $\cos e$ since $\cos(e/2)\ge\sqrt{k}$ and $\sin(e/2)>0$. It crosses the decreasing $\cos r$ exactly once.

For the whole family it suffices to test the square and the collapsed endpoint $\{a,c\}=\{1,k\}$. By symmetry take $c\ge a$. As $c$ goes from $\sqrt{k}$ to $1$, $a=k/c$ decreases. Wherever $f(c)=0$, the sum is nondecreasing since $f(v)$ decreases on its positive part (its derivative there has the sign of $uv-H$). Wherever $f(c)>0$ both terms are positive. With $s_0=a+c$ their sum is
$$
-2H^2+\frac{(u-H)^2(2-s_0)}{2(1-s_0+k)}
       +\frac{(u+H)^2(2+s_0)}{2(1+s_0+k)} .
$$
Both fractions are convex in $s_0$, since $(2\pm s_0)/(1+k\pm s_0)=1+(1-k)/(1+k\pm s_0)$. Their denominators are positive in this region, and $s_0$ increases with $c$. The maximum on the positive region is therefore bounded by its values at the square and at the transition to $f(c)=0$. At the collapsed endpoint the test is $u\le kH+\sqrt{1-k^2}\,J=\cos(e-r/2)$, which holds for $r\ge2e/3$. Taking $r=\max\{2e/3,r_\square\}$ proves the upper bound.

For the collapsed example choose an imaginary unit $I$ and $A=\exp(Ie),\ B=C=\exp(-Ie)$. Then $q_1=s=1$, $p=t^{-1}$, and the shortest $p,t$ arc has length $2e$. The path $p,y,z,t$ forces $3r\ge2e$, and trisection of the arc attains equality. With all edges free the same assignment has $R=e/2$. The holonomy on $0,1,3,2,0$ has angle $2e$, forcing $4R\ge2e$, while $(1,\exp(-Ie/2),\exp(Ie/2),1)$ attains that bound.

The two extremizers exchange places at $e_0\approx87.2147^\circ$. To locate it put $x=\cos(e/3)$, $k=4x^3-3x$ and $u=2x^2-1$. Equality in the square equation at $r=2e/3$ requires
$$
\left(u^2+(1-k)(1-x^2)/2-kx^2\right)^2-2u^2(1-k)(1-x^2)
=\tfrac14(x-1)^2(2x+1)^2 P(x)=0,
$$
where $P(x)=4x^6-44x^5-23x^4+44x^3+14x^2-8x+1$. On $[\sqrt3/2,1]$ its derivative is negative. In $P'(x)/4=6x^5-x^2(55x^2-33)-x(23x^2-7)-2$, the second term alone exceeds the first in absolute value. The endpoint values of $P$ are $1/4+\sqrt3/8$ and $-12$. Near zero the right side of the square equation minus $\cos(2e/3)$ equals $e^2/12+O(e^4)$. At $\pi/2$ its limit is negative. Continuity identifies the unique root of $P$ in this interval as $\cos(e_0/3)$ and excludes spurious roots from squaring. The collapsed extremizer gives the maximum below $e_0$ and the square gives it above.

The sharp global coefficient is strict throughout this acute range. Recall $q=(\sqrt{17}-1)/8$ and $\alpha=2\arccos(q)/\pi$. We have $q<2/5<1/2=\cos(\pi/3)$ and $q^2=(1-q)/4>(2-\sqrt2)/4=\cos^2(3\pi/8)$, since $q<2/5<\sqrt2-1$. Hence $2/3<\alpha<3/4$. Put $v=e/2$ and $z=\sin(\alpha v)/\sin v$. Concavity of sine gives $z\ge\alpha$, and the decrease of $x\cot x$ gives $z'\ge0$. At $v=\pi/4$ the ratio equals $z_*=\sqrt{1-q}=2q$. Moreover,
$$
z'=\frac{\alpha\cos(\alpha v)-z\cos v}{\sin v}\le\alpha\tan(v/2),\qquad
0\le z_*-z<k/4.
$$
For the latter bound, use $\pi/4-v\le(\pi/4)\cos(2v)$ by concavity of cosine, together with $\tan(\pi/8)=\sqrt2-1<5/12$ and $\pi/4<4/5$.

At $r=\alpha e$, the desired strict square inequality is $\sqrt{k}\cos(\alpha v)>\cos(2\alpha v)-\sin v\sin(\alpha v)$. When the right side is nonnegative, squaring and substituting $\sin^2 v=(1-k)/2$ reduces it to
$$
kz^2(4z^2+4z-1)>(2z^2+z-2)^2 .
$$
Indeed $2z_*^2+z_*-2=0$ and $4z_*+1=\sqrt{17}$, so the right side is at most $17(z_*-z)^2<17k^2/16$. Since $z\ge\alpha>2/3$, the factor multiplying $k$ on the left exceeds $124/81>17/16$. A negative right side in the unsquared inequality gives it immediately. Thus $r_\square<\alpha e$, and $2e/3<\alpha e$ gives $R_f<\alpha e$ for every acute assignment.

The positive-defect equality case for $\alpha$ must now have $e=\pi/2$, $a=b=1/\sqrt2$, $m=-n$. The matched center inequalities $p\cdot s,q_1\cdot t\ge0$ give $U\cdot V\ge1/2$. Since $\|U\|=\|V\|=1/\sqrt2$, this forces $U=V$, hence $q_1=-s$, $p=-t$. Thus $AB=-1$, $C^{-1}=-B$ and $\operatorname{Re} B=0$, giving $A=B=C$, a unit imaginary quaternion. Conversely the quarter turn has the optimal pinned cosine $q$, attained by

$$
y=\sqrt2 q\,m+\sqrt{1-2q^2}\,w,\qquad
z=-\sqrt2 q\,m+\sqrt{1-2q^2}\,w,\qquad w\perp \operatorname{span}_{\mathbb R}\{1,B\},\quad \|w\|=1.
$$

These are all pinned minimizing pairs, by equality in the preceding chord estimate and the four center inequalities. Moreover every four-cycle of this assignment has holonomy $-1$ (the two successive cyclic rim gains multiply to $-1$), while every triangle has cosine zero. After hub normalization at any vertex these facts imply the new rims are again equal imaginary units. Thus the same lower bound holds for any chosen exact edge, even if the edge is chosen after observing the gains.

The quarter turn is a hand-checkable distinction between the two problems. With all frames free, its six optimal cosines are $1/\sqrt3$. With edge $01$ exact, its other five optimal cosines are $(\sqrt{17}-1)/8$, obtained from $4q^2+q=1$. Hence requiring a perfect transport on one edge costs a strictly larger worst-edge radius, even though every triangle has the same defect $\pi/2$.

## E.8.1.16.3 The sharp bound in the acute defect range {#e81153-the-sharp-bound-in-the-acute-defect-range}

The freedom of the four frames also gives a variational constraint. Gauge a minimizing potential to the constant $1$, put $r=R>0$, $c=\cos r$, $s_0=\sin r$, and write its active gains (those at error $r$) as $c+s_0 u_{ij}$ with $u_{ij}$ unit imaginary and $u_{ji}=-u_{ij}$. We first consider $r\le r_*$. Perturbing the potentials to $\exp(\tau v_i)$ for imaginary $v_i$ gives first derivative $s_0 u_{ij}\cdot(v_j-v_i)$ of the active cosines. If some variation increased every active cosine, the minimum cosine would improve. Separating the convex hull of the active gradients from zero therefore gives nonnegative weights $w_{ij}=w_{ji}$, summing to one over undirected edges, vanishing on inactive edges, such that $\sum_j w_{ij}u_{ij}=0$ at every vertex.

For complementary indices $k<l$, write $\epsilon(i,j,k,l)$ for the sign of the permutation of $0,1,2,3$. Every such divergence-free vector flow has the form

$$
w_{ij}u_{ij}=\epsilon(i,j,k,l)(z_l-z_k),\qquad z_i\in\mathbb R^3,
$$

including zero flows. Indeed the right-hand side telescopes at each vertex, its kernel is the three-dimensional common translation, and the vector-valued cycle space has dimension $3(6-4+1)=9$. On the three directed edges around a face the flow vectors point all toward or all away from the corresponding complementary dual vertex. For four distinct dual points, at least one vertex has the sum of its three angles $a,b,d$ at most $\pi$, because the four dual triangular faces have total angle $4\pi$. Collinear triangular faces contribute angles $0,0,\pi$. If $\Delta$ is the absolute determinant of these three unit directions, quaternion multiplication bounds the scalar part of the associated triangle holonomy by

$$
H\le c^3-cs_0^2(\cos a+\cos b+\cos d)+s_0^3\Delta.
$$

Put $p_0=(a+b+d)/2$, $x=p_0-a$, $y=p_0-b$, $z=p_0-d$. They are nonnegative by the angle triangle inequality and sum to $p_0\le\pi/2$. Factoring the Gram determinant as $(\cos(a-b)-\cos d)(\cos d-\cos(a+b))$ gives $\Delta^2=4\sin p_0\sin x\sin y\sin z$. Scaling all three angles to perimeter $\pi$ decreases their cosine sum and increases this determinant, hence increases the upper bound. For perimeter zero the cosine sum is three and the determinant vanishes.

At perimeter $\pi$, $x+y+z=\pi/2$, so the cosine sum is $B_0=\sin x+\sin y+\sin z$. We have $B_0-1\ge\Delta/\sqrt2$ and $\Delta\le1/\sqrt2$. For the first inequality choose $z$ largest and set $a_1=\sin((x+y)/2)\le1/2$, $b_1=\cos((x-y)/2)$. Then $B_0-1=2a_1(b_1-a_1)\ge0$, and the squared difference from the claimed bound is

$$
4a_1^2(b_1-a_1)^2-2(1-2a_1^2)(b_1^2-1+a_1^2).
$$

Its derivative in $b_1$ is $(16a_1^2-4)b_1-8a_1^3\le0$, and its value at $b_1=1$ is $2a_1^2(1-2a_1)^2\ge0$. The second inequality follows from concavity of sine and the arithmetic-geometric mean, with equality only at $x=y=z=\pi/6$. Substitution and maximization of the affine expression in $\Delta\in[0,1/\sqrt2]$ yield

$$
H\le\max\{c\cos(2r),\ c^3-\tfrac32 cs_0^2+s_0^3/\sqrt2\}.
$$

The vanishing weights have a geometric interpretation. If there are three distinct dual points, one point is repeated. At one of the two unrepeated vertices the angle between directions to the other two distinct points is at most $\pi/2$. There the cosine sum is at least one and determinant zero, so $H\le c\cos(2r)$. With two distinct points of multiplicities three and one, the nonzero primal flow is a triangle. Balance forces the three oriented gains on that cycle to be the same $\exp(ru)$, hence the defect is $3r$ because $r\le r_*<\pi/3$. With multiplicities two and two, the nonzero flow is a four-cycle with the same oriented gain on each edge. For either diagonal gain $h_0$, the two holonomies through that diagonal have real parts $\operatorname{Re}(\exp(2ru)h_0^{\pm1})$. Their average is $\cos(2r)\operatorname{Re}h_0$. If $r\le\pi/4$, this gives $e\ge2r$. If $r>\pi/4$, the average is negative since $\operatorname{Re}h_0\ge c>0$, giving $e>\pi/2$. A single distinct dual point is excluded by the nonzero flow.

For $0<r\le r_*$ the first bound on the real part is strictly below $\cos(r/c_*)$, using $2>1/c_*$ when $r\le\pi/4$ and its negativity otherwise. The second bound satisfies

$$
c^3-\tfrac32 cs_0^2+s_0^3/\sqrt2\le1-\tfrac32\sin^2 r.
$$

After factoring $(1-c)/2$, this is equivalent to $5c^2+2c-1\ge\sqrt{2(1-c)(1+c)^3}$. The left side is positive for $c\ge t_*$, and the difference of squares factors as $(3c^2-1)(9c^2+8c+1)\ge0$. Put $\kappa_0=1/(2c_*)<1$. The ratio $\sin(\kappa_0 r)/\sin r$ strictly increases on $(0,r_*]$ because $v\cot v$ strictly decreases there. Its square at $r_*$ is $3/4$, so

$$
1-\tfrac32\sin^2 r\le \cos(r/c_*),
$$

strictly if $r<r_*$. Thus a positive optimal radius $r\le r_*$ implies $e\ge r/c_*$. Equality requires $r=r_*$, $e=\pi/2$ and four distinct dual points. At $r_*$ the coefficient of $\Delta$ in the upper bound is positive. Equality at a minimum-perimeter vertex requires determinant $1/\sqrt2$, original perimeter $\pi$, and angles $\pi/3$ (scaling from a smaller perimeter gives a strict increase for the nonzero determinant). All four perimeters must then equal $\pi$, and applying the same bound at each vertex forces all twelve angles to be $\pi/3$. The dual tetrahedron is regular. At a fixed directed face the determinant sign of its oriented unit flows must be negative to maximize the real part. Labelled regular tetrahedra with this sign differ only by translation, positive scaling and proper rotation. Their unit flow directions are therefore unique up to proper rotation, which is quaternion conjugation. Since the quarter turn attains this radius, the equality class is precisely its gauge class.

It remains to ensure that acute defects force $r\le r_*$. The set of hub-normalized gains with defect at most any fixed $e_0<\pi/2$ can be joined to the flat assignment within that set. Indeed $C$ lies in the two caps of radius $e_0$ about $1$ and $(AB)^{-1}$. The normalized linear segment from $C$ to the unit midpoint of these centers stays in both caps, because their required cosines are positive. Then shrink $A,B$ along their shortest arcs to $1$, at the same time choosing $C$ to be the midpoint of $1$ and $(AB)^{-1}$ at each step. At scale $\tau\in[0,1]$ the two centers have distance at most $2\tau e_0<\pi$, so both distances from their midpoint are at most $\tau e_0$. The optimum $R$ varies continuously along this path by the triangle inequality. Crossing radius $r_*$ would force defect at least $\pi/2$ by the preceding implication, which is impossible.

Every hub-normalized assignment with $e\le\pi/2$ is a limit of strictly acute assignments. If $AB\ne-1$, the midpoint just used makes both cap cosines positive. Interpolate $C$ toward it slightly, then perturb $A,B$ toward $1$ sufficiently little to keep the two strict inequalities. If $AB=-1$, then $A=B=I$ for some imaginary unit and $C$ is imaginary. Choose an imaginary unit $J\perp I$ with $(IJ)\cdot C\le0$. Replacing $B$ by $I\cos\tau+J\sin\tau$ makes $AB\ne-1$ while $\operatorname{Re}(ABC)\ge0$ for sufficiently small positive $\tau$. This reduces to the preceding approximation. Continuity gives $R\le r_*$ on the closed acute range, completing the sharp bound and its equality classification there.

In fact there exists $\eta_0>0$ such that the same assertion holds for $e\le\pi/2+\eta_0$. If violations or additional positive-defect equality cases existed with defects decreasing to $\pi/2$, compactness of the normalized triples would give a limiting equality assignment at $\pi/2$. The equality classification makes it a cyclic quarter turn, and the strict local result [@thm-appe-round-quaternion-local-sharpness] excludes such nearby distinct assignments.

## E.8.1.16.4 An absolute fit bound and the high-defect range {#e81154-an-absolute-fit-bound-and-the-high-defect-range}

Normalize at $0$ as before and take $x_2=yB^{-1}$, $x_3=z$. Then edge $23$ compares $y,z$.

A useful absolute bound follows by fixing $x_0=1$ but choosing $x_1=u+\sqrt{1-u^2}\,I_0$ with imaginary unit $I_0$ perpendicular to $\operatorname{Im}A,\operatorname{Im}C$. Apply the common perpendicular construction to the pairs $B,x_1 AB$ and $1,x_1 C^{-1}$. Their within-pair cosines are $u\operatorname{Re}A,u\operatorname{Re}C$, at least $u\cos e$ for $u\ge0$. Their half-sum norms are at least $\sqrt{(1+u\cos e)/2}$. The positive root $u(e)$ of

$$
(4+\cos e)u^2+(1-\cos e)u-1=0
$$

satisfies $4u^2=(1-u)(1+u\cos e)$, exactly the sufficient mutual-cosine condition of that construction. Thus $R\le\arccos u(e)$. Here $u(e)\le\sqrt{(1+u(e)\cos e)/2}$, as follows from the same root equation. In particular $u(e)\ge1/3$ since the polynomial at $1/3$ is $-2(1+\cos e)/9\le0$. At $5\pi/8$, the polynomial evaluated at $\cos(c_*5\pi/8)$ is strictly negative (the rational endpoint check below). On $[5\pi/8,\pi]$ one has $1/3\le u<2/5$ because the polynomial at $2/5$ is $1/25-(6/25)\cos e>0$. Differentiation gives

$$
\frac{d}{de}\arccos u(e)=
\frac{u(1-u)\sin e}{(2(4+\cos e)u+1-\cos e)\sqrt{1-u^2}}
\le\frac5{54}<c_*.
$$

For the inequality the denominator is at least $3(9/10)$ and the numerator at most $1/4$. Hence $R<c_*e$ throughout this closed high-defect range.

The endpoint test uses Machin’s formula to enclose $\pi$ and alternating Taylor sums to bound both cosines in the polynomial at $5\pi/8$. The same program checks the face-stress inequality in Section E.8.1.16.5 on 32 closed $\nu$ intervals at each of two $t$ endpoints. Both computations use rational arithmetic. [Arithmetic certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/quaternion-k4-fit-certificate.py)

    python3 experiments/quantum-geometry/replay/quaternion-k4-fit-certificate.py

## E.8.1.16.5 Face stresses at a local maximum {#e81155-face-stresses-at-a-local-maximum}

**Stress on one face.** Suppose $\pi/2<e<5\pi/8$ and $r=R\ge c_*e$. Write $t=\cos r$ and $s=\sin r$. Then $r>r_*$ gives $t<1/\sqrt3<7/12$. The absolute bound above gives $t\ge u(e)>11/30$. Indeed $\cos e>\cos(5\pi/8)=-\sqrt{2-\sqrt2}/2>-2/5$, and the polynomial defining $u(e)$ at $11/30$ equals $(-86-209\cos e)/900<0$.

Fix any optimal potential and gauge it to the constant $1$. A normalized stress assigns nonnegative weights summing to one to its tight edges and annihilates their potential derivatives. Such a stress exists by first-order separation. By the dual representation in Section E.8.1.16.3 the weights are distances between pairs of four dual points. The total weight $W_f$ on a face $f$ is the sum $A$ of the three distances from its dual point divided by the sum $A+B$ of all six distances, where $B$ is the opposite triangle perimeter. We claim $W_f<3/5$ for every such stress and every face.

The dual vectors also record the quaternion directions. For an optimal potential $x$ pass to $\tilde g_{ij}=x_i g_{ij}x_j^{-1}$. A face product is conjugated by its starting $x_i$, which preserves its real part. On a tight edge, $\tilde g_{ij}=t+s\,v_{ij}$ with $s=\sin R>0$ and $v_{ji}=-v_{ij}$. Varying the constant potential by $\exp(\tau h_i)$ gives the cosine derivative $s\,v_{ij}\cdot(h_j-h_i)$. Thus the vector flow $F_{ij}=w_{ij}v_{ij}$ is divergence free, with $F_{ij}=0$ on edges of zero weight. Orient the four faces by the boundary of $[0123]$. The face boundaries span the cycle space on these edges. Write the three coordinates of $F$ in this span, and collect the coefficients at a face into $p_f\in\mathbb R^3$. On an edge traversed by $f$ as $ij$ and by $h$ as $ji$ this gives $F_{ij}=p_f-p_h$. Hence along the three consecutive edges of $f$ that have positive weight the actual quaternion axes are $(p_f-p_h)/\|p_f-p_h\|$. All point toward the same $p_f$. These axes and dual points use one common imaginary-quaternion coordinate frame for the gauged gains. If a weight vanishes then $p_f=p_h$, and the perimeter argument below treats that case before normalizing any spoke. For axes $v_1,v_2,v_3$ around the face, expanding the product gives real part $t^3-ts^2\sum_{i<j}v_i\cdot v_j-s^3\det(v_1,v_2,v_3)$. This identifies the dot products and bounds the determinant for either orientation.

If $W_f\ge3/5$, rescale to $A=1$, so $B\le2/3$. All three incident lengths $a_i$ are positive, since a zero one gives $B\ge A$. Write their vectors from the dual point as $a_i n_i$. The three unit axes of the oriented face gains agree with the $n_i$ up to a common reversal. Let $x,y,z$ be their three half-chords $h_{ij}=\|n_i-n_j\|/2$, put $T=x+y+z$ and $v=x^2+y^2+z^2-T^2/3$. For $d_{ij}=\|a_i n_i-a_j n_j\|$ we have

$$
d_{ij}^2=(a_i+a_j)^2h_{ij}^2+(a_i-a_j)^2(1-h_{ij}^2).
$$

In particular $B\ge\sum_i a_i c_i$ for $c_i=\sum_{j\ne i}h_{ij}$. Each $c_i$ is at least the largest half-chord and at least $T/2$ by the triangle inequality. Hence $h_{ij}\le2/3$ and $T\le4/3$. Because $d_{ij}\le B/2$, the difference-of-squares denominator $d_{ij}+(a_i+a_j)h_{ij}$ is at most $B$. This gives $d_{ij}\ge(a_i+a_j)h_{ij}+5(a_i-a_j)^2/6$, also when $d_{ij}=0$. The $c_i$ have mean $2T/3$ and squared deviations summing to $v$. Summing the last inequality and completing squares in $a_i-1/3$ gives $B\ge2T/3-v/10$, since $\sum_{i<j}(a_i-a_j)^2=3\sum_i(a_i-1/3)^2$.

Since each half-chord is at most $T/2$, $v\le T^2/6$. Thus $T\le1+3v/20\le47/45$. Put $\nu=v/T^2$, taking $\nu=0$ when $T=0$. Since $3(47/45)^2/20<1/6$, we have $T\le\tau=1+\nu/6$ and $0\le\nu\le1/6$.

Let $J$ be the area of the Euclidean triangle of sides $x,y,z$ and $\Delta=|\det(n_1,n_2,n_3)|$. Expanding the Gram determinant with entries $1-2h_{ij}^2$ gives $\Delta^2=64J^2-16(xyz)^2$. Put $\sigma=T/2$. If $u_i$ are the deviations of $x,y,z$ from $T/3$, then $\sum u_i=0$ and $\sum u_i^2=v$. The cubic discriminant identity $\prod_{i<j}(u_i-u_j)^2=v^3/2-27(\prod_i u_i)^2$ yields $|\prod_i u_i|\le v^{3/2}/(3\sqrt6)\le Tv/18$. Expanding both products gives

$$
(\sigma-x)(\sigma-y)(\sigma-z)\le\sigma^3/27-\sigma v/18,
\qquad xyz\ge T^3/27-2Tv/9\ge0.
$$

Heron's identity now gives $\Delta^2\le CT^4(1-CT^2)$ for $C=4(1-6\nu)/27$. This bound increases in both $T$ and $C$ here since $C\tau^2<1/2$. Put $U=\tau^2(1/3+\nu)$ and $D=\sqrt{C\tau^4(1-C\tau^2)}$. The scalar part of the three face gains multiplied in order is at most

$$
G(t,\nu)=4t^3-3t+2t(1-t^2)U+(1-t^2)^{3/2}D.
$$

Indeed the sum of the three pairwise axis cosines is $3-2(x^2+y^2+z^2)$ and the signed determinant term is at most $s^3\Delta$. At fixed $\nu$, the second derivative of $G$ in $t$ equals $6t(4-2U)+3D(2t^2-1)/\sqrt{1-t^2}>0$ because throughout $[11/30,7/12]$ we have $U<3/5$, $D<1$ and $\sqrt{1-t^2}>4/5$. It suffices to check the two endpoints. The accompanying rational replay partitions $[0,1/6]$ into 32 equal closed intervals for $\nu$, takes the larger $\tau$ and $C$ on each interval, and verifies $G<-2/5$ at each endpoint in $t$ by squaring the positive remaining margin. Every face has scalar part at least $\cos e>-2/5$. This proves $W_f<3/5$.

**At a local maximum all four faces attain the defect.** Let $g$ be a local maximum of $R/e$ in the stated band with $k=R(g)/e(g)\ge c_*>3/5$. Suppose a face $f$ has defect less than $e$. For every face attaining $e$, move its unique edge shared with $f$ in the direction of the negative gradient of that face's angle, leaving all other edges fixed. The gradient in this edge block has norm one because quaternion multiplication and inversion are isometries and the angle lies in $(0,\pi)$. Each maximizing face contains exactly one moving edge. Along the resulting smooth path $g_h$ we have $e(g_h)=e(g)-h+o(h)$ for $h\downarrow0$, since the other faces start with strict gaps.

Choose actual optimal potentials $y_h$ at $g_h$. Along a sequence $h\downarrow0$, compactness gives a limit $y$ that is optimal at $g$, by continuity of the six edge errors and their minimum worst value. For each edge $a$ tight at $(g,y)$ let $A_a$ denote its angular error derivative in the potential variables and $b_a$ its gain derivative in the reverse direction $-g'_0$. Its angular error $r$ is in $(0,\pi)$, so these derivatives exist. We have $|b_a|\le1$ on the moving edges of $f$ and $b_a=0$ elsewhere. Write $\mathcal A$ for the set of tight edges. There is a potential velocity $\xi$ such that

$$
A_a\xi+b_a<3/5\qquad(a\in\mathcal A).
$$

Otherwise separation of the affine space $(A_a\xi+b_a)_a$ from the open box $(-\infty,3/5)^{\#\mathrm{tight}}$ supplies normalized $w_a\ge0$ with $\sum w_a A_a=0$ and $\sum w_a b_a\ge3/5$. This is a stress, since all tight angular derivatives are the tight cosine derivatives times the same nonzero factor. But $\sum w_a b_a\le W_f<3/5$.

Return from $g_h$ to $g$, changing $y_h$ by $h\xi$ in one local potential chart at $y$. On an edge tight in the limit, the error changes by $h(A_a\xi+b_a)+o(h)$ by continuity of its derivative. The other edges retain strict gaps. The resulting fit gives $R(g)\le R(g_h)+(3/5)h+o(h)$. Local maximality gives $R(g_h)\le k e(g_h)=R(g)-kh+o(h)$, contradicting $k>3/5$. Thus all four face angles are equal at $g$, allowing any multiplicity of optimal potentials.

## E.8.1.16.6 Equal face defects and the sharp unrestricted coefficient {#e81156-equal-face-defects-and-the-sharp-unrestricted-coefficient}

**Four equal face defects.** Suppose that all four face angles equal $e$, with $\pi/2<e\le5\pi/8$. Put $k=\cos e=-\delta$. We construct four unit quaternion potentials satisfying

$$
 \cos R\ \ge\ \frac1{\sqrt3}-\sqrt{\frac{24}{125}}\,\delta
 \ >\ \cos(c_*e).
$$

First choose a gauge suited to opposite edges. Normalize the spokes and let $A,B,C$ be the cyclic rim gains. Write $x=\operatorname{Re}(AB)$, $y=\operatorname{Re}(BC)$ and $z=\operatorname{Re}(CA)$. The imaginary parts of $A,B,C$ have squared norms $1-k^2$ and pairwise products $k^2-x,k^2-y,k^2-z$ in cyclic order. From $\operatorname{Re}(ABC)=k$, their signed determinant is $k(x+y+z-2k^2-1)$. Equating its square to their Gram determinant and expanding gives

$$
 (1+2k^2-x-y-z)^2=2(1-x)(1-y)(1-z).
$$

Choose three real numbers $d_{13},d_{12},d_{23}$ whose squares are $(1-x)/2,(1-y)/2,(1-z)/2$ respectively and whose product is $(1+2k^2-x-y-z)/4$. The identity allows these signs even when a factor vanishes. The symmetric matrix with diagonal $1$ and entries $d_{ij}$ has nonnegative principal minors of order two and determinant $1+2d_{12}d_{23}d_{13}-\sum_{i<j}d_{ij}^2=k^2$. Realize it by unit imaginary vectors $a_1,a_2,a_3$, choosing the ambient orientation so that $\det(a_1,a_2,a_3)=k$. Set

$$
 g_{0i}=-a_i,\qquad (g_{12},g_{23},g_{31})=(-a_3,-a_1,-a_2).
$$

Normalizing these spokes gives rims $a_1a_3a_2,a_2a_1a_3,a_3a_2a_1$. Their four face cosines equal $k$ and their pair-product real parts are $1-2d_{13}^2,1-2d_{12}^2,1-2d_{23}^2$. The normalized imaginary triple thus has the original Gram matrix and signed determinant. The isometry of its span extends to a proper rotation (use the orthogonal complement if the span has dimension below three). Quaternion conjugation realizes this rotation, proving gauge equivalence. For any positively oriented orthonormal frame $(b_1,b_2,b_3)$ in imaginary space, use the potentials $(1,-b_1,-b_2,-b_3)$ in the displayed gauge. The two opposite edges of type $i$ both have cosine $a_i\cdot b_i$. For instance $(0,3)$ has cosine $a_3\cdot b_3$, and $(1,2)$ gives $\operatorname{Re}(b_1a_3b_2)=a_3\cdot(b_1\times b_2)=a_3\cdot b_3$.

Let $O\in\mathrm{SO}(3)$ have columns $b_i$ and put $q_i(O)=a_i\cdot b_i$. For probability weights $w=(w_1,w_2,w_3)$ define $F(w)=\max_O\sum_iw_iq_i(O)$ and take a minimizing $w$ with $f=F(w)$. The compact convex hull of the score triples meets $[f,\infty)^3$. Otherwise strict separation would give a nonnegative normal, normalized to sum one, whose maximum weighted score was below $f$. At the minimizing weights, a convex combination in this intersection uses maximizing frames only, and its $i$th score equals $f$ whenever $w_i>0$.

Put $M=[w_1a_1,w_2a_2,w_3a_3]$. Its singular values are $\lambda\ge\mu\ge\nu\ge0$ and $F(w)=\max_O\operatorname{tr}(O^TM)$. Since $|\det(a_1,a_2,a_3)|=\delta<1$, some two columns $a_i,a_j$ have nonzero inner product. Giving each weight $1/2$ yields $F(w)<1$ because an orthonormal frame cannot match both exactly. At a vertex of the simplex $F=1$, so the minimizing $M$ has rank at least two by $\delta>0$. Write $M=US$ with $S=(M^TM)^{1/2}$ and $\det U=-1$ (choose the sign in the null direction at rank two). For $H=U^TO$, choose a unit $n$ with $Hn=-n$. On $n^\perp$ the map $H$ is a planar rotation of angle $\theta$. Its trace pairing with $S$ is

$$
 \operatorname{tr}(H^TS)=-n^TSn+\cos\theta\,(\operatorname{tr}S-n^TSn).
$$

The coefficient of $\cos\theta$ is positive. Thus $f=\lambda+\mu-\nu$, and every maximizing frame is $U(I-2nn^T)$ for $n$ in the $\nu$-eigenspace of $S$. If $\mu>\nu$, this frame is unique, so each of its scores is at least $f$ by the convex combination above. Here

$$
 f^2\ge\sum_iw_i^2-2\mu\nu
 =\sum_iw_i^2-\frac{2\delta w_1w_2w_3}{\lambda}
 \ge \frac13-\frac{2\delta}9 .
$$

Indeed $\lambda\ge\max_i w_i$, and the two remaining weights have sum at most $2/3$. Using $\sqrt{1-2\delta/3}\ge1-2\delta/3$ and $2/(3\sqrt3)<\sqrt{24/125}$ gives the required cosine bound.

If $\mu=\nu$, rank at least two implies $\nu>0$, so all weights are positive. The case $\lambda=\nu$ would force the columns of $M$ to be orthogonal and $\delta=1$. Write $S=\lambda[\rho I+(1-\rho)vv^T]$ with $v$ unit and $\rho=\nu/\lambda\in(0,1)$. Now $f=\lambda$. In the convex combination of maximizing frames write $N$ for a reflection normal, so $N\perp v$, and put $h_i=\mathbb E N_i^2$. The diagonal of $O^TM=(I-2NN^T)S$ has entries $w_iq_i(O)$. As all three average scores are $\lambda$, we obtain

$$
 2\rho h_i=\rho+(1-\rho)v_i^2-w_i,\qquad \sum_i h_i=1 .
$$

The numbers $|v_i|\sqrt{h_i}$ satisfy the triangle inequalities by the $L^2$ triangle inequality applied to $\sum_i v_iN_i=0$. Also $\sum_i v_i^2h_i\le1/2$. Indeed the positive and negative terms $v_iN_i$ each have total absolute value at most $1/2$ by Cauchy–Schwarz, and the sum of squares in each group is at most $1/4$.

To produce a single frame, put $C_i=\rho(1-\rho)w_i+(1-\rho)^2v_i^2/4$ and $B_i(y)=|v_i|\sqrt{h_i+C_i y^2}$. Choose signs $\epsilon_i$ with a minus sign at a largest $B_i(1)$ and plus signs elsewhere. At $y=0$ the signed sum is nonnegative by the triangle inequalities. At $y=1$ it is at most $\min_i B_i(1)$, which is at most $(1+\rho)/2$ because

$$
 \sum_i B_i(1)^2\le \tfrac12+\rho(1-\rho)+(1-\rho)^2/4
 \le 3(1+\rho)^2/4 .
$$

Continuity gives $y\in[0,1]$ with $\sum_i\epsilon_i B_i(y)=(1+\rho)y/2$. Set

$$
 n_i=-\frac{1-\rho}{2}yv_i+\epsilon_i\operatorname{sgn}(v_i)\sqrt{h_i+C_i y^2},
 \qquad \operatorname{sgn}(0)=1 .
$$

Then $u=v\cdot n=\rho y$. Squaring after moving the linear term to the other side gives $\rho n_i^2+(1-\rho)uv_i n_i=\rho h_i+(1-\rho)w_i u^2$. Summing shows $\|n\|=1$. Substitution in the diagonal of $(I-2nn^T)S$ now gives the same three scores $q_i=\lambda[1-2(1-\rho)u^2]\ge\lambda(1-2\rho^2)$ for the proper frame $U(I-2nn^T)$.

Put $s=\rho^2$ and $t_i=w_i/\lambda$. Taking the absolute determinant and the squared Frobenius norm of $M/\lambda$ gives $s=\delta t_1t_2t_3$ and $\sum_i t_i^2=1+2s$. Hence $s\le\delta((1+2s)/3)^{3/2}$. The function $s/((1+2s)/3)^{3/2}$ is strictly increasing on $(0,1)$ and its value at $1/10$ is $\sqrt{5/32}>\sin(\pi/8)\ge\delta$. Therefore $s<1/10$ and $s\le(2/5)^{3/2}\delta$. From $\sum_iw_i=1$ we have $\lambda\ge[3(1+2s)]^{-1/2}$. Using $(1+2s)^{-1/2}\ge1-s$ in the three scores gives

$$
 q_i\ge\frac{1-3s}{\sqrt3}\ge\frac1{\sqrt3}-\sqrt{\frac{24}{125}}\,\delta .
$$

Finally $e=\pi/2+\arcsin\delta$ and $c_*e<\pi/2$ since $c_*<2/3$. The tangent bound for cosine at $r_*=c_*\pi/2$ gives $\cos(c_*e)\le1/\sqrt3-c_*\sqrt{2/3}\,\delta$. Since $c_*>3/5$ and $6/25>24/125$, the constructed edge cosines strictly exceed $\cos(c_*e)$ for $\delta>0$. Undoing the gauge supplies the four potentials for the given assignment.

**The global maximum.** The cyclic quarter turn $Q$ has $e=\pi/2$ and $R=r_*$. Its ratio is $c_*$. On the compact set of normalized rim triples with $\pi/2\le e\le5\pi/8$, the ratio $R/e$ is continuous. Its maximum is at least $c_*$ because this set contains $Q$. The acute bound in Section E.8.1.16.3 and the strict high-defect bound in Section E.8.1.16.4 show that this maximum is the unrestricted supremum.

If the maximum exceeded $c_*$, or if it equaled $c_*$ at a positive-defect assignment outside the gauge class of $Q$, the preceding bounds and their equality cases would give a global maximizer outside that class with $\pi/2<e<5\pi/8$. As a local maximizer it would have four equal face defects by Section E.8.1.16.5. The proper frame constructed above gives $R<c_*e$ at every such assignment, a contradiction. Thus $C_{\mathrm{SU}(2)}(K_4)=c_*$. Section E.8.1.16.2 gives the larger coefficient $\alpha$ even when the exact edge may be selected after the gains are known. Both coefficients are attained at positive defect exactly on the cyclic quarter-turn gauge class.

## E.8.1.16.7 Tetrahedra sharing one edge {#sec-appe-round-k4-edge-books}

Form $B_m$ from $m$ copies of $K_4$ by identifying the edge $01$ in all of them and keeping their other vertices distinct. Each triangle lies in a single copy, called a page. Let $C_m$ be the supremum of $R/e$ over its positive-defect gain assignments, for the same round metric, maximum triangle defect $e$, and unrestricted vertex potentials. With $q=(\sqrt{17}-1)/8$, $r_p=\arccos q$, and $\alpha=2r_p/\pi$, one has

$$
 C_1=c_*,\qquad C_m<\alpha\quad(m<\infty),\qquad
 C_m>0.67112>c_*\quad(m\ge2),\qquad \alpha-C_m=\Theta(m^{-1}).
$$

For the upper bound, gauge every edge out of $0$ to the unit quaternion, and fix the common endpoint potentials $x_0=x_1=1$. The single-page pinned bound gives a fit of radius at most $\alpha e$ on each page. Their private potentials combine to give the same bound on $B_m$. Duplicating a page preserves the defect and radius of an assignment, so $C_m$ is nondecreasing.

**Exact fit at a fixed shared potential.** Fix $x_0=1$ and $W=x_1$, and let $u=\cos r\in(0,1)$. The shared edge requires $\operatorname{Re}W\ge u$. With $p,q_1,t$ as in Section E.8.1.16.2, choose any unit quaternion $S$ as a common right factor and set $P=pS$, $Q=q_1S$, $T=tS$. The private points $y=x_2P$, $z=x_3S$ have center pairs $(P,WQ)$ and $(S,WT)$, respectively. The fifth private cosine is $y\cdot z$. With $W$ fixed, each page can be tested independently for whether these five cosines all reach $u$.

For arbitrary unit centers $A,B,C,D$ in $\mathbb R^4$, seek one pair of unit vectors $y,z$ satisfying

$$
 A\cdot y,\quad B\cdot y,\quad C\cdot z,\quad D\cdot z,\quad y\cdot z\ \ge u .
$$

Take $M=\theta A+(1-\theta)B$ and $N=\phi C+(1-\phi)D$ along the two center segments, and write $a=\|M\|$, $b=\|N\|$, $d=M\cdot N$. Define

$$
 E=\begin{cases}
 ab, & d\ge uab,\\
 ud+\sqrt{1-u^2}\sqrt{a^2b^2-d^2}, & d < uab .
 \end{cases}
$$

A private fit exists if and only if every $(\theta,\phi)\in[0,1]^2$ satisfies $a\ge u$, $b\ge u$, and, given these norm bounds,

$$
 E+\sqrt{(a^2-u^2)(b^2-u^2)}\ge u^2 .
$$

A fit with all five cosines strictly greater than $u$ exists if and only if all three inequalities are strict throughout the closed parameter square. A segment through zero fails the norm bound. If $M,N$ are nonzero and point in the same or opposite directions, the formula gives $E=ab$ or $E=-uab$, respectively, without dividing by $ab$.

Fix $\theta,\phi$. For $0\le t\le1$, let $H(t)$ be the maximum of $tM\cdot y+(1-t)N\cdot z$ over unit vectors with $y\cdot z\ge u$. For a fixed $k=y\cdot z<1$, write $z=ky+\sqrt{1-k^2}\,f$, where $y,f$ are orthogonal unit vectors. With $m=tM$ and $n=(1-t)N$, the objective is the sum of the dot products of $y,f$ with the two columns $m+kn,\sqrt{1-k^2}\,n$. Applying the same two-dimensional orthogonal change of coordinates to the columns and to the unit pair preserves that sum. Diagonalize the Gram matrix of the columns in this way. The resulting columns are orthogonal, so the maximum is the sum of their lengths, attained by taking unit vectors along them and completing the orthonormal pair freely for any zero columns. The square of this maximum is the trace of the Gram matrix plus twice the square root of its determinant. Expanding gives

$$
 \|m\|^2+\|n\|^2+2k\,m\cdot n
 +2\sqrt{1-k^2}\sqrt{\|m\|^2\|n\|^2-(m\cdot n)^2}.
$$

At $k=1$ the maximum is $\|m+n\|$, so the same formula applies. The term to maximize for $u\le k\le1$ is now $kd+\sqrt{1-k^2}\sqrt{a^2b^2-d^2}$. It vanishes if $ab=0$. If $ab>0$ and $d\ge uab$, Cauchy–Schwarz gives the maximum $ab$ at $k=d/(ab)$. If $d < uab$, differentiation shows that the expression decreases on $u\le k<1$, so the maximum is at $k=u$. Thus

$$
 H(t)^2=t^2a^2+(1-t)^2b^2+2t(1-t)E .
$$

Simultaneously reversing $y,z$ reverses the objective and preserves their mutual cosine, so $H(t)\ge0$. The two endpoints of $H(t)\ge u$ require $a,b\ge u$. Put $\xi=a^2-u^2$ and $\eta=b^2-u^2$. Then

$$
 H(t)^2-u^2
 =\bigl(\sqrt{\xi}\,t-\sqrt{\eta}\,(1-t)\bigr)^2
 +2t(1-t)\bigl(E-u^2+\sqrt{\xi\eta}\bigr).
$$

A nonnegative coefficient in the last parentheses suffices. If $\xi,\eta>0$, take the interior $t$ where the square vanishes to see that it is also necessary. If only $\xi=0$, divide the quadratic by $t(1-t)$ and let $t\to1$. If only $\eta=0$, let $t\to0$. If both are zero, use $t=1/2$. These cases give the same condition.

Any set of four nonnegative weights summing to one can be written as $(t\theta,t(1-\theta),(1-t)\phi,(1-t)(1-\phi))$. If both weights of one pair vanish, its segment parameter is arbitrary. A private fit gives $H(t)\ge u$ for every choice of weights. Conversely, suppose that all these maxima are at least $u$. Take the convex hull of the four center scores from all unit pairs $(Y,Z)$ with $Y\cdot Z\ge u$. This hull is compact since any convex combination reduces to at most five terms by adjusting the weights along an affine dependence.

If the hull misses $[u,\infty)^4$, let $s_0$ be a point of the hull nearest to that orthant. Its nearest point $b_0$ in the orthant is obtained by raising each coordinate below $u$ to $u$. Put $\lambda=b_0-s_0$, a nonzero vector with nonnegative coordinates. Differentiating the squared distance to $b_0$ along the segment from $s_0$ to any point $s$ of the hull gives $\lambda\cdot(s-s_0)\le0$. Since $(b_0)_j=u$ wherever $\lambda_j>0$, we have $\lambda\cdot s_0=u\sum_j\lambda_j-\|\lambda\|^2$. Normalizing $\lambda$ to sum to one gives weights with $H(t)<u$, a contradiction. Thus there are finitely many unit pairs $Y_i,Z_i$ with probability weights $p_i$ whose four average center scores are at least $u$ and each of whose mutual cosines is at least $u$.

To recover a single pair in the physical space $\mathbb R^4$, let $\bar Y=\sum_i p_iY_i$. Choose a nonzero $v$ having nonnegative dot product with all four centers. If they are linearly independent, solve $X\cdot v=1$ for $X=A,B,C,D$. If they are dependent, choose a nonzero vector perpendicular to their span. Starting from $\|\bar Y\|\le1$, move along $v$ until reaching the unit sphere at $y$. Each center projection can only increase, so in particular $A\cdot y,B\cdot y\ge u$.

Take $\alpha,\beta,\gamma\ge0$ with $\alpha+\beta+\gamma=1$ and set $L=\beta C+\gamma D$. The first inequality below uses the unit norms and $L\cdot y\ge L\cdot\bar Y$. The second is Cauchy–Schwarz.

$$
 \|\alpha y+L\|^2
 \ge\sum_i p_i\|\alpha Y_i+L\|^2
 \ge\left(\sum_i p_i Z_i\cdot(\alpha Y_i+L)\right)^2
 \ge u^2 .
$$

The last step follows from $Y_i\cdot Z_i\ge u$ and the two average scores for $C,D$. The triangle $\operatorname{conv}\{y,C,D\}$ therefore lies at distance at least $u$ from the origin. Let $L_0$ be its nearest point to the origin. Differentiating the squared norm along the segment from $L_0$ to each vertex $x$ gives $L_0\cdot(x-L_0)\ge0$. Hence $z=L_0/\|L_0\|$ satisfies $z\cdot x\ge\|L_0\|\ge u$, completing all five comparisons in $\mathbb R^4$.

A strict fit gives $H(t)>u$ for every $t$, so the endpoints give $a,b>u$ and the interior zero of the square gives the third strict inequality. Conversely, if all three inequalities are strict on the closed parameter square, compactness gives a uniform positive margin. The two branches of $E$ agree at $d=uab$, and the norm margins keep the square roots defined when $u$ rises slightly. Continuity then gives a single higher threshold for which the weak inequalities hold on the whole square. This yields a strict fit at the original threshold.

For example, if $A=B=-C=-D$, then $a=b=1$ and $E=-u$. The criterion reduces to $1-u-u^2\ge u^2$, or $u\le1/2$. At equality, choose any unit $J\perp A$ and take $y=A/2+\sqrt{3}\,J/2$, $z=-A/2+\sqrt{3}\,J/2$. All five cosines equal $1/2$. If $A=-B$, the choice $\theta=1/2$ excludes every positive height.

**Two pages and the sharp small-defect radius.** For every $m\ge2$ and each fixed $0<e\le\pi/4$, the largest fitting radius on the book is exactly $2e/3$. For the upper bound, pin $01$ on every page. In this interval the collapsed quadrilateral gives the larger term $2e/3$ in the sharp pinned formula of Section E.8.1.16.2. A page of smaller defect satisfies the same bound with its own defect.

For attainment, take unit spokes and $A=\exp(Ie)$, $B=C=\exp(-Ie)$ on the first page. Reverse all three angles on the second. Each page has maximum face defect $e$. The two three-edge paths from $0$ through the respective private vertices $2,3$ to $1$ have gain products $\exp(-2Ie)$ and $\exp(2Ie)$. Following the first path out and the second back gives a six-cycle of principal angle $4e\le\pi$. By bi-invariance and the triangle inequality, a fit with edge errors at most $r$ must satisfy $6r\ge4e$. Duplicating a page gives any larger page count.

**Two square pages attain the pinned maximum near the crossover.** Let $e_0$ be the crossover in Section E.8.1.16.2 and put $k_0=21/500$. For $e_0\le e\le \arccos(21/500)$ and every $m\ge2$, the maximum free radius on $m$ pages is $r_\square(e)$. Two pages suffice throughout, and a single page has coefficient $c_*<2/3$. Write $k=\cos e$, $c=\sqrt{k}$ and $b=\sqrt{(1-k)/2}$. The two-square assignment below has optimum radius $R=2\arccos h$ throughout $k_0\le k\le49/1000$, where $0.86<h<0.90$ and

$$
 2h^2-1=ch+b\sqrt{1-h^2}.
$$

The left side minus the right side has derivative greater than $4h-c>0$ there. Write $j=\sqrt{1-h^2}$, $r=2\arccos h$, $u=\cos r=2h^2-1$ and $s=\sin r=2hj$. Thus $0<e<\pi/2$ and $0<r<\pi/3$. Every optimal fit realizes the common edge exactly. At $k=k_0$ one has $0.87127421368<h<0.87127421370$ and $R/e\approx0.67112653$.

For standard imaginary units $I,J,K$ with $IJ=K$, take the cyclic square
$$
 P=c+bI-bJ,\quad Q=c+bI+bJ,\quad T=c-bI+bJ,\quad S=c-bI-bJ .
$$
Set $(p,q,t)=(PS^{-1},QS^{-1},TS^{-1})$. On the first page give all spokes from $0$ unit gain and give the directed edges $12,23,31$ gains $A=qp^{-1},B=p,C=t^{-1}$ respectively. The imaginary parts of $A,B$ are $2cbJ+2b^2K,2cbI+2b^2K$, so these gains do not commute. On the second page conjugate every gain by $(I+K)/\sqrt2$. This preserves the common edge and sends $(I,J,K)$ to $(K,-J,I)$. On each page the scalar parts of $A,B,C,ABC$ are the four successive side dot products of the square, all equal to $k$.

Fix $x_0=1$. A fit at radius $r$ must have a single $W=x_1$ with $\operatorname{Re}W\ge u$. Its square root with positive real part is $\ell=\gamma+XI+FJ+YK$, where $\gamma\ge h$ and $\gamma^2+X^2+F^2+Y^2=1$. On the first page $y=x_2B$ must be within $r$ of $p,Wq$, and $z=x_3$ within $r$ of $1,Wt$, with $d(y,z)\le r$. Right multiplication by $S$ followed by left multiplication by $\ell^{-1}$ turns the center pairs into $(\ell^{-1}P,\ell Q)$ and $(\ell^{-1}S,\ell T)$. Their means are $H_\pm=\gamma(c\pm bI)+b(XK-F-YI)$. With $m_\pm=|H_\pm|$ we obtain
$$
 M=b^2+k\gamma^2-2cb\gamma F,\qquad B_0=2b^2\gamma,\qquad
 m_\pm^2=M\mp B_0Y,\qquad L=H_+\cdot H_-=M-2b^2\gamma^2 .
$$

Set $W=1$ so the shared edge has zero error. In the transformed coordinates choose private points $h+jI,h-jI$. Each has dot product $ch+bj=u$ with both of its centers, and their mutual dot product is also $u$. Conjugation gives a fit on the other page. Thus $R\le r$.

The averaged constraints give $m_\pm\ge u$. Each private potential is within $\beta_\pm=\arccos(u/m_\pm)$ of its corresponding mean direction. Put $V_\pm=\sqrt{m_\pm^2-u^2}$, $Z=V_++V_-$, $\Pi=V_+V_-$ and $D=M-u^2$. Since $r+\beta_++\beta_-\le3r<\pi$, the triangle inequality between the mean directions and expansion of its cosine give
$$
 \Pi+sZ\ge u^2-L/u,\qquad Z^2=2(D+\Pi),\qquad
 \Pi^2=D^2-B_0^2Y^2 .
$$
In the second page's axes the same square root has coordinates $(\gamma,Y,-F,X)$. Thus the two pages constrain $Y^2,X^2$ with $M=b^2+k\gamma^2\mp2bc\gamma F$, respectively.

For $x=\gamma^2\le19/20$, use both original center constraints within each pair. Write $N_\pm$ for the first center minus the second, divided by two. Instead of $H_+,H_-$ take $H_+-\lambda XN_+$ and $H_-+\lambda XN_-$ with $0\le\lambda\le3/4$. These are convex combinations, so each private point has dot product at least $u$ with its weighted center. In the $(1,I,J,K)$ coordinates,
$$
N_\pm=(\pm bX,-cX,-cF-\gamma b\mp bY,-cY\pm bF).
$$
Since $H_\pm\cdot N_\pm=0$ and $|H_\pm|^2+|N_\pm|^2=1$, the squared norms are $u^2+D_\lambda\mp B_\lambda Y$. Their mutual dot product is $L_\lambda$, where

$$
\begin{aligned}
a_\lambda&=\lambda^2X^2,\quad D_\lambda=M+a_\lambda(1-M)-u^2,\quad
B_\lambda=2b^2\gamma(1-a_\lambda),\\
L_\lambda&=M-2b^2x-4\lambda bc\gamma X^2
-a_\lambda[k-b^2+(2b^2-k)x+2bc\gamma F].
\end{aligned}
$$

The same cap inequality now requires $D_\lambda\ge B_\lambda|Y|$, a real $\Pi=\sqrt{D_\lambda^2-B_\lambda^2Y^2}$, and $\Pi+s\sqrt{2(D_\lambda+\Pi)}-u^2+L_\lambda/u\ge0$. Exchanging pages lets us take $F\ge0$. Write $F=t_0\sqrt{1-x}$, $X^2=(1-x)(1-t_0^2)w$ and $Y^2=(1-x)(1-t_0^2)(1-w)$ with $0\le t_0,w\le1$. The [interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py) covers the full box in $(k,x,t_0,w)$, starting at $x=379/500<h^2$. Each split covers both closed halves. On each terminal box either $x<h^2$ or one of the two pages violates a necessary inequality for some $\lambda\in\{0,2/8,3/8,4/8,5/8,6/8\}$. Products, quotients and square roots use outward-rounded integer bounds. This excludes $h^2\le x\le19/20$.

For $19/20\le x\le1$ it suffices to use the equal-weight means. A tangent bound eliminates both square roots. Put $x=\gamma^2$, $D_0=b^2+kx-u^2$ and $t=2bc\gamma|F|$. For any $v>0$, the inequality $(Z-v)^2\ge0$ gives $Z\le v/2+(D+\Pi)/v$. Hence, with
$$
 A=\frac{1/u+s/v}{1+s/v},\qquad B=\frac{2b^2}{u(1+s/v)},\qquad
 p_v=u^2-\frac{sv}{2(1+s/v)}-A(b^2+kx)+Bx ,
$$
the smaller-$M$ page requires $D_0-t\ge\Pi\ge p_v+At$, and the other requires $\Pi\ge p_v-At$. In particular $0\le t\le T=(D_0-p_v)/(1+A)$. Adding the two identities for $\Pi^2$, using $X^2+Y^2=1-x-F^2$ and $B_0^2F^2=(b^2/k)t^2$, gives a necessary condition
$$
 Q_x(t)=4b^4x(1-x)-(b^2/k+2)t^2-2D_0^2
       +[p_v+At]_+^2+[p_v-At]_+^2\le0,\qquad [z]_+=\max(z,0).
$$

Take $v=2(bh-cj)$, the value of $Z$ at the pinned fit. Here $b^2/k+2>2A^2$ and $p_v>0$. The derivative of $Q_x$ is continuous and decreasing on each piece, so its minimum is at $0$ or $T$. The endpoint values are

$$
\begin{aligned}
Q_x(0)&=4b^4x(1-x)-2D_0^2+2p_v^2,\\
Q_x(T)&=4b^4x(1-x)-(b^2/k)T^2-(D_0+T)^2+[p_v-AT]_+^2 .
\end{aligned}
$$

The tangent is exact at $x=1$. The two mean directions there make angles $\pm\theta$ in the $1,I$ plane, where $\theta=\arctan(b/c)>r/2$. Both cap radii are $\theta-r/2$ and both $V_\pm=bh-cj$. Hence $p_v(1)=D_0(1)=d$. Put $\delta=1-x$, $q_0=B-Ak$ and $\lambda=(q_0-k)/(1+A)$. Then $p_v=d-q_0\delta$, $D_0=d-k\delta$ and $T=\lambda\delta$. On this interval $p_v-AT>0$. Each endpoint quadratic has a factor $\delta$. Both affine quotients have constant term $4b^4-4d(q_0-k)$, and their respective slopes are

$$
 2(q_0^2-k^2)-4b^4,\qquad
 (q_0+A\lambda)^2-(k-\lambda)^2-(b^2/k)\lambda^2-4b^4 .
$$

Both quotients are positive at $\delta=0,1/20$. Thus any radius-$r$ fit has $x=1$, hence $W=1$. There the mean directions are separated by exactly $r$ plus the two cap radii. Decreasing the fitting radius strictly decreases all three summands, so $R=r$. The interval comparisons use the [rational certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py).

At $k=21/500$ the alternating cosine series through degrees $14$ and $16$ gives $R>1.026007$ and $e<1.528784$, hence $R/e>0.67112$. Substitution in the crossover polynomial brackets $\cos(e_0/3)$ between $0.87401$ and $0.87402$, placing $\cos e_0$ in the certified range. On $[e_0,\arccos(21/500)]$ the square gives the pinned maximum, an upper bound for every book. The two squares attain it with free endpoints, and repeating either page preserves the optimum.

The example needs noncommuting gains. For gains in one common circle and $e<\pi/2$, pin $01$ and lift each page's cyclic centers $(p,q,t,1)$ to real angles. The four successive principal differences sum to a multiple of $2\pi$ of magnitude at most $4e<2\pi$, so the lifts close. Adjacent angles are within $e$ and diagonally opposite angles within $2e$. The intervals of points within $2e/3$ of both angles in each adjacent pair are nonempty. Their separation is at most $2e-4e/3=2e/3$, since all cross-pair differences are at most $2e$. Taking a closest point in each interval gives a circle fit on the page. All pages use the same pinned edge. The exact unrestricted two-page coefficient remains open.

**Page counts at a fixed acute defect.** Let $M_m(e)$ be the maximum free fit radius over assignments of defect exactly $e$ on $B_m$. Write $e_0$ for the crossover between the collapsed quadrilateral and the square in Section E.8.1.16.2. For $0<e<e_0$ pinning the common edge gives $M_m(e)\le 2e/3$ for every $m$. For $\pi/4<e<e_0$ one has

$$
 M_2(e)<2e/3,\qquad M_3(e)<2e/3 .
$$

First consider a page that attains the pinned bound $r=2e/3$. Its defect is $e$, since a smaller defect gives a smaller upper bound. In the quadrilateral $(p,q_1,t,s)$ of Section E.8.1.16.2 the two diagonals have lengths in $[0,2e]$. If one diagonal has length in $(0,2e)$, take its endpoints as the first opposite pair in the model comparison of that section. Swapping $p,q_1$ and $t,s$ simultaneously interchanges the diagonals while preserving which points constrain $y$ and $z$. Set $k=\cos e$ and let $c$ be the cosine of half the chosen diagonal length. The model parameters $c,a=k/c$ both lie strictly between $k$ and $1$.

In the notation of that section the model fits whenever $f(c)+f(a)\le J^2$. At the square this test has strict slack since $e<e_0$ and $r_\square<r$. At the collapsed endpoint it gives equality. By symmetry take $c\ge a$. Where $f(c)>0$ the displayed sum of two fractions in $a+c$ is strictly convex, since $k<1$ and $(u+H)^2>0$. Where $f(c)=0$, the sum is $f(a)$. It vanishes while $f(a)=0$ and increases strictly with $c$ once $f(a)>0$, since $a=k/c$ decreases. This last interval has positive length, with $f(k)>0$ at $c=1$. Convexity on the first interval and monotonicity on the second therefore give strict slack at every interior model. By continuity the same model passes the test at a slightly smaller radius. The comparison in Section E.8.1.16.2 transfers that fit to the page.

Thus a page attaining $r$ must have each diagonal length in $\{0,2e\}$. If both vanish, $p=t$ and $q_1=s$, and their common pair midpoint fits at radius at most $e/2$. If a diagonal has length $2e<\pi$, the other two points, each within $e$ of both ends, must coincide at its unique geodesic midpoint. With the spokes normalized, the resulting page has the following form after possibly exchanging its private vertices $2,3$.

$$
 A=E,\qquad B=C=E^{-1},\qquad E=\exp(Ie),\qquad |I|=1,\quad \operatorname{Re} I=0 .
$$

Indeed, when $p,t$ are farthest apart, $q_1=s=1$ is their midpoint, so $AB=1$, $C^{-1}=B^{-1}$ and $d(1,B)=e$. When $q_1,s$ are farthest apart, $p=t=B$ is their midpoint, hence $AB=B^2$, $C=B^{-1}$, and exchanging $2,3$ gives the same form.

Fix $x_0=1$ and denote the other shared endpoint by $w=x_1$. On a collapsed page, transport the three edge comparisons of the path $0,2,3,1$ to the consecutive distances between $1,x_2,x_3E,wE^2$. Their maximum is at least $d(1,wE^2)/3$, and choosing the two interior points to trisect the shortest arc attains that path bound. At $w=1$ it gives $x_2=\exp(2Ie/3)$ and $x_3=\exp(Ie/3)$. The other two page edges $12,03$ cost $e/3$, so they have strict slack at $r$. The trisection varies continuously near $w=1$ since $2e<\pi$.

In a book of two or three pages, consider the axes $I$ of the pages attaining the pinned bound. If they span dimension at most two, choose a unit imaginary $T$ perpendicular to all of them. For $w=\exp(Tv)$ with $v>0$ small, the new path endpoints satisfy $\operatorname{Re}(wE^2)=\cos v\cos(2e)>\cos(2e)$ because $\pi/4<e<e_0<\pi/2$. If instead three axes are independent, solve $T'\cdot I=-1$ for all three and normalize $T'$. In that direction $\operatorname{Re}(wE^2)=\cos v\cos(2e)-(T\cdot I)\sin v\sin(2e)$ increases initially on every such page. Thus all the critical paths become shorter than $2e$. Trisect them again. The two remaining private edges on each of those pages, the shared edge, and every page that started with strict slack all stay below $r$ for sufficiently small $v$. Every assignment of this fixed defect admits a strict fit. Compactness of the fixed-defect gain set and continuity of $R$ give the two strict bounds on $M_m(e)$.

Four pages attain the pinned value throughout $0<e\le\pi/3$. Take four collapsed pages whose oriented axes $I_j$ are the vertices of a regular tetrahedron centered at the origin. Each face of this tetrahedron is at distance $1/3$ from the origin, so the tetrahedron contains the ball of radius $1/3$ and every unit $T$ satisfies $\max_j T\cdot I_j\ge1/3$. For $w=\cos v+T\sin v$, the shared edge already costs $v$. If $v<2e/3$, choose a maximizing $I_j$. Its path has endpoint cosine

$$
 \operatorname{Re}(wE_j^2)
 \le \cos v\cos(2e)-\tfrac13\sin v\sin(2e)
 \le \cos(2e).
$$

For $e\le\pi/4$ the second inequality follows from $\cos(2e)\ge0$. For $\pi/4\le e\le\pi/3$, it follows from $|\cot(2e)|\tan(v/2)\le1/3$. Indeed $|\cot(2e)|\le1/\sqrt3$ and $\tan(v/2)\le\tan(\pi/9)<1/\sqrt3$. The path therefore forces $R\ge2e/3$, including $v=0$. Pinning attains this radius, so $M_m(e)=2e/3$ for $m\ge4$ by duplicating a page. In particular, four is the least number of pages that can attain $2e/3$ at any fixed $\pi/4<e\le\pi/3$. More generally the same tetrahedron works for $\pi/4<e<e_0$ whenever $|\cot(2e)|\tan(e/3)\le1/3$.

Quarter-turn pages give a different dependence on the common endpoint. Give a page the cyclic rim gains $A=B=C=I$ for a unit imaginary axis $I$. By the quarter-turn optimizer classification, after fixing $x_0=1$ the possible values of $x_1$ at the single-page optimum $r_*=\arccos(1/\sqrt3)$ form exactly the circle

$$
 \left\{\,1/\sqrt3+\sqrt{2/3}\,J:\ J\in\operatorname{Im}\mathbb H,\ \|J\|=1,\ J\perp I\,\right\}.
$$

Thus a collection of quarter-turn pages attains radius $r_*$ exactly when their axes lie in a common plane through the origin. Any two axes do. Three independent axes give $R>r_*$ by attainment of the minimum on the compact potential space. All these assignments have $e=\pi/2$.

**Which obtuse defects admit finite attainment?** For $\pi/2\le e<\pi$, put $k=\cos e$, $K=\cos(e/2)$, $H=\sin(e/2)$, and let $r=\arccos u$ where $1-2(u/K)^2=u$. This is the sharp pinned radius in Section E.8.1.16.2. The supremum of the free radii over all finite books of defect $e$ is also $r$. A finite book attains it precisely when $e\ge e_b$, where

$$
\frac{1+3\cos e_b}{1-\cos e_b}=-u(e_b),\qquad e_b=118.8143\ldots^\circ .
$$

Indeed the left side decreases strictly from $1$ to $-1$ and $u$ decreases from $q$ to zero. At the crossing, $u_b$ is the unique root of $2u_b^3-5u_b^2-2u_b+1=0$ in $(0,q)$ and $\cos^2(e_b/2)=(1-u_b)/(3-u_b)$.

Write $j=u/K=\sin(r/2)$ and $h=\cos(r/2)$. A page active at the pinned optimum must itself have defect $e$. The sharp bounds of Section E.8.1.16.2 increase strictly with the defect in this obtuse range, and smaller acute defects have pinned radius at most $\alpha e'<r_p$. Equality in the common-perpendicular bound forces the pair means to be antipodal with norm $K$. Right multiplication by one quaternion therefore writes the cyclic centers as

$$
 P=K+HU,\quad Q=K-HU,\quad T=-K-HV,\quad S=-K+HV
$$

with imaginary unit vectors $U,V$. The within-pair dot products are $k$, and the other two are $-K^2+H^2 U\cdot V$. Thus $d=U\cdot V\ge d_{\min}=(1+3k)/(1-k)$. Conversely each such configuration gives a page upon right multiplication by $S^{-1}$. At $W=1$ all maximizing private pairs have the form $y=j+hJ$, $z=-j+hJ$, where $J$ is a unit imaginary vector perpendicular to $U,V$. In fact the real projections must be at least $j$ and at most $-j$. Equality in $y\cdot z=1-\|y-z\|^2/2\le1-2j^2=u$ forces the displayed pair and equality of its four center cosines.

For a small shared displacement $W=\exp(\tau t)$ with unit imaginary $t$, only the centers $Q,T$ move to $WQ,WT$. At a maximizing pair the resulting sum of the two cosine derivatives is

$$
 L_J(t)=H\{j(U-V)\cdot t-hJ\cdot[t\times(U+V)]\}.
$$

The four private derivatives of the center cosines can be assigned arbitrary values by tangential moves of $y,z$. For each point, the two gradients are independent since the point is outside the plane of its center pair. The derivative of the mutual cosine for these moves is $-j/K$ times the sum of those four derivatives, by $y-z=2j$. Thus all five total derivatives can be made equal to $L_J(t)/(4+K/j)$.

When $U,V$ are independent, use axes $I,I'$ along $U-V,U+V$ and set $D=\sqrt{(1-d)/2}$, $E=\sqrt{(1+d)/2}$. Then $U=DI+EI'$, $V=-DI+EI'$ and $J=\pm II'$. The larger of the two values of $L_J(t)$ is $2H[jD(t\cdot I)+hE|t\cdot I|]$. If $d>-u$, then $hE>jD$, so this is positive off the plane $t\cdot I=0$. In the case $U=V$ choose $J$ so that $L_J(t)>0$ whenever $t$ is not parallel to $U$. For $e<\pi$, $d_{\min}>-1$ rules out $U=-V$. If $e<e_b$, a single direction can avoid these finitely many planes and lines for all active pages. Taking a sufficiently small positive displacement improves every active page, and the slack of all other pages and the shared edge persists. Compactness of the fixed-defect assignments gives a strict gap for each finite page count.

**Covering the other shared potentials.** At any $0<v=d(1,W)<\pi-e$ take $U=V$ along the axis of $W$, with $\gamma=\cos(v/2)$ and $l=\sin(v/2)$. After left multiplication by $W^{-1/2}$, the two means have opposite directions and positive norms $K\gamma\pm Hl$. If one norm is smaller than $u$, radius $r$ is impossible. Otherwise the two private directions need angular separation at least

$$
 \arcsin\frac{u}{K\gamma+Hl}+\arcsin\frac{u}{K\gamma-Hl}
 \ \ge\ 2\arcsin\frac{u}{K\gamma}>r .
$$

Here $a\mapsto\arcsin(u/a)$ is convex and decreasing, including $a=u$ by continuity. If $\pi-e\le v\le r$, use $P=S=T=1$ and $Q=-W^{-1}$. This gives a page of defect $\pi-v\le e$ with antipodal first center pair. Each strict exclusion persists on a neighborhood of $W$. Every compact annulus separated from $1$ can therefore be covered by finitely many pages. For any $\eta>0$, a single pinned extremizer already excludes radius $r-\eta$ near $1$ by continuity. Together these pages prove the asserted supremum for every $e$.

For $e>e_b$ choose $d=d_{\min}<-u$. Orient the page at angle $v$ so that $W^{1/2}=\gamma-lI$. Its two means after the same left multiplication are $lHE\,II'\pm(\gamma K-lHD)$. Put $A=lHE$, $B=\gamma K-lHD$. For small $l>0$ both are positive with $B/A>j/h$. Private points at mutual distance $a\le r$ then have smaller mean projection at most $A\cos(a/2)+B\sin(a/2)\le Ah+Bj$, by bounding their half-sum and half-difference. This last bound is $\gamma u-lH(Dj-Eh)$. Since $Dj>Eh$, the loss is at least a positive multiple of $l$. Changing the axis through angle $\theta$ changes an original edge cosine by at most $\sin v\,\theta\le2l\theta$. A fixed finite direction net preserves the exclusion for all small $v$. The preceding annulus argument covers the remaining displacements.

**At the critical angle.** Here $D=h$ and $E=j$ for the page $d=d_{\min}$. The two signs $J=\pm II'$ give two smooth local branches of the best minimum cosine at $W=1$. To verify smoothness, use local sphere coordinates for $y,z$, introduce the common height $b$, and impose the five cosine constraints with right side $b$. Their differentials have rank five by the independence of the first four private derivatives and their unique relation with the fifth. The stationary multipliers are positive, proportional to $(j/K,j/K,j/K,j/K,1)$. At the pinned endpoint their weighted sum of cosines, with this normalization, is a constant minus $\|y-z-2j\|^2/2$. Its Hessian is strictly negative on the tangent space of the five equalities. Indeed the height derivative there must vanish by the positive relation. A null direction would have $\dot y=\dot z$ orthogonal to $1,U,V,J$, hence zero. The derivative matrix for the stationarity and equality equations is invertible by this rank and definiteness, so the implicit function theorem gives the two smooth branches. Any nearby maximizer converges along a subsequence to one of the two pinned pairs. Linear independence of the constraint differentials persists, and the stationary multipliers, extended by zeros at slack inequalities, must converge to the unique positive multipliers there. All five constraints are consequently active near each limiting pair. Thus the larger of the two branch heights gives the optimum.

The two branch derivatives are the individual values $L_J(t)/(4+K/j)$, obtained by differentiating the five equalities. One vanishes in every direction, while the other is strictly negative at $t=-I$. At that direction the mean estimate above gives $Ah+Bj=\gamma u$. In fact both heights are at most $u-c_0 l^2$ for a fixed $c_0>0$ and small $l$. If all five cosines were at least $u-c_0l^2$, the mutual distance would be at most $r+C c_0l^2$, and the same half-sum estimate would bound a mean projection by $\gamma u+C'c_0l^2<u-c_0l^2$ for sufficiently small $c_0$. Thus the zero-gradient branch has strictly negative second derivative in the direction $-I$. By continuity of its Hessian this remains negative on a closed cone of directions about $-I$. On a smaller such cone the other branch has uniformly negative first derivative. Finitely many rotations of this cone cover the sphere and exclude radius $r$ throughout a punctured neighborhood of $1$. Combining with the annular cover proves finite attainment at $e=e_b$.

**How fast does a finite book approach the pinned radius?** At fixed $\pi/2<e<e_b$ there are positive constants depending only on $e$ such that
$$
 A_e\exp(-C_e m)\le r-M_m(e)\le B_e\exp(-c_e m).
$$
Here $M_m(e)$ is the largest free radius at exact maximum defect $e$. The pages needed to reach error $\varepsilon$ thus have order $\log(1/\varepsilon)$. At each halving of the shared displacement, a fixed number of new pages can exclude every direction. Conversely, in a measure that assigns equal weight to each halving, a single page excludes only bounded volume.

For a page write $F(W)$ for its best minimum of the five private edge cosines. This function is 1-Lipschitz in the round shared endpoint. To construct an inefficient fit near a chosen offset $W_0=\exp(-vI)$, fix $d_{\min}<d<1$ and the preceding independent axes $U,V$. This time move the two free centers of an exactly opposed pair configuration back from $W_0$. Take $a=K-\epsilon v$, $b=(1-a^2)^{1/2}$ and
$$
 P=a+bU,\quad S=-a+bV,\quad Q=W_0^{-1}(a-bU),\quad T=W_0^{-1}(-a-bV).
$$
Here $P\cdot S=Q\cdot T=-a^2+b^2d>k$ near zero. The other two adjacent cosines are $(2a^2-1)\cos v+2abD\sin v$, with derivative $-4K\epsilon+2KHD>0$ if $0<\epsilon<HD/2$. Hence all defects are at most $e$. At $W_0$ the two means are $\pm a$, so a common height $x>0$ requires $x\le1-2(x/a)^2$. The positive root is strictly increasing in $a$ with positive derivative at $K$. Thus $F(W_0)\le u-cv$ for all small $v$. Right-normalize by $S^{-1}$ and rotate the axes freely. A fixed angular net at geometrically decreasing radii now excludes height $u$ on $\tau\le v\le v_0$ using $O_e(\log(1/\tau))$ pages, since each page excludes a ball of radius $cv/2$ about its target by Lipschitz continuity. Use the previous finite annular cover outside $v_0$ and one exact pinned page inside $\tau$, where its height is at most $u+\tau$. The inverse cosine gives the exponential upper bound on the gap. One may even require every page to have defect exactly $e$. For each shifted page take $d=(k+a^2)/(1-a^2)$, giving $P\cdot S=Q\cdot T=k$. Now $d\to d_{\min}$ and the other two face cosines still initially increase if $\epsilon$ is sufficiently small. In the antipodal-pair part of the outer cover $P=S=1$ and $d(1,Q)=\pi-v\le e$. Place $T$ at distance $e$ from $1$ along the arc through $Q$, so $d(Q,T)=e-d(1,Q)\le e$ while the obstructing first pair is unchanged.

For the reverse bound let $s=F(1)-u\ge0$ for an arbitrary page. Write its pairs as $P,Q=a m_1\pm U_1$ and $S,T=b n_1\pm V_1$ with unit mean directions, $a,b\ge K$, and differences orthogonal to their means. Put $q_0=|m_1+n_1|$, $A_0=a+b-2K$ and $\delta=q_0+A_0$. Uniformly near $\delta=0$ one has $s\ge c_e(q_0^2+A_0)$. Indeed choose a unit $w$ perpendicular to $U_1,V_1,m_1-n_1$ with $w\cdot m_1=w\cdot n_1=\sigma\ge0$. For $\lambda=x/K$ choose $y=\lambda m_1+\beta w$, $z=\lambda n_1+\beta w$ of unit length using the same positive root for $\beta$. Their four center cosines are at least $x$. The mutual cosine is $1-\lambda^2(1-m_1\cdot n_1)$, exceeding $u$ by $j^2q_0^2/2$ at $x=u$. The derivatives are bounded for $x$ near $u$, giving a height increase of order $q_0^2$. Instead use coefficients $x/a,x/b$ and choose the two positive roots separately. Each unit vector is within angular distance $\arcsin(x/a)$ or $\arcsin(x/b)$ of $w$ since its perpendicular projection has norm at most $x/a$ or $x/b$ and its projection onto $w$ is positive. At $x=u$ the sum is below $r$ by at least $c_e A_0$, giving the other increase. Away from a fixed small $\delta$-neighborhood compactness and the strict pinned characterization give uniform positive slack.

Normalize $m_1=1$ on the right. For small $\delta$ the centers are within $C_e\delta$ of $P_0,Q_0=K\pm HU$ and $S_0,T_0=-K\pm HV$ for unit imaginary $U,V$: take directions of $U_1$ and of the imaginary projection of $V_1$. Then $U\cdot V\ge d_{\min}-C_e\delta>-u+c_e$. Choose axes $I,I'$ as before, allowing any perpendicular $I$ when $U=V$. Thus $hE-jD\ge c_e$ uniformly. At the two reference private pairs $y_0=j+hJ$, $z_0=-j+hJ$, $J=\pm II'$, let $L$ be the sum of changes of their four center cosines relative to the exact reference, with endpoint $W=\exp(vt)$. A common height at least
$$
 u+\frac{L}{4+K/j}-C_e(\delta^2+v^2)
$$
can be achieved on either branch. To see this, let the individual changes be $d_i$. Choose tangent moves giving the four reference first variations $g-d_i$, $g=L/(4+K/j)$. The mutual variation then also equals $g$. The moves have norm $O_e(\delta+v)$ uniformly: for the first private point solve its two center equations along $1,U$ with divisors $2K,2H$ and impose tangency along $J$ with divisor $h$; use $1,V,J$ at the other point. Normalizing the moved vectors and evaluating at the perturbed centers costs only the displayed second-order error.

At $W=1$ the two sums are $A\pm B$, with $A=2j A_0-jbq_0^2$ and $B=h(II')\cdot(P+Q+S+T)$. The preceding attainable height and $\delta^2\le C_e s$ imply $|B|\le C_e s$. For $W=\exp(vt)$ the sums gain the first variations $2H[jD(t\cdot I)\pm hE(t\cdot I)]v$, up to $O_e(\delta v+v^2)$, by the derivative formula above. Maximizing over branches and using $hE-jD\ge c_e$ gives a uniform unit axis $I$ for each such page with
$$
 F(\exp(vt))\ge u+c_ev|t\cdot I|-C_e(s+v^2).
$$
It also exceeds or equals $u+s-v$. For $0<\varepsilon\le v\le v_0$ a page with $F(\exp(vt))<u+\varepsilon$ can therefore obstruct only $v>s-\varepsilon$ and $|t\cdot I|\le C_e((s+\varepsilon)/v+v)$. In normalized sphere area the band $|t\cdot I|\le z$ has measure $\min(1,z)$. In the radial measure $dv/v$ times sphere area the obstructed set has measure at most $C'_e$, since $(s+\varepsilon)/\max(\varepsilon,s-\varepsilon)\le3$. Pages away from the neighborhood obstruct nothing when $v_0$ is small. The full annulus has measure $\log(v_0/\varepsilon)$. Taking $\varepsilon=v_0\exp(-1-C'_e m)$ leaves one endpoint supporting height $u+\varepsilon$ on all pages; its shared cosine also exceeds $u+\varepsilon$ for sufficiently small $v_0$. Thus $M_m(e)\le\arccos(u+\varepsilon)\le r-\varepsilon$.

**Approaching the critical defect from below.** Write $\delta=e_b-e$ in radians, and let $N_e(\varepsilon)$ be the least number of pages giving a free radius at least $r(e)-\varepsilon$ with defect exactly $e$. There are absolute constants on a sufficiently small left neighborhood of $e_b$ such that, for $0<\varepsilon<\varepsilon_0$,
$$
 N_e(\varepsilon)\asymp 1+\frac{\log(1/\varepsilon)}{\log(1/\delta)} .
$$
For example any prescribed accuracy $\varepsilon=\delta^p$ can be attained with a page count bounded as $e\uparrow e_b$, of order $1+p$ uniformly in $p>0$ in this range. At a fixed obtuse subcritical defect no finite count attains zero error.

For the lower bound keep the notation of the preceding obstruction estimate, writing $q_0+A_0=\Delta_0$ for a page's distance parameter. All constants for the pair means, tangent equations and pinned slack remain uniform near $e_b$. The angular margin at $d=d_{\min}$ is $hE-jD\asymp\delta$, since $(hE)^2-(jD)^2=(u+d)/2$ and $d_{\min}+u$ has strictly negative derivative at the crossing. At the reference $d\ge d_{\min}-C\Delta_0$ we therefore have $hE-jD\ge c\delta-C\Delta_0$, also when $U=V$, by monotonicity and smoothness near the lower endpoint. The resulting error $C\Delta_0 v$ is absorbed by $C(s+v^2)$ because $\Delta_0^2\le Cs$. Thus each page obstructs height $u+\epsilon$ only when $v>s-\epsilon$ and in a direction band of area fraction at most $\min(1,C((s+\epsilon)/v+v)/\delta)$. Restrict to $\epsilon\le v\le c_0\delta$. The $v/\delta$ term costs a bounded integral in $dv/v$. The other term costs at most $C+\log(1/\delta)$: use fraction one up to $C(s+\epsilon)/\delta$, integrate $C(s+\epsilon)/(\delta v)$ above that, and use $(s+\epsilon)/\max(\epsilon,s-\epsilon)\le3$. The shared edge permits this height. Thus some endpoint gains $\epsilon$ on every page whenever $\log(c_0\delta/\epsilon)>m(C+\log(1/\delta))$. Since $N\ge1$ and $\arccos$ has a uniformly bounded, nonvanishing derivative near $u_b$, this proves the required lower bound for radius tolerance (enlarging constants for the remaining tolerances).

For the construction use the opposed pairs with $d=d_{\min}(e)$ and allow their mean length $a$ to vary near $K(e)$. Near the critical parameter the two smooth maximizing branches established above depend smoothly also on $a,d$: the same two invertible stationarity systems and compactness apply. Write $u_a$ for their common pinned height. For the branch with zero gradient at the critical parameter the gradient at the identity is $O(\delta+|a-K(e)|)$ by smoothness. Its second directional derivative is uniformly negative on a fixed cone about $-I$. The other branch has a uniformly negative first derivative in that cone. Thus at distance $w$ in that cone, the first branch is at most $u_a+C(\delta+|a-K|)w-cw^2$, and the other is at most $u_a-cw$, for small $w$.

Start with a fixed finite set of rotations of the unshifted page ($a=K$) whose narrower cones cover all directions. They force the height down to $u$ at $C_0\delta\le v\le v_0$, and to at most $u+C\delta v$ below this range. Finitely many pages suffice uniformly for the outer annulus: the explicit strict exclusions at $e_b$ from the cyclic $U=V$ and antipodal-pair constructions persist for nearby $e$. At a point using the latter page with defect exactly $e_b$, reduce its quaternion angle continuously to $e$ first. A finite subcover extends slightly past $r(e_b)$; beyond it the shared edge suffices.

For an inner layer choose an offset length $s_0$, set $a=K-\xi s_0$, $W_0=\exp(-s_0 I)$, and pretranslate the two moving centers by $W_0^{-1}$ as above. Take $0<\xi< HD/2$ uniformly near the critical parameter. At $d=d_{\min}$ the formerly slack adjacent cosine is now $-a^2+(1-a^2)d\ge -K^2+(1-K^2)d=k$, since $d>-1$. The other two adjacent cosines increase for small $s_0$, so the actual page has defect at most $e$. Its opposed reference height $u_a$ is at most $u-c_1s_0$. At actual $W$, the unshifted two-branch bound applies to $WW_0^{-1}$. If $W=\exp(vt)$ with $t$ in the narrower cone and $v\ge Ls_0$ for a sufficiently large fixed $L$, then $w=d(1,WW_0^{-1})\asymp v$ and the direction remains in the larger cone. This follows from smooth logarithm coordinates, where the perturbation has size at most $C s_0$. Both branches are at most $u$ throughout $Ls_0\le v\le b s_0/\delta$ for a sufficiently small constant $b$, since $s_0v$ is absorbed by the pinned loss for $v_0$ small. A fixed number of rotated pages covers this shell. Given an outer radius $R$, choose $s_0=\delta R/b$ to reach the inner radius $(L/b)\delta R$. Repeating $l$ times from $R=C_0\delta$ leaves an inner ball where the unshifted pages bound the gain by $C\delta^2(C'\delta)^l$. The unshifted pages ensure that the whole book has exact defect $e$. Taking inverse cosines gives the stated upper estimate on the required count.

Let $N(e)$ be the least page count attaining the pinned radius $r(e)$ at exact defect $e$. It is constant on a sufficiently small punctured right neighborhood of $e_b$, with value $N_+$. To see this, use $k=\cos e$ as parameter. For a fixed $m$, all page constraints are polynomial conditions on real quaternion coordinates. Exact defect means all face cosines are at least $k$ and one equals $k$. Quantifying over page gains, the common endpoint and private unit points describes the optimal cosine $\cos M_m(e)$ by a semialgebraic graph. The positive root $u(k)$ is algebraic. By real quantifier elimination the equality set for each $m$ is a finite union of intervals and points in $k$. The uniform eight-page bound below leaves only finitely many $m$ to consider, giving a constant least count on a punctured right neighborhood. A convergent subsequence of optimal books as $e\downarrow e_b$ attains the pinned radius at $e_b$.

On the left the same graph gives a leading power law for each fixed sufficiently large $m$. The positive gap in cosine tends to zero by the inner-shell construction. A positive semialgebraic function of one real variable tending to zero has a leading Puiseux term. Since $\sin e_b>0$ and $\sin r(e_b)>0$, changing from $k-\cos e_b$ to $\delta$ and from cosine to radius preserves the exponent. Thus $r(e)-M_m(e)\sim a_m\delta^{p_m}$ for some $a_m>0$ and rational $p_m>0$. The uniform page-count bounds imply $p_m\asymp m$ for sufficiently large $m$ by taking $\delta\downarrow0$ at fixed $m$ in the underlying gap bounds. The nine-page exponent is determined below.

**How many pages suffice at the transition?** Eight quaternion pages attain the pinned radius at the critical angle and throughout a sufficiently small right neighborhood. A shifted eight-page book comes within cubic error of the pinned radius for $\delta=e_b-e>0$ sufficiently small. Together with the four-page obstruction these results give
$$
 5\le N(e_b)\le N_+\le8,\qquad
 0<r(e)-M_8(e)\le C\delta^3.
$$

*Local improvement with at most three active pages.* At $e=e_b$, a page is active if its best private height at $W=1$ is $u$. On each active page write $U=DI+EI'$ and $V=-DI+EI'$, with $0\le D\le h$ and $E=\sqrt{1-D^2}$. In the axial case $D=0$, take $I'=U$ and any perpendicular unit $I$. Write $N=II'$.

At most three active pages always admit a common improving ray. A critical page, with $D=h$ and $E=j$, improves at first order on its positive open hemisphere and at second order on its equator. The equatorial argument covers the case of opposite axes even when the third page's first variation is zero along the entire equator. The shared edge and inactive pages keep their strict slack for small displacements. A four-page book with an inactive page thus has a free radius strictly below $r$. Four active pages can rule out all sufficiently small displacements. Global attainment by four active pages depends on the fits at more distant shared potentials. [Local stability of the shared edge](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

*Cap coverage for active pages.* Take $W=h^2-j^2+2hjt$, so $v=r$. Express the same direction on each page as $t=-cI+pI'+qN$. Left multiplication of the centers $P,WQ,S,WT$ by $(h+jt)^{-1}$ gives two pairs $M_1\pm L_1,M_2\pm L_2$. Multiplication in the basis $(1,I,I',N)$ gives
$$
\begin{aligned}
 M_1&=(hK-jH(Dc-Ep),jHEq,-jHDq,jH(Ec+Dp)),\\
 M_2&=(-hK+jH(Dc+Ep),jHEq,jHDq,jH(Ec-Dp)),\\
 L_1&=(0,hHD+jKc,hHE-jKp,-jKq),\\
 L_2&=(0,-hHD-jKc,hHE+jKp,jKq).
\end{aligned}
$$
The smaller squared mean norm is $(1+k\cos r-\sin e_b\sin r\,g)/2$, where $g=Dc+E|p|=\max\{-t\cdot U,t\cdot V\}$. The interval certificate below proves that if $g\le159/200$, all five private cosines can simultaneously exceed $u$. Changing the sign of $q$ reflects both center pairs and both private points by $\operatorname{diag}(1,-1,-1,1)$ and reverses the centers in each pair. Changing the sign of $p$ applies $\operatorname{diag}(-1,1,-1,1)$, exchanges the center pairs with reversals within each pair, and exchanges the private points. These orthogonal transformations preserve the cosine constraints, so it suffices to check $p,q\ge0$.

Put $D=hs$, $0\le s\le1$, and write $(c,p,q)=X/|X|$. Scale $X$ so that its largest coordinate magnitude is $1$. The four faces are $X_1=-1,X_1=1,X_2=1,X_3=1$, with second and third coordinates nonnegative. Take the product of each face with the full $s$ interval. Represent each closed box on a grid of spacing $1/G$, with $G=2^{24}$. In integer grid units, let $L_0,L_1$ be the widths of the free face coordinates and $a_0,a_1$ their minimum absolute values. Let $L_s,H_s$ be the width and upper endpoint of its $s$ interval. Along the segment from the midpoint to any point in the box, the derivative of normalization has norm $1/|X|$, and $|X|^2\ge1+(a_0^2+a_1^2)/G^2$. Also $|(D,E)'(s)|=h/E$ and $h^2<651/1000$. The respective bounds on the drift of $t$ and of each axis $U,V$ from its midpoint value are

$$
 \frac12\sqrt{\frac{L_0^2+L_1^2}{G^2+a_0^2+a_1^2}},\qquad
 \frac{L_s}{2G}\sqrt{\frac{651G^2}{1000G^2-651H_s^2}}.
$$

Use integer square roots to round these bounds upwards to multiples of $1/(2G)$, denoting the results by $d_t,d_s$. Each symmetric-frame center is a product of unit quaternions. Varying its axis contributes at most $Hd_s$ to its drift, and varying the half-angle quaternion $h+jt$ contributes at most $jd_t$. The certificate checks $H<87/100$, $j<3/5$ and the bound on $h^2$ above. Thus each center moves by at most $b_f=(87/100)d_s+(3/5)d_t$. Since $g$ is the maximum of two unit-vector dot products, it moves by at most $b_g=d_s+d_t$.

The function `certify_critical_private_fits` discards a box if the lower bound for $g$ at the midpoint minus $b_g$ exceeds $159/200$. The other terminal check takes two nonzero integer vectors $a,b$ and normalizes them. If their four midpoint center cosines exceed $u+b_f$ and $a\cdot b/(|a||b|)>u$, these unit vectors give a strict private fit throughout the box. The code checks these inequalities by multiplying by the positive norms. The drift bounds are exact rationals, and the midpoint comparisons use integer intervals rounded outward in units of $10^{-14}$. Floating-point triangle projections only propose the integer vectors, and a floating-point response estimate only decides whether to try discarding the box. A box that passes neither interval check splits into two closed halves. The four face traversals visit $189,198649,421309,16397$ boxes, respectively, for a total of $636544$. Every terminal box passes one of the two checks, covering the entire closed parameter domain. [Interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

At $v=r$ an active page can obstruct a strict private fit only inside the two caps of height $\tau=159/200$ centered at $-U,V$. Even twelve such closed caps cannot cover the unit sphere. A cover by $m\le12$ caps would put the ball of radius $\tau$ in the convex hull of their centers, since every directional support is at least $\tau$. Triangulate its faces using only the existing vertices. Euler's formula gives at most $2m-4\le20$ triangles. If a triangle with unit vertices $a,b,c$ lies in a face plane at distance $d\ge\tau$ from the origin, its solid angle $\Omega$ satisfies

$$
 \tan(\Omega/2)=\frac{|\det(a,b,c)|}{1+a\cdot b+b\cdot c+c\cdot a}
 \le \frac{3\sqrt3\,d(1-d^2)}{9d^2-1}.
$$

The determinant is twice $d$ times the triangle area. The equilateral triangle has maximal area on its circumcircle of radius $\sqrt{1-d^2}$. The denominator equals $(|a+b+c|^2-1)/2$, and the normal component of $a+b+c$ is $3d$. The upper bound decreases for $d\ge\tau$. At $d=\tau$, a rational comparison using $\sqrt3<1733/1000$ bounds it by $3245/10000$, whose square is strictly less than $1-2/\sqrt5=\tan^2(\pi/10)$. Each triangle therefore subtends less than $\pi/5$, contradicting the total solid angle $4\pi$.

For a book of at most six pages, all active, choose a direction outside all these caps. Every page then admits strict private fits at $v=r$. Return the private points to the original frame and hold them fixed while decreasing $v$ slightly. Continuity preserves strict slack on the private edges, and the shared-edge cosine becomes larger than $u$. Together with the local improvement for at most three active pages, this proves that a five-page book attaining $r$ would need exactly four active pages and one inactive page.

In such a five-page book the inactive page must fail to admit a strict private fit on at least $9/50$ of the endpoint directions at $v=r$, in normalized sphere area. Each cap of height $159/200$ occupies $(1-159/200)/2=41/400$ of the sphere. The four active pages have eight caps in total. Outside their union all four can fit strictly, so a strict fit of the fifth page there would give a common improvement.

For any book of at most six pages, let $F_i(1)$ be the best private height of page $i$ at $W=1$, and let $R$ be the free radius of the book. There are uniform constants $\eta,\gamma,\delta>0$ such that whenever the book has defect $e$ with $|e-e_b|<\delta$ and $\max_i(F_i(1)-u(e))\le\eta$, its radius gap satisfies $r(e)-R\ge\gamma$. Otherwise there would be a sequence of books whose defects tend to $e_b$, whose pinned slacks all tend to zero, and whose radius gaps tend to zero. Pass to a fixed page count and then to a convergent subsequence of gain assignments, which lie in a compact space. The defect is continuous, and the free radius and each best pinned private height are continuous as optima of continuous functions on compact potential spaces. The limit would be an all-active book attaining $r(e_b)$ at defect $e_b$, contradicting the strict fit just proved.

Every book with at most four pages admits a strict improvement at $e_b$. Use the local improvement if any page is inactive and the cap argument if all pages are active. Hence $M_m(e_b)<r(e_b)$ for $1\le m\le4$. The same compactness and continuity give a uniform positive radius gap for these page counts near $e_b$.

*The eight- and nine-page constructions.* In a right-handed imaginary unit basis $(e_0,e_1,e_2)$, take the two integer vector pairs
$$
 (A_1,B_1)=((-216,-905,366),(820,-372,-435)),\qquad
 (A_2,B_2)=((-480,-134,867),(776,-526,348)).
$$
For each pair $(A,B)$, normalize $A$ to $a$ and $(A\cdot A)B-(A\cdot B)A$ to $b$. Both vectors being normalized are nonzero for each pair. Apply each of the four coordinate sign changes of sign product $+1$ to $a,b$ together. For each resulting pair take $I=-a$, $I'=b$, and set
$$
 U=hI+jI',\qquad V=-hI+jI'.
$$
All three coordinates of each $a$ are nonzero, and the squared first coordinates of the two normalized seeds differ, so the eight oriented axes are distinct. A more symmetric construction uses nine pages. For each $m=0,1,2$ and $s=\pm1$, take a cyclically oriented page with $-I=s e_m$ and $I'=e_{m+1}$ (indices modulo three) and the same formula for $U,V$. On the other three, axial pages take $U=V=e_m$.

With the unit centers $P,Q,S,T$ above, give the three spokes from vertex $0$ unit gain and set the gains on $12,23,31$ to $QP^{-1},PS^{-1},ST^{-1}$, respectively. The first two centers recovered from these gains are $PS^{-1},QS^{-1}$. Their mean $KS^{-1}$ determines $S$ and hence recovers $U,V$, so the eight orientations give distinct labelled pages. The two within-pair face cosines are $k=K^2-H^2$. The other two are $-K^2+H^2 U\cdot V$. At the critical angle the eight pages and the cyclically oriented pages have $U\cdot V=-u=d_{\min}$, giving equality on all four faces. The axial pages have $U\cdot V=1$, so their defect is exactly $e_b$ as well.

Set the shared potentials to $x_0=1,x_1=W$, and write the private potentials as $x_2=yP^{-1},x_3=zS^{-1}$. The five private cosines are $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$. At $W=1$, the unit pair $y=j+hJ,z=-j+hJ$, with $J$ a unit imaginary quaternion perpendicular to $U,V$, gives $u$ on all five comparisons. If all five cosines are at least $u$, the pair means $\pm K$ force $\operatorname{Re}y\ge j$ and $\operatorname{Re}z\le-j$, so $y\cdot z\le1-2j^2=u$. For $v=d(1,W)>r$ the shared cosine falls below $u$. The remaining range is $0<v\le r$.

In the inner region $0<v\le v_0=2\arcsin(1/3)$, write $W^{1/2}=\gamma+lt$ and $w=l/\gamma=\tan(v/2)$, where $\gamma=\cos(v/2)$, $l=\sin(v/2)$ and $t$ is a unit imaginary vector. On a critical page put $N=II'$, $\beta=h/j$, and $t=-cI+pI'+qN$, using pages with $c\ge0$. At the critical angle $u=Kj$ and $Hj=K$. After left multiplication by $W^{-1/2}$ and division by $K\gamma$, the pair means are $A+B,A-B$ and their half-differences are $D_1,D_2$. In the $(1,I,I',N)$ coordinates,
$$
\begin{aligned}
 A&=w(p,q,0,c), & B&=(1-\beta wc,0,-\beta wq,\beta wp),\\
 D_1&=(0,\beta+wc,1-wp,-wq), & D_2&=(0,-\beta-wc,1+wp,wq).
\end{aligned}
$$
Set $\mu=-2wp$ and $\alpha=-wq/(\beta+wc)$ and use the weighted centers
$$
 M=(1+\mu)(A+B)+\alpha D_1,\qquad
 M'=(1-\mu)(A-B)-\alpha D_2.
$$
Since $0\le w\le1/\sqrt8$, $\beta>34/25$ and $(2+25/34)^2<8$, we have $|\mu|+|\alpha|\le2w+w/\beta<1$. The four center weights are therefore positive and sum to $2$. If the four center cosines are at least $u$, the scaled weighted average $(y\cdot M+z\cdot M')/2$ is at least $j/\gamma$, with $y,z$ still unit vectors.

Put $A'=(M+M')/2$ and $B'=(M-M')/2$. If $y\cdot z\ge u$, write $(y+z)/2=\sqrt{1-\eta^2}\,x$ and $(y-z)/2=\eta z_0$, where $x,z_0$ are orthonormal and $0\le\eta\le j$. If $\eta=0$, the half-difference vanishes and any unit $z_0$ perpendicular to $x$ can be used. At fixed $\eta$ the largest weighted average is the sum of the two singular values of the matrix with columns $\sqrt{1-\eta^2} A'$ and $\eta B'$. Its square is
$$
 (1-\eta^2)|A'|^2+\eta^2|B'|^2+2\eta\sqrt{1-\eta^2}\,|A'\wedge B'|.
$$
If $|B'|>|A'|$, this expression increases on $[0,j]$, since $j^2<1/2$. Evaluate it at $\eta=j$ and divide by $j^2$ to compare the resulting bound with the threshold $1/\gamma^2=1+w^2$.

Put $P_2=p^2$, $Q_2=q^2$, $D=\beta+wc$, and define
$$
\begin{aligned}
 F&=2\beta+1/D, & L&=-2\beta P_2+Q_2/D, & E&=-1+2\beta wc,\\
 Z&=\beta-2wc, & J_0&=\beta+1/D, & N_0&=c+wL,\qquad b=-\beta c-2wP_2.
\end{aligned}
$$
Then $A'=w a_0$ and $B'=1+w b_0$, where $1$ is the real unit vector and
$$
 a_0=(pE,0,wpqF,N_0),\qquad b_0=(b,-2wpq,-qJ_0,pZ).
$$
For $R=(1+4P_2-|b_0|^2-\beta^2|a_0|^2)/(2\beta)$, the threshold minus the bound is exactly
$$
 2\beta w\big(c+wR-|a_0\wedge B'|\big).
$$
The $(1,N)$ wedge component is $-c+wU_0$, with $U_0=P_2EZ-L-cb-wLb$. Each of the other five components has a factor $w$. Let $M_2$ be the sum of their squares after division by that factor. For $w>0$,
$$
 \frac{(c+wR)^2-|a_0\wedge B'|^2}{w}
 =G:=2c(R+U_0)+w(R^2-U_0^2-M_2).
$$
The three checks are $c+wR>0$, $G>0$, and $(1+wb)^2-w^2|a_0|^2>0$, which suffices for $|B'|>|A'|$. The continuous expressions define all three checks at $w=0$.

The eight pages are closed under coordinate sign changes with sign product $+1$. Rotating the direction and the pages together makes the first two coordinates nonnegative, with either sign for the third. Divide by the largest coordinate magnitude to obtain six charts $X=(1,s,\pm t_0),(s,1,\pm t_0),(s,t_0,\pm1)$, with $s,t_0\in[0,1]$ and $t=X/|X|$. Each chart is paired with $0\le w\le1/\sqrt8$. Since $|X|\ge1$, the normalization is defined throughout. Use $c=a\cdot t,\ p=b\cdot t,\ q^2=((a\times b)\cdot t)^2$ on each box. The frame has $N=-a\times b$, and the checks depend only on $p^2,q^2$. Interval endpoints are rounded outward in units of $10^{-14}$. Both closed halves of each split are kept, and every terminal box has one page giving strictly positive lower bounds for $c$ and all three checks.

For the nine-page construction, order the absolute coordinates of $t$ as $C\ge A_0\ge B_0$. If they decrease along the coordinate cycle, use $(c,|p|,|q|)=(C,A_0,B_0)$. In the reverse order, either $(C,B_0,A_0)$ or $(A_0,C,B_0)$ may pass the checks. The function `critical_book_cover` covers the domain in $(C,B_0^2,w)$ with $A_0^2=1-C^2-B_0^2$, keeping both closed halves of every split. A box is discarded only if it contains no feasible coordinates. In every other terminal box a selected page passes all three strict checks. The two cyclic orders require visits to $9273$ and $12717$ boxes, respectively. Both constructions use `critical_weighted_margins` for the three checks. [Interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

The strict interval bounds on the finite closed cover give uniform positive margins. Dividing the difference of squares by $(c+wR)+|a_0\wedge B'|$ bounds the gap between the threshold and the squared upper bound below by a positive multiple of $w^2$. Restoring the $K\gamma$ units and taking square roots leaves a gap of the same order between $u$ and the upper bound on the weighted average. If the five cosines were all at least $u-\rho w^2$, the weighted average's required value would drop by only $\rho w^2$ in the original cosine units. The upper limit on $\eta$ would increase by $O(\rho w^2)$. The maximum weighted average is uniformly Lipschitz in $\eta$ near $j$ because the coefficients $\sqrt{1-\eta^2},\eta$ have bounded derivatives there and both vectors have bounded norms. A sufficiently small fixed $\rho>0$ leaves a strict gap. Thus the selected page's best private height is at most $u-\rho w^2$.

On the outer annulus $v_0\le v\le r$, the real parts of $QP^{-1}W$ and $TS^{-1}W$ give the two center-pair cosines $k\cos v+\sin e_b\sin v\,t\cdot U$ and $k\cos v-\sin e_b\sin v\,t\cdot V$. The smaller squared norm of the two unweighted means is therefore $(1+k\cos v-\sin e_b\sin v\,g)/2$, where $g=\max(-t\cdot U,t\cdot V)$. This is $hc+j|p|$ on a critical page and $|t\cdot U|$ on an axial page. If
$$
 g>f(v):=\frac{1-2u^2+k\cos v}{\sin e_b\sin v},
$$
the smaller mean norm is below $u$. At $v=r$ on a critical page with $c=1$, we have $\gamma=h,l=j$. Both means have zero real part and imaginary part $uN$, giving $f(r)=h$. Using the rational root bracket $0.300896<u<0.300897$ for the critical cubic, the certificate checks $f(v_0)<0.8064<0.8065<h$. The sign of $f'$ is the sign of the increasing function $-k-(1-2u^2)\cos v$, so $f(v)\le h$ throughout the closed annulus.

The eight-page construction uses the same six direction charts on the outer annulus. Each box now has just the two direction coordinates, and at every terminal box one page gives a strictly positive interval lower bound for $g-h$. Together with the inner weighted estimate, this makes at least one page's private height strictly lower than $u$ for every $0<v\le r$. Run both covers from the experiment repository root with the following command.

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py

In every direction the largest of the nine responses exceeds $h$. If the largest absolute coordinate $C$ exceeds $h$, the corresponding axial page suffices. Otherwise let $a,b_*$ be the forward and backward coordinate magnitudes in the cycle from that coordinate. If both cyclic responses $hC+ja$ and $hb_*+jC$ were at most $h$, then
$$
 1=C^2+a^2+b_*^2\le C^2+\beta^2(1-C)^2+(1-C/\beta)^2<1 .
$$
The last quadratic is convex on $[1/\sqrt3,h]$. At the left endpoint $\beta<1/(\sqrt3-1)$ makes the square roots of the last two terms smaller than $1/\sqrt3$. At the right endpoint the certificate's rational bounds give $h^2+\beta^2(1-h)^2+(1-j)^2<1$. Thus the private exclusion is strict even at $v=r$, with a uniform margin by compactness.

*The unshifted books on either side of the transition.* Keep the eight and nine page orientations fixed and update $K,H,u,h,j$ with $e$. On the critical-page orientations take $D=h,E=j$ on the right, so $d=-u\ge d_{\min}$. On the left take $d=d_{\min}$, $D=\sqrt{(1-d)/2}$ and $E=\sqrt{(1+d)/2}$. The three axial pages keep $U=V$. The within-pair face cosines are $k$, and the cross-face cosines are at least $k$. Each book has exact defect $e$ and best private height $u$ at $W=1$.

At $w=0$ the inner covers above select critical-page orientations with $c$ bounded below by a positive constant. On their closed sets of directions the certified quadratic loss gives strictly negative quadratic coefficient for the $J=+N$ branch, whose first derivative vanishes at $e_b$. The $J=-N$ branch has strictly negative first derivative there. Smoothness preserves these bounds on neighborhoods of the selected sets, uniformly for small displacements and nearby parameters. With $v=d(1,W)$, the $J=+N$ branch on the right still has zero first derivative since $hE=jD$. Both branches thus lie strictly below $u$ for small $v>0$. On the left the $J=+N$ slope is $O(\delta)$, so the excess of this branch is at most $C\delta v-\eta v^2\le C'\delta^2$ for a fixed $\eta>0$. The other branch is at most $u$. Away from $v=0$ the strict critical exclusion persists by compactness up to the moving endpoint $v=r(e)$. For $v>r(e)$ the shared cosine is below $u$. This proves right-side attainment and the $O(\delta^2)$ radius-gap bound for the unshifted eight- and nine-page books.

*Eight pages below the transition.* Keep the four orientations from the first seed unshifted and assign the four from the second seed a shift $s=A\delta^2$, with a fixed $A>0$ chosen below. In a page's own frame $(I,I',N)$ let $s_i$ be its assigned shift, either $0$ or $s$, and put
$$
 a=K-s_i/8,\quad b=\sqrt{1-a^2},\quad d=\frac{k+a^2}{1-a^2},
 \qquad D=\sqrt{\frac{1-d}{2}},\quad E=\sqrt{\frac{1+d}{2}}.
$$
Use $U=DI+EI'$, $V=-DI+EI'$ and the centers
$$
 P=a+bU,\quad Q=\exp(s_i I)(a-bU),\quad
 S=-a+bV,\quad T=\exp(s_i I)(-a-bV).
$$
These are unit quaternions since $a\in(0,1)$ and $d\in(-1,1)$ near the critical parameters. Give each page unit spokes and gains $g_{12}=QP^{-1}$, $g_{23}=PS^{-1}$, $g_{31}=ST^{-1}$, with inverse gains on the reverse edges and unit diagonal. The private vertices $2,3$ are separate for each page. In the common basis $e_0e_1=e_2$, the corresponding matrices are obtained by sending $q=q_{\rm re}+q_0e_0+q_1e_1+q_2e_2$ to
$$
 \begin{pmatrix}q_{\rm re}+\mathrm i q_0&q_1+\mathrm i q_2\\
 -q_1+\mathrm i q_2&q_{\rm re}-\mathrm i q_0\end{pmatrix}.
$$
This map preserves multiplication and takes unit quaternions to $\mathrm{SU}(2)$.

The four face cosines are $P\cdot Q$, $P\cdot S$, $S\cdot T$ and $Q\cdot T$, the last coming from the product $QT^{-1}$. The two cross-face cosines satisfy $Q\cdot T=P\cdot S=-a^2+b^2d=k$. The other two both equal
$$
 (2a^2-1)\cos s_i+2abD\sin s_i .
$$
The signs agree because $U\cdot I=D$ and $V\cdot I=-D$ enter the two squared factors $(a-bU)^2$ and $(-a-bV)^2$ with opposite signs. The derivative of this cosine in $s_i$ at $(e_b,0)$ is $2K(Hh-1/4)>1/4$. Indeed $Hj=K$, $h>j$ and $K>1/2$ there, the last inequality following from $K^2=(1-u_b)/(3-u_b)$ and $u_b<1/3$. Thus both within-pair face cosines are at least $k+s_i/4$ for small $s_i\ge0$ and nearby $e$, and every page has defect exactly $e$.

Take the same $W=\exp X$ on all pages, set $x_0=1,x_1=W$ and put $x_2=yP^{-1},x_3=zS^{-1}$ on each page. The five private cosines are $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$. Write $F_i(W)$ for the maximum of their minimum over unit $y,z$ on page $i$. The radius $R_{\rm sh}(e)$ of the displayed book satisfies
$$
 \cos R_{\rm sh}(e)=\max_W\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\}.
$$
Each page can choose its private pair independently at the chosen $W$. Near $1$ its moving centers are those of the reference page with opposed means $\pm a$ evaluated at $X_i'=\log(\exp X\exp(s_i I))$. Integrating the mixed derivative of this smooth logarithm and using its exact values on $X=0$ and $s_i=0$ gives $X_i'=X+s_i I+O(s_i|X|)$. In particular the perturbation is $O(s_i)$, and the direction changes by $O(s_i/|X|)$ when $|X|$ is a sufficiently large multiple of $s_i$.

Let $u_a=u(a)$ solve $1-2(u_a/a)^2=u_a$ and put $j_a=u_a/a$, $h_a=\sqrt{1-j_a^2}$. The reference page at $X_i'=0$ has best height $u_a$. The mean projections at that height force $\operatorname{Re}y\ge j_a$ and $\operatorname{Re}z\le-j_a$. Equality in the mutual bound $y\cdot z\le1-2j_a^2$ then forces $y=j_a+h_a J$, $z=-j_a+h_a J$, with $J=\pm N$ by the four center equalities. Implicit differentiation gives
$$
 \frac{d u_a}{da}=\frac{4u_a^2}{a(a^2+4u_a)}>0.
$$
In particular $u=u(K)$ and $u_a\le u-\alpha s_i$ for a fixed $\alpha>0$ near the critical parameters.

The two reference branches $F_\pm$ are smooth in the parameters and in $X_i'$. At either pinned pair the four center derivatives in the private variables are independent, since each pair of centers and its private point are linearly independent. The five equalities to a common height have full rank in the private variables and height. Their stationary multipliers are proportional to $(j_a/a,j_a/a,j_a/a,j_a/a,1)$ because the mutual derivative is $-j_a/a$ times the sum of the four center derivatives. The weighted cosine sum at $X_i'=0$ is $1+2j_a^2-\|y-z-2j_a\|^2/2$. On the tangent space to the five equalities the height derivative is zero by the multiplier relation. Any null Hessian direction must have $\dot y=\dot z$ perpendicular to $1,U,V,N$, and is zero. The stationary equations are therefore nondegenerate even at zero directional slope. Compactness sends nearby maximizing pairs to the two pinned pairs, and rank and strict positivity of the limiting multipliers force all five constraints to be active near them. Consequently $F_i(W)=\max(F_+,F_-)$ at the reference argument $X_i'$.

Write $v'=|X_i'|$, $t'=X_i'/v'$ and $c'=-t'\cdot I$ when $v'>0$. The two slopes in $v'$ at zero are $\lambda_+c'$ and $-\lambda_-c'$, with
$$
 \lambda_+=\frac{2b(h_aE-j_a D)}{4+a/j_a},\qquad
 \lambda_-=\frac{2b(j_aD+h_aE)}{4+a/j_a}.
$$
Indeed the moving centers contribute $b\{j_a(U-V)\cdot t'-h_aJ\cdot[t'\times(U+V)]\}$ to the sum of the first four derivatives. The mutual derivative relation divides this sum by $4+a/j_a$ to give the common slope. At $(e_b,0)$, $\lambda_+=0$ and $\lambda_->0$. Thus $|\lambda_+|\le C(\delta+s_i)$, $\lambda_-$ is uniformly positive, and the Taylor remainders are bounded in absolute value by $Cv'^2$.

Each four-page orbit supplies a direction with $c=-t\cdot I>1/20$ for every unit $t$. In fact the four sign vectors are the vertices of a regular tetrahedron of inradius $1/\sqrt3$. Rescaling their coordinates by the signed components of $A_i/|A_i|$ gives the four vectors $-I$. Their convex hull contains the ball of radius $\min_j|A_{i,j}|/(\sqrt3|A_i|)>1/20$, by $400\min_j A_{i,j}^2>3|A_i|^2$ for both seeds. The eight critical cover sets of directions also supply a uniform positive $c$ margin and, by the certified quadratic loss above, a uniform negative quadratic coefficient for $F_+$. Smoothness extends both strict bounds to fixed neighborhoods of those sets. For a direction in the extended set of a page, and small $v'$, we therefore have
$$
 F_+\le u_a+C(\delta+s_i)v'-\eta v'^2
$$
for fixed $C,\eta>0$. The $F_-$ branch is at most $u_a$ for small $v'$ whenever the direction is in an extended set or $c'\ge1/40$. All constants are uniform over the pages.

Choose a fixed small $v_*>0$ so these estimates hold for $v'\le2v_*$. Let $L$ be a large fixed constant, so $v\ge Ls$ implies $v/2\le v'\le2v$ and changes the direction by less than $1/40$. Fix $B$ sufficiently large in terms of $C,\eta$, then fix $A$ sufficiently large in terms of $B,C,\alpha$. Take $\delta>0$ small enough that $Ls<B\delta<v_*$ and $s\le\delta$. To bound the height of the whole book, it suffices to find one page at each displacement.

- For $0<v\le Ls$ choose a page from the unshifted orbit with $c>1/20$. Its $F_-$ branch is at most $u$. Its $F_+$ branch is at most $u+C\delta v+Cv^2=u+O(\delta^3)$. At $v=0$ any unshifted page has height $u$.
- For $Ls\le v\le B\delta$ choose a shifted page with $c>1/20$. Then $c'>1/40$. The $F_-$ branch is at most $u_a$, and the $F_+$ branch is at most $u-\alpha s+C'(B+B^2)\delta^2\le u$ for the chosen large $A$, with $C'$ independent of $A,B$.
- For $B\delta\le v\le v_*$ choose a page from the critical cover at the direction of $X$. The drift $O(s/v)$ tends uniformly to zero, so the reference direction stays in the extended set. With $v'\ge v/2$ and $s_i\le\delta$, large $B$ gives $C(\delta+s_i)\le\eta v'/2$. Both branches are at most $u_a\le u$.
- For $v_*\le v\le r(e)$ the strict critical private exclusion persists by compactness, since all eight pages converge to the critical book. For $v>r(e)$ the shared edge itself has cosine below $u$.

It follows that $\cos R_{\rm sh}(e)\le u+O(\delta^3)$. Since $\arccos$ has derivative bounded above and below in magnitude near $u_b$, $r(e)-R_{\rm sh}(e)=O(\delta^3)$. Maximizing the free radius over books yields the claimed upper bound for $r(e)-M_8(e)$. Strict positivity follows from finite-book nonattainment below $e_b$.

*The cubic order for this family.* Set the common $X=(s/20)e_0$. For each shifted page, $X_i'\cdot I\ge19s/20-O(s^2)$. Let $u'_b$ be the derivative of $u(a)$ at $a=K(e_b)$ and let $\lambda_-^b$ be the critical value of $\lambda_-$. At the critical parameters $u'_b=4j^2/(K+4j)$ and $\lambda_-^b=4Hj^2h/(K+4j)$ by $Hj=K$, so $\lambda_-^b/u'_b=Hh>1/2$. The shifted $F_-$ branch at this endpoint is at least
$$
 u+s\left(\tfrac{19}{20}\lambda_-^b-\tfrac18 u'_b\right)-O(\delta s+s^2),
$$
which exceeds $u$ by a positive multiple of $s$.

On the unshifted orbit the direction $t=e_0$ has $|c|=216/|A_1|>0$ for every page. For $c>0$ use the $F_+$ branch. There $(hE-jD)(hE+jD)=(d_{\min}+u)/2$, and the derivative of $d_{\min}+u$ in $e$ at the crossing is strictly negative. Indeed $d_{\min}$ increases strictly in $k$ with derivative $4/(1-k)^2$, $u$ increases in $K$ by the pinned-height derivative, and both $k,K$ decrease with $e$. Thus $\lambda_+$ is bounded below by a positive multiple of $\delta$ on the left. For $c<0$ use $F_-$, whose gain is linear in $v=s/20$. In both cases the $O(s^2)$ remainders are smaller than the gain, and each page has height at least $u+c_1\delta s$ for some $c_1>0$. The shared cosine $\cos(s/20)$ also exceeds $u+c_1\delta s$ for small $\delta$, since $u_b<1$. Combining the private pairs at this same $W$ gives $\cos R_{\rm sh}(e)\ge u+c_2\delta^3$ with $c_2>0$. Hence $r(e)-R_{\rm sh}(e)=\Omega(\delta^3)$ for the displayed shifted family.

For each fixed page count $m$, the optimized deficit below the critical defect $e_b$ obeys $r(e)-M_m(e)\ge c_m\delta^{\lceil m/2\rceil}$ for sufficiently small $\delta=e_b-e>0$. The lower bound is cubic for seven pages and quartic for nine. The shifted eight-page construction, the quantitative upper bound for eight pages and the nine-page construction together give $3\le p_8\le11/3$ and $p_9=4$. The exact eight-page exponent and the leading coefficients for eight and nine pages remain open. So do attainment with five, six or seven pages at or just above $e_b$ and the equality $N(e_b)=N_+$. [The optimized eight- and nine-page deficits](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent) [The quantitative bound for eight pages](appendix-e-s08-s01-s18-s06-eight-page-upper-gap.md#sec-appe-round-k4-eight-page-upper-gap)

**The largest triangle defect.** Put $\Delta=\pi-e$. Near $e=\pi$ the number $N(e)$ of pages needed to attain the sharp pinned radius of Section E.8.1.16.2 obeys

$$
 N(\pi-\Delta)=\Theta(\Delta^{-3})\qquad(\Delta\downarrow0).
$$

At $\Delta=0$, every finite book admits a fit strictly below $\pi/2$, and $\pi/2-M_m(\pi)=\Theta(m^{-1/3})$.

First, every $m$-page book has a fit of radius at most $\pi/2-a m^{-1/3}$ for a universal $a>0$. For each page exclude balls of radius $\eta$ about the two values $W=-pQ^{-1},-sT^{-1}$ on the unit three-sphere, using the center pairs $(p,WQ),(s,WT)$. Each ball has volume at most $C\eta^3$. Choosing $\eta=c_0m^{-1/3}$ with small fixed $c_0$ leaves a common potential $W$ in the ball $d(1,W)<\pi/4$. The two center-pair distances on each page are at most $\pi-\eta$, so both half-sum norms are at least $K'=\sin(\eta/2)$. The common-perpendicular construction of Section E.8.1.16.2 gives all five private cosines at least $K'/2$, since $1-2(1/2)^2\ge K'/2$. The shared edge also satisfies this bound. Conversely, take an angular $\eta$-net of the closed hemisphere $d(1,W)\le\pi/2$, including $1$. An $\eta$-net of size $O(\eta^{-3})$ exists by disjoint-ball packing in the three-sphere. For each net point $W'$ use $p=s=T=1$, $Q=-(W')^{-1}$. The page at $W'=1$ has defect $\pi$. For any common endpoint in the hemisphere, some first center pair is at distance at least $\pi-\eta$, forcing radius at least $(\pi-\eta)/2$. Outside the hemisphere the common edge already costs more. This proves the endpoint assertion.

For positive $\Delta$ let $K=\cos(e/2)=\sin(\Delta/2)$, $H=\sin(e/2)$, and $r=\arccos u$ with $1-2(u/K)^2=u$. Then $u/\Delta\to1/(2\sqrt2)$ and $\pi/2-r\sim\Delta/(2\sqrt2)$. Combining this with the universal finite-page bound shows $N(e)\ge c\Delta^{-3}$.

To attain $r$ take $d=d_{\min}$ in the critical-angle construction, so $E=K/H$ and $D=\sqrt{1-E^2}$ for small $\Delta$. For $0<v\le\Delta/2$ orient the page by $W^{1/2}=\gamma-lI$. Here $l\le\Delta/4$ and $K/\Delta\to1/2$, giving $B=\gamma K-lHD\ge\Delta/5$ uniformly for small $\Delta$, while $A=lHE=O(\Delta^2)$. Thus $B/A>j/h$ and the mean projection bound is $\gamma u-lH(Dj-Eh)\le u-l/2$, since $Dj-Eh\to1/\sqrt2$. A fixed sufficiently fine direction net preserves the deficit and excludes every $0<v\le\Delta/2$.

On the annulus $\Delta/2\le v\le r$ take a net of mesh $\Delta/20$ in the three-sphere, with centers in the annulus. At a net point $W'=\exp(T_0v')$ use $p=s=T=1$ and $Q=\exp(T_0\min(e,\pi-v'))$. All four face defects are at most $e$. The first pair has distance $\min(e+v',\pi)\ge\pi-\Delta/2$, and at any point in its net ball this distance is at least $\pi-11\Delta/20$. Half that bound exceeds $r$ for all small $\Delta$, since $11/40<1/(2\sqrt2)$. The annular net has $O(\Delta^{-3})$ points. The near-identity pages ensure exact defect $e$ and force radius $r$ at $W=1$. Endpoints with $v>r$ are excluded by the shared edge. This establishes the upper bound on $N(e)$.

**How much a finite book gains by moving its shared endpoint.** There is an absolute $c>0$ such that $\alpha-C_m\ge c/m$ for all $m\ge1$. Write $E$ for the book defect and $e$ for a single page defect. With $x_0=1$, choose the shared potential $W=\exp(v)$ from the ball $|v|\le r$ in imaginary three-space. A page has centers $p=B$, $Q=AB$, $s=1$, $T=C^{-1}$. Its private vertex potentials $yB^{-1},z$ give five cosines

$$
 y\cdot p,\qquad y\cdot WQ,\qquad z\cdot s,\qquad z\cdot WT,\qquad y\cdot z .
$$

Let $M(v)$ be the largest achievable minimum of these five cosines over unit $y,z$. Near a quarter-turn page we will bound the volume of offsets for which $M(v)<\cos(\alpha e-r^2)$. All constants below are independent of the page, its axis and the page count.

Put $k=\cos e$, $D_1=p+T$, $D_2=s+Q$, $L=D_1+D_2$, and $\Delta^2=|D_1|^2+|D_2|^2$. The four adjacent inner products of $(p,Q,T,s)$ are the face cosines. Their sum $H=D_1\cdot D_2$ is at least $4k$, so

$$
 \Delta^2\le |L|^2-8k,\qquad 16k\le |L|^2 .
$$

In a fixed small neighborhood of the quarter-turn family take $I=\operatorname{Im}p/|\operatorname{Im}p|$ and let $P$ project onto $\operatorname{span}_{\mathbb R}(1,I)^\perp$. Each face cosine lies in $[k,H-3k]$, with $|H|\le\Delta^2/2$. In particular $|p-I|=O(|k|+\Delta^2)$ by the bound on $p\cdot s$. Also $p\cdot D_2$ and $s\cdot D_1$ are sums of two face cosines, while $p\cdot D_1=|D_1|^2/2$ and $s\cdot D_2=|D_2|^2/2$. Thus $(1-P)D_i=O(|k|+\Delta^2)$. The centers $(p,Q,s,T)$ differ from $(I,-1,1,-I)$ by $O(|k|+\Delta)$.

Write $\beta=\sqrt{1-2q^2}$ and take any unit vector $J$ in the range of $P$. At the reference centers the pinned pair $y_0=q(I-1)+\beta J$, $z_0=-q(I-1)+\beta J$ has all five cosines equal to $q$. Moving the centers to $(p,WQ,s,WT)$ changes the first four cosines at this fixed pair by $d_1,\ldots,d_4$. Put $h=(\sum_i d_i)/(4+1/(2q))$. Tangent increments $Y,Z$ at $y_0,z_0$ can give the first four reference cosines any prescribed linear increments $t_i$. Simply set $Y_I=t_1$, $Y_0=-t_2$, $Z_0=t_3$, $Z_I=-t_4$ in the coordinates along $I,1$, and use their $J$ components to impose tangency. Their norms are $O(\max|t_i|)$. The fifth increment is then $Y\cdot(z_0-y_0)+(y_0-z_0)\cdot Z=-2q\sum_i t_i$. Taking $t_i=h-d_i$ makes the total first-order increment $h$ in all five cosines. Normalizing $y_0+Y,z_0+Z$ and comparing with the moved centers costs $O((|k|+\Delta+r)^2)$ in each cosine.

Let $L(v)=p+s+W(Q+T)$, so $L(0)=L$. The $J$ component in $\sum_i d_i$ is $\beta J\cdot L(v)$. The other component is $q(I-1)$ dotted with the change in the first pair sum minus the change in the second. At $v=0$ that difference is $2(p-I)+D_2-D_1$, whose in-plane part is $O(|k|+\Delta^2)$. The additional term is $(W-1)(Q-T)$. Since $Q-T=I-1+O(|k|+\Delta)$ and $(I-1)\cdot((W-1)(I-1))=2(\operatorname{Re}W-1)=O(r^2)$, choosing $J$ in the direction of $PL(v)$ (arbitrarily if it vanishes) yields

$$
 M(v)\ge q+\gamma |PL(v)|-C(|k|+\Delta^2+r^2),\qquad
 \gamma=\frac{\beta}{4+1/(2q)}>0 .
$$

A second bound controls negative $k$. For two center pairs with half-sum lengths $a,b>0$, unit midpoints $n_1,n_2$, and half-differences $U_1,U_2$, choose a unit $j$ perpendicular to $U_1,U_2,n_1-n_2$, with $\sigma=j\cdot n_i\ge0$. For target $u\le\min(a,b)$ set $\lambda=u/a$ and $y=\lambda n_1+(\sqrt{1-\lambda^2(1-\sigma^2)}-\lambda\sigma)j$, and similarly take $z$ with $\lambda=u/b$ and $n_2$. For $u\ge0$ the four center cosines are at least $u$, and $d(y,j)\le\arcsin(u/a)$, $d(z,j)\le\arcsin(u/b)$. Here

$$
 a^2=(1+\operatorname{Re}(WA))/2,\qquad b^2=(1+\operatorname{Re}(WT))/2 .
$$

Set $K^2=(1+k)/2$ and take the positive root $u=u(k)$ of $4u^2+(1+k)u-(1+k)=0$, so $2\arcsin(u/K)=\arccos u$. The two squared half-sum lengths are bounded below by $K^2+\ell_1,K^2+\ell_2$, with $\ell_1=\operatorname{Re}((W-1)A)/2$, $\ell_2=\operatorname{Re}((W-1)T)/2$. Both are $O(r)$ in absolute value, and their sum is $O(r(|k|+\Delta))$ since $A=Qp^{-1}=I+O(|k|+\Delta)$ and $T=-I+O(|k|+\Delta)$. The decreasing function $x\mapsto\arcsin(u/\sqrt{x})$ has uniformly bounded first two derivatives near $K^2$, as $K^2\to1/2$ and $u\to q$. Expanding at $K^2$ and applying the triangle inequality through $j$ gives

$$
 M(v)\ge u(k)-C\big(r^2+r(|k|+\Delta)\big).
$$

At $k=0$ both $u(k)$ and $\cos(\alpha\arccos k)$ equal $q$. Their derivatives there are $(1-q)/(8q+1)<1/3$ and $\alpha\sqrt{1-q^2}>1/2$, respectively. Thus for $k<0$ near zero we have $u(k)-\cos(\alpha e)\ge c_0|k|$ for some $c_0>0$.

Now suppose $M(v)<\cos(\alpha e-r^2)$ at some $|v|\le r$. The first bound gives $|PL(v)|=O(|k|+\Delta^2+r^2)$, since the target differs from $q$ by $O(|k|+r^2)$. Using $L(v)-L=O(r)$ and the in-plane estimate gives $|L|\le C(|k|+\Delta^2+r)$. For $k\ge0$ the face inequalities imply $\Delta^2\le|L|^2$ and $k\le|L|^2/16$. Shrink the fixed neighborhood so that the quadratic term in the bound for $|L|$ can be absorbed. Then $|L|=O(r)$, $k=O(r^2)$ and $\Delta=O(r)$. For $k<0$ use instead $\Delta^2\le |L|^2+8|k|$ to obtain $|L|=O(|k|+r)$ and $\Delta^2=O(|k|+r^2)$. The second bound gives $c_0|k|\le C(r^2+r(|k|+\Delta))$. Absorbing $Cr|k|$ and using $r\sqrt{|k|}\le\varepsilon|k|+r^2/(4\varepsilon)$ with fixed small $\varepsilon$ again gives $|k|=O(r^2)$ and $\Delta=O(r)$.

If the page misses the target anywhere, it therefore has $|k|=O(r^2)$ and $\Delta=O(r)$, and at every offset missing the target $PL(v)=O(r^2)$. Since $W=1+v+O(r^2)$ and $Q+T=-(1+I)+O(r)$, we have $PL(v)=PL-(Pv)(1+I)+O(r^2)$. Right multiplication by $1+I$ preserves the transverse plane and multiplies lengths by $\sqrt2$. All failing offsets therefore have transverse projection within $Cr^2$ of the single point $(PL)(1+I)^{-1}$. Their volume in the three-dimensional ball is at most $2r\,\pi(Cr^2)^2$, a fraction at most $C' r^2$ of the whole.

Outside this neighborhood the pinned bound improves uniformly to $R_f\le(\alpha-\eta)e$ for some $0<\eta<\alpha$. Indeed the quarter turns are the only positive-defect equality cases, and normalized gains with defect bounded away from zero form a compact set. Near zero the pinned midpoint bound gives $\limsup R_f/e\le2/3<\alpha$. If all pages lie outside the neighborhood, pinning already gains $\eta$ in the coefficient. Otherwise $E$ has a fixed positive lower bound. Take $r=\rho/\sqrt m$ with fixed $\rho>0$ small enough that $m C'r^2<1$. The union of the failing sets leaves an offset meeting the target on every page in the neighborhood. Other pages cost at most $R_f+r$ when their shared endpoint moves, and their initial margin $\alpha E-R_f\ge\eta E$ covers $r+r^2$ for sufficiently small $\rho$. The shared edge itself costs at most $r\le\alpha E-r^2$. Combining the private fits gives $R\le\alpha E-r^2$. As $E\le\pi$, we may take $c=\min\{\eta,\rho^2/\pi\}$ in the asserted bound for every finite book.

For the lower bound as the page count grows, take quarter-turn pages whose axis lines form a $\theta$-net in the real projective plane. For a fixed endpoint $w=x_1$ let $v=d(1,w)$, the error on the shared edge. Suppose $v<r_p$. First consider $w'=\cos v\pm I\sin v$ aligned with a page axis. The sums of the two center pairs are $I-w'$ and $1-w'I$, and they point in opposite directions since $\cos v>0$. The norms $a,b$ of the half-sums have squares $(1\mp\sin v)/2,(1\pm\sin v)/2$, so $a^2+b^2=1$ and $2ab=c=\cos v$. If all five private edge cosines are at least $u>0$, then the projections of $y,z$ onto those opposite directions are respectively at least $u/a,u/b$. By decomposing along their common line and bounding the transverse inner product,

$$
 u+\frac{u^2}{ab}\le
 \sqrt{1-u^2/a^2}\sqrt{1-u^2/b^2},\qquad
 F(u,c):=4u^2+4cu^3-c^2(1-u^2)\le0 .
$$

The second inequality follows by squaring. Now $F(q,1)=0$, and $F(q,c)=(1-c)[(1-q^2)(1+c)-4q^3]\ge(1-c)/2$ since $q<2/5$. As $F$ increases in positive $u$, we have $u\le q$. On $0\le u\le q$ its derivative is at most $10q+12q^2<6$. Hence $q-u\ge(1-c)/12\ge\sin^2v/24$. The derivative of $\arccos$ has magnitude at least $1$, so the radius required at $w'$ is at least $r_p+\sin^2v/24$. A nonpositive cosine also gives this bound since $\pi/2-r_p=\arcsin q>1/24$.

Choose a page and sign making its oriented axis differ from that of $w$ by an angle $\phi\le\theta$ (at $v=0$ choose any page). The corresponding $w'$ has $d(w,w')=2\arcsin(\sin v\sin(\phi/2))\le\sin v\,\theta$, by convexity of $\arcsin$. In the two center pairs only $-w,-wI$ change. The triangle inequality therefore bounds the conditional radius at $w$ below by $r_p+\sin^2v/24-\theta\sin v\ge r_p-6\theta^2$. This also holds when $v\ge r_p$ by the shared edge.

A maximal $\theta$-separated set of lines is a $\theta$-net. Its projective disks of radius $\theta/2$ have disjoint interiors, each of area $2\pi(1-\cos(\theta/2))$ in a projective plane of area $2\pi$. Thus for $m\ge4$ we may use $\theta=2\arccos(1-1/m)<\pi/2$ and at most $m$ pages, duplicating a page to reach $m$. Since $e=\pi/2$,

$$
 0<\alpha-C_m\le\frac{48}{\pi}\arccos^2(1-1/m)=O(m^{-1}).
$$

Thus arbitrarily many finite pages force the pinned coefficient as a uniform bound. If countably many pages are allowed, one assignment with dense axis lines has radius exactly $r_p$, by the same comparison with arbitrarily close axes and the pinned upper bound.

**How many pages attain the pinned radius?** For $0<e<\pi/2$, let $N(e)$ be the least number of pages whose free fitting radius attains the maximum pinned radius at defect $e$. This number is finite at every acute defect. As $e\uparrow\pi/2$,

$$
N(e)=\Theta\bigl((\cos e)^{-1/2}\bigr).
$$

In the collapsed range $0<e\le e_0$ the target is $2e/3$. For $e\le\pi/4$ two pages suffice. On the compact interval $[\pi/4,e_0]$, use the four tetrahedral axes above for $0<v\le\delta$, where $v$ is the angle of the common potential $W=\exp(Tv)$. The path cosine is at most $\cos v\cos(2e)-\sin v\sin(2e)/3<\cos(2e)$ for some uniform $\delta>0$, since $\sin(2e)$ has a positive minimum on this interval. For $\delta\le v\le 2e/3$, take an additional collapsed page with axis $T$ and defect $e'=\min(e,(\pi-v)/2)$. Its three-edge path has endpoint distance $\min(2e+v,\pi)>2e$. Keep its axis and the ratio $e'/e$ fixed as the parameters vary. The inequality remains strict in a neighborhood of $(e,v,T)$, so compactness selects finitely many axes and ratios covering this whole range. Including the original full-defect pages ensures the book has defect $e$. Thus $N(e)$ is bounded on the entire collapsed range.

In the square range $e_0\le e<\pi/2$ use conjugates of the square above. Put $c=\sqrt{\cos e}$, $b=\sqrt{(1-c^2)/2}$, $r=r_\square(e)=2\arccos h$, $j=\sqrt{1-h^2}$ and $u=\cos r=ch+bj$. At $c=0$ this equation gives $4u^2+u-1=0$, hence $u=q$. The derivative of $2h^2-1-ch-b\sqrt{1-h^2}$ in $h$ is positive. At $c=0$ its derivative in $c$ is $-h<0$, so $u-q\asymp c$ as $c\downarrow0$. In fact $u>q$ throughout the interval. At the root for $c=0$, the new right side increases since $1/\sqrt2-b\le c^2/\sqrt2$ and $h>j$. Thus $\alpha-r/e=O(c)$ at the endpoint. The uniform deficit $\alpha-C_m\ge c_1/m$ proved above gives $N(e)\ge c_2/c$ for small $c$.

Write the common potential $W=\exp(Tv)$ with unit imaginary $T$. Only $0<v\le r$ needs to be excluded from a fit of radius smaller than $r$. Let $l=\sin(v/2)$, $\gamma=\cos(v/2)$ and $l_*=c/\sqrt{b^2+c^2}$. By rotating a page we may assign any coordinates $(X,F,Y)$ of norm $l$ to its imaginary half-angle vector. First take $X=Y=0,F=l$ for $l\le l_*$. The two means are $A\pm BI$ with $A=c\gamma-bl\ge0$, $B=b\gamma$. For private points at distance $d\le r$, the smaller of their two mean cosines is at most $A\cos(d/2)+B\sin(d/2)$, by taking the half-sum and half-difference of the unit points. This is at most $Ah+Bj$ because $B/A\ge b/c>j/h$, with the endpoint $A=0$ obtained directly. Here $b/c>1$ follows from $\cos e\le\cos e_0<49/1000$. The upper bound is $\gamma u-bhl\le u-bhl$.

For $l\ge l_*$ choose $X=0$, $F=c\gamma/b$ and $Y=\sqrt{l^2-F^2}$. The means have opposite directions with norms $b(\gamma-Y),b(\gamma+Y)$, both positive because $v\le r<\pi/2$. More generally, for any $X=0$ and $Y\ge0$ subtract the real coordinate $A=c\gamma-bF$ from both means. The resulting norms have squared sum $2b^2(\gamma^2+Y^2)\le1$. Enlarge both by the common factor making that sum one. In the opposite-direction inequality $F(u,c)$ above the normalized product parameter is now

$$
z=\frac{\gamma^2-Y^2}{\gamma^2+Y^2}.
$$

That calculation bounds the least of the two projections and the mutual cosine by $q-(1-z)/12\le q-Y^2/6$. For positive projections enlargement can only help, and nonpositive projections also satisfy the bound. Restoring the real coordinate adds at most $|A|$ to this upper bound. With $F=c\gamma/b$ it is strictly below $u$. For a fixed $c>0$ compactness covers the annulus $l_*\le l\le\sin(r/2)$ by finitely many rotated pages. On $l\le l_*$ a fixed angular net suffices, because moving the direction of $W$ through angle $\theta$ changes a private edge cosine by at most $\sin v\,\theta\le2l\theta$. Choosing $2\theta<bh$ preserves the first exclusion. At $W=1$ the square has radius $r$, and for $v>r$ the shared edge itself exceeds $r$. This proves finite attainment.

To count the pages uniformly, fix $d_0>0$ with $u-q\ge d_0c$ for all small $c$. If $l\ge 4\sqrt c$, orient $Y=l$, $X=F=0$. The upper bound is $q-l^2/6+c\le q-l^2/12$. One net of angular radius $\epsilon\sqrt c$ preserves the exclusion over this range for sufficiently small fixed $\epsilon>0$, and has $O(1/c)$ points by the spherical cap area bound. In the middle range $l_*\le l\le4\sqrt c$, use intervals $[L,(1+\epsilon)L]$ starting at $l_*$. For each interval and each direction on its net, choose $X=0$ and the fixed orientation satisfying $F/l=c\sqrt{1-L^2}/(bL)$. Throughout the interval $|A|=c|\sqrt{1-l^2}-(l/L)\sqrt{1-L^2}|\le3\epsilon c$. A net of angular radius $\epsilon c/L$ adds at most $2(1+\epsilon)\epsilon c$ to the edge cosines. Taking their sum smaller than $d_0c$ excludes a fit. Each interval costs $O((L/c)^2)$ pages. The geometric sum through $L\le4\sqrt c$ is $O(1/c)$. The fixed net for $l\le l_*$ costs only a bounded number as $c\downarrow0$, completing the matching upper bound.
