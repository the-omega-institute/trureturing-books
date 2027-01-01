# Common clocks and different transports on the minimal arc body

**Abstract.** Does a causal coordinate recorded at every arclength, together with common endpoints and an initial tangent, determine transport along a broken geodesic on the minimal arc body? On its regular three-dimensional boundary the answer is negative for every constant normalized angular momentum $0<p/f(0)<1$. We construct arbitrarily short, strictly forward pairs with respectively one and two genuine interior right joins, the same smooth causal clock, and the same arrival-normal overlap profile, but different Levi–Civita transports. Two such comparisons can share their departure and initial tangent and have independent curvature generators. Their continuously chosen Spin lifts generate densely at all but countably many sufficiently small scales; the two orders have exactly equal Spin half-trace and different meridional Hopf images at fourth order. A complementary recovery theorem shows that the departure-normal profile determines a one-join route when both of its spherical legs are shorter than $\pi$. Consequently total spherical length $W\leq\pi$ guarantees separation even by one endpoint anchor. An explicit common-rate-jump family with $W\downarrow\pi$ has both raw anchor profiles equal and nonzero transport difference, proving sharpness. We give the connection estimates and ordered integer execution relating the continuous routes to the existing rational normal-arc replay, with finite exact assertions distinguished from numerical shooting.

The question concerns information lost by scalar observations under a specific restriction on paths. Equal-clock normal-arc controls and their noncommuting rotations already occur in Books [C]. The actual-body normal-step approximation and ordered fixed-word bilateral compiler used below are also already in Books [N, P], at revision 9cb78a256660f0bd80f0ea5c714223d8ff272743. Here the forward paths themselves must be induced-metric geodesic legs, with one and two right joins and a pointwise arclength clock. Their curvature generators will be obtained from those paths. A related off-waist construction [O] matches endpoints, total length and signed Spin transport; those observations and conclusions differ from the present pointwise-clock comparison. The fixed oriented section has the narrower classification of revision 366ef2de69e2d9defa639ab25f42b8bfb73edb38 [S], retained in Section 7.

The results below have written proofs. The finite replay in Section 6 concerns an exact rational certificate with a different domain from the continuous geodesic theorem; no kernel validation of that theorem is asserted.

## 1. Geometry, observations, and the main theorem

Put

$$
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2 .                 \tag{1}
$$

The regular boundary considered throughout is the hypersurface

$$
 M=\{X(u,n)=(U(u),f(u)n): |u|<u_0,\ n\in S^2\}\subset\mathbb R^4.
$$

The identities $U'=\cos(\sqrt2u)$, $f'=-\sin(\sqrt2u)$ give its induced metric and a unit normal:

$$
 g=du^2+f(u)^2g_{S^2},\qquad
 N(u,n)=(\sin(\sqrt2u),\cos(\sqrt2u)n).              \tag{2}
$$

These are the actual-body metric and normal of [N], expressed in meridional arclength. Write $e=\partial_u$. If $x\in T_nS^2$ has spherical norm one, its corresponding body unit angular vector is $(0,x)$, whereas $dX(x)=f(u)(0,x)$.

A meridian–great-circle section means the submanifold with $n$ restricted to one fixed great circle of $S^2$. It is totally geodesic: reflection across the circle's plane is a body isometry fixing this section, and geodesic uniqueness keeps a geodesic initially tangent to the fixed set in that set. The unsigned angular momentum on a geodesic leg is $p=f(u)^2|\dot n|_{S^2}$; its conservation is derived in Section 2.1.

A **forward route** is a continuous, unit-speed, piecewise geodesic $\gamma:[0,S]\to M$, with finitely many positive-length legs and $\dot u>0$ on the legs and on both sides of every join and endpoint. All nonsmooth joins in our class are right angles between the one-sided unit tangents. A counted join lies strictly inside $(0,S)$; smooth continuation is not a join. Parallel transport carries a vector continuously through a join, without a rotation imposed by the turning tangent.

The **causal arclength clock** is the whole function $s\mapsto U(u(s))$. Equality always means equality of this function, including every partial history. Because $U'>0$ in the regular chart, it determines

$$
 u(s)=\frac1{\sqrt2}\arcsin\frac{2U(s)-1}{\sqrt2}.     \tag{3}
$$

Clocks may be continuous and piecewise smooth with one-sided rate jumps unless smoothness is explicitly required. Equality of lengths or elapsed times alone will not be used as clock equality. For an endpoint $E$, define

$$
 q_E(s)=N(E)\cdot N(\gamma(s)),\qquad
 \Phi_E(s)=-\log q_E(s)\quad\text{only where }q_E(s)>0. \tag{4}
$$

Raw observations exist everywhere; the logarithmic observation has precisely its positive domain.

