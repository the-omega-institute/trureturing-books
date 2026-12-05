# H.3 The Tidal Volume Coefficient of a Small Four-Dimensional Vacuum Causal Diamond {#sec-ou-apph-vacuum-causal-diamond}

In a smooth four-dimensional vacuum spacetime, fix the midpoint observer and define a small causal diamond by the full
geodesic proper duration $\tau$ between its tips. What is the quartic coefficient in its volume relative to the flat value?
It is a sum of the squared electric and magnetic parts of the midpoint Weyl tensor with positive coefficients:

$$
\boxed{\displaystyle
\frac{V(\tau)}{\pi\tau^4/24}
=1+\tau^4\left(\frac{17}{10080}E_{ij}E_{ij}
                     +\frac{1}{3360}B_{ij}B_{ij}\right)+O(\tau^6).}
\tag{1}
$$

This section gives a complete written argument (`ARGUED`) for the local expansion: an exhaustive invariant classification
comes first, exact plane-wave and Schwarzschild geometries then determine the constants, and a literal comparison with Eq.
(79) of Wang (2019), arXiv v2, follows. An electric sign in the expanded volume density and a factor of two in the final
magnetic coefficient account for the two numerical discrepancies. The book's authors, Auric and Lexa, take responsibility for
the complete written derivation here. It uses smooth local geometry and real analysis, with no formal-verification or novelty
assertion.

Fix all hypotheses first. Let $(M,g)$ be a smooth time-oriented four-dimensional Lorentzian manifold of signature $(-+++)$.
Assume $\operatorname{Ric}=0$ on a neighborhood of $p$. Fix a future unit timelike vector $u\in T_pM$. Work in a sufficiently
small, relatively compact, causally convex convex normal neighborhood $N$ of $p$, and choose $\tau_0>0$ so that, for
$0<\tau<\tau_0$, the interval and its closure lie in $N$. Its tips and volume are

$$
p_- =\exp_p(-\tau u/2),\qquad p_+=\exp_p(\tau u/2),\qquad
V(\tau)=\operatorname{Vol}_g\bigl(I^+(p_-)\cap I^-(p_+)\bigr).
\tag{2}
$$

Causal convexity makes the local interval equal to the interval computed in the ambient spacetime. The connecting geodesic is
unit speed and has length $\tau$. The existence of a neighborhood with these properties is an explicit local causal
hypothesis; it is not asserted for points with arbitrary ambient causal pathologies.

Choose any oriented orthonormal frame $(e_0=u,e_1,e_2,e_3)$ at $p$, put $\epsilon_{123}=1$, and set

$$
E_{ij}=C_{i0j0},\qquad B_{ij}=\tfrac12\epsilon_{jkl}C_{i0kl},\qquad
E^2=\sum_{i,j=1}^3 E_{ij}^2,\quad B^2=\sum_{i,j=1}^3 B_{ij}^2.
\tag{3}
$$

All tensors on the right of (1) are evaluated at $p$. The error constant in (1) can depend on this metric, neighborhood,
point, and vector; the statement is a Taylor asymptotic as $\tau\to0^+$, not a convergent infinite series or a uniform
estimate over all metrics. In particular,

$$
L:=\lim_{\tau\to0^+}\tau^{-4}
\left[\frac{24V(\tau)}{\pi\tau^4}-1\right]
=\frac{17}{10080}E^2+\frac{1}{3360}B^2.
\tag{4}
$$

Thus $L\geq0$, and $L=0$ exactly when $C(p)=0$. Local flatness gives the exact flat volume for every sufficiently small
interval. Vanishing curvature at the midpoint alone gives $V/V_0=1+O(\tau^6)$, without an exact-flatness or a sign conclusion
for the remainder.

Taking this limit separately for each fixed observer, then comparing observers, gives the
[weighted Weyl observer spectrum in H.4](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-observer-spectrum).
Retaining every observer label leads to the exact tensor fibre of the whole coefficient function in
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres).
Here $L$ is the fixed-observer limit (4); H.4 instead uses $L=\sum_i|\lambda_i|^2$ for a spectral invariant.
This comparison supplies no geometric remainder estimate uniform over unbounded boosts.

This supplies the previously conditional general local coefficient in the [Chapter 15 tidal-volume
benchmark](ch15-unified-verdict-and-open-roadmap.md). Its inputs already include a smooth Lorentzian continuum and the vacuum
Einstein equation (`MODEL`); it derives neither those inputs nor gravitational coupling nor the separate first-principles
gravity problem in Question 4. The book retains **4/4 model witnesses and 0/4 first-principles derivations**. This argument
is independent of the [finite-rate Regge readings in H.1.1](appendix-h-regge-volume-readings.md) and takes no premise from
the clocks, native paths or Hopf readouts of Appendix G.

## H.3.1 Curvature Conventions and Complete Pointwise Algebra {#sec-ou-apph-diamond-curvature}

Use $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$, with components $R_{abcd}=g(e_a,R(e_c,e_d)e_b)$. With this
convention the Jacobi equation is $J''+R(J,\dot\gamma)\dot\gamma=0$, and the quadratic normal-coordinate metric term is
$-R_{a\mu b\nu}x^\mu x^\nu/3$. Reversing the overall curvature convention changes $E,B$ by a common sign and leaves every
squared coefficient here unchanged. In vacuum $R=C$.

The algebraic curvature symmetries and the vanishing Ricci tensor imply that $E$ and $B$ are real symmetric trace-free
$3\times3$ matrices. For completeness, $E_{ij}=E_{ji}$ follows from pair interchange, and
$\sum_iE_{ii}=\operatorname{Ric}_{00}=0$. The inversion of (3) is

$$
C_{i0kl}=\epsilon_{klj}B_{ij}.
\tag{5}
$$

In fact $0=\operatorname{Ric}_{0k}=\sum_{i,j}\epsilon_{ikj}B_{ij}$. Only the antisymmetric part of $B$ enters this
contraction, and the map from antisymmetric matrices to this three-vector is invertible, so $B$ is symmetric. The algebraic
Bianchi identity is $H_{ijk}+H_{jki}+H_{kij}=0$, with $H_{ijk}=C_{0ijk}=-\epsilon_{jkl}B_{il}$. Contracting it with
$\epsilon_{ijk}$ gives $-6\operatorname{tr}B=0$.

Let $D_{ijkl}=C_{ijkl}$. The spatial trace equation is $\sum_kD_{ikjk}=E_{ij}$. A three-dimensional algebraic curvature
tensor is determined by this trace: define $S_{mn}=\tfrac14\epsilon_{mij}\epsilon_{nkl}D_{ijkl}$, so that
$D_{ijkl}=\epsilon_{ijm}\epsilon_{kln}S_{mn}$. Pair interchange makes $S$ symmetric, and its trace contraction is
$\delta_{ij}\operatorname{tr}S-S_{ij}$. Here the trace of $E$ vanishes, so $S=-E$. Consequently

$$
D_{ijkl}=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
                 -\delta_{il}E_{jk}-\delta_{jk}E_{il},\qquad
H_{ijk}=-\epsilon_{jkl}B_{il}.
\tag{6}
$$

These equations also prove uniqueness of all curvature components from $E,B$. Contracting the two epsilon tensors in each
antisymmetric index pair gives

$$
D^2=4E^2,\qquad H^2=2B^2,\qquad
C=0\ \Longleftrightarrow\ E=B=0.
\tag{7}
$$

