# Direction Rank and Scale Coverage under a Common Clairaut Clock

How many independent transport directions can share one Clairaut clock, and how many phases still admit those routes when a positive angular scale is fixed in advance? This page proves two connected results. At every sufficiently small positive scale, a finite direction menu generates densely in $\mathrm{Spin}(m+1)$ exactly when it affinely spans the transverse space; the minimum is exactly $m$ comparison types. For $K$ preselected split levels, every fixed positive scale incurs a uniform coverage loss, while one sufficiently small scale chosen in advance recovers arbitrarily close to the pointwise optimum on strict compact bands. Both arguments use the same actual geodesic construction below.

## Exact reflected routes and common registration {#ou-clairaut-shared-geometry}

Let $m\geq2$, and define

$$
\begin{aligned}
u_0&=\frac{\pi}{4\sqrt2},& r&=\frac{\sqrt2-1}{2},\\
f(u)&=\frac{\sqrt2\cos(\sqrt2u)-1}{2},&
U(u)&=\frac{1+\sqrt2\sin(\sqrt2u)}2.
\end{aligned}
\tag{G1}
$$

The regular hypersurface $M_m=\{\mathcal X(u,n)=(U(u),f(u)n):|u|<u_0,\ n\in S^m\}\subset\mathbb R^{m+2}$ has induced metric and unit normal

$$
g=du^2+f(u)^2g_{S^m},\qquad
N(u,n)=(\sin(\sqrt2u),\cos(\sqrt2u)n).
\tag{G2}
$$

Write $e=\partial_u$. A spherical unit tangent $Z$ corresponds to the body unit angular vector $(0,Z)$; the differential of $\mathcal X$ in spherical direction $Z$ is $f(u)(0,Z)$. Fix a momentum $0<p<r$ and a positive split level $u_1\in(0,u_0)$ satisfying $p<f_1:=f(u_1)<\sqrt2p$. Fix $q\in S^m$ and a unit $X\in T_qS^m$, and put

$$
\begin{aligned}
E&=X^\perp\cap T_qS^m,\\
\beta&=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\\
X_Y&=\cos\beta\,X+\sin\beta\,Y\quad(Y\in S(E)).
\end{aligned}
\tag{G3}
$$