::: {.theorem #thm-ou-clairaut-full-body-comparison title="Full-body common-clock comparisons" status="written-proof" proof="pf-ou-clairaut-full-body-comparison" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4691"}

For every $0<p/r<1$ and $\varepsilon>0$, there are two forward comparisons indexed by $j=+,-$. In comparison $j$, routes $\gamma_{1j},\gamma_{2j}$ have exactly one and two interior right joins, respectively, with the following properties.

1. All four routes have one departure $A$, one initial unit tangent, one length $S<\varepsilon$, and exactly the same smooth strictly increasing clock $U_*(s)$, $0\leq s\leq S$. Every geodesic leg has angular momentum magnitude $p$. The endpoints agree within each pair: $\gamma_{1j}(S)=\gamma_{2j}(S)=B_j$. The arrivals $B_+,B_-$ need not agree.
2. Within each pair the full arrival-anchor profiles agree. They also agree as scalar functions across comparisons after using their respective arrival normals as references. All endpoint overlaps can be made positive throughout. The departure-anchor profile distinguishes the routes of either pair.
3. Neither route lies in a fixed meridian–great-circle section. Their transports $P_{ij}:T_AM\to T_{B_j}M$ differ. In one common frame the based comparisons $G_j=P_{2j}^{-1}P_{1j}$ have independent leading curvature generators.
4. At all but countably many sufficiently small common construction scales, the continuous Spin lifts of $G_+,G_-$ generate a dense subgroup of $\mathrm{Spin}(3)$. Their two orders have equal half-trace and different images of a registered meridional vector at fourth order. Words of a fixed finite letter count in these comparisons, their inverses and neutral retraces have one exact out-and-back clock history. Density is over unbounded lengths; a fixed count gives a finite set. Finite menus of target approximations can have a common count by neutral padding.

The momentum interval is sharp for this constant-magnitude, smooth-clock existence assertion. At $p=0$ a leg is meridional and cannot participate in a forward right join. At $p\geq r$, strict forwardness is impossible: $p<f(u)\leq r$ is necessary on each leg.
:::

The recovery and replay assertions accompanying the theorem are proved below. In particular a reference one-join route whose spherical legs both have length less than $\pi$ is determined, among routes with the same clock, endpoints and initial tangent, by its departure-anchor profile alone. For a one-versus-two comparison $W\leq\pi$ ensures these short-leg hypotheses. The sharp family in Section 3 has a common clock-rate jump; it does not contradict the smooth-clock fixed-section classification [S].

## 2. Exact forward paths and their curvature generators

::: {.proof #pf-ou-clairaut-full-body-comparison title="Proof of Theorem 1"}

The proof of Theorem 1 starts with the exact routes and based curvature operators in this section. The [Spin, order and word-history argument](#ou-clairaut-full-body-spin-order) completes the proof. The strict endpoint cases are stated immediately after the theorem.

### 2.1 The clock and right-join equation

The warped-product geodesic equations and unit-speed equation are

$$
 \nabla^S_s\dot n=-2\frac{f'}f\dot u\dot n,\qquad
 \ddot u=ff'|\dot n|_{S^2}^2,\qquad
 \dot u^2+f^2|\dot n|_{S^2}^2=1.
$$

The first gives the conserved magnitude $p=f^2|\dot n|_{S^2}$. For $p>0$, spherical arclength $w$ is strictly increasing and the spherical projection is a unit-speed great circle in $w$. Thus

$$
 \dot u=\sqrt{1-p^2/f(u)^2},\qquad
 \frac{dw}{ds}=\frac p{f(u)^2},\qquad
 \frac{dw}{du}=H_p(u):=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}. \tag{5}
$$

Conversely, a spherical unit-speed great circle composed with (5) is a body geodesic: the angular equation holds, and differentiation gives $\ddot u=p^2f'/f^3=ff'|\dot n|_{S^2}^2$. These equations are smooth on a closed meridional interval with $f>p$.

A common clock fixes $u,\dot u$, hence the same magnitude $f\sqrt{1-\dot u^2}$ on each simultaneous smooth piece. A smooth clock makes this magnitude continuous at joins; conservation on the finitely many legs makes it one constant $p$. A common rate jump may change it. At a same-magnitude join, spherical unit tangents at angle $\beta$ give perpendicular body tangents exactly when

$$
 \cos\beta=1-\frac{f(u)^2}{p^2}.                     \tag{6}
$$

We can therefore use $\pi/2<\beta<\pi$, or $p<f(u)<\sqrt2p$. A fixed angular great circle permits only equal or opposite angular tangents, explaining the narrower result of Section 7.

### 2.2 A reflected pair

Fix $0<p<r$. Choose $u_1>0$ with $p<f_1:=f(u_1)<\sqrt2p$. This is possible since $f$ decreases from $r$ to zero on the positive half. For $u_2>u_1$ close to it, put

$$
 D=\int_{u_1}^{u_2}H_p\,du,\quad
 \beta_i=\arccos(1-f(u_i)^2/p^2),\quad
 c=\cos(\beta_1/2),\quad\eta=\sin(\beta_1/2).         \tag{7}
$$

In spherical coordinates in $\mathbb R^3$ set $q=(1,0,0)$, $t_\pm=(0,c,\pm\eta)$, $J(x,y,z)=(x,y,-z)$. Choose a small $L>0$, and $u_-<u_1$ by $\int_{u_-}^{u_1}H_p\,du=L$, staying in $f>p$. Both paths begin at $n_A=\cos L\,q-\sin L\,t_+$ and follow the same great circle into $q$ with tangent $t_+$. At $u_1$ the one-join path continues in that direction, while the two-join path takes $t_-$, making a right join by (6).

At $u_2$ their directions and tangents are

$$
 q_\pm=(\cos D,c\sin D,\pm\eta\sin D),\qquad
 v_\pm=(-\sin D,c\cos D,\pm\eta\cos D).
$$

Let $m_+=(0,-\eta,c)$, $m_-=Jm_+$. These are unit tangents at $q_\pm$, perpendicular to $v_\pm$. Both paths turn to

$$
 z_\pm=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm.         \tag{8}
$$

These are right joins. Their last legs $\cos t\,q_\pm+\sin t\,z_\pm$ meet when the third coordinate vanishes:

$$
 F(t,D)=\eta\sin D\cos t+
 (\eta\cos\beta_2\cos D-c\sin\beta_2)\sin t=0.         \tag{9}
$$

The quantities $u_2,\beta_2$ are smooth functions of $D$ near zero. At $(0,0)$,

$$
 F=0,\qquad F_D=\eta,\qquad
 F_t=\eta\cos\beta_1-c\sin\beta_1=-\eta.
$$

The half-angle identities give the last equality. The implicit function theorem gives a smooth root

$$
 t(D)=D+O(D^2)>0.                                   \tag{10}
$$

The endpoint $u_+>u_2$, defined by $\int_{u_2}^{u_+}H_p\,du=t(D)$, remains in $f>p$. Both joins are strictly interior. The first path is smooth at $u_1$ and turns at $u_2$; the second turns at both. Their exact shared clock is

$$
 s(u)=\int_{u_-}^{u}\frac{dv}{\sqrt{1-p^2/f(v)^2}},
 \qquad U_*(s)=U(u(s)).                              \tag{11}
$$

It is smooth across the spatial joins. Shrinking $L,D$ makes the total length arbitrarily small. The nonzero transverse component in (8) changes great-circle plane, so neither complete route belongs to a fixed section.

After the split the two paths are exchanged by $J$, whose fixed plane contains their arrival direction. The normal (2) is equivariant. Thus their arrival overlaps agree after the split, and before it the routes coincide. The departure direction has third component $-\eta\sin L$. At middle-leg angular distance $0<w<D$, their direction difference is $(0,0,2\eta\sin w)$, giving

$$
 q_{A,1}-q_{A,2}
 =-2\cos(\sqrt2u_-)\cos(\sqrt2u(w))\eta^2\sin L\sin w<0. \tag{12}
$$

All normals converge to $N(u_1,q)$ as $L,D\to0$. Thus all endpoint overlaps may be positive on the whole route, with the same equality and separation for their logarithms.

### 2.3 Orientation, curvature, and a common base

Use $R(X,Y)=[\nabla_X,\nabla_Y]-\nabla_{[X,Y]}$. At the split $P=X(u_1,q)$, cancel the common prefix. Traverse the one-join path to its arrival, then the reverse two-join path back. If $L_i:T_PM\to T_BM$ are these remaining forward transports, the comparison is $L_2^{-1}L_1$; the last traversal acts on the left. If $F_A:T_AM\to T_PM$ transports the common prefix, the actual departure comparison is

$$
 G_A=F_A^{-1}(L_2^{-1}L_1)F_A.                       \tag{13}
$$

Reversal takes the inverse, changing the leading sign.

In normal coordinates at $P$, the middle-leg velocities with respect to angular arclength tend to

$$
 V_\pm=\alpha e+f_1t_\pm,\qquad\alpha=H_p(u_1)^{-1}>0. \tag{14}
$$

At $D=0$, (8) gives $z_+=t_-$, $z_-=t_+$; the last-leg velocities tend to $V_\mp$. From (10), the four loop legs divided by $D$ converge with first derivatives to the parallelogram
$0,V_+,V_++V_-,V_-,0$ in that order.

Here is the needed small-loop expansion with its sign. Choose an orthonormal frame whose connection matrices have $A_i(0)=0$. Then
$A_i(x)=\sum_k\partial_kA_i(0)x^k+O(|x|^2)$.
The transport equation is $v'=-A_i(x)x'^iv$. Along the loop, $x=O(D)$ and total coordinate variation is $O(D)$. Its first integral is $O(D^2)$, all subsequent iterated integrals are $O(D^4)$, and the quadratic connection remainder contributes $O(D^3)$. The linear integral around the limiting parallelogram is $D^2R(V_+,V_-)$. The $C^1$ error of the rescaled smooth legs is $O(D)$, adding $O(D^3)$. Hence

$$
 L_2^{-1}L_1=I-D^2R(V_+,V_-)+O(D^3).                \tag{15}
$$

The formulas extend smoothly to signed $D$ by solving the geodesics on signed parameter intervals, though only positive $D$ gives the forward experiment. This also justifies differentiated expansions below.

Differentiation of (2) gives principal curvatures $\sqrt2$ in the meridional direction and $\cos(\sqrt2u)/f$ in angular directions. The Gauss equation gives a diagonal curvature operator with positive sectional curvatures

$$
 K_m=-f''/f=\frac{\sqrt2\cos(\sqrt2u)}f>0,\qquad
 K_t=\frac{1-(f')^2}{f^2}=\frac{\cos^2(\sqrt2u)}{f^2}>0. \tag{16}
$$

In particular $R(e,x)e=(f''/f)x$, $R(x,y)e=0$ for angular vectors. Therefore
$R(V_+,V_-)e=\alpha f''(u_1)(t_--t_+)\ne0$.
Equation (15) proves nonidentity for all small $D>0$, and (13) gives separation at the true departure.

For two controls fix a positive orthonormal angular basis $X,Y$ at $q$, set $\beta=\beta_1$, and take

$$
 X_\pm=\cos\beta\,X\pm\sin\beta\,Y,\qquad
 V=\alpha e+f_1X,\quad V_\pm=\alpha e+f_1X_\pm.
$$

Apply Section 2.2 to the pair $X,X_+$ and to $X,X_-$, rotating its symmetric coordinates. The isometry fixing $q,X$ and reversing $Y$ exchanges these experiments and fixes their incoming great circle. Thus they have one departure, initial tangent and prefix, identical $u_-,u_1,u_2,u_+,S$ and (11), and equal scalar arrival profiles. Their respective arrivals may be different reflected points.

At $P$, their operators satisfy

$$
 B_\pm=-R(V,V_\pm),\qquad
 G_\pm(D)=I+D^2B_\pm+O(D^3),                         \tag{17}
$$

and

$$
 R(V,V_\pm)=\alpha f_1(\cos\beta-1)R(e,X)
 \ \pm\alpha f_1\sin\beta R(e,Y)
 \ \pm f_1^2\sin\beta R(X,Y).                        \tag{18}
$$

The first term is nonzero and common; the other two give a nonzero component of opposite sign. The diagonal positive curvature operator makes them independent. Thus $B_+,B_-$ are independent, and the actual small rotations have nonparallel axes by $D^{-2}\log G_\pm\to B_\pm$. At $A$ both generators are conjugated by the same $F_A$, not by separately chosen frames. This proves the route-specific part of Theorem 1.
:::

## 3. Endpoint recovery and the sharp length bound

### 3.1 Recovery from the departure anchor

::: {.theorem #thm-ou-clairaut-sharp-anchor-recovery title="Departure-anchor recovery" status="written-proof" proof="pf-ou-clairaut-sharp-anchor-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4692"}

Let a reference forward route $\gamma$ have exactly one interior right join, and let $\widetilde\gamma$ have finitely many interior right joins. Suppose their entire causal arclength clocks, spatial endpoints $A,B$, and initial unit tangents agree. Let $a,b>0$ be the spherical lengths of the reference legs. If $a,b<\pi$, equality of departure-normal profiles forces $\widetilde\gamma=\gamma$. If $a<\pi,b=\pi$, the same observation excludes any competitor with two or more joins. Common clock-rate jumps are allowed.

Consequently a one-versus-two comparison with total spherical length $W\leq\pi$ is separated by its departure anchor. The bound is sharp for universal separation by the two raw endpoint anchors: Section 3.2 constructs pairs with $W_\nu\downarrow\pi$, both raw profiles equal and nonzero transport difference. The proof below establishes recovery and the bound; Section 3.2 proves sharpness.
:::

::: {.proof #pf-ou-clairaut-sharp-anchor-recovery title="Proof of Theorem 2"}

Each reference leg has positive angular momentum: a meridional leg would have positive tangent inner product with a forward neighbor, preventing a right join. The shared clock supplies the same positive angular speed on both routes. Thus they have a common strictly increasing spherical arclength parameter $w\in[0,a+b]$, with unit-speed great-circle legs. For any anchor $E=(u_E,n_E)$,

$$
 q_E=\sin(\sqrt2u_E)\sin(\sqrt2u)+
 \cos(\sqrt2u_E)\cos(\sqrt2u)(n_E\cdot n).            \tag{19}
$$

The last coefficient is positive. Equal departure profiles are exactly equal polar distances $\rho(w)=\arccos(n_A\cdot n(w))$. On $0<w<a$ this is $\rho=w$. The polar metric $d\rho^2+\sin^2\rho\,d\theta^2$ and unit speed force $\theta'=0$. The initial tangent fixes the ray. No competing right join can occur there: both spherical and clock-fixed meridional tangents would remain continuous.

At $w=a$ the outgoing spherical tangent differs from the incoming one. Indeed, with positive meridional components $c_{\rm in},c_{\rm out}$ and positive angular component lengths $h_{\rm in},h_{\rm out}$, a full right join requires
$c_{\rm in}c_{\rm out}+h_{\rm in}h_{\rm out}\cos\beta=0$, hence $\cos\beta<0$. The outgoing polar derivative is strictly less than its incoming value $1$. As $0<\rho(a)=a<\pi$, a competitor must also join there. Any extra joins lie on the second reference leg.

Suppose first that the second great circle misses $\pm n_A$. Its projection onto $n_A^\perp$ is $A_0\cos t+B_0\sin t$, $0\leq t=w-a\leq b$, with $A_0,B_0$ independent. The determinant of this vector and its derivative is the nonzero constant $\det(A_0,B_0)$, so its polar-angle lift $\theta(t)$ is strictly monotone. Its total change has magnitude less than $\pi$ for $b<\pi$, and exactly $\pi$ for $b=\pi$. Indeed the first antiparallel projected directions occur at parameter separation $\pi$, by invertibility of the map with columns $A_0,B_0$.

The competing path has $|\widetilde\theta'|=|\theta'|>0$ from its equal $\rho$ and unit speed. The sign of $\widetilde\theta'/\theta'$ is constant on each remaining smooth piece. At any additional join the clock has no rate jump, since the reference is smooth there. Keeping the sign would keep the entire tangent, so every such join flips it. The angles agree at $t=0$. If $E\subset[0,b]$ is the union of intervals of disagreement, their terminal lift difference is

$$
 \widetilde\theta(b)-\theta(b)=-2\int_E\theta'(t)\,dt. \tag{20}
$$

All nonempty contributions have one strict sign. For $b<\pi$, a nonempty $E$ gives magnitude strictly between zero and $2\pi$, contradicting the common endpoint. Thus the paths agree. For $b=\pi$, any extra join gives positive-length agreement and disagreement intervals; the same strict bound excludes it. Complete disagreement with no extra join explains why this boundary case does not assert recovery among two one-join paths.

If the second great circle contains $n_A$, the tangent at the first join must reverse; retaining it would give positive full tangent inner product. It returns on the initial ray and can continue through $n_A$ on the opposite ray. Since $a<\pi,b\leq\pi$, it reaches no antipode and visits $n_A$ at most once. Off that visit the profile has $|\rho'|=1$, forcing a constant ray on each smooth piece. Continuity at the join fixes the incoming ray. An extra join can occur only at an interior visit to $n_A$. If there is one, the remaining length $b-a\in(0,\pi)$ and the common endpoint uniquely fix the outgoing ray to be the reference continuation. Both spherical and clock-fixed meridional tangents then continue smoothly, precluding a right join. If the visit is absent or terminal, there is no possible extra join. This proves both assertions. $\square$

The endpoint condition is essential to the proof: the polar angular sign can change without changing distance to the departure, but the short-leg bound and endpoint exclude its accumulated change in (20).

If a one-versus-two pair has total spherical length $W\leq\pi$, both positive reference leg lengths are less than $\pi$. Its departure profiles cannot agree; in particular both raw endpoint profiles cannot agree. No continuous clock-rate hypothesis was used.

There is a compact positivity consequence. Suppose the reference departure overlap is positive on its first leg, and its arrival overlap is positive on its second, including their common join. A leg of length at least $\pi$, read from the relevant endpoint, passes through its antipodal spherical direction, where the endpoint overlap is
$-\cos(\sqrt2(u+u_E))<0$, since both meridians are regular. Thus positivity forces $a,b<\pi$, and equal departure profiles give recovery. In particular two equal logarithmic endpoint profiles defined along the whole routes determine the reference one-join route in this class. This conclusion uses exactly the short-leg and endpoint argument above.

### 3.2 The common-rate-jump sharp family {#ou-clairaut-sharp-winding-family}

To show sharpness of the universal raw-anchor bound, work in a totally geodesic meridian–great-circle section, with physical azimuth $\varphi\pmod{2\pi}$ and oriented frame $(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi)$. Put

$$
 p=r/2,\quad a_*=f^{-1}(\sqrt2p)>0,\quad u_*=f^{-1}(p),
$$
$$
 \frac12\leq\nu<1,\quad p_L=\nu p,\quad
 j_\nu=-f^{-1}(p\sqrt{1+\nu^2}),\quad
 E_\nu=\int_{j_\nu}^{-a_*}H_p\,du.                  \tag{21}
$$

The inverse denotes the positive branch. Then $-u_*<j_\nu<-a_*$, $E_\nu>0$, and $E_\nu\to0$ as $\nu\uparrow1$. Both paths start at $(u_-,0)$, follow a positive-azimuth leg of magnitude $p_L$ to $j_\nu$, and turn there to a negative-azimuth leg of magnitude $p$. Their section-frame tangents there are
$(1,\nu)/\sqrt{1+\nu^2}$, $(\nu,-1)/\sqrt{1+\nu^2}$.
They are perpendicular. The common meridional rate jumps from $1/\sqrt{1+\nu^2}$ to $\nu/\sqrt{1+\nu^2}$. At $-a_*$ the one-join path continues, and the two-join path changes azimuth sign, with right tangents $(1,-1)/\sqrt2,(1,1)/\sqrt2$, preserving that rate.

We check that the required endpoints exist strictly inside the regular forward domains. Define

$$
 Q_p(u)=\arccos(p/f(u)),\qquad Q_p'=f'H_p.           \tag{22}
$$

On $[j_\nu,-a_*]$, $f\leq r/\sqrt2$ and $f'^2\geq\sqrt2-5/4>1/9$. The increment of $Q_p$ is
$\pi/4-\arctan\nu\leq\arctan(1/3)<1/3$; hence $0<E_\nu<1$.
On the negative regular half, $0<f'\leq1/\sqrt2$, so the finite incoming integral satisfies

$$
 \int_{-f^{-1}(p_L)}^{j_\nu}H_{p_L}\,du
 \geq\sqrt2\arccos\frac{\nu}{\sqrt{1+\nu^2}}
 >\frac{\pi}{2\sqrt2}>1.                            \tag{23}
$$

The turning singularity is an integrable inverse square root, since $f'\ne0$ there. Continuity and strict monotonicity give a unique departure strictly after it with $\int_{u_-}^{j_\nu}H_{p_L}\,du=E_\nu$. The shared path advances through azimuth $E_\nu$, retreats by the same amount, and reaches $(-a_*,0)$.

Let $B=\int_{-a_*}^{a_*}H_p\,du$, $T=\int_{a_*}^{u_*}H_p\,du$. The following substitution verifies $B<\pi<B+T$ and will also serve Section 7. For $k=p/r$, set

$$
 y=\frac{k}{\sqrt{\cos^2x+k^2\sin^2x}},\quad
 \tau=\arcsin\frac1{\sqrt{2(1-k^2)}},\quad
 g_k(x)=\sqrt{\frac{1+y}{2r(1+r+ry)}}.
$$

Here $y=f/r$, with $0<k<1/\sqrt2$ and $0\leq x\leq\pi/2$. The values $y=k,\sqrt2k,1$ correspond to $x=0,\tau,\pi/2$. To verify the measure change, $Q_p=\arccos(k/y)$ gives $dQ_p=\sqrt{1-y^2}\,dx$, while $f'^2=2r(1-y)(1+r+ry)$. Thus (22) gives $H_p|du|=|dQ_p|/|f'|=g_k(x)|dx|$, after cancellation of $\sqrt{1-y}$. The weight extends continuously to the endpoints. Hence

$$
 T=\int_0^\tau g_k(x)\,dx,\qquad
 B=2\int_\tau^{\pi/2}g_k(x)\,dx.                    \tag{24}
$$

At $k=1/2$, $\pi/4<\tau<\pi/3$, $g_k$ increases in $x$, and
$g_k\leq\sqrt{2+\sqrt2}<2$,
$g_{1/2}(0)^2=6/(5-2\sqrt2)>9/4$.
Consequently $B<4(\pi/2-\tau)<\pi$, while
$B+T\geq g_{1/2}(0)(\pi-\tau)>\pi$.
There is a unique $u_+\in(a_*,u_*)$ with

$$
 \int_{-a_*}^{u_+}H_p\,du=\pi.                       \tag{25}
$$

The final azimuths are $-\pi,+\pi$, the same spatial point and the same periodic endpoint frame. Both paths use the same piecewise magnitudes as functions of $u$; integration of $ds/du$ gives the same complete, strictly increasing, continuous piecewise smooth clock. All joins are interior. The common total spherical length is

$$
 W_\nu=\pi+2E_\nu>\pi,\qquad W_\nu\longrightarrow\pi. \tag{26}
$$

The paths coincide through $(-a_*,0)$ and are reflected by $\varphi\mapsto-\varphi$ thereafter. Both endpoint normals are fixed by this reflection, so both raw profiles agree everywhere. Their log domains are explicit. Write $\ell=\sqrt2u$, $\ell_\pm=\sqrt2u_\pm$. Either path gives

$$
 q_A=\sin\ell_-\sin\ell+\cos\ell_-\cos\ell\cos\varphi,\qquad
 q_B=\sin\ell_+\sin\ell-\cos\ell_+\cos\ell\cos\varphi,
$$
$$
 \begin{aligned}
 \operatorname{dom}\Phi_A&=\{s:\cos\varphi(u(s))>-\tan\ell_-\tan\ell(u(s))\},\\
 \operatorname{dom}\Phi_B&=\{s:\cos\varphi(u(s))<\tan\ell_+\tan\ell(u(s))\}.
 \end{aligned}                                      \tag{27}
$$

These domains and values agree between paths. Neither domain is the whole route:
$q_A(B)=q_B(A)=-\cos(\ell_-+\ell_+)<0$, whereas each anchor reads one at itself. At the unshared split, $q_B(-a_*,0)=-\cos(\sqrt2(u_+-a_*))<0$. Thus this is equality of raw readings, not two globally positive log profiles.

The section connection is $\nabla e_1=f'\,d\varphi\,e_2$, $\nabla e_2=-f'\,d\varphi\,e_1$. A parallel vector's frame angle changes by $-\int f'\,d\varphi$. Cancellation of the common prefix and (22) give

$$
 \Theta_2-\Theta_1=-2\int_{-a_*}^{u_+}f'H_p\,du
 =\frac\pi2-2Q_p(u_+)\in(0,\pi/2).                  \tag{28}
$$

The orientation $P_2^{-1}P_1$ takes its negative. The transverse tangent line of a totally geodesic section is parallel, so this is also nonidentity in the full tangent space. Equations (26)–(28) disprove every proposed universal bound larger than $\pi$, with nonzero transport and the true log domains specified.
:::

## 4. Continuous Spin lifts, order, and word histories {#ou-clairaut-full-body-spin-order}

### 4.1 The lift and generic-scale density

Identify ambient $\mathbb R^4$ with quaternions; a bar denotes quaternion conjugation and $|q|^2=q\bar q$. Unit quaternions form $\mathrm{Spin}(3)$, whose projection to $\mathrm{SO}(3)$ is conjugation on imaginary quaternions. At a unit normal $N$, write a tangent vector $Z=NY$, where $Y=\bar NZ$ is imaginary. Along a smooth normal path, the ambient equation

$$
 Q'=A Q,\qquad Q(0)=I,\qquad A=N'N^T-N(N')^T        \tag{29}
$$

sends $N$ to $N'$ and tangent $Z$ to $AZ=-N(N'\cdot Z)$. Its tangent derivative has zero tangential component, exactly the Levi–Civita condition. In quaternion form the equation on a transported vector is

$$
 Z'=\tfrac12N'\bar NZ+\tfrac12Z\bar NN'.              \tag{30}
$$

Indeed, for imaginary $d=\bar NN'$, its right side on $Z=NY$ is $N(dY+Yd)/2=-N(d\cdot Y)$. Solve
$a'=(N'\bar N/2)a$, $b'=b(\bar NN'/2)$, starting at $a=b=1$. Then $Z(s)=a(s)Z(0)b(s)$. Both factors remain unit and continuous, including by concatenation at joins. For a closed normal path based at $N_0$, $aN_0b=N_0$, so its tangent action in the common imaginary frame is

$$
 Y\longmapsto qY\bar q,\qquad q=\bar N_0aN_0.         \tag{31}
$$

This unit quaternion is the chosen Spin lift. It starts from $1$ as the comparison shrinks; its sign is not freely reassigned at the endpoint. Equations (29)–(31) are the actual-body normal-connection lift already given in [N].

The reflection between our experiments conjugates their ordinary tangent rotations, so they have one principal angle $\theta(D)$. From the smooth family (17),

$$
 \theta(D)=c_0D^2+O(D^3),\qquad
 \theta'(D)=2c_0D+O(D^2),\qquad c_0>0.               \tag{32}
$$

Differentiation is justified because $\log G_\pm/D^2$ extends smoothly to a nonzero skew operator, whose axial norm is smooth nearby. Thus $\theta$ is strictly increasing on some $(0,D_0)$. For each rational number the equation $\theta(D)/(2\pi)$ equal to that number has at most one solution. Outside this countable exceptional set, the powers of each lift are dense in its axis circle.

For clarity, the density argument needs no assumption about words of bounded length. Let $H$ be the closure of the group generated by the two lifts. It contains both full axis circles, with nonparallel infinitesimal axes $a,b\in\mathfrak{spin}(3)$. It then contains circles with axes $\operatorname{Ad}(\exp(sa))b$. The derivative at zero is $[a,b]$, independent of $a,b$. For some small fixed $s\ne0$, the three axes are independent. The product map of their three circle parameters has invertible derivative at the identity; the inverse function theorem puts a neighborhood of $1$ in $H$. This makes $H$ open; connectedness of the unit-quaternion sphere gives $H=\mathrm{Spin}(3)$. Its projection is dense in $\mathrm{SO}(3)$.

### 4.2 Equal half-traces and a fourth-order Hopf gap

Use the oriented frame $(e,X,Y)$ at the split. A skew operator has axial vector $b$ when it acts by $Z\mapsto b\times Z$. With our convention $R(E_1,E_2)$ has axial vector $-K(E_1\times E_2)$. Equation (18) therefore gives

$$
 b_\pm=c_1Y\pm(a_1X+b_1e),\quad
 \begin{cases}
 c_1=K_m\alpha f_1(\cos\beta-1),\\
 a_1=-K_m\alpha f_1\sin\beta,\\
 b_1=K_tf_1^2\sin\beta .
 \end{cases}                                       \tag{33}
$$

All three coefficients are nonzero, and

$$
 b_+\times b_-=2c_1a_1e-2c_1b_1X,\qquad
 [B_+,B_-]e=2c_1b_1Y\ne0.                          \tag{34}
$$

Using exact inverses in (17),

$$
 \begin{aligned}
 G_+G_-G_+^{-1}G_-^{-1}&=I+D^4[B_+,B_-]+O(D^5),\\
 (G_+G_--G_-G_+)e&=D^4[B_+,B_-]e+O(D^5).
 \end{aligned}                                      \tag{35}
$$

The first identity follows, for example, from
$ABA^{-1}B^{-1}-I=(AB-BA)A^{-1}B^{-1}$.
At the actual departure use $e_A=F_A^{-1}e$ and conjugate both generators by $F_A$. A separately chosen meridian at $A$ is not silently substituted for this registered probe.

Let $q_\pm$ be (31). Quaternion multiplication gives exactly

$$
 \operatorname{Re}(q_+q_-)=\operatorname{Re}(q_-q_+), \tag{36}
$$

their equal Spin half-traces in the two-dimensional complex representation. For a unit imaginary $v$, define the Hopf image $h_v(q)=qv\bar q$. With $v$ representing $e_A$, (34)–(35) give, in that registered tangent frame,

$$
 h_v(q_+q_-)-h_v(q_-q_+)
 =D^4F_A^{-1}[B_+,B_-]e+O(D^5)\ne0                 \tag{37}
$$

for sufficiently small positive $D$. The equal scalar loses directional and order information. This compares ordinary tangent actions with their specified continuous lifts, rather than assigning arbitrary spinor signs.

### 4.3 Exact histories at a fixed letter count

A comparison letter is a forward route followed by the reverse of its paired route. Its inverse swaps those choices. A neutral letter is a forward route followed by its own reversal, chosen among the same four forward paths. Every letter begins and ends at $A$, has length $2S$, and has the same complete clock. On letter $j$ of an $N$-letter word, write total arclength as $\ell=2jS+\tau$, $0\leq\tau\leq2S$. Then

$$
 \mathcal U_N(2jS+\tau)=
 \begin{cases}
 U_*(\tau),&0\leq\tau\leq S,\\
 U_*(2S-\tau),&S\leq\tau\leq2S .
 \end{cases}                                       \tag{38}
$$

Equality holds within each partial letter. The coordinate increases on each forward half and decreases on its return; the closed word is not itself strictly forward. The one- and two-right-join condition concerns its forward constituents, not the midpoint or letter boundaries.

The midpoint-normal profile also agrees when each letter uses its own forward arrival normal. It is the common arrival profile on the forward half and its reverse on the second. Reflections make these scalar profiles equal between experiments even though $B_+\ne B_-$ is allowed. This resets the reference at each midpoint; it does not provide one fixed physical arrival anchor for every word. In an additional static product spacetime model, a common physical speed $0<v<1$ gives common coordinate duration $2NS/v$ and proper duration $(2NS/v)\sqrt{1-v^2}$. These time equalities follow from the construction and do not replace (38).

Temporal products act with the last letter on the left. The algebraic commutator in (35) is realized by traversing $G_-^{-1},G_+^{-1},G_-,G_+$, in that order. It and four neutral letters share (38) but differ in transport. The two orders in (37) are two-letter examples.

There are at most $5^N$ words of exactly $N$ letters in $G_\pm^{\pm1},I$. A fixed count cannot supply an infinite dense set. At a nonexceptional fixed scale their union over all counts is dense by Section 4.1. Given a finite target menu and tolerance, choose one approximating word for each target, then append neutral letters to reach the largest chosen count. All approximations in that finite menu then have exactly one history (38). This proves the precise padding assertion of Theorem 1.

## 5. Actual connection, rational normal arcs, and integer execution

The normal-step scheme and compiler here are pre-existing results of [N, P]. We reproduce the estimates and divisibility argument needed for their use in the present comparison.

### 5.1 The normal-step estimate

For unit normals $N,P$, $c=N\cdot P>-1$, define

$$
 B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c}.      \tag{39}
$$

In the plane basis $N,(P-cN)/\sqrt{1-c^2}$, it is the rotation with cosine $c$ carrying $N$ to $P$; it fixes the perpendicular plane. For $N=P$ it is the identity. It is special orthogonal, matches tangent hyperplanes, is rational for rational unit normals, and satisfies

$$
 C(N,P)=C(P,N)^{-1},\qquad
 C(TP,TN)=TC(P,N)T^{-1}                              \tag{40}
$$

for any ambient orthogonal $T$.

On a smooth arclength leg assume $\|N'\|\leq M_1$, $\|N''\|\leq M_2$. For a step $\Delta$ with $M_1\Delta\leq1$, Taylor expansion in (29) and (39) yields

$$
 \begin{gathered}
 \|B-\Delta A(s)\|\leq M_2\Delta^2,\quad
 \|B\|\leq2M_1\Delta,\quad N(s)\cdot N(s+\Delta)\geq\tfrac12,\\
 \|C-I-\Delta A(s)\|\leq(M_2+4M_1^2)\Delta^2.
 \end{gathered}
$$

For the exact orthogonal step $E$, integration of (29), using
$\|A\|\leq2M_1$, $\|A'\|\leq2M_2$, gives
$\|E-I-\Delta A(s)\|\leq(M_2+2M_1^2)\Delta^2$.
Orthogonal telescoping on a leg of length $T$ and maximum step $h$ gives

$$
 \|C_{\rm path}-Q(T)\|\leq(2M_2+6M_1^2)Th.          \tag{41}
$$

Include every corner in the mesh and sum this on the smooth legs; no corner rotation is added.

Approximate sampled normals by rational unit normals within $\delta$, possible by rational stereographic parametrization. Use the same rational sample at every repeated vertex, especially endpoints, bases and common prefixes. The formula (39) is uniformly Lipschitz for adjacent dots bounded below, say by $1/2$ after refining the mesh. With $m$ edges, orthogonal telescoping gives perturbation $O(m\delta)$. Register the rational base tangent plane with the true one by their minimal normal rotation, which is $I+O(\delta)$. The total discrepancy is

$$
 O(Th)+O(m\delta)+O(\delta).                         \tag{42}
$$

For a fixed finite word, arbitrary tolerance follows by choosing $h$, then $\delta$. One common base registration is necessary to compare two operators.

The bilateral quaternion formula is

$$
 C(P,N)Z=aZb,\qquad
 a=\frac{1+P\bar N}{\sqrt{2+2c}},\qquad
 b=\frac{1+\bar NP}{\sqrt{2+2c}}.                    \tag{43}
$$

For $P\ne N$, write $Z=NY$, $b=\cos(\alpha/2)+d\sin(\alpha/2)$, with $\alpha=\arccos c$ and imaginary unit $d$ parallel to $\bar NP-c$. Since $aN=Nb$, the map is $NbYb$. On $\operatorname{span}\{1,d\}$ it multiplies by $b^2$, and on the perpendicular imaginary plane $dY=-Yd$ gives $bYb=Y$. This is exactly (39); the coincident case has $a=b=1$. Positive square roots select near-identity factors. Their first-order expansions agree with (30), with second-order local errors. Telescoping unit factors proves the analogue of (42) for the lift, retaining its continuous sheet.

Each finite step also has an exact body path. On the belt $|N_0|<1/\sqrt2$, the inverse Gauss map is

$$
 u=\frac{\arcsin N_0}{\sqrt2},\qquad
 n=\frac{N_{\rm vec}}{\sqrt{1-N_0^2}},\qquad X=X(u,n).
$$

For a minor normal great-circle arc contained in that belt, (29) has its constant plane generator times angular speed, so the pullback's transport is exactly (39). These inverse-Gauss paths are generally not body geodesics. They realize exact finite transports on actual body paths and approximate the transports of the continuous geodesic paths; they do not thereby inherit exact geodesic joins or pointwise clocks.

### 5.2 Fourth-order resolution and inverse reuse

Remove the common prefix. Each small loop has length $O(D)$, with normal derivatives through order two uniformly bounded on its arclength legs: all remain near a point with $f>p$. On every nonzero smooth leg of body arclength $T_\ell$, use an equal subdivision into $\lceil T_\ell/D^2\rceil$ steps. Thus $h\leq D^2$ and, since the number of legs is fixed, $m\leq\sum_\ell(T_\ell/D^2+1)=O(D^{-1})$. Choose rational normal errors $\delta=O(D^4)$, with one shared base and all reverse vertices reused. Equation (42) gives

$$
 \widetilde G_\pm=I+D^2B_\pm+O(D^3)                  \tag{44}
$$

in the same registered frame. Reverse each exact rational path to obtain its algebraic inverse by (40). Then

$$
 \widetilde G_+\widetilde G_-\widetilde G_+^{-1}\widetilde G_-^{-1}
 =I+D^4[B_+,B_-]+O(D^5).                            \tag{45}
$$

Indeed the $O(D^3)$ individual errors multiply the $D^2$ terms only at order $D^5$ in $AB-BA$, and the exact commutator identity used in (35) applies. Independent approximations to four nominally inverse paths would not ensure this cancellation. The ordered meridional gap survives by the same calculation. The commutator needs $O(D^{-1})$ bilateral edges.

These ideal rational approximants have a useful exact density test. The tangent frame $Z=\widehat N_0Y$ is rational, so their tangent matrices are rational. By (44) their axes are nonparallel and their principal angles are in $(0,\pi/3)$ for every sufficiently small $D>0$. A finite-order rational rotation has integer trace: its eigenvalues are roots of unity, whose sum is an algebraic integer, and a rational algebraic integer is integral. But here

$$
2<\operatorname{tr}\widetilde G_\pm=1+2\cos\widetilde\theta_\pm<3.
$$
Thus both have infinite order, dense powers in their axis circles, and dense joint generation by Section 4.1. This has no exceptional rational-angle scales once (44) and the axis bounds hold. It applies to approximants satisfying the proved error conditions; the finite floating-point shooting code does not certify those conditions at every scale.

### 5.3 The existing ordered fixed-word compiler

For rational unit normals $N=n/a$, $P=m/b$, with positive integer denominators, let $k=ab$, $v=n\cdot m$. Clearing (43) gives

$$
 L=k+m\bar n,\quad R=k+\bar nm,\quad d=2k(k+v)>0,
 \qquad C(P,N)Z=\frac{LZR}{d}.                      \tag{46}
$$

Norm multiplicativity gives $|L|^2=|R|^2=d$. The integer numerator matrix $M:Z\mapsto LZR$ has $M^TM=d^2I$, $\det M=d^4$, and is invertible modulo every prime not dividing $d$. Normal matching is

$$
 bLnR=da\,m.                                       \tag{47}
$$

For a prescribed finite word of $m_0$ steps $M_i/d_i$, choose a primitive nonzero integer representative $x$ of its input rational tangent ray and start its data at $x_0=D_*x$, $D_*=\prod_i d_i$. Each prefix is integral, since its denominator divides this product. Choose four distinct guard primes $p_0,q_0,r_0,s_0$ coprime to every divisor. Set, for $0\leq i<m_0$,

$$
 c_i=\begin{cases}p_0^i q_0^{m_0-i},&i\text{ even},\\
 r_0^i s_0^{m_0-i},&i\text{ odd},\end{cases}
 \qquad c_{m_0}=1.
$$

Use coordinatewise exact divisibility and the ordered rules

$$
 Q\longmapsto\frac{c_{i+1}M_iQ}{c_i d_i},\qquad Q_0=c_0x_0. \tag{48}
$$

Multiplication of the left quaternion factor by $c_{i+1}$ keeps the numerator bilateral. The intended rule maps $c_ix_i$ to $c_{i+1}x_{i+1}$ integrally.

For each guard prime the minimum valuation of the coordinates of $x_i$ is zero. This holds initially by primitivity and coprimality of $D_*$, and persists because each $M_i$ is invertible modulo that prime and $d_i$ is a unit there. A competing rule $j$ has output tag coprime to every prime of its input tag. Invertibility of $M_j$ at those primes makes $c_j\mid c_i$ necessary for integrality at state $c_ix_i$. Nonterminal tags in one family have total exponent $m_0$, and the two families have disjoint support. Thus divisibility holds only for $j=i$. At tag $1$ every nonterminal guard fails. Exactly the prescribed word executes, with a forced final halt.

This is the compiler of [P] for supplied state-dependent bilateral normal factors. It is not a factorization into the fixed native 64-letter alphabet. Radial and phase tags enforce order; they do not recover a geodesic or a clock from an arithmetic state. The continuous lift is separately computed with normalized factors (43). An integer tangent-state replay realizes its conjugation action and does not alone measure the Spin sign.

## 6. The unchanged replay: exact assertions and numerical comparisons

The [unchanged Python replay](https://github.com/the-omega-institute/trureturing-experiments/blob/63e3e0abb709cd5dda309883d0b75eabc1890379/experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py) uses only the Python standard library, at $D=0.08,0.04,0.02,0.01$, with

$$
 N_*=(7,24,0,0)/25,\quad u_1=\frac{\arcsin(7/25)}{\sqrt2},\quad
 c=3/5,\quad\eta=4/5,\quad p=\frac{f(u_1)}{\sqrt2\eta}. \tag{49}
$$

The strict join range follows analytically:
$p/f(u_1)=5/(4\sqrt2)<1$ and $f(u_1)/(\sqrt2p)=4/5<1$.
The first comparison is Section 2.2. Reflection of both its paths in the plane containing $q,t_+$, with unit normal $(0,-4,3)/5$, gives the second while fixing the incoming direction. Both reflections have rational coefficients.

The program first uses floating-point Runge–Kutta integration of $du/dw=H_p^{-1}$, trigonometric functions, and an atan2 root for the final length. Its angular steps are at most $D^2$, hence body arclength steps are of order $D^2$ on this compact chart. It rounds stereographic coordinates of numerical normals to a grid $G=\lceil D^{-4}\rceil$. For the rounded integer three-vector $z$, it constructs

$$
 \widehat N=\frac{(G^2-|z|^2,\,2Gz)}{G^2+|z|^2},
 \qquad |\widehat N|=1.                             \tag{50}
$$

After that selection, all assertions below about the rational paths and divisibility are exact integer arithmetic. They do not require the preceding shooting to be exact. The final third spherical component is set to zero after a numerical residual test, then the reflected endpoint is reused exactly. The second reflection acts on the integer data. Closure and common-base registration of these rational paths are exact.

For each edge the code checks unit normals, (47), positive divisor and factor norms in (46). Integer comparisons also give $|\widehat N_0|<1/2$ at each endpoint and $\widehat N\cdot\widehat P\geq1/2$. These imply the whole minor arc lies in the regular belt: for a positive chord combination $z_t=(1-t)\widehat N+t\widehat P$,

$$
 |z_t|^2\geq(1+\widehat N\cdot\widehat P)/2\geq3/4,\qquad |(z_t)_0|<1/2.
$$

Normalization gives first coordinate of magnitude less than $1/\sqrt3<1/\sqrt2$. Each finite edge thus has its exact inverse-Gauss body realization.

Let $a,b$ be the integer numerators of the two based Spin lifts, obtained from the left-factor products and common base conjugation (31). Positive integer common factors are cancelled without changing the normalized lifts. At all four scales the program verifies:

- $a_0,b_0>0$ and $a_0^2|b|^2=b_0^2|a|^2$, so the two individual normalized scalar parts agree;
- $3|a|^2<4a_0^2<4|a|^2$, and the same for $b$, giving rational tangent traces $4a_0^2/|a|^2-1$ and $4b_0^2/|b|^2-1$ strictly in $(2,3)$;
- the vector parts have nonzero cross product, certifying distinct axes;
- $ab,ba$ have equal scalar numerators and squared norms, but their conjugations of the meridian have different integer numerators.

The trace argument of Section 5.2 consequently proves infinite order and dense generation for each finite rational pair. In the gauge $Y=\bar N_*Z$ the meridian is $(0,-1,0,0)$, since its ambient vector is $(24,-7,0,0)/25$. The final assertion is therefore an exact meridional ordered-Hopf distinction, independent of the numerical gap values.

Only at $D=0.08$ the program additionally compiles the commutator in the temporal order after (38), reusing reverse vertices. It checks 208 intended bilateral transitions, unique input-tag eligibility at every state, exact coordinate divisibility, terminal guard failure, and a nontrivial final pointer. Section 5.3 proves that this tag test excludes all unintended rules. For the primitive pointer $(24,-7,0,0)$ it checks the final integer state against the closed conjugation reconstructed from the lift. This certifies one tagged execution and halt, not a compilation of all words. The other scales do not have tagged-execution runs.

This finite check exited with status **0** and gave:

| $D$ | Edges in each rational loop | Exact unit, belt, trace, axis and ordered-Hopf assertions | Tagged execution | Numerical commutator norm /$D^4$ | Numerical Hopf gap /$D^4$ |
|---:|---:|---|---|---:|---:|
| 0.08 | 52 | Passed | 208 transitions and halt; guards $19,53,59,61$ | 0.300879188 | 0.298140362 |
| 0.04 | 102 | Passed | Not run | 0.297255949 | 0.294478010 |
| 0.02 | 202 | Passed | Not run | 0.295521725 | 0.292724860 |
| 0.01 | 402 | Passed | Not run | 0.294649162 | 0.291843821 |

The numerical curvature targets printed were $0.293778471$ for the axial norm of $[B_+,B_-]$, and $0.290965232$ for $\|[B_+,B_-]e\|$. The commutator column is
$2|\operatorname{Im}(q_+q_-q_+^{-1}q_-^{-1})|/D^4$, with that axial norm as limit. The Hopf column is the chord distance of the two meridional images divided by $D^4$. The numerical tests $|\text{value}-\text{target}|<0.3D$ passed at all scales. They are floating-point comparisons, without interval enclosures of shooting errors or constants. Four samples do not prove the continuous expansions or the exact geodesic joins, endpoints and clocks; those were established in Sections 2–5.

From the repository root, reproduce this finite check with:

```sh
python3 -B experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py
```

After downloading the pinned source, run `python3 -B clairaut-holonomy-replay.py`. The unchanged script's SHA-256 is `baf3eb62f267492c614def2918ec6096af6cb265e3c2ac93564ed0b3d0e9afb7`. Its exact finite domain is the rational normal arcs, their lifted products and the specified integer replay. The estimates prove existence and resolution of suitable approximants to the continuous transports. No kernel validation of the continuous proof is asserted.

## 7. The distinct fixed-section classification

The complete fixed-section proof is [S], at immutable revision 366ef2de69e2d9defa639ab25f42b8bfb73edb38. Its compatible domain is a fixed **oriented** meridian–great-circle section, a common $C^1$ arclength clock, strict forwardness on both sides of every join and endpoint, and one versus two genuine interior right joins. The rate-jump family of Section 3.2 is outside that clock regularity.

For $0<p<r/\sqrt2$, define $f(a)=\sqrt2p$, $f(u_*)=p$, $0<a<u_*$, with

$$
-u_*<u_-<-a<a<u_+<u_*,\qquad
L=\int_{u_-}^{-a}H_p\,du,\quad B=\int_{-a}^{a}H_p\,du,\quad
R=\int_a^{u_+}H_p\,du,\quad T=\int_a^{u_*}H_p\,du. \tag{51}
$$

For departure azimuth zero, the complete classification in [S, "Setting and exact classification"] is:

| Branch | Tail equation | One-join sign word | Two-join sign word | Arrival azimuth $\Delta$ |
|---|---|---|---|---|
| Right tail | $R=B$ | $\sigma(+,+,-)$ | $\sigma(+,-,+)$ | $\sigma L\pmod{2\pi}$ |
| Left tail | $L=B$ | $\sigma(-,+,+)$ | $\sigma(+,-,+)$ | $\sigma R\pmod{2\pi}$ |

Here $\sigma=\pm1$ and the intervals are cut at $-a,a$, even when a route is smooth at a cut. Requiring the same initial tangent keeps exactly the right-tail branch. A specified initial tangent $(c,t)$ fixes $p=f(u_-)|t|$ and $\sigma=\operatorname{sgn}t$ there. A prescribed clock must satisfy (5) with one constant $p$ and the stated endpoints and length (11); the threshold alone does not settle prescribed endpoints.

The nonempty endpoint families occur exactly at

$$
 B<T\quad\Longleftrightarrow\quad k_*<k:=p/r<1/\sqrt2,
 \qquad B(k_*)=T(k_*).                              \tag{52}
$$
The existence and uniqueness of $k_*$ are proved in [S, "The unique threshold and its certificate"], using the same substitution (24). Its rigorous bracket $0.58937<k_*<0.58938$ is the prior Arb certificate in [S, "Complete numerical certificate"]; that certificate was not rerun here. Equality $B=T$ would require a turning endpoint; at $k=1/\sqrt2$ the switch levels coalesce at the waist; at $|u|=u_*$ strict forwardness fails; at $p=0$ no turn exists. For fixed meridional endpoints, $m=\min(-u_-,u_+)$, $M=\max(-u_-,u_+)$, the admissible momentum range is $f(m)/\sqrt2<p<\min\{f(M),r/\sqrt2\}$, and the tail and azimuth equations are still necessary.

For $Q(u)=\arccos(p/f(u))$, $q_\pm=Q(u_\pm)$, the source's comparison $P_1^{-1}P_2$ has signed angle

$$
 \begin{cases}
 \sigma(\pi/2-2q_+),&R=B,\\
 -\sigma(\pi/2-2q_-),&L=B .
 \end{cases}                                       \tag{53}
$$
Its magnitude is in $(0,\pi/2)$; our orientation $P_2^{-1}P_1$ takes its negative. In the right-tail branch the arrival profiles agree and the departure profiles differ. In the left-tail branch the roles reverse and the departure tangents differ. Both planar raw anchors reconstruct the azimuth when $\sin\Delta\ne0$, since they give $\cos\varphi$ and $\cos(\varphi-\Delta)$, hence

$$
 \sin\varphi=\frac{\cos(\varphi-\Delta)-\cos\varphi\cos\Delta}{\sin\Delta}.
$$
Every classified pair has $\Delta=\sigma d$, $0<d<T<\pi$, so this condition holds. Section 3 instead recovers full-body paths from polar speed and an endpoint. The wider interval in Theorem 1 comes from the nonopposite angular directions available on $S^2$.

## 8. A conditional corollary for the existing selector

For this corollary, use the frozen theorem that the nontrivial zeta zeros lie on the critical line [RH], the fixed-base Landau phase limit [L], and the multiplicity-aware Riemann–von Mangoldt window count [RvM, W]. These declarations are pinned at 6aafbed3737daaa48341091a91220d7eb1333394. Impose the existing selector of [S]:

$$
 k(\gamma)=\frac{|\cos(\gamma\log2/2)|}{\sqrt2}.       \tag{54}
$$

Positive zero occurrences are counted with analytic multiplicity $m_\gamma$. This selector is additional experimental data, not a consequence of RH or of the body geometry.

Let $N(Y)=\sum_{0<\gamma\leq Y}m_\gamma$. The pinned main estimate [W] counts $(T,2T]$, not the cumulative interval. At $T=Y/2$, it gives

$$
 D(Y):=N(Y)-N(Y/2)
 =\frac{Y}{4\pi}\left(\log\frac{Y}{4\pi}+2\log2-1\right)+O(\log Y).
$$

Thus $N(Y)\geq D(Y)\geq cY\log Y$ for large $Y$ and some $c>0$, and $Y/N(Y)\to0$. This lower bound is the only count normalization needed. For each fixed positive integer $n$, [L] at the fixed base $x=2^n$, using its frozen RH input to convert to ordinate phases, gives

$$
 \frac1Y\sum_{0<\gamma\leq Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow-\frac{\log2}{2\pi\,2^{n/2}}.
$$

Multiplication by $Y/N(Y)\to0$ makes each normalized nonzero Fourier coefficient vanish. Negative coefficients are conjugates and the zeroth is one. Trigonometric-polynomial approximation therefore gives Haar equidistribution of $\gamma\log2\pmod{2\pi}$, with multiplicity.

The selector always has $k\leq1/\sqrt2<1$. Theorem 1 makes full-body existence eligible exactly when $k>0$. Its excluded phase modulo $2\pi$ is the single Haar-null point $\pi$. The limiting fraction of zero occurrences admitting **some** common-endpoint, same-initial-tangent full-body pair is therefore **one**. This is existential in the endpoints for each momentum, not a claim about prescribed endpoints.

Under the fixed-section restriction, (52) gives the prior fraction

$$
 \frac2\pi\arccos(\sqrt2k_*).
$$

The threshold phases and the upper-boundary point are Haar null; their geometric strict exclusions remain. The contrast of fractions is solely the contrast of permitted paths under the same imposed selector. The rational compiler extracts no selector or further arithmetic assertion.

## Sources and proof scope

All links name fixed accessible revisions. They identify the borrowed results and comparisons; the needed geometric and approximation arguments have been written above.

- **[S]** Books, [*One and Two Right Turns under a Common Clairaut Clock*](https://github.com/the-omega-institute/trureturing-books/blob/366ef2de69e2d9defa639ab25f42b8bfb73edb38/books/omega-unification/en/appendix-g-clairaut-clock-right-turns.md), revision 366ef2de69e2d9defa639ab25f42b8bfb73edb38. See "Setting and exact classification," "The unique threshold and its certificate," "Complete numerical certificate," and "Arithmetic calibration with an imposed selector." This is the source of the retained fixed-section result and certified bracket.
- **[C]** Books, [*Observer Invariance for Common-Clock Tangent Returns*, "Two rotations with one set of scalar clocks"](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-common-clock-two-axis-observation.md#two-rotations-with-one-set-of-scalar-clocks), revision 9cb78a256660f0bd80f0ea5c714223d8ff272743. The pre-existing inverse-Gauss normal triangles give pointwise equal coordinate, proper, fixed-reference and reset clocks, distinct axes, continuous Spin lifts, dense generation and finite tagged replays. The present geodesic comparisons do not originate that general control conclusion.
- **[N]** Books, [*Boundary Transport and Clocks on the Minimal Arc Body*, "Bilateral rational rotors for the actual normal connection"](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport), the same revision. This supplies the actual-body geometry, minimal normal rotation, connection estimate, quaternion factors, continuous lift and inverse-Gauss path interpretation reused in Sections 1 and 5.
- **[P]** Books, [the same chapter, "A common waist frame and exact integer execution of its gate words," especially "Ordered integer execution"](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-short-waist-native-replay). The prescribed-word alternating prime-tag compiler is reused in Section 5.3. Its [coordinatewise divisibility semantics](https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L116-L124) are pinned in Omega Math; here the rules are the specified bilateral extension.
- **[O]** Books, [*Closed Gate Errors*, "Exact signed equivalence at the collapsing scale away from the waist"](https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-offwaist-equivalence), revision 348c89cf0efc9c59940525ed307302b27ef2a31b. This compares the distinct off-waist result with equal endpoints, physical length and signed Spin transport.
- **[RH]** Frozen classical RH input, [riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18), revision 6aafbed3737daaa48341091a91220d7eb1333394.
- **[L]** Frozen Landau input, [actual_fixed_phase_tendsto](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98), at that revision. Its literal domain is each fixed real $x>1$, with positive inclusive cutoff and analytic multiplicities; only $x=2^n$, for one fixed $n$ at a time, is used here.
- **[RvM]** Frozen [Riemann–von Mangoldt source and canonical multiplicity-aware zero presentation](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L86), including zetaRiemannVonMangoldt, zetaZeroData, its exhaustive presentation and analytic multiplicities.
- **[W]** Frozen [window-count main estimate in RiemannVonMangoldt](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L64-L79), at the same revision. Its $(T,2T]$ normalization is used in Section 8.

The continuous proof establishes the exact forward geometry, anchor recovery and sharp family, and the route-specific curvature, Spin and order consequences. The rational scheme gives exact transport on inverse-Gauss normal arcs and proved approximation estimates to those continuous transports. Section 6 specifies the further finite exact assertions and separate floating-point comparisons actually run. The arithmetic corollary is conditional on the frozen analytic inputs and external selector. The fixed-section numerical bracket is credited to its accessible prior certificate.
