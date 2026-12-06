# E.6.10 Native Comparison Symmetries, Cap Inclusion Order, and Invariant Metrics {#sec-appe-cap-symmetries}

The question is whether the complete native comparison structure and the inclusion order of all its proper round caps have the same symmetries, and what exact metric invariance under either group requires. They have different groups. The native group acts spatially as $SO(4)$; the group of **all abstract inclusion-order automorphisms**, without a regularity hypothesis, is the future-cone-preserving group $O^+(1,4)$ acting on the cap hyperboloid. Among the globally compatible metrics of [E.6.1–E.6.3](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting), native invariance is exactly $h=\omega(a)^2g_0$ with arbitrary smooth positive $\omega$, whereas invariance under every cap-order automorphism is exactly $h=L^2g_0$, with one unique positive constant $L$. Thus the stronger invariance requirement is an additional selection assumption, and it still leaves a positive normalization.

The central issue is the word "abstract." We first reconstruct the underlying sphere and its point action from inclusion alone. We then prove the required sphere-preserving rigidity by elementary affine geometry. No continuity, differentiability, conformality, point action, or extension to a boundary is assumed of the given order bijection. Preserving the chosen open side of each cap controls the signs throughout the argument.

## E.6.10.1 Fixed Objects, Existing Dependencies, and the Exact Result {#sec-appe-cap-symmetry-setting}

We retain the complete native input of [E.6.1](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting): the nonempty structure $(\mathcal N,[-,-,-],\kappa)$ with every reconstruction hypothesis there. Explicitly, its ternary operation obeys

$$
[x,x,z]=z,\qquad [x,z,z]=x,\qquad
[[x,y,z],u,v]=[x,y,[z,u,v]].
\tag{1}
$$

The reading is symmetric and nonnegative, is one exactly on equal pairs, and obeys both transport invariances

$$
\kappa([x,u,v],[y,u,v])=\kappa(x,y),\qquad
\kappa([u,v,x],[u,v,y])=\kappa(x,y).
\tag{2}
$$

Every finite reading Gram matrix is positive semidefinite, and the least real inner-product feature dimension is five. Some $[x,y,z]\ne[z,y,x]$. The reading touches zero: for every $\varepsilon>0$, some pair has reading below $\varepsilon$. For every $\varepsilon>0$, any two points admit a finite chain with successive readings above $1-\varepsilon$. Finally the structure is reading-complete: a sequence whose pairwise readings eventually exceed $1-\varepsilon$, for each $\varepsilon>0$, converges in that same reading sense to a point of $\mathcal N$.

Part 2 of [@thm-ch39-axiom-omega-complete-rank-five-isomorphism], as used in E.6.1, supplies the reconstruction with exactly these hypotheses; we reuse its conclusion here. A chosen representation identifies the whole structure bijectively with

$$
S^3=\{x\in\mathbb H:|x|=1\},\qquad
[x,y,z]=xy^{-1}z,\qquad
\kappa(x,y)=\frac{1+x\cdot y}{2}.
\tag{3}
$$

Here the dot product is the real Euclidean product on $\mathbb H=\mathbb R^4$. Choosing this representation introduces no distinguished physical observer or clock. Completeness in the reconstruction is essential; no assertion about an incomplete rational subgroup is substituted for (3).

Put $\sigma=g_{S^3(1)}$ and $\delta(n,m)=\arccos(n\cdot m)$. The objects of the cap poset $\mathcal P$ are all

$$
C(n,a)=\{x\in S^3:n\cdot x>\cos a\}
       =\{x:\kappa(n,x)>\cos^2(a/2)\},\qquad 0<a<\pi.
\tag{4}
$$

The order is inclusion, including equality. [E.6.1–E.6.2](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curves) establish distinctness of these labels from the cap source and give the inclusion criterion

$$
C(n,a)\subseteq C(m,A)
\quad\Longleftrightarrow\quad
\delta(n,m)\leq A-a.
\tag{5}
$$

The right side implies $a\leq A$. This is the source's cosine criterion converted using strict decrease of cosine on $[0,\pi]$. It applies to every allowed radius, including radii above $\pi/2$.

Thus we identify $\mathcal P$, as a set with order, with the fixed labelled manifold

$$
M=S^3\times(0,\pi),\qquad
\bar g=-da^2+\sigma,\qquad g_0=\sin^{-2}a\,\bar g.
\tag{6}
$$

No relabelling quotient is taken. Empty caps, full caps and the two faces $a=0,\pi$ are excluded.

The [global classification in E.6.1, part 1, and its complete proof in E.6.2–E.6.3](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-cones) is the following dependency, used in its full strength. A smooth time-oriented metric of signature $(-+++)$ on the whole $M$ has its $J^+$, defined by piecewise smooth curves on that entire manifold, equal to (5) if and only if

$$
h=\Omega^2g_0,\qquad \Omega\in C^\infty(M),\quad \Omega>0,
\tag{7}
$$

with the future inherited from increasing $a$. The positive factor is unique, and there are no endpoint, boundedness, symmetry or analyticity requirements. The causal relations include equality, supplied by constant curves. We call precisely these metrics *compatible*. The local Ricci-flat classification remains in E.6.6–E.6.7; it is not a premise of the symmetry argument below.

