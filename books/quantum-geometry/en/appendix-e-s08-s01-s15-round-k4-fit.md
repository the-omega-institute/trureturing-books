# E.8.1.15 Round reconstruction on four vertices with and without an exact edge {#sec-appe-round-k4-sharp-sectors}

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

The written proofs below establish the sharp coefficient $c_*$ for commuting normalized rims (including unequal angles) and the sharp coefficient $\alpha$ for any prescribed exact edge. Both have equality, at positive defect, precisely in the cyclic quarter-turn gauge class. For unrestricted gains they also give $c_*\le C_{\mathrm{SU}(2)}(K_4)<27/40$. The sharp $c_*$ bound holds on the entire closed range $e\le\pi/2$, and on a further neighborhood above it, as well as strictly for $e\ge5\pi/8$. The new assertions await Lean formalization.

## E.8.1.15.1 Commuting curvature and the two possible lift sectors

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

## E.8.1.15.2 Prescribing one exact edge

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

## E.8.1.15.3 The sharp bound in the acute defect range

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

## E.8.1.15.4 Moving both endpoints and a uniform improvement

For general defects we may use the two pairs from Section E.8.1.15.2 while allowing $x_0,x_1$ to move independently. Set $x_2=yB^{-1}, x_3=z$. Edge $23$ still compares $y,z$. The preferred centers for $x_0$ are $yp^{-1},zs^{-1}$, and for $x_1$ they are $yq_1^{-1},zt^{-1}$. Edge $01$ compares $x_0,x_1$.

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

For a uniform relative bound, put $\kappa=27/40$ and $r=\kappa e$. We give the sufficient inequalities for a finite exact certificate, using the full four-center geometry. For $r\ge\pi/2$ the absolute bound just proved is strictly below $r$. For $e<\pi$ retain $a,b,m,n,U,V,K,h,D$ from the two pairs and introduce

$$
S=\sin(D/2),\quad W=\cos(D/2),\quad
P=a m-b n,\quad Q=U-V,\quad L=\|P\|,\quad l=2KS.
$$

The cross chords are $P\pm Q$, so $\|Q\|^2+2|P\cdot Q|\le h^2-L^2$ and $l\le L\le h$. The direct midpoint construction suffices strictly if $D<(3\kappa-1)e$. For $0<e\le43/100$ this always holds by convexity of $\arcsin(\tan x)$ and $\tan(43/200)<\sin((3\kappa-1)43/200)$. Also $\kappa(12/5)>\pi/2$, so only the rectangle $43/100\le e\le12/5$, $0\le S\le1$ needs further checking. Exclude infeasible points with $l>h$. In the remaining constructions suppose $D\ge(3\kappa-1)e>r$ and $r<\pi/2$. Write

$$
u=\cos r,\quad H=\sin(r/2),\quad T=\cos(r/2),\quad M_0=\sqrt{h^2-l^2}.
$$

For the range $e<\pi/2$, displacement of the midpoints along their arc by $\delta=(D-r)/2$ gives the sufficient strict center test

$$
K(WT+SH)-\frac{M_0}{2S}(ST-WH)>u.
$$

To verify it, put $M=h^2-L^2$ and $d_0=\cos D$. If $d_0\le0$, then $L^2-2K(b-ad_0)=(a^2-K^2)+(b-K)^2-2ad_0(b-K)\ge0$. Since $h\le2K$, we have $L^2\ge h|P\cdot n|$, also with $m$ in place of $n$. If $d_0\ge0$, then $\sin D\ge\sin((3\kappa-1)e)>\tan(e/2)$. The latter follows from the decreasing ratio $\sin((3\kappa-1)e)/\tan(e/2)$ up to $(3\kappa-1)e=\pi/2$, whose endpoint exceeds one (its logarithmic derivative is $(3\kappa-1)\cot((3\kappa-1)e)-1/\sin e<0$). Now $L^2=(b-ad_0)^2+a^2\sin^2 D\ge h|P\cdot n|$ by the arithmetic-geometric mean, and likewise for $m$. For the absolute parallel and perpendicular components $n_\parallel,n_\perp$ relative to $P/L$, this gives $Ln_\perp\ge n_\parallel\sqrt M$. Writing $X=|P\cdot Q|/L$, the cross-chord inequality gives

