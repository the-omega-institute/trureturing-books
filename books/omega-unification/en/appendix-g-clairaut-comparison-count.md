# Sharp comparison counts under a common Clairaut clock

How many exact reflected comparisons with one Clairaut clock are needed to approximate a prescribed transport? At fixed sufficiently small positive accuracy, the worst-case number of signed letters needed for an arbitrary element of $\operatorname{Spin}(m+1)$, including either lift of every special orthogonal target, is

$$
                         \boxed{\quad \Theta_m\bigl((\theta\rho)^{-1}\bigr)\quad}
\tag{1}
$$

Here $m\ge2$, $\theta>0$ is the common **orthogonal plane-rotation angle**, and $\rho$ is the centered Euclidean inradius of the signed convex hull of the unit directions in the **exact** comparison logarithms, defined in (7). The metric is the bi-invariant Riemannian distance $d_G$ on $G=\operatorname{Spin}(m+1)$ induced by $\|Z\|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2)$. For every $0<\epsilon\le1/2$, the two bounds in (11) have dimension-only constants on a menu-independent interval $0<\theta\le\theta_*(m+1,\epsilon)$, with $\theta_*\ge c_m\epsilon^2$. They hold for every affinely spanning finite menu, with no condition relating $\theta$ to its positive inradius. The letters are the registered physical return maps and their inverses. The frozen classical RH, Landau and zero-counting inputs enter the phase-mass application: for any mass tolerance $\tau>0$, one positive geometric scale works on strict compact bands of multiplicity-weighted limiting mass greater than $F_K-\tau$, where $F_K=2\arccos(2^{-K/2})/\pi$. The exact synchronization in (31) is within each phase experiment; clocks can vary between momenta.

The lower bound follows from a vector that each letter moves very little. For the upper bound, finite-frequency smoothing on the full Spin group turns one-step discrepancies into a derivative bound. Applying that bound to a distance–length infimum extracts a word in the original discrete alphabet. This treats arbitrary real comparison data, including finite-order individual letters, without an algebraicity, irrational-angle or spectral-gap assumption. The result is registered below as a written proof.

## Exact reflected geometry and star logarithms {#ou-clairaut-count-geometry}

Write $n=m+1$ and let $\pi:\operatorname{Spin}(n)\to\operatorname{SO}(n)$ be the standard covering. The exact reflected family is established in [C], equations (G1)–(G11), (A3)–(A12). We give its geometry and algebra here so that the count can be read directly from this page. Its profile is

$$
\begin{aligned}
u_0&=\frac{\pi}{4\sqrt2},& r&=\frac{\sqrt2-1}{2},\\
f(u)&=\frac{\sqrt2\cos(\sqrt2u)-1}{2},&
U(u)&=\frac{1+\sqrt2\sin(\sqrt2u)}2,\\
\mathcal X(u,q)&=(U(u),f(u)q),&
g&=du^2+f(u)^2g_{S^m},\\
N(u,q)&=(\sin(\sqrt2u),\cos(\sqrt2u)q).
\end{aligned}
\tag{2}
$$

Fix $0<p<r$, a split $0<u_1<u_0$ with $p<f_1:=f(u_1)<\sqrt2p$, a unit spherical tangent $X$ at $q$, and $E=X^\perp\cap T_qS^m$. Thus $\dim E=m-1$. Put

$$
\beta=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\qquad
X_Y=\cos\beta X+\sin\beta Y\quad (Y\in S(E)).
$$

The angular arclength $w_{\rm ang}$ of a unit-speed forward geodesic satisfies

$$
\dot u=\sqrt{1-p^2/f(u)^2},\qquad
\frac{dw_{\rm ang}}{du}=H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{3}
$$

The dot denotes body arclength. The source takes a positive common prefix of angular length $L$, the middle angular length $D>0$, and the small meeting branch of its reflected final legs. For completeness, if $C=\cos(\beta/2)$, $S_0=\sin(\beta/2)$, $u_2$ satisfies $\int_{u_1}^{u_2}H_p=D$, and $\beta_2=\arccos(1-f(u_2)^2/p^2)$, the meeting equation is

$$
S_0\sin D\cos t+
(S_0\cos\beta_2\cos D-C\sin\beta_2)\sin t=0.
\tag{4}
$$

Its derivatives at $(t,D)=(0,0)$ are $F_t=-S_0\ne0$ and $F_D=S_0$; hence the unique small branch is $t(D)=D+O(D^2)>0$. Here are the exact spherical paths behind that equation. Set

$$
\begin{gathered}
a_Y=CX+S_0Y,\quad b_Y=S_0X-CY,\quad
t_+=Ca_Y+S_0b_Y=X,\quad t_-=Ca_Y-S_0b_Y=X_Y,\\
q_\pm=\cos D\,q+\sin D\,t_\pm,\qquad
v_\pm=-\sin D\,q+\cos D\,t_\pm,\\
m_+=-S_0a_Y+Cb_Y,\quad m_-=J_Ym_+,\qquad
z_\pm=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm,
\end{gathered}
$$

where $J_Y$ fixes $q,a_Y$ and reverses $b_Y$. The prefix runs from spherical point $\cos L\,q-\sin L\,X$ to $q$; its departure level is the solution of $\int_{u_-}^{u_1}H_p=L$. The middle legs run from $q$ along $t_\pm$ to $q_\pm$; the final legs are $\cos t\,q_\pm+\sin t\,z_\pm$. Composing each leg with (3) makes it a body geodesic. Their $b_Y$ coordinates vanish simultaneously exactly at (4), giving a common arrival at level $u_+$ determined by $\int_{u_2}^{u_+}H_p=t(D)$. Reflection $J_Y$ exchanges the two post-split paths and fixes their arrival. At the split only the minus route turns; at $u_2$ both turn. The tangent inner product at a turn at level $u_i$ is $1-p^2/f(u_i)^2+(p^2/f(u_i)^2)\cos\beta_i$, which is zero by the chosen $\beta_i$. Positive prefix, middle and final lengths give precisely one and two interior right joins. These are the exact routes of [C], within their strict small interval.