For explicit signs use $V=\mathbb R\times\mathbb R^4$ with

$$
\eta((t,v),(u,w))=-tu+v\cdot w,\qquad
H=\{X:\eta(X,X)=1\},\qquad
X(n,a)=(-\cot a,n/\sin a).
\tag{8}
$$

As proved in [E.6.4](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature), this is a diffeomorphism $M\to H$, and $X^*\eta=g_0$. Its inverse, for $Y=(t,v)\in H$, is

$$
n=\frac{v}{\sqrt{1+t^2}},\qquad
 a=\arccos\frac{-t}{\sqrt{1+t^2}}\in(0,\pi).
\tag{9}
$$

In particular the entire hyperboloid is used. Define

$$
\begin{aligned}
O^+(1,4)&=\{A\in GL(V):\eta(Au,Av)=\eta(u,v),\ A\mathcal K^+=\mathcal K^+\},\\
\mathcal K^+&=\{(t,v):t\geq |v|\}.
\end{aligned}
\tag{10}
$$

Both determinant signs are allowed. A past null lift of a sphere point will be useful:

$$
\ell(x)=(-1,x),\qquad
\eta(X(n,a),\ell(x))=\frac{n\cdot x-\cos a}{\sin a}.
\tag{11}
$$

The positive side of this last expression is the cap itself.

**Symmetry and invariant-factor classification (`ARGUED`, with the complete written argument below).** Under (1)–(3) and the dependencies just stated:

1. Every native automorphism preserving both the ternary operation and the reading has exactly the form $T_{p,q}(x)=pxq$, $p,q\in S^3$. Two pairs give the same map exactly when they differ by a common sign. Its action on caps is

   $$
   (n,a)\longmapsto (pnq,a).
   \tag{12}
   $$

   The spatial image is exactly $SO(4)$, faithfully parametrized by $(S^3\times(S^3)^{\rm op})/\{(1,1),(-1,-1)\}$. Equivalently the usual direct-product convention is $(p,r):x\mapsto pxr^{-1}$, modulo the same diagonal signs.

2. Every arbitrary order automorphism $F:\mathcal P\to\mathcal P$ is uniquely

   $$
   F=F_A:=X^{-1}\circ A\circ X,\qquad A\in O^+(1,4).
   \tag{13}
   $$

   Conversely every such $A$ gives an order automorphism. Its underlying point action, recovered rather than assumed, is

   $$
   \begin{aligned}
   \alpha_A(x)&=-(A\ell(x))_0>0,\\
   f_A(x)&=\frac{(A\ell(x))_{\rm spatial}}{\alpha_A(x)},\qquad
   f_A(C(n,a))=C_{AX(n,a)}.
   \end{aligned}
   \tag{14}
   $$

   This is a faithful action without a projective sign quotient. The order group has two connected components, distinguished by $\det A=\pm1$. Every member preserves the prescribed future. Its native subgroup consists precisely of $\operatorname{diag}(1,Q)$ with $Q\in SO(4)$.

3. For every compatible metric (7), exact pullback invariance under **all** native automorphisms holds if and only if

   $$
   h=\omega(a)^2g_0,
   \qquad \omega\in C^\infty((0,\pi),(0,\infty)).
   \tag{15}
   $$

   Exact pullback invariance under **all** abstract order automorphisms holds if and only if

   $$
   h=L^2g_0,\qquad L\in(0,\infty).
   \tag{16}
   $$

   The positive function in (15) and positive constant in (16) are unique as metrics on the labelled $M$. All the converses hold globally and preserve the future. No quotient by homothety is involved.

The proof order is: native subset action (E.6.10.2); order detection of containment with a positive margin (E.6.10.3); point reconstruction from arbitrary bijections (E.6.10.4); elementary sphere rigidity and its Lorentz realization (E.6.10.5); global action, signs and components (E.6.10.6); exact metric invariance (E.6.10.7). E.6.10.8 states the resulting selection assumption and its physical scope.

## E.6.10.2 The Complete Native Action {#sec-appe-cap-native-action}

The bilateral classification and common-sign uniqueness are already given in the ["Consequences: manifold, dimension, and differentiability" paragraph of §39.1.2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2). Apply its `preserves_iff_exists_mul_mul` theorem to the quaternion model itself, with its identity representation as $u$ and a native self-map as $v$. Its two preservation hypotheses are exactly preservation of the ternary operation and of the literal reading in (3). It gives $v(x)=pxq$. Conversely these maps preserve both: the reading is preserved by the orthogonal left and right multiplications, and

$$
(pxq)(pyq)^{-1}(pzq)=p(xy^{-1}z)q.
\tag{17}
$$

They are bijective, with inverse $T_{p^{-1},q^{-1}}$. The same paragraph's `mul_mul_eq_mul_mul_iff`, whose domain here is the entire unit-quaternion sphere, proves the common-sign uniqueness. This reuses the bilateral classification on the whole model; it does not restrict it to a selected gate set.

For the group convention, composition is

$$
T_{p,q}\circ T_{r,s}=T_{pr,sq}.
\tag{18}
$$