The minus sign relating $H$ to this book's convention for $B$ matters for a signed magnetic tensor, but not for either norm.
Wang (2019, section II, Eq. (1)) uses $E_{ij}=C_{0i0j}=C_{i0j0}$ and $H_{ijk}=C_{0ijk}$; thus (7) is the required norm
conversion for his definitions. A change of spatial orientation changes the sign of the magnetic pseudotensor. Volumes and
both norms are orientation independent.

We will use angular averages $\langle F\rangle=(4\pi)^{-1}\int_{S^2}F(n)\,d\Omega$. Rotational invariance, followed by taking
traces, gives

$$
\langle n_i n_j\rangle=\delta_{ij}/3,\qquad
\langle n_i n_jn_kn_l\rangle
=\frac{\delta_{ij}\delta_{kl}+\delta_{ik}\delta_{jl}+\delta_{il}\delta_{jk}}{15}.
\tag{8}
$$

For example, the common coefficient in the second identity is fixed by contracting both pairs and using $(n\cdot n)^2=1$.
Equivalently $\langle n_3^4\rangle=\frac12\int_{-1}^1m^4dm=1/5$. Odd monomials have zero average by $n\mapsto-n$.

## H.3.2 Smooth Dependence of the Actual Null-Bounded Volume on the Local Metric Jet {#sec-ou-apph-diamond-domain}

Write $\ell=\tau/2$ and take midpoint normal coordinates, using the frame above to identify $T_pM$ with $\mathbb R^{1,3}$.
Every norm used to bound a coordinate Taylor remainder below is an auxiliary Euclidean norm, so the bounds also apply to null
directions. On a fixed compact coordinate cylinder containing $y^0\in[-1,1]$ and $|\mathbf y|\leq3$, define

$$
G_\ell(y)=g_{ab}(\ell y)\,dy^a dy^b.
\tag{9}
$$

The pulled-back physical metric under $y\mapsto\exp_p(\ell y)$ is $\ell^2G_\ell$. Its tips are the fixed points $\pm e_0$,
and its volume is $\ell^4$ times the $G_\ell$-volume. For small positive and negative $\ell$, $G_\ell$ is smooth in $\ell,y$,
approaches $\eta$ in every fixed finite differentiability norm, and the coordinate $y^0$ is temporal. We use the interval
between the unordered pair of tips when $\ell<0$.

Here are the domain and differentiability details needed for Taylor expansion. For a metric $G$ sufficiently close to $\eta$
on this cylinder, the upper null cone can be written

$$
r=R_+(t,n)=(1-t)\rho_+(t,n),
\tag{10}
$$

and the lower one as $R_-(t,n)=(1+t)\rho_-(t,n)$, where both $\rho$'s are close to 1 and smooth in the metric parameters,
$t,n$. These statements include the vertices.

To verify the assertion at the upper vertex, set $a=1-t$, $q=e_0$, and $b=q+a(-e_0+\rho n)$. The geodesic from $q$ to $b$ is
$z(s)=q+aZ(s)$, $s\in[0,1]$, where

$$
Z(0)=0,\quad Z(1)=-e_0+\rho n,\quad
Z''=-a\,\Gamma_G(q+aZ)(Z',Z').
\tag{11}
$$

Writing $Z=s(-e_0+\rho n)+w$, with $w(0)=w(1)=0$, and applying the Dirichlet Green operator for the second derivative turns
(11) into a contraction in a fixed small $C^1$ ball. Its contraction bound is uniform for $a\in[0,2+\delta]$, $n\in S^2$, and
$\rho$ in a fixed neighborhood of 1, because $\Gamma_G$ and its first derivatives tend uniformly to zero. Derivatives in any
finite set of smooth metric parameters are obtained by differentiating this fixed-point equation; the inverse of $I-D_wT$ is
the uniformly convergent Neumann series. This proves the smooth parameter dependence being used, including $a=0$.

The geodesic action divided by $a^2$ is

$$
\Phi(G,a,\rho,n)=\int_0^1G_{q+aZ(s)}(Z'(s),Z'(s))\,ds.
\tag{12}
$$

It is smooth even at $a=0$. At $G=\eta$, it is $-1+\rho^2$, whose $\rho$-derivative at 1 is 2. The implicit-function theorem,
uniformly on the compact parameter set, therefore gives the unique smooth null root (10). The same proof applies at the lower
vertex. The action sign and the time ordering select the interior side of each cone: negative action means its unique joining
geodesic is timelike.

The converse, that every timelike curve lies on this side, can be verified directly in the convex normal neighborhood. For a
point $q_\varepsilon$ slightly to the timelike past of a cone vertex $q$, let $S(q_\varepsilon,x)$ be the squared geodesic
action and let $d_\varepsilon(x)=\sqrt{-S(q_\varepsilon,x)}$ on its future timelike geodesic cone. First variation of the
geodesic action gives $\nabla d_\varepsilon=-U_{\rm rad}$, where $U_{\rm rad}$ is its future unit radial tangent. (Indeed
$\nabla_xS=2\dot\gamma(1)$ for the affine interval $[0,1]$.) The reverse Cauchy inequality for a future causal vector $v$ is
$-g(U_{\rm rad},v)\geq\sqrt{-g(v,v)}$; in the rest frame of $U_{\rm rad}$ this is just $v^0\geq\sqrt{(v^0)^2-|\mathbf v|^2}$.
Thus along any future timelike curve from $q$, $d_\varepsilon$ increases by at least its proper length. It starts positive
and cannot exit this cone through its zero-distance null boundary. The action is smooth for all pairs in the convex normal
neighborhood, so there is no other interior boundary through which it can exit. At an endpoint $b$ its value is at least the
positive proper length of the curve. Letting $\varepsilon\to0$ gives $S(q,b)<0$. This proves that the radial negative-action
region is exactly the chronological cone. Time reversal proves the past-cone statement. It also excludes an additional
chronological sheet; normal convexity excludes conjugate or multiple joining geodesics.

No distant portion of an interval is lost in these coordinates. Shrink the original normal neighborhood so its normal time
coordinate is temporal. On the scaled cylinder the causal speed $|d\mathbf y/dt|$ is at most, for example, $3/2$, uniformly
for small $\ell$. A curve between the tips has $-1\leq t\leq1$; a first exit through $|\mathbf y|=3$ would already require
the entire available time even from the past tip, with equality excluded by taking the speed bound strictly below $3/2$. Thus
it cannot leave the cylinder. Causal convexity excludes paths leaving the original neighborhood and returning. The only
relevant radial boundaries are the two roots just constructed; metric closeness bounds them near their flat values.

The equation $R_+(t,n)=R_-(t,n)$ has one smooth root $t=T(n)$ close to zero, since at the flat metric its $t$-derivative is
$-2$. Away from a fixed neighborhood of zero the signs are already separated; inside it the derivative stays negative. Thus
the intersection has no unaccounted radial or edge boundary. With $D_G=\sqrt{-\det G}$, its exact volume is

$$
\mathcal F(G)=\int_{S^2}\left[
\int_{-1}^{T(n)}\!dt\int_0^{R_-(t,n)}\!r^2D_G(t,rn)\,dr
+\int_{T(n)}^1\!dt\int_0^{R_+(t,n)}\!r^2D_G(t,rn)\,dr\right]d\Omega.
\tag{13}
$$