$$
|Q\cdot n|\le n_\parallel X+n_\perp\sqrt{M-2LX-X^2}\le n_\perp\sqrt M
$$

by the tangent inequality for the square root (if $M=0$, $Q=0$). As $n_\perp=a\sin D/L$ and $Q\cdot n=U\cdot n$, the arc-displaced center cosine is at least $a(\cos\delta-\sqrt M\sin\delta/L)$, and likewise with $b$. Use $\sqrt M/L\le M_0/l$ and $a,b\ge K$ when the displayed strict test holds, so its bracket is positive. A small further displacement preserves all strict center inequalities.

For another test set $\lambda=H/S$ and use the common perpendicular construction with this midpoint coefficient, choosing $y=\lambda m+\beta w$ and $z=\lambda n+\beta w$, where $\beta$ is determined as before from $\lambda$. The difference is $\lambda(m-n)$, giving $y\cdot z=u$. All four center cosines are at least $\mu=KH/S$. If $\mu>u$, no further movement is required. Otherwise allow each of $x_0,x_1$ to move by at most $r/2$ from $1$, which controls edge $01$ by the triangle inequality.

Consider one of the two transported center pairs $v_1,v_2$ for these vertices, each with projection onto $1$ at least $\mu>0$. Let $B_0^2=(1+v_1\cdot v_2)/2$ and let $m_0$ be its unit midpoint, at angle $\theta$ from $1$. A sufficient test is

$$
B_0^2>F_0,\qquad
F_0=\mu^2+\bigl(\max(0,u-\mu T)/H\bigr)^2.
$$

Indeed if $\theta\le r/2$, choose $m_0$ itself. Then $B_0>u$ by Cauchy–Schwarz when $u>\mu T$, and directly when $u\le\mu T$. Otherwise move toward $m_0$ by $r/2$. Interpolation along the shorter arc bounds each center cosine below by $\mu T+H(B_0-\mu\cos\theta)/\sin\theta$. Since $\cos\theta\ge\mu/B_0$, the second fraction is at least $\sqrt{B_0^2-\mu^2}$ (differentiate in $\cos\theta$). Thus the test gives strict center margins. The choices for the two endpoints are independent.

It remains to bound the transported midpoint cosines from the known pair data. Put $k_0=(m-n)/(2S)$, $j_0=(y+z)/(2T)$, so $y=Tj_0+Hk_0$, $z=Tj_0-Hk_0$ with $j_0,k_0$ orthonormal. For $(v,w_0)=(p,s)$ or $(q_1,t)$ write $x=Q\cdot k_0$ or $-Q\cdot k_0$ respectively. Then the longitudinal component of $v-w_0$ is $\ell=(a+b)S+x$ and

$$
|x|\le X_0=\min(h-l,hW/S),\qquad
j_0\cdot(v+w_0)\ge \frac{\lambda}{T}\bigl((a+b)W^2-Sx\bigr).
$$

The first bound follows from the two cross-chord projections and $(m+n)\cdot(U+V)=-2S Q\cdot k_0$, using $\|U+V\|\le h$. For the second, expand $j_0$ from the common perpendicular construction and use $w\cdot(v+w_0)\ge0$. The component of $v-w_0$ perpendicular to $k_0$ is at most $|a-b|W+\|Q\|$. A uniform upper bound on it is

$$
E_0'=\begin{cases}
M_0,&WM_0\le2KS^2,\\
(1-K)W+M_0,&\text{otherwise}.
\end{cases}
$$

For the first branch use $L^2\ge l^2+4KS^2|a-b|+|a-b|^2$ and the tangent bound on the square root of $h^2-L^2$ (if $M_0=0$, both terms vanish). The second follows from $a,b\in[K,1]$.

For any band $x\in[x_L,x_H]\subseteq[-X_0,X_0]$, set