Thus the second parameter has opposite multiplication. Replacing $q$ by $r^{-1}$ gives the ordinary product convention in part 1 of the classification. Common signs in the *parameters* give the same map; points $x$ and $-x$ of the native sphere are not identified. Indeed $\kappa(x,-y)=1-\kappa(x,y)$, so independent point signs would change the native datum.

For clarity, the identification of the spatial image with $SO(4)$ follows by a short linear argument. The real-linear extension of $T_{p,q}$ preserves norms, hence is orthogonal. Its determinant is $+1$: it varies continuously with $(p,q)\in S^3\times S^3$, that parameter space is path-connected, and the identity pair has determinant one. Conversely let $Q\in SO(4)$, put $u=Q(1)$, and let $S=L_{u^{-1}}Q$. It fixes 1, is orthogonal with determinant one, and restricts to a member of $SO(3)$ on $\operatorname{Im}\mathbb H$.

Every such three-dimensional rotation is quaternionic conjugation. To see the precise fact used, a real orthogonal matrix of odd dimension and determinant one has an eigenvalue one: nonreal eigenvalues occur in conjugate pairs of product one, and its remaining real eigenvalues are $\pm1$ with product one. Choose a unit fixed imaginary vector $v$. The oriented perpendicular plane carries a rotation through some angle $\theta$. For $r=\cos(\theta/2)+v\sin(\theta/2)$, quaternion multiplication gives, on an imaginary vector $w$,

$$
rwr^{-1}=\cos\theta\,w+(1-\cos\theta)(v\cdot w)v+
                \sin\theta\,(v\times w).
\tag{19}
$$

Choose the sign of $\theta$ to match that plane rotation. This realizes $S$, including its fixed real coordinate. Hence $Q(x)=urxr^{-1}$, a bilateral map. This proves the stated full spatial image.

Since $Q$ preserves the dot product, (4) gives $Q(C(n,a))=C(Qn,a)$ for every radius. In the hyperboloid coordinates this is exactly $X\mapsto\operatorname{diag}(1,Q)X$. In particular native automorphisms fix the radius coordinate and act transitively on each spatial slice: $p=mn^{-1},q=1$ takes $n$ to any $m$.

The [64-gate encoding of §38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) and its generated subgroup must be distinguished from this complete group. Any subgroup generated by 64 fixed native automorphisms consists of finite words in those gates and their inverses, hence is countable; $SO(4)$ is uncountable (already its circle of rotations in a fixed plane is uncountable). Such a generated subgroup is therefore strictly smaller as an exact group. Density, or equality of invariant smooth functions under a dense subgroup, would be a separate statement requiring its own premises. No claim about the closure of the particular gates is used here, and a gate table does not replace the complete group.

## E.6.10.3 Detecting Positive-Margin Containment from Order Alone {#sec-appe-cap-order-margin}

For comparable $p=(n,a)\leq q=(m,A)$, write

$$
[p,q]_{\mathcal P}=\{r:p\leq r\leq q\}.
$$

We claim that this interval is a chain if and only if

$$
\delta(n,m)=A-a.
\tag{20}
$$

This includes $p=q$. Suppose first (20) holds. If $r=(z,b)$ belongs to the interval, (5) and the triangle inequality give

$$
\delta(n,m)\leq\delta(n,z)+\delta(z,m)
              \leq(b-a)+(A-b)=\delta(n,m).
\tag{21}
$$

All inequalities are equalities. Because $A-a<\pi$, the minimizing spherical arc from $n$ to $m$ is unique when they differ; the equalities place $z$ on that arc at distance $b-a$ from $n$. For $n=m$, (20) gives $a=A$, and the interval is a singleton.

Here one can verify the equality assertion without assuming anything about order maps. If $\alpha=\delta(n,z)>0$, $\beta=\delta(z,m)>0$, and $\alpha+\beta=\delta(n,m)<\pi$, write
$n=\cos\alpha\,z+\sin\alpha\,u$ and
$m=\cos\beta\,z+\sin\beta\,w$, with $u,w$ unit and orthogonal to $z$. The dot-product equality with $\cos(\alpha+\beta)$ forces $u\cdot w=-1$, so $w=-u$. Thus the points lie in order on the same shorter great-circle arc. Zero values of $\alpha$ or $\beta$ give its endpoints. Points of that arc at parameters $b_1\leq b_2$ have distance $b_2-b_1$, so (5) compares them. The interval is a chain.

Suppose instead $d:=\delta(n,m)<A-a$. Set $b=(a+A)/2$, and choose a midpoint $z$ of the shorter arc from $n$ to $m$, using $z=n$ when $d=0$. Both distances from $z$ to the endpoints equal $d/2<(A-a)/2$. Continuity of distance gives distinct nearby $z_1,z_2$ with both strict inequalities still true. Then $(z_1,b),(z_2,b)\in[p,q]_{\mathcal P}$, but (5) says distinct centres at equal radii are incomparable. The interval is not a chain. This proves the claim.

Define a relation using only the order:

$$
p\ll q\quad\Longleftrightarrow\quad
p\leq q\ \hbox{and}\ [p,q]_{\mathcal P}\text{ is not a chain}.
$$

The claim proves exactly

$$
(n,a)\ll(m,A)\quad\Longleftrightarrow\quad
\delta(n,m)+a<A.
\tag{22}
$$