The boundaries have four-volume zero; it makes no difference whether the chronological or closed interval is used for this
integral. Rescale each of the two $t$-integrals to $[0,1]$, and put $r=R_\pm z$, $z\in[0,1]$. The integrands and their
parameter derivatives are smooth on fixed compact sets. All derivatives needed here can therefore be taken under these
integrals, with uniform bounded remainders. In particular, $\mathcal F$ is smooth for any smooth finite-parameter family of
nearby metrics and is locally Lipschitz in sufficiently high finite differentiability norms. This proves the needed volume
regularity at the cone tips and at the joining edge, without replacing the edge by its angular average.

We next identify exactly which jets can enter. Along $\gamma(s)=\exp_p(sx)$, use parallel transport to identify vectors with
$T_pM$, and put

$$
A_xv=R(v,x)x,\quad A_{1,x}v=(\nabla_xR)(v,x)x,\quad
A_{2,x}v=(\nabla_x\nabla_xR)(v,x)x.
$$

The Jacobi field with $J(0)=0,J'(0)=v$ represents the differential of the exponential map: $J_v(1)=d\exp_p|_x(v)$, expressed
in the parallel frame. At $s=1$ it is

$$
J_v(1)=\left(I-\frac{A_x}{6}-\frac{A_{1,x}}{12}
                  -\frac{A_{2,x}}{40}+\frac{A_x^2}{120}\right)v
                  +O(|x|^5)|v|.
\tag{14}
$$

Indeed, in the parallel frame its equation has coefficient $A_x+sA_{1,x}+s^2A_{2,x}/2+O(|x|^5)$. Successively equating powers
of $s$ in $J''+AJ=0$ gives $-s^3A_x/6$, $-s^4A_{1,x}/12$, $-s^5A_{2,x}/40+s^5A_x^2/120$. The integral equation for this ODE
bounds the omitted terms uniformly. Taking inner products of (14) gives

$$
g_x(v,w)=\eta(v,w)-\frac13\eta(v,A_xw)-\frac16\eta(v,A_{1,x}w)
-\frac1{20}\eta(v,A_{2,x}w)+\frac2{45}\eta(v,A_x^2w)
+O(|x|^5)|v||w|.
\tag{15}
$$

The operators are self-adjoint for $\eta$, by the curvature symmetries. This also derives the normal-coordinate fourth-jet
formula rather than assuming a source expansion.

Consequently

$$
G_\ell=\eta+\ell^2h_2+\ell^3h_3+\ell^4h_4+O(\ell^5),
\tag{16}
$$

where $h_2$ is linear in $C(p)$, $h_3$ is linear in $\nabla C(p)$, and $h_4$ is a sum of a linear expression in
$\nabla^2C(p)$ and a quadratic expression in $C(p)$. The remainder statement also holds in the finite differentiability norms
on the scaled cylinder used in (13), because the original metric is smooth.

Taylor expansion of (13), or finite-variable Taylor expansion along the polynomial metric family in (16), now gives

$$
\begin{aligned}
\mathcal F(G_\ell)&=\mathcal F(\eta)+\ell^2F_2+\ell^3F_3+\ell^4F_4+O(\ell^5),\\
F_2&=D\mathcal F_\eta[h_2],\quad F_3=D\mathcal F_\eta[h_3],\\
F_4&=D\mathcal F_\eta[h_4]+\tfrac12D^2\mathcal F_\eta[h_2,h_2].
\end{aligned}
\tag{17}
$$

The derivative notation is just the linear and bilinear derivatives at the flat metric, whose existence was established
above. Thus there is no additional coefficient of order four from a higher metric jet, a nonsmooth tip, or an omitted
moving-boundary term. Every such domain contribution is already differentiated in (13).

All these linear and polynomial expressions are universal: (13) is the same functional in every midpoint frame, and (14) is
the same polynomial in the curvature jets in every spacetime. They are invariant under the entire spatial orthogonal group
fixing $e_0$, including reflections. Further, $G_{-\ell}(y)=G_\ell(-y)$; the change $y\mapsto-y$ interchanges the two tips
and preserves the volume of their interval. Hence $\mathcal F(G_\ell)$ is a smooth even function of $\ell$. Its odd Taylor
coefficients vanish, and after the fourth coefficient its remainder is $O(\ell^6)$. Finally $\mathcal F(\eta)=2\pi/3$, by
integrating $4\pi(1-|t|)^3/3$ from $-1$ to 1. Multiplying by $\ell^4$ gives $V_0=2\pi\ell^4/3=\pi\tau^4/24$.

## H.3.3 Eliminating Derivative Scalars and Proving Exhaustiveness of the Two Squared Norms {#sec-ou-apph-diamond-invariants}

The reduction in this section is a proof of exhaustiveness; no universal Weyl-square ansatz is a premise. In the notation

$$
E_{ij;\alpha\beta}=(\nabla_\alpha\nabla_\beta C)_{i0j0},\qquad
B_{ij;\alpha\beta}=\tfrac12\epsilon_{jkl}(\nabla_\alpha\nabla_\beta C)_{i0kl},
\tag{18}
$$

the semicolon means covariant differentiation of $C$ before taking frame components. It does not differentiate an observer
field. For each fixed derivative-index list these tensors retain the symmetric trace-free algebra in their $i,j$ slots. The
formulas (5)--(6) apply to those curvature slots as well.

We need only elementary low-rank invariant tensors. An orthogonally invariant rank-two tensor in three dimensions is a
multiple of $\delta_{ij}$: diagonal sign changes remove off-diagonal entries, and axis permutations equate the diagonal
entries. The only rotation-invariant rank-three tensor is a multiple of $\epsilon_{ijk}$. To check this, half-turns about
each coordinate axis force each of the three indices to occur once, and proper rotations interchanging two axes, while
reversing the third, force the alternating signs. An ordinary rank-three tensor has no invariant under all of $O(3)$. Finally
an $O(3)$-invariant rank-four tensor is $a\delta_{ij}\delta_{kl}+b\delta_{ik}\delta_{jl}+c\delta_{il}\delta_{jk}$.
Reflections allow only the patterns $iiii,iijj,ijij,ijji$; axis permutations identify the respective values. A rotation in
the $i,j$ plane equates the $iiii$ value to the sum of the other three values. This proves the asserted list.

For a linear scalar in $C$, the electric trace is zero and the magnetic term is excluded by reflection. A linear scalar in
$\nabla C$ decomposes into $E_{ij;0}, E_{ij;k},B_{ij;0},B_{ij;k}$. The first has zero trace. The second and third are
excluded by spatial inversion. The only possible contraction of the last is with $\epsilon_{ijk}$, which vanishes because the
first two indices are symmetric. This proves $F_2=F_3=0$ in (17), also directly accounting for the lower-order terms.

For a linear scalar in $\nabla^2C$, separate its two derivative indices into time and spatial indices. The electric term with
two time derivatives has zero trace, and the electric terms with one spatial derivative are odd under inversion. With two
spatial derivatives, the rank-four list leaves only the trace, which is zero, and

$$
S_1=\sum_{i,j}(\nabla_i\nabla_j C)_{0i0j},\qquad
S_2=\sum_{i,j}(\nabla_j\nabla_i C)_{0i0j}.
\tag{19}
$$

For magnetic terms, zero or two spatial derivative indices are excluded by inversion (the magnetic tensor is a pseudotensor).
With one spatial derivative, the only invariant coefficient is $\epsilon_{ijk}$, again annihilating the symmetric curvature
slots. This covers all derivative components, including both orders of mixed derivatives.

Both scalars in (19) vanish with their displayed orders. Contracting the differential Bianchi identity gives
$\nabla^dC_{abcd}=0$ in a Ricci-flat neighborhood; equivalently it is the difference of covariant derivatives of the Ricci
tensor. Pair symmetries give $\nabla^bC_{abcd}=0$ as well. Differentiating these identically zero tensors, with the metric
covariantly constant, gives respectively

