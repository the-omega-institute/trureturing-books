# 16.3 Finite Gate Words and Three-Dimensional Polytope Approximation {#sec-finite-gate-polytope}

So far we have treated rotation angles $\theta$ and $\phi_k$ as continuous real parameters. In fault-tolerant quantum architectures ([Chapter 14](ch14-cloning-codes-and-braids.md)), however, hardware provides only a **finite discrete gate alphabet** — typically the Clifford+$T$ pair $\{H, T\}$.

To contrast **exact generation by continuous two-axis circles** with **polytope approximation by finite words over a discrete gate set**, let us first state the continuous two-axis theorem from `D5/S3/Geometry/TwoAxisFiniteRotation.lean`. Let $\mathrm{Space} = \mathrm{EuclideanSpace}\,\mathbb{R}\,(\mathrm{Fin}\,3) \cong \mathbb{R}^3$ and $\mathrm{Orthogonal} = \mathrm{Space} \simeq_{\mathrm{li}}[\mathbb{R}] \mathrm{Space}$, with $\mathrm{determinant}(R) = \mathrm{LinearMap.det}(R.\mathrm{toLinearMap})$. For any vector $a \in \mathrm{Space}$, the full **continuous axis circle** is

$$
\mathrm{axisCircle}(a) = \bigl\{R : \mathrm{Orthogonal} \;\big|\; \mathrm{determinant}(R) = 1 \land R(a) = a\bigr\},
$$

and `IsAxisWord a b l` means every element of $l : \mathrm{List}\,\mathrm{Orthogonal}$ lies in $\mathrm{axisCircle}(a)$ or $\mathrm{axisCircle}(b)$ (where `wordGroup` takes finite products without topological closure). Whenever $a, b$ have strictly positive Gram determinant ($\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2\norm{b}^2$, with no normalization assumption on $a, b$), every proper rotation $R \in \mathrm{SO}(3)$ is an exact finite product of letters from $\mathrm{axisCircle}(a) \cup \mathrm{axisCircle}(b)$.