Every abstract order automorphism and its inverse preserve $\ll$. A consequence used below is

$$
p\ll q\ \Longrightarrow\ \overline{C_p}\subset C_q.
\tag{23}
$$

Indeed every point of $\overline{C(n,a)}=\{x:\delta(n,x)\leq a\}$ has distance at most $\delta(m,n)+a<A$ from $m$. This works for large caps as well as small ones.

## E.6.10.4 Reconstructing the Sphere from an Arbitrary Order Bijection {#sec-appe-cap-point-reconstruction}

Let $F$ be any bijection preserving and reflecting inclusion. Nothing topological has yet been assumed about $F$. For $x\in S^3$, choose the fixed decreasing sequence

$$
B_k(x)=C(x,1/(k+1)),\qquad k=1,2,\ldots.
\tag{24}
$$

It has no lower bound in $\mathcal P$: a lower bound would be a nonempty open cap contained in $\bigcap_k B_k(x)=\{x\}$.

Write $F(B_k(x))=C(n_k,a_k)$. From nestedness and (5), for $j\geq k$,

$$
a_j\leq a_k,\qquad \delta(n_j,n_k)\leq a_k-a_j.
\tag{25}
$$

Let $r=\lim a_k\geq0$. The centres form a Cauchy sequence, so converge on the compact sphere to some $y$, and passage to the limit in (25) gives

$$
\delta(y,n_k)\leq a_k-r.
\tag{26}
$$

If $r>0$, the valid cap $C(y,r/2)$ is contained in every image cap, since
$\delta(y,n_k)+r/2\leq a_k-r/2<a_k$. It would be a lower bound, contradicting the order preservation of the no-lower-bound property of (24). Consequently $r=0$. Define $f(x)=y$.

The decisive membership implication is

$$
x\in C\quad\Longrightarrow\quad f(x)\in F(C)
\qquad(C\in\mathcal P).
\tag{27}
$$

For if $C=C(n,a)$ contains $x$, choose $r_x$ with
$0<r_x<a-\delta(n,x)$ and let $D=C(x,r_x)$. Then $D\ll C$ by (22), and $B_k(x)\subset D$ for all sufficiently large $k$. Their image centres $n_k$ belong to $F(D)$. Therefore their limit $f(x)$ lies in $\overline{F(D)}$, which is contained in $F(C)$ by (23), since $F(D)\ll F(C)$. This proves (27) with interior membership, rather than membership just in a closed cap.

Repeat the construction for $F^{-1}$, producing $g:S^3\to S^3$ with

$$
y\in D\quad\Longrightarrow\quad g(y)\in F^{-1}(D).
\tag{28}
$$

For every cap $C$ containing $x$, (27) followed by (28) implies $g(f(x))\in C$. Caps are a neighbourhood basis and their intersection over all those containing $x$ is $\{x\}$, so $g(f(x))=x$. Interchanging $F,F^{-1}$ gives $f(g(y))=y$. These are actual two-sided inverses.

Equations (27)–(28) now yield equality of sets:

$$
f(C)=F(C)\quad\text{for every cap }C.
\tag{29}
$$

The forward inclusion is (27). If $y\in F(C)$, then $g(y)\in C$ by (28), and $y=f(g(y))\in f(C)$, giving the reverse. Since caps form a basis, (29) for both inverses makes $f$ a homeomorphism. It is uniquely determined by (29): the caps containing a given point distinguish that point from every other point. Thus the reconstructed action is independent of a choice of shrinking basis as well; any other construction satisfying (29) must give this same $f$.

A homeomorphism carries boundaries to boundaries. Hence (29) proves that $f$ and its inverse carry every round two-sphere in $S^3$ to a round two-sphere: each is $\partial C(n,a)$ for some $0<a<\pi$. This completes the regularity-free reduction. In particular the use of convergence in constructing $f$ was justified by (25), not by continuity of the original order map.

## E.6.10.5 Elementary Point-Map Rigidity and Its Lorentz Realization {#sec-appe-cap-sphere-rigidity}

We prove the precise sphere-preserving statement needed here. Let $f:S^3\to S^3$ be a homeomorphism carrying round two-spheres to round two-spheres in both directions. Fix a stereographic point $\infty$. Postcompose by a round-sphere rotation $Q\in SO(4)$ taking $f(\infty)$ to $\infty$, and use stereographic coordinates on the complement. Such a rotation exists by extending the two unit vectors to equally oriented orthonormal bases. The resulting homeomorphism

$$
\Phi:\mathbb R^3\longrightarrow\mathbb R^3
\tag{30}
$$

fixes the omitted point in the one-point compactification.

In these coordinates the round two-spheres through $\infty$ are exactly affine planes together with $\infty$, and those not through $\infty$ are Euclidean spheres. For example, with

$$
x(z)=\left(\frac{2z}{1+|z|^2},\frac{|z|^2-1}{1+|z|^2}\right)\in S^3,
\tag{31}
$$

substitution in $n\cdot x=c$, $|c|<1$, gives

$$
(n_4-c)|z|^2+2n_{1:3}\cdot z-(n_4+c)=0.
\tag{32}
$$

