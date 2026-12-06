# E.6 Spacetime Null Cones, Endogenous vs. External Gauge Holonomy, Discrete Path Products & Stationary Action, Decoherence Thermodynamics, and Paid Comparison {#sec-appe-spacetime}

Which smooth Lorentz metrics on the manifold of all labelled proper round caps of the unit three-sphere have cap inclusion as their causal order, and which metrics with these local cones are Ricci-flat? We prove that the global order determines exactly one conformal class, with an arbitrary smooth positive conformal factor. On every connected open domain, the Ricci-flat factors form an explicit five-parameter family subject to a positivity condition. Their metrics are flat, their maximal positive domains can be described completely, and none extends as a positive Ricci-flat scale to the entire cap manifold. The metric argument comes first; E.6.9 then retains the bridge audit for gauge holonomy, action, thermodynamics and computation.

## E.6.1 Native input and metric classification {#sec-appe-cap-setting}

The native input is a nonempty ternary comparison structure $(\mathcal N,[-,-,-],\kappa)$ with the following hypotheses. Its ternary operation satisfies

$$
[x,x,z]=z,\qquad [x,z,z]=x,\qquad [[x,y,z],u,v]=[x,y,[z,u,v]].
$$

The reading is symmetric and nonnegative, $\kappa(x,y)=1$ if and only if $x=y$, and it is invariant under both translations:

$$
\kappa([x,u,v],[y,u,v])=\kappa([u,v,x],[u,v,y])=\kappa(x,y).
$$

Every finite reading Gram matrix is positive semidefinite: for every finite list $x_1,\ldots,x_k$ and real $t_1,\ldots,t_k$,
$\sum_{i,j}t_it_j\kappa(x_i,x_j)\geq0$. The reading has feature rank five, meaning that its least real inner-product realization dimension is five. The structure is noncommutative: some $[x,y,z]\ne[z,y,x]$. It touches zero, in the sense that for each $\varepsilon>0$ some pair has reading less than $\varepsilon$. It is chain-connected: for every $\varepsilon>0$, any two points can be joined by a finite chain whose adjacent readings exceed $1-\varepsilon$. Finally, it is reading-complete: every sequence whose pairwise readings eventually exceed $1-\varepsilon$, for each $\varepsilon>0$, converges to a point in this same reading sense.

Part 2 of [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] applies with all these hypotheses. For any chosen basepoint it gives a bijection to the unit quaternions, preserving the ternary operation and reading, under which

$$
[x,y,z]=xy^{-1}z,\qquad
\kappa(x,y)=\frac{1+\langle x,y\rangle}{2},\qquad x,y\in S^3\subset\mathbb R^4.
\tag{1}
$$

We use this supplied reconstruction, rather than classify native structures again. In particular, reading completeness is retained; the conclusion is not asserted for an incomplete dense subgroup. Fix this representation. Write $\sigma=g_{S^3(1)}$ for the round metric and

$$
\delta(n,m)=\arccos\langle n,m\rangle\in[0,\pi].
$$

For $n\in S^3$ and $0<a<\pi$, let

$$
C(n,a)=\{x\in S^3:\kappa(n,x)>\cos^2(a/2)\}
=\{x:\langle n,x\rangle>\cos a\}.
\tag{2}
$$

Every such cap, including those with $a>\pi/2$, is included. The published [cap theorem][cap-source] says that these labels are distinct: equal caps have equal centres and radii. Thus the labelled cap manifold is

$$
M=S^3\times(0,\pi),\qquad
\bar g=-da^2+\sigma,\qquad g_0=\sin^{-2}a\,\bar g.
\tag{3}
$$

It has the product smooth structure, and the prescribed future for $g_0$ is the direction of increasing $a$. The faces $a=0,\pi$ are not points of $M$. Define

$$
p\mathrel{R_{\rm cap}}q\quad\Longleftrightarrow\quad C_p\subseteq C_q.
$$

Inclusion and all causal relations below include equality. For a smooth time-oriented metric $h$ of signature $(-+++)$, $J_h^+$ consists of pairs joined by a piecewise smooth future causal curve in the entire manifold on which $h$ is specified. The zero tangent is allowed, and a constant curve gives equality. A pointwise future cone includes its null boundary and zero.

**Metric classification (`ARGUED`, with the complete written argument below).** On this fixed labelled manifold the following statements hold.

**1. Global metrics.** The smooth time-oriented Lorentz metrics satisfying $J_h^+=R_{\rm cap}$ on every pair of points of the whole $M$ are exactly

$$
h=\Omega^2g_0,\qquad \Omega\in C^\infty(M),\quad \Omega>0,
\tag{4}
$$

with the future inherited from increasing $a$. Each positive factor is allowed, without symmetry, boundedness, analyticity or endpoint-extension conditions. Distinct factors give distinct metrics on the labelled manifold.

**2. Local vacuum metrics.** Let $U\subset M$ be any nonempty connected open set. The smooth metrics of signature $(-+++)$ on $U$ with the same pointwise future cones as $g_0|_U$ and with $\operatorname{Ric}[h]=0$ are exactly

$$
h=\frac{-da^2+\sigma}{D(n,a)^2},\qquad
D(n,a)=c\sin a+d\cos a+b\cdot n>0\quad\hbox{on }U,
\tag{5}
$$

where $c,d\in\mathbb R$, $b\in\mathbb R^4$, and

$$
|b|^2=c^2+d^2,\qquad (c,d,b)\ne0.
\tag{6}
$$

The coefficients in the positive-denominator convention are unique on $U$. Relative to (4), $\Omega=\sin a/D$. There is no quotient by homothety or by cap relabelling.

**3. Positive domains and maximal extensions.** For each nonzero tuple in (6), put $P_D=\{D>0\}\subset M$. Its connected components are the full maximal connected extensions of its positive Ricci-flat metric. There is one component if $c\geq0$ and two if $c<0$. Every domain in part 2 is an arbitrary connected open subset of one of these components. E.6.7 gives the complete slices, zero boundaries, critical vertices and the cases $c=0$. No $P_D$ is all of $M$, so no globally compatible metric on $M$ is Ricci-flat.

**4. Actual curvature.** Every metric in (4), and every locally cone-compatible metric on any open subset, has actual Weyl tensor zero. Every Ricci-flat metric in part 2 has actual Riemann tensor zero. A compatible metric with zero Weyl tensor need not be flat: $g_0$ has sectional curvature $+1$ and $\operatorname{Ric}[g_0]=3g_0$.

The local assertion concerns cones on $U$. It does not replace them by the ambient relation $R_{\rm cap}$ restricted to pairs in a domain through which connecting curves might fail to stay. All curvature tensors in the classification are the tensors of the displayed metrics, rather than freely assigned algebraic curvature tensors.

The proof proceeds from cap inclusion to cones, from cones to a positive scale, and then from the conformal Ricci equation to a constant ambient vector. The last step proves continuation on arbitrary connected open sets without a simple-connectivity assumption.