A forward route has unit speed in body arclength and satisfies $\dot u>0$ on every geodesic leg and on its one-sided endpoint and join tangents. Transported vectors match continuously at joins. The angular equation $\nabla^S_s\dot n=-2(f'/f)\dot u\dot n$ conserves $p=f^2|\dot n|$; the unit-speed equation gives

$$
\dot u=\sqrt{1-p^2/f(u)^2},\qquad
\frac{dw}{du}=H_p(u):=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{G4}
$$

Here $w$ is spherical arclength and the angular path is a unit-speed great circle in $w$. Conversely, a great circle composed with (G4) satisfies the angular equation and $\ddot u=p^2f'/f^3=ff'|\dot n|^2$, so it is an actual body geodesic. At a same-$p$ join the tangent inner product is $1-p^2/f^2+(p^2/f^2)\cos\beta_i$; a right angle is therefore exactly $\cos\beta_i=1-f(u_i)^2/p^2$.

Choose a positive spherical prefix length $L$, and define $u_-<u_1$ by $\int_{u_-}^{u_1}H_p\,du=L$. The prefix follows a great circle from $A=\mathcal X(u_-,\cos L\,q-\sin L\,X)$ to $P=\mathcal X(u_1,q)$, arriving with angular tangent $X$. All intervals are chosen inside $f>p$. For a small positive scale $D$, define $u_2>u_1$ by $\int_{u_1}^{u_2}H_p\,du=D$, and set $\beta_2=\arccos(1-f(u_2)^2/p^2)$. Write

$$
\begin{aligned}
C&=\cos(\beta/2),& S_0&=\sin(\beta/2),\\
a_Y&=CX+S_0Y,& b_Y&=S_0X-CY,\\
t_+&=Ca_Y+S_0b_Y=X,& t_-&=Ca_Y-S_0b_Y=X_Y.
\end{aligned}
\tag{G5}
$$

In $\operatorname{span}(q,a_Y,b_Y)$ let $J_Y$ fix $q,a_Y$ and reverse $b_Y$. The middle legs reach level $u_2$ at the following spherical points, with the following tangents and final outgoing tangents:

$$
\begin{aligned}
q_\pm&=\cos D\,q+\sin D\,t_\pm,&
v_\pm&=-\sin D\,q+\cos D\,t_\pm,\\
m_+&=-S_0a_Y+Cb_Y,&m_-&=J_Ym_+,\\
z_\pm&=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm.
\end{aligned}
\tag{G6}
$$

The $m_\pm$ are unit and orthogonal to $q_\pm,v_\pm$, so both joins are right angles on the body. The final great-circle legs $\cos t\,q_\pm+\sin t\,z_\pm$ meet when their $b_Y$ coordinates vanish together, namely when

$$
F(t,D)=S_0\sin D\cos t+
(S_0\cos\beta_2\cos D-C\sin\beta_2)\sin t=0.
\tag{G7}
$$

At $(t,D)=(0,0)$, $F=0$, $F_D=S_0$, and $F_t=S_0\cos\beta-C\sin\beta=-S_0\ne0$. The implicit function theorem gives a unique small branch $t(D)=D+O(D^2)>0$. Define $u_+>u_2$ by $\int_{u_2}^{u_+}H_p\,du=t(D)$. Both final legs reach one point $B_Y$. Route $\gamma_{1Y}$ continues smoothly at $P$ and turns at $u_2$; route $\gamma_{2Y}$ turns at both levels. The positive prefix, middle leg and final leg give exactly one and two genuine interior right joins, respectively.

All formulas lie in the angular three-plane $\operatorname{span}(q,X,Y)$. Angular reflection fixing that plane is a body isometry; its fixed submanifold is totally geodesic by geodesic uniqueness. The embedded routes are therefore valid on every $M_m$. Isometries fixing $q,X$ carry any $Y$ to another direction, preserve the entire prefix, and carry all routes to their counterparts. Thus $u_-,u_1,u_2,u_+,t(D)$ and the body length $S=S(D,L)$ are independent of $Y$. The exact common forward clock is

$$
\begin{aligned}
s(u)&=\int_{u_-}^{u}\frac{dv}{\sqrt{1-p^2/f(v)^2}},\\
U_*(s)&=U(u(s)),\quad 0\leq s\leq S.
\end{aligned}
\tag{G8}
$$

The clock remains smooth across spatial joins. Arrival agreement holds within each comparison pair; $B_Y$ may vary with $Y$.

Use one oriented orthonormal frame at $P$. Let $T_{iY}:T_PM_m\to T_{B_Y}M_m$ be post-split parallel transport, and let $F_A:T_AM_m\to T_PM_m$ transport the common prefix. Throughout this page the comparison follows the one-join route forward and the two-join route backward, so

$$
G_Y(D)=T_{2Y}^{-1}T_{1Y},\qquad
G_{A,Y}(D)=F_A^{-1}G_Y(D)F_A.
\tag{G9}
$$

For the standard double covering $\pi:\mathrm{Spin}(m+1)\to\mathrm{SO}(m+1)$, choose the continuous lift $\widetilde G_Y(D)$ tending to $1$ as $D\downarrow0$. The departure lift is defined by the same common-prefix conjugation.

### Arrival anchors, observations and word histories {#ou-clairaut-anchor-history}

For an anchor $B$, define $Q_B(\gamma(s))=N(B)\cdot N(\gamma(s))$, and define $-\log Q_B$ on its positive domain. Reflection $J_Y$ exchanges the post-split routes and fixes their arrival direction. Normal equivariance gives identical arrival-anchor observations at every time; on the prefix equality follows because the routes coincide. Isometries fixing $q,X$ also fix $A$ and the prefix. Hence all $Y$ have one scalar arrival profile $Q_*(s)$, each measured against its own $B_Y$.

Take a normal cap of radius less than $\pi/4$ about $N(P)$. First choose $0<L<L_0(p,u_1)$ so the prefix stays inside it, then shrink $D$ uniformly so every remaining leg stays inside it. Any two normals in that cap have positive inner product; the latter restriction is independent of $L,Y$ and the menu. In contrast, the departure anchor strictly distinguishes the routes at middle-leg distance $0<w<D$:

$$
Q_A(\gamma_{1Y})-Q_A(\gamma_{2Y})
=-2\cos(\sqrt2u_-)\cos(\sqrt2u(w))S_0^2\sin L\sin w<0.
\tag{G10}
$$

Indeed the angular direction difference is $2S_0\sin w\,b_Y$, while the departure direction has $b_Y$ component $-S_0\sin L$. The equal-observation claim therefore depends on the stated arrival anchor.

A letter follows $\gamma_{1Y}$ out and $\gamma_{2Y}$ back; its inverse swaps the routes, and a neutral letter follows either route and retraces it. They all return to $A$, have length $2S$, and share the complete clock

$$
\mathcal U(\tau)=
\begin{cases}
U_*(\tau),&0\leq\tau\leq S,\\
U_*(2S-\tau),&S\leq\tau\leq2S.
\end{cases}
\tag{G11}
$$

Their midpoint-normal observation is likewise $Q_*$ followed by its reverse, but each letter uses its own arrival normal and resets the reference for the next letter. There is no single fixed arrival anchor for a whole word. A word of $N$ letters repeats (G11) at $\ell=2jS+\tau$, $0\leq j<N$, with equality at every partial history. The closed loop is forward on each outbound half and backward on each return; right-join counts describe the original forward constituents. Temporal transport products put the last letter on the left. With $k$ comparison types, a fixed letter count $N$ gives at most $(2k+1)^N$ words; density concerns the union over all counts. For finitely many targets and a positive tolerance, choose an approximating word for each, then pad with neutral letters to the largest count. These words share the complete history and reset midpoint observation. All actions are registered in one departure frame through (G9).

For the original $m=2$ comparisons, [G10, §4.2, (34)–(37)] also retains an exact distinction between order readouts: the continuous Spin lifts in the two orders have exactly equal half-traces, while their Hopf images of the registered meridional probe separate at order $D^4$. The actual departure probe is $e_A=F_A^{-1}e$; a separately chosen meridian at $A$ cannot replace it. This existing directional readout and the joint generation criterion below answer different questions.

## Affine direction rank and the minimum number of comparisons {#ou-clairaut-affine-rank}

::: {.theorem #thm-ou-clairaut-affine-spin title="Affine spanning under a common Clairaut clock" status="written-proof" proof="pf-ou-clairaut-affine-spin" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4702"}
For fixed $m\geq2,p,u_1$ in (G1)–(G9), there is $D_0=D_0(m,p,u_1)>0$ such that every $0<D<D_0$ and every finite menu $\mathcal Y=\{Y_1,\ldots,Y_k\}\subset S(E)$ satisfy

$$
\overline{\langle\widetilde G_{Y_1}(D),\ldots,
\widetilde G_{Y_k}(D)\rangle}=\mathrm{Spin}(m+1)
\quad\Longleftrightarrow\quad \operatorname{aff}(\mathcal Y)=E.
\tag{A1}
$$

Equivalently, the augmented vectors $(1,Y_j)$ span $\mathbb R\oplus E$. Set $\operatorname{aff}(\varnothing)=\varnothing$; the empty menu generates the identity subgroup. The same equivalence holds at $A$ after common-prefix conjugation. The threshold is independent of menu size, direction separation, affine conditioning, $q,X$, any admissible common prefix, and subsequent word targets or tolerances. For short positive prefixes it can also ensure the positive observation domains in (G10)–(G11).

Exactly $m$ comparison types are necessary and sufficient. For an orthonormal basis $Y_1,\ldots,Y_{m-1}$ of $E$, the menu

$$
\mathcal Y_* =\{Y_1,-Y_1,Y_2,\ldots,Y_{m-1}\}
\tag{A2}
$$

attains the minimum; for $m=2$ it consists of the two opposite directions. Repetitions, inverses and neutral retraces cannot reduce the minimum. A nonempty menu of affine dimension $a<m-1$ has projected actions fixing a common subspace of dimension $m-a-1$. The criterion holds on the entire small-scale interval, although there are $D_n\downarrow0$ at which every individual direction lift has exact finite order $2n$.
:::

::: {.proof #pf-ou-clairaut-affine-spin}
We first obtain exact logarithms, then apply the local generation theorem. The geometric input is the [exact reflected construction](#ou-clairaut-shared-geometry) on this page; its earlier three-dimensional source is [G10, §§1–2, 4].

Along a loop in the angular three-plane, every ambient constant angular vector $Z\in E\cap Y^\perp$ is orthogonal to the normal (G2), is tangent, and has zero ambient derivative, hence is parallel. Thus $G_Y$ fixes that subspace pointwise. For small $D$ its principal logarithm acts only on $\operatorname{span}(e,X,Y)$. Equivariance under the full orthogonal group of $E$ gives the exact form

$$
\begin{aligned}
L_Y(D):=\log G_Y(D)
&=c(D)e\wedge X+(a(D)e+b_1(D)X)\wedge Y,\\
(v\wedge w)z&=\langle v,z\rangle w-\langle w,z\rangle v.
\end{aligned}
\tag{A3}
$$

A skew map on the three-dimensional block has precisely these three coefficients. An isometry fixing $e,X$ and taking $Y$ to another direction preserves the coefficients in the corresponding bases, so they are the same for every $Y$.

Use the curvature convention $R(V,W)=[\nabla_V,\nabla_W]-\nabla_{[V,W]}$, and put $\alpha=H_p(u_1)^{-1}>0$, $V=\alpha e+f_1X$, $V_Y=\alpha e+f_1X_Y$. At $D=0$ the final directions are $t_-,t_+$, respectively, and $t(D)/D\to1$. In normal coordinates at $P$, the four legs after removing the prefix, divided by $D$, converge legwise in $C^1$ to $0,V,V+V_Y,V_Y,0$, with error $O(D)$.

Choose an orthonormal frame with connection form zero at $P$. The linear term of that form integrates to $D^2R(V,V_Y)$ around the loop. Its $O(|x|^2)$ remainder integrates to $O(D^3)$ because position and total variation are both $O(D)$. The rescaled legwise error contributes $O(D^3)$ and transport iteration terms are $O(D^4)$. The connection term in the transport equation has a minus sign, so

$$
G_Y(D)=I-D^2R(V,V_Y)+O(D^3),\qquad
L_Y(D)=-D^2R(V,V_Y)+O(D^3).
\tag{A4}
$$

The geodesic equations and (G7) extend to signed $D$ near zero. These are therefore smooth expansions with a factor $D^2$, allowing the differentiation used below. Isometric equivariance makes the remainders uniform in $Y$.

Differentiating (G2) gives principal curvatures $\sqrt2$ meridionally and $\cos(\sqrt2u)/f(u)$ in each angular direction, up to a common shape-operator sign. The Gauss equation gives the meridional–angular and angular–angular curvature factors

$$
\begin{aligned}
K_m&=-f''(u_1)/f_1>0,& K_t&=(1-f'(u_1)^2)/f_1^2>0,\\
R(e,X)&=-K_me\wedge X,& R(X,Y)&=-K_tX\wedge Y.
\end{aligned}
\tag{A5}
$$

Expanding (A4) yields

$$
\begin{aligned}
D^{-2}c(D)&\longrightarrow c_0=K_m\alpha f_1(\cos\beta-1)\ne0,\\
D^{-2}a(D)&\longrightarrow a_0=K_m\alpha f_1\sin\beta>0,\\
D^{-2}b_1(D)&\longrightarrow b_0=K_tf_1^2\sin\beta>0.
\end{aligned}
\tag{A6}
$$

Every additional principal direction is angular with the same curvature, so this calculation holds in every dimension. Shrink an interval depending only on $p,u_1$ so that $c\ne0$ and $W=ae+b_1X\ne0$.

At a scale in that interval put $d=|W|>0$, $w=W/d$, and choose a unit $v\in\operatorname{span}(e,X)$ such that $(w,v)$ has the orientation of $(e,X)$. Then

$$
w\wedge v=e\wedge X,\qquad
L_Y=w\wedge h_Y,\qquad h_Y=cv+dY\in w^\perp.
\tag{A7}
$$

For a nonempty menu let $H=\operatorname{span}\{h_{Y_j}\}$. The map $(t,Z)\mapsto ct\,v+dZ$ is an isomorphism $\mathbb R\oplus E\to w^\perp$. Subtracting $(1,Y_1)$ from the augmented vectors gives

$$
\dim H=1+\dim\operatorname{span}\{Y_j-Y_1:j\geq2\}
=1+\dim\operatorname{aff}(\mathcal Y).
\tag{A8}
$$

Every $\exp L_{Y_j}$ fixes $(\mathbb Rw\oplus H)^\perp$ pointwise. If the affine span is proper, this space has dimension $m-a-1>0$, preventing density already in $\mathrm{SO}(m+1)$ and hence in Spin. For example, if $Z\ne0$ and $\langle Z,Y_j\rangle=b_*$ for all $j$, then $Z-(db_*/c)v$ is fixed. This also explains why linear spanning of $E$ alone is insufficient.

If the affine span is $E$, then $H=w^\perp$. Linear combinations of the logarithms give all $w\wedge x$, and

$$
[w\wedge x,w\wedge y]=x\wedge y\qquad(x,y\perp w).
\tag{A9}
$$

These maps span $\mathfrak{so}(m+1)$. More generally a menu generates exactly $\mathfrak{so}(\mathbb Rw\oplus H)$, acting by zero on the orthogonal complement. This exact calculation requires no conditioning estimate for the directions.

We next check the actual route lifts. In a local oriented orthonormal frame the Levi–Civita connection is a smooth $\mathfrak{so}(m+1)$ form; lifting through $d\pi$ gives the Spin transport equation starting at $1$. Equivalently, ambient transport satisfies $Q'=(N'N^T-N(N')^T)Q$. On a tangent vector this becomes $Z'=-N(N'\cdot Z)$, whose tangential covariant derivative is zero. This is the actual induced-metric connection, matching vectors continuously at joins without an additional tangent-turn rotation. Its lift tends to $1$ along the shrinking loops, so

$$
\widetilde G_Y(D)=\exp_{\mathrm{Spin}}((d\pi)^{-1}L_Y(D)).
\tag{A10}
$$

Both sides lift the same continuous endpoint family and agree at $D=0$; uniqueness of path lifting fixes the sheet. Reinstating the prefix conjugates by one common Spin transport. The sign of the prefix lift has no effect on conjugation.

Breuillard–Gelander [BG, §2, Theorem 2.1] state that a connected topologically perfect real Lie group has an identity neighborhood $\Omega$ on which exponential and logarithm are inverse, and any finite list in that neighborhood whose logarithms generate the full Lie algebra generates a dense subgroup. Topological perfectness means that the commutator subgroup is dense. For $n=m+1\geq3$, $\mathrm{Spin}(n)$ is connected, and every coordinate bivector is a bracket of two coordinate bivectors using a third index; its Lie algebra is perfect. Let $K$ be the closure of the group commutator subgroup. The small-commutator expansion $\exp(tA)\exp(tB)\exp(-tA)\exp(-tB)=1+t^2[A,B]+O(t^3)$, with $t=\sqrt{|s|}$ and inverses for $s<0$, gives a differentiable curve in $K$ tangent to $[A,B]$ at the identity. Thus $K$ has full Lie algebra, contains an identity neighborhood, and is open. Connectedness gives the whole group. This includes $n=4$; simplicity is unnecessary.

Use the invariant norm $\|Z\|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2)$ and choose $\varepsilon_m>0$ so its exponential ball lies inside $\Omega$ and the logarithm chart. This ball is invariant under common-prefix conjugation. Equations (A3)–(A6) and equivariance give, on a geometric interval,

$$
\sup_{Y\in S(E)}\|(d\pi)^{-1}L_Y(D)\|
\leq C(p,u_1)D^2\qquad(0<D<D_{\rm geom}(p,u_1)).
\tag{A11}
$$

Take $D_0<D_{\rm geom}$ with $C(p,u_1)D_0^2<\varepsilon_m$. This puts the entire direction family in the local theorem's neighborhood at once. The neighborhood is independent of generator count or independence margin. Together with (A9), it proves sufficiency in (A1); the fixed-vector argument proved necessity. The observation-domain restriction can be incorporated into $D_0$, while transport for any admissible prefix still follows by conjugation.

An affine space of dimension $m-1$ needs at least $m$ points to span it. The first two augmented vectors of (A2) separate the constant coordinate and $Y_1$; subtracting the constant part from the others supplies each remaining $Y_j$. Thus the menu attains the lower bound.

Finally, (A7) is a simple plane-rotation logarithm, with common principal angle

$$
\theta(D)=\sqrt{c(D)^2+a(D)^2+b_1(D)^2}
=\kappa D^2+O(D^3),\qquad
\kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
\tag{A12}
$$

The factor after division by $D^2$ is smooth and nonzero, giving $\theta'(D)=2\kappa D+O(D^2)>0$. Every sufficiently large integer $n$ has a unique $D_n\in(0,D_0)$ with $\theta(D_n)=2\pi/n$, and $D_n\sim\sqrt{2\pi/(\kappa n)}$. The identity-sheet Spin lift has half-angle $\pi/n$ and exact order $2n$. All $Y$ have the same angle. These are genuine finite-order scales, yet every affinely spanning menu remains dense there. If $\theta(D)/(2\pi)$ is irrational, individual powers are dense in their circles; the countable scales excluded by that particular argument need not be excluded from joint generation.
:::

The strict boundaries delimit the result. At $D=0$ the loops collapse and all lifts are $1$; at $L=0$ the first turn of the two-join route moves to departure and ceases to be interior. Forward meridians at $p=0$ cannot make right joins; $p\geq r$ prevents strict forwardness; and $f_1=p$ makes the meridional speed vanish. At $f_1=\sqrt2p$, $X_Y=-X$ is independent of $Y$ and $a_0,b_0$ in (A6) vanish. The present nondegeneracy proof does not cover that endpoint, nor does it imply impossibility for other endpoint constructions. For $m=1$ there is no transverse unit direction and Spin is a circle, outside the perfect-group argument. No numerical $D_0$ or uniform threshold towards these boundaries is asserted.

## Loss at a fixed positive scale and recovery on compact bands {#ou-clairaut-scale-coverage}

Preselect $K\geq1$ positive split levels $\mathcal A=(u_1,\ldots,u_K)\in(0,u_0)^K$, allowing repetitions, and put $a_j=f(u_j)/r\in(0,1)$. Impose the following selector as additional data:

$$
z_\gamma=|\cos(\gamma\log2/2)|,\qquad
p_\gamma=rz_\gamma/\sqrt2.
\tag{C1}
$$

This selector is not inferred from RH or geometry. A zero occurrence is covered if some split supports the exact reflected routes (G3)–(G8), with $p=p_\gamma$, strict condition $p<f(u_j)<\sqrt2p$, and middle spherical length $D>0$. We keep the short branch of (G7) with $t(0)=0,t'(0)=1$, require every interval to lie in $f>p$, and require positive prefix and final legs. No winding legs or different route family are added. An undefined branch or failed strict condition contributes no coverage. Set

$$
\begin{aligned}
N(T)&=\sum_{0<\gamma\leq T}m_\gamma,\\
C_T(\mathcal A,D)&=\frac1{N(T)}\sum_{0<\gamma\leq T}m_\gamma
\mathbf1\{\gamma\text{ covered at }(\mathcal A,D)\}.
\end{aligned}
\tag{C2}
$$

The sums run over distinct positive zeros, with analytic orders $m_\gamma$. A zero covered by several splits is counted once with that weight. The denominator is positive for all sufficiently large $T$. Define

$$
\begin{aligned}
b&=\log\sqrt2,& M(s)&=\frac2\pi\arccos(e^{-s}),\\
a_*&=e^{-b/2},& f(u_*)&=ra_*,\\
\sigma&=\sin(\sqrt2u_*)=\sqrt{1-\frac{(1+2ra_*)^2}{2}}>0.
\end{aligned}
\tag{C3}
$$

where $s\geq0$ and $u_*\in(0,u_0)$ is unique. For every $D>0$ put

$$
\theta_D=\min\{\sigma D,\pi/6\},\qquad
\ell_D=b+\log\cos\theta_D,\qquad b/2<\ell_D<b.
\tag{C4}
$$

The final inequalities use $\cos(\pi/6)>2^{-1/4}=e^{-b/2}$.

::: {.theorem #thm-ou-clairaut-fixed-scale-coverage title="Coverage loss and recovery at a fixed positive Clairaut scale" status="written-proof" proof="pf-ou-clairaut-fixed-scale-coverage" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4703"}
Under the RH, Landau and zero-counting inputs at the common fixed revision specified in the proof, use selector (C1) and the strict reflected routes above. Then:

1. When a scale may be chosen separately at each legal phase, the greatest limiting eligible fraction among $K$ fixed positive splits is exactly $F_K=M(Kb)=2\arccos(2^{-K/2})/\pi$. The widths $a_j=2^{-j/2}$, $j=1,\ldots,K$, attain it and are the only optimal widths up to permutation. If a split may also be selected separately for each $z>0$, the limiting fraction is one.
2. Every fixed $D>0$ has a strict loss uniform over all catalogues:

$$
\limsup_{T\to\infty}\ \sup_{\mathcal A\in(0,u_0)^K}
C_T(\mathcal A,D)\leq M(K\ell_D)<F_K.
\tag{C5}
$$

   The catalogue inside the supremum may vary with $T$. This is an upper bound, not an exact fixed-$D$ optimum or a limiting law for the full admissibility set.
3. Fix $m\geq2$ and $\varepsilon>0$. For the dyadic catalogue $\mathcal A^*$ there are explicit strict compact phase bands $R_h$ of (C18), one prefix scale $L>0$, and $D_\varepsilon>0$, all independent of $T$, such that every $0<D<D_\varepsilon$ admits the exact comparisons on all retained phases, and

$$
\liminf_{T\to\infty}C_T(\mathcal A^*,D)
\geq\mu(R_h)>F_K-\varepsilon.
\tag{C6}
$$

   One fixed menu (A2) generates densely in $\mathrm{Spin}(m+1)$ at every retained momentum and every such $D$. More generally every finite direction menu obeys (A1) with the same $D_\varepsilon$, independent of its size or affine conditioning. Consequently

$$
\lim_{D\downarrow0}\liminf_{T\to\infty}C_T(\mathcal A^*,D)
=\lim_{D\downarrow0}\limsup_{T\to\infty}C_T(\mathcal A^*,D)=F_K.
\tag{C7}
$$

   The retained bands themselves have an actual limiting occurrence fraction. Equation (C7) recovers upper and lower densities as the scale shrinks; it assumes no null-boundary claim for the full fixed-$D$ admissibility set.
:::

::: {.proof #pf-ou-clairaut-fixed-scale-coverage}
### Zero normalization and the pointwise optimum

We first specify the exact arithmetic inputs, all at the common revision in [Sources and fixed code](#ou-clairaut-sources). The `riemannHypothesis` of [RH] comes from `New.zeta_zeros_on_line New.grh`. In [ZD], `IsNontrivialZero` means a zero in the open critical strip, `zeroMult` is the natural-number analytic order of `riemannZeta`, `zerosIn A B` uses $A<\Im\rho\leq B$, and `Ncount` sums those orders over that set. The canonical configuration uses the same carrier and weights; `zetaZeroConfig_N` identifies its count with `Ncount`. The parameter-free `zetaZeroData` of [ZC] is exhaustive and duplicate-free. The `multiplicity_spec` of [ZE] gives a positive exact order through a local factorization as $(z-\rho)^m$ times an analytic nonvanishing unit, and `classicalZeta` is definitionally `riemannZeta`. Uniqueness of analytic order identifies the stored weight with `zeroMult`; enumeration supplies no second factor of multiplicity.

The `PositiveZetaZero` of [PZ] is a distinct strip zero with positive imaginary part, with `ordinate j = j.val.im`. Through the inclusive-cutoff bridge used by [L], membership in `positiveCutoff rh T` of [PC] is exactly $\Im(j)\leq T$. Since [PH] defines `phase v t = exp(v * I * t)`, the literal conclusion of [L] is

$$
\frac1T\sum_{0<\gamma\leq T}m_\gamma e^{i\gamma\log x}
\longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x}
\qquad(x>1\text{ fixed}).
\tag{C8}
$$

At integer $x$, [LM] defines `realMangoldt x` as $\Lambda(\lfloor x\rfloor)$, and it is zero otherwise. At fixed $x=2^n$, $n\geq1$, it equals $\log2$. The RH input converts $x^\rho$ into $\sqrt x$ times this phase. There are no harmonic weights or symmetric $|\gamma|$ cutoffs here.

The Riemann–von Mangoldt `main` field of [W], supplied by `zetaRiemannVonMangoldt` in [ZC], counts $(T,2T]$, with $\ell_1(T)=\log(T/(2\pi))+2\log2-1$. Substitution of $T/2$ gives

$$
N(T)-N(T/2)=\frac{T}{4\pi}
\left(\log\frac{T}{4\pi}+2\log2-1\right)+O(\log T).
\tag{C9}
$$

Thus eventually $N(T)\geq cT\log T$ and $T/N(T)\to0$. For each fixed $n\geq1$, take $x=2^n$ in (C8) and multiply by $T/N(T)$. The normalized Fourier coefficients of $\gamma\log2$ modulo $2\pi$ tend to zero. Negative coefficients are conjugates and the constant coefficient is one. Uniform approximation of continuous circle functions by trigonometric polynomials proves Haar equidistribution with these exact multiplicity weights. This is the normalization of [G10, §8].

For a Haar phase $\phi$, $z=|\cos(\phi/2)|$ has distribution

$$
\begin{aligned}
\Pr(z\geq t)&=\frac2\pi\arccos t\quad(0\leq t\leq1),\\
g(y)&=\frac2{\pi\sqrt{e^{2y}-1}},\quad y=-\log z>0,\\
\int_0^s g(y)\,dy&=M(s).
\end{aligned}
\tag{C10}
$$

Indeed $\phi/2$ is uniform on $[0,\pi)$ and the two retained endpoint intervals each have length $\arccos t$. The distribution of $z$ is continuous. Write $\mu$ for the pushforward to $y$; its density $g$ is strictly decreasing and has an integrable singularity at zero. The never-covered point $z=0$ corresponds to $y=+\infty$ and has zero limiting weight.

The pointwise split condition is exactly

$$
a<z<\sqrt2a,\qquad
I(a)=(-\log a-b,-\log a)\cap[0,\infty).
\tag{C11}
$$

Each split has log length at most $b$. If a measurable $E_0\subset[0,\infty)$ has length at most $s>0$, the length of $E_0\setminus[0,s]$ is at most that of $[0,s]\setminus E_0$. On the former $g\leq g(s)$, on the latter $g\geq g(s)$. Integration gives $\int_{E_0}g\leq M(s)$. Strict decrease makes equality possible exactly when $|E_0|=s$ and $E_0=[0,s]$ up to a null set. Integrability permits $g(0)=+\infty$ in this argument.

Rearrangement applied to the union of $K$ intervals (C11) gives $M(Kb)$. The widths $a_j=e^{-jb}$ tile $(0,Kb)$ up to endpoints and attain it. Conversely, equality forces total length $Kb$, no positive-length overlaps or clipping, and a union equal almost everywhere to $(0,Kb)$. Ordering the $K$ length-$b$ intervals then forces endpoints $0,b,\ldots,Kb$, proving uniqueness up to permutation. Their finitely many endpoints have zero limiting weight by (C10), so these are actual pointwise limiting fractions. This preserves the earlier finite-$K$ computation. For any $0<z\leq1$, one can strictly choose $a\in(z/\sqrt2,\min\{z,1\})$ and then a local scale by (G7). This gives the phase-dependent fraction one of [G10, §8]; in particular $F_1=1/2$.

### Turning distance and a uniform bound for moving catalogues

On the positive half, $f'=-\sin(\sqrt2u)<0$. After a legal split $u_j$ of width $ra$, there is a unique turning level $u_t>u_j$ with $f(u_t)=p$. The remaining angular distance is the finite improper integral

$$
A(p,u_j)=\int_{u_j}^{u_t}\frac{p\,du}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{C12}
$$

A strictly forward middle leg must still have $f(u_2)>p$ at its endpoint, so necessarily $D<A(p,u_j)$. Equality would place the join at $\dot u=0$, contrary to the route convention. This condition precedes the meeting-root and final-leg requirements.

If $a\leq a_*$, then $u_j\geq u_*$ and $|f'|\geq\sigma$ throughout $[u_j,u_t]$. Substitution $v=f(u)$ gives the explicit upper bound

$$
A(p,u_j)\leq\frac1\sigma\int_p^{ra}
\frac{p\,dv}{v\sqrt{v^2-p^2}}
=\frac1\sigma\arccos\frac{p}{ra}.
\tag{C13}
$$

The square-root endpoint is integrable because $p>0$ and $|f'(u_t)|\geq\sigma$. From $D<A$, (C1), and the decreasing cosine on $[0,\pi]$, we obtain the necessary condition

$$
a<z<\sqrt2a\cos\theta_D.
\tag{C14}
$$

Indeed $\arccos(z/(\sqrt2a))>\sigma D\geq\theta_D$. If this is impossible, no admissible middle leg exists. The corresponding $y$ interval has length at most $\ell_D$ after clipping. If $a>a_*$, (C11) alone gives $0\leq y<-\log a<b/2<\ell_D$. These two cases cover every placement, including splits near the waist where a positive lower bound on $|f'|$ alone would fail. Thus the union of envelopes for any $K$ splits has length at most $K\ell_D$ and reference mass at most $M(K\ell_D)$.

To use this uniformly for catalogues moving with $T$, pointwise equidistribution for fixed intervals is insufficient. Let $\nu_T$ assign weight $m_\gamma/N(T)$ to each $z_\gamma$, and let $\nu$ be the limiting probability measure (C10). Then $\nu_T\Rightarrow\nu$, and the limiting CDF $F(t)=1-2\arccos(t)/\pi$ is continuous on $[0,1]$, including both endpoints. Extend the CDFs to all real $t$, and put

$$
F_T(t)=\nu_T((-\infty,t]),\qquad
\Delta_T=\sup_t|F_T(t)-F(t)|\longrightarrow0.
\tag{C15}
$$

For a direct proof, uniform continuity gives a finite grid whose adjacent $F$ increments are at most $\delta$. Weak convergence gives convergence at every grid point. Monotonicity bounds the error between grid points by the largest grid error plus $\delta$. For $t<0$ or $t\geq1$, both CDFs are exactly zero or one, respectively; convergence at $t=0$ follows because the limit has no atom there. Let $\delta\downarrow0$. Continuity also gives $|F_T(t-)-F(t)|\leq\Delta_T$. Hence every interval $J$, with any choice of included endpoints, including singletons, intervals containing $0$ or $1$, and the empty interval, satisfies

$$
|\nu_T(J)-\nu(J)|\leq2\Delta_T.
\tag{C16}
$$

Express its mass as a difference of two left or right CDF values; singleton jumps are also at most $2\Delta_T$.

Under the fixed coordinate correspondence $z=e^{-y}$, use the closed envelope $[a,1]$ when $a>a_*$ and $[a,\min\{1,\sqrt2a\cos\theta_D\}]$ when $a\leq a_*$. Interpret the latter as empty if its upper endpoint is smaller. These envelopes contain every covered phase. Their $y$ images obey the length bounds above, and endpoint inclusion changes neither length nor $\nu$ mass. Merge them into at most $K$ disjoint intervals and apply (C16). For every catalogue and sufficiently large $T$,

$$
C_T(\mathcal A,D)\leq M(K\ell_D)+2K\Delta_T.
\tag{C17}
$$

The error is independent of the catalogue. Supremizing and taking limsup proves (C5). The argument needs only positive normalized empirical weights, a continuous limiting CDF, and fixed finite $K$; no rate for $\Delta_T$ or uniform-in-frequency Landau theorem is used.

### Common geometry and Spin thresholds on strict compact bands

For dyadic widths $a_j=e^{-jb}$, choose $0<h<b/2$ and retain the explicit phase bands and momentum intervals

$$
\begin{aligned}
R_h&=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\\
Z_{j,h}&=[a_je^h,\sqrt2a_je^{-h}],\\
P_{j,h}&=[ra_je^h/\sqrt2,ra_je^{-h}].
\end{aligned}
\tag{C18}
$$

For every $p\in P_{j,h}$,

$$
\begin{gathered}
e^h\leq\frac{ra_j}{p}\leq\sqrt2e^{-h},\\
1<e^{2h}\leq\frac{(ra_j)^2}{p^2}\leq2e^{-2h}<2.
\end{gathered}
\tag{C19}
$$

Thus $p>0$, $f_j-p>0$, and $2p^2-f_j^2>0$ have uniform positive margins over the finite collection of parameter intervals. Moreover,

$$
\mu(R_h)=\sum_{j=1}^K
\bigl(M(jb-h)-M((j-1)b+h)\bigr)\longrightarrow F_K
\qquad(h\downarrow0).
\tag{C20}
$$

This includes the integrable endpoint at $y=0$. Choose $h$ to make the mass greater than $F_K-\varepsilon$ before any zero cutoff is selected.

Now apply (G3)–(G8) in this page's [shared geometry](#ou-clairaut-shared-geometry) with $u_1=u_j$ and $p\in P_{j,h}$, without defining another route family. The parameter set $\{(j,p):1\leq j\leq K,p\in P_{j,h}\}$ is compact. By (C19), the vector field $du/dw=f\sqrt{f^2-p^2}/p$ is smooth on a neighborhood of it. Compactness supplies one signed angular-time interval on which the flow stays in the regular chart with $u>0,f>p$ and preserves the strict right-join range. In (G7), $|F_t(0,0;p,j)|=S_0$ is uniformly bounded below. The parameter-dependent implicit function theorem gives a common interval with unique small root $t(D;p,j)=D+O(D^2)$. Finitely many local parameter charts suffice, and their roots agree on overlaps by uniqueness. Shrink the interval so that $D/2<t<2D$; flowing for the additional time $t$ gives $u_+>u_2$ with $f>p$ throughout.

Choose one small $L>0$ so the backward angular flow by $L$ for every parameter stays in the same strict regular region. The positive prefix, middle and final legs of (G5)–(G7) then give exactly one and two interior right joins. The nonzero $\sin\beta_2$ component in (G6) changes the great-circle plane, preserving full-body routes rather than the fixed oriented-section routes of [S]. Equation (G8) is the exact common clock in each $(j,p,D,L)$ experiment, and (G10) strictly separates departure observations. As $L,D\to0$, all normals approach the split normal uniformly over compact parameters and directions. Choosing $L$ uniformly small first, then shrinking the common $D$ threshold, makes all endpoint overlaps positive. Arrival observations and their logarithms agree at every time, always using each pair's own arrival normal.

The compact-parameter Spin conclusion also needs a uniform proof, rather than an infimum of unexplained pointwise thresholds. Apply (A3)–(A6) with $u_1,f_1$ replaced by $u_j,f_j$. The rescaled four-leg loop converges legwise in $C^1$ to the corresponding parallelogram. Smooth flow, meeting roots and transport equations extend to signed $D$ on the chosen neighborhoods, so the $O(D^3)$ remainder of (A4) is uniform over the compact parameter set. Equivariance makes it uniform over the entire direction sphere. The three leading coefficients in (A6) are continuous and bounded away from zero in absolute value on (C18)–(C19); the same positive lower bounds hold for $\alpha$, curvature factors and strict angle margins. Consequently one common interval satisfies

$$
\begin{gathered}
c(D;p,j)\ne0,\qquad W(D;p,j)\ne0,\\
\sup_{j,p,Y}\|(d\pi)^{-1}L_Y(D;p,j)\|\leq C_hD^2.
\end{gathered}
\tag{C21}
$$

Equations (A7)–(A9) are exact algebra at each parameter: a proper affine span leaves a positive-dimensional fixed complement, while a full affine span generates the full Lie algebra. The actual route lifts are still (A10), with common-prefix conjugation (G9). The first proof checked connectedness, topological perfectness of Spin and all hypotheses of [BG]. Its same invariant exponential ball, together with (C21), puts all parameters and directions in the local generation neighborhood simultaneously. This gives (A1) on one common small-scale interval, independently of menu size or conditioning. Fixing (A2) once gives full Spin generation with the minimum $m$ comparisons at every retained phase; for $m=2$ the menu is still exactly $\{Y_1,-Y_1\}$.

Choose $D_\varepsilon$ below the geometric, positive-observation, logarithm-chart and local-generation thresholds, then choose any one $0<D<D_\varepsilon$. The fixed data are the profile, $K,m$, catalogue, $h,q,X$, direction menu, prefix angular scale $L$, and angular scale $D$. None depends on $T$ or later word targets or tolerances. Momentum is prescribed by the phase; the selected split index, $\beta,u_-,u_2,u_+,t$, body leg lengths, arrivals and clock may vary with $(j,p)$. The clock is common within each experiment, with no common body length across momenta or common arrival across directions. Closed letters and neutral padding have the histories (G11); density still permits unbounded letter counts.

Every occurrence with $y_\gamma\in R_h$ is covered by its assigned split and has the full Spin menu above. The bands have finitely many endpoints, all of zero limiting weight by (C10), so their empirical multiplicity fraction converges to $\mu(R_h)$, proving (C6). Conversely, pointwise legality always implies (C11), so the limsup for the fixed dyadic catalogue is at most $F_K$. For every $\varepsilon$, the lower bound holds for all $0<D<D_\varepsilon$; squeezing gives both outer limits in (C7). No interchange of the $T,D$ limits is made, and no existence of a full fixed-$D$ coverage limit or exact fixed-$D$ optimizing catalogue is proved.
:::

## The existing rational inverse-Gauss construction {#ou-clairaut-rational-credit}

Alongside the continuous geodesic comparisons, [G10, §§5–6] and [R] give a separate rational normal-arc example. Its established finite input is two closed rational normal-sample loops at $D=0.08$, based at $N_*=(7,24,0,0)/25$, with angular frame $q=(1,0,0)$, $X=(0,3/5,4/5)$, $Y_1=(0,-4/5,3/5)$ and common tangent meridian $(24,-7,0,0)/25$. The second loop is the reflection of the first fixing $q,X$ and reversing $Y_1$. In one common rational orthonormal tangent frame, the established exact integer assertions give Spin numerators $a,b$ satisfying

$$
\begin{gathered}
a_0,b_0>0,\qquad a_0^2|b|^2=b_0^2|a|^2,\\
3|a|^2<4a_0^2<4|a|^2,\qquad
3|b|^2<4b_0^2<4|b|^2,\qquad
a_{\rm vec}\times b_{\rm vec}\ne0.
\end{gathered}
\tag{R1}
$$

The tangent rotation traces $4a_0^2/|a|^2-1$ and $4b_0^2/|b|^2-1$ lie in $(2,3)$; principal angles agree and axes are nonparallel. The source records 52 edges per loop and, separately, one tagged 208-transition guarded Ω-FRACTRAN commutator execution. This is neither a replay of every word nor a higher-dimensional compiler. This page credits those recorded assertions and successful replay, without a new execution.

For consecutive rational unit normals $N,P$ with $c_N=N\cdot P>-1$, the minimal normal rotation is

$$
B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c_N}.
\tag{R2}
$$

It rotates $N$ to $P$ through the minor angle on $\operatorname{span}(N,P)$ and is the identity on its orthogonal complement. It is therefore rational, special orthogonal and orthogonally equivariant, with inverse $C(N,P)$. Along the minor normal great-circle arc it solves the ambient connection equation in the first proof. The inverse Gauss map on the belt $|N_0|<1/\sqrt2$ is

$$
\begin{aligned}
u&=\frac{\arcsin N_0}{\sqrt2},\\
n&=\frac{N_{\rm vec}}{\sqrt{1-N_0^2}},\qquad
\mathcal X=\mathcal X(u,n).
\end{aligned}
\tag{R3}
$$

The existing replay checks $|N_0|,|P_0|<1/2$ and $N\cdot P\geq1/2$. For $z_t=(1-t)N+tP$, $|z_t|^2\geq(1+N\cdot P)/2\geq3/4$ and $|(z_t)_0|<1/2$. Thus the entire normalized chord, which parametrizes the minor arc, has first coordinate of magnitude less than $1/\sqrt3<1/\sqrt2$. Every edge has an actual inverse-Gauss body path, and (R2) is its exact Levi–Civita transport. Reversing the vertices gives exact inverse transport, and the reused base supplies common tangent registration.

Extend the rational angular frame to $Y_1,\ldots,Y_{m-1}$. Copy the first loop by rational isometries fixing $q,X$ and exchanging $Y_1,Y_j$, and take the reflected copy for $-Y_1$. This gives the $m$ rational loops indexed by (A2). They fix additional orthogonal directions, with equal angle and trace in their nontrivial three-dimensional blocks; the exact logarithms still have form (A3). The original $\pm Y_1$ pair's nonparallel axes force $c\ne0,W\ne0$, since either degeneracy would make the logarithms coaxial. Thus (A7)–(A9) apply again.

Each rational block has infinite order. Otherwise its eigenvalues would be roots of unity, making its trace a rational algebraic integer and hence an integer, contrary to $2<\operatorname{tr}<3$. Its angle divided by $2\pi$ is irrational, so powers of each continuous edge lift are dense in the corresponding Spin circle; the other sheet has the same property. The generated group's closure contains those circles and their Lie algebras. Equations (A8)–(A9) give the full Lie algebra for (A2), so the closure is an open subgroup of connected Spin and is the whole group. Fewer than $m$ members of this template leave a nonzero fixed complement; the minimum is again exactly $m$.

This preserves the earlier $m=2$ contributions: equal angles, distinct axes, individual infinite order, exact rational transport and the guarded replay. Spherical shooting to select samples was numerical; (R1) and subsequent rational identities concern the selected finite samples. Their inverse-Gauss paths generally have neither body-geodesic legs nor exact right joins. The pointwise clock and arrival-profile equalities (G8), (G11) belong to the original exact comparison family and do not transfer to these paths by sampling approximation.

## Sources and fixed code {#ou-clairaut-sources}

[G10] supplies the three-dimensional reflected geometry, common base and word clocks; its §4.1 uses irrational individual circle angles to prove two-control density outside a countable exceptional set. Theorem 1 here removes that scale exclusion through exact affine rank and [BG], and extends the result to $S^m$. Theorem 2 retains the pointwise finite-catalogue optimum and proves fixed-scale loss and compact-parameter recovery. The fixed oriented-section classification [S] concerns a different restricted family. The earlier manuscripts below are credited at immutable source revisions; the geometry needed for both proofs has been given in full on this page.

- **[BG]** E. Breuillard and T. Gelander, *On dense free subgroups of Lie groups*, Journal of Algebra **261**(2), 448–467 (2003), [DOI 10.1016/S0021-8693(02)00675-0](https://doi.org/10.1016/S0021-8693(02)00675-0), [fixed primary version, §2, Theorem 2.1](https://arxiv.org/abs/math/0206236v2). This DOI supports the imported local Lie-group theorem.
- **[G10]** *Common clocks and different transports on the minimal arc body*, [fixed source](https://github.com/the-omega-institute/trureturing-books/blob/92fc6fd6f60fe378d649d93131f57875fdb77243/books/omega-unification/en/appendix-g-clairaut-full-body.md): §§1–2 for routes, §4 for word histories, §§5–6 for rational samples and replay, and §8 for the selector and zero normalization.
- **[R]** *clairaut-holonomy-replay.py*, [fixed experimental source](https://github.com/the-omega-institute/trureturing-experiments/blob/63e3e0abb709cd5dda309883d0b75eabc1890379/experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py). The separation between finite integer assertions and numerical shooting is described in [G10, §6].
- **[S]** *One and Two Right Turns under a Common Clairaut Clock*, [fixed oriented-section classification source](https://github.com/the-omega-institute/trureturing-books/blob/366ef2de69e2d9defa639ab25f42b8bfb73edb38/books/omega-unification/en/appendix-g-clairaut-clock-right-turns.md).
- **[RH]** [GRH.lean, `riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18).
- **[L]** [LandauFixed/Cutoff.lean, `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86), and [LandauUniformCutoff.lean, inclusive-cutoff bridge](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59).
- **[ZD]** [ZetaCore/Statement.lean, zero and multiplicity definitions](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47), and [StatementSeamClosed.lean, `zetaZeroConfig_N`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35).
- **[ZC]** [UnconditionalCanonicalZeroData.lean, `zetaRiemannVonMangoldt`, `zetaZeroData`, `zetaZeroData_exhaustiveUnique`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41).
- **[ZE]** [ZeroSum.lean, `HasZetaZeroMultiplicity`, `ZeroData.multiplicity_spec`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32), and [Convention.lean, `classicalZeta`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36).
- **[PZ]** [ZetaOrdinatePhaseStiffness.lean, positive zeros and `ordinate`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21).
- **[PC]** [RHRootWeightedSine.lean, `positiveCutoff`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163).
- **[PH]** [DirichletPolynomialMeanSquare.lean, `phase`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22).
- **[LM]** [LandauFixed/Vertical.lean, `realMangoldt`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94).
- **[W]** [ZetaCore/Hypotheses.lean, `RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75), and [ZetaCore/Defs.lean, `l`, `ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290).