When the sphere contains $\infty=(0,0,0,1)$, $n_4=c$, and this is a genuine affine plane; otherwise it is a Euclidean sphere. The converse can also be checked with the strict proper-sphere condition. For a plane $d\cdot z=e$, $d\ne0$, take the unnormalized pair $n=(d,e)$, $c=e$; then $|n|^2-c^2=|d|^2>0$. For a sphere $|z-z_0|^2=\rho^2$, $\rho>0$, take

$$
n=\left(-z_0,\frac{1-|z_0|^2+\rho^2}{2}\right),\qquad
c=\frac{-1-|z_0|^2+\rho^2}{2}.
$$

Equation (32) is its defining equation and $|n|^2-c^2=\rho^2>0$. Dividing both $n,c$ by $|n|$ in either case gives a unit $n$ and $|c|<1$, so a boundary of an allowed cap. Thus $\Phi$ and $\Phi^{-1}$ carry planes to planes and Euclidean spheres to Euclidean spheres.

A line is the intersection of two distinct intersecting affine planes. Bijections preserve intersections of subsets, so $\Phi$ carries lines onto lines. It also preserves parallel planes, since distinct planes are parallel exactly when disjoint. It preserves parallel lines: coplanarity is preserved, and two distinct coplanar lines are parallel exactly when disjoint.

Here is a direct proof that this forces $\Phi$ to be affine, with no appeal to an unverified collineation theorem. Subtract $\Phi(0)$. The three image vectors of the coordinate unit vectors are linearly independent: noncollinearity of $0,e_1,e_2$ and noncoplanarity of $0,e_1,e_2,e_3$ are preserved by the line and plane bijections. Postcompose by the invertible linear map sending those image vectors to $e_1,e_2,e_3$. Call the normalized map $G$. It fixes $0,e_1,e_2,e_3$, preserves planes, lines and parallelism, and is continuous.

Each coordinate plane is fixed setwise. Planes parallel to it map to parallel planes. Since the plane $z_i=c$ meets the $i$-th axis at $ce_i$, this yields

$$
\begin{aligned}
G(z_1,z_2,z_3)&=(\phi_1(z_1),\phi_2(z_2),\phi_3(z_3)),\\
\phi_i(0)&=0,\qquad\phi_i(1)=1,
\end{aligned}
\tag{33}
$$

where each $\phi_i$ is continuous. The diagonal line $(t,t,0)$ maps to the line through $0$ and $G(1,1,0)=(1,1,0)$; hence $\phi_1(t)=\phi_2(t)$. Using $(t,0,t)$ gives equality with $\phi_3$. Denote the common function by $\phi$. The line $(t,t+c,0)$ is parallel to the first diagonal line, and its image passes through $(0,\phi(c),0)$. Formula (33) therefore implies

$$
\phi(t+c)=\phi(t)+\phi(c)\qquad(t,c\in\mathbb R).
\tag{34}
$$

Together with $\phi(1)=1$, this gives $\phi(q)=q$ for rationals, and continuity gives $\phi(t)=t$ for every real $t$. Reversing the normalization proves $\Phi(z)=b+Bz$, with $B$ invertible.

The image of the unit sphere under this affine map is a Euclidean sphere and is centrally symmetric about $b$. Its centre must be $b$: reflection in $b$ would otherwise give the same sphere a distinct centre, impossible for a sphere of positive radius. Consequently $|Bu|$ is one positive constant $\lambda$ on all unit vectors. Homogeneity and polarization yield $B^TB=\lambda^2I$. We have proved

$$
\Phi(z)=b+\lambda Rz,\qquad b\in\mathbb R^3,\ \lambda>0,\ R\in O(3).
\tag{35}
$$

We next realize these maps by the precise Lorentz group and signs in (10)–(11). This also proves their smoothness instead of presuming it. In coordinates $(t,z,w)\in\mathbb R\times\mathbb R^3\times\mathbb R$, set

$$
u=-t-w,\qquad v=-t+w,\qquad \eta=|z|^2-uv.
$$

The past null vector

$$
q(z)=\left(-\frac{1+|z|^2}{2},\ z,\ \frac{|z|^2-1}{2}\right)
\tag{36}
$$

has $(u,z,v)=(1,z,|z|^2)$, and is a positive multiple of $\ell(x(z))$. The omitted point has lift $(-1,0,1)$, with $u=0,z=0,v=2$. The following invertible real-linear maps preserve $|z|^2-uv$:

$$
\begin{array}{ll}
\text{rotation:}&u'=u,\quad z'=Rz,\quad v'=v,\qquad R\in O(3),\\[2pt]
\text{translation:}&u'=u,\quad z'=z+bu,\quad
                    v'=v+2b\cdot z+|b|^2u,\\[2pt]
\text{dilation:}&u'=u/\lambda,\quad z'=z,\quad v'=\lambda v,
                    \qquad\lambda>0.
\end{array}
\tag{37}
$$

Their inverses use $R^{-1},-b,1/\lambda$, respectively. Direct substitution checks preservation of the quadratic form, hence by polarization of $\eta$. Rotations fix the time coordinate. Translations are joined to the identity by replacing $b$ by $sb$, $0\leq s\leq1$; dilations are joined to it by replacing $\lambda$ by $\lambda^s$. A Lorentz map cannot move a timelike vector between the future and past components along such a path: its time component cannot vanish while its Lorentz square is negative. Thus all maps in (37) preserve the future timelike cone, and by closure its causal cone. They belong to $O^+(1,4)$.

