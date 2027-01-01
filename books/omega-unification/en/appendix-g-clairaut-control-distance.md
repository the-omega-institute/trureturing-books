# Control-distance limit for equal-slot Clairaut comparisons

The exact reflected comparisons in *Sharp comparison counts under a common Clairaut
clock* [Q] have a target-dependent limiting cost on the registered full Spin group. The
limit is the minimum-time distance whose horizontal unit ball is the signed convex hull
of the limiting normalized comparison logarithms. The convergence is uniform over
targets for a fixed strictly admissible geometry and a fixed spanning direction menu. It
is also uniform over the fixed strict compact phase bands of [G]. Common scalar
histories and the inradius of that hull do not determine the distance: two actual
six-direction physical menus below have exactly the same histories and inradius, but
different, noncongruent limiting distances.

All rotation angles below are **orthogonal plane-rotation angles**. Thus a Spin lift of
an angle-$\theta$ plane rotation has trigonometric half-angle $\theta/2$. This
normalization and the positive common prefix are essential.

## 1. Hypotheses, definitions and quantifiers

Fix $m\geq2$, put $n=m+1$, and let $G=\operatorname{Spin}(n)$, with covering
$\pi:G\to\operatorname{SO}(n)$. Use the bi-invariant Riemannian distance $d_G$ induced
by

$$
 |Z|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2).
 \tag{1}
$$

Fix the reflected route of [G, (G1)–(G11)]: its strict momentum and split $0<p<r$,
$0<u_1<u_0$, $p<f(u_1)<\sqrt2p$, its spherical base $q$, unit tangent $X$, and an
admissible **fixed positive** prefix angular length $L$. Fix a finite menu $\mathcal
Y=\{Y_1,\ldots,Y_k\}\subset S(E)$, $E=X^\perp\cap T_qS^m$, with
$\operatorname{aff}(\mathcal Y)=E$. These data are chosen before the small middle
angular length $D>0$, targets, and accuracies.

Let $s_j(D)\in G$ be the actual continuously lifted comparison at the common departure
frame. Its exact logarithm is

$$
 s_j(D)=\exp(\theta(D)B_j(D)),\qquad |B_j(D)|=1,
 \qquad B_j(D)\longrightarrow B_j(0).
 \tag{2}
$$

Section 2 specifies these vectors directly from the physical route, including the sheet
and registration. Define

$$
 \mathcal C_D=\operatorname{conv}\{\pm B_j(D):1\leq j\leq k\},
 \qquad D\geq0.
 \tag{3}
$$

For $D=0$, this means the limiting hull, not logarithms of the collapsed identity
letters. Let $d_D$ be the minimum-time control distance defined by

$$
 d_D(x,y)=\inf\{T\geq0:\ g(0)=x, g(T)=y,
                 \ \dot g(t)=B(t)g(t),\ B(t)\in\mathcal C_D\text{ a.e.}\}.
 \tag{4}
$$

The fields here generate left multiplication and are right invariant. The hull is
symmetric and contains zero, so the distance is reversible and waiting is allowed. The
proof below establishes finiteness and the local estimates required to make (4) a
metric.

For $\epsilon>0$, define the actual whole-slot count

$$
 \begin{split}
 \ell_\epsilon(D,g)=\min\{N\in\mathbb Z_{\geq0}:\ &
 W=a_N\cdots a_1,\quad
 a_i\in\{1,s_1(D)^{\pm1},\ldots,s_k(D)^{\pm1}\},\\[-2mm]
 &d_G(W,g)\leq\epsilon\}.
 \end{split}
 \tag{5}
$$

Set this to infinity if necessary. Each neutral slot is counted once; deleting neutral
slots shows that the minimum agrees with the core-word minimum. The empty word is
permitted. In physical body time every slot has duration $2S(D,L;p,u_1)>0$. Consequently
the least physical time is

$$
 \mathsf T_\epsilon(D,g)=2S(D,L;p,u_1)\ell_\epsilon(D,g),\qquad
 \frac{\theta(D)}{2S(D,L;p,u_1)}\mathsf T_\epsilon(D,g)
       =\theta(D)\ell_\epsilon(D,g).
 \tag{6}
$$