$$
\nabla^b\nabla^d C_{abcd}=0,\qquad
\nabla^d\nabla^b C_{abcd}=0.
\tag{20}
$$

Contract with $u^au^c$. Replacing either raised derivative-index contraction by its spatial projection changes nothing: the
extra term puts a second $u$ into the same antisymmetric curvature pair. Thus these contractions are exactly $S_1,S_2$. There
is no commuting of derivatives here. In particular the contracted commutator is zero because each ordered contraction is
separately zero; no unaccounted curvature-square term is discarded by an illicit commutation.

It follows from (17) that the fourth coefficient is a homogeneous quadratic polynomial in the single pointwise Weyl tensor.
By (5)--(6) it is a quadratic polynomial in the two symmetric trace-free matrices $E,B$. Under spatial inversion $E$ is
unchanged and $B$ changes sign, so the mixed $E,B$ part is zero. Each of the two remaining quadratic polynomials is a
multiple of its squared norm. To verify the latter assertion without a representation-theoretic assumption, orthogonally
diagonalize the relevant real symmetric matrix. The invariant quadratic polynomial on its eigenvalues is a symmetric
quadratic polynomial, hence a combination of $\sum_i\lambda_i^2$ and $(\sum_i\lambda_i)^2$. Its trace is zero, so just the
first term remains. Every matrix is orthogonally diagonalizable, proving the assertion on the whole space.

We have therefore established the existence of universal real constants $c_E,c_B$, with no remaining derivative or parity
term, such that for every interval (2)

$$
\frac{V(\tau)}{V_0(\tau)}
=1+\tau^4(c_EE^2+c_BB^2)+O(\tau^6).
\tag{21}
$$

The constants will now be determined from exact geometries. Universality and the preceding exhaustive reduction, rather than
the number of examples, justify that determination.

## H.3.4 The Exact Axial Plane Wave and Its Quartic Coefficient {#sec-ou-apph-diamond-plane-wave}

Use Brinkmann coordinates $(U,V,X,Y)$ and the metric

$$
g=-2\,dU\,dV+dX^2+dY^2+\kappa(X^2-Y^2)\,dU^2,\qquad \kappa>0,
\tag{22}
$$

with $\omega=\sqrt\kappa$. The determinant is $-1$. The nonzero Christoffel coefficients are $\Gamma^X_{UU}=-\kappa X$,
$\Gamma^Y_{UU}=\kappa Y$, together with $\Gamma^V_{UX}=-\kappa X$, $\Gamma^V_{UY}=\kappa Y$ and their symmetric partners.
They give $R_{UXUX}=-\kappa$, $R_{UYUY}=\kappa$, with no other independent curvature components. Thus
$\operatorname{Ric}_{UU}=-\kappa+\kappa=0$, the other Ricci components vanish, and $C=R$.

The axis is the unit geodesic $U=V=\sigma/\sqrt2, X=Y=0$. Translate its past tip to $(0,0,0,0)$ and its future tip to
$(L_{\mathrm w},L_{\mathrm w},0,0)$, where

$$
L_{\mathrm w}=\tau/\sqrt2.
\tag{23}
$$

At the midpoint use $e_0=(\partial_U+\partial_V)/\sqrt2$, $e_3=(\partial_V-\partial_U)/\sqrt2$,
$e_1=\partial_X,e_2=\partial_Y$. Direct substitution in (3) gives

$$
E=\operatorname{diag}(-\kappa/2,\kappa/2,0),\qquad
B_{12}=B_{21}=-\kappa/2,
\quad B_{ij}=0\text{ otherwise},\qquad E^2=B^2=\kappa^2/2.
\tag{24}
$$

Here is a direct causal-domain calculation, including its weights. The vector $\partial_V$ is future null, and
$g(\partial_V,\dot\gamma)=-\dot U<0$ for a future timelike tangent. Such a curve therefore has strictly increasing $U$.
Parameterized by $U$, its metric inequality is

$$
V'>\tfrac12\bigl(X'^2+Y'^2+\kappa(X^2-Y^2)\bigr).
\tag{25}
$$

For length $s\in(0,L_{\mathrm w})$, the least transverse action from $0$ to $(X,Y)$ is

$$
\tfrac12\left[\omega\coth(\omega s)X^2+\omega\cot(\omega s)Y^2\right].
\tag{26}
$$