Let $e=\partial_u$ at the split, and write $G_Y=T_{2Y}^{-1}T_{1Y}$ for the one-join route out and two-join route back, in the source's common oriented frame. The prefix transport $F_A$ registers all comparisons at the same departure point by $G_{A,Y}=F_A^{-1}G_YF_A$. The source proves the following exact, rather than asymptotic, principal logarithm identity on one sufficiently small positive interval:

$$
\begin{split}
L_Y:=\log G_Y
 &=c\,e\wedge X+(ae+b_1X)\wedge Y
   =w\wedge h_Y,\\
d&=|ae+b_1X|>0,\qquad w=(ae+b_1X)/d,\\
h_Y&=cv+dY,\qquad w\wedge v=e\wedge X,
\qquad |v|=1,\quad v\perp w.
\end{split}
\tag{5}
$$

Here $(x\wedge y)z=\langle x,z\rangle y-\langle y,z\rangle x$; $v$ is in $\operatorname{span}(e,X)$. The coefficients depend on $D,p,u_1$ and are independent of $Y$. One reason the identity is exact is that every constant angular vector perpendicular to $X,Y$ is tangent and parallel along both paths. The action is confined to $\operatorname{span}(e,X,Y)$; orthogonal equivariance in $E$ then leaves exactly the three coefficients in (5).