The symmetry selection of a metric is treated completely in [E.6.10 Native Comparison Symmetries, Cap Inclusion Order, and Invariant Metrics](appendix-e-s06-s10-native-and-cap-order-symmetries.md). The symmetries of the native operation and reading have spatial image $SO(4)$, whereas all abstract automorphisms of bare cap inclusion form $O^+(1,4)$, without an initial regularity assumption. Their exact invariant factors are, respectively, an arbitrary smooth positive function $\omega(a)$ and a unique positive constant $L$. Requiring every bare-order symmetry to be an isometry of the chosen metric is an extra selection assumption; it does not select a physical scale from the native axioms or arithmetic/RH input.

## E.6.2 From cap inclusion to the curve-defined causal order {#sec-appe-cap-curves}

The published [cap theorem and its inclusion lemma][cap-source] have hypotheses $n,m\in S^3$ and $a,A\in(0,\pi)$; their conclusion is

$$
C(n,a)\subseteq C(m,A)
\quad\Longleftrightarrow\quad
a\leq A\ \hbox{ and }\ \cos(A-a)\leq\langle n,m\rangle.
\tag{7}
$$

Since $0\leq A-a<\pi$ when $a\leq A$, and cosine is strictly decreasing on $[0,\pi]$, this is equivalently

$$
\delta(n,m)\leq A-a.
\tag{8}
$$

In particular, equality of radii in an inclusion forces $n=m$. This is consistent with the distinct-label conclusion, and treats equality without taking a limiting cap.

A future $\bar g$-causal tangent $(\dot n,\dot a)$ satisfies

$$
\dot a\geq0,\qquad |\dot n|_\sigma\leq\dot a.
\tag{9}
$$

For any future causal curve from $(n,a)$ to $(m,A)$, its spatial length bounds the distance of its endpoints, and (9) gives

$$
\delta(n,m)\leq \int |\dot n|_\sigma
\leq\int\dot a=A-a.
\tag{10}
$$

The same estimate holds for every initial portion of the curve.

Conversely, suppose (8) holds and $A>a$. Take a shortest round geodesic from $n$ to $m$, and traverse it with constant speed $\delta(n,m)/(A-a)$ as $a$ increases from $a$ to $A$. This speed is at most one, so the resulting curve obeys (9). One can construct this geodesic directly: if $0<\delta<\pi$, put $u=(m-\cos\delta\,n)/\sin\delta$, and use $\cos(t\delta)n+\sin(t\delta)u$, $0\leq t\leq1$; if $\delta=0$, use the constant spatial curve. The case $\delta=\pi$ cannot satisfy (8), since $A-a<\pi$. If $A=a$, (8) forces $p=q$, supplied by the constant curve. Every curve just constructed stays within $S^3\times[a,A]\subset M$. Thus

$$
J_{\bar g}^+=J_{g_0}^+=R_{\rm cap}.
\tag{11}
$$

The middle equality follows because $\sin a>0$ throughout $M$, so the two metrics have exactly the same future causal tangents and curves. This establishes the relation defined by curves on the whole manifold, not just the causal inequality for differences of embedded hyperboloid points.

## E.6.3 Recovering pointwise cones from the global order {#sec-appe-cap-cones}

Let $h$ be smooth, time-oriented, of signature $(-+++)$, and assume $J_h^+=R_{\rm cap}$. Write $K_h(p)$ and $K_0(p)$ for its closed future cone and that of $\bar g$, respectively. We prove their equality directly.

First let $v$ be future $h$-timelike at $p=(n,a)$. In a product coordinate chart, the short straight curve with initial velocity $v$ remains future $h$-timelike by continuity. For every sufficiently small positive parameter its endpoint is in $J_h^+(p)$, hence satisfies (8). In spatial normal coordinates at $n$, divide this inequality by the curve parameter and take the limit at zero. The first-order spatial distance is the $\sigma$-norm of the spatial velocity, so

$$
da(v)\geq |v_{S^3}|_\sigma.
$$

Every future $h$-null vector is a limit of future $h$-timelike vectors: in an $h$-orthonormal frame its future cone is $t\geq|x|$, and increasing $t$ gives the approximation. Zero is included. Consequently

$$
K_h(p)\subseteq K_0(p)\quad\hbox{at every }p.
\tag{12}
$$

In particular, any nonzero future $h$-causal tangent has $da>0$.

For the reverse inclusion fix $v=(w,\alpha)\in K_0(p)$, nonzero, so $\alpha>0$ and $|w|_\sigma\leq\alpha$. Choose a spatial normal chart $y$ about $n$, with $y(n)=0$, and take

$$
q_\varepsilon=(\exp_n(\varepsilon w),a+\varepsilon\alpha),\qquad\varepsilon>0
\tag{13}
$$

small enough to stay in this chart and in $M$. Its coordinates differ from those of $p$ by exactly $\varepsilon(\alpha,w)$, with the time coordinate listed first. Its spatial distance from $n$ is $\varepsilon|w|_\sigma$, so (8) implies $q_\varepsilon\in J_h^+(p)$. Take a future $h$-causal connecting curve $\gamma_\varepsilon$.

By (12), this curve satisfies (9). Its time coordinate lies between its two endpoint times, and (10) applied to each initial portion gives spatial distance from $n$ at most $\varepsilon\alpha$. Thus every such connecting curve stays in a product neighborhood of $p$ shrinking to $p$ as $\varepsilon\downarrow0$. In particular the whole curve lies in the chosen chart for small $\varepsilon$.

Here is a precise passage from these curves to a cone at $p$. Regard coordinate tangents as elements of $\mathbb R^4$, and let $\ell$ be any linear functional nonnegative on $K_h(p)$. For each $\eta>0$, all sufficiently nearby points $x$ satisfy

$$
\ell(z)\geq-\eta\,da(z)\quad\hbox{for every }z\in K_h(x).
\tag{14}
$$

To verify (14), it suffices by homogeneity to take $da(z)=1$. By (12) the spatial $\sigma$-norm of such a vector is at most one; in a fixed small coordinate neighborhood its spatial coordinate components are uniformly bounded. If (14) failed arbitrarily near $p$, a sequence of these normalized tangents would have a convergent subsequence. Smoothness of $h$ and continuity of its future orientation place its limit in $K_h(p)$, with $da=1$, contradicting $\ell\geq0$ there. The case $da(z)=0$ has $z=0$ by (12).

Integrating (14) along $\gamma_\varepsilon$, which lies in that neighborhood, gives

$$
\varepsilon\ell(v)
=\ell(q_\varepsilon-p)
\geq-\eta\int_{\gamma_\varepsilon}da
=-\eta\varepsilon\alpha.
$$

Since $\eta>0$ is arbitrary, $\ell(v)\geq0$. A closed convex cone is the intersection of the linear half-spaces nonnegative on it. For completeness, if a vector $v$ is outside a closed convex cone $K$ in a Euclidean coordinate space, let $z\in K$ minimize its distance to $v$. The minimum exists by restricting to a sufficiently large closed ball. The minimizing inequality gives $(z-v)\cdot(y-z)\geq0$ for $y\in K$; setting $y=0,2z$ gives $(z-v)\cdot z=0$. Hence $\ell(y)=(z-v)\cdot y$ is nonnegative on $K$, whereas $\ell(v)=-|z-v|^2<0$. Lorentz future cones are closed and convex because in orthonormal coordinates they are $t\geq|x|$. Applying this observation proves $v\in K_h(p)$. Zero causes no exception. We have established