::: {.theorem #thm-ou-clairaut-control-distance title="Control-distance limit for equal-slot Clairaut comparisons" status="written-proof" proof="pf-ou-clairaut-control-distance" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4736"}
For the fixed data above there are positive constants $D_*,\epsilon_*,C,C_{\rm round}$
such that, whenever

$$
 0<D<D_*,\qquad 0<\epsilon\leq\epsilon_*,\qquad
 C_{\rm round}\theta(D)\leq\epsilon,
 \tag{7}
$$

every count in (5) is finite, and for every $g\in G$

$$
 \begin{split}
 d_0(1,g)-C(\sqrt D+\sqrt\epsilon)
 &\leq\theta(D)\ell_\epsilon(D,g)\\
 &\leq d_0(1,g)+C\sqrt D+2\theta(D).
 \end{split}
 \tag{8}
$$

In particular, if $D\downarrow0$, $\epsilon(D)\downarrow0$, and
$\theta(D)/\epsilon(D)\to0$, then

$$
 \sup_{g\in G}
 \left|\frac{\theta(D)}{2S(D,L;p,u_1)}
                  \mathsf T_{\epsilon(D)}(D,g)-d_0(1,g)\right|\longrightarrow0.
 \tag{9}
$$

Since $\theta(D)\asymp D^2$, every choice $\epsilon(D)=D^a$, $0<a<2$, is sufficient. The
more explicit constant condition (7), together with $\epsilon(D)\to0$, also suffices. No
assumption $D=o(\epsilon)$ is needed.

The same constants can be chosen for all parameters in any one fixed strict compact
family of these routes, with one fixed positive admissible prefix angular length and one
fixed affinely spanning menu in fixed transverse coordinates. In particular this applies
to the finitely many strict bands of [G, (C18)–(C21)]. The supremum in (9) may then
include all parameters in those bands, with each parameter's own $d_0,\theta,S$. It does
**not** compare clocks at different momenta, take a common distance independent of
momentum, or assert uniformity for varying menus approaching loss of affine rank.

For $m=3$, at the same fixed physical geometry and in the same registered frame, the
transverse menus with angles

$$
 \begin{split}
 \mathcal Y_A&=\{0^\circ,45^\circ,90^\circ,180^\circ,225^\circ,270^\circ\},\\
 \mathcal Y_B&=\{0^\circ,30^\circ,90^\circ,180^\circ,210^\circ,270^\circ\}
 \end{split}
 \tag{10}
$$

give equal scalar whole-slot histories and equal exact signed inradius at every
sufficiently small $D$, yet their limiting distances differ. Their horizontal unit balls
are not related by any orthogonal change of registered frame, in particular by no Spin
conjugacy. Thus the assertion that “common whole-slot scalar histories and signed
inradius determine the limiting registered transport distance” is false within the
actual physical family.

:::

The new content is this specialization to the exact registered physical letters, the
justified joint limit, and the physical counterexample. Bounded cumulative coefficient
error in integer control approximation [SBD] and the step-two ball-box mechanism [J] are
established prior methods. The particular estimates used here are proved below.

::: {.proof #pf-ou-clairaut-control-distance}

## 2. The exact physical input and the limiting hull

The physical route is determined by the following profile.

$$
 \begin{gathered}
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2,\\
 \mathcal X(u,q)=(U(u),f(u)q),\qquad
 g_{\rm body}=du^2+f(u)^2g_{S^m},\qquad
 N(u,q)=(\sin(\sqrt2u),\cos(\sqrt2u)q).
 \end{gathered}
 \tag{11}
$$

Write $e=\partial_u$, $f_1=f(u_1)$, and

$$
 \beta=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\qquad
 X_Y=\cos\beta X+\sin\beta Y,
 \qquad H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
 \tag{12}
$$

A forward unit-speed body geodesic has $\dot u=\sqrt{1-p^2/f(u)^2}$ and spherical
arclength derivative $dw/du=H_p$. The common prefix ends at $P=\mathcal X(u_1,q)$, with
angular tangent $X$; its departure level is determined by $\int_{u_-}^{u_1}H_p=L$. The
two middle legs have angular tangents $X,X_Y$, length $D$, and common level $u_2$
determined by $\int_{u_1}^{u_2}H_p=D$. Their reflected final geodesic legs use the small
meeting root $t(D)>0$. If $C_0=\cos(\beta/2)$, $S_0=\sin(\beta/2)$, and
$\beta_2=\arccos(1-f(u_2)^2/p^2)$, that root solves exactly

$$
 S_0\sin D\cos t+
 (S_0\cos\beta_2\cos D-C_0\sin\beta_2)\sin t=0.
 \tag{13}
$$

At $(t,D)=(0,0)$ the derivatives are $-S_0,S_0$, respectively, so $t(D)=D+O(D^2)>0$. The
arrival level satisfies $\int_{u_2}^{u_+}H_p=t(D)$. The reflected spatial paths and
their tangents are [G, (G5)–(G7)]; those formulas, composed with (12), give the actual
body geodesics, one with one interior right join and one with two. The positive prefix
keeps the first join interior. All levels, the meeting root, and the forward body length
$S$ are independent of $Y$.

Let $T_{iY}$ be post-split parallel transport along the two routes, and $F_A$ the common
prefix transport. The sign convention is $G_Y=T_{2Y}^{-1}T_{1Y}$, followed by departure
registration $F_A^{-1}G_YF_A$. Define $(x\wedge y)z=\langle x,z\rangle y-\langle
y,z\rangle x$. The verified route computation [G, (A3)–(A7)] gives the exact principal
orthogonal logarithm

$$
 \begin{split}
 L_Y(D)&=c(D)e\wedge X+(a(D)e+b_1(D)X)\wedge Y\\
       &=w_D\wedge(c(D)v_D+d_\perp(D)Y),\\
 d_\perp&=\sqrt{a^2+b_1^2},\qquad w_D=(ae+b_1X)/d_\perp,\qquad
 w_D\wedge v_D=e\wedge X,\quad |v_D|=1.
 \end{split}
 \tag{14}
$$

The coefficients are independent of $Y$. Indeed, constant ambient angular vectors
perpendicular to $X,Y$ are parallel on the entire loop. Its action is confined to
$\operatorname{span}(e,X,Y)$, and orthogonal equivariance in $E$ leaves exactly the
three coefficients in (14).

Put $\alpha=H_p(u_1)^{-1}$, $K_m=-f''(u_1)/f_1>0$, and $K_t=(1-f'(u_1)^2)/f_1^2>0$. The
source's curvature calculation is

$$
 \begin{gathered}
 c=D^2c_0+O(D^3),\qquad a=D^2a_0+O(D^3),\qquad
 b_1=D^2b_0+O(D^3),\\
 c_0=K_m\alpha f_1(\cos\beta-1)<0,\qquad
 a_0=K_m\alpha f_1\sin\beta>0,\qquad
 b_0=K_tf_1^2\sin\beta>0,\\
 \theta(D)=\sqrt{c^2+d_\perp^2}
       =D^2\kappa+O(D^3),\qquad
 \kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
 \end{gathered}
 \tag{15}
$$

For clarity, the underlying small loop divided by $D$ tends to the parallelogram with
sides $\alpha e+f_1X$ and $\alpha e+f_1X_Y$; its transport logarithm is $-D^2R(\alpha
e+f_1X,\alpha e+f_1X_Y)+O(D^3)$. Using $R(e,X)=-K_me\wedge X$ and $R(X,Y)=-K_tX\wedge Y$
gives precisely (15). The signed-$D$ smooth extension of the route and transport
equations makes each rescaled coefficient smooth at zero. These statements, with uniform
remainders over strict compact parameters, are proved in [G, (A4)–(A6), (C18)–(C21)].

Choose either prefix Spin lift $\widetilde F_A$; its sign cancels in conjugation. On
$w_D^\perp=\mathbb Rv_D\oplus E$, set

$$
 A_D(z)=\operatorname{Ad}_{\widetilde F_A^{-1}}
                (d\pi)^{-1}(w_D\wedge z),\qquad
 v_j(D)=\frac{cv_D+d_\perp Y_j}{\theta},\qquad B_j(D)=A_D(v_j(D)).
 \tag{16}
$$

The map $A_D$ is an isometry for (1). The actual lifted return is exactly $\exp(\theta
B_j(D))$: both the lifted transport equation and this exponential project to the same
continuous family and tend to $1$ as $D\downarrow0$. Path-lifting uniqueness fixes the
sheet [G, (A10); Q, (8)]. At a join vectors match continuously; no extra turn rotation
is inserted. A reversed comparison is the inverse lift, and a retraced path is exactly
$1$, not $-1$.

Define $A_0,w_0,v_0$ and $v_j(0)$ by replacing $(c,a,b_1,\theta)$ by
$(c_0,a_0,b_0,\kappa)$ in (16). Smoothness gives, in this one departure frame,

$$
 \max_j|B_j(D)-B_j(0)|\leq C_BD.
 \tag{17}
$$

The prefix is fixed as $D$ varies, since its defining angular length $L$ is fixed. In
compact parameter families it varies smoothly with the parameter but remains independent
of $D$.

Let

$$
 \mathcal K_D=\operatorname{conv}\{\pm v_j(D)\},\quad
 \rho_D=\sup\{r:rB_{w_D^\perp}\subset\mathcal K_D\},\quad
 \mathfrak h_D=A_D(w_D^\perp).
 \tag{18}
$$

The augmented-vector criterion of [G, (A8)] can also be checked directly: $(t,Z)\mapsto
ct\,v_D+d_\perp Z$ is invertible, so $\{v_j(D)\}$ spans $w_D^\perp$ exactly when
$\{(1,Y_j)\}$ spans $\mathbb R\oplus E$. The same holds at zero. Hence, after shrinking
$D_*$,

$$
 0<\rho_*\leq\rho_D\leq1,\qquad
 \rho_* B_{\mathfrak h_D}\subset\mathcal C_D\subset B_{\mathfrak h_D}
 \qquad(0\leq D<D_*).
 \tag{19}
$$

For a fixed menu over fixed strict compact parameters, (15) is uniform and
$|c_0|/\kappa$ and $\sqrt{a_0^2+b_0^2}/\kappa$ are uniformly positive; the same lower bound follows
uniformly. It is not a lower bound over degenerating menus.

## 3. Finite diameter and the local endpoint correction

The bracket calculation (20) is in the un-conjugated star frame.
We give the particular ball-box upper estimate needed in the proof, so no unmatched
uniformity theorem is hidden in its application. For any unit $w$, let
$H(z)=(d\pi)^{-1}(w\wedge z)$, $z\perp w$. If $e_1,\ldots,e_m$ is an orthonormal
basis of $w^\perp$, then

$$
 [H(e_i),H(e_j)]=(d\pi)^{-1}(e_i\wedge e_j),\qquad i<j.
 \tag{20}
$$

Applying a common Spin conjugation to both generators conjugates their bracket and
preserves the induced norm (1), so the calculation also covers the registered frames.
Together with the $H(e_i)$, these are a basis of the full Lie algebra. This is the
actual step-two bracket condition, not a bracket assertion for an unrelated
distribution. The analogous brackets of the right invariant fields have the opposite
sign; their span is the same.

**Local correction lemma.** There exist $r_m,C_m>0$, depending only on $m$, such that
any symmetric convex control ball containing $\rho B_{\mathfrak h}$, with $\mathfrak h$
of this star form, has

$$
 d_{\mathcal C}(x,y)\leq\frac{C_m}{\rho}\sqrt{d_G(x,y)}
       \qquad\text{if }d_G(x,y)<r_m.
 \tag{21}
$$

*Proof.* Put $H_i=H(e_i)$, $V_{ij}=[H_i,H_j]$. For a real scalar $s$ let $a=\sqrt{|s|}$,
$b=\operatorname{sgn}(s)\sqrt{|s|}$, and form

$$
 K_{ij}(s)=e^{aH_i}e^{bH_j}e^{-aH_i}e^{-bH_j},\qquad K_{ij}(0)=1.
 \tag{22}
$$

In an identity logarithm chart, the analytic commutator expansion in $(a,b)$ has leading
term $abV_{ij}$; every remaining monomial contains both $a,b$ and has total degree at
least three. After substitution, those terms and their derivatives in $s\ne0$ are
respectively $O(|s|^{3/2})$ and $O(|s|^{1/2})$. Thus $K_{ij}$ is $C^1$ at zero with
tangent $V_{ij}$.

The product map

$$
 (x,s)\longmapsto
 \prod_{i=1}^m e^{x_iH_i}\prod_{i<j}K_{ij}(s_{ij})
 \tag{23}
$$

is $C^1$, and its derivative at the origin is the basis map $(x,s)\mapsto\sum_i
x_iH_i+\sum_{i<j}s_{ij}V_{ij}$. The inverse function theorem supplies an identity
neighborhood and $\sum|x_i|+\sum|s_{ij}|\leq C_m|\log g|$ for its inverse coordinates.
All factors are allowed horizontal rotations: executing (23), in its required temporal
order, costs at most

$$
 \rho^{-1}\left(\sum_i|x_i|+4\sum_{i<j}\sqrt{|s_{ij}|}\right)
 \leq\frac{C_m}{\rho}\sqrt{d_G(1,g)}
 \tag{24}
$$

on a smaller neighborhood. Here $|\log g|=d_G(1,g)$ in a sufficiently small Riemannian
exponential chart. Choose oriented orthonormal star frames; any two are related by a
special orthogonal map and its Spin lift, so that the neighborhood and constants are
independent of the star subspace. Changing the signs or ordering of a horizontal basis
does not change its Euclidean control ball. Right translation gives (21). This proves
the needed upper part of the step-two ball-box estimate. The general uniform
ball-estimation mechanism is treated in [J]. $\square$

Also, $d_G\leq d_D$, since all admissible generators have norm at most one. Thus (21)
gives the same topology and positive separation for $d_D$. Reversal and concatenation
give symmetry and the triangle inequality.

There is a global diameter bound using full Spin, including its other sheet. Put

$$
 J_n=\frac{n(n-1)}2,\qquad B_n=2\pi(J_n+1),\qquad T_*:=B_n/\rho_*.
 \tag{25}
$$

Coordinate-plane elimination expresses every special orthogonal matrix as at most $J_n$
plane rotations of absolute angle at most $\pi$. A rotation in a plane containing $w$ is
a star rotation. A rotation in the $(e_i,e_j)$-plane is its conjugate by an
angle-$\pi/2$ star rotation; the total star cost of that factor is at most $2\pi$. Lift
every factor continuously. If their product is the wrong lift, append $\exp(2\pi
H_1)=-1$, at cost $2\pi$. This gives total star cost at most $B_n$, exactly the
continuous-path bound of [Q, (10), (15)]. Because of (19), slowing those rotations by
$\rho_*$ makes them admissible for $\mathcal C_D$. Therefore

$$
 \sup_{x,y\in G}d_D(x,y)\leq T_*\qquad(0\leq D<D_*).
 \tag{26}
$$

Only the auxiliary continuous control distance is used in this paragraph; we have not
rounded its separate factors to discrete letters.

## 4. Whole-slot approximation of the instantaneous control system

We prove the required relaxation estimate with the generators held at their actual
current $D$. They are not first replaced by their limits.

Use the faithful orthogonal representation $R$ of $G$ by left multiplication on the real
Euclidean Clifford algebra $\mathrm{Cl}_n$. Faithfulness follows by applying an operator
to $1$. With unit vectors squaring to $-1$, the differential of a unit star generator is
left multiplication by $wz/2$; its operator norm is $1/2$. In particular the matrix
norms of every signed vertex of (3), and of every convex control, are at most one.
Unlike the covering representation on $\mathbb R^n$, this representation distinguishes
$1$ and $-1$.

List the $M=2k+1$ matrices

$$
 A_i\in\{0,dR(B_1(D)),-dR(B_1(D)),\ldots,
                         dR(B_k(D)),-dR(B_k(D))\}.
 \tag{27}
$$

A measurable admissible control can be represented as $A(t)=\sum_i\lambda_i(t)A_i$, with
measurable $\lambda_i\geq0$, $\sum_i\lambda_i=1$. For example, triangulate the finite
polytope and choose the barycentric coordinates in the first simplex containing the
point; this is a piecewise Borel selection. Equivalently, these coefficient functions
can be used in the definition of admissible controls.

Write $h=\theta(D)$. Given a control path of duration $T\leq T_*+1$, extend it by zero
to $H=Nh$, $N=\lceil T/h\rceil$, so $H\leq T_*+2$ if $h\leq1$. On slot $l$, put

$$
 a_{il}=h^{-1}\int_{(l-1)h}^{lh}\lambda_i(t)\,dt,
 \qquad\sum_i a_{il}=1.
 \tag{28}
$$

Here is an explicit one-hot rounding. Start deficits $d_i(0)=0$. At slot $l$, choose an
index maximizing $d_i(l-1)+a_{il}$, and subtract one from that index after adding all
the $a_{il}$. The deficits always sum to zero. By induction they are all at least $-1$:
before subtraction they have sum one and each is at least $-1$; the maximal one is at
least $1/M$, so after subtracting one the selected deficit is at least $1/M-1>-1$.
Sum zero then implies
$d_i(l)\leq M-1$.

Let $\beta_i(t)$ be the selected indicator on each entire slot and set
$B(t)=\sum_i\beta_i(t)A_i$. At grid points the cumulative discrepancy is $h d_i(l)$;
within a slot the additional absolute discrepancy is at most $h$. Hence, for every time
and every coefficient,

$$
 E_i(t):=\int_0^t(\lambda_i(s)-\beta_i(s))\,ds,
 \qquad |E_i(t)|\leq Mh.
 \tag{29}
$$

This is the bounded cumulative integer-approximation principle used in mixed-integer
control [SBD]; its finite-alphabet form needed here has just been proved.

Let $X'=A(t)X$, $Y'=B(t)Y$, with $X(0)=Y(0)=I$. The matrices remain orthogonal.
Variation of constants gives

$$
 X(H)-Y(H)=\sum_i\int_0^H
 (\lambda_i-\beta_i)(t)\,Y(H)Y(t)^{-1}A_iX(t)\,dt.
 \tag{30}
$$

For $F_i(t)=Y(H)Y(t)^{-1}A_iX(t)$,

$$
 \|F_i(t)\|_{\rm op}\leq1,\qquad
 F_i'=Y(H)Y(t)^{-1}(-B(t)A_i+A_iA(t))X(t),\qquad
 \|F_i'\|_{\rm op}\leq2
 \tag{31}
$$

almost everywhere. Integration by parts against the absolutely continuous $E_i$, with
$E_i(0)=0$, proves

$$
 \|X(H)-Y(H)\|_{\rm op}
 \leq M^2h(1+2H)
 \leq K_{\rm mat}h,\qquad
 K_{\rm mat}:=M^2(1+2(T_*+2)).
 \tag{32}
$$

Thus the endpoint error is $O(h)$, even though the one-hot control may switch once every
slot. The integration uses cumulative discrepancy rather than the generally non-small
integral of the absolute control difference.

For this fixed faithful representation there are $\eta_R,C_R>0$ such that

$$
 \|R(x)-R(y)\|_{\rm op}\leq\eta_R
 \quad\Longrightarrow\quad
 d_G(x,y)\leq C_R\|R(x)-R(y)\|_{\rm op}.
 \tag{33}
$$

To see this, use the injective differential in an identity exponential chart and
equivalence of finite-dimensional norms. Compactness and faithfulness exclude points
outside that chart with arbitrarily small matrix distance to the identity. Orthogonality
reduces general $x,y$ to the identity case. In particular no other Spin sheet is lost in
(33).

An explicit sufficient rounding choice is

$$
 h\leq\min\{1,\eta_R/K_{\rm mat}\},\qquad
 C_{\rm round}=C_RK_{\rm mat}.
 \tag{34}
$$

Equations (32)–(34) imply an endpoint error at most $C_{\rm round}\theta(D)$. On each
slot $Y$ evolves by one of $\exp(hdR(\pm B_j(D)))$ or the identity, so its endpoint is
exactly $R(W)$ for an allowed word of $N$ **whole** physical slots, in the temporal
multiplication convention of (5). No fraction of a physical comparison has entered that
word.

For each target choose an admissible control of duration $T<d_D(1,g)+h$; existence
follows from the definition of the infimum and (26). Then $Nh\leq d_D(1,g)+2h$. Under
(7), rounding gives

$$
 \theta(D)\ell_\epsilon(D,g)\leq d_D(1,g)+2\theta(D).
 \tag{35}
$$

Conversely every word is exactly an admissible piecewise constant control of duration
$N\theta(D)$. If its endpoint is within $\epsilon<r_m$ of $g$, append the correction of
(21), using (19). Therefore

$$
 d_D(1,g)\leq\theta(D)\ell_\epsilon(D,g)
                         +(C_m/\rho_*)\sqrt\epsilon.
 \tag{36}
$$

These prove both distance directions for the instantaneous moving hull.

If an attained minimum in (4) is desired, the usual compactness argument also applies
here. Rescale a minimizing sequence of durations $T_l\to T$ to the unit interval. The
coefficient functions have a weak-* convergent subsequence in their finite simplex, and
the orthogonal trajectories have a uniformly convergent subsequence by their common
speed bound. In the integral equation, uniform convergence of the trajectories and
weak-* convergence of the coefficients pass to the limit. The resulting path has
duration $T$ and the required endpoints. Thus (4) really is a minimum-time distance,
although (35)–(36) require only its infimum.

## 5. Passing to the physical small-scale limit

We next compare $d_D$ and $d_0$; this is separate from rounding. Use the same simplex
coefficients for a control in $\mathcal C_D$ and one in $\mathcal C_0$, pairing
corresponding signed vertices and neutral. By (17) their generators differ by $O(D)$,
uniformly in time. Duhamel's formula in the same orthogonal representation gives
endpoint matrix error at most $C D T$. For $T\leq T_*+1$, (33) converts this to a
Riemannian endpoint error at most $C'D$, after decreasing $D_*$.

Starting with a nearly minimal $D$-control to $g$, execute its paired zero-scale control
and correct the endpoint by (21) at zero. This gives $d_0(1,g)\leq d_D(1,g)+C\sqrt D$.
Starting with the zero-scale control and correcting in the $D$-system gives the reverse
inequality with the same type of uniform constant. The nearly minimal excess can tend to
zero. Thus

$$
 \sup_{g\in G}|d_D(1,g)-d_0(1,g)|\leq C\sqrt D.
 \tag{37}
$$

All constants are uniform on the fixed strict compact parameter sets: (17), (19), (26),
and the representation bounds are uniform there. In particular the changing horizontal
subspaces cause no unjustified identification of controls; the paired-vertex endpoint
estimate and the actual bracket-generating correction explicitly handle that change.

To collect the small-step assumptions explicitly, take $\epsilon_*<\min\{r_m,1\}$, and
decrease $D_*$ until the exact routes, positive observations and logarithm chart of
Section 2 hold, (17) and (19) hold, (34) holds, and the paired-control endpoint errors
are smaller than both $r_m$ and the representation neighborhood in (33). These are
finite strict conditions; (15), (17), and the compactness bounds above ensure one
positive $D_*$. Then (7) is the remaining explicit joint accuracy/step condition. The
same choices can be made once on the fixed compact bands.

Combining (35)–(37) proves (8) and (9). This order of proof is why one does not need the
stronger and unnecessary requirement that the generator variation $O(D)$ be smaller than
the requested endpoint accuracy. For a fixed positive $\epsilon$, (8) has a residual
$O(\sqrt\epsilon)$; it does not identify the exact target distance at fixed accuracy. It
does also imply the iterated uniform statement

$$
 \lim_{\epsilon\downarrow0}\limsup_{D\downarrow0}
 \sup_{g\in G}|\theta(D)\ell_\epsilon(D,g)-d_0(1,g)|=0.
 \tag{38}
$$

The positivity of the common prefix makes the physical normalization quite different
from unscaled word length. As $D\to0$, the forward length tends to its positive prefix
length $S_{\rm pre}$. For a nonidentity fixed target, (9) and (6) imply

$$
 \mathsf T_{\epsilon(D)}(D,g)
       \sim \frac{2S_{\rm pre}}{\theta(D)}\,d_0(1,g).
 \tag{39}
$$

The identity has zero minimal cost. The common time history is a statement about
schedules with the **same number** of slots in the same experiment; it does not say that
different targets or menus have the same minimal number of slots.

There can be no uniform bounded-cost conclusion for every arbitrarily shrinking
accuracy. Here is a short obstruction, without a claim of an optimal threshold. Let
$q_G=\dim G=J_n$, and keep the fixed alphabet of size $M$. All words with at most $N$
slots can be padded by neutral to exactly $N$, so they have at most $M^N$ distinct
endpoints. Small Riemannian balls have normalized Haar volume at most
$C_G\epsilon^{q_G}$. If all targets were approximable with $\theta\ell_\epsilon\leq T$,
it would be necessary that

$$
 1\leq C_G M^{\lfloor T/\theta\rfloor}\epsilon^{q_G}.
 \tag{40}
$$

For example $\epsilon(D)=\exp(-1/\theta(D)^2)$ violates (40) eventually for each fixed
$T$. Hence the supremum of rescaled costs is then unbounded as $D\to0$, whereas $d_0$
has bounded diameter. Condition (7) is sufficient, not an asserted sharp frontier.

## 6. A physical pair with the same clock and inradius

Take $m=3$, so $E$ is a Euclidean plane, and fix an orthonormal transverse frame
$(Y^{(1)},Y^{(2)})$. An angle $\varphi$ in (10) denotes the actual unsigned physical
direction $Y_\varphi=\cos\varphi\,Y^{(1)}+\sin\varphi\,Y^{(2)}$. Both menus contain six
such directions and are centrally symmetric as transverse sets: $\mathcal Y=-\mathcal
Y$. Each affinely spans $E$.

Let $P=\operatorname{conv}\mathcal Y$, and put

$$
 t_D=c(D)/\theta(D)\ne0,\qquad r_D=d_\perp(D)/\theta(D)>0.
 \tag{41}
$$

Central symmetry, applied to the *transverse menu*, gives the exact identity

$$
 \begin{split}
 \mathcal K_D
 &=\operatorname{conv}\{\pm(t_Dv_D+r_DY):Y\in\mathcal Y\}\\
 &=[-|t_D|,|t_D|]v_D+r_DP.
 \end{split}
 \tag{42}
$$

Indeed the unsigned menu gives the layer $t_Dv_D+r_DP$. The inverse letters give the
layer $-t_Dv_D-r_DP=-t_Dv_D+r_DP$. The convex hull of these two identical polygons in
parallel layers is exactly their product with the interval. This reasoning would fail
for a transverse menu that was not centrally symmetric. In particular one cannot replace
either six-direction menu here by three unsigned directions and invoke inverse letters
to justify the same product.

For a convex polygon whose vertices are on the unit circle and whose largest consecutive
circular gap is $\Delta<\pi$, its centered inradius is $\cos(\Delta/2)$: an edge across
a gap of size $\delta$ has outward unit normal at its angular midpoint and distance
$\cos(\delta/2)$ from the origin. The supporting half-planes describe the polygon, so
the smallest of these distances is its centered inradius. In our two cases the gap
multisets are respectively

$$
 \{45^\circ,45^\circ,90^\circ,45^\circ,45^\circ,90^\circ\},
 \qquad
 \{30^\circ,60^\circ,90^\circ,30^\circ,60^\circ,90^\circ\}.
 \tag{43}
$$

Both transverse inradii are $1/\sqrt2$. The largest centered Euclidean ball in the
product (42) has radius equal to the smaller of the radii of its two orthogonal factors:
inclusion follows by projecting a ball onto the factors, and the reverse bound follows
from a supporting plane of either factor. Consequently the two **exact signed** inradii
are identical:

$$
 \rho_D^A=\rho_D^B
       =\min\{|t_D|,r_D/\sqrt2\},
 \qquad D\geq0\text{ in the stated limiting sense at zero}.
 \tag{44}
$$

Their horizontal norms nevertheless differ. We establish explicitly how the distance
recovers that norm, rather than infer distance inequality from mere non-equality of
polygons.

**Horizontal recovery lemma.** If $\mathcal C$ is one of the horizontal control balls
here, $F_{\mathcal C}$ is its Minkowski norm on its horizontal span, and $Z$ is in that
span, then

$$
 \lim_{a\downarrow0}\frac{d_{\mathcal C}(1,\exp(aZ))}{a}
       =F_{\mathcal C}(Z).
 \tag{45}
$$

*Proof.* Constant control gives the upper bound $d_{\mathcal C}(1,\exp(aZ))\leq
aF_{\mathcal C}(Z)$. For any admissible short path of duration $T$, boundedness of its
generators and the integral equation in the faithful representation give

$$
 \log g(T)=\int_0^T B(s)\,ds+O(T^2).
 \tag{46}
$$

For completeness, one iteration of the matrix integral equation leaves a remainder
bounded by a constant times $T^2$; the local matrix logarithm has the same first-order
term, and $\log R(g)=dR(\log g)$ in the identity chart. Injectivity of $dR$ transfers
the estimate to the Lie algebra. Its constants depend only on a fixed generator bound.
Orthogonally project (46) onto the horizontal span. The integral belongs to $T\mathcal
C$. Since its Minkowski norm is a finite-dimensional norm, for a path ending at
$\exp(aZ)$ this proves

$$
 aF_{\mathcal C}(Z)\leq T+C_{\mathcal C}T^2.
 \tag{47}
$$

Take paths within $a^2$ of the infimum; the upper bound makes their durations $O(a)$.
Divide (47) by $a$ and let $a\downarrow0$. The case $Z=0$ is immediate. $\square$

The distance also recovers the horizontal span itself. If a Lie algebra vector $Z$ has
$\liminf_{a\downarrow0} d_{\mathcal C}(1,\exp(aZ))/a<\infty$, choose such a sequence and
nearly minimal paths with $T=O(a)$. Projection of (46) onto the orthogonal complement of
the horizontal span gives $a\operatorname{pr}_{\mathfrak h^\perp}Z=O(a^2)$. Thus
$Z\in\mathfrak h$. Conversely every horizontal $Z$ has the finite slope (45). In
particular the metric determines its control ball by

$$
 \mathcal C=\left\{Z:\quad
 \limsup_{a\downarrow0}\frac{d_{\mathcal C}(1,\exp(aZ))}{a}\leq1\right\}.
 \tag{45a}
$$

For the product in (42), the Minkowski norm is exactly

$$
 F_{\mathcal K_D}(xv_D+Z)
       =\max\{|x|/|t_D|,\ F_P(Z)/r_D\},\qquad Z\in E.
 \tag{48}
$$

At zero choose the common horizontal Lie algebra vector

$$
 Z_*:=A_0(r_0Y_{45^\circ}).
 \tag{49}
$$

For menu $A$, $Y_{45^\circ}$ is a vertex, so $F_{\mathcal C_0^A}(Z_*)=1$. For menu $B$,
the ray at $45^\circ$ hits the edge from $30^\circ$ to $90^\circ$. That edge has unit
normal at $60^\circ$ and supporting distance $\cos30^\circ=\sqrt3/2$. The ray intersects
that edge because its angle lies strictly between the endpoint angles. Thus

$$
 F_{\mathcal C_0^B}(Z_*)
     =F_{P_B}(Y_{45^\circ})
     =\frac{\cos15^\circ}{\cos30^\circ}>1.
 \tag{50}
$$

By (45), the distances to the same targets $\exp(aZ_*)$ have different first-order
slopes. In particular they are different for all sufficiently small positive $a$. Fix
any such $a$; (9) then gives different limiting rescaled physical costs for that one
fixed registered target. The same first-order argument works for the instantaneous
distances at every small positive $D$, using $A_D(r_DY_{45^\circ})$.

This is also genuine noncongruence, not a disguised frame rotation. Each
three-dimensional body (42) is a hexagonal prism with exactly two six-sided facets and
six four-sided facets. Any orthogonal congruence must preserve the pair of six-sided
facets, hence their normal line $\mathbb Rv_D$, and must induce an orthogonal congruence
of the transverse hexagons. But their edge lengths, equivalently their circular gap
multisets (43), differ. Therefore no such congruence exists. An adjoint action coming
from an orthogonal change of registered tangent frame is an isometry of (1). If it
identified the two control distances, (45a) would force it to map their horizontal balls
and spans to one another, restricting to precisely the excluded orthogonal congruence of
these prisms. No Spin conjugacy can identify the distances either.

Finally, the physical history equalities really hold for this pair. The levels and $S$
in Section 2 depend on $p,u_1,L,D$, not on $Y$. The whole-slot body history is

$$
 \mathcal U(\lambda)=
 \begin{cases}
 U(u(\lambda)),&0\leq\lambda\leq S,\\
 U(u(2S-\lambda)),&S\leq\lambda\leq2S,
 \end{cases}
 \qquad
 s(u)=\int_{u_-}^{u}(1-p^2/f(v)^2)^{-1/2}\,dv.
 \tag{51}
$$

It is common to all signs, both menus, and neutral retraces. Repeating it $N$ times
gives equal histories at every partial time for every $N$-slot schedule. The
midpoint-normal scalar profile and its negative logarithm also agree, using each
letter's own arrival normal, reset for the next letter, on the positive-overlap interval
of [G]. The common frame is the departure frame, not a different frame chosen for each
menu. Arrival points or anchors need not agree across directions. A fixed departure
anchor gives unequal observations [G, (G10)], so it is not the scalar observation being
equated here. Equations (44), (45), and (50) complete the advertised counterexample with
all physical hypotheses matched.

## 7. The inherited phase-band consequence

This section uses exactly the arithmetic conditions prescribed in [G] and [Q]. It
introduces no phase distribution postulate. Fix $K\geq1$, $b=\log\sqrt2$, and the dyadic
catalogue $f(u_j)=r2^{-j/2}$. The additional prescribed selector is

$$
 z_\gamma=|\cos(\gamma\log2/2)|,\qquad
 p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma.
 \tag{52}
$$

Zero values of $z$ are assigned $y=+\infty$ and lie outside the retained bands. Sums run
over distinct positive zeta zeros, with their analytic multiplicities $m_\gamma$, and
$N(T)=\sum_{0<\gamma\leq T}m_\gamma$.

The frozen classical RH, Landau, canonical zero data, and zero-counting inputs have
precisely the interpretation recorded in [G, (C8)–(C10)] and [Q, (26)–(28)]: for each
fixed $x>1$,

$$
 \frac1T\sum_{0<\gamma\leq T}m_\gamma e^{i\gamma\log x}
 \longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x},
 \qquad \frac{T}{N(T)}\longrightarrow0.
 \tag{53}
$$

The first uses the inclusive positive cutoff and phase sign specified in the pinned
declarations below. The second follows from their Riemann–von Mangoldt input, which
counts $(T,2T]$, by substituting $T/2$ to obtain $N(T)\geq cT\log T$ eventually. Apply
the first limit at each fixed $x=2^l$, $l\geq1$, and multiply by $T/N(T)$. All
nonconstant normalized Fourier coefficients of $\gamma\log2$ tend to zero; conjugation
handles negative frequencies. Trigonometric approximation gives Haar phase measure with
these multiplicity weights. Pushing it through (52) gives

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\mu([0,s])=\frac2\pi\arccos(e^{-s}),\qquad
 F_K=M(Kb).
 \tag{54}
$$

The density is integrable at zero and there are no finite-point atoms. No
uniform-in-frequency Landau estimate was used.

Given a mass tolerance $\tau>0$, choose and then fix $0<h<b/2$ so that

$$
 \begin{gathered}
 R_h=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\qquad
 \mu(R_h)>F_K-\tau,\\
 P_{j,h}=[r2^{-j/2}e^h/\sqrt2, r2^{-j/2}e^{-h}].
 \end{gathered}
 \tag{55}
$$

Such $h$ exists by (54). At the assigned split $u_j$, $p\in P_{j,h}$ has $e^{2h}\leq
f(u_j)^2/p^2\leq2e^{-2h}$, giving fixed margins from all strict boundaries. The source's
compact flow and implicit-root argument [G, (C18)–(C21)] supplies one positive $L$, one
common geometric $D$-interval, and uniform transport expansions. With the one fixed
affinely spanning menu, (17) and (19) therefore hold uniformly for $(j,p)$ in this
finite compact union. The theorem yields

$$
 \sup_{\substack{1\leq j\leq K, p\in P_{j,h}\\ g\in G}}
 |\theta(D;p,j)\ell_{\epsilon(D)}(D;p,j,g)-d_{0;p,j}(1,g)|
 \longrightarrow0
 \tag{56}
$$

whenever $\epsilon(D)\to0$ and $\sup_{j,p}\theta(D;p,j)/\epsilon(D)\to0$. Uniform
$\theta\asymp D^2$ makes $D^a$, $0<a<2$, sufficient here too.

The retained empirical fraction converges to $\mu(R_h)>F_K-\tau$, because the finitely
many endpoints of the bands have zero limiting mass. Thus (56) applies to every
occurrence in exactly those retained bands. It refines the target information on that
same inherited mass set; it does not increase the proved phase coverage. The
fixed-accuracy worst-target count remains [Q, (11), (30)–(32)]: for a fixed
$0<\epsilon\leq1/2$, on its prescribed small-step cutoff,

$$
 N_\epsilon(D;p,j,\mathcal Y)
      =\Theta_{m,K,h}\bigl(D^{-2}\rho_{\rm aff}(\mathcal Y)^{-1}\bigr),
 \quad
 \rho_{\rm aff}=\min_{t^2+|Z|^2=1}
           \max_{1\leq i\leq k}
              \left|\frac{t+\langle Z,Y_i\rangle}{\sqrt2}\right|.
 \tag{57}
$$

Its menu-independent accuracy cutoff is the one proved in [Q, (17)], not an additional
conclusion of our menu-dependent rounding constants. The worst-target rescaled count in
our joint regime converges to $\sup_g d_{0;p,j}(1,g)$, uniformly over these fixed bands,
by (56).

For each sufficiently small $D$ chosen independently of the zero cutoff, the inherited
lower coverage bound is still $\liminf_{T\to\infty} C_T(\mathcal
A^*,D)\geq\mu(R_h)>F_K-\tau$. The separate fixed-positive-scale upper bound
$\limsup_T\sup_{\mathcal A}C_T(\mathcal A,D) \leq M(K\ell_D)<F_K$, with $\ell_D$ as in
[G, (C3)–(C5)], remains in force. There is no exchange of the $T$ and $D$ limits, no
claimed distribution for the full fixed-$D$ admissibility set, and no equality of
histories between different momenta. The phase selector remains additional prescribed
data, not a consequence of RH.

:::

## 8. Operator and verification scope

Everything in (2)–(50) is on registered full real Spin. The proof uses a faithful
representation, the actual identity-sheet generators and their inverses, and an explicit
$2\pi$ star path to $-1$. It therefore covers both target lifts; it is not an assertion
about a quotient distance on $\operatorname{SO}(n)$. The Hopf images mentioned in [G]
are separate observations. In particular the source's $m=2$ equal half-traces and
order-$D^4$ Hopf separation use the registered meridional probe $e_A=F_A^{-1}e$; they
are not an intertwiner identifying that observation with the full group distance here.

The rational normal-sample construction [G, (R1)–(R3)] proves exact finite transport
statements and records one tagged guarded Ω-FRACTRAN commutator replay. Its
inverse-Gauss paths are generally not the geodesic/right-join routes with the exact
clock (51). Neither that finite replay nor a native finite bilateral gate supplies an
intertwiner with (4) in the two frozen inputs. This proof therefore makes no transfer of
the new metric limit to those operators, no physical Q1–Q4 conclusion, and no new Lean
verification.

The control-distance theorem and physical counterexample in this chapter have complete
written proofs. The cited frozen Lean declarations support the specified inherited
arithmetic inputs; they do not formalize the new control-distance argument. The
inherited arithmetic statements retain their recorded source conditions.

## References

- **[Q]** *Sharp comparison counts under a common Clairaut clock*,
  [immutable English source](https://github.com/the-omega-institute/trureturing-books/blob/68e3c084942f529d2a6625a9ed6c43cb8c453fe9/books/omega-unification/en/appendix-g-clairaut-comparison-count.md).
  The exact logarithm and physical normalization are (5)–(8), (31); the comparison theorem
  and its cutoff are (11), (17); the full-Spin continuous diameter proof is under
  “A bounded auxiliary path on the full Spin group,” (10), (15); the inherited arithmetic
  and bands are (26)–(32).
- **[G]** *Direction Rank and Scale Coverage under a Common Clairaut Clock*,
  [immutable English source](https://github.com/the-omega-institute/trureturing-books/blob/8551f06178aa0f04ae4f678a4b92499603acbf76/books/omega-unification/en/appendix-g-clairaut-affine-coverage.md).
  Equations (G1)–(G11) establish exact routes, common registration and histories;
  (A3)–(A12) establish exact logarithms, signs, affine rank and finite-order scales;
  (C8)–(C10) specify the conditional arithmetic normalization; (C18)–(C21) prove uniform
  strict compact geometry. The fixed-scale coverage upper bound is (C3)–(C5).
- **[SBD]** Sebastian Sager, Hans Georg Bock and Moritz Diehl,
  *The integer approximation error in mixed-integer optimal control*,
  Mathematical Programming **133**, 1–23 (2012),
  [DOI 10.1007/s10107-010-0405-3](https://doi.org/10.1007/s10107-010-0405-3).
  The method used here is bounded cumulative coefficient error followed by a trajectory
  estimate; (28)–(32) prove the particular whole-slot form and constants needed here.
  No additional external relaxation theorem is assumed.
- **[J]** Frédéric Jean, *Uniform Estimation of Sub-Riemannian Balls*,
  Journal of Dynamical and Control Systems **7**, 473–500 (2001),
  [DOI 10.1023/A:1013154500463](https://doi.org/10.1023/A:1013154500463).
  The mechanism used is the local upper ball-box estimate for a uniformly
  bracket-generating family. Equations (20)–(24) give a self-contained proof of the exact
  step-two, convex-control estimate used here; no lower ball-volume estimate or
  parameter theorem from this reference is required.

The arithmetic references below are at the single frozen `trureturing` revision
interpreted in [G] and [Q]. They identify the inherited declarations and conventions,
not a formalization of the present control-distance proof:

- **[RH]** [GRH.lean, `riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18),
  obtained in that source from `New.zeta_zeros_on_line New.grh`.
- **[L]** [LandauFixed/Cutoff.lean, `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86),
  with the [inclusive-cutoff bridge](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59).
- **[ZD]** [ZetaCore/Statement.lean, zero carrier, analytic multiplicity and count](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47),
  and [StatementSeamClosed.lean, `zetaZeroConfig_N`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35).
- **[ZC]** [UnconditionalCanonicalZeroData.lean, canonical exhaustive duplicate-free data and Riemann–von Mangoldt input](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41),
  together with [ZeroSum.lean, `multiplicity_spec`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32)
  and [Convention.lean, `classicalZeta`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36).
  Uniqueness of analytic order identifies the stored weight with `zeroMult`;
  enumeration contributes no second multiplicity factor.
- **[P]** [ZetaOrdinatePhaseStiffness.lean, `PositiveZetaZero` and `ordinate`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21),
  [the positive cutoff convention](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163),
  [the phase sign convention](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22),
  and [LandauFixed/Vertical.lean, `realMangoldt`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94).
- **[W]** [ZetaCore/Hypotheses.lean, `RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75),
  with [ZetaCore/Defs.lean, `l`, `ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290).

The only imported mathematical premises beyond elementary Lie-group and
finite-dimensional analysis are the frozen physical route results of [G] and, for
Section 7 alone, the inherited arithmetic inputs just specified. All new control
comparisons and the physical metric counterexample are proved in this chapter.