On the past null rays in (36), (37) induces respectively $z\mapsto Rz$, $z\mapsto z+b$, and $z\mapsto\lambda z$, the last because normalizing $u'=1/\lambda$ back to one multiplies $z'$ by $\lambda$. Each fixes the omitted ray. A round-sphere rotation is induced by $\operatorname{diag}(1,Q)$, also in $O^+(1,4)$. Compose these maps to realize (35) and then undo the initial round-sphere rotation. It follows that the original $f$ is $f_A$ of (14) for some $A\in O^+(1,4)$. This construction covers orientation-reversing $R$ as well.

The inducing $A$ is unique. If two Lorentz maps induce the same sphere map, their quotient $T\in O^+(1,4)$ fixes every past null ray, so
$T\ell(x)=s(x)\ell(x)$, with $s(x)>0$. For any two distinct sphere points,

$$
\eta(\ell(x),\ell(y))=-1+x\cdot y<0,
$$

and preservation of this product implies $s(x)s(y)=1$. Using three distinct points gives $s(x)=1$ at every point, by positivity. The vectors $\ell(x)$ span $V$: their sums for $x,-x$ give the time axis and their differences give every spatial axis. Hence $T=I$.

## E.6.10.6 The Full Cap Action, Global Signs, and Components {#sec-appe-cap-lorentz-action}

For $A\in O^+(1,4)$, every $A\ell(x)$ is nonzero past null, so $\alpha_A(x)>0$ in (14) and $f_A(x)\in S^3$. The same construction for $A^{-1}$ gives its inverse. For $X\in H$, (11) and Lorentz invariance give

$$
\begin{aligned}
\eta(AX,\ell(f_A(x)))
&=\alpha_A(x)^{-1}\eta(AX,A\ell(x))\\
&=\alpha_A(x)^{-1}\eta(X,\ell(x)).
\end{aligned}
\tag{38}
$$

The multiplier is positive. Thus the **chosen open cap side** is preserved, with
$f_A(C_X)=C_{AX}$. Formula (9) shows that $AX$ gives one valid centre and one radius strictly between zero and $\pi$, everywhere on the whole $H$. No chart boundary or restriction to hemispheres is involved.

It follows that every $F_A$ preserves and reflects inclusion. Conversely E.6.10.4 associates to any abstract order automorphism $F$ its unique sphere homeomorphism satisfying (29), and E.6.10.5 supplies its unique $A$. Equation (38) then says $F(C_X)=C_{AX}$ for every cap. Distinct labels prove (13). This proves the full arbitrary-order classification and both converses.

The action on cap labels is faithful. For example, equality of two cap actions gives equality of their uniquely reconstructed sphere maps, and uniqueness at the end of E.6.10.5 identifies their matrices. In particular $A$ and $-A$ are not identified. The latter is not in $O^+(1,4)$ when $A$ is. On $H$,

$$
-X(n,a)=X(-n,\pi-a),\qquad
C_{-X}=S^3\setminus\overline{C_X}.
\tag{39}
$$

This operation reverses the order. The time reflection $\operatorname{diag}(-1,I_4)$ acts on labels by $(n,a)\mapsto(n,\pi-a)$, also reversing the order by (5). Any time-reversing Lorentz map is this time reflection composed with a future-preserving one, so its action on $H$ is an order anti-automorphism, not an extra order automorphism.

The future is preserved in the differential and curve senses as well. By (8), the future tangents of $g_0$ correspond to future ambient causal tangent vectors: $dt/da=\csc^2a>0$. The matrix $A$ preserves their future component. Alternatively the cap source states that $p\leq q$ is equivalent to $X(q)-X(p)\in\mathcal K^+$, and $A$ preserves this condition. The curve-defined order remains the whole-manifold order of E.6.2–E.6.3, not a substitute ambient definition.

For completeness the group has exactly the two components claimed. Write $e_0=(1,0)$. If $A\in O^+(1,4)$, then $Ae_0=(t,v)$ with $t\geq1$ and $t^2-|v|^2=1$. A boost in the time direction and the spatial direction $v/|v|$, with rapidity $s$ satisfying $\cosh s=t$, $\sinh s=|v|$, takes $e_0$ to $Ae_0$; when $v=0$ use the identity. Its two-dimensional matrix is

$$
\begin{pmatrix}\cosh s&\sinh s\\ \sinh s&\cosh s\end{pmatrix},
\tag{40}
$$

and it fixes the remaining orthogonal directions. Removing this boost leaves $\operatorname{diag}(1,Q)$, $Q\in O(4)$. Boosts are connected to the identity. The subgroup $SO(4)$ is path-connected, as already shown by its continuous surjective bilateral parametrization in E.6.10.2. The determinant-minus part of $O(4)$ is a fixed reflection times $SO(4)$, and hence is also path-connected. This joins any two Lorentz maps of the same determinant sign; the determinant cannot change along a continuous path. There are exactly two components. This discussion uses the matrix-group topology, and (13) already supplies smooth maps without assuming a topology on the input bijections.