$$
K_h(p)=K_0(p)\quad\hbox{for all }p\in M.
\tag{15}
$$

The pointwise algebra now determines the metric up to a positive scalar. At a point, choose a $\bar g$-orthonormal basis with first vector $\partial_a$. The quadratic form $h_p$ vanishes on every vector satisfying $t^2-|x|^2=0$, because (15) identifies the future null boundaries and changing sign gives the past null boundary. The real quadratic-form theorem `eq_smul_minkowski_of_null` in [@prop-null-cone-rigidity], with spatial dimension three, therefore gives

$$
h_p(t,x)=h_p(\partial_a,\partial_a)(t^2-|x|^2)
=\lambda(p)\bar g_p(t,x),\qquad
\lambda(p)=-h_p(\partial_a,\partial_a)>0.
\tag{16}
$$

Its only algebraic hypothesis is vanishing on the full real Minkowski null cone, just verified. Positivity follows because $\partial_a$ is in the common timelike interior. Polarization turns this equality of quadratic forms into equality of symmetric bilinear forms. The displayed evaluation makes $\lambda$ smooth. Consequently

$$
h=\lambda\bar g=\Omega^2g_0,\qquad
\Omega=\sin a\sqrt\lambda>0.
\tag{17}
$$

Conversely, multiplying $g_0$ by any smooth positive factor preserves every causal tangent, its chosen future component and every causal curve. Equation (11) then proves $J_h^+=R_{\rm cap}$. This proves part 1, including the future orientation. On an open set with the same prescribed pointwise cones, the algebraic argument (16) applies immediately and gives a unique smooth positive factor there, independently of any global order on that open set.

## E.6.4 Curvature conventions and the de Sitter metric {#sec-appe-cap-curvature}

We use

$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z,
\qquad R_{ijkl}=g(R(e_k,e_l)e_j,e_i),
\tag{18}
$$

so $\operatorname{Ric}_{jl}=g^{ik}R_{ijkl}$. For a symmetric covariant tensor $S$, define

$$
(g\mathbin\wedge S)_{ijkl}
=g_{ik}S_{jl}+g_{jl}S_{ik}-g_{il}S_{jk}-g_{jk}S_{il}.
\tag{19}
$$

In dimension $m\geq3$, the Schouten tensor and Weyl tensor are

$$
P_g=\frac1{m-2}\left(\operatorname{Ric}_g-
\frac{\operatorname{Scal}_g}{2(m-1)}g\right),\qquad
W_g=R_g-g\mathbin\wedge P_g.
\tag{20}
$$

Tracing (20)'s definition of $P$ gives

$$
J_g:=\operatorname{tr}_gP_g=\frac{\operatorname{Scal}_g}{2(m-1)},\qquad
\operatorname{Ric}_g=(m-2)P_g+J_gg.
\tag{21}
$$

In particular, $P_g=0$ if and only if $\operatorname{Ric}_g=0$.

Consider $\mathbb R^{1,4}=\mathbb R\times\mathbb R^4$ with flat bilinear form
$\eta((t,v),(t',v'))=-tt'+v\cdot v'$. The cap point map is

$$
X(n,a)=(-\cot a,n/\sin a),\qquad\eta(X,X)=1.
\tag{22}
$$

It is a smooth bijection to the one-sheeted hyperboloid $H=\{\eta(X,X)=1\}$, as also stated in the [cap theorem][cap-source]. Smoothness of the inverse follows explicitly from

$$
n=\frac{v}{\sqrt{1+t^2}},\qquad
a=\arccos\!\left(\frac{-t}{\sqrt{1+t^2}}\right)\in(0,\pi).
\tag{23}
$$

The argument of arccos lies strictly between $-1$ and $1$, and the formulas recover (22), using $|v|^2=1+t^2$. Thus this is a diffeomorphism. Differentiation gives

$$
dt=\csc^2a\,da,\qquad
dv=\csc a\,dn-\csc a\cot a\,n\,da,
$$

and $n\cdot dn=0$. Therefore

$$
X^*\eta=-\csc^4a\,da^2+\csc^2a\,\sigma
+\csc^2a\cot^2a\,da^2
=\sin^{-2}a(-da^2+\sigma)=g_0.
\tag{24}
$$

The time coordinate in (22) increases with $a$, matching the prescribed future.

We derive the curvature, so the displayed curvature in the [existing §39.2.1 cap interface](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-tier2-velocity-and-de-sitter) is not an additional unproved input. Let $\mathsf D$ denote the flat ambient connection, and identify $M$ with $H$. Its position vector $X$ is a unit spacelike normal, and $\mathsf D_YX=Y$. For tangent vector fields $Y,Z$, differentiating $\eta(Z,X)=0$ gives

$$
\mathsf D_YZ=\nabla_YZ-g_0(Y,Z)X,
\tag{25}
$$

where tangential projection is torsion-free and metric-compatible, hence is the Levi-Civita connection of $g_0$. Taking the tangential part of the ambient flat-curvature identity and substituting (25) gives

$$
0=R_{g_0}(Y,Z)V-g_0(Z,V)Y+g_0(Y,V)Z.
$$

It follows, with convention (18), that

$$
R_{g_0}(Y,Z)V=g_0(Z,V)Y-g_0(Y,V)Z,
\qquad
(R_{g_0})_{ijkl}=(g_0)_{ik}(g_0)_{jl}-(g_0)_{il}(g_0)_{jk}.
\tag{26}
$$

Contraction in dimension four yields

$$
\operatorname{Ric}_{g_0}=3g_0,\quad
\operatorname{Scal}_{g_0}=12,\quad P_{g_0}=\tfrac12g_0,\quad W_{g_0}=0.
\tag{27}
$$

For a nondegenerate two-plane, (26) divided by its metric area gives sectional curvature $+1$, including the Lorentz sign in the denominator. These calculations concern the actual metric induced by (22).

## E.6.5 Conformal curvature identities and contractions {#sec-appe-cap-conformal}

We supply the tensor identities needed both for the vacuum equation and for the Weyl assertion. They hold in either signature. Let $\widehat g=e^{2u}g$, let subscripts on $u$ denote covariant derivatives for $g$, and use $g$ to raise indices. Put $s=g^{ij}u_iu_j$. The difference of the connections is

$$
\widehat\Gamma^i{}_{jk}-\Gamma^i{}_{jk}
=T^i{}_{jk}:=\delta^i_j u_k+\delta^i_k u_j-g_{jk}u^i.
\tag{28}
$$

Indeed the right-hand side is symmetric in $j,k$, and direct substitution gives
$T^r{}_{ki}g_{rj}+T^r{}_{kj}g_{ir}=2u_kg_{ij}$.
It therefore cancels $\nabla_k(e^{2u}g_{ij})$, proving metric compatibility of the resulting torsion-free connection with $\widehat g$. Uniqueness of the Levi-Civita connection proves (28).