The minimizing paths are $X(a)=X\sinh(\omega a)/\sinh(\omega s)$ and $Y(a)=Y\sin(\omega a)/\sin(\omega s)$. Their Euler
equations are $X''=\kappa X,Y''=-\kappa Y$; integration by parts evaluates the action as half the endpoint value $XX'+YY'$.
Their second variation is positive when $\omega s<\pi$. In detail, for a zero-endpoint variation $\eta$,
$\int\eta'^2\geq(\pi/s)^2\int\eta^2$; this inequality follows by writing $\eta=\sin(\pi a/s)q$, integrating by parts, and
then extending by approximation from smooth functions. Hence $\int(\eta'^2-\kappa\eta^2)>0$ for a nonzero variation; the
hyperbolic-direction variation is positive as well. This proves the minimum, not just stationarity.

Assume $0<\omega L_{\mathrm w}<\pi$. Integrating (25), and assigning any positive surplus in $V$ to a strictly timelike lift
of the minimizing path, proves that (26) gives the exact chronological inequality. Apply it also to the remaining interval
$L_{\mathrm w}-s$. At fixed $U=s$, the allowed $V$-width is

$$
\left(L_{\mathrm w}-\tfrac12\mathbf X^TK_s\mathbf X\right)_+,
\quad
K_s=\operatorname{diag}\left(
\frac{\omega\sinh(\omega L_{\mathrm w})}{\sinh(\omega s)\sinh(\omega(L_{\mathrm w}-s))},
\frac{\omega\sin(\omega L_{\mathrm w})}{\sin(\omega s)\sin(\omega(L_{\mathrm w}-s))}\right).
\tag{27}
$$

Both eigenvalues are positive. Integrating this width over its transverse ellipse by $\mathbf z=K_s^{1/2}\mathbf X$ gives
$\pi L_{\mathrm w}^2/\sqrt{\det K_s}$. Since the spacetime density is 1, this is the exact three-dimensional slice measure to
integrate in $s$.

Define the analytic function near zero

$$
F(z)=\sqrt{\left(\frac{\sin z}{z}\right)\left(\frac{\sinh z}{z}\right)},\quad F(0)=1,
\qquad F(z)=1-z^4/180+O(z^8).
\tag{28}
$$

The positive square root is used on $[0,\omega L_{\mathrm w}]$. The addition formulas in (27) give the exact slice measure

$$
\pi L_{\mathrm w}s(L_{\mathrm w}-s)\,\frac{F(\omega s)F(\omega(L_{\mathrm w}-s))}{F(\omega L_{\mathrm w})}.
\tag{29}
$$

After putting $s=L_{\mathrm w}z$, the Taylor remainder in (28) is uniform for $z\in[0,1]$, including the limiting zero-width
endpoint slices. Thus

$$
\frac{F(\omega s)F(\omega(L_{\mathrm w}-s))}{F(\omega L_{\mathrm w})}
=1+\frac{\kappa^2}{180}\bigl[L_{\mathrm w}^4-s^4-(L_{\mathrm w}-s)^4\bigr]+O(\kappa^4L_{\mathrm w}^8).
\tag{30}
$$

The flat slice weight is $z(1-z)$. Its total integral is $1/6$, and $\int_0^1z^5(1-z)dz=1/42$. Therefore the weighted mean of
$1-z^4-(1-z)^4$ is $5/7$. Integrating (29) proves

$$
V_0=\pi L_{\mathrm w}^4/6=\pi\tau^4/24,\qquad
\frac{V}{V_0}=1+\frac{\kappa^2L_{\mathrm w}^4}{252}+O(\kappa^4L_{\mathrm w}^8)
=1+\frac{\tau^4E^2}{504}+O(\tau^8).
\tag{31}
$$

The last error is for fixed $\kappa$. The case $\kappa=0$ is exactly flat. In (26), $\omega\coth(\omega s)$ and
$\omega\cot(\omega s)$ both tend to $1/s$, by the Taylor series of sine and hyperbolic sine; (28)--(29) already use their
normalized continuous extensions. A negative profile interchanges $X,Y$, so it adds no distinct normalization. Sufficiently
small tips lie in the neighborhood of (2), well before the conjugate value $\omega L_{\mathrm w}=\pi$. Equations (26)--(29)
also agree with the constant-profile specialization of the Jacobi and world-function formulas in Harte and Drivas (2012, Eqs.
(3.41), (3.90)--(3.93)); their derivation here verifies the particular chronology and integration used.

Since $E^2=B^2\neq0$ in (24), (21) and (31) imply

$$
c_E+c_B=1/504.
\tag{32}
$$

## H.3.5 A Turning-Point Schwarzschild Interval: The Complete Optical-Ball Calculation {#sec-ou-apph-diamond-schwarzschild}

Take $M>0$, $r>2M$, and

$$
g=-f\,dt^2+f^{-1}dr^2+r^2d\Omega^2,
\qquad f(r)=1-2M/r.
\tag{33}
$$

An orthonormal coframe $(\theta^0,\theta^1,\theta^2,\theta^3)$ is $\sqrt f\,dt,dr/\sqrt f,r\,d\theta,r\sin\theta\,d\phi$. Its
independent Riemann components are

$$
\begin{gathered}
R_{1010}=f''/2=-2M/r^3,\quad
R_{2020}=R_{3030}=f'/(2r)=M/r^3,\\
R_{1212}=R_{1313}=-f'/(2r)=-M/r^3,\quad
R_{2323}=(1-f)/r^2=2M/r^3,
\end{gathered}
\tag{34}
$$

with mixed electric-magnetic components zero. Here is a connection check. Put $\alpha=f'/(2\sqrt f)$, $\beta=\sqrt f/r$,
$\chi=\cot\theta/r$. The coframe derivatives are $d\theta^0=-\alpha\theta^0\wedge\theta^1$,
$d\theta^2=\beta\theta^1\wedge\theta^2$, and $d\theta^3=\beta\theta^1\wedge\theta^3+\chi\theta^2\wedge\theta^3$. The
torsion-free connection has $\omega^0{}_1=\alpha\theta^0$, $\omega^1{}_0=\alpha\theta^0$, $\omega^2{}_1=\beta\theta^2$,
$\omega^3{}_1=\beta\theta^3$, $\omega^3{}_2=\chi\theta^3$, with spatial partners given by antisymmetry. Its curvature
two-forms $d\omega+\omega\wedge\omega$ give (34): in particular $\sqrt f\,\partial_r\alpha+\alpha^2=f''/2$ and $\sqrt
f\,\partial_r\beta+\beta^2=f'/(2r)$. Writing $q=M/r^3$, the diagonal Ricci contractions are $-2q+q+q$, $2q-q-q$, and twice
$-q-q+2q$; all are zero, as are the off-diagonal contractions. Thus $\operatorname{Ric}=0$ and $C=R$.

Choose a radial unit timelike geodesic with $r(0)=R>2M$, $r'(0)=0,t(0)=0$, where a prime on the geodesic denotes proper-time
differentiation in $\sigma$. Put $a=\tau/2$, $F=f(R)>0$. The Killing energy is $e=\sqrt F$, and normalization and the radial
geodesic equation give

$$
\frac{dt}{d\sigma}=\frac{\sqrt F}{f(r)},\qquad
\left(\frac{dr}{d\sigma}\right)^2=F-f(r),\qquad
\frac{d^2r}{d\sigma^2}=-M/r^2.
\tag{35}
$$

The last equation follows directly from the geodesic equation even at the turning point; it does not divide by $r'$.
Uniqueness makes $r$ even and $t$ odd. Thus the two tips at $\sigma=\pm a$ have the same spatial position $r_e=r(a)$, with
times $\pm h$, $h=t(a)$. Taylor differentiation in (35) gives

$$
r(\sigma)=R+r_2\sigma^2+r_4\sigma^4+O(\sigma^6),\quad
r_2=-\frac{M}{2R^2},\quad r_4=-\frac{M^2}{12R^5}.
\tag{36}
$$

In terms of full duration this is precisely $r_e=R-M\tau^2/(8R^2)-M^2\tau^4/(192R^5)+O(\tau^6)$.

The optical metric and its volume weight are

$$
\gamma=f^{-2}dr^2+f^{-1}r^2d\Omega^2,\qquad
g=f(-dt^2+\gamma),\qquad d\operatorname{Vol}_g=f^2dt\,d\operatorname{Vol}_\gamma.
\tag{37}
$$

A curve is timelike exactly when its optical spatial speed is less than 1. Within a sufficiently small strongly convex
optical ball centered at the shared tip position $z_e$, this proves

$$
I^+(-h,z_e)\cap I^-(h,z_e)
=\{(t,z):d_\gamma(z,z_e)<h-|t|\}.
\tag{38}
$$

Necessity follows by integrating the speed bound. For sufficiency traverse the minimizing optical geodesic with constant
speed strictly less than 1 during the available time. Local causal convexity prevents an exterior shortcut. With
$W_{z_e}(s)=\int_{B_\gamma(z_e,s)}f^2d\operatorname{Vol}_\gamma$, Fubini's theorem consequently gives the exact identity

$$
V=2\int_0^hW_{z_e}(s)\,ds.
\tag{39}
$$

The tips in (38) move with $a$, according to (36); keeping their radius fixed instead would change the calculation.

We derive the weighted ball coefficients in (39). Set $d\rho=dr/f$, $A(\rho)=r/\sqrt f$. Then
$\gamma=d\rho^2+A(\rho)^2d\Omega^2$. Let $m\in[-1,1]$ denote the instantaneous radial direction cosine of a unit optical
geodesic; its initial value parametrizes the direction average. Along that geodesic

$$
\mathcal D=m f\partial_r+(1-m^2)b\partial_m,
\quad b=\frac{A'}A=\frac fr-\frac{f'}2=\frac{r-3M}{r^2}.
\tag{40}
$$

Here $A'$ is a $\rho$-derivative, whereas $f'$ in (40) is a radial derivative. The formula follows from $dr/ds=fm$ and
$dm/ds=(1-m^2)A'/A$, the radial warped-product geodesic equation.

The radial and tangential sectional curvatures of $\gamma$ are respectively

$$
K=-(f\partial_rb+b^2)=-\frac{M(2r-3M)}{r^4},\qquad
T=\frac f{r^2}-b^2=\frac{M(4r-9M)}{r^4}.
\tag{41}
$$

These follow by differentiating the warped coframe $d\rho,A\,d\theta,A\sin\theta\,d\phi$: they are $-A''/A$ and
$(1-A'^2)/A^2$. The curvature endomorphism on the two-dimensional plane perpendicular to a unit direction of radial cosine
$m$ has eigenvalues $K$ and $Km^2+T(1-m^2)$. Therefore put

$$
P=K+Km^2+T(1-m^2),\qquad Q=K^2+[Km^2+T(1-m^2)]^2.
\tag{42}
$$

Here $P=\operatorname{Ric}_\gamma(v,v)$, and $Q$ is the trace of the square of its screen curvature endomorphism; no
derivative of its eigenvectors is needed in these traces.

In a parallel orthonormal screen, let $J(s)$ solve the radial Jacobi equation with $J(0)=0,J'(0)=I$. Expanding exactly as in
(14) and taking its determinant gives

$$
\frac{\det J(s)}{s^2}
=1-\frac{P}{6}s^2-\frac{\mathcal DP}{12}s^3
+\left(-\frac{\mathcal D^2P}{40}-\frac Q{180}+\frac{P^2}{72}\right)s^4+O(s^5).
\tag{43}
$$

For example, the coefficient $-Q/180$ is $1/120-1/72$ from the linear fourth-order Jacobi term and the quadratic determinant
term. This verifies the coefficient that is easy to confuse with a screen-area or a spacetime-volume coefficient.

Let $w=f^2$. Multiplying (43) by $w$ along the geodesic, with its ordinary Taylor coefficients $\mathcal D^kw/k!$, and
averaging directions gives

$$
\begin{aligned}
j_2&=\left\langle\tfrac12\mathcal D^2w-\tfrac16wP\right\rangle,\\
j_4&=\left\langle\tfrac1{24}\mathcal D^4w-\tfrac1{12}(\mathcal D^2w)P
-\tfrac1{12}(\mathcal Dw)(\mathcal DP)\right.\\
&\hspace{27mm}\left.{}+w\left(-\tfrac1{40}\mathcal D^2P-\tfrac1{180}Q+\tfrac1{72}P^2\right)\right\rangle.
\end{aligned}
\tag{44}
$$

Here averaging a function of $m$ is $\frac12\int_{-1}^1dm$, so $\langle m^{2j}\rangle=1/(2j+1)$. These are angular averages
at the center of the ball, not along its boundary.

The following algebra makes the evaluation of (44) reproducible in the text. At a generic center radius $r$, set $x=M/r$,
keep $f=1-2x$, and use the common factor $M^2f^2/(450r^6)$ in the right column:

| Term in $j_4$ | Its angular average divided by $M^2f^2/(450r^6)$ |
| --- | --- |
| $\mathcal D^4w/24$ | $40(105x^2-74x+12)$ |
| $-(\mathcal D^2w)P/12$ | $-40(39x^2-34x+6)$ |
| $-(\mathcal Dw)(\mathcal DP)/12$ | $-480xf$ |
| $-w\mathcal D^2P/40$ | $108f^2$ |
| $-wQ/180$ | $-(117x^2-112x+28)$ |
| $wP^2/72$ | $5(21x^2-16x+4)$ |

Every entry follows by the differential operator (40), the two polynomials in $m^2$ in (42), and
$\langle1,m^2,m^4\rangle=(1,1/3,1/5)$. Their sum is $20(201x^2-124x+17)$. The same substitution in the first line of (44)
gives

$$
j_2(r)=\frac{5M^2f^2}{3r^4},\qquad
j_4(r)=\frac{2M^2f^2}{45r^6}(201x^2-124x+17).
\tag{45}
$$

For explicit intermediate checks, (40)--(42) give $\mathcal Dw=4Mmf^2/r^2$,

$$
P=\frac{2M}{r^3}\bigl(1-3x-3fm^2\bigr),\qquad
\mathcal D^2w=\frac{4Mf^2}{r^3}\bigl(1-3x+(-3+11x)m^2\bigr).
$$

Thus $\langle\mathcal D^2w/2\rangle=4M^2f^2/(3r^4)$ and $-\langle wP/6\rangle=M^2f^2/(3r^4)$, proving the first expression in
(45) directly. These displayed formulas and the table are algebraic identities, not numerical estimates.

Odd radial Taylor coefficients integrate to zero: reversing the initial unit direction changes their sign. Smoothness on the
compact sphere bounds the next terms uniformly. Integrating the radial powers and then (39) therefore yields, with all
quantities in this display evaluated at $r_e$,

$$
\begin{aligned}
W(s)&=4\pi\left(\frac{w s^3}{3}+\frac{j_2s^5}{5}+\frac{j_4s^7}{7}+O(s^9)\right),\\
V&=\frac{2\pi}{3}w h^4+\frac{4\pi}{15}j_2h^6+\frac\pi7j_4h^8+O(h^{10}).
\end{aligned}
\tag{46}
$$

The error bounds can be chosen uniformly as $r_e\to R>2M$. In particular the powers $1/3,1/5,1/7$ and the subsequent time
integration are essential to the normalization.

It remains to convert both the time and the moving center to the fixed full proper duration. Define

$$
v=f'(R)r_2=-\frac{M^2}{R^4},\qquad
z=f'(R)r_4+\tfrac12f''(R)r_2^2=-\frac{2M^3}{3R^7}.
\tag{47}
$$

Then (35)--(36) give

$$
f(r(\sigma))=F+v\sigma^2+z\sigma^4+O(\sigma^6),\quad
h=\frac a{\sqrt F}\left[1-\frac v{3F}a^2+
\frac15\left(\frac{v^2}{F^2}-\frac zF\right)a^4+O(a^6)\right].
\tag{48}
$$

Since $V_0=2\pi a^4/3$, substitution in (46) gives a quadratic relative coefficient

$$
\frac{2v}{3F}+\frac{2j_2(R)}{5F^3}=0,
\tag{49}
$$

and a quartic relative coefficient in $a$ equal to

$$
K_4=-\frac{v^2}{5F^2}+\frac{6z}{5F}
+\frac25\left(\frac{j_2'(R)r_2}{F^3}-\frac{2v j_2(R)}{F^4}\right)
+\frac{3j_4(R)}{14F^4}.
\tag{50}
$$

The derivative on $j_2$ in (50) is a radial derivative. This term implements the shift of the ball center; dropping it is not
allowed.

For an explicit cancellation check put $x=M/R$, $F=1-2x$, and divide (50) by $M^2/R^6$. Its three contributions (the first
two terms together, the parenthesis, and the final term) are

$$
-\frac{x^2}{5F^2}-\frac{4x}{5F},\qquad
\frac{4x}{3F},\qquad
\frac{201x^2-124x+17}{105F^2}.
$$

Their sum has numerator $-21x^2+56xF+201x^2-124x+17=17F^2$, over $105F^2$. Hence

$$
\frac V{V_0}=1+\frac{17M^2}{105R^6}a^4+O(a^6)
=1+\frac{17M^2}{1680R^6}\tau^4+O(\tau^6).
\tag{51}
$$

At the midpoint turning point, $u=f(R)^{-1/2}\partial_t$. Thus (34) is exactly the required comoving frame, with

$$
B^2=0,\qquad E^2=6M^2/R^6.
\tag{52}
$$

Equations (21), (51), and (52) prove $c_E=17/10080$. When $M=0$, all quantities $j_2,j_4,v,z$ vanish, $h=a$, and (39) is the
exact Minkowski integral. For fixed $M>0,R>2M$, sufficiently small $a$ keeps both the geodesic and the optical balls away
from the horizon and their cut loci. No horizon or large-duration limit is taken. Berthiere, Gibbons and Solodukhin (2015,
sections 4 and 5.1.3, especially Eqs. (5.14)--(5.15)) supply the relevant optical and radial-geodesic setup; the small-ball
expansion and quartic arithmetic have been derived here, rather than inferred from their large-diamond comparison
inequalities.

## H.3.6 Completing the General Expansion and Its Zero Cases {#sec-ou-apph-diamond-remainder}

Combining the now proved $c_E=17/10080$ with (32) gives

$$
c_B=\frac1{504}-\frac{17}{10080}=\frac1{3360}.
\tag{53}
$$

Substitution in the exhaustive local expansion (21) proves (1)--(4). The smooth even rescaled-volume argument gives the
stated $O(\tau^6)$ relative remainder, or $O(\tau^{10})$ in the absolute four-volume. In particular the remainder divided by
$\tau^4$ tends to zero in (4).

Both constants are strictly positive, and both norms are sums of real squares. Thus $L=0$ implies $E=B=0$, which by (5)--(6)
is equivalent to $C(p)=0$; the converse follows from (4). If $C(p)\neq0$, (1) also gives $V(\tau)>V_0(\tau)$ for all
sufficiently small positive $\tau$, since a fixed positive quartic coefficient dominates its $O(\tau^6)$ remainder. If the
curvature vanishes throughout a normal neighborhood, the Jacobi equation along every radial geodesic gives $J_v(s)=sv$. Hence
its normal-coordinate metric is exactly $\eta$, and (13) is the exact flat integral. Pointwise vanishing is weaker: the
smooth vacuum wave with profile $U(X^2-Y^2)dU^2$ has $R_{UXUX}=-U,R_{UYUY}=U$, so its Weyl tensor vanishes at $U=0$ and is
nonzero nearby. The same transverse trace calculation as for (22) proves its Ricci tensor is zero. This verifies that the
zero-leading-coefficient case cannot be promoted to local flatness.

## H.3.7 Literal Source Comparison and the Two Displayed-Formula Discrepancies {#sec-ou-apph-diamond-wang-comparison}

Wang (2019, v2, section III) defines ACD with tips at affine parameters $-\ell,\ell$, with unit tangent $U$ at the midpoint.
In midpoint normal coordinates the tips are $(\pm\ell,0,0,0)$. This is exactly (2) with $\ell=\tau/2$, and section VI
concerns the spacetime $d$-volume, rather than a maximal spatial volume. The fixed-size case sets his size ambiguity to zero.
The small normal neighborhood and Ricci-flat assumptions match those used above.

Here is his Eq. (79), transcribed literally from the arXiv v2 main-paper TeX, with only typographical $l$ changed to $\ell$:

$$
V^{(d)}=\frac{2\Omega_{d-2}\ell^d}{d(d-1)}
+\Omega_{d-2}\ell^{d+4}
\frac{(7d^3+58d^2+146d+108)E^2+6(d+2)(d+6)H^2-3(d+2)D^2/2}
{90(d-1)(d+1)(d+2)(d+3)(d+4)}+O(\ell^{d+5}).
\tag{54}
$$

The tensors in this quote have exactly the definitions preceding (7). Only after establishing those definitions and
identities do we put $d=4$, $\Omega_2=4\pi$, $\ell=\tau/2$, $H^2=2B^2$, and $D^2=4E^2$. The numerator before these norm
substitutions is $2068E^2+360H^2-9D^2$, its denominator is $453600$, and the flat term is $\Omega_2\ell^4/6$. Therefore (54)
asserts

$$
\left(\frac V{V_0}\right)_{(79)}
=1+\tau^4\left(\frac{127}{75600}E^2+\frac1{1680}B^2\right)+O(\tau^5).
\tag{55}
$$

Its electric coefficient is below (1) by $1/151200$; its magnetic coefficient is twice (1)'s. Its sum exceeds (32) by
$11/37800$. Equations (22)--(31), or separately (33)--(52), are counterexamples to the universally quantified expansion (54)
under its matched ACD hypotheses. For $\kappa>0$, (55) would give coefficient $(127/75600+1/1680)E^2$, whereas (31) gives
$E^2/504\neq(127/75600+1/1680)E^2$. For $M>0$, (55) would give $127E^2/75600$, whereas (51)--(52) give $17E^2/10080$. The
discrepancy is at the leading vacuum order, and cannot be absorbed into the quoted remainder, a frame change, or a
half-duration conversion.

The source algebra can be checked more closely without interpreting any clipped Appendix C formula. First, the exact
fourth-order normal-coordinate volume density follows already from (14). The determinant of the exponential differential is

$$
\sqrt{-g(x)}=1-\frac1{180}\operatorname{tr}(A_x^2)+O(|x|^5)
\quad\text{in a vacuum neighborhood}.
\tag{56}
$$

The pulled-back metric is $J(1)^T\eta J(1)$, and $\det J(1)>0$ near the origin, so its density is $\det J(1)$. Indeed
$\operatorname{tr}A_x=\operatorname{Ric}(x,x)=0$, and the corresponding traces of $A_{1,x},A_{2,x}$ are zero; the remaining
coefficient is $1/120-1/72=-1/180$. This is Wang's unexpanded Eq. (76).

The Lorentz signs in expanding that trace can be audited explicitly. Put $x=te_0+rn$, $e=n^TEn$, $v=En$, let $N$ denote the
antisymmetric matrix $Nz=n\times z$, and define

$$
T=E+eI-nv^T-vn^T,\qquad K=NB-BN.
\tag{57}
$$

For $S_{ab}=C_{a\mu b\nu}x^\mu x^\nu$, equations (5)--(6) give

$$
S_{00}=r^2e,\quad S_{0i}=-tr\,v_i-r^2(NBn)_i,\quad
(S_{ij})=t^2E+trK+r^2T.
\tag{58}
$$

The trace in (56) is $S_{ab}S^{ab}=S_{00}^2-2\sum_iS_{0i}^2+\sum_{ij}S_{ij}^2$. Thus its electric contribution at mixed order
$r^2t^2$ is

$$
2E_{ab}D_{aibj}n_i n_j-2E_{ik}E_{kj}n_i n_j.
\tag{59}
$$

Wang's expanded Eq. (77) prints instead $\bigl(2E^{lk}D_{likj}+4H^l{}_i{}^kH_{(l|j|k)}+2E_{ik}E^k{}_j\bigr)n^in^j r^2t^2$.
Its displayed $+2E_{ik}E^k{}_j$ has the opposite sign to (59). The minus sign in (59) is the raising of a single time index
in each $S_{0i}$, not a choice of Weyl convention.

For an integrated check, (8), (57), and (58) give

$$
\left\langle\operatorname{tr}(A_x^2)\right\rangle
=E^2t^4+H^2r^2t^2+\frac{3E^2-H^2}{5}r^4.
\tag{60}
$$

Here are the contractions behind this formula. They are $\langle|En|^2\rangle=E^2/3$, $\langle e^2\rangle=2E^2/15$,
$E:T=E^2-2|En|^2$, and $T:T=E^2+e^2-2|En|^2$. Also $\langle|n\times Bn|^2\rangle=B^2/5$. Diagonalizing $B$ gives $\langle
K:K\rangle=2B^2=H^2$, since $K_{ij}=N_{ij}(\beta_j-\beta_i)$, $\langle N_{ij}^2\rangle=1/3$, and
$\sum_{i<j}(\beta_i-\beta_j)^2=3B^2$. All cross terms odd in $n$ vanish. These identities show that the electric $r^2t^2$
coefficient averages to zero. The printed sign in (77) adds $4E^2/3$ to it.

The density contribution is integrated over the flat cones, because its first deviation is already fourth order. The changes
of domain multiply it by at least two further powers of $\ell$. On putting $\ell=1$ in the dimensionless integrals, the three
required moments are

$$
\int_0^1dt\int_0^{1-t}r^2t^4dr=\frac1{840},\quad
\int_0^1dt\int_0^{1-t}r^4t^2dr=\frac1{840},\quad
\int_0^1dt\int_0^{1-t}r^6dr=\frac1{56}.
\tag{61}
$$

For example each follows by integrating the radial power and then the elementary beta integral; the first is
$\frac13\int_0^1t^4(1-t)^3dt=1/840$. Multiplying (60) by $-1/90$, for the two cones, yields the density coefficients per
$\Omega_2\ell^8$

$$
-\frac1{7560}E^2+\frac1{37800}H^2.
\tag{62}
$$

The printed sign in (77) gives instead $-17E^2/113400+H^2/37800$. The difference is exactly $-E^2/56700$ in the absolute
coefficient per $\Omega_2\ell^8$, or $-E^2/151200$ in the full-$\tau$ relative coefficient. This is the entire electric
discrepancy in (55).

Second, the final magnetic factor can be checked by literal integration of the main-paper Eq. (74) and Eq. (77), without
adopting either as a geometric premise. In this paragraph $t=t_{\rm physical}/\ell$ and $r_+=r_{+,\rm physical}/\ell$ are
dimensionless. In dimension four the displayed scaled upper radius is $r_+=(1-t)(1+\ell^2a+\ell^4b)$, $t\in[0,1]$, where

$$
a=E_{nn}/6,\qquad
b=E_{nn}^2/24-(E^2)_{nn}t/45
+(1-t)^2\bigl((E^2)_{nn}+H_i{}^m{}_jH_{lmk}n_in_jn_ln_k-E_{nn}^2\bigr)/90.
\tag{63}
$$

The norms in this paragraph are curvature norms; $(E^2)_{nn}=n^TE^2n$. Inverting (5) shows directly that

$$
\left\langle H_i{}^m{}_jH_{lmk}n_in_jn_ln_k\right\rangle
=\langle|n\times Bn|^2\rangle=B^2/5=H^2/10.
\tag{64}
$$

Consequently $\langle a^2\rangle=E^2/270$, and

$$
\langle b\rangle=E^2/180-E^2t/135
+(1-t)^2(E^2/450+H^2/900).
$$

The unit-density integral $2\int r_+^3dt\,d\Omega/3$ has fourth-order coefficient

$$
2\int_0^1(1-t)^3\langle b+a^2\rangle dt
=\frac1{216}E^2+\frac1{2700}H^2
\tag{65}
$$

per $\Omega_2\ell^8$. The moments are $\int(1-t)^3=1/4$, $\int t(1-t)^3=1/20$, $\int(1-t)^5=1/6$. Thus the displayed radius
and the printed expanded density together give

$$
\left(\frac1{216}-\frac{17}{113400}\right)E^2
+\left(\frac1{2700}+\frac1{37800}\right)H^2
=\frac{127}{28350}E^2+\frac1{2520}H^2.
\tag{66}
$$

Upon division by $V_0$ and conversion to $\tau$, this is $127E^2/75600+B^2/3360$, whose magnetic coefficient is half that in
Eq. (79). Correcting the electric sign as in (62) changes (66) to

$$
\frac{17}{3780}E^2+\frac1{2520}H^2,
\tag{67}
$$

This converts exactly to (1). These are finite symbolic integrations of the unambiguous main TeX. They locate the two
numerical discrepancies at the displayed determinant expansion and at the transition from the displayed ingredients to the
final magnetic coefficient. The general result was established in H.3.2--H.3.6 from the exact interval, so this consistency
of the displayed source ingredients is not an assumption about completeness of an abridged radius formula.

For clarity about the joining edge in this source audit, it cannot contribute an overlooked fourth-order correction. The
leading normal-coordinate action between $\pm\ell e_0$ and $(t,rn)$ is

$$
-(t\mp\ell)^2+r^2-\ell^2r^2E_{nn}/3+O(\ell^5)
\tag{68}
$$

when $t,r=O(\ell)$. To derive its curvature term, integrate the quadratic metric term in (15) along the straight segment:
stationarity of the flat action kills its first path variation, and curvature antisymmetry removes each occurrence of the
segment tangent in the two remaining coordinate slots. Only the tip vector $\pm\ell e_0$ remains, giving the displayed term.
Thus both cones have the same first radial factor $1+\ell^2E_{nn}/6$; their edge time is $O(\ell^4)$ in physical coordinates,
or $O(\ell^3)$ after scaling. Moving a division at zero to this edge changes the two-cone integral by the product of this
width and the difference of the two slice integrands. The latter is $O(\ell^3)$ in scaled coordinates over that width, so the
scaled change is $O(\ell^6)$, beyond the fourth coefficient. Equation (13), independently, already includes this edge
exactly.

## H.3.8 Primary Sources and Bibliography {#sec-ou-apph-diamond-sources}

The derivation above uses the following primary sources only at the identified steps. Wang's conventions, ACD definition and
displayed formulas are checked against arXiv:1904.01034v2: section II, Eq. (1); section III; and section VI, Eqs. (73)--(79).
Equation (54), the printed term quoted beside (59), and (63) use `causaldiamondprd.tex` in that version's source archive.
They are not reconstructions of clipped displays.

That v2 source archive also contains a nineteen-page file, `causaldiamonds.pdf`, titled *The geometry of small causal
diamonds in vacuum*. Its Appendix C is on printed pages 17--19; displays C1--C11 overlap or are clipped, so missing terms
cannot be recovered from those layouts. Its identity with a final publisher supplement has not been verified. Neither that
identity nor any missing display is a correctness premise here. The needed calculations have been completed independently
from the exact interval; the source comparison uses only unambiguous main-paper formulas.

Harte and Drivas support the world-function and constant-profile plane-wave Jacobi formulas. The locations used are printed
pages 2, 9, 10 and 16, especially Eqs. (3.41), (3.90)--(3.93). They are not cited as a proof of the universal coefficient.
For Berthiere, Gibbons and Solodukhin, the locations used are printed pages 14, 15, 22 and 23, sections 4 and 5.1.3,
especially Eqs. (5.14)--(5.15). Their large-diamond inequalities do not replace the small-ball, moving-tip and proper-time
calculation here.

- **Wang (2019).** Jinzhao Wang. *On the geometry of small causal diamonds*. arXiv preprint,
  [arXiv:1904.01034v2](https://arxiv.org/abs/1904.01034v2), 22 August 2019.
  [Fixed v2 source archive](https://arxiv.org/src/1904.01034v2); main-paper file and locators as above.
- **Harte and Drivas (2012).** Abraham I. Harte and Theodore D. Drivas.
  *Caustics and wave propagation in curved spacetimes*. arXiv preprint,
  [arXiv:1202.0540](https://arxiv.org/abs/1202.0540), Eqs. (3.41), (3.90)--(3.93).
- **Berthiere, Gibbons and Solodukhin (2015).** Clément Berthiere, Gary W. Gibbons and Sergey N. Solodukhin.
  *Comparison theorems for causal diamonds*. arXiv preprint,
  [arXiv:1507.03619](https://arxiv.org/abs/1507.03619), sections 4 and 5.1.3, Eqs. (5.14)--(5.15).