The nonvanishing coefficients and the positive angle follow from the geometric calculation in [C], (A4)–(A6). With $\alpha=H_p(u_1)^{-1}$, $K_m=-f''(u_1)/f_1>0$, and $K_t=(1-f'(u_1)^2)/f_1^2>0$, that calculation is

$$
\begin{gathered}
c=D^2c_0+O(D^3),\quad a=D^2a_0+O(D^3),\quad b_1=D^2b_0+O(D^3),\\
c_0=K_m\alpha f_1(\cos\beta-1)\ne0,\\
a_0=K_m\alpha f_1\sin\beta>0,\qquad
b_0=K_tf_1^2\sin\beta>0,\\
\theta=|h_Y|=\sqrt{c^2+d^2}
       =\kappa D^2+O(D^3),\qquad
\kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
\end{gathered}
\tag{6}
$$

Indeed the four rescaled legs tend to the parallelogram with sides $\alpha e+f_1X$ and $\alpha e+f_1X_Y$; connection integration gives $L_Y=-D^2R(\alpha e+f_1X,\alpha e+f_1X_Y)+O(D^3)$. The Gauss curvature identities $R(e,X)=-K_me\wedge X$, $R(X,Y)=-K_tX\wedge Y$ give the displayed coefficients. Smooth extension to signed $D$ gives the differentiable expansion $\theta'(D)=2\kappa D+O(D^2)>0$. These facts, including the uniform remainders on strict compact bands used later, are proved in the fixed source; this note uses that existing geometric result.

Put $H_0=w^\perp=\mathbb Rv\oplus E$, of dimension $m$, and for a finite menu $\mathcal Y=\{Y_1,\ldots,Y_k\}$ define

$$
\begin{gathered}
v_j=\frac{cv+dY_j}{\theta}\in S(H_0),\qquad
\mathcal K=\operatorname{conv}\{\pm v_1,\ldots,\pm v_k\},\\
\rho=\sup\{s\ge0:sB_{H_0}\subset\mathcal K\}
     =\min_{|z|=1,\ z\in H_0}\max_j|\langle z,v_j\rangle|.
\end{gathered}
\tag{7}
$$

The minimum support-function formula is the elementary characterization of inclusion of closed convex bodies by supporting half-spaces. It is essential to use the **signed** hull: inverses are allowed. The ordinary convex hull of the $Y_j$ need not even contain the origin for an affinely spanning menu; its radius about the origin is not the quantity in (7). Set $\rho=0$ for the empty menu. For a nonempty menu, $0\le\rho\le1$, and $\rho>0$ exactly when the $v_j$ span $H_0$. Since $(t,Z)\mapsto ct\,v+dZ$ is an isomorphism, this is equivalent to the augmented vectors $(1,Y_j)$ spanning $\mathbb R\oplus E$, or to $\operatorname{aff}(\mathcal Y)=E$. This is the affine-span criterion already established in [C], not an additional rank result.

For $z\in H_0$, set

$$
A(z)=(d\pi)^{-1}(w\wedge z),\qquad
s_j=\exp_{\operatorname{Spin}}(\theta A(v_j)).
\tag{8}
$$

Our norm satisfies $\|A(z)\|=|z|$. In particular $\exp(tA(z))$ for unit $z$ projects to a plane rotation of angle $t$, has Spin period $4\pi$, and is $-1$ at $t=2\pi$. The actual comparison lift is exactly $s_j$, not an independently chosen sign: the source lifts the Levi–Civita transport equation continuously from the collapsed loop. In ambient coordinates its transport equation is $Q'=(N'N^{\mathsf T}-N(N')^{\mathsf T})Q$. On a tangent vector it gives $Z'=-N\langle N',Z\rangle$, with zero tangential covariant derivative. This is the induced-metric connection, with vectors matched continuously and no extra turn rotation at a join. Both its loop lift and $\exp((d\pi)^{-1}L_Y)$ tend to $1$ as $D\downarrow0$ and project to the same endpoint family, so path-lifting uniqueness gives equality ([C], (A10)). Departure registration is conjugation by one common prefix lift. Its sign cancels under conjugation, and our norm and distance are invariant under it. Consequently every count proved in the split frame holds in the registered departure frame without changing constants or sheets.

If the common angle is normalized as $\eta=\theta/(2\pi)$, (1) is equivalently $\Theta((\eta\rho)^{-1})$, with the corresponding constant factor. In a Clifford or quaternion expression the trigonometric half-angle of the lift is $\theta/2$; $\theta$ here always means the orthogonal rotation angle, as in [C], (A12).

## The comparison count {#ou-clairaut-count-theorem}

A core word is a finite string in the signed alphabet $\{s_1^{\pm1},\ldots,s_k^{\pm1}\}$, and its length counts every letter. A physical schedule may also use the neutral retrace $1$, with each such slot counted once. Removing neutral slots preserves the endpoint and weakly decreases length. We first minimize over core words and subsequently pad schedules. Algebraic multiplication puts the last physical letter on the left. Define

$$
\begin{aligned}
N_\epsilon(\theta,\mathcal Y)=\min\{N\in\mathbb Z_{\ge0}:\quad
&\forall g\in\operatorname{Spin}(n),\ \exists W,\\
&|W|\le N,\ d_G(W,g)\le\epsilon\},
\end{aligned}
\tag{9}
$$

Here $W$ ranges over core words. Set the count to $+\infty$ if the set is empty; the empty word is allowed. For $n\ge3$ let

$$
J_n=\frac{n(n-1)}2,\qquad B_n=2\pi(J_n+1).
\tag{10}
$$

::: {.theorem #thm-ou-clairaut-comparison-count title="Sharp comparison counts under a common Clairaut clock" status="written-proof" proof="pf-ou-clairaut-comparison-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4731"}
Let $m\ge2$, $n=m+1$, and let the exact comparison lifts be (8), with a finite affinely spanning menu and signed inradius $\rho>0$ from (7). There is a universal finite constant $K_0$, defined in (18), such that for every $0<\epsilon\le1/2$ and every $0<\theta\le\theta_*(n,\epsilon)$ in the geometric interval,

$$
\frac{2-\epsilon}{2\sin(\theta/2)\rho}
\ \le\ N_\epsilon(\theta,\mathcal Y)
\ \le\ \left\lceil\frac{2B_nK_0}{\theta\rho}\right\rceil.
\tag{11}
$$

In particular the lower bound is at least $(2-\epsilon)/(\theta\rho)$. The cutoff (17) depends only on $n,\epsilon$ and satisfies $\theta_*(n,\epsilon)\ge c_n\epsilon^2$ for a positive dimensional constant. Thus the two bounds agree in order with dimension-only constants, independently of the menu, its cardinality and its positive inradius. The metric and targets are those of the full real Spin group, including both sheets. The lower bound also holds whenever the endpoints have form (8), $0<\theta\le1$, and $\rho>0$, independently of the cutoff and qualitative density.
:::

::: {.proof #pf-ou-clairaut-comparison-count}
### Affine normalization

To compare with a menu-only normalization, define

$$
\rho_{\rm aff}(\mathcal Y)
=\min_{t^2+|Z|^2=1}\max_j
\left|\frac{t+\langle Z,Y_j\rangle}{\sqrt2}\right|.
\tag{12}
$$

It is the inradius of the signed hull of $(1,Y_j)/\sqrt2$. The diagonal map from these vectors to $v_j$ has singular values $\sqrt2|c|/\theta$ and $\sqrt2d/\theta$. Hence

$$
\sqrt2\frac{\min(|c|,d)}{\theta}\rho_{\rm aff}
\le\rho\le
\sqrt2\frac{\max(|c|,d)}{\theta}\rho_{\rm aff}.
\tag{13}
$$

For example, this follows by applying the linear map and its inverse to the inscribed ball; the upper estimate also follows by taking a minimizing supporting direction for the original hull and normalizing its inverse transpose. Thus (11) is $\Theta((\theta\rho_{\rm aff})^{-1})$ at fixed strict physical parameters, uniformly for small $D$. On a strict compact physical band the comparison constants are uniform. A constant independent of physical parameters approaching a degenerate boundary is not asserted for this menu-only normalization. Using the exact $\rho$ in (7), the algebraic theorem (11) has no physical-parameter dependence at all.

### Lower bound from one nearly fixed vector

Choose a unit $z\in H_0$ attaining the minimum in (7). Each signed plane rotation satisfies the exact identity

$$
|\pi(s_j^{\pm1})z-z|
=2\sin(\theta/2)|\langle v_j,z\rangle|
\le2\sin(\theta/2)\rho.
\tag{14}
$$

For a word $W=s_{i_N}^{\sigma_N}\cdots s_{i_1}^{\sigma_1}$, expand its orthogonal product minus the identity as the sum obtained by successively replacing the rightmost remaining factor by the identity. Every summand is an orthogonal left multiple of $(\pi(s_{i_j}^{\sigma_j})-I)z$. Thus

$$
|\pi(W)z-z|\le2N\sin(\theta/2)\rho.
$$

The evaluation map $g\mapsto\pi(g)z$ is 1-Lipschitz for $d_G$ and Euclidean chord distance: along a curve its speed is at most the norm of its skew generator, since $\|B\|_{\rm op}\le(-\operatorname{tr}(B^2)/2)^{1/2}$. Take $g_z=\exp(\pi A(z))$; then $\pi(g_z)z=-z$. If $d_G(W,g_z)\le\epsilon$, the triangle inequality gives $|\pi(W)z-z|\ge2-\epsilon$. The same applies to the other lift $-g_z$. This proves the first inequality in (11). These targets supply a worst-case lower bound; the statement does not assert that every target costs that much.

### A bounded auxiliary path on the full Spin group

To control derivatives, allow every continuous rotation $\exp(tA(z))$, $z\in S(H_0)$, and assign cost $|t|$. Every $g\in\operatorname{Spin}(n)$ is a product of such factors of total cost at most $B_n$.

Choose an orthonormal basis $w,e_1,\ldots,e_m$. Elimination by coordinate plane rotations decomposes any matrix in $\operatorname{SO}(n)$ into at most $J_n$ coordinate rotations with angles in $[-\pi,\pi]$. One can see the bound by zeroing the entries below the diagonal column by column and making each pivot positive; the remaining orthogonal triangular matrix is the identity, with the last diagonal sign fixed by determinant one. A rotation in $\operatorname{span}(w,e_i)$ is already a star rotation. For $i,j>0$, conjugate the $w,e_j$ rotation by $\exp((\pi/2)A(e_i))$, which sends $w$ to $e_i$ and fixes $e_j$. Its continuous lift uses star factors of total cost at most $\pi+|t|\le2\pi$. The product of the chosen lifts equals one of the two lifts of the orthogonal target. If it is the other one, append $\exp(2\pi A(e_1))=-1$, at cost $2\pi$. This proves (10) as a bound on the continuous cost, including the central sheet. We will not round this path to comparison letters.

It follows that for every smooth real $F$ on Spin,

$$
\operatorname{osc}F
\le B_n\sup_{g,\ |z|=1}|X_zF(g)|,
\qquad
X_zF(g)=\left.\frac{d}{dt}F(\exp(tA(z))g)\right|_{t=0}.
\tag{15}
$$

Apply the path to $yx^{-1}$ and then to its left action on $x$ to compare any $x,y$. No commutator estimate with a small conditioning-dependent remainder is involved.

### Finite-frequency smoothing that distinguishes Spin sheets

We now construct the smoothing and invert the finite step, retaining the actual discrete comparisons.

Let $\mathrm{Cl}_n$ be the real Euclidean Clifford algebra with unit vectors squaring to $-1$, with its monomial basis orthonormal. Left multiplication gives a faithful orthogonal representation $R$ of Spin on this $Q=2^n$-dimensional real space. Indeed left multiplication by a unit vector is orthogonal, and faithfulness follows by applying left multiplication to $1$. In these conventions $A(z)=wz/2$: its commutator sends $w$ to $z$, sends a unit $z$ to $-w$, and is zero on their common perpendicular space, exactly as $w\wedge z$. For unit $z$, $(wz)^2=-1$, which also verifies the half-angle and period assertions after (8). Put

$$
\begin{gathered}
\chi(g)=Q^{-1}\operatorname{tr}R(g),\qquad
b(g)=\frac{1+\chi(g)}2,\qquad
k_M(g)=\frac{b(g)^M}{Z_M},\\
Z_M=\int_G b(h)^M\,dh,
\qquad e_M=\int_G d_G(1,h)k_M(h)\,dh.
\end{gathered}
\tag{16}
$$

Haar measure is normalized to one. These kernels are nonnegative, smooth and central. Orthogonality gives $-1\le\chi\le1$. Equality $\chi(g)=1$ forces $R(g)=I$, hence $g=1$. In particular $b$ has its unique maximum one at the identity. Also $R(-1)=-I$, so $b(-1)=0$: this construction does not descend to $\operatorname{SO}(n)$ or confuse its two lifts.

We record a dimensional bound $e_M\le C_nM^{-1/2}$ for $M\ge1$. Near zero in the Lie algebra, skew-symmetry gives
$\chi(\exp Z)=1-\|dR(Z)\|_{\rm HS}^2/(2Q)+O(\|Z\|^3)$.
The quadratic form is positive definite because $dR$ is injective. Hence $1-b(g)$ is bounded above and below by positive multiples of $d_G(1,g)^2$ near the identity. Its positive minimum away from any identity neighborhood extends the lower comparison to the whole compact group. The bound $b^M\le\exp(-a_nM d_G(1,g)^2)$, local volume comparison in dimension $q_n=n(n-1)/2$, and a ball of radius $c_nM^{-1/2}$ on which $b^M$ is bounded below give respectively

$$
\int_Gd_G(1,g)b(g)^M\,dg\le C'_nM^{-(q_n+1)/2},
\qquad Z_M\ge c'_nM^{-q_n/2}.
$$

The complement of a fixed small ball has exponential decay and obeys the same estimates after increasing the constants. Their ratio proves the bound. This also supplies a direct proof that (16) is an approximate identity, with no imported convergence rate.

Here is a precise available cutoff. For definiteness take $C_n=\max\{1,\sup_{M\ge1}\sqrt M\,e_M\}$, finite by the preceding estimates, and define

$$
M=M_n(\epsilon)=\left\lceil(8C_n/\epsilon)^2\right\rceil,
\qquad
\theta_*(n,\epsilon)=\min\{1,2/M_n(\epsilon)\}.
\tag{17}
$$

Then $e_M\le\epsilon/8$ and $\theta_*\ge c_n\epsilon^2$ for $0<\epsilon\le1/2$. Equivalently, one can use any integer $M$ for which the explicit integral in (16) is at most $\epsilon/8$, with cutoff $\min\{1,2/M\}$. Numerical values of the dimensional constants are not needed for (11). The displayed choice states exactly where accuracy enters and has no menu parameter.

For a 1-Lipschitz real $f$, let
$F(g)=\int_G k_M(h)f(gh)\,dh$.
Then $F$ is smooth, 1-Lipschitz and $\|F-f\|_\infty\le e_M$. If $\|f(s_j\,\cdot)-f\|_\infty\le a$, the same is true of $F$, by integrating that inequality at $gh$. Smoothness follows by changing variable to $x=gh$ and differentiating the smooth kernel.

For every unit $z\in H_0$, the orbit function $t\mapsto F(\exp(tA(z))g)$ is a trigonometric polynomial with frequencies $\nu\in\tfrac12\mathbb Z$, $|\nu|\le M/2$. To check this without assuming a harmonic expansion, change variable in its integral to obtain kernel $k_M(g^{-1}\exp(-tA(z))x)$. In the Clifford representation a simple unit plane generator satisfies
$R(\exp(tA(z)))=I\cos(t/2)+2dR(A(z))\sin(t/2)$.
Thus $b(g^{-1}\exp(-tA(z))x)$ is a linear combination of $1,\cos(t/2),\sin(t/2)$; its $M$-th power has exactly the stated frequency bound. Integration against $f(x)$ preserves that bound. Half-integer frequencies, rather than only integer frequencies from $\operatorname{SO}(n)$, are allowed throughout.

Choose a real smooth even cutoff $\psi$, equal to one on $[-1,1]$ and supported in $(-\pi,\pi)$. The function

$$
\begin{gathered}
\Phi(\xi)=\psi(\xi)\frac{i\xi}{e^{i\xi}-1},
\qquad \Phi(0)=1,\\
\int_{\mathbb R}k(t)e^{i\xi t}\,dt=\Phi(\xi),
\qquad K_0=\int_{\mathbb R}|k(t)|\,dt<\infty
\end{gathered}
\tag{18}
$$

is smooth and compactly supported; its inverse Fourier transform $k$ is rapidly decreasing. Fix this one choice once and for all. If $\theta M/2\le1$, applying (18) to each orbit frequency gives the exact identity

$$
X_{v_j}F(g)=\frac1\theta\int_{\mathbb R}k(t)
\left[F(\exp(\theta(t+1)A(v_j))g)
      -F(\exp(\theta tA(v_j))g)\right]dt.
\tag{19}
$$

On a frequency $\nu$, the right-hand multiplier is
$\theta^{-1}(e^{i\nu\theta}-1)\Phi(\nu\theta)=i\nu$; the constant frequency gives zero on both sides. The same formula applies to the half-integer frequencies. There is no small-divisor issue because $|\nu\theta|\le1$. The bracketed terms in (19) are values of the original one-step discrepancy at the point $\exp(\theta tA(v_j))g$. Consequently

$$
\|X_{v_j}F\|_\infty\le K_0a/\theta.
\tag{20}
$$

The real times and continuous rotations in this integral are evaluations of a smooth auxiliary function. They are not proposed physical comparison letters.

### Extracting a discrete word

If $\rho>0$, the inclusion $\rho B_{H_0}\subset\mathcal K$ says that every unit $z\in H_0$ has a representation

$$
z=\sum_j a_jv_j,\qquad\sum_j|a_j|\le1/\rho.
$$

This is the defining convex-combination property of the signed hull, including coefficients zero. Directional differentiation is linear in its Lie algebra generator. Thus (20) gives

$$
\sup_{g,|z|=1}|X_zF(g)|\le\frac{K_0a}{\theta\rho},
\qquad
\operatorname{osc}F\le\frac{B_nK_0a}{\theta\rho}
\tag{21}
$$

by (15). No number of terms or conditioning-dependent additive error enters this estimate.

To use it, fix a penalty $a>0$ and take the actual discrete distance–length infimum

$$
f_a(g)=\inf_W\{a|W|+d_G(W,g)\},
\tag{22}
$$

where the infimum is over words in the original signed alphabet, including the empty word. It is a 1-Lipschitz nonnegative function, $f_a(1)=0$, and $f_a\le\operatorname{diam}G$. Its infimum at each $g$ is attained: words of length greater than $\operatorname{diam}G/a$ cannot improve the empty-word value, and the remaining set is finite. Appending or removing a signed generator on the left and using bi-invariance shows

$$
|f_a(s_jg)-f_a(g)|\le a
\tag{23}
$$

at every group point. For example, the word $s_jW$ has length at most $|W|+1$ and distance $d_G(s_jW,s_jg)=d_G(W,g)$; the inverse gives the other inequality. These observations do not require density.

Smooth $f_a$ by (16). Equations (17), (21) and $f_a(1)=0$ yield, for all $g$,

$$
f_a(g)\le2e_M+\frac{B_nK_0a}{\theta\rho}.
\tag{24}
$$

Take

$$
a=\frac{\epsilon\theta\rho}{4B_nK_0}.
$$

Then $f_a(g)\le\epsilon/2$. A minimizing **discrete** word in (22) therefore satisfies simultaneously

$$
d_G(W,g)\le\epsilon/2,
\qquad |W|\le\frac{\epsilon}{2a}
                =\frac{2B_nK_0}{\theta\rho}.
\tag{25}
$$

This proves the upper bound of (11), with spare accuracy. It proves existence of an allowed finite word for every group target and a bound on its comparison count. It does not claim an efficient classical search algorithm for the minimizing word; finiteness would permit exhaustive search. At no step has a real-time auxiliary rotation been inserted into that word. In particular we have not rounded $O(1/\rho)$ continuous factors separately, an operation that would accumulate an unwanted error of order $\theta/\rho$.

This finishes the quantitative proof. The only two uses of $\rho$ were the exact nearly-fixed vector in the lower bound and the exact linear convex inclusion in (21). Smoothing error is an absolute $\epsilon/8$, chosen before the menu, so arbitrarily small $\rho$ never demands a smaller angle cutoff. The argument also applies to spanning star menus not restricted to the latitude form (5); the physical application uses exactly that form.
:::

## Rank loss, collapsed scales and boundary cases {#ou-clairaut-count-boundaries}

If a nonempty menu has $\rho=0$, let $H=\operatorname{span}\{v_j\}\subsetneq H_0$ and choose a unit $z\in H_0\cap H^\perp$. All projected letters fix $z$ exactly. Their lifts lie in the embedded subgroup $\operatorname{Spin}(\mathbb Rw\oplus H)$ generated by their one-parameter rotations, so in particular cannot approximate a target sending $z$ to $-z$ within distance less than two. Thus $N_\epsilon=+\infty$ for the accuracies in (11). The same conclusion holds for an empty menu, whose only word endpoint is the identity. In the original variables a proper affine span of dimension $a<m-1$ leaves a fixed subspace of dimension $m-a-1$, as [C] proves. Inverses, repetitions and neutral retraces do not change it.

At $D=0$, all actual lifts equal $1$. Formula (7) is then undefined because $\theta=0$; it is not legitimate to divide by $\theta$ or infer coverage from the limiting directions. The collapsed alphabet again has $N_\epsilon=+\infty$ at small accuracy. Conversely, if the tolerance is at least the group diameter, the empty word already suffices, so a positive universal lower bound is not intended for arbitrary large tolerance. The theorem fixes $0<\epsilon\le1/2$.

The physical endpoint exclusions remain those of [C]: a positive prefix $L$ keeps the first right join interior; $p=0$, $p\ge r$, $f_1=p$ and $f_1=\sqrt2p$ do not satisfy the strict construction or its nondegeneracy proof. At the last endpoint the leading transverse coefficients vanish. No uniform physical $D$ threshold toward these boundaries, or assertion about other endpoint constructions, follows here. For $m=1$, there is no transverse unit sphere of the required kind; that circle case is outside the statement.

For full affine rank, [C] proves density throughout a geometric interval by exact Lie algebra generation and the Breuillard–Gelander local theorem, independently of menu conditioning. Our upper bound is a separate fixed-accuracy quantitative statement on the smaller interval specified by (17). The lower bound is independent of both density arguments. There really are arbitrarily small finite-order scales: by (6), each sufficiently large integer $q$ has a unique small $D_q$ with $\theta(D_q)=2\pi/q$, and every individual identity-sheet comparison then has order $2q$. Equations (19)–(25) work at these scales too. Neither proof takes dense powers of an individual generator. For a fixed nonzero angle, the source gives finite covering counts at every positive tolerance by density and compactness; (11) supplies the sharp uniform order at fixed tolerance as the angle becomes small.

## Compact phase bands, comparison cost and physical histories {#ou-clairaut-count-compact-bands}

The compact-band consequence combines the count with arithmetic phase mass. We specify the inherited arithmetic inputs and the uniform physical constants that make one scale work across the retained bands.

Fix $K\ge1$, set $b=\log\sqrt2$, and take the source's dyadic catalogue
$a_j=2^{-j/2}$, with $f(u_j)=ra_j$, $1\le j\le K$. The additional selector is

$$
z_\gamma=|\cos(\gamma\log2/2)|,\qquad
p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma.
\tag{26}
$$

Use $y_\gamma=+\infty$ when $z_\gamma=0$; that value is outside every retained band. The selector is prescribed data, not a consequence of RH. We use precisely the classical RH, Landau and zero-counting inputs interpreted in [C], all at the revision in [A]. The declaration `riemannHypothesis` is obtained there from `New.zeta_zeros_on_line New.grh`. The zero carrier is the open critical strip; `zeroMult` is the natural-number analytic order of `riemannZeta`, and `zerosIn A B` uses $A<\Im\rho\le B$. The canonical configuration has that same carrier and weights, with `zetaZeroConfig_N` identifying its count with `Ncount`. The parameter-free `zetaZeroData` is exhaustive and duplicate-free. Its `multiplicity_spec` identifies the stored weight through a local factorization $(z-\rho)^m$ times an analytic nonvanishing unit; uniqueness of analytic order gives `zeroMult`. Enumeration adds no second multiplicity factor, and `classicalZeta` is definitionally `riemannZeta`.

Thus sums run over distinct positive zeros, weighted by their analytic multiplicities $m_\gamma$, with $N(T)=\sum_{0<\gamma\le T}m_\gamma$. `PositiveZetaZero` has `ordinate j = j.val.im`; the inclusive-cutoff bridge makes membership in `positiveCutoff rh T` exactly $\Im(j)\le T$. The convention `phase v t = exp(v * I * t)` fixes the sign below, and `realMangoldt` is $\log p$ at an integral prime power $p^k$, and zero otherwise. The inherited inputs give, for each fixed $x>1$,

$$
\frac1T\sum_{0<\gamma\le T}m_\gamma e^{i\gamma\log x}
\longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x},
\qquad \frac{T}{N(T)}\longrightarrow0.
\tag{27}
$$

The Riemann–von Mangoldt input counts $(T,2T]$; substituting $T/2$ gives $N(T)-N(T/2)=\frac{T}{4\pi}(\log\frac{T}{4\pi}+2\log2-1)+O(\log T)$. Hence eventually $N(T)\ge cT\log T$, proving the second limit. The classical RH input converts $x^\rho$ to $\sqrt x$ times the phase in (27); the sum uses analytic multiplicities, a positive inclusive cutoff, and no harmonic weights. At $x=2^\ell$, fixed positive integer $\ell$, the first numerator divided by $T$ has a finite limit. Multiplication by $T/N(T)$ proves that every nonconstant Fourier coefficient of the multiplicity-weighted empirical phase $\gamma\log2$ tends to zero. Conjugation handles negative frequencies. Uniform trigonometric approximation proves Haar equidistribution, with no uniform-in-frequency input. For a Haar phase $\phi$, the half-phase $\phi/2$ is uniform on $[0,\pi)$. The two intervals in this half-phase variable with $|\cos(\phi/2)|\ge t$ have total length $2\arccos t$, giving probability $2\arccos t/\pi$ for $0\le t\le1$. Consequently the pushforward measure $\mu$ for $y$ has density and distribution

$$
g(y)=\frac{2}{\pi\sqrt{e^{2y}-1}}\quad(y>0),\qquad
M(s)=\int_0^s g(y)\,dy=\frac2\pi\arccos(e^{-s}),
\qquad F_K=M(Kb).
\tag{28}
$$

The density has an integrable singularity at zero and no finite-point atoms. These are deductions of the fixed arithmetic inputs, not new assumptions about zeros or physical mechanisms.

Choose a mass tolerance $\tau>0$ and then $0<h<b/2$ so that

$$
\begin{gathered}
R_h=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\\
P_{j,h}=[ra_je^h/\sqrt2,ra_je^{-h}],\\
\mu(R_h)=\sum_{j=1}^K
\bigl(M(jb-h)-M((j-1)b+h)\bigr)>F_K-\tau.
\end{gathered}
\tag{29}
$$

The existence of this $h$ follows by integrability and $\mu(R_h)\to M(Kb)$ as $h\downarrow0$; it is chosen before $T,D$ or the menu. Assign the $j$-th band to split $u_j$. Then $p_\gamma\in P_{j,h}$, and
$e^{2h}\le f(u_j)^2/p_\gamma^2\le2e^{-2h}$.
The finitely many compact parameter intervals therefore have positive margins from all the strict boundaries.

The compact-parameter construction in [C], (C18)–(C21), proves more than pointwise admissibility: smooth flow in (3), a uniform lower bound for $|F_t|$ in (4), and parameter-dependent implicit functions give one positive prefix scale $L$ and one geometric interval valid for every $(j,p)$ in these intervals and every direction. On it all forward legs remain in $f>p$, the meeting root is positive, the right joins are genuine interior joins, and the required normal overlaps are positive. Its transport expansion has uniform $O(D^3)$ remainder. In particular there are positive constants $k_h,K_h,a_h,A_h$ and a common $D_h>0$ such that, for every such parameter and $0<D<D_h$,

$$
\begin{gathered}
k_hD^2\le\theta(D;p,j)\le K_hD^2,\\
a_h\rho_{\rm aff}(\mathcal Y)
\le\rho(D;p,j;\mathcal Y)
\le A_h\rho_{\rm aff}(\mathcal Y).
\end{gathered}
\tag{30}
$$

The constants depend on the fixed profile, $K,h,m$ and these physical intervals. They do not depend on the number or conditioning of menu directions. To verify the second assertion directly, (6) is uniform on the compact set, $\kappa$ is bounded above and below, and $|c_0|,\sqrt{a_0^2+b_0^2}$ are bounded below there. Thus $|c|/\theta$ and $d/\theta$ are bounded below, and (13) applies uniformly. This checks the conditioning dependence rather than taking an unexplained infimum of pointwise thresholds.

Fix also the approximation accuracy $0<\epsilon\le1/2$. Decrease the common geometric cutoff, if necessary, to
$D_{h,\epsilon}\le\min\{D_h,\sqrt{\theta_*(m+1,\epsilon)/K_h}\}$.
Choose **any one** $0<D<D_{h,\epsilon}$ in advance. For any finite affinely spanning menu, (11) then holds at every phase in $R_h$, and (30) gives uniform constants $c_h,C_h>0$ with

$$
\frac{c_h}{D^2\rho_{\rm aff}(\mathcal Y)}
\le N_\epsilon(D;p_\gamma,j,\mathcal Y)
\le\left\lceil\frac{C_h}{D^2\rho_{\rm aff}(\mathcal Y)}\right\rceil.
$$

The cutoff is independent of $\rho_{\rm aff}$; arbitrarily ill-conditioned spanning menus obey it. In particular one can fix once and for all the existing minimum menu $\{Y_1,-Y_1,Y_2,\ldots,Y_{m-1}\}$ for an orthonormal basis of $E$. Its positive $\rho_{\rm aff}$ is a dimension-dependent constant, so the count is $\Theta_{m,K,h}(D^{-2})$ on every retained phase. For $m=2$, this menu is exactly the already known pair $\{Y_1,-Y_1\}$.

At a particular retained phase, let $S=S(D,L;p_\gamma,j)$ be the common forward body length, let $u_-$ be its departure level, and let $u(s)$ invert
$s(u)=\int_{u_-}^u(1-p_\gamma^2/f(v)^2)^{-1/2}dv$.
The exact history of **each** signed comparison, inverse comparison or neutral retrace is

$$
\begin{split}
U_*(s)&=U(u(s)),\quad 0\le s\le S,\\
\mathcal U(\lambda)&=
\begin{cases}U_*(\lambda),&0\le\lambda\le S,\\
U_*(2S-\lambda),&S\le\lambda\le2S,
\end{cases}\\
\mathcal U_N(2\ell S+\lambda)&=\mathcal U(\lambda),
\qquad 0\le\ell<N,\quad0\le\lambda\le2S.
\end{split}
\tag{31}
$$

All words are registered at the same departure point and frame. Their midpoint-normal observation is the common arrival profile followed by its reverse. The reference for each letter is its pair's arrival normal $N(B_Y)$, chosen afresh for that letter. A common anchor across different directions is not required; repeated occurrences of the same direction may share the same anchor. This is a choice of per-letter reference, with no requirement that successive anchors be distinct. The departure-anchor observations are unequal, as [C], (G10), shows, so these are different observations.

More explicitly, on the outbound half $Q_*(s)=N(B_Y)\cdot N(\gamma_{iY}(s))$ is independent of $i,Y$; reflection gives independence of $i$, and the isometries fixing $q,X$ give independence of $Y$. It is positive on the chosen interval, so its negative logarithm and its reversed return history agree as well. Reversing the comparison loop exchanges its constituents and gives the exact inverse Spin transport. A neutral path and its retrace cancel in the lifted transport equation, giving $1$, rather than $-1$. These facts justify both the signed alphabet and the neutral padding at the level of the physical lifts.

Pad any word from (25) by neutral letters to a common integer count, for example the uniform upper count just displayed. The endpoints are unchanged, including their Spin signs, and every partial history is exactly (31). A finite target net, or the finite collection of all word endpoints of bounded length, can therefore be compared with neutrality on that one history in this phase experiment. This uses the actual whole comparison loops, not fractional loops. Momentum, the assigned split, $\beta,u_-,u_2,u_+$, the meeting root, arrivals, body length and $U_*$ can vary with phase. The theorem gives no equality of these histories between different $p_\gamma$, even if their padded letter counts agree.

Every zero occurrence in $R_h$ is thus covered with the quantitative Spin comparison bound. Its empirical multiplicity fraction converges to $\mu(R_h)>F_K-\tau$, since the finitely many band endpoints have zero limiting weight. For a catalogue $\mathcal A$ of $K$ split levels, let $C_T(\mathcal A,D)$ be the fraction, weighted by $m_\gamma/N(T)$, of occurrences with $0<\gamma\le T$ for which at least one split admits these strict reflected routes at scale $D$. An occurrence covered by several splits is counted once with its multiplicity. For the dyadic catalogue $\mathcal A^*=\{u_1,\ldots,u_K\}$,

$$
\liminf_{T\to\infty}C_T(\mathcal A^*,D)
\ge\mu(R_h)>F_K-\tau.
\tag{32}
$$

This is a joint mass-and-cost consequence for one prechosen $D$. The independent upper result [C], (C3)–(C5), retains a strict loss at each fixed positive scale. Explicitly, put $a_*=e^{-b/2}$, let $f(u_*)=ra_*$, set $\sigma=\sin(\sqrt2u_*)>0$, and define $\ell_D=b+\log\cos(\min\{\sigma D,\pi/6\})$. Then $b/2<\ell_D<b$, and $\limsup_{T\to\infty}\sup_{\mathcal A}C_T(\mathcal A,D)\le M(K\ell_D)<F_K$, even when the catalogue inside the supremum varies with $T$. Thus (32) retains that fixed-scale loss and asserts no limit for the full fixed-scale admissibility set. The existing limiting recovery as $D\downarrow0$ is consistent with it; the $D,T$ limits have not been exchanged.

## Earlier observation arguments and continuous factor counts {#ou-clairaut-count-antecedents}

The distance–length observable (22) extends the dual observable in [O], ["Exact and approximate equality of observations"](appendix-a-common-clock-two-axis-observation.md#exact-and-approximate-equality-of-observations): on the tangent sphere its weighted word-length/distance infimum gives exactly the largest Lipschitz oscillation compatible with generator discrepancies. Here we use the same infimum on the group itself to turn an oscillation bound back into a finite discrete covering bound. This change of space distinguishes full Spin endpoints, including both sheets.

The prior chapter also uses finite-frequency smoothing on $\operatorname{SO}(3)$ in ["Sharp mean-power bounds for sufficiently small steps"](appendix-a-common-clock-two-axis-observation.md#sharp-mean-power-bounds-for-sufficiently-small-steps) to transfer two-axis continuous derivative estimates to finite steps. It constructs a central kernel and inverts the multiplier $(e^{i\xi}-1)/(i\xi)$ below the first aliasing frequency. Equations (16)–(20) use that mechanism. Here the positive finite-frequency kernel is on **faithful Spin**, with half-integer orbit frequencies and separate sheets; the derivative estimate holds for **every finite spanning star menu** with the exact $1/\rho$ factor; and the discrete word-cost deduction has smoothing and angle cutoff independent of $\rho$. The nearly-fixed-vector argument supplies the matching lower bound. The earlier two-perpendicular-axis rounded Euler nets and fine-error refinements retain their stated scope.

Hamada [H] minimizes the number of factors when each factor may be **any** angle about one of two axes. His Theorem 3.1 attributes the worst-target formula to Lowenthal: for the acute unoriented axis separation $\delta\in(0,\pi/2]$, the maximum continuous factor count on either $\operatorname{SO}(3)$ or $\operatorname{SU}(2)$ is $\lceil\pi/\delta\rceil+1$. This is distinct from the number of fixed-angle letters. For two unit star directions in a two-dimensional $H_0$, the inradius of their signed hull is $\sin(\delta/2)$, so its small-separation scale agrees with the continuous $1/\delta$ obstruction. Rounding each of $O(1/\delta)$ arbitrary-angle factors to a power of a fixed $\theta$-step would use $O(1/(\theta\delta))$ letters, but its direct error bound is $O(\theta/\delta)$. That calculation alone requires a relative cutoff and cannot prove (11). Our continuous path is used in (15), not rounded, and the discrete conversion (22)–(25) avoids that error accumulation. In the actual $m=2$ reflected menu the two directions are $(cv\pm dY)/\theta$, with $\rho=\min(|c|,d)/\theta=\sin(\delta/2)$. On a fixed strict compact physical band this is bounded below; arbitrary menu-conditioning degeneration first becomes available in higher transverse dimension. The theorem still covers conditioning loss from physical ratios through its exact definition (7).

## Sources and dependency scope {#ou-clairaut-count-sources}

- **[C]** *Direction Rank and Scale Coverage under a Common Clairaut Clock*, [immutable English source](https://github.com/the-omega-institute/trureturing-books/blob/8551f06178aa0f04ae4f678a4b92499603acbf76/books/omega-unification/en/appendix-g-clairaut-affine-coverage.md). Equations (G1)–(G11) give exact body routes, registration and histories; (A3)–(A12) give exact star logarithms, identity-sheet lifts, affine rank and finite-order scales; (C8)–(C10) give weighted phase equidistribution; and (C18)–(C21) give strict compact bands and uniform geometric expansions. These geometric results are used above. Equation (C5) is the separate fixed-positive-scale coverage upper bound.
- **[O]** *Observer Invariance for Common-Clock Tangent Returns*, [in-book chapter](appendix-a-common-clock-two-axis-observation.md), [immutable English source](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-common-clock-two-axis-observation.md). The antecedents are its distance–length dual formula, two-axis word covering, and finite-frequency smoothing and discrete multiplier argument in "Sharp mean-power bounds for sufficiently small steps." Its sphere-observation and arithmetic readout results are not premises of (11).
- **[H]** Mitsuru Hamada, *The minimum number of rotations about two axes for constructing an arbitrarily fixed rotation*, Royal Society Open Science **1**, 140145 (2014), [DOI 10.1098/rsos.140145](https://doi.org/10.1098/rsos.140145). Section 3.1 defines arbitrary-angle factors; Theorem 3.1 states the Lowenthal worst-target count on both groups. This comparison is explanatory and is not used to prove (11).
- **[A]** The arithmetic inputs are exactly the frozen declarations identified and interpreted in [C], all at one immutable revision: [GRH.lean, `riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18); [LandauFixed/Cutoff.lean, `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86); [LandauUniformCutoff.lean, inclusive-cutoff bridge](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59); and [UnconditionalCanonicalZeroData.lean, canonical data and Riemann–von Mangoldt input](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41). Multiplicity, carrier and phase conventions are those interpreted in [C]: [ZetaCore/Statement.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47), [StatementSeamClosed.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35), [ZeroSum.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32), [Convention.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36), [ZetaOrdinatePhaseStiffness.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21), [RHRootWeightedSine.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163), [DirichletPolynomialMeanSquare.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22), [LandauFixed/Vertical.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94), and [ZetaCore/Hypotheses.lean, `RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75), with [ZetaCore/Defs.lean, `l`, `ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290). Their role is the phase-mass consequence (26)–(32).

The quantitative group proof (14)–(25) is complete on this page. The physical and arithmetic inputs retain the fixed-source scope just specified; the phase selector is additional prescribed data. The written comparison-count theorem and its compact-band consequence are distinct from the cited frozen arithmetic declarations.