Expansion of the curvature definition (18) gives

$$
\widehat R^i{}_{jkl}=R^i{}_{jkl}
+\nabla_kT^i{}_{lj}-\nabla_lT^i{}_{kj}
+T^i{}_{kr}T^r{}_{lj}-T^i{}_{lr}T^r{}_{kj}.
\tag{29}
$$

To exhibit the signs and all terms, lowering the first index of the two corrections with $g$ gives respectively

$$
\begin{split}
g_{ir}(\nabla_kT^r{}_{lj}-\nabla_lT^r{}_{kj})
&=g_{il}u_{jk}-g_{ik}u_{jl}-g_{jl}u_{ik}+g_{jk}u_{il},\\
g_{ir}(T^r{}_{kq}T^q{}_{lj}-T^r{}_{lq}T^q{}_{kj})
&=g_{ik}u_ju_l+g_{jl}u_iu_k-g_{il}u_ju_k-g_{jk}u_iu_l\\
&\quad-s(g_{ik}g_{jl}-g_{il}g_{jk}).
\end{split}
\tag{30}
$$

Here the Hessian symmetry follows from the torsion-free connection. The first line is $-g\wedge\nabla^2u$; the second is $g\wedge(du\otimes du-\tfrac12s g)$. Since lowering the first index for $\widehat R$ uses $\widehat g=e^{2u}g$, equations (29)–(30) prove

$$
\widehat R_{ijkl}=e^{2u}\bigl(R_{ijkl}+(g\wedge B)_{ijkl}\bigr),\qquad
B=-\nabla^2u+du\otimes du-\tfrac12s g.
\tag{31}
$$

For the contraction, (19) gives explicitly

$$
g^{ik}(g\wedge B)_{ijkl}=(m-2)B_{jl}+
(\operatorname{tr}_gB)g_{jl}.
$$

The factor $e^{2u}$ in (31) cancels the inverse-metric factor $e^{-2u}$. Tracing once more gives

$$
\begin{split}
\operatorname{Ric}_{\widehat g}
&=\operatorname{Ric}_g+(m-2)B+(\operatorname{tr}_gB)g,\\
\operatorname{Scal}_{\widehat g}
&=e^{-2u}\bigl(\operatorname{Scal}_g+
2(m-1)\operatorname{tr}_gB\bigr).
\end{split}
\tag{32}
$$

Substitution into (20) cancels the trace correction and yields

$$
P_{\widehat g}=P_g+B,\qquad
(W_{\widehat g})_{ijkl}=e^{2u}(W_g)_{ijkl}.
\tag{33}
$$

The second formula follows by subtracting
$\widehat g\wedge P_{\widehat g}=e^{2u}g\wedge(P_g+B)$
from (31). Thus the Weyl tensor with one index raised is invariant, and its fully covariant version has weight two, with no ambiguity about index convention.

For a positive smooth function $f$, put $\widehat g=f^{-2}g$ and $u=-\log f$. The Hessian and squared-gradient terms in (31) combine as

$$
-\nabla^2u+du\otimes du=f^{-1}\nabla^2f,
\qquad |du|_g^2=f^{-2}|df|_g^2.
$$

Consequently

$$
P_{f^{-2}g}=P_g+f^{-1}\nabla^2f
-\tfrac12f^{-2}|df|_g^2g.
\tag{34}
$$

The contraction $|df|_g^2$ is the Lorentzian squared norm and is not assumed nonnegative. Equations (28)–(34) prove all conformal curvature identities used below, rather than importing a curvature formula by name.

Applying (33) to (4) and (27) already proves the actual-Weyl assertion on $M$. The same argument holds on every open set with the same cones, by the local conclusion of (16). If its Ricci tensor vanishes, (21) makes its Schouten tensor zero and (20) then makes its Riemann tensor zero. The nonflat example $g_0$ in (26) shows why Weyl zero alone does not give flatness.

## E.6.6 Ricci-flat scales on arbitrary connected open domains {#sec-appe-cap-vacuum}

Let $U\subset M$ be nonempty, connected and open. By the cone algebra in E.6.3, a metric with its prescribed cones has a unique representation

$$
h=f^{-2}g_0,\qquad f\in C^\infty(U),\quad f>0.
\tag{35}
$$

There is no restriction on the topology of $U$. In this section every gradient, Hessian and squared norm without a subscript uses $g_0$.

Suppose first that $\operatorname{Ric}_h=0$. By (21), (27) and (34), this is equivalent to

$$
\nabla^2 f=\psi g_0,\qquad
\psi=\frac{|df|^2-f^2}{2f}.
\tag{36}
$$

The division is valid because $f>0$. Write $V=\operatorname{grad}f$. The Hessian equation says $\nabla_YV=\psi Y$, so its integrability condition, obtained by differentiating and using the definition of curvature, is

$$
R(Y,Z)V=(Y\psi)Z-(Z\psi)Y.
$$

Equation (26) supplies the other expression

$$
R(Y,Z)V=(Zf)Y-(Yf)Z.
$$

Subtracting gives

$$
Y(\psi+f)Z-Z(\psi+f)Y=0.
\tag{37}
$$

This forces $d(\psi+f)=0$: if that covector were nonzero at a point, choose $Y$ on which it is nonzero and a nonzero $Z$ in its kernel; (37) would be impossible. Since $U$ is connected,

$$
\psi+f=c\in\mathbb R\quad\hbox{on }U.
\tag{38}
$$

Set $L=f-c$. Equations (36) and (38) give

$$
\nabla^2L=-L g_0,\qquad
|dL|^2+L^2=c^2.
\tag{39}
$$

For the second identity, multiply the scalar expression for $\psi$ in (36) by $2f$:
$|df|^2=f^2+2f\psi=f^2+2f(c-f)=2cf-f^2=c^2-(f-c)^2$.

Use the embedding (22) and regard the following as an ambient vector-valued function on $U$:

$$
A=\operatorname{grad}L+LX\in\mathbb R^{1,4}.
\tag{40}
$$

For every tangent field $Y$, equation (25) and the first identity in (39) give

$$
\begin{split}
\mathsf D_YA
&=\nabla_Y\operatorname{grad}L
-g_0(Y,\operatorname{grad}L)X+(YL)X+LY\\
&=-LY-(YL)X+(YL)X+LY=0.
\end{split}
\tag{41}
$$

Each coordinate of $A$ therefore has zero differential. A connected open subset of a manifold is path-connected: the set reachable from a point by piecewise coordinate paths is open, and its complement is open, so connectedness gives the assertion. Hence (41) makes $A$ a single constant ambient vector on all of $U$, even when $U$ has holes. Also

$$
\eta(A,X)=L,\qquad
\eta(A,A)=|dL|^2+L^2=c^2,
\tag{42}
$$

since $\operatorname{grad}L$ is tangent and $\eta(X,X)=1$. Thus every solution has

$$
f=c+\eta(A,X),\qquad \eta(A,A)=c^2.
\tag{43}
$$

Write $A=(d,b)\in\mathbb R\times\mathbb R^4$. Equations (22) and (43) become