::: {.proposition #prop-two-axis-finite-word title="Exact Finite-Word Generation of SO(3) by Two Non-Collinear Continuous Axis Circles" lean="D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word"}
Let $a, b \in \mathrm{Space}$ satisfy the strict Cauchy–Schwarz inequality

$$
\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2 \cdot \norm{b}^2.
$$

Then for every orthogonal linear isometry $R : \mathrm{Orthogonal}$ with $\mathrm{determinant}(R) = 1$, there exists a finite list $l : \mathrm{List}\,\mathrm{Orthogonal}$ such that

$$
\mathrm{IsAxisWord}(a, b, l) \;\land\; l.\mathrm{prod} = R.
$$
:::

::: proof
The strict inequality $\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2 \norm{b}^2$ ensures that $a$ and $b$ are linearly independent in $\mathbb{R}^3$. Because each letter may be chosen with an **arbitrary continuous rotation angle** from the full circle $\mathrm{axisCircle}(a)$ or $\mathrm{axisCircle}(b)$, alternating a finite number of rotations around $a$ and $b$ (generalized Euler-angle factorization) transports the axis $a$ to $R(a)$ and then aligns the orthogonal plane via a final rotation in $\mathrm{axisCircle}(a)$, yielding $l.\mathrm{prod} = R$ exactly. The full proof is checked by the Lean kernel.
:::

For the continuous factorization, we can count how many times the second circle is used. Let $a,b$ be nonparallel unit vectors, let $A$ and $B$ be their axis circles, and put
\[
\delta=\arccos|\langle a,b\rangle|,\qquad \beta=\arccos\langle a,Ra\rangle .
\]
Each letter is labeled by the circle selected for that factor, including any factor equal to the identity.

::: {.theorem #thm-two-axis-exact-aba title="Exactly when one second-axis rotation suffices" lean="D5/S3/Geometry/Rotations/TwoAxisPaidRotation.aba_iff"}
For a proper rotation $R$, there exist $T,U\in A$ and $S\in B$ with $R=TSU$ if and only if
\[
\langle a,Ra\rangle\ge 2\langle a,b\rangle^2-1,
\]
or equivalently $\beta\le 2\delta$.
:::

::: {.proof #pf-two-axis-exact-aba}
Orient $b$ so $c=\langle a,b\rangle\ge0$. This leaves $B$ unchanged. Write $a=cb+v$ with $v\perp b$. As $S$ rotates $b^\perp$ by angle $\theta$, the inner product $\langle a,Sa\rangle=c^2+(1-c^2)\cos\theta$ ranges from $2c^2-1$ to $1$. The circle $A$ is transitive on each latitude about $a$. If $Ra$ is within the stated cap, choose $S$ and then $T\in A$ with $TSa=Ra$. The rotation $U=(TS)^{-1}R$ fixes $a$. Conversely $U$ fixes $a$ and $T$ preserves its latitude, so $R=TSU$ gives the same range.
:::

::: {.theorem #thm-two-axis-second-axis-minimum title="The minimum number of second-axis letters" lean="D5/S3/Geometry/Rotations/TwoAxisPaidRotation.second_axis_count"}
The minimum number of letters labeled $B$ in a word for $R$ is
\[
n=\left\lceil \frac{\beta}{2\delta}\right\rceil .
\]
An attaining word has $n$ letters labeled $B$ and $n+1$ slots labeled $A$, including any identity factors.
:::

::: {.proof #pf-two-axis-second-axis-minimum}
One $B$-letter changes the angular distance to $a$ by at most $2\delta$. Indeed a rotation fixing $b$ moves $a$ itself by at most $2\delta$, by the spherical triangle inequality through $b$. A letter from $A$ preserves the angular distance to $a$. Following $a$ under the word from its start to $Ra$ therefore gives $\beta\le 2n\delta$. For the other direction, move from $a$ to $Ra$ along a meridian in $n$ steps of angular length at most $2\delta$. The meridian rotation in each step admits the factorization above. Adjacent $A$-factors combine. Any residual rotation fixing $a$ fits in the final $A$-slot. If $\beta=0$, the rotation already lies in $A$.
:::

If both axis circles cost one per use, a shortest word can alternate between them. Two adjacent factors from the same circle combine into one. Choose the signs of the unit axes so their angle is $\delta\in(0,\pi/2]$. Write an alternating schedule in the order in which the rotations act. Let $x$ be its first axis, $y$ its last axis and $\ell$ its length.

::: {.theorem #thm-two-axis-alternating-length title="A prescribed alternating schedule" lean="D5/S3/Geometry/Rotations/TwoAxisUniformRotation.alternating_schedule_iff"}
For $\ell\ge 3$, a proper rotation $R$ fits this schedule exactly when
\[
\angle(y,Rx)\le(\ell-1)\delta.
\]
For two slots the criterion is $\angle(y,Rx)=\delta$. A single slot requires $Rx=x$, and the empty word represents the identity.
:::

::: {.proof #pf-two-axis-alternating-length}
Start at $x$ and track the angle to the axis in use. The first rotation fixes $x$. A change of axis accounts for one side of length $\delta$ in the [prescribed-axis latitude band](lean:D5/S3/Geometry/Rotations/AxisWordLatitude.prescribed_axis_word). For $\ell\ge3$ the side list $0,\delta,\ldots,\delta$ gives exactly the angles from $0$ to $\min\{\pi,(\ell-1)\delta\}$ about $y$. For two slots the band is the singleton $\{\delta\}$. If a product $S$ with the prescribed slots sends $x$ to $Rx$, then $S^{-1}R$ fixes $x$. Multiply this residual into the first rotation to obtain $R$ with the same schedule.
:::

For each odd length only the two same-axis endpoint angles are needed. For each even length only the two crossed endpoint angles are needed. Testing the small lengths separately gives the minimum for an individual rotation.

::: {.theorem #thm-two-axis-uniform-length title="Lowenthal's sharp uniform length" lean="D5/S3/Geometry/Rotations/TwoAxisUniformRotation.uniform_word_length"}
With $n=\lceil\pi/\delta\rceil$, every proper rotation has a word of length at most $n+1$, and some proper rotation needs $n+1$.
:::

::: {.proof #pf-two-axis-uniform-length}
An alternating schedule of $n+1$ slots reaches every latitude because $n\delta\ge\pi$. For sharpness, if $n$ is odd, take the half-turn about the normal to the plane of $a,b$. It sends each axis to its negative. If $n$ is even, take the half-turn about $a-b$. It sends $a$ to $-b$ and $b$ to $-a$. In each case a positive length $\ell\le n$ of the same parity as $n$ would need endpoint angle $\pi$. A length of the other parity would need $\pi-\delta$ and satisfies $\ell\le n-1$. Both cases contradict the angular bound because $(n-1)\delta<\pi$. The half-turn is nonidentity, so zero slots also fail.
:::

Lowenthal proved the uniform formula in 1971. Hamada gives the endpoint minima in Lemma 6, equations (48)–(49), and the uniform bound in Theorem 1 and Appendix F.
[Lowenthal, *Uniform Finite Generation of the Rotation Group*](https://doi.org/10.1216/RMJ-1971-1-4-575) · [Hamada, *The Minimum Number of Rotations About Two Axes for Constructing an Arbitrarily Fixed Rotation*](https://arxiv.org/pdf/1401.0153v2)

The length bound above uses arbitrary continuous angles. We now fix the gate alphabet $\{H,T\}$ and describe **the finite-$L$ state orbit and Liu Hui's three-dimensional *gēyuánshù* (*circle-cutting* polytope approximation)** (Figure 16, Panel II):

1. **Operator groups $\mathrm{SU}(2)/\mathrm{PU}(2)$ versus the Bloch sphere $S^2$**: Let $H = (X + Z)/\sqrt{2}$ and $T = \operatorname{diag}(1, e^{i\pi/4})$. Modulo global phase, $[H], [T] \in \mathrm{PU}(2) \cong \mathrm{SO}(3)$; in $\mathrm{SU}(2)$, we take unimodular lifts $\tilde{H} = i H$ and $\tilde{T} = e^{-i\pi/8} T$ with $\det\tilde{H} = \det\tilde{T} = 1$. Recall that $\mathrm{SU}(2) \to \mathrm{SO}(3)$ is a $2$-to-$1$ cover with $\mathrm{SU}(2) \cong S^3$ and $\mathrm{SO}(3) \cong \mathbb{R}\mathrm{P}^3$ — neither $3$-dimensional group manifold equals the $2$-sphere $S^2$!
2. **The finite-word reachable orbit $\mathcal{S}_L \subset S^2$ of a fixed initial state**: Fix an initial Bloch vector $\vv{r}_0 \in S^2$ (e.g., $\vv{r}_0 = \vv{e}_z$). For each word-length budget $L \in \mathbb{N}$, define the word set $\mathcal{W}_L = \{w \in \{H, T\}^* : |w| \le L\}$ (including the empty word) and the reachable state orbit

   $$
   \mathcal{S}_L = \bigl\{R_w \vv{r}_0 \;\big|\; w \in \mathcal{W}_L\bigr\} \subset S^2.
   $$

   Note that $\mathcal{S}_L$ is the orbit of a **fixed initial state $\vv{r}_0$**, not the full $3$-parameter gate space; using $|w| \le L$ ensures monotonic nesting $\mathcal{S}_L \subseteq \mathcal{S}_{L+1}$ with $|\mathcal{S}_L| \le \sum_{j=0}^L 2^j = 2^{L+1} - 1$ (collisions can reduce the count).

::: {.viz src="gate-word-polytope" preset="one" height="500"}
**Length 1: a segment.** The north pole is fixed by $T$, and only $H$ carries it to $\vv{e}_x$: the two cyan points span a segment, nothing like a polytope yet. The amber target sits on $\vv{e}_x$, the word $H$ hits it exactly, and there is no magenta gap; violet marks the axes of $H$ and $T$.
:::

3. **The Euclidean convex hull $P_L = \operatorname{conv}(\mathcal{S}_L)$ and geodesic polytopes**: The Euclidean convex hull $P_L = \operatorname{conv}(\mathcal{S}_L) \subset \mathbb{R}^3$ is a finite-vertex convex polytope inscribed in the unit ball. For the north-pole initial state $\vv{r}_0 = \vv{e}_z$, $P_L$ is a point, segment, and planar polygon at $L = 0, 1, 2$, respectively (do not claim $P_L$ is $3$-dimensional for every $L$!). When $P_L$ is $3$-dimensional, its facets are **flat Euclidean chordal polygons** (never call them intrinsically flat faces of $S^2$). When $0 \in \operatorname{int}(P_L)$, radially projecting the edges and faces of $P_L$ onto $S^2$ yields a spherical mesh of great-circle arcs called a **geodesic polytope** — a term referring strictly to the radial projection mesh on $S^2$, while $P_L = \operatorname{conv}(\mathcal{S}_L)$ itself remains a flat-faced Euclidean polytope.

::: {.viz src="gate-word-polytope" preset="six" height="500"}
**Length 6: around the centre, projected onto the sphere.** The hull of the $19$ reachable points now holds the centre, and projecting its edges radially onto the sphere gives a mesh of cyan great-circle arcs (a geodesic polytope). The largest hole in the mesh is the empty cap circled in dashed magenta, of radius $\varepsilon_6 = 47.27^\circ$, with the amber arrow at its centre. What is drawn here is where finite gate words land on the sphere, not the polygon of the planar circle-cutting in [Chapter 21](ch21-diagonalization-and-escape.md).
:::

4. **Strict positivity of the covering residual $\varepsilon_L > 0$ and curvature mismatch**: Because $S^2$ is compact and $\mathcal{S}_L$ is finite, the worst-case geodesic covering radius

   $$
   \varepsilon_L = \max_{\vv{r} \in S^2}\, \min_{\vv{s} \in \mathcal{S}_L} \arccos(\vv{r} \cdot \vv{s}) > 0
   $$

   is **strictly positive** for every finite $L$ and monotonically non-increasing ($\varepsilon_{L+1} \le \varepsilon_L$; asymptotic compilation properties of universal discrete gate sets are documented separately in [@rem-solovay-kitaev-literature] and do not follow from [@prop-two-axis-finite-word]). Along any outward unit facet normal $\vv{n} \in S^2 \setminus \mathcal{S}_L$ with support height $h = \max_{\vv{s} \in \mathcal{S}_L} (\vv{n} \cdot \vv{s}) < 1$, a positive **radial support gap** $1 - h > 0$ separates the flat chordal face from the sphere, even though the vertices $\vv{s} \in \mathcal{S}_L$ lie on $S^2$ (for the classical differential-geometric and polyhedral angular-defect comparison between round spheres and flat-faced polyhedra, see [Chapter 21](ch21-diagonalization-and-escape.md), [@rem-hairy-ball-adams-literature]).

::: {.viz src="gate-word-polytope" preset="nearest" height="500"}
**The point nearest the target, and its word.** With $L \le 10$ there are $64$ reachable points. The amber target is at $\theta = 110^\circ$, $\varphi = 200^\circ$: the nearest reachable point is reached by the word $HTHTTTTTH$, $17.04^\circ$ away (the magenta arc); in this direction the flat polytope has support height $h = 0.956$, and the radial gap to the sphere is $1 - h = 0.044$ (the magenta piece of radius).
:::

**Exact covering geometry at small word budgets.** Use the north-pole initial state $Z=(0,0,1)$, write $X=(1,0,0)$, $Y=(0,1,0)$ and put $d=\sqrt2$, $a=1/d$, $b=d-1$. The Bloch actions are

$$
H(x,y,z)=(z,-y,x),\qquad T(x,y,z)=(a(x-y),a(x+y),z).
$$

Appending a letter applies that rotation last. The [finite-orbit membership theorem](lean:D5/S3/Geometry/FiniteGateOrbit/Covering.mem_orbit_iff) identifies the recurrence $S_{L+1}=S_L\cup HS_L\cup TS_L$ with the endpoints of exactly the words of length at most $L$, including the empty word. Write

$$
h_L(u)=\max_{s\in S_L}u\cdot s,\qquad m_L=\min_{\|u\|=1} h_L(u).
$$

The signed support margin $m_L$ can be negative when the origin is outside the hull.

::: {.theorem #thm-gate-orbit-covering-support title="Covering radius and centered ball criterion" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.coveringRadius_eq D5/S3/Geometry/FiniteGateOrbit/Covering.closedBall_subset_hull"}
For every budget $L\in\mathbb N$,

$$
\varepsilon_L=\arccos(m_L),\qquad
\overline B(0,r)\subseteq P_L\iff r\le m_L\quad(r\ge0).
$$
:::

::: proof
At each unit direction $u$, minimizing angular distance to a finite set of unit states is equivalent to maximizing the inner product. The function $\arccos$ decreases on $[-1,1]$, so taking the maximum over the compact sphere gives $\arccos(m_L)$. The convex hull is compact and convex. Its supporting halfspaces have bounds $h_L(u)$ in every unit direction, while the centered ball has support height $r$ in every such direction. Separation by a supporting halfspace gives the inclusion equivalence.
:::

::: {.theorem #thm-gate-orbit-exact-margins title="Sharp support margins through six letters" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.exact_margins"}
The exact signed support margins for $L=0,1,\ldots,6$ are

$$
-1,\quad -\frac1{\sqrt2},\quad -\frac1{\sqrt{5-2d}},\quad
-\frac1{\sqrt{5+2d}},\quad 0,\quad
\frac1{\sqrt7},\quad\frac1{\sqrt{5-2d}}.
$$
:::

::: proof
The finite certificate uses first arrivals $F_L=S_L\setminus S_{L-1}$, with $F_0=\{Z\}$ and $S_{-1}=\varnothing$. A shortest word cannot have a shorter prefix reaching the same intermediate state, so $F_{L+1}=(HF_L\cup TF_L)\setminus S_L$. Applying the two exact coordinate maps gives the following successive layers.

| $L$ | New states |
| ---: | --- |
| 0 | $Z$ |
| 1 | $X$ |
| 2 | $(a,a,0)$ |
| 3 | $Y$, $(0,-a,a)$ |
| 4 | $(-a,a,0)$, $-Y$, $(1/2,-1/2,a)$ |
| 5 | $-X$, $(0,-a,-a)$, $(a,-a,0)$, $(a,0,a)$, $(a,1/2,1/2)$ |
| 6 | $-Z$, $(-a,-a,0)$, $(1/2,-1/2,-a)$, $(0,a,a)$, $(1/2,1/2,a)$, $((1-a)/2,(1+a)/2,1/2)$ |

For $L=0,1,2,3$, choose respectively $v=Z,(1,0,1),(1,b,1),(1,1,1+d)$. In each case $v\cdot s\ge1$ for every state and $v/\|v\|^2\in P_L$. The latter follows by a positive combination of states at equality $v\cdot s=1$. Thus $h_L(u)\ge-1/\|v\|$ for every unit $u$, with equality at $-v/\|v\|$. At $L=4$, the states $Y,-Y$ put zero in the hull while all $z$-coordinates are nonnegative. The direction $-Z$ gives height zero.

For $L=5$, the hull contains a neighborhood of zero. It contains $\pm X,\pm Y,Z$ and a negative multiple of $Z$ on the segment joining $(0,-a,-a)$ to $Y$. Consider its polar $Q_L=\{v:s\cdot v\le1\text{ for all }s\in S_L\}$. The reciprocal of the largest norm in $Q_L$ is $m_L$. At $L=5$ the displayed states give $|x|,|y|\le1$, $-d-y\le z\le1$ and $|x|\le d-y$. When $y\le0$, the squared norm is at most $4$. When $0\le y\le b$, it is at most $1+b^2+(d+b)^2=13-6d<7$. When $b\le y\le1$, it is at most $(d-y)^2+y^2+(d+y)^2=4+3y^2\le7$. The vector $(b,1,-1-d)$ satisfies every polar inequality and has squared norm $7$.

At $L=6$, the two poles and equatorial octagon give $|z|\le1$, $|x|,|y|\le1$ and $|x|+|y|\le d$. Hence $x^2+y^2\le1+b^2$ by maximizing the convex quadratic along the two possible interval endpoints. The squared norm is at most $5-2d$. The vector $(-1,b,-1)$ satisfies every polar inequality and attains this bound. This proves each sharp value.
:::

The table of first arrivals gives cumulative counts $1,2,3,5,8,13,19$. At length six the exact empty-cap radius is $\arccos(1/\sqrt{5-2\sqrt2})\approx47.27^\circ$, with a worst direction proportional to $(-1,\sqrt2-1,-1)$. At length five it is $\arccos(1/\sqrt7)$. The poles and equatorial octagon at length six already certify the same radius as the full nineteen-point orbit.

::: {.theorem #thm-gate-orbit-wrapping-thresholds title="First centered hull thresholds" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.wrapping_thresholds"}
For every $L\in\mathbb N$,

$$
0\in P_L\iff L\ge4,\qquad
0\in\operatorname{int}P_L\iff L\ge5.
$$
:::

::: proof
At budgets zero through three the signed support margin is negative. At budget four it is zero, and at budget five it is positive. The hulls are nested under increasing word budget, so containment and interior containment persist.
:::

::: {.theorem #thm-gate-orbit-plateau-directions title="Worst directions at budgets six, seven and eight" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.plateau_minimizers"}
Let $R=\sqrt{5-2d}$. At each budget $L$ below, the unit directions with $h_L(u)=1/R$ are exactly those for which $Ru$ occurs in the corresponding row. For these budgets $1/R$ is the minimum height.

| Budget $L$ | All scaled worst directions $Ru$ |
| --- | --- |
| 6 | $(-1,\pm b,\pm1)$, $(1,b,-1)$, $(\pm b,1,-1)$ |
| 7 | $(-1,-b,1)$, $(-1,b,-1)$, $(-1,-b,-1)$ |
| 8 | $(-1,-b,-1)$ |

The two signs in $(-1,\pm b,\pm1)$ vary independently.
:::

::: {.proof #pf-gate-orbit-plateau-directions}
Write $q=Ru$. Since the margins are nondecreasing and $m_6=1/R$, the height equals $1/R$ exactly when $q\cdot s\le1$ for every $s\in S_L$. The poles and the equatorial octagon force $|q_z|\le1$, $|q_x|,|q_y|\le1$ and $|q_x|+|q_y|\le d$. With $\|q\|=R$, equality requires $|q_z|=1$ and absolute horizontal coordinates $1,b$ in either order. Checking those sixteen candidates against the other nine points of $S_6$ leaves seven. For each new budget the vector and both transpose images must satisfy the preceding budget's inequalities. Indeed $q\cdot Gs=(G^{\mathsf T}q)\cdot s$ for either gate and the transposes preserve $\|q\|$. Applying this criterion to the seven candidates leaves three at budget seven and one at budget eight.
:::

::: {.theorem #thm-gate-orbit-first-improvement title="The first strict improvement after six letters" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.margin_plateau D5/S3/Geometry/FiniteGateOrbit/Covering.margin_strict"}
The minimum support height is $1/R$ for $6\le L\le8$ and strictly greater for every $L\ge9$. The covering radius first decreases at budget nine after budget six.
:::

::: {.proof #pf-gate-orbit-first-improvement}
A direction in each of the first three rows attains the lower bound $1/R$. At budget nine the sole remaining scaled direction $q=(-1,-b,-1)$ fails the transpose criterion because $H^{\mathsf T}q=(-1,b,-1)$ is absent from the budget-eight row. The minimum is attained on the compact sphere, so $m_9>1/R$. Nesting preserves that strict bound at larger budgets. Since $\arccos$ strictly decreases on $[-1,1]$, a larger margin gives a smaller covering radius.
:::

5. **Liu Hui's three-dimensional *gēyuánshù* analogy and state versus operator error**: Just as Liu Hui's third-century *circle-cutting method* (*gēyuánshù*) approximates a smooth circle by inscribed flat chords, increasing $L$ refines the inscribed chordal polytope $P_L$ inside $S^2$ (with three distinct layers in Figure 16, Panel II: finite vertices $\mathcal{S}_L$, flat chordal faces of $P_L$, and the sphere $S^2$). This is a pedagogical geometric analogy, not a historical claim about quantum compilation or the Solovay–Kitaev exponent. Finally, because the stabilizer circle of $\vv{r}_0$ hides one rotation angle around $\vv{r}_0$, the single-state covering error $\varepsilon_L$ on $S^2$ cannot replace the full operator compilation error $\delta(U, V) = \min_{\varphi}\norm{U - e^{i\varphi}V}_{\mathrm{op}}$ on $\mathrm{PU}(2)/\mathrm{SU}(2)$.

::: {.viz src="sphere-escape" preset="zu" height="500"}
**At $24576$ sides the gap is still there.** Zu Chongzhi pushed the circle-cutting to $24576$ sides. The cyan inscribed polygon can no longer be told apart from the circle, and the magenta gap $1 - \cos\frac{\pi}{n}$ is down to $8.17\times10^{-9}$; magnified about $7.5\times10^{7}$ times vertically, it looks exactly as it did at the first step. This is circle-cutting in the plane; reading it as chordal faces approximating a sphere is only the pedagogical analogy of item 5 above (for the numerical table, see [Chapter 21](ch21-diagonalization-and-escape.md), [@ex-liu-hui-polygon-sagitta]).
:::