$$
f=l+x_L,\quad J_0=2KW^2-Sx_H,\quad E_0=\min(E_0',\sqrt{h^2-f^2}).
$$

Use only feasible bands with $f>0$. Define

$$
D_0=\begin{cases}
E_0\sqrt{4-f^2-E_0^2},&2E_0^2\le4-f^2,\\
E_0\sqrt{4-f^2},&\text{otherwise}.
\end{cases}
$$

The transported center cosine satisfies

$$
( y v^{-1})\cdot(z w_0^{-1})\ge
Z=u\cos e+\frac{H^2}{S}\min(fJ_0,hJ_0)-HTD_0.
$$

To see this, subtract the centers as
$yv^{-1}-zw_0^{-1}=H k_0\overline{(v+w_0)}+T j_0\overline{(v-w_0)}$.
The two squared terms sum to $2(1-u)+u\|v-w_0\|^2\le2-2u\cos e$. Their unscaled cross inner product is at most $-\ell j_0\cdot(v+w_0)+\|(v-w_0)_\perp\|\|v+w_0\|$, by $k_0\bar a k_0=2(k_0\cdot a)k_0-a$ and $j_0\perp k_0$. The last product is at most $D_0$, using $\|v+w_0\|^2=4-\ell^2-\|(v-w_0)_\perp\|^2$ and maximizing the quadratic in the squared perpendicular norm. Finally $f\le\ell\le h$ gives the stated lower bound, valid also for $J_0<0$. Thus the simultaneous strict tests $(1+Z)/2>F_0$ on sixteen equal bands of $[-X_0,X_0]$ certify both endpoints at once.

**Exact scalar replay.** The accompanying standard-library program `quaternion-k4-fit-certificate.py` verifies the endpoint inequalities and the following finite covering. On the rectangle above it bisects the two coordinates alternately, accepting a closed box when one of six sufficient tests is uniformly strict, or when the box is infeasible. All fixed-point interval endpoints have denominator $10^{12}$, arithmetic is outward rounded, square roots use integer roots and trigonometric values use adjacent alternating Taylor sums. Negative radicands are clipped to zero only in upper/lower enclosures over the feasible points. The six tests in order are $r>\pi/2$, direct midpoint displacement, $l>h$, $\mu>u$, the arc test, and the endpoint test on sixteen bands. For the acute arc test it uses only boxes wholly below $\pi/2$. The covering has respectively $0,274,55,159,913,786$ accepted leaves, maximum depth $21$. These are closed boxes covering the entire rectangle, so no interpolation between sample configurations is needed. The program proves the rational enclosure of $\pi$ by Machin's formula and alternating arctangent sums.

    python3 books/quantum-geometry/replay/quaternion-k4-fit-certificate.py

Each successful fit test has strict slack in its scalar inequality, and recomputing the same construction as $r$ decreases slightly preserves the tests at the fixed configuration. The midpoint and endpoint movements bound the unconstrained edges by $r$ itself. Configurations with $r\ge\pi/2$ were already handled by the absolute bound. Consequently $R<(27/40)e$ for every $e>0$.

## E.8.1.15.5 Remaining unrestricted question

Near flat gains the direct midpoint bound gives $R/e\le(1+2\arcsin(\tan(e/2))/e)/3$, whose limit is $2/3<27/40$. On positive defect the ratio is continuous, and normalized gains form a compact space. Therefore the uniform strict pointwise estimate and the strict limit bound at zero imply $C_{\mathrm{SU}(2)}(K_4)<27/40<\alpha<4/5$. The exact quarter-turn lower bound gives $C_{\mathrm{SU}(2)}(K_4)\ge c_*$. The prescribed-edge coefficient is exactly $\alpha$, independently of whether the prescribed edge is fixed beforehand or may be selected for each instance.

The remaining question [@prob-appe-round-quaternion-k4-optimal-constant] is the sharp unrestricted coefficient. Any assignment violating $R\le c_*e$, or any additional positive-defect equality case, must have noncommuting normalized rim gains, $R>r_*$, and $\pi/2+\eta_0<e<5\pi/8$ for some fixed $\eta_0>0$ (shrinking the neighborhood if necessary). The two-pair certificate establishes $27/40$ on this band. Reaching $c_*$ requires further estimates or a different global fit construction.