$$
f=c+d\cot a+\frac{b\cdot n}{\sin a}
=\frac{c\sin a+d\cos a+b\cdot n}{\sin a},\qquad
|b|^2-d^2=c^2.
\tag{44}
$$

Because $\sin a>0$, positivity of $f$ is exactly $D>0$. Equation (24) turns (35) into (5). The zero tuple gives $f=0$ and is excluded.

Conversely, take constants satisfying (6) and an open domain on which $D>0$. Put $A=(d,b)$, $L=\eta(A,X)$, and $f=c+L=D/\sin a>0$. The tangential gradient and Hessian are computed directly:

$$
\operatorname{grad}L=A-LX,\qquad
\nabla^2L=-L g_0,\qquad
|dL|^2=\eta(A,A)-L^2=c^2-L^2.
\tag{45}
$$

Indeed differentiation of $L$ against a tangent vector gives its scalar product with $A$, so $A-LX$ is the gradient; the tangential part of
$\mathsf D_Y(A-LX)=-(YL)X-LY$ is $-LY$. The norm in (45) follows by squaring $A-LX$.

Substituting (45) into (34), using $P_{g_0}=g_0/2$, gives

$$
P_h=\left(\frac12-\frac{L}{f}
-\frac{c^2-L^2}{2f^2}\right)g_0
=\frac{(f-L)^2-c^2}{2f^2}g_0=0.
\tag{46}
$$

Equation (21) proves $\operatorname{Ric}_h=0$; E.6.3 and E.6.5 give the prescribed future cones and $R_h=0$. This proves sufficiency for every allowed tuple and every allowed domain.

The constants are intrinsically determined by the positive scale. From (36) and (38),

$$
c=f+\tfrac14\Delta_{g_0}f,\qquad
A=\operatorname{grad}(f-c)+(f-c)X.
\tag{47}
$$

Here $\Delta_{g_0}f=\operatorname{tr}_{g_0}\nabla^2f=4\psi$, so this formula applies in Lorentz signature with this trace convention. A metric fixes $f>0$ uniquely in (35); (47) fixes $c,A$ and hence $c,d,b$. This proves uniqueness on any nonempty open $U$, without assuming it contains a whole time slice. Multiplication of all coefficients by $k>0$ replaces $h$ by $k^{-2}h$; it is a different metric unless $k=1$. Changing every sign leaves the squared metric expression unchanged wherever $D\ne0$, but exchanges its positive and negative denominator domains. It cannot give a second positive denominator on the same nonempty $U$.

The same computation classifies germs: each positive germ determines exactly one tuple by (47), and this tuple supplies its continuation wherever its denominator is positive. Continuation along different paths cannot change it, by (41) or (47).

## E.6.7 Positive domains, zero boundaries and global nonexistence {#sec-appe-cap-domains}

Fix a nonzero tuple satisfying (6). Necessarily

$$
r:=|b|=\sqrt{c^2+d^2}>0,\quad e:=b/r\in S^3,
\quad F(a):=c\sin a+d\cos a,\quad s(a):=F(a)/r.
\tag{48}
$$

Equivalently, the full coefficient domain before imposing positivity on $U$ is uniquely parametrized by $r\in(0,\infty)$, $(c/r,d/r)\in S^1$, and $e\in S^3$. These give the one scale parameter and four shape parameters of the stated family, with no further identification. Positivity on $U$ is exactly the strict inequality in (49) at every one of its points.

Cauchy–Schwarz applied to $(c,d)$ and $(\sin a,\cos a)$ gives $-1\leq s(a)\leq1$. At a fixed $a$,

$$
P_D\cap(S^3\times\{a\})
=\{n:e\cdot n>-s(a)\}\times\{a\}.
\tag{49}
$$

If $-1<s(a)<1$, this is the proper open round cap centred at $e$ with radius $\arccos(-s(a))$. If $s(a)=1$, it is $S^3\setminus\{-e\}$. If $s(a)=-1$, it is empty. The strict inequality explains both equality cases; neither a full slice at $s=1$ nor a point slice at $s=-1$ is to be inserted.

Equality $s(a)=-1$ means $(\sin a,\cos a)=(-c/r,-d/r)$. It occurs in $(0,\pi)$ precisely when $c<0$, and then at a unique $a_-$ determined by

$$
\sin a_-=-c/r,\qquad\cos a_-=-d/r.
\tag{50}
$$

If $c\geq0$, the time projection of $P_D$ is all $(0,\pi)$. If $c<0$, it is $(0,a_-)\cup(a_-,\pi)$. Each nonempty slice (49) is path-connected and contains $e$. To see the needed connection to $e$, a point in that slice is never $-e$; moving to $e$ along the shorter great-circle arc decreases its distance from $e$, so preserves the strict cap inequality, including the punctured-sphere case. The vertical line $n=e$ stays positive over each interval of this time projection because $D(e,a)=r(1+s(a))>0$. Joining first within a slice and then along this line proves that the inverse image of each interval is path-connected. No path can cross an empty time slice. This proves exactly one component for $c\geq0$, and exactly two for $c<0$, with no additional components.

The zero boundary has an exact null identity. In the smooth product metric $\bar g$,

$$
\begin{split}
|dD|_{\bar g}^2
&=-(c\cos a-d\sin a)^2+|b|^2-(b\cdot n)^2\\
&=F(a)^2-(b\cdot n)^2
=\bigl(F(a)-b\cdot n\bigr)D.
\end{split}
\tag{51}
$$