One may also record the excluded-face limits, as consequences rather than hypotheses of the classification. As $a\downarrow0$, $aX(n,a)\to\ell(n)$. Consequently the labels of $AX(n,a)$ satisfy

$$
a'\to0,\qquad n'\to f_A(n).
\tag{41}
$$

As $a\uparrow\pi$, $(\pi-a)X(n,a)\to-\ell(-n)$, so

$$
a'\to\pi,\qquad n'\to -f_A(-n).
\tag{42}
$$

These follow from (9) and the strict past/future signs of the limiting nonzero null vectors. They do not add faces as cap objects or impose a metric extension there.

## E.6.10.7 Exact Invariance for Every Compatible Positive Factor {#sec-appe-cap-invariant-factors}

Since $X^*\eta=g_0$, every $F_A$ in the full order group is an exact isometry of the reference metric:

$$
F_A^*g_0=g_0.
\tag{43}
$$

For the arbitrary positive factor in (7), the pullback is therefore

$$
F_A^*h=(\Omega\circ F_A)^2g_0.
\tag{44}
$$

Nondegeneracy of $g_0$, and then positivity of $\Omega$, show that

$$
F_A^*h=h\quad\Longleftrightarrow\quad \Omega\circ F_A=\Omega.
\tag{45}
$$

This is equality of tensors, not conformal preservation or covariance of the collection (7).

For the native group, (12) fixes $a$ and is transitive on the centres at each $a$. Thus (45) for all native maps implies that $\Omega(n,a)$ is independent of $n$. For a fixed $n_*$, set $\omega(a)=\Omega(n_*,a)$. Restriction along the smooth section $a\mapsto(n_*,a)$ proves $\omega$ is smooth and positive on $(0,\pi)$. This proves the necessity of (15) for every admitted factor. Conversely any such $\omega$ is fixed by every (12), so (44) gives exact pullback invariance. Its metric is compatible by the converse in E.6.3 for every pair of points of the whole $M$, since its positive factor preserves all future causal tangents and their connecting curves.

For the full order group we need its full orbit, not just native spatial orbits. The identity component already acts transitively on $H$. Given $(t,v)\in H$, choose $Q\in SO(4)$ taking $e_1$ to $v/\sqrt{1+t^2}$. A boost (40) with $\sinh s=t$, $\cosh s=\sqrt{1+t^2}$, followed by this spatial rotation, takes $(0,e_1)\in H$ to $(t,v)$. For negative $t$, the same boost with negative $s$ still preserves the future cone. Both operations lie in the determinant-one, future-preserving component. This proves transitivity on every cap label. Accordingly (45) for all order automorphisms forces $\Omega$ to be one constant $L>0$. Conversely a constant factor plainly satisfies (44) for every component of $O^+(1,4)$, proving (16) globally.

The positive parameters are unique with no hidden sign or scale identification. In (7), at every $(n,a)$,

$$
\Omega(n,a)^2=-\sin^2a\,h_{(n,a)}(\partial_a,\partial_a).
\tag{46}
$$

The right-hand side is positive for a compatible metric. Taking its positive square root recovers $\Omega$, then $\omega$ or $L$ in the respective cases. In particular $L^2g_0=L'^2g_0$ with $L,L'>0$ implies $L=L'$; multiplying by a different positive constant gives a different tensor on the labelled manifold. A negative multiplier would change the specified signature, and a signed square-root convention would introduce redundant parameters excluded here.

The domain of $\omega$ is precisely the open interval $(0,\pi)$. It may tend to zero, tend to infinity, or lack an endpoint limit, subject only to smooth strict positivity at each interior point. These behaviours introduce no additional case in the whole-$M$ causal order or the native invariance proof. The full-order family has $L>0$ finite and constant; its product-coordinate coefficients contain $\sin^{-2}a$, as in (6), and no extension to either excluded face is required. No completeness or endpoint regularity selection is made in either family.

## E.6.10.8 The Additional Assumption, Separation Witnesses, and Remaining Normalization {#sec-appe-cap-selection-boundary}

The two group enlargements can be checked on literal primitives. Quaternion conjugation $\iota(x)=\bar x$ is a spatial reflection of $\mathbb R^4$. It preserves $\kappa$, maps every cap to $C(\iota(n),a)$, and hence gives an order automorphism. It does not preserve the ternary operation: with $x=i,y=1,z=j$,

$$
\overline{[i,1,j]}=-k,
\qquad [\bar i,\bar1,\bar j]=(-i)(-j)=k.
\tag{47}
$$

Thus the spatial order group includes a determinant-minus component absent from the native group, even before considering boosts.

A boost with rapidity $s$ in the $(t,v_1)$-plane acts on $\ell(x)$ with normalizing factor $\alpha=\cosh s-\sinh s\,x_1>0$. Writing $c=\cosh s$, $b=\sinh s$, its point action is

$$
f_s(x)_1=\frac{cx_1-b}{c-bx_1},\qquad
f_s(x)_j=\frac{x_j}{c-bx_1}\quad(j=2,3,4).
\tag{48}
$$

It fixes $e_1$ and takes $e_2$ to $(-\tanh s,\operatorname{sech}s,0,0)$. Consequently