The second equality uses $F^2+(F')^2=c^2+d^2=r^2$. Thus at every zero with $dD\ne0$, the implicit-function theorem makes $\{D=0\}$ a smooth hypersurface with a nonzero null normal. This is the null-hypersurface statement for the conformal background $\bar g$, equivalently for $g_0$; the singular metric $D^{-2}\bar g$ is not being evaluated at its zero denominator.

For completeness the following formulas describe all the zero sets and their critical points inside $M$.

**The case $c>0$.** There is a unique $a_+\in(0,\pi)$ with
$\sin a_+=c/r$ and $\cos a_+=d/r$. Set
$\tau=a-a_+$ and $\chi=\delta(n,-e)$. Then

$$
D=r(\cos\tau-\cos\chi),\quad
P_D=\{\chi>|\tau|\},\quad \{D=0\}=\{\chi=|\tau|\}.
\tag{52}
$$

Indeed $F=r\cos\tau$ and $b\cdot n=-r\cos\chi$. Throughout $M$, $|\tau|<\pi$ and $0\leq\chi\leq\pi$, so the equivalences follow from strict monotonicity of cosine on $[0,\pi]$. The unique critical zero is $(n,a)=(-e,a_+)$, the vertex $\chi=\tau=0$. In spatial normal coordinates at this vertex,
$D=(r/2)(\chi^2-\tau^2)+O(\chi^4+\tau^4)$, and its Hessian is $r\bar g$. Away from the vertex the zero hypersurface is regular and null by (51). At the time $a_+$, its positive slice is exactly the punctured sphere in (49).

**The case $c<0$.** Use $a_-$ from (50), $\tau=a-a_-$, and $\chi=\delta(n,e)$. Then

$$
D=r(\cos\chi-\cos\tau),\quad
P_D=\{\chi<|\tau|\},\quad \{D=0\}=\{\chi=|\tau|\}.
\tag{53}
$$

Its two positive components are exactly
$\{a<a_-,\ \chi<a_--a\}$ and
$\{a>a_-,\ \chi<a-a_-\}$. The unique critical zero is $(e,a_-)$. There,
$D=(r/2)(\tau^2-\chi^2)+O(\tau^4+\chi^4)$, and its Hessian is $-r\bar g$. In particular the entire positive slice at $a_-$ is absent, including the vertex itself. The remaining zero points are regular and null.

**Both signs when $c=0$.** (6) forces $d=\pm r$, so no zero or sign choice of $d$ is omitted. For $d=r$, put $\chi=\delta(n,-e)$; for $d=-r$, put $\chi=\delta(n,e)$. The two respective formulas are

$$
\begin{array}{c|c|c|c}
&D&P_D&\{D=0\}\\ \hline
d=r&r(\cos a-\cos\chi)&\chi>a&\chi=a\\
d=-r&r(\cos\chi-\cos a)&\chi<a&\chi=a .
\end{array}
\tag{54}
$$

Every zero is regular in $M$, since $\partial_aD=-d\sin a\ne0$. In the closed product cylinder, each displayed cone would have its vertices at $a=0,\chi=0$ and $a=\pi,\chi=\pi$. Both faces are excluded here. The positive domain in either case has one component, as already proved.

These lists exhaust the critical zeros. Indeed the spatial differential of $D$ is $b-(b\cdot n)n$, which vanishes exactly at $n=\pm e$. At a zero this requires $F=\mp r$, respectively, and hence $F'=0$. The equality cases in Cauchy–Schwarz are exactly (50), (52), or, when $c=0$, the excluded endpoints in (54). The expansions in (52)–(53) follow directly from $\cos x=1-x^2/2+O(x^4)$; the Hessians are nondegenerate Lorentz forms. Thus the word vertex denotes an actual critical point of the defining function, not a smooth null hypersurface point.

Every zero just listed is on the relative boundary of the positive domain (or of a specified positive component when its cone wing meets that component). At a regular zero, changing a coordinate along which $dD\ne0$ changes sign. At a vertex, (52) or (53) exhibits positive points arbitrarily close; (52) has the one exterior positive component, whereas (53) has one positive wing on each side. Conversely the boundary in $M$ of a component of $P_D$ can contain only zeros: if a boundary point had $D>0$, a small connected positive neighborhood would join it to that component and make it interior, and if $D<0$ a neighborhood would miss the component. Equations (52)–(54) specify which zero points each component approaches.

The endpoint limits of the defining function are

$$
D(n,0)=d+b\cdot n,\qquad D(n,\pi)=-d+b\cdot n.
\tag{55}
$$

For $c\ne0$, $r>|d|$, so the zeros on either limiting face are ordinary nonextremal spherical level sets. For $c=0$ the levels reach the extremal poles described in (54). These are limits in the closed product cylinder, not additional cap labels or assumed extensions of the metric. No endpoint bound on $\Omega$ or $D^{-1}$ is imposed.

We now verify the maximality assertion for arbitrary $U$. Its uniquely determined tuple gives a smooth positive metric on the whole component of $P_D$ containing $U$. If the original metric extends to a connected open $V\subset M$, with the same cones and zero Ricci tensor, the classification in E.6.6 gives constants on $V$. On the nonempty open overlap with $U$, uniqueness (47) identifies those constants with the original ones. Thus $V\subset P_D$, and connectedness keeps it in the same component. The component itself is therefore the full maximal connected positive extension. An artificial boundary of $U$ inside this component, including a hole, is removable by this formula. A zero of $D$ is a boundary of the positive scale: the component metric has
$h(\partial_a,\partial_a)=-D^{-2}$, which diverges along its positive points approaching that zero, and so has no continuous tensor extension through it on the fixed labelled manifold. This fixed-coordinate obstruction is consistent with $R_h=0$; it supplies no curvature-blowup assertion and no claim of geodesic completeness or of a maximal extension after changing the underlying manifold.

Finally, no allowed scale is positive on all of $M$. For every fixed $a$, take $n=-e$. Cauchy–Schwarz gives

$$
D(-e,a)=F(a)-r\leq0.
\tag{56}
$$

Even the equality case is excluded by strict positivity. Hence every positive domain misses at least one point on each entire time slice. In particular the class in part 2 is empty for $U=M$. This proves parts 2–4 and all the stated domain alternatives.

If the empty open set is admitted as a connected domain by convention, it carries the single empty metric restriction and all cone and curvature assertions are vacuous. Coefficients cannot be recovered from empty data; uniqueness and the nonzero-tuple parametrization above expressly require nonempty $U$.

## E.6.8 Source scope and physical interpretation {#sec-appe-cap-scope}

Part 2 of the native reconstruction [@thm-ch39-axiom-omega-complete-rank-five-isomorphism], the [cap theorem][cap-source], the null-cone algebra [@prop-null-cone-rigidity] and the [existing de Sitter interface](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-tier2-velocity-and-de-sitter) supply the comparison model, distinct labels and reference metric. The native reconstruction retains every hypothesis in E.6.1; feature rank five supplies its required $\mathbb R^5$ realization. A reference metric or a single Minkowski conformal chart does not answer the questions of all positive factors, arbitrary connected vacuum domains, parameter uniqueness and continuation; E.6.3–E.6.7 give those deductions.

In the cap source, `cap_subset_iff` gives (7), while `cap_causal_order` gives label uniqueness, the bijection (22) and the future-causal inequality for ambient point differences. Every application requires radii strictly in $(0,\pi)$. The curve-defined equality (11) is proved in E.6.2. In the null-cone source, `eq_smul_minkowski_of_null` applies in every spatial dimension; (16) uses dimension three and separately verifies the $(-+++)$ sign, polarization, smooth positivity and future orientation. The [cap source][cap-source] and [null-cone source][null-source] links identify a fixed published revision. This section retains the existing evidence scope of the book's frozen-declaration references. The actual metric, curvature and Ricci tensor in (24)–(27) are not part of the formal statement `cap_causal_order`. The connection and curvature identities (28)–(34) are derived in the text. The complete metric and domain classification is an `ARGUED` written argument; it adds no Lean kernel validation or claim of a general native classification.

The [existing conformal compactification result](ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-penrose-carter-compactification-and-kruskal-4d) supplies context for Minkowski and de Sitter charts. A single chart cannot replace the exhaustive classification here, and its Schwarzschild clauses are not used. [§33.2](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave) and [§38.3](ch39-s03-spinors-and-spacetime.md) retain the extra paravector, conjugation, future and clock inputs, and the distinction between Euclidean spinor calculations and Lorentzian dynamics. They are not additional premises for (36). The [discussion of Riemann's spectral manifold](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md) gives constant-curvature, anisotropy and positive-definite examples; their positive-definite norm decompositions do not directly give Lorentzian curvature arguments. The actual Lorentzian tensor conclusions here follow from (26) and (28)–(34).

Choosing a native basepoint or quaternionic representation does not identify a physical observer or clock. Interpreting caps as physical events, converting to physical length or time units, acquiring a metric-to-native map, identifying an actual nonzero tidal field, and supplying matter, dynamics and coupling remain `MODEL/OPEN`. An algebraic Weyl tensor or candidate $T$ on a stipulated background does not automatically become actual metric curvature. The supplied arithmetic/RH input has not selected a conformal factor, field equation or physical scale. The obstruction (56) concerns this fixed cap conformal structure; it gives no universal obstruction to other native constructions, other Lorentz geometries or gravity. The book's accounting remains **4/4 model witnesses and 0/4 first-principles bridges**.

[cap-source]: https://github.com/the-omega-institute/trureturing/blob/9fd8cef1f692c3c7fa94edf43e8f6e55148532cb/D5/S3/Quantum/AURICOmega/CapCausalOrder.lean
[null-source]: https://github.com/the-omega-institute/trureturing/blob/9fd8cef1f692c3c7fa94edf43e8f6e55148532cb/D5/S0/Certificates/MinkowskiNullConeRigidity.lean

## E.6.9 Bridge audit for gauge theory, action, thermodynamics and computation {#sec-appe-spacetime-audit}

The metric classification above fixes the cones and vacuum scales of the round-cap model. Physical and computational corollaries still require their own bridge conditions to be checked individually.

The fifth audit group covers both Corollary [@cor-ch32-minkowski-holonomy-and-second-law] and the sixth Corollary [@cor-ch32-bargmann-holonomy-and-path-product]: separating endogenous Layer-1 projective Berry holonomy from Layer-2 spacetime gauge bundles, tracing the four-rung conditional ladder from discrete Bargmann chains to stationary action $\delta S = 0$, and locking the thermodynamic arrow of time and complexity boundaries:

$$
\text{Lorentz split (T3)} \;\xrightarrow{\;\text{null rigidity}\;}\; c\,\eta_{\mu\nu}, \quad P(\mathbf{n})\text{ Berry }\mathrm{U}(1)\text{ (Layer 1)} \;\neq\; \{\mathcal{H}_x, U_{xy}\}_{\text{Layer 2}}, \quad \operatorname{Tr}(R_0\cdots R_n) \;\xrightarrow{\;H\text{ (H6) + measure (H9) + stat. phase}\;}\; \delta S = 0.
$$

::: {.remark #rem-appe-spacetime-chain title="Deduction Chains V–VI Joint Audit: Minkowski Null Cone, Endogenous Berry Holonomy vs. Spacetime Gauge Bundles, Stationary-Action Ladder, Unital Pinching Entropy, and Paid-Comparison Boundaries (LEAN ✓, Manual Countermodels, and OPEN Frontier)"}
**Exact Bridge Conditions and Countermodels Across Five Physical and Computational Corollaries.**

1. **Euclidean Rotation and $\mathcal{Cl}_{3,0}$ Pseudoscalar Sign vs. Minkowski Hyperbolic Null-Cone Rigidity (`T3` + `LEAN ✓`)**:
   Compact Euclidean signature $t^2 + \|\mathbf{x}\|^2$ admits no causal light cone; although volume closure in $\mathcal{Cl}_{3,0}(\mathbb{R})$ yields the endogenous algebraic minus sign $\mathbf{I}_3^2 = -1$ and paravector determinant $c^2 dt^2 - d\mathbf{x}^2$ ([§33.2](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave), `MODEL` + `manual derivation`), promoting that algebraic quadratic form to a globally hyperbolic $(1, d)$ spacetime PDE causal cone still requires the explicit `T3` Lorentzian cone selection, whereupon [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) (`LEAN ✓`) proves that any real quadratic form vanishing on $t^2 - \|\mathbf{x}\|^2 = 0$ is globally a scalar multiple of the Minkowski metric.
2. **Raw Clifford Single-Fiber Flatness vs. Endogenous Layer-1 Berry Holonomy vs. Layer-2 Spacetime Gauge Bundles (Layer 1 vs. `T2` Layer 2 + `LEAN ✓`)**:
   - **Flatness of Raw Unprojected Clifford Vector Multiplication (`manual derivation`)**: Within one fixed global Clifford algebra $\mathcal{Cl}(V, q_+)$, taking edge transport to be **raw unprojected unit-vector multiplication** $\mathrm{CMP}_{\mathrm{glob}}(a, b) = a b$ ($a^2 = b^2 = c^2 = \mathbf{1}$) collapses around every $3$-vertex loop via

     $$
     \mathrm{CMP}_{\mathrm{glob}}(a, b)\,\mathrm{CMP}_{\mathrm{glob}}(b, c)\,\mathrm{CMP}_{\mathrm{glob}}(c, a) \;=\; (ab)(bc)(ca) \;=\; a(b^2)(c^2)a \;=\; a^2 \;=\; \mathbf{1},
     $$

     leaving raw vector edge products identically flat.
   - **Endogenous Layer-1 Rank-One Projective $\mathrm{U}(1)$ Berry–Hopf Holonomy (`LEAN ✓` + `Literature`)**: By contrast, once states on the same single fiber are represented by rank-one pure-state projectors $P(\mathbf{n}) = \frac{1}{2}(I_2 + \mathbf{n}\cdot\boldsymbol{\sigma})$ ($\|\mathbf{n}\|=1$), the frozen theorems [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch) and [`explicit_qubit_orientation`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.explicit_qubit_orientation) ([@cor-ch32-bargmann-holonomy-and-path-product], `LEAN ✓`) prove directly that the octant loop $\operatorname{Tr}\bigl(P(\mathbf{e}_3)P(\mathbf{e}_1)P(\pm\mathbf{e}_2)\bigr) = \frac{1 \pm i}{4} \notin \mathbb{R}$! On the Hopf bundle $S^1 \hookrightarrow S^3 \to S^2$, Layer-1 pure-state ray space $S^2 = \mathrm{SU}(2)/\mathrm{U}(1)$ already possesses nontrivial endogenous projective $\mathrm{U}(1)$ Pancharatnam–Berry curvature $\gamma_B \equiv -\frac{1}{2}\Omega = -\frac{3}{2}V_{\mathrm{sector}} \pmod{2\pi}$ ([§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral), `manual derivation` + `Literature`; extending to degenerate-subspace non-Abelian Wilczek–Zee $\mathrm{U}(k)$ holonomy in `Literature` and Cartan–CCWZ coset geometry in [§33.4](ch34-s16-coset-breaking-and-conservation.md#sec-ch34-coset-breaking-conservation-towers)).
   - **Layer-2 Spacetime-Indexed Site Fibers and Yang–Mills Dynamics (`LEAN ✓` + `OPEN`)**: Endogenous Berry curvature lives as fixed kinematic geometry over state space $S^2$, **not** as an independently varying spacetime gauge potential $A_\mu(x)$ over $M_4$. Spacetime gauge theory still ascends to Layer 2 (`H8`) by introducing **independent site fibers $\{\mathcal{H}_x\}$ and edge transport $U_{xy}$**: on a finite connected directed graph with spanning tree $T$ and nonempty anchor set $r \in R \subseteq V$ ($|V|=n, |E|=m, |R|=k$), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) (`LEAN ✓`) proves that anchored gauge orbits are homeomorphic to $\operatorname{Fin}(m + k - n) \to \mathrm{Circle}$, classified by **$(m + 1 - n)$ fundamental chord-loop holonomies plus $(k - 1)$ relative root-to-anchor tree-path phases** (reducing to $m + 1 - n$ pure cycle holonomies when $k = 1$), while dynamical Yang–Mills field equations $D_\mu F^{\mu\nu} = J^\nu$ and the `3+1D` continuum mass gap—alongside massless spin-$2$ Einstein field equations and the ab initio origin of three fermion generations and continuous Standard Model couplings (see [§33.5](ch34-s24-interaction-sign-and-sagitta-composition.md#sec-ch34-interaction-sign-and-sagitta-composition)–[§33.6](ch34-s25-generations-and-quantitative-boundary.md#sec-ch34-generations-and-quantitative-boundary), [@prob-ch34-gravity-dynamics-and-coupling], and [@prob-ch34-sm-generations-and-couplings])—remain `H9` / `T4` `OPEN` problems.
3. **Discrete Bargmann Chains vs. Continuum Path Integrals and Stationary Action $\delta S = 0$ (`LEAN ✓` + `H6`/`H9` Countermodels + `Literature`)**:
   - **Single-Chain Identity and Two-Hamiltonian Finite Countermodel (`LEAN ✓` + `manual derivation`)**: [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product) (`LEAN ✓`) gives the cyclic overlap invariant $\operatorname{Tr}(R_0 \cdots R_n) = \bigl(\prod_{j=0}^{n-1}\langle\Psi_j, \Psi_{j+1}\rangle\bigr)\langle\Psi_n, \Psi_0\rangle$ of a **single** discrete outer-product chain. Pure state-space overlaps alone cannot fix dynamical history weights: on the exact same qubit state space $\mathbb{C}^2$, choosing $H_0 = 0$ ($U_0(t) = I_2$) versus $H_1 = \hbar\omega\sigma_z$ ($U_1(t) = e^{-i\omega t\sigma_z}$) yields distinct return probabilities $|\langle + \mid U_0(t)\mid +\rangle|^2 = 1$ versus $|\langle + \mid U_1(t)\mid +\rangle|^2 = \cos^2(\omega t)$—refuting any claim of deriving propagator dynamics without `H6` Hamiltonian input.
   - **Continuum Measure Regularization (`H9`) and Asymptotic Stationary Phase $\delta S = 0$ (`Literature`)**: After inserting $I = \sum_\alpha P_\alpha$ under a chosen $H$, smooth Lie-group splitting obeys [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product) (`LEAN ✓`, $O(1/N)$ sagitta decay), whereas passing to continuous spin coherent-state or configuration-space functional integrals requires `H9` continuum measure/regularization input (Klauder 1979 coherent-state Wiener regularization, Wiener/Kac Euclidean measure, and Cameron's 1960 theorem ruling out bounded-variation complex measures for real-time oscillatory kernels; cf. [§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral) on smooth Trotter arcs vs. diffusive Feynman–Itô $\epsilon \sim 1/\sqrt{N}$ rough paths). Only in the short-wavelength / large-phase regime $\hbar \to 0^+$ does Cornu-spiral destructive interference select stationary action $\delta S = 0$ (`Literature`, NIST/Olver stationary phase; stationary points need not be global minima and receive $O(\hbar)$ corrections at finite scale).
4. **Isentropic Unitary & Active Reset Cooling vs. Unital Coarse-Grained Second Law (`T2` Layer 2 + `LEAN ✓`)**:
   - **Two Finite-Dimensional Countermodels (`manual derivation`)**: (i) Pure unitary evolution $\rho \mapsto U \rho U^\dagger$ preserves eigenvalues, giving $\Delta S_{\mathrm{vN}} = 0$ (no arrow of time); (ii) the non-unital active reset channel $T_{\mathrm{reset}}(\rho) = |0\rangle\langle 0|$ (dumping entropy into an untracked cold reservoir, $T_{\mathrm{reset}}(I_2) = 2|0\rangle\langle 0| \neq I_2$) strictly lowers local entropy on $\rho_* = \frac{1}{2}I_2$:

     $$
     \Delta S_{\mathrm{vN}}(\rho_*) \;=\; S_{\mathrm{vN}}\bigl(|0\rangle\langle 0|\bigr) - S_{\mathrm{vN}}\!\left(\tfrac{1}{2}I_2\right) \;=\; 0 - \log 2 \;=\; -\log 2 \;<\; 0!
     $$

   - **Layer-2 Unital Pinching Bridge (`LEAN ✓`)**: Monotonic entropy production requires **unital (doubly stochastic, reservoir-free) orthogonal-basis record pinching $\mathcal{E}_P(I) = I$** (`T2` Layer 2), under which [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) (`LEAN ✓`) proves the exact relative-entropy law $\Delta S_{\mathrm{vN}} = S(\mathcal{E}_P(\rho)) - S(\rho) = D(\rho \,\|\, \mathcal{E}_P(\rho)) \ge 0$ (for finite-window predictive sufficient-statistic distillation and the Past-Hypothesis / $\Lambda_{\mathrm{cos}}$ anti-circularity boundary governing a shared cosmic arrow of time, see [§34.10](ch34-s22-memory-renormalization-and-learning.md#sec-ch34-memory-renormalization-and-learning)–[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md#sec-ch34-cosmological-arrow-and-horizon-floor) and [@prob-ch34-past-hypothesis-and-cosmological-constant]).
5. **Reversible Paid Name Comparison, Stereographic Black-Box Relativization vs. Open Complexity Lower Bounds (`LEAN ✓` + `Literature` + `OPEN`)**:
   At the discrete computational bedrock, [`name_compare_run`](lean:D5/S0/Computability/BinaryNameComparison.name_compare_run) (`LEAN ✓`) proves that for any binary words $a, b$, the reversible machine `compareMachine` halts within at most **$2(|a| + |b|) + 4$** steps ($4\ell + 4$ steps when $|a| = |b| = \ell$) while restoring $a$, $b$, and the context stack intact. Furthermore, [§36.7–§36.8](ch38-s06-uncompleted-horizon.md#sec-ch38-uncompleted-horizon-godel-pnp) pairs North-Pole stereographic blind-spot duality $\Pi_N : S^D\setminus\{N\}\xrightarrow{\sim}\mathbb{R}^D$ (an illustrative picture, `MODEL`, with no mathematical link to the BGS theorem) with the Baker–Gill–Solovay relativization barrier (1975, `Literature`: there exist black-box language pairs $A, B$ with $\mathrm{P}^A = \mathrm{NP}^A$ and $\mathrm{P}^B \neq \mathrm{NP}^B$), explaining why relativizing black-box diagonalization cannot settle unrelativized $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ ([@prob-ch38-unrelativized-p-vs-np-and-independence]), which remains strictly marked red `OPEN` (`T4` / `H9`).
:::