$$
\kappa(e_1,e_2)=\tfrac12,
\qquad
\kappa(f_s(e_1),f_s(e_2))=\tfrac12(1-\tanh s),
\tag{49}
$$

which differ for $s\ne0$. At the cap $(e_1,\pi/2)$, the hyperboloid point $(0,e_1)$ becomes $(\sinh s,\cosh s\,e_1)$, whose radius is

$$
a'=\arccos(-\tanh s).
\tag{50}
$$

For $s>0$ this exceeds $\pi/2$. Thus this is a global proper-cap order symmetry that changes the numerical reading on underlying points and changes a radius slice; the sign also checks the large-cap part of the action.

The construction of the caps in (4) uses the reading and its possible thresholds, while the bare order retains neither a marked numerical reading function on the reconstructed sphere nor marked radius slices as additional relations. It also does not use the ternary operation as an additional relation. Statements (47)–(50), together with (12)–(14), give the precise sense of the enlargement: they are literal counterexamples to preservation of those native data by every bare-order automorphism. They do not identify independent native point signs or replace the reading by a Hopf-ray kernel.

Compatibility alone allows all of (7). Requiring a chosen metric to be invariant under the full native group is a selection requirement and gives (15). Requiring it, in addition, to be invariant under all automorphisms of the bare cap order is a stronger selection requirement and gives (16). This extra requirement is strict. For example

$$
h=(2+\cos a)^2g_0
\tag{51}
$$

is smooth, positive, globally compatible and native-invariant. At the point in (50), its factor changes from 2 to $2-\tanh s$, so (44) makes it fail exact invariance under that boost. This example verifies the need for the extra requirement on the full prescribed domain; it is not a replacement for the all-factor necessity proofs.

The positive constant $L$ left by the stronger requirement is a mathematical normalization. In the [curvature convention and calculation of E.6.4](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature), $g_0$ has sectional curvature $+1$ and $\operatorname{Ric}[g_0]=3g_0$. A constant rescaling leaves the connection and the covariant Ricci tensor unchanged, while sectional curvature divides by the square of the scale; hence for (16),

$$
K_h=L^{-2},\qquad \operatorname{Ric}[h]=3g_0=(3/L^2)h.
\tag{52}
$$

These are identities for a reference metric. Reading $L$ as a physical length requires a conversion to physical units; interpreting $3/L^2$ as a physical cosmological constant further requires a physical event/metric identification and field equations. Neither follows from the bare order, from native automorphism invariance, or from the supplied arithmetic/RH input.

The conclusions concern comparison-preserving bijective transports and the additional order-symmetry requirement. Conditioning, read/reset operations, adaptive arithmetic programmes and other preparation protocols need not preserve (1)–(3), so this comparison does not give a no-go theorem for all native protocols or for gravity. RH retains its status as a proved arithmetic input; it is not used to select physical events, a conformal factor, a unit, dynamics, $G_N$, or $\Lambda$. The [event, field and coupling hypotheses](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-field-hypotheses-and-limits), together with the clock and acquisition boundaries of E.6.8, therefore retain their stated `MODEL/OPEN` status. The book's balance sheet remains **4/4 model-internal witnesses and 0/4 first-principles derivations**.

## E.6.10.9 Evidence Scope {#sec-appe-cap-symmetry-evidence}

The native bilateral classification and common-sign uniqueness are reused from [§39.1.2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2). The complete compatible-metric classification is reused from [E.6.1–E.6.3](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting), and the hyperboloid diffeomorphism, induced metric and curvature from [E.6.4](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature). Their applicable hypotheses and the exact conclusions used here are stated above; their complete arguments and evidence levels remain at those locations.

The fixed historical mathematical source for the bilateral classification is [QuaternionModelAutomorphism.lean](https://github.com/the-omega-institute/trureturing/blob/b1edf4b472e1324ae84a6850ab7d0a0a1d35a9c9/D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.lean). Its `preserves_iff_exists_mul_mul` gives both directions of simultaneous transport and reading preservation, and `mul_mul_eq_mul_mul_iff` gives common-sign uniqueness on the whole model. The `mem_cap`, `cap_subset_iff` and public `cap_causal_order` statements in [CapCausalOrder.lean](https://github.com/the-omega-institute/trureturing/blob/b1edf4b472e1324ae84a6850ab7d0a0a1d35a9c9/D5/S3/Quantum/AURICOmega/CapCausalOrder.lean) support the literal caps, inclusion criterion, distinct labels, hyperboloid bijection and ambient future-causal difference test for every proper radius. The curve-defined global order and smooth metric classification are proved in E.6.2–E.6.3 and are not attributed to that formal declaration. Historical source links do not constitute a new kernel replay at the current lock revision.

Every new dependency in E.6.10.3–E.6.10.7 is proved on this page: point reconstruction and regularity for arbitrary abstract order maps, sphere rigidity, the full Lorentz action, and necessity and converse for every invariant positive factor. No unverified external causal-regularity or sphere-rigidity theorem is used, and no priority claim is made for classical sphere or de Sitter geometry. This addition is an `ARGUED` manual written argument; it adds no kernel validation, numerical certificate or physical selection law.
