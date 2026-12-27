# The two one-corner coarsenings and their transported frames

`MODEL / ARGUED / CERT` Let four signed unit-spinor waypoints $P_0,P_1,P_2,P_3$ give three positive acute round legs $a,b,c$ and right corners at $P_1,P_2$. Shorten the route either through $P_1$ or through $P_2$. The two grouped leg cosines are $\cos b\cos c$ and $\cos a\cos b$, so both coarsenings have the same additive logarithmic clock as the three-leg route. Their surviving corners are right when $E=P_0\cdot P_3-\cos a\cos b\cos c$ is zero. If $a=c$, their ordered leg lengths are reversals of each other. In the static product clock model any arclength speed schedule and the waypoint rest durations can be reversed between these routes. The two reports of arrival and proper time then agree. The equal-length constant-speed case uses the physical clock calibration of the S-arc comparison. [§38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/50d9f2f10e6a1effe67cbeadb4eefbd73886e818/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L75) · [Static product clock model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)

Use round Levi-Civita transport at the shared endpoint. Put $h_1=\tan(a/2)\tan(b/2)$ and $h_2=\tan(b/2)\tan(c/2)$. The relative rotations from each coarsening to the fine frame are the holonomies of the two replaced right triangles. They have projective spinor angles $\arctan h_1,\arctan h_2$. Indeed two perpendicular geodesic increments with half-angle tangents $x,y$ have split and direct short-lift overlap $1/\sqrt{1+x^2y^2}$, from multiplying their unit-quaternion square roots.

Choose an oriented orthonormal basis with $P_0=e_0$, $P_1=\cos a\,P_0+\sin a\,e_1$ and $P_2=\cos b\,P_1+\sin b\,e_2$. The second corner puts the final outgoing tangent in the span of $n=-\sin a\,e_0+\cos a\,e_1$ and $e_3$. Write it as $f=\sin\vartheta\,n+\cos\vartheta\,e_3$. The tail normal is $\cos\vartheta\,n-\sin\vartheta\,e_3$. The head normal $e_3$, transported along the last leg, has component $-\sin\vartheta$ on the tail normal. The two normals have positive orientation with their respective cyclic triangles, and $E=-\sin a\sin c\sin\vartheta$. Thus their axis inner product is $\mu=E/(\sin a\sin c)$. For the projective angle $\beta$ between the two coarse frames, multiplying the inverse of one relative spinor by the other gives

$$
\cos\beta=\frac{1+\mu h_1h_2}{\sqrt{(1+h_1^2)(1+h_2^2)}}.
$$

When $E=0$, the axes are perpendicular for all positive acute $a,b,c$. On an equal-outer shrinking branch with $b/a\to\sqrt2$, $\beta\sim a^2/2$. Taking $a=2\arctan(1/(2\gamma))$ at actual critical-line heights under the frozen RH input gives $\beta\sim1/(2\gamma^2)$ for clock-closed preparations with that length ratio. [@thm-ou-ch03-imported-rh]

The bilateral rotor model also permits equal fixed outer angles $a=c=\pi/3$. Write $t=\cos b$ and $r=P_0\cdot P_3$. For an input in this domain, $E=r-t/4$ and $\mu=4r/3-t/3$. The two coarsenings have the same coordinate arrival and proper time under reversed schedules. Their surviving corner cosine, measured with the backward and onward tangents, is $E/[\sin(\pi/3)\sqrt{1-t^2/4}]$, and $\cos\beta=1-(1-\mu)(1-t)/(4+2t)$. At $r=t/4+3/4$ their transported frames coincide, while each still rotates relative to the fine frame. [§38.18.3–4](https://github.com/the-omega-institute/trureturing-books/blob/50d9f2f10e6a1effe67cbeadb4eefbd73886e818/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L211) · [280-bit rotation replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/two-coarsenings-clock-and-frame.py)

## Native short words cannot realize the matched collapsed middle leg {#ou-actual-geodesic-one-two-native-round-obstruction}

Recall the [matched collapsing-middle-leg family](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence).

Use the original signed unit quaternion sphere and the 64 native letters $G(q)=a q\bar b$. Each letter supplies one minor round geodesic leg between the current signed state and its image. Consider a sequence of three-letter routes with total round length $L\to0$. Suppose the middle length divided by $L$ tends to zero and both outer length fractions have positive limits. Then both outer fractions tend to $1/2$. If $d_3$ is the round distance from the start to the endpoint, every limit of $d_3/L$ belongs to $\{0,1/2\}$. In particular any two-leg round route from the same start with one right join and total length $L$ has its endpoint at distance at least $(1/\sqrt2-1/2-o(1))L$ from the three-letter endpoint. This applies to every signed starting state, including preparations varying with $L$. [Native letters and signed round continuations](https://github.com/the-omega-institute/trureturing-books/blob/e321f0ebf47ab05e629b0af04642fda16b2b061b/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-generic-right-continuation)

To prove the claim, pass to a subsequence on which the three letters are fixed and the starting unit quaternions tend to $q_*$, using the finite alphabet and compactness. All vertices tend to $q_*$ since $L\to0$. By continuity, each letter fixes $q_*$. Writing any state as $q_*x$, the identity $a q_*=q_* b$ transforms the letter into $x\mapsto b x\bar b$. The new starting state has the form $x=\cos r+\sin r\,v_0$, with $r\to0$ and $v_0$ a unit imaginary vector. Positive outer lengths imply $r\ne0$. The sequence $v_j$ is obtained by applying the right trigrams as tetrahedral rotations on the unit two-sphere. The Euclidean chord length of the $j$th leg is exactly $\sin r\,|v_j-v_{j-1}|$. The endpoint chord is $\sin r\,|v_3-v_0|$.

Each of the three rotations has absolute angle $2\pi/3$ and its axis is a body diagonal. If all axes share a line, every rotation preserves the distance to this axis and displaces a vector by the same chord length at that distance. All three original leg lengths are then equal, incompatible with the middle fraction tending to zero. Otherwise the function $\sum_j |v_j-v_{j-1}|$ has a positive minimum over $v_0$ on the sphere. A zero would make $v_j=v_0$ for every $j$, hence give a common fixed axis for all three rotations. On a further subsequence $v_0$ converges, and the positive denominator and middle collapse imply $v_1=v_2$ in the limit. This point lies on the axis of the middle trigram and is one of the eight unit body diagonals.

A trigram rotation cyclically permutes the three signed coordinates with an even number of sign changes. It preserves each of the two tetrahedra of body diagonals, classified by the sign of the product of the coordinates. Thus the limiting $v_0,v_1,v_2,v_3$ lie in one tetrahedron. The two outer fractions are positive, so $v_0$ and $v_3$ each differ from $v_1$. Every nonzero chord in the tetrahedron has length $\sqrt{8/3}$. The two outer normalized lengths are therefore equal. The endpoint normalized chord ratio is zero if $v_3=v_0$, and $1/2$ otherwise. Since a round arc of chord $\chi$ has length $2\arcsin(\chi/2)=\chi(1+O(L^2))$ on the short routes, the same ratios hold for lengths and endpoint distances. Every subsequence admits this argument.

For a two-leg round route with lengths $a,b$ and a right join, the spherical cosine law gives $\cos d_2=\cos a\cos b$. For $a+b=L$ small it yields $d_2^2=a^2+b^2+O(L^4)\ge L^2/2-O(L^4)$, uniformly in the split. The reverse triangle inequality for distances to the common start proves the endpoint gap. In the actual induced-metric equality family above, the middle fraction tends to zero, the outer fractions have positive limits, and the physical endpoint and length match exactly. An implementation using one original native round arc per physical leg would have to reproduce this short limiting shape, which the gap rules out. The endpoint obstruction leaves open encodings using extra legs, different physical metrics or a separate timing register.

## Composite endpoint actions and the remaining clock obstruction {#ou-actual-geodesic-one-two-native-composite-clock}

Now allow each leg endpoint action to be a product of any number of the original letters, and take one minor round arc per full product. Suppose the three positive legs have the same collapse and exact right joins, and admit a two-leg round path with equal length and common endpoints, with a right join. The two routes cannot also have the same sum of $-\log\cos(\ell)$ over their respective round leg lengths $\ell$.

Every composite left or right factor is a Hurwitz unit, so the set of composite endpoint actions remains finite. The common fixed-point reduction still applies. Since a positive leg excludes the identity endpoint action, the rotating factors in the reduced coordinates belong to the nonidentity tetrahedral rotations. A common axis again makes all leg lengths equal, since the group has only one nonzero angle magnitude on each axis. The middle rotation of any surviving collapse must be a half-turn about a coordinate axis. The diagonal rotations are excluded by the endpoint bound above. At a half-turn, the limiting $v_1=v_2$ belongs to the six coordinate-axis unit vectors. The two nonzero outer chords are each at least $\sqrt2$, while the endpoint chord is at most $2$. The ratio is thus at most $1/\sqrt2$. To match the lower bound for a two-leg right path, equality is required, forcing opposite limiting endpoints and both outer chord lengths $\sqrt2$. Both paths then have outer limiting fractions $1/2$.

Use signed oriented coordinate permutations to put the middle limit at $e_1$ and endpoint limits at $e_2,-e_2$. Such coordinate changes preserve the tetrahedral rotation subgroup of signed cyclic permutations. In the fixed three-action subsequence let the middle action be $P=\operatorname{diag}(1,-1,-1)$ on the unit imaginary vectors. Write the current vector at the first join as $w=(x,y,z)$ and put $\delta^2=y^2+z^2$ and $\rho=\sin^2 r$. The start and terminal imaginary vectors are respectively
$$
 v_0=(\sigma z,x,\sigma y),\qquad
 v_3=(\tau z,-x,-\tau y),\qquad \sigma,\tau\in\{1,-1\}.
$$
These exhaust the signed cyclic permutations carrying $e_1$ to $e_2$ before the join in reverse, and $e_1$ to $-e_2$ after the half-turn. Put $p=w\cdot v_0=xy+\sigma z(x+y)$ and $q=(Pw)\cdot v_3=xy+\tau z(x+y)$. For three points on $S^3$ a right join is equivalent to the nonadjacent dot product being the product of the adjacent dot products. Substitute the full quaternions $\cos r+\sin r\,v_j$. The two conditions become
$$
 y(x+\sigma z)=\delta^2(1-\rho+\rho p),\qquad
 y(x+\tau z)=\delta^2(1-\rho+\rho q).
$$
If $\sigma\ne\tau$ and $z\ne0$, subtraction gives $y=\delta^2\rho(x+y)$. Substitution into the first equation gives $\rho x^2=1-\rho$, using $\delta>0$ from positivity of the middle leg. This is impossible for small $r$. In the remaining cases $p=q$, so the outer arc lengths coincide exactly.

Write their common length as $a$ and the positive middle length as $b=o(a)$. Any two-leg path of total length $2a+b$ has log-overlap clock at least $2f(a+b/2)$ by convexity, where $f(\ell)=-\log\cos\ell$. The three-leg clock is $2f(a)+f(b)$. Their difference from the balanced two-leg clock satisfies
$$
 2f(a+b/2)-2f(a)-f(b)
 \ \ge\ b\tan a-b\tan b>0
$$
for sufficiently short paths, because $0<b<a$. Its leading term is $ab$. This excludes simultaneous clock matching on the only surviving short composite branch. The argument operates on round arcs between composite signed endpoints. Transport on the actual arc body's induced metric uses its separate physical length and normal overlap.

The endpoint and length condition by itself is attained if the two-leg path can use arbitrary round arcs. To see this, take $\sigma=\tau=1$ and choose the first cyclic rotation $A(u_1,u_2,u_3)=(u_2,u_3,u_1)$ and the last rotation $PA^{-1}P$. All three rotations are realized by composite native actions fixing the real unit quaternion. Put $t=\sin r$. The two right equations coincide and solve for $y$ as a smooth function of $(t^2,z)$ near zero, with $x=\sqrt{1-y^2-z^2}$ and $y=(1-t^2)z^2+O(z^3)$. Extend the signed square root of $y^2+z^2$ smoothly by $\delta=z\sqrt{1+(y/z)^2}$, positive when $z>0$. The outer, middle and endpoint arc lengths are
$$
 a=2\arcsin\!\left(t\sqrt{(1-p)/2}\right),\qquad
 b=2\arcsin(t\delta),\qquad d=2\arcsin\!\left(t\sqrt{1-z^2}\right).
$$
An equal-length two-leg right path of total length $2a+b$ requires $\cos d=\cos^2(a+b/2)$. The difference divided by $t^2$, with sign $\cos^2(a+b/2)-\cos d$, is smooth and even in $t$. At $z=0$ it is exactly $t^2$. At $t=0$ it is $2(1-z^2)-[\sqrt{2(1-p)}+\delta]^2$, with derivative $2-2\sqrt2$ at $z=0$. The implicit function theorem gives $z=t^2/[2(\sqrt2-1)]+O(t^4)>0$. Thus $b\sim t^3/(\sqrt2-1)$ and $L=2a+b\sim2\sqrt2\,t$.

For endpoints $Q_0,Q_3$ and $\ell=L/2$, let $c=Q_0\cdot Q_3=\cos^2\ell$. A joining point is
$$
 \frac{\cos\ell}{1+c}(Q_0+Q_3)+\sqrt{\frac{1-c}{1+c}}\,u,
$$
where $u$ is a unit vector orthogonal to both endpoints. It has unit norm and has dot product $\cos\ell$ with each endpoint, giving the required exact right join. The clock gap in this example is asymptotic to $ab\sim L^4/[32\sqrt2(\sqrt2-1)]$.

If the two-leg route also uses a composite native endpoint action on each leg, even the endpoint and length equality is impossible. To prove this, use the same fixed subsequence, now fixing the two pair actions as well. They also fix $q_*$ because their endpoints converge there. In the only possible balanced half-turn limit, $z=0$ in the exact right equations gives $y=0$ near $x=1$, which would make the middle leg vanish. Thus $z\ne0$ and $\sigma=\tau$. With $v_0=(\sigma z,x,\sigma y)$ one has $v_3=Pv_0$ exactly and $y=O(z^2)$. Let $j$ be the pair's joining vector on the imaginary unit sphere. Its limit is one of $\pm e_1,\pm e_3$, since the pair's limiting two chords both have length $\sqrt2$ and its endpoints tend to $\pm e_2$. The join is a fixed tetrahedral rotation of $v_0$, so the dot products $p_1=v_0\cdot j$, $p_2=v_3\cdot j$ are $O(|z|)$. The pair lengths $\ell_1,\ell_2$ consequently differ by $O(t|z|)$, using their chord formulas near the same nonzero limiting chord.

By the two-leg spherical right law the equal total $L=2a+b$ would give
$$
 \frac{\cos^2(L/2)-\cos d}{\rho}
 =\frac{1-\cos(\ell_1-\ell_2)}{2\rho}=O(z^2).
$$
On either sign of $z$, the three-leg length formulas from the same endpoint calculation give
$$
 \frac{\cos^2(L/2)-\cos d}{\rho}
 =\rho-2(\sqrt2-\sigma\operatorname{sgn}z)|z|
        +O(\rho|z|+z^2).
$$
Indeed the quotient is smooth in $\rho$ and $|z|$ for fixed sign, equals $\rho$ at $z=0$, and its linear term at $\rho=0$ follows from $p=\sigma z+O(z^2)$ and $\delta=|z|+O(|z|^3)$. Hence, after fixing the sign along a subsequence, $|z|/\rho\to[2(\sqrt2-\sigma\operatorname{sgn}z)]^{-1}$. The exact pair right equation, with the full quaternions substituted, is
$$
 0=2\sigma z j_1-2z^2+\rho(1-p_1)(1-p_2).
$$
After division by $\rho$, the cases $j_1\to0$ contradict the limit $1$ of the last term. The remaining cases $j_1\to\pm1$ require $|z|/\rho\to1/2$, incompatible with either of the preceding limits. This excludes the joint short middle-collapse construction even when each physical round leg can use an arbitrary composite endpoint action from this alphabet.

## The obstruction for actual arcs with native Gauss-normal endpoints {#ou-actual-geodesic-one-two-native-gauss-obstruction}

Apply any composite of the 64 letters to signed outward normals, and join the inverse Gauss images by true induced geodesics. Near an off-waist regular point, a short three-leg family with positive legs and two right joins cannot have a collapsing physical middle fraction, two positive outer limiting fractions, and perpendicular limiting outer directions. This covers the exact terminal-equivalent family above and allows the starting point to vary with total length.

Suppose such a representation exists along a sequence tending to an off-waist regular point of the body. The Gauss map and its inverse on the regular belt are locally bi-Lipschitz. Thus the normal chords shrink, and the middle fraction tends to zero in the normal metric as well. Pass to fixed composite endpoint actions and to the common fixed normal $q_*$ as before. Common axes would give three equal normal lengths, so their physical fractions could not collapse. Take two independent oriented axes of the right factors. Conjugation by $q_*$ takes them to the corresponding axes of the left factors. Both axes are signed coordinate vectors or signed unit body diagonals, with the type and dot product preserved. The proper octahedral rotation group acts freely and transitively on each such ordered pair class. The size of each class is $24$: a first coordinate vector has four coordinate vectors at dot zero or four body diagonals at each of the two signs of $1/\sqrt3$. A first body diagonal has three body diagonals at each sign of $1/3$ or three coordinate vectors at each sign of $1/\sqrt3$. Fixing two independent oriented vectors forces a proper rotation to be the identity. Therefore conjugation by $q_*$ is octahedral.

The real parts of its quaternion lifts are $0,\pm1/2,\pm1/\sqrt2,\pm1$, from the rotation angles of the octahedral group. The off-waist regular belt imposes $0<|\Re q_*|<1/\sqrt2$, hence $q_*=a+bw$ with $a=\pm1/2$, $b=\sqrt3/2$ and $w$ a unit body diagonal. In the left-translated tangent coordinates the normal meridional unit direction is $-w$, since $q_*^{-1}(b-aw)=-w$. The inverse Gauss metric there is
$$
 K_t^{-1}\big[I+(M-1)w\otimes w\big],\qquad
 M=K_t/2=(3+\sqrt6)^2 ,
$$
by the principal curvatures and $f=(\sqrt6-2)/4$ at $|\Re q_*|=1/2$. [Gauss map on the regular belt](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

The normal orbit argument again makes the two positive limiting displacement vectors $u=v_1-v_0$ and $v=v_3-v_1$ chords of one tetrahedron or one coordinate octahedron. Their physical limiting angle is governed by the inverse Gauss metric, since the actual endpoints and geodesics lie in a regular chart. Both $u\cdot v$ and $(u\cdot w)(v\cdot w)$ are rational in either orbit. Since $M$ is irrational, physical orthogonality forces both rational terms to vanish individually. In the tetrahedron $u\cdot v$ is $-8/3$ or $-4/3$. In the coordinate octahedron it can vanish only when $v_0,v_3$ are antipodal on a coordinate line perpendicular to $v_1$. After a signed coordinate permutation take $v_1=e_1$ in the limit and $v_0=e_2$, $v_3=-e_2$. The normalized positive middle chord has a unit subsequential limit $W\perp e_1$ because a half-turn about $e_1$ changes only the other two components. Use the chart $\operatorname{Im}(q_*^{-1}N)$, in which the exact endpoint differences are $\sin r$ times the differences of the corresponding $v_j$. A geodesic of physical length $\ell$ in this chart has endpoint velocity in unit-interval parametrization equal to its coordinate displacement plus $O(\ell^2)$, by the coordinate geodesic equation. The displacement has norm comparable to $\ell$, so division by each leg's own length gives the limiting chord direction even for the collapsing middle leg. The two physical right joins require $W$ to be orthogonal in the inverse Gauss metric to $e_1-e_2$ and $-e_1-e_2$, hence to $e_1$ and $e_2$. The equation for $e_1$ gives $W\cdot w=0$ since $W\cdot e_1=0$ and $w_1\ne0$. The equation for $e_2$ then gives $W\cdot e_2=0$. Since $w_3\ne0$, this forces $W=0$, a contradiction.

The same obstruction applies if exact native subdivisions of a physical leg are allowed. Finiteness of the composite endpoint actions implies that every action used on the shrinking path fixes $q_*$ for sufficiently small members. An action not fixing $q_*$ has a positive limiting displacement, uniformly over the finite set. Thus every native vertex has the same height $\langle q_*,N\rangle$, since orthogonal actions fixing $q_*$ preserve that inner product. On the physical body the function $1-\langle q_*,N\rangle=\tfrac12|N-q_*|^2$ has positive definite Hessian $(dN)^*dN$ at the limiting base. It is strictly convex along sufficiently short induced geodesics in a common neighborhood. Along each positive leg with equal-height ends, the value of this function at every interior point is strictly below the endpoint value. An extra positive subdivision would place a native vertex at such an interior point, contradicting its preserved height. At a fixed starting point $p_*$ this also gives an order-$L$ obstruction for registered waypoint approximation. If all the candidate normals are sufficiently close to $q_*$, every used action fixes $q_*$, so all candidate normals have the same distance to $q_*$. If the first two candidates both match the corresponding actual vertices to normal-chord error at most $e$, then the true first step has normal-chord length at most $2e$. The actual first step has physical length $AL$ with $A>0$ fixed. The local inverse Gauss estimate therefore forces $e\ge cL$ for some $c>0$.

### Three calibrated clock readings attain the adaptive asymptotic {#ou-actual-geodesic-one-two-full-clock-noise}

`MODEL / ARGUED` Use the exact terminal-matched one-join and two-join paths with a common hidden actual ordinate in each draw. Allow readings at any elapsed arclength fraction $s\in[0,1]$, with an error of at most $\varepsilon$ per cosine. Write $A_i(s)=\kappa^2 d_i(s)^2/2$, where $d_i(s)=\lim_{L\downarrow0}C_i(sL)/L^2$. These limits are uniform in $s$. Along leg $j$ the scaled contribution is the squared elapsed fraction of that leg multiplied by $|dN_p(e_{ij})|^2/2$, plus a term tending uniformly to zero. Each elapsed fraction is a continuous truncated difference of $s$ and the two joining fractions. The lengths and initial directions have limits on the smooth matched branch, including for the leg of vanishing fraction. Hence $A_i$ is continuous, $0\le A_i(s)\le b=A_0(1)=A_1(1)$, and the two profiles differ by the earlier prefix result. [Matched paths, prefix clocks and bounded errors](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence)

Exchange the path labels if necessary so that $\Delta=\max_s(A_1(s)-A_0(s))=\|A_1-A_0\|_\infty>0$. Define
$$
 d=\min_{r\ge0}\|rA_0-A_1\|_\infty,\qquad B_L=2\varepsilon/L^4.
$$
The terminal coordinate makes the norm coercive in $r$ and forces $d>0$, since equality of the two scaled terminal coefficients would require $r=1$. When $B_L\to\infty$ and $\varepsilon\to0$, the best one-draw success probability exceeds $1/2$ by an amount asymptotic to $\sqrt d\log B_L/(8\pi Z\sqrt{B_L})$. With $q_L=\Pr(\gamma^2>B_L/d)$ and independent draws, the optimal error at $nq_L\to t\in[0,\infty)$ tends to $e^{-t}/2$. These results allow adaptively chosen elapsed times. At most three fixed elapsed times per draw attain both equivalents.

To prove the bound for the whole clock trace use the normalized overlap relation $\|xA_0-yA_1\|_\infty\le1$ for the two nonnegative squared ordinates in units of $B=2c$. On the diagonal every atom at $y\le u_0=1/\Delta$ has a match. The right coordinates that can be matched lie at $y\le u_*=1/d$, since for $y>0$ the minimum over all real $x\ge0$ of the left side is $yd$. When $u_*=u_0$ the diagonal meets this bound. When $u_*>u_0$, the least possible $x$ for $u_0<y<u_*$ is
$$
 \ell(y)=\sup_{s:A_0(s)>0}\frac{yA_1(s)-1}{A_0(s)} > y.
$$
Indeed an address attaining $A_1-A_0=\Delta$ must have $A_0>0$ in this case. The corresponding lower constraint exceeds $y$. The functions defining $\ell$ are affine in $y$, so $\ell$ is convex and locally Lipschitz inside the interval. Feasible pairs with strict inequalities exist at every $y<u_*$ by scaling a pair at $u_*$. On any compact subinterval of $(u_0,u_*)$, addresses with $A_0$ near zero cannot attain the supremum, since scaling gives a strict margin uniformly in $s$. Thus at each point there is an active address with positive $A_0$.

At a differentiability point write $a=A_0(s)$ and $\alpha=A_1(s)/a$ for an active address. Then $\ell=\alpha y-1/a>y$ and $\ell'=\alpha>1$. The terminal inequality gives $\ell\le y+1/b$. Combining these facts and $\alpha a\le b$ yields
$$
 \frac{\ell(y)}{y}\le\frac{1+\alpha a/b}{1+a/b}\le\frac{2\alpha}{1+\alpha}\le\sqrt{\alpha}.
$$
The limiting Poisson density $\rho(y)=(8\pi Z)^{-1}y^{-3/2}$ therefore satisfies $\ell'\rho(\ell)\ge\alpha^{1/4}\rho(y)$. The ratio is strictly greater than one uniformly on each compact subinterval, since an address attaining $\Delta$ gives a uniform lower bound for $\ell/y-1$ there. Shifting $\ell$ upward by a sufficiently small positive constant preserves this inequality and places the pairs strictly inside the overlap relation. The strict margin is uniform by compactness. Divide the subinterval into sufficiently short cells. Each right cell and its image on the left form a complete bipartite graph. The density inequality ensures capacity to match all of the right cell for large $B$, by convergence of the normalized Poisson masses on intervals. All matched left cells lie above $u_0$ and are disjoint. The flow therefore leaves asymptotically only the tail above $u_*$, by exhausting the open interval $(u_0,u_*)$. The finite-$L$ comparison with the two radii $c_L(1\pm o(1))$, and the product flow bounds, now give the stated constants. For the comparison, one distinguishing prefix and the terminal suffice to bound the ordinates on every unaliased overlap, and the uniform clock limits then justify the Taylor estimate for the entire trace. [Finite-length comparison and product bounds](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-supercritical-constant)

The lower bound applies to any adaptive selection of times. For every overlap edge one can report the midpoint of the two true cosine traces, which meets the error budget simultaneously at every time. The flow lower bound therefore applies even when the query order is randomized and depends on earlier reports. To attain the same constant, take a minimizer $r\ge1$ defining $d$. An address attaining $\Delta$ gives a residual at least $\Delta$ for $r\le1$, so $r>1$ is necessary if $d<\Delta$, and $r=1$ is available otherwise. The maximum of the signed affine residuals is convex. At this interior minimum its active slopes include either zero or two of opposite sign. A zero slope comes from $A_0=0$, $A_1=d$. That address and the terminal have the original orientation and attain the same $d$. With opposite signs, keep the addresses for both slopes and the terminal. They force the same minimum, since changing $r$ in either direction increases one of their two active residuals. Their differences at $r=1$ satisfy $A_1-A_0=d+(r-1)A_0\ge d$ at the negative-slope address and $A_0-A_1=d-(r-1)A_0\le d$ at the positive-slope address. Thus the maximum absolute difference on this list is still attained in the $A_1-A_0$ direction. The preceding flow proof applies to the retained list and gives the same constant with at most three readings.

#### The two-thirds shutter for an explicit matched pair {#ou-actual-geodesic-one-two-two-thirds-shutter}

Take the matched branch with first triple fraction $A=2/3$, limiting last fraction $C=1/3$, and $\langle U,k\rangle=1/\sqrt2$. Use a regular base off and sufficiently near the waist so that $K_t>2$. For the limiting triple the two nonzero legs have normal clock coefficients $u=|dN_p(e_1)|^2/2$ and $v=|dN_p(e_3)|^2/2$, with $u>v>0$. The squared meridional components of their unit directions are $1/10$ and $2/5$. The swapped length root interchanges these components, so the pair uses $v$ then $u$. Consequently the two limiting clocks are
$$
 f(s)=u\min(s,A)^2+v(s-A)_+^2,\qquad
 g(s)=v\min(s,C)^2+u(s-C)_+^2.
$$
Here $f$ is the triple and $g$ the pair. They have common terminal value $T=(4u+v)/9$. The inequality $f\ge g$ holds throughout. On $[0,C]$ their difference is $(u-v)s^2$. On $[C,A]$ it is $2uCs-(u+v)C^2>0$. On $[A,1]$ the difference is $(1-s)[(u-v)s+(u+v)(A-C)]$. Hence for $r\ge1$ the positive residual $rg^2-f^2$ is maximized at the terminal, with value $(r-1)T^2$. It suffices to minimize at $1\le r\le2$, since the norm at $r=1$ is bounded by $T^2$.

For $1\le r\le2$ the other residual $f^2-rg^2$ is maximized at $s=A$. Indeed, on $(C,A)$ its derivative is positive by
$$
 (1+t)^3\ge4t(1+t^2),\qquad t=(s-C)/C\in[0,1],
$$
whose difference is $(1-t)(1+3t^2)$. On $(A,1)$ the ratio $g/f$ is increasing since $g'\ge f'$ and $f\ge g$. At $A$ it equals $(1+v/u)/4>v/(2u)$, while $f'/g'\le v/(2u)$ on this interval. Therefore $f^2-rg^2$ is decreasing there. On $[0,C]$ it is a constant times $s^4$, so its maximum is at $0$ or $C$. The value at $A$ is positive and exceeds both. Balancing the two maxima gives
$$
 d=\frac{\kappa^2}{2}\frac{T^2(f(A)^2-g(A)^2)}{T^2+g(A)^2},\qquad
 f(A)=4u/9,\quad g(A)=(u+v)/9.
$$
Thus the two-thirds and terminal readings attain the full adaptive constant for this calibrated pair. The readings are addressed by physical elapsed arclength, and the result also applies to elapsed time when both routes use the same constant speed.

#### A single fixed shutter has a smaller constant on this pair {#ou-actual-geodesic-one-two-one-shutter-constant}

At a fixed interior time, let the lower and higher quadratic deficit coefficients be $0<a<d_s$ and write $\Delta_s=d_s-a$, $r=d_s/a$, and $m=r^{1/3}$. The advantage of the single reading in the same joint supercritical limit is
$$
 \frac12-R_L^{(1)}\sim \frac{\sqrt{\Delta_s}}{8\pi Z}\,
 \frac{m-1}{\sqrt{m^2+m+1}}\,\frac{\log B_L}{\sqrt{B_L}}.
$$
To prove it, use normalized squared ordinates $x,y$ and select the overlap relation $|ax-d_s y|\le1$. Write $u_0=1/\Delta_s$. The diagonal matches $y\le u_0$. For $y>u_0$ the left interval of possible matches is $[\ell(y),\ell(y)+2/a]$ with $\ell(y)=ry-1/a>y$. The ratio $r\rho(\ell(y))/\rho(y)$ decreases from $r$ to $r^{-1/2}$. It equals one at $y_*=u_0(1+(m+1)/m^2)$, where $x_*:=\ell(y_*)=m^2y_*$. The right suffix $y\ge y_*$ can receive only mass from $x\ge x_*$. It therefore forces an unmatched tail difference of $(y_*^{-1/2}-x_*^{-1/2})/(4\pi Z)$ in units of $\log B_L/\sqrt{B_L}$.

For attainability, partition compact intervals below and above $y_*$ into cells, excluding $u_0$ and $y_*$ by a positive margin. Use a small upward shift of $\ell$ to place the left image strictly inside the overlap interval. Each right cell and its left image are fully connected for a sufficiently fine partition. Below $y_*$ match the full right cell, and above $y_*$ use the full left image. This allocation is feasible because the integrated limiting densities compare strictly in those respective directions. Letting the margins and shift tend to zero and exhausting the two intervals gives unmatched density integral $\int_{y_*}^\infty(\rho(y)-r\rho(\ell(y)))\,dy$. It equals the tail difference. For finite $L$ this construction uses only a bounded range of normalized squared ordinates for each fixed exhaustion step. It uses a slightly shortened diagonal and strict edges, so uniform Taylor convergence on that range preserves the matching. The suffix bound also holds asymptotically at finite $L$. For any fixed $\delta>0$ an unaliased right ordinate above $y_*$ and a left ordinate below $x_*-\delta$ cannot overlap for small $L$. This follows by the scalar cosine deficit's monotonicity in squared ordinate on the unaliased interval and Taylor convergence at the two endpoints. Alias mass is $o(\log B_L/\sqrt{B_L})$. Letting $\delta\downarrow0$ restores the cutoff. The prior factor $1/2$ and $y_*^{-1/2}-x_*^{-1/2}=\sqrt{\Delta_s}(m-1)/\sqrt{m^2+m+1}$ give the displayed constant.

In the two-thirds calibration, $v/u>2/3$ and $f/g\le6$. For $s\le C$ the latter ratio is $u/v$, for $C\le s\le A$ it is bounded by $4u/v$, and after $A$ it decreases. Thus $m\le36^{1/3}<4$ and $(m-1)^2/(m^2+m+1)<1/2$. The maximal $\Delta_s$ is at $A$ by the preceding residual calculation at $r=1$. The two-reading distance satisfies $d\ge\Delta_A/2$ since $g(A)\le T$. Consequently the one-reading constant at every fixed interior time is strictly smaller. The initial and terminal readings coincide exactly on the two paths. Among fixed elapsed-time designs, two readings are therefore necessary and sufficient to attain the full adaptive constant for this explicit calibration.

The best single shutter also lies at $A$. Indeed its coefficient apart from the common Poisson factor is $\kappa(f(s)^{2/3}-g(s)^{2/3})^{3/2}/\sqrt2$. The difference in parentheses increases on $[0,C]$. On $(C,A)$ its derivative has the sign of $x^{1/3}-(x-1)/(v/u+(x-1)^2)^{1/3}$ for $x=s/C>1$. It is positive because $x(v/u+(x-1)^2)>(x-1)^3$. On $(A,1)$ the inequality $f'<g'$ together with $f\ge g$ gives a strictly negative derivative. Moving the shutter with $L$ cannot improve the asymptotic constant. Along any subsequence with an interior limiting time the single-shutter proof uses the two limiting coefficients at that time. At either endpoint the two limiting coefficients coincide, so every ordinate with $\gamma^2/B_L\le H$ for fixed $H$ can be matched diagonally for small $L$. The normalized advantage is then bounded by half the tail above $H$, and its limit is zero as $H\to\infty$.

#### Optimal error under a total budget of cosine readings {#ou-actual-geodesic-one-two-reading-budget}

Now limit the total number of scalar cosine readings to $M$, allowing more than one per draw and a new independent ordinate on each draw. Use the full-profile distance $d$ and $q_L=\Pr(\gamma^2>B_L/d)$. If $Mq_L\to t\in[0,\infty)$, the optimal error still tends to $e^{-t}/2$. The lower bound follows because a strategy using $M$ readings can access at most $M$ distinct draws. Their complete traces support the same product-flow lower bound under any adaptive reading schedule.

For the upper bound choose a retained active time with $A_1-rA_0=d$ at the minimizer $r\ge1$. Such a time exists in both the zero-slope and opposite-slope cases, and it has $A_1\ge d$. Fix $\delta>0$. Start with $M-2\lfloor\sqrt M\rfloor$ independent draws and read this time on each. If a reported deficit exceeds $(1+\delta)\varepsilon$, also read the remaining retained times for that draw, up to a reserve of $\lfloor\sqrt M\rfloor$ follow-ups. Output route 1 if any completed record is incompatible with every unaliased route 0 box. Otherwise output route 0.

Every unaliased route 1 ordinate with $\gamma^2/B_L>(1+\delta)/d$ triggers a follow-up for sufficiently small $L$. At the cutoff itself the true first deficit is $2(1+\delta)(A_1/d)\varepsilon+o(\varepsilon)$, and the unaliased deficit increases with $|\gamma|$. After subtracting the allowed error it still exceeds the trigger. Once completed, this record has no unaliased route 0 explanation, by the cutoff of the retained graph and the finite-$L$ comparison. On either route a trigger requires true deficit greater than $\delta\varepsilon$. The inequality $1-\cos x\le x^2/2$ therefore bounds its probability by $O_\delta(q_L)$. The expected number of triggers is bounded at this budget scale, so the probability of exceeding the reserve tends to zero. The probability of any aliased draw also tends to zero. When neither event occurs, route 0 never produces a false flag, and route 1 is missed only if there is no draw in the stated high tail. That tail has probability asymptotic to $q_L/\sqrt{1+\delta}$. Hence the limiting error is bounded above by $e^{-t/\sqrt{1+\delta}}/2$ for every fixed $\delta>0$. Letting $\delta$ decrease to zero proves the result. At $t=0$ guessing already attains the limit. In particular the minimum total reading budget for target error $\eta\in(0,1/2)$ is asymptotic to $\log(1/(2\eta))/q_L$.

#### The exact first threshold on a near-waist branch {#ou-actual-geodesic-one-two-critical-tie}

In the two-thirds calibration take the regular side with $\lambda=f'/f>0$, a base sufficiently near the waist, and $U=(k-n)/\sqrt2$. Fix $0<s<1/3$ and use its prefix with the terminal. Write $d_3,d_2$ for the leading scaled prefix clocks of the triple and pair, respectively, and $a_i=\kappa^2d_i^2/2$. Here $d_3>d_2$. At the exact error budget $\varepsilon=(a_3-a_2)\gamma_1^2L^4/2$ the lowest-ordinate boxes are disjoint for all sufficiently short paths on this branch. Thus the one-trial risk at this exact budget is $O(L^2\log(1/L))$. [Critical equality criterion](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-critical-noise)

Use $G=K_m$, $K=K_t$, $D=\sqrt{A^2+C^2}$, $A=2/3$, $C=1/3$, and the negatively oriented chord frame $(h,k,n)$. At the collapsed Euclidean pair the first and last directions of the triple are $e=(Ah+Ck)/D$, $f=(Ch-Ak)/D$. The compared pair uses $E=(Ch+Ak)/D$, $F=(Ah-Ck)/D$. Its length root starts at $a=C$. The exact matched branch has axial derivative $\dot B=\lambda(K-G)/(9\sqrt2G)$ by the relative Spin computation. The $L$ source of the corrected Spin row points along $h$: at the center $\nabla_h U=\lambda h$, and the curvature coefficients have zero $h$ derivative. The $n$ component of the doubled area gap has variation $-\dot B+AC\dot q$. The $k$ component has only the twist derivative, so $\dot q=\dot B/(AC)$ and $\dot\tau=0$. [Exact implicit matched branch](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence)

For the normal metric $S=K I+(2-K)U\otimes U$, define $\partial_P S(e,e)=(\nabla_P S)(e,e)$. It is determined by $U(K)=-2\lambda(K-G)$ and $\nabla_P U=\lambda(P-\langle U,P\rangle U)$. A leg starting at first-order displacement $LP$ with direction $e$ and fraction $l$ has cubic clock terms $l^3\partial_e S(e,e)/4+l^2\partial_P S(e,e)/2$. This follows by expanding $1-\langle N(0),N(t)\rangle=|N(t)-N(0)|^2/2$ along a geodesic and Taylor expanding the normal metric at the leg's start. At the collapsed configuration the exact endpoint corrections start at order $L^2$ in the fractions and directions. To differentiate the quadratic clock part, differentiate the Euclidean pair formula $X=(a^2d+d\times(M Z_\perp/|Z_\perp|))/|d|^2$, where $M=a(1-a)$ and $Z$ is the doubled triple area. The rates satisfy $\dot M=-A\dot B$ and $\dot a=\dot M/(1-2C)$. Along with the intrinsic cubic terms this determines the mounting rate, since the divided clock difference has angular derivative $(4-2K)/15$ at the center.

Put $c_i(L)=C_i(sL)/L^2$. The correction $(c_3(0)c_3'(0)-c_2(0)c_2'(0))/(\lambda s^4)$ is affine in $s$ by the prefix expansion $s^2 S(e,e)/2$ and its first derivative $s^2S(e,\dot e)+s^3\partial_eS(e,e)/4$. At the waist limits $K=12+8\sqrt2$, $G=4+2\sqrt2$, the exact vector calculation gives
$$
 \frac{1517}{50}+\frac{6443\sqrt2}{300}-\frac{41\sqrt5}{50}-\frac{173\sqrt{10}}{300}
 -s\left(\frac{639\sqrt{10}}{1000}+\frac{429\sqrt5}{500}\right).
$$
At $s=0$ this lies in $(57,58)$, and at $s=1/3$ it lies in $(55,56)$. These values concern the derivative divided by $\lambda$ and therefore are limits from the regular side. The coefficient stays positive uniformly in this shutter interval on sufficiently close regular bases by continuity. Expanding the lowest-ordinate cosines gives
$$
 L^{-4}|Y_3(sL,\gamma_1)-Y_2(sL,\gamma_1)|
 =(a_3-a_2)\gamma_1^2+L\kappa^2\gamma_1^2[c_3(0)c_3'(0)-c_2(0)c_2'(0)]+O(L^2).
$$
The gap therefore exceeds $2\varepsilon$ at the stated budget. Every other edge is already excluded by the strict gap to the first limiting edge, apart from the alias mass covered by the critical-noise bound.

The same conclusion holds at the optimal shutter $s=A=2/3$. The triple prefix is its entire first leg. The two contributions for the pair prefix have fractions $a(L)$ and $A-a(L)$, with limits $C$ and $A-C$. Differentiate the quadratic clock on those partial displacements and add the two intrinsic cubic terms at those fractions. More explicitly the derivative of the pair's last unit direction is $(\dot Y+\dot a F)/A$ in the fixed mounting, with $Y=d-X$. The last partial displacement therefore has derivative $-\dot a F+(A-C)\dot F$. Both directions also acquire the mounting derivative. The exact calculation at the waist limit now gives
$$
 \frac{c_3(0)c_3'(0)-c_2(0)c_2'(0)}{\lambda}
 =\frac{240203}{30375}+\frac{113201\sqrt2+1921\sqrt5+1373\sqrt{10}}{20250}\in(16,17).
$$
The first threshold proof only uses distinct positive prefix limits and the common terminal, so it applies to the optimal shutter as well. Continuity again excludes the first edge at the exact limiting budget on sufficiently close regular bases with $\lambda>0$.

### Exact finite-budget game at the critical scale {#ou-actual-geodesic-one-two-finite-read-game}

Fix a finite catalogue of elapsed times and a total reading budget $M$. A reading may use an ordinate already drawn or request a new independent ordinate. The adversary may know the sequence of ordinates and the true route, and chooses each bounded error after seeing the current query and previous transcript. The decoder uses private randomization. Let $c_L=\varepsilon/L^4\to c>0$ and retain the normalized clock profiles $A_i(s)$ of the two routes. For this finite catalogue there is an exact limiting minimax game away from pairwise contact values. Its value can be computed to any prescribed accuracy from finitely many actual ordinates. [Clock profiles and the total readout model](#ou-actual-geodesic-one-two-full-clock-noise)

Truncate the ordinate stream at a height $H$, keeping the original atom weights. Preassign up to $M$ independent ordinates for the order in which new draws may be requested. Score only streams with all these ordinates below $H$. The truncation can change the risk by at most $M\Pr(|\gamma|>H)$, since any policy uses at most that many independent ordinates. For a retained time $s$, let the labels be the route and ordinate pairs $(i,j)$. Associate to label $(i,j)$ the closed interval of possible reports with center $A_i(s)\gamma_j^2$ and radius $c$. Form the graph joining any two labels whose intervals overlap, including labels within the same route.

The maximal cliques give an exact finite report alphabet. For a real report the labels whose intervals contain it form a clique, and therefore are contained in some maximal clique. The decoder can use a fixed choice of such a maximal clique as the report. If the true label is one of its vertices, this is an allowed finite report. Conversely every maximal clique has a common report point, because pairwise intersecting closed intervals on the line have a common intersection. That point belongs to precisely the clique's labels, by maximality. A finite-game adversary can thus realize each chosen clique by reporting a fixed point. The two constructions preserve every feasible history of queries and answers needed to transfer the minimax bounds. They apply recursively when the next time or draw index depends on earlier answers. The same finite game therefore gives the minimax risk for the truncated real experiment.

For a single scalar read, the maximum overlap flow can be computed by advancing through the two ordered lists of centers. This also works with interval bounds on the centers when both endpoints of each list are ordered. For a strict guaranteed edge the two bounds must satisfy $x^+-y^-<d$ and $y^+-x^-<d$, where $d$ is the sum of the report radii. If the first pair violates the first inequality, its right vertex cannot reach any later left vertex. If it violates the second, its left vertex cannot reach any later right vertex. When the pair is compatible, match the smaller remaining mass. To justify that step, take a maximum flow maximizing the first-pair mass. If both vertices have spare capacity, the flow can increase. If only one has spare capacity, reroute from a different neighbor of the saturated vertex. If both are saturated with positive flow to other vertices, the two crossing edges can be exchanged for the first pair and the later pair. The later pair is compatible by monotonicity of the interval endpoints. Thus the smaller mass can always be exhausted before proceeding. The closed-edge rule uses weak inequalities and the same argument. The algorithm uses a linear number of arithmetic operations after sorting. Truncation reduces the full flow by at most the sum of removed capacities from the two sides.

To evaluate the game, use the original prior and product atom weights over the retained streams. At each turn the decoder can choose an admissible time and draw index, or stop and report a route. The adversary responds by selecting any maximal clique containing the true current label. The game tree has finitely many histories. A finite matrix game is obtained by letting each player choose a full contingent plan for the histories it observes. Its value is the exact truncated risk. Mixing adversary plans does not change the worst error against a given decoder, since a maximum over a finite set is achieved by a single plan. Independent private randomization of the decoder can be represented by a distribution on its contingent plans.

With two reads, a linear program suffices without enumerating contingent plans. Fix the first address. For each first report $r$, use $q_{r,a}$ for the probability of second action $a$, summing to one over its available actions. Use $0\le w_{r,a,z}\le q_{r,a}$ for the joint probability of choosing $a$ and declaring route 1 after the second report $z$. Stopping uses a dummy second report. For each route $i$, pair of potential ordinates $\xi=(\gamma_j,\gamma_k)$, and feasible first report $r$, bound $u_{i,\xi,r,a}$ below by $w_{r,a,z}$ on route 0 or by $q_{r,a}-w_{r,a,z}$ on route 1 for each feasible second report $z$. Bound $v_{i,\xi}$ below by $\sum_a u_{i,\xi,r,a}$ for each such $r$. Minimize $\frac12\sum_{i,j,k}p_jp_kv_{i,\xi}$. The second report is chosen after the adversary sees $a$, giving the separate maxima represented by the $u$ constraints. The first report is chosen before the second action, giving the maximum over $r$ represented by $v$. Conversely the observer uses $q$ to choose the action and declares route 1 with probability $w/q$ after the reported $z$ when $q>0$. The value is therefore the exact truncated risk. Over different first addresses, take the smallest value, since the adversary sees the first query and can choose its responses separately for each address.

Apply the construction at finite $L$ with the exact normalized cosine centers and radius $c_L$. For each fixed $H$, all pairwise interval intersections stabilize if $2c$ differs from every distance $|A_i(s)\gamma_j^2-A_{i'}(s)\gamma_k^2|$ on these retained labels and times. The graph alphabets and the finite game value then stabilize. The tail estimate is uniform in $c$ and $L$, so the full finite-$L$ minimax value converges whenever $c$ avoids all such contact values over actual ordinates. The limiting closed-interval value $V(c)$ is the uniform limit of the finite-height game values. It is nondecreasing and right-continuous in $c$ and has left limits, since every finite-height game changes only at a finite set of contact values. At a contact the exact finite-$L$ interval graph decides the incidences. Comparison with neighboring noncontact radii gives $V(c-)\le\liminf V_L\le\limsup V_L\le V(c)$.

#### Two reads can benefit from a fresh ordinate {#ou-actual-geodesic-one-two-critical-fresh-ordinate}

In the explicit two-thirds calibration, the largest full profile difference is at $A=2/3$. Set $a_i=A_i(A)$, $\Delta=a_1-a_0$ and $x_j=\gamma_j^2$. The open first plateau consists of radii strictly between the threshold for the lowest diagonal and the smallest threshold for any other edge of the prefix-and-terminal graph. It contains the nonempty interval
$$
 \frac{\Delta x_1}{2}<c<\frac12\min\left\{b(x_2-x_1),\frac{\Delta x_2}{1+a_0/b}\right\}.
$$
Throughout the open plateau, $2c<\Delta x_2$ by the second diagonal, and $2c<b(x_2-x_1)$ by the edge from the second left vertex to the first right vertex. The prefix gap of the latter edge is at most its terminal gap: $a_0x_2-a_1x_1\le b(x_2-x_1)$, while $a_1x_1-a_0x_2\le bx_1<b(x_2-x_1)$. Every strategy confined to one draw has minimax error at least $p_1/2$ for all sufficiently small $L$. At ordinate $\gamma_1$, the two full cosine traces differ in sup norm by less than $2\varepsilon$, by uniform convergence and the strict lower inequality. Their midpoint can be reported during the entire draw, independent of how the observer chooses later queries. Here $p_j$ denotes the full Poisson mass of the absolute ordinate $\gamma_j$.

An adaptive strategy with at most two reads has risk at most $p_1(1-p_2)/2+O(L^2\log(1/L))$. First read the terminal. Among unaliased draws, its lowest-ordinate interval is separated from every other terminal interval by the strict first bound on $2c$. If the report falls outside that interval, read the prefix $A$ on the same draw. The two-time graph has only the lowest-ordinate conflict edge, so these readings identify the route. If the terminal report falls in the lowest interval, request a fresh ordinate and read only its prefix $A$. Report route 1 when that normalized deficit exceeds $(a_0+a_1)x_2/2$. This threshold lies strictly between $a_0x_2+c$ and $a_1x_2-c$. On route 0 an unaliased draw exceeding the threshold must have $|\gamma|>\gamma_2$, by monotonicity. On route 1 every unaliased draw with $|\gamma|\ge\gamma_2$ exceeds it despite the reporting error. The second draw is independent of the first, and the missing mass between these two tail events is $p_2>0$. Charging any alias to the error gives the stated bound. [First conflict edge and second-ordinate gap](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-critical-noise)

For an explicit comparison with fixed schedules on the catalogue $\{A,1\}$, take $c=470a_0$ at a sufficiently close regular near-waist base. The coefficient ratio $v/u$ lies in $(0.69,0.71)$ by continuity at the waist. Thus $a_1/a_0=16/(1+v/u)^2$ and $b/a_0=(4+v/u)^2/(1+v/u)^2$ lie in the corresponding rational intervals. The two-ordinate bounds above certify that $c$ is inside the first plateau. For the scalar prefix graph, retain the first thirty Platt ordinates. Widen their five-decimal values by $10^{-5}$, retain only edges for which $|x_j-(a_1/a_0)x_k|<940$ throughout the intervals, and round each capacity down using $Z<0.0231$. The integer flow with denominator $100000$ gives a common mass of at least $23/50$. The finite exact graph keeps these edges because their margins are strict. [LMFDB ordinate data](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=30&format=plain) · [Reliability of the ordinate data](https://www.lmfdb.org/zeros/zeta/Reliability)

Two fresh prefix draws consequently have worst error at least $(23/50)^2/2$ by using the product flow. A fresh terminal draw can be matched with mass one, so a fixed schedule using one terminal with a fresh prefix has an even larger lower bound. Two terminal reads give risk $1/2$, and all schedules confined to one draw have error at least $p_1/2$. Meanwhile $Z>0.023$ and $Z<0.0231$ with the certified first two simple ordinates give $p_1(1-p_2)<0.45^2<(23/50)^2$. Therefore the terminal-first adaptive strategy strictly improves on every fixed two-reading schedule on this catalogue for sufficiently small $L$. The observer's route decision may be randomized in all these comparisons.

#### Private randomization of the fixed schedule {#ou-actual-geodesic-one-two-private-read-schedule}

The lower bound $(23/50)^2/2$ also holds if the observer privately draws a schedule before reading any report. Here a schedule specifies the addresses and whether to reuse the first ordinate. The replay attains the same prefix flow after removing every edge incident to the lowest ordinate except its diagonal. The capacity of that isolated edge can then be raised to its actual mass $p_1$. Extend the resulting partial matching, of mass $M\ge23/50$, to a probability coupling of the two ordinate laws by coupling the residual marginals. Keep a flag marking membership in the matched part. A prefix report on that part uses a common point in the two exact error intervals.

Couple the observer's private schedule and decision coins identically in the two experiments. When the first query is the prefix, use the prefix coupling on the first draw. If the second query uses the same draw, repeating the prefix keeps its first report, while the terminal is common on the lowest diagonal. If the second query is on a fresh draw, use an independent prefix coupling for a prefix query or identical ordinates for a terminal query. When the first query is the terminal, couple its ordinates identically. A prefix on the same draw can then report the lowest-ordinate midpoint whenever that ordinate is drawn. A query on a fresh draw is treated by the same independent rule. Every terminal returns its exact center.

Each route can implement these corruption rules by sampling the auxiliary partner and match flag conditional on its own ordinate and the current public query. It retains the first report when needed and uses no knowledge of the private second choice. Conditional on every schedule the probability of coincident transcripts is at least $\min\{p_1,M^2\}\ge(23/50)^2$. The final decisions agree on those transcripts when their private coins agree, so the mean of the two error probabilities is at least half that mass. Fixing the auxiliary corruption seeds gives the same lower bound in the supremum over deterministic corruptions. The adaptive strategy still has limiting upper error below $0.45^2/2$, so private advance randomization does not close the gap.

#### Exact adaptive value for any finite reading budget {#ou-actual-geodesic-one-two-exact-adaptive-value}

Throughout the first plateau above, let $M_L^A$ be the maximum scalar prefix flow of the two routes on unaliased ordinates at the exact length $L$. Use the original Poisson weights and the exact prefix intervals of radius $\varepsilon$. Write $r_L$ for the one-draw alias probability and $V_L^{(N)}$ for the fully adaptive minimax error using at most $N\ge1$ reads from $\{A,1\}$. Then for all sufficiently small $L$,
$$
 \frac{p_1^{N-1} M_L^A}{2}\le V_L^{(N)}\le\frac{p_1^{N-1} M_L^A}{2}+Nr_L,
 \qquad r_L=O(L^2\log(1/L)).
$$

For the lower bound, couple the first $N-1$ potential fresh draws identically across routes, independently in their order of first use. With probability $p_1^{N-1}$ they all draw $\gamma_1$ and can give common reports at both times. With common private decision coins the observers make the same choices while these transcripts agree. If the $N$th independent draw is reached on this event, accessing it uses the last query. Couple its ordinate identically for a terminal query, or extend the scalar prefix flow to an independent coupling for a prefix query. Agreement then has probability at least $M_L^A$. The marginals preserve the independent ordinate law and the reports depend only on observed queries and auxiliary randomness, which can be fixed against the observer.

For the upper bound use fresh terminal queries until a report lies outside the lowest-ordinate interval, or until $N-1$ queries have been spent. At the first such report outside the interval, read the prefix on that same draw. That branch has no unaliased conflict. If all $N-1$ terminals fall inside the interval, read one fresh prefix and use an optimal scalar minimax decision on it. On the unaliased streams the latter branch requires that the first $N-1$ ordinates all be $\gamma_1$. The scalar decision ignores their report values and the last ordinate is independent. Its error contribution is at most $p_1^{N-1} M_L^A/2$. Any alias among the $N$ potential draws has probability at most $Nr_L$. Away from scalar contact values the flow converges by first truncating the ordinate heights and then restoring their discarded mass, yielding the exact limiting risk for each fixed $N$.

The strict gap from private fixed schedules extends throughout this open plateau for the near-waist two-thirds example. Indeed the unaliased scalar graph contains the disjoint edges $(1,1)$ and $(10,2)$. For the latter, $2477<x_{10}<2478$, the bounds on $x_1,x_2$, and $5.47<a_1/a_0<5.61$ give $|x_{10}-(a_1/a_0)x_2|<(a_1/a_0-1)x_1$. Thus $M_L^A$ is bounded strictly above $p_1$. The single-prefix threshold at $\gamma_2$ bounds it strictly below one. The lowest left atom can reach only the lowest right atom because $a_1x_2-a_0x_1>2c$. A maximum flow can therefore saturate the lowest diagonal by redirecting any incoming flow at that right vertex. The private-schedule lower bound with $M=M_L^A$ strictly exceeds the adaptive value for sufficiently small $L$.

For a privately chosen fixed schedule, let $d$ draws receive both addresses and $k$ other draws receive only the prefix. A causal coupling applied independently to distinct draws has agreement probability at least $p_1^d(M_L^A)^k$. This holds whether the first query on a draw is a terminal or a prefix, since the prefix flow preserves the lowest diagonal. Repeated queries and terminal-only draws preserve the coupling. Since $2d+k\le N$, the agreement probability exceeds $p_1^{N-1}M_L^A$ for every fixed $N\ge2$ when $p_1<M_L^A<1$. If $d+k\le N-1$, this follows from $p_1^d(M_L^A)^k\ge p_1^{N-1}$. Otherwise all queries are fresh prefixes and $(M_L^A)^N>p_1^{N-1}M_L^A$. The bounds on $M_L^A$ away from $p_1$ and one make the separation uniform over the schedules at fixed $N$ and absorb $Nr_L$ for short paths. This applies to both the near-waist and native Qian calibrations.

#### The first additional conflict changes the factorization {#ou-actual-geodesic-one-two-second-conflict}

For the near-waist two-thirds calibration take $0.697<v/u<0.699$. Throughout this band the first three distinct edge thresholds of the joint graph are attained in order by $(1,1)$, $(3,2)$, and $(2,1)$. In units of $a_0$ the distances of the second and third edges are $(a_1/a_0)x_2-x_3$ and $(b/a_0)(x_2-x_1)$ respectively. The rational interval replay checks these strict inequalities with the first four certified ordinates. For right indices at least three, the lower bound $\Delta x_3/(1+a_0/b)$ is already larger than the third threshold distance. For right index two and left index at least four, use the terminal gap $b(x_4-x_2)$. For right index one and left index at least three, use $b(x_3-x_1)$. The remaining comparisons use only the first three ordinates. [Certified ordinate data](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=4&format=plain)

Let $J_L$ be the maximum unaliased joint flow for the two times. The same causal coupling gives the lower bound $V_L^{(N)}\ge J_L^{N-1}M_L^A/2$ at any critical scale. On each of the first $N-1$ potential draws, pair the ordinates by extending the joint flow and store a common report for each address on its matched part. Agreement occurs with probability at least $J_L^{N-1}$ before a possible final fresh draw, whose scalar prefix or terminal can be coupled as before. In the two open plateaus after the second edge, the joint flow equals $p_1+p_3$. Edge $(3,2)$ contributes $p_3$ because $p_3<p_2$, whereas $(2,1)$ uses the already matched right mass $p_1$. For every fixed $N\ge2$, the lower bound strictly exceeds the first-plateau expression $p_1^{N-1}M_L^A/2$ as soon as $(3,2)$ enters and all the inequalities remain strict.

When the first query is fixed at the terminal, the exact two-read value on the second open plateau is
$$
 \frac{p_1M_L^A+\min\{p_3,(p_2+p_3)M_L^A\}}{2}+O(r_L).
$$
Write $I_j$ for the terminal interval of ordinate $\gamma_j$. The low interval $I_1$ remains isolated until $(2,1)$ enters. The only new joint conflict uses the nonempty overlap $I_2\cap I_3$. The terminal gap from $\gamma_3$ to $\gamma_4$ already exceeds the plateau width. On this overlap, reuse of the sample leaves the conflict $(3,2)$ with available mass $p_3$. A fresh prefix leaves both original values $\gamma_2,\gamma_3$ possible with total mass $p_2+p_3$ on each route, and has scalar overlap $M_L^A$. The observer can use the smaller contribution, use a fresh prefix on $I_1$, and reuse the first sample elsewhere. To see the lower bound, couple the entire $\{\gamma_2,\gamma_3\}$ block with a reserved subflow of mass $p_3$ on $(3,2)$, and report one fixed point of $I_2\cap I_3$ on the whole block. The second query is then chosen independently of the true ordinate in this block. The same causal coupling can match the subflow on reuse or the scalar flow on a fresh sample. Thus hidden randomization among these actions cannot lower the minimum. Here $M_L^A\ge23/50$ while $p_3/(p_2+p_3)<0.42$, so reuse attains the minimum in this block.

The unrestricted two-read value on this plateau is
$$
 V_L^{(2)}=\frac{p_1M_L^A+p_3}{2}+O(r_L).
$$
The terminal-first rule attains the upper bound. To bound prefix-first policies, use two disjoint pools of first-draw ordinates. Put only the two route-labeled copies of $\gamma_1$ in the low pool and give them a common prefix report. Reuse can then incur a common report of mass $p_1$, and a fresh prefix permits mass $p_1M_L^A$. This pool contributes at least $p_1M_L^A/2$ irrespective of the second action.

In the other pool, use $\gamma_3,\ldots,\gamma_9$ on route 0 and $\gamma_2$ on route 1. Give all these states the upper endpoint of route 0's exact $\gamma_3$ prefix interval. For the limiting intervals this report belongs to each route-0 interval because $x_9-x_3<1823<2c/a_0$. It lies strictly inside route 1's interval since $(3,2)$ has entered and $(a_1/a_0)x_2>x_3$. The same incidence holds at sufficiently small $L$. Reusing the sample and reading its terminal permits a common mass $p_3$ on $(3,2)$. For a fresh prefix the two scalar ordinate laws have weights $(\sum_{j=3}^9p_j)p_k$ and $p_2p_k$. The first hundred Platt ordinates give a rational lower flow of $7267061/10^8>0.07>p_3$ for these laws. The replay rounds capacities down and uses only scalar edges whose normalized gap is strictly less than $1823$. Choosing a fresh terminal, repeating the prefix, or stopping permits at least the smaller pool mass, which is at least $p_3$. The observer receives a single report throughout this pool, so its private randomization over second actions has the same law for each possible first ordinate there. The corruption may respond separately to each public action. The resulting lower error is at least $p_3/2$ for this pool. The two pools use disjoint first-draw masses on each route, so the bounds add. Randomizing the first address also preserves the lower bound because the adversary sees that query. [First hundred Platt ordinates](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=100&format=plain) · [Data verification](https://www.lmfdb.org/zeros/zeta/Reliability)

#### The third joint edge raises the optimal error {#ou-actual-geodesic-one-two-third-plateau-jump}

Keep $0.697<v/u<0.699$ and use the normalized width $w=2c/a_0$. The replay places the threshold for $(2,1)$ strictly between $1852$ and $1860$. As $w$ crosses this threshold, the limiting two-read risk rises by more than $0.004$. This is a jump in the adaptive experiment even though the unaliased joint flow for a single draw remains $p_1+p_3$ on the two adjoining open plateaus.

For $w<1860$, the scalar flow satisfies $p_1M_L^A<0.166$ for sufficiently small $L$. To prove it, take the first 500 Platt ordinates and round capacities up, keeping every possibly compatible edge at width $1860$ under the certified intervals for the centers. For omitted right vertices there are no edges to the retained left vertices. Already the right center at ordinate $500$ exceeds the largest retained left center by more than $1860$ in normalized units. The strict margin persists at small $L$, and higher unaliased centers are monotone. Thus all omitted edges use omitted left capacity, bounded by one minus the certified lower sum of the retained weights. This bounds the full flow and places the error below $(0.166+p_3)/2+O(r_L)$ on the second plateau. [First 500 Platt ordinates](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=500&format=plain)

Just above $(2,1)$, the prefix-first adversary adds left $\gamma_2$ to the low pool by using the upper endpoint of the left $\gamma_1$ prefix report. The middle pool stays as above. For a terminal-first observer, the adversary reports one fixed point of $I_1\cap I_2$ on low mass $p_1+7p_2/8$ on route 0 and $p_1$ on route 1. It reports one fixed point of $I_2\cap I_3$ on the remaining middle mass $p_3+p_2/8$ on route 0 and $p_2+p_3$ on route 1. The fractional allocation of left $\gamma_2$ is made independently of the reader and the next ordinate. The intervals $I_1$ and $I_3$ remain disjoint at these widths. The low pool admits reuse mass $p_1$ and the middle admits reuse mass $p_3$ in either order of reading.

For a fresh prefix the replay certifies a low flow greater than $0.174$ and a middle flow greater than $p_3$, using the above terminal-first weights and guaranteed edges at width $1852$. The prefix-first low pool has at least those capacities, and its previous middle-pool certificate still applies. Repetition of the first address on the same draw, a fresh terminal, or stopping gives at least the smaller pool mass. Conditional on each common first report the observer's second action is independent of the latent ordinate. The error adversary can separately realize the bounds for each public action. The combined lower bound exceeds $(0.174+p_3)/2$ on the third plateau for $w<1860$. The strict gap between the bounds gives the stated jump after sending $L$ to zero on each side.

#### Two first-report classes suffice on the third plateau {#ou-actual-geodesic-one-two-third-plateau-two-reports}

Use the near-waist coefficient band $0.697<v/u<0.699$ and normalized width $D_{21}/a_0<w=2c/a_0<1860$. Write $P_{i,j}$ for the exact prefix interval on route $i$ at ordinate $\gamma_j$, and $I_j$ for the corresponding common terminal interval. For unaliased reads, the only joint conflicts are $(1,1),(3,2),(2,1)$. After the first query there are two disjoint report regions where another reading of the same sample can still leave a conflict. The table gives all first atoms eligible for each region.

| First address | First-report region | Route 0 indices | Route 1 indices |
| --- | --- | --- | --- |
| Prefix | $P_{0,2}\cap P_{1,1}$ | $1,\ldots,8$ | $1$ |
| Prefix | $P_{0,3}\cap P_{1,2}$ | $3,\ldots,10$ | $1,2$ |
| Terminal | $I_1$ | $1,2$ | $1,2$ |
| Terminal | $I_2\cap I_3$ | $2,3$ | $2,3$ |

For a prefix first, $(a_1/a_0)x_1>x_2>x_1$ gives $P_{0,1}\cap P_{1,1}\subset P_{0,2}\cap P_{1,1}$. In this low region the upper endpoint of $P_{0,1}$ belongs to all eight listed left intervals and to the first right interval. The interval bounds exclude left index 9 and right index 2 from the entire region. In the other region use the upper endpoint of $P_{0,3}$. It lies in each listed left interval since $x_{10}-x_3<1852$. The first two left intervals end below the region, and $x_{11}-x_3>1860$ excludes every higher left index. Right index one also contains this endpoint, and the third right interval begins above the region. For the terminal, $I_1$ meets $I_2$ and is disjoint from $I_3$. The overlap $I_2\cap I_3$ is separated from $I_4$ and every subsequent unaliased interval. A common representative in the low region can therefore be chosen in $I_1\cap I_2$. All these statements follow by strict rational interval comparisons and persist at small $L$.

Replace each report in one of the two regions by its region label. If it lies outside both, a second reading of the other address on the same draw identifies the route. Within each region, the listed common report can be used by every eligible atom on that side, so the adversary can realize every move of the reduced game by reporting that one representative. Conversely, the observer can implement a strategy for that game by using the region of the actual report, together with exact classification outside the two regions. The two-symbol game is therefore exact on the unaliased observations and the gap to the full experiment is at most the two-draw alias probability. In its two-read linear program, the first ordinate need only range over the union of the listed sets. If the second potential ordinal is truncated at height $H$, the additional error is bounded by its original tail probability times the average prior mass of that first-ordinate union.

#### Exact value with a prefix first {#ou-actual-geodesic-one-two-third-plateau-prefix-first}

Write $F_L(U,W)$ for the maximum scalar prefix flow on the unaliased graph with capacities $Up_j$ on the left and $Wp_j$ on the right, where $p_j$ is the original Poisson weight. Put $U=\sum_{1\le j\le8,\,j\ne3}p_j$. The two-read prefix-first risk is
$$
 \frac{F_L(U,p_1)+p_3}{2}+O(r_L).
$$
For the upper bound, take a fresh prefix in the low first-report region and an optimal scalar decision for capacities $Up_j,p_1p_j$. In the other region, reuse the first draw and declare route 1 on the joint intersection $(3,2)$. On the unaliased event, the entire mass of the left third ordinate can be charged as error, including cases in which it could have sent a low first report. The remaining low-region weights are exactly bounded by $U$ and $p_1$. Reuse also identifies the route outside the two regions.

For the lower bound, put all left indices $1$ to $8$ except $3$ and right index $1$ in the low pool. Put left indices $3,9,10$ and right index $2$ in the other pool. Use the common report representatives above. In the low pool, reuse leaves at least $p_1$ of overlap, whereas a fresh prefix has overlap $F_L(U,p_1)\le p_1$. In the other pool, reuse leaves at least $p_3$ of overlap and the weighted fresh flow exceeds $p_3$. The latter inequality uses the first 500 Platt ordinates, rounded-down capacities with scale factors $p_3+p_9+p_{10}$ and $p_2$, and guaranteed edges at width $1852$. Repeating the first report, stopping, or drawing a fresh terminal retains at least the smaller pool mass in each case. The common report in each pool lets the adversary act separately after any public second action. Thus even a private randomized continuation incurs at least the two stated overlap masses, divided by two for the equal route priors. The pools are disjoint on each side, so their bounds add. [Certified Platt ordinates](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=500&format=plain)

#### Reading the prefix first attains the unrestricted two-read value {#ou-actual-geodesic-one-two-third-plateau-optimal-address}

Throughout the third-plateau band above, the best terminal-first risk exceeds the prefix-first risk by at least $0.0012891-O(r_L)$ for sufficiently small $L$. Thus the unrestricted two-read value is $(F_L(U,p_1)+p_3)/2+O(r_L)$. Randomizing the first address cannot improve this value because the adversary observes that address.

For the terminal-first lower bound, let $R$ be the total Poisson mass of the retained second ordinates. Use the two common terminal reports. On each route, ordinate one can use the low report, ordinate three can use the other report, and ordinate two can choose either. Let $q_-,q_+$ be the respective probabilities of reading a fresh prefix, and let $t_-,t_+$ be the probabilities of reading a fresh terminal. Stops and same-address repeats are covered by reuse of the prefix, which the observer may ignore. Let $d$ be the worst error on right ordinate two in the latter report when reusing the first draw, including the probability of that action. The joint conflict $(3,2)$ forces an error of at least $1-q_+-t_+-d$ on left ordinate three for this action. The joint conflict $(1,1)$ forces a total error of at least $1-q_--t_-$ on the first-ordinate pair in the low report.

Let $a_j,b_j$ be the unconditional contributions to the left and right errors when the observer chooses a fresh prefix in the low report and the new ordinate is $j$. Write $c_j,e_j$ for the other report. Each contribution is between zero and its action probability. Every guaranteed scalar edge $(j,k)$ imposes $a_j+b_k\ge q_-$ and $c_j+e_k\ge q_+$, since an adversary can give the same new prefix report at its two endpoints. Grant the observer the exact second ordinate when reading a fresh terminal. Its left error contributions can then be written as $h_{-,j},h_{+,j}$ and its right contributions as $t_--h_{-,j},t_+-h_{+,j}$, with $0\le h_{\pm,j}\le t_\pm$.

The mandatory pairs contribute at least $R[p_1(1-q_-)+p_3(1-q_+-d)]$ plus their fresh-prefix errors. On left ordinate two the error is bounded below by $\max(a_j+h_{-,j},c_j+h_{+,j})$. On right ordinate two it is bounded below by $\max(b_j+t_--h_{-,j},e_j+d+t_+-h_{+,j})$. The maxima occur inside the sum over second ordinates because the adversary knows the potential draw when choosing the first report. Introduce one variable for each maximum. With the anchor and flexible-pair weights, these inequalities give a linear program for a lower bound on twice the risk.

For the uniform certificate, split $[0.697,0.699]$ into 80 intervals of length $1/40000$. On each, bound $a_1/a_0=16/(1+v/u)^2$ by its endpoint values. Widen each five-decimal Platt ordinate by $10^{-5}$ in both directions and use $0.02309570<Z<0.02309572$ for the Poisson normalization. The terminal lower bound uses rounded-down masses for the first 2000 second ordinates and edges guaranteed at width $1852$ across the entire cell. Write the resulting objective as $K+c\cdot x$ with $Ax\le b$ and $0\le x\le1$. Any nonpositive multipliers $\lambda$ give the lower bound $K+\lambda\cdot b+\sum_i\min(0,c_i-(A^{\mathsf T}\lambda)_i)$. The certificate rounds the computed multipliers to rationals and evaluates this expression exactly.

For the prefix upper bound, retain the first 6000 second ordinates with rounded-up masses and all edges possible at width $1860$. Each omitted right center lies above the last retained left center by more than that width. The additional scalar flow is therefore bounded by $U$ times the omitted left mass. The ordered greedy match computes the retained maximum flow. If two edges cross in the ordered lists, their uncrossed edges are also allowed by the endpoint inequalities, so flow can be rerouted to saturate the first compatible pair at each step. Add the upper bound on $p_3$ to this flow and tail bound. Across the 80 cells, the smallest certified excess of the terminal lower bound over this prefix upper bound, for twice the error, is $2578229904825972296069/10^{24}$. The finite-edge comparisons have strict margins at each fixed admissible width. They persist for small $L$, while the union of the two possible alias events has mass at most $2r_L$. [Platt ordinate data](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=6000&format=plain) · [Data verification](https://www.lmfdb.org/zeros/zeta/Reliability)

#### Three reads can benefit from switching samples at the second read {#ou-actual-geodesic-one-two-third-plateau-three-reads}

On the same third-plateau band, suppose the first two reads always inspect both addresses on the first sample. The exact three-read risk in this family, to within $O(r_L)$, is
$$
 \frac{F_L(p_1+p_2,p_1)+F_L(p_3,p_2)}2.
$$
An ambiguous pair of reports can involve only the vertices of one connected component of the joint-conflict graph. In the low component the left indices are $1,2$ and the right index is $1$. In the other component there is only $(3,2)$. Each component admits a common real pair of reports. Use the upper endpoint of $P_{0,1}$ and a point of $I_1\cap I_2$ for the low component, and any pair of common reports on the edge $(3,2)$ for the other. A fresh prefix gives the two scalar flows in the displayed value. For the lower bound, each component can give its common pair regardless of the second potential ordinate. A fresh terminal permits overlap of the smaller pool mass, by matching identical second ordinates. A repeated address or stopping also permits that overlap. Both bounds hold in either order of the first two reads.

An adaptive policy reads the first prefix. Outside the two regions, the complementary read identifies the route. In the middle region, read the first terminal and, on the ambiguity $(3,2)$, take a fresh prefix. This branch incurs at most $F_L(p_3,p_2)/2$. In the low region, read both addresses on a fresh sample and assign any joint ambiguity to route 0. Only right index $1$ can send the first low report, and only right indices $1,2$ can be jointly ambiguous on the fresh sample. Thus this branch incurs at most $p_1(p_1+p_2)/2$, using original product weights even when the first report depends on the potential fresh ordinate.

The scalar edges $(1,1),(3,2),(10,3)$ each have normalized gap below $1852$ throughout the band. With capacity factors $p_1+p_2$ on the left and $p_1$ on the right, their endpoints are disjoint and can carry $p_1^2,p_1p_2,(p_1+p_2)p_{10}$ respectively. Writing $S_j=\gamma_j^2+1/4$, the two nontrivial capacity comparisons are $S_1+S_2>S_3$ and $(S_1+S_2)S_3<S_2S_{10}$. The widened Platt ordinate intervals verify both inequalities and give $(p_1+p_2)p_{10}/2>0.0027$. Hence the adaptive policy improves on the entire family above by more than $0.0027$ in the short-arc limit. [First ten Platt ordinates](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=10&format=plain)

A lower bound on the unrestricted value keeps the full two-read continuation. For any budget $N\ge2$, couple a mass $J_L$ of the first draws along joint edges. On that mass, fix a common report at each address and use it on every read of the first draw. Conditional on any matched pair, the two routes still have equal weights and the fresh samples have their original independent law. Simulating all reads of the first draw leaves at most $N-1$ reads on fresh samples. The adversary can use a separate continuation for each pair, obtaining $V_L^{(N)}\ge J_LV_L^{(N-1)}$. This argument also applies by taking finite joint flows with masses approaching $J_L$. In particular the third-plateau unrestricted three-read risk is bounded below by $(p_1+p_3)[F_L(U,p_1)+p_3]/2+O(r_L)$.

## Fixed endpoints, clock imbalance and relative transport {#ou-right-corner-holonomy-clock-fiber}

`MODEL / ARGUED` Work on the unit round spinor sphere $S^3$. Fix signed endpoints $P,R$ with $c=P\cdot R\in(0,1)$, and a positive acute right join through $Q$. Write $u=P\cdot Q=\cos a$, $v=Q\cdot R=\cos b$. Orthogonality at $Q$ gives $uv=c$. In the logarithmic overlap calibration $A=-K\log u$, $B=-K\log v$ with $K>0$, the direct and broken clock totals coincide at $S=-K\log c=A+B$. Every positive split of this fixed total is possible with continuous geometric waypoints. To see it, put $e=(R-cP)/\sqrt{1-c^2}$ and choose any unit $w$ perpendicular to $P,R$. For the desired $u,v$ define

$$
Q=uP+\frac{v(1-u^2)}{\sqrt{1-c^2}}e
+\sqrt{\frac{(1-u^2)(1-v^2)}{1-c^2}}\,w .
$$

Its norm is one and its two endpoint inner products are $u,v$. The tangent dot product at $Q$ is proportional to $c-uv=0$. Thus all positive time splits are attained with the same fixed endpoints by this calibration. Conversely the endpoint inner products determine the two displayed in-plane coefficients, leaving precisely the choice of $w$ on the transverse unit circle.

The relative round parallel transport has principal rotation angle $\mathcal E$ equal to the spherical excess of the right triangle in the totally geodesic two-sphere spanned by $P,Q,R$. Let $\delta=|A-B|$. Then

$$
\boxed{\displaystyle
\cos\mathcal E=\frac{u+v}{1+c}
=\frac{\cosh(\delta/(2K))}{\cosh(S/(2K))}.}
$$

Indeed the right spherical triangle gives $\tan(\mathcal E/2)=\tan(a/2)\tan(b/2)$, so its square is $(1-u)(1-v)/((1+u)(1+v))$. The cosine of twice the arctangent yields $(u+v)/(1+uv)$. Substituting the exponential overlaps gives the hyperbolic expression. This uses the round holonomy calibration of the preceding sections. In particular the relative angle is strictly positive for positive legs and is largest for equal legs.

Given the endpoints and the relative transport angle, the unordered pair of overlaps is the root pair of $X^2-(1+c)\cos\mathcal E\,X+c=0$. Equivalently the inner signed-clock radius is
$$
\delta=2K\operatorname{arcosh}\!\bigl(\cos\mathcal E\cosh(S/(2K))\bigr).
$$
Viewing relative transport as a rotation at $P$, it fixes the normal to the plane $\operatorname{span}(e,w)\subset T_PS^3$. The rotation on that plane has angle $\mathcal E$ with sign fixed by the chosen orientation of the loop. Its action on $e$ is $\cos\mathcal E\,e\pm\sin\mathcal E\,w$. Thus the full oriented relative transport recovers $w$ through the nonzero sine. The sign is fixed for all positive splits with that orientation, by continuity without degeneracy. The two possible orders of the root pair then give the only possible intermediate points, coalescing for equal legs. Recording the first leg's length resolves the order.

The inverse has sharp square-root sensitivity at the equal-leg configuration. For two possible imbalances $\delta_1,\delta_2$, at the same total,
$$
|\delta_1-\delta_2|
\le 2K\sqrt{2\cosh(S/(2K))\,|\cos\mathcal E_1-\cos\mathcal E_2|}.
$$
This follows from $\cosh x-\cosh y\ge(x^2-y^2)/2\ge(x-y)^2/2$ for $x\ge y\ge0$. At $\delta=0$ the change of cosine is asymptotic to $\delta^2/(8K^2\cosh(S/(2K)))$, so the exponent $1/2$ is sharp. On $\delta\ge\delta_0>0$ the inverse is Lipschitz with constant $2K\cosh(S/(2K))/\sinh(\delta_0/(2K))$ in the cosine variable.

If one also fixes the total angular length $L=a+b$ at constant arc-length speed, its compatibility with the endpoint enforces
$$
\cos(a-b)=2c-\cos L,\qquad
\arccos c<L\le2\arccos\sqrt c .
$$
The lower inequality is the strict geodesic triangle inequality. The upper bound follows from $2c-\cos L\le1$, attained by equal lengths. Every intervening value occurs by continuity of the positive splits, with $L\to\arccos c$ at a vanishing leg. Thus imposing this additional measured total fixes the unordered angular and logarithmic lengths. If only the logarithmic total is held fixed, each imbalance $0\le\delta<S$ is possible. Combined with the [signed native spin preparation](appendix-a-observed-clock-composition.md#ou-signed-clock-stochastic-order), any broken-law even increment distribution supported in $[-S,S]$ can be obtained at the same endpoints when the corner is a continuous waypoint and the sign gate is mounted independently. At the radius $S$ one uses an aligned sign gate with positive legs.

### Finite waypoint orbits give a finite prime-mean inverse {#ou-fixed-orbit-finite-prime-inverse}

If the intermediate point must belong to the fixed start's orbit under products of native Hurwitz letters, the allowed waypoint set is finite because every product is a bilateral Hurwitz action. This restricts the possible imbalances to a finite catalogue. The aligned branch adds the outer total radius. Let $r_1,\ldots,r_N$ be the distinct known radii, all in $[0,h]$ with $h<\log(3/2)/2$. The unknown even law is $\sum_i p_i U_{r_i}$. First, $N$ sufficiently narrow prime-two means suffice to identify all weights. Use the normalized inverse-variance probes from the finite-mean theorem, with $j=J,J+1,\ldots,J+N-1$. Put $y_i=\exp(-r_i^2/h^2)$, $a_*=e^{-1}$, $b_*=\exp[-(\log(3/2)/h-1)^2]<a_*$ and $w_2=\log2/\sqrt2$. The response matrix has entries

$$
C_{k,i}=w_2y_i^{J+k}+E_{k,i},\qquad |E_{k,i}|\le C_0 b_*^{J+k-1},\qquad 0\le k<N .
$$

The remainder follows by the separated prime branches and the uniformly finite first weighted moment of their pushforward. Divide each column by $w_2y_i^J$. The resultant matrix converges to the Vandermonde $V_{k,i}=y_i^k$, since the error entries are bounded by $C_1(b_*/a_*)^{J-1}$. Distinct radii give distinct $y_i$, hence invertibility for sufficiently large $J$. More explicitly for $N\ge2$ put $\Delta_y=\min_{i\ne j}|y_i-y_j|$. Lagrange interpolation bounds $\|V^{-1}\|_\infty\le(2/\Delta_y)^{N-1}$, because each row is the coefficient vector of a Lagrange basis polynomial with monomial coefficient sum bounded by the product of $(1+y_j)/|y_i-y_j|$. Choose $J$ such that $NC_1(b_*/a_*)^{J-1}(2/\Delta_y)^{N-1}\le1/2$. A Neumann series then gives

$$
\|C^{-1}\|_\infty\le\frac{2}{w_2a_*^J}(2/\Delta_y)^{N-1}.
$$

For one radius its weight is already fixed by probability normalization. For larger catalogues this yields an explicit finite-data error bound on the weights. This argument keeps all prime-power contributions, including reflected centers. The conditioning depends on the known radii and the required variance scale. [Normalized prime-mean design](appendix-a-native-observer-prime-residues.md#native-prime-finite-mean-matching-upper)

Probability normalization removes one query, giving the sharp exact count $N-1$ in the unrestricted probability simplex on these radii. Order the $y_i$ so $y_N$ is the smallest and eliminate $p_N=1-\sum_{i<N}p_i$. Take $J,J+1,\ldots,J+N-2$. In the resulting square matrix of differences $C_{k,i}-C_{k,N}$, divide column $i<N$ by $w_2y_i^J$. Its target part is $y_i^k-(y_N/y_i)^Jy_N^k$, and the non-target errors again tend uniformly to zero. Since each $y_N/y_i<1$, the matrix tends to the Vandermonde on the remaining $N-1$ points, which is invertible. Conversely for any deterministic adaptive protocol using fewer than $N-1$ exact scalar means, run it on the uniform weights. The resulting transcript fixes its probe rows. There is a nonzero vector annihilating those rows and the all-ones normalization row, by dimension. Small positive and negative perturbations of the uniform weights along this vector stay in the simplex and produce the same sequential transcript. Thus no such protocol identifies every law on the catalogue.

## A strict trace gap for one and two joins with the full product clock {#ou-product-clock-trace-obstruction}

`MODEL / ARGUED` Consider a two-leg and a three-leg round route with positive acute legs. Impose the cosine product rule on every contiguous subpath of each route. Suppose they have the same signed endpoints with overlap $c\in(0,1)$, and the same total logarithmic clock $S=-K\log c$. Write $s_i=\cos a_i$ for the leg overlaps. Close each route by the same direct short return arc, and let $M_m=\operatorname{tr}F_m/3$ be the normalized tangent transport trace for $m$ legs. The positive scalar part $w_m$ of the corresponding short-loop Spin lift satisfies

$$
w_m^2=\frac{\prod_{i=1}^m(1+s_i)}{2^{m-1}(1+c)}
=\frac{\prod_{i=1}^m\cosh(A_i/(2K))}{\cosh(S/(2K))},
\qquad M_m=\frac{4w_m^2-1}{3},\quad m=2,3 ,
$$

where $A_i=-K\log s_i$. For two legs this is the preceding right-triangle holonomy formula. For three legs choose an orthonormal basis with $q_0=e_0$, $q_1=s_1 q_0+\sqrt{1-s_1^2}e_1$, $q_2=s_2 q_1+\sqrt{1-s_2^2}e_2$, and $q_3=s_3 q_2+\sqrt{1-s_3^2}e_3$. Such a basis exists by the full Gram product rule. Split the closed loop along the shared diagonal $q_0q_2$ into triangles $012$ and $023$. Each is right. Their holonomies based at $q_0$ have perpendicular axes, since the first has normal $e_3$ and the second lies in the tangent plane generated by $e_3$ and the projection of $q_2$. The direct diagonal transports cancel in the composition. The scalar part of the product of the two Spin lifts equals the product of the scalar parts because their axes are perpendicular. Their squared scalars are $(1+s_1)(1+s_2)/(2(1+s_1s_2))$ and $(1+s_1s_2)(1+s_3)/(2(1+c))$, respectively. This proves the formula.

At fixed $S>0$ alone the possible squared scalar values for each $m$ fill the interval
$$
\left[\frac{\cosh^m(S/(2mK))}{\cosh(S/(2K))},1\right).
$$
The lower endpoint follows by strict convexity of $\log\cosh$ and occurs exactly at equal logarithmic times. The supremum follows by concentrating all time in one leg, with the remaining positive legs tending to zero. The positive simplex is connected, and the value is strictly less than one at every interior point because $\cosh(x+y)>\cosh x\cosh y$ for positive $x,y$. The three-leg minimum is strictly below the two-leg minimum since $x\mapsto\log\cosh x/x$ increases strictly on the positive axis. Consequently at fixed endpoints and logarithmic clock, every two-leg trace can also be produced by some three-leg route.

### Recording the common total angular length eliminates trace equality

Suppose the two routes also have the same total angular length $L$. Denote the two-leg angles by $A,B$ and three-leg angles by $a,b,d$. Put
$$
p=\tan(A/2),\quad q=\tan(B/2),\quad P=pq,
\qquad x=\tan(a/2),\quad y=\tan(b/2),\quad z=\tan(d/2),
$$
$$
Q=xy+xz+yz,\qquad E=(xy)^2+(xz)^2+(yz)^2,
\qquad B_*=Q^2-E=2xyz(x+y+z)>0.
$$
Since the acute two-leg route has $L<\pi$, all of $P,Q$ are in $(0,1)$ by the half-angle cosine formula for the common $L$. Let $D_2=(1+p^2)(1+q^2)$ and $D_3=(1+x^2)(1+y^2)(1+z^2)$. Adding the numerator and denominator of the product of the leg cosines gives
$$
D_2(1+c)=2(1+P^2),\qquad D_3(1+c)=2(1+E).
$$
The squared cosine of half the common total gives $(1-P)^2/D_2=(1-Q)^2/D_3$. Consequently, with $R=2\cos^2(L/2)/(1+c)$ and $f(t)=(1-t)^2/(1+t^2)$,
$$
R=f(P)=\frac{(1-Q)^2}{1+E}>\frac{(1-Q)^2}{1+Q^2}=f(Q).
$$
The function $f$ decreases strictly on $[0,1)$, hence $Q>P$. Using $w_2^2=R/(1-P)^2$ and $w_3^2=R/(1-Q)^2$ yields the strict transport trace separation
$$
\boxed{\displaystyle M_3-M_2=\frac{4(P^2-E)}{3(1+P^2)(1+E)}>0.}
$$
Thus the three-leg rotation is strictly smaller in principal angle whenever the total angular length and full product-rule clock both agree. For a fixed such pair, absolute trace error strictly below half the gap on each route guarantees discrimination, and midpoint reports attain the threshold.

The gap has a uniform small-angle law, including positive legs collapsing at unequal rates. As $L\downarrow0$, $Q=O(L^2)$, $P<Q$ and
$$
f(P)-f(Q)=\frac{(1-Q)^2 B_*}{(1+E)(1+Q^2)}=O(B_*).
$$
Since $f'$ is bounded away from zero near zero, $Q-P=O(B_*)$. Thus $P^2-E=B_*-(Q-P)(Q+P)=B_*(1+O(L^2))$. Each half-angle tangent equals half its angle times $1+O(L^2)$ uniformly for positive angles bounded by $L$. It follows that
$$
M_3-M_2=\frac{abdL}{6}(1+O(L^2)).
$$
The bound depends on the three positive leg lengths and remains a relative asymptotic when one of those lengths is much smaller than the others. This gives an additional scalar invariant for the full product-rule preparations with matched physical length. [Full contiguous Gram rule and its equal-length preparations](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

## Exact clock defect required for a local-right trace coincidence {#ou-local-corner-trace-clock-defect}

`MODEL / ARGUED` Let a three-leg route have positive acute angles $a,b,d$ and two local right joins, and put $L=a+b+d<\pi$. Write $s_1=\cos a,s_2=\cos b,s_3=\cos d$, $g_0=s_1s_2s_3$, and let the endpoint overlap be $g=g_0+r>0$. The local-right condition permits exactly $|r|\le\sin a\sin d$ by the endpoint residual circle. Compare the route to a two-leg right route of the same total length $L$, signed endpoints and direct return arc. Define
$$
x=\tan(a/2),\quad y=\tan(b/2),\quad z=\tan(d/2),\quad
t=xz,\quad s=x+z,\quad Q=t+ys,
$$
$$
U=(1+s_1)(1+s_3),\qquad \xi=-r/U .
$$
The feasibility range for $\xi$ is $[-t,t]$.

The squared Spin scalar of the three-leg closed-loop transport is
$$
w_3^2=\frac{(1+s_1)(1+s_2)(1+s_3)}{4(1+g)}(1+r/U)^2 .
$$
For verification expand the product $(1+q_0q_3)(1+q_3q_2)(1+q_2q_1)(1+q_1q_0)$ of the four short-arc lift numerators. The scalar part of four vectors $a_1a_2a_3a_4$ is $(a_1\cdot a_2)(a_3\cdot a_4)-(a_1\cdot a_3)(a_2\cdot a_4)+(a_1\cdot a_4)(a_2\cdot a_3)$. The local-right products $q_0\cdot q_2=s_1s_2$ and $q_1\cdot q_3=s_2s_3$ reduce the sixteen scalar terms to $2(1+s_2)[(1+s_1)(1+s_3)+r]$. Dividing by the four short-arc divisors gives the formula. Its scalar is positive because $|r|<U$. The two-leg formula from the preceding section is $w_2^2=2/[(1+g)D_2]$, where $D_2=(1+p^2)(1+q^2)$ for the two half-angle tangents $p,q$. Put $P=pq$, $E=(xy)^2+(xz)^2+(yz)^2$, and $D_3=(1+x^2)(1+y^2)(1+z^2)$. Then $D_3(1+g_0)=2(1+E)$ and $U D_3=4(1+y^2)$.

Common $L$ gives $(1-P)^2/D_2=(1-Q)^2/D_3$. Both $1-P,1-Q$ are positive since $L<\pi$. Equality of the transport traces is equality of the positive scalars, hence
$$
1-Q=(1-P)(1+r/U).
$$
The relation $D_2(1+g)=2(1+P^2)$ and the preceding identities then yield, with $v=r/U$,
$$
v^2+(Q-y^2)v+ty(s+y)=0 .
$$
Indeed $1+E+2(1+y^2)v=(1+P^2)(1+v)^2$ and $Q=P-(1-P)v$. Subtracting gives $Q^2-E=2v(y^2-Q-v)$, and $Q^2-E=2ty(s+y)$. For $0\le v\le t$ the quadratic equals $v^2+tv+ys(v+t)+y^2(t-v)>0$. Thus every coincident trace has $r<0$. Writing $v=-\xi$ gives exactly
$$
\boxed{(t-\xi)(\xi-ys)=y^2(t+\xi),\qquad ys<\xi<t.}
$$
In particular the four vertices span four dimensions at every feasible trace coincidence. The equality also implies $\xi>y(s+y)$ since $\xi(t+ys-y^2-\xi)=ty(s+y)$ and the positive factor multiplying $\xi$ is strictly less than $t$.

The allowed algebraic trace coincidences have an explicit threshold on the middle half-angle. Put $\lambda=y/\sqrt t$, $\kappa=s/\sqrt t\ge2$, $\alpha=\kappa\lambda$ and $\beta=\lambda^2$. For $u=\xi/t$, the equation is $(1-u)(u-\alpha)=\beta(1+u)$ on $\alpha<u<1$. Such roots exist exactly when
$$
\boxed{\lambda+\sqrt{1+\kappa\lambda}\le\sqrt2.}
$$
To see this, for $\alpha<1$ the maximum of $(1-u)(u-\alpha)/(1+u)$ on the interval is $(\sqrt2-\sqrt{1+\alpha})^2$. Its derivative is $-1+2(1+\alpha)/(1+u)^2$, so the maximum is attained uniquely at $u=\sqrt{2(1+\alpha)}-1$. For $\alpha\ge1$ the feasible interval is empty. Consequently there are two distinct roots under strict inequality, and one double root at equality. In terms of $\kappa$ the threshold is
$$
\lambda_* =\frac{2}{\kappa+2\sqrt2+\sqrt{(\kappa+2\sqrt2)^2-4}} .
$$
For equal outer legs this reduces to $\lambda_*+\lambda_*^{-1}=2+2\sqrt2$.

Conversely for each root $\xi$ define the endpoint overlap $g=g_0-U\xi$ and retain the candidate if $g>0$. The residual circle realizes the corresponding three-leg route. The desired product of the two half-angle tangents is $P=(Q-\xi)/(1-\xi)$. It lies in $(0,1)$ and is less than $P_0=t/(1-ys)$, because $Q<1$ and $\xi>ys$. Put $T=\tan(L/2)=(s+y(1-t))/(1-t-ys)$. At $P_0$,
$$
T^2(1-P_0)^2\ge4P_0
$$
by $(s+y(1-t))^2\ge4t(1-ys)$. The inequality remains true for $P<P_0$ since the left side grows and the right side decreases. Thus the equation $p+q=T(1-P),\ pq=P$ has positive real roots. Their half-angle sum is $L/2$. The identities above give the cosine product $g$ and the same transport trace. Since the angle sum is less than $\pi$ and $g>0$, the two angles are acute. If $L\le\pi/2$, positivity of the resulting endpoint overlap is automatic from the two positive angles with that sum. This proves necessity and sufficiency including feasibility of the matching two-leg route.

The direct endpoint logarithmic clock must exceed the sum of the three leg clocks by
$$
D_T=-K\log(g/g_0)>\frac{K U y(s+y)}{g_0}.
$$
The bound uses $g=g_0-U\xi>0$, $-\log(1-u)\ge u$ and $\xi>y(s+y)$. As $L\downarrow0$, the lower bound is $K bL(1+O(L^2))$ uniformly even for a positive collapsing middle leg. The leading constant is attained asymptotically by taking equal outer angles tending to zero and a middle angle of smaller order, with the smaller root. In that regime $\lambda\to0$, $\xi/t\to0$ and $\xi/[y(s+y)]\to1$ by the quadratic, so the logarithmic defect has the stated asymptotic. Thus a trace coincidence with common angular length requires a positive, leading-order endpoint-clock defect. The vanishing-defect full product rule excludes these coincidences. [Local-right residual circle and equal-outer trace discriminant](appendix-a-native-gate-calibration-and-clocks.md)

### Joint clock and trace resolution, uniform for collapsing legs {#ou-local-corner-joint-trace-clock}

Keep the local-right notation and common angular length and endpoints. Put $v=r/U$, $F(v)=v^2+(Q-y^2)v+ty(s+y)$, and let $P$ be the product of the two-leg half-angle tangents. Define $P_0=(Q+v)/(1+v)$, which lies in $(0,1)$ since $|v|\le t$, $Q>t$ and $Q<1$. Set $A=1+E+2(1+y^2)v=D_3(1+g)/2$ and $A_0=(1+v)^2+(Q+v)^2$. Both are positive. The equality of total lengths implies

$$
f(P)=\frac{(1-Q)^2}{A},\qquad f(P_0)=\frac{(1-Q)^2}{A_0},
\qquad A_0-A=2F(v),\qquad f(t)=\frac{(1-t)^2}{1+t^2}.
$$

Since $f$ is strictly decreasing on $[0,1)$, $P_0-P$ has the sign of $F(v)$. The ratio of the scalar parts is $w_3/w_2=(1-P)/(1-P_0)$, so the exact normalized trace difference is

$$
M_3-M_2=\frac43 w_2^2\frac{(P_0-P)(2-P-P_0)}{(1-P_0)^2}.
$$

In particular its sign is the sign of the quadratic $F(v)$ throughout the feasible family. As $L\downarrow0$, all $P,P_0,Q,v=O(L^2)$ uniformly. Using $f'(t)=-2(1-t^2)/(1+t^2)^2$ and the mean value theorem in the first identity gives

$$
M_3-M_2=\tfrac83 F(v)(1+O(L^2)),\qquad D_T/K=-4v(1+O(L^2)).
$$

Both estimates are relative with uniform error factors, including arbitrarily small positive legs and points approaching exact trace coincidence. At $v=0$ the first becomes the full-product trace law. Since $|F(v)-F(0)|\le C L^2|v|$ and $F(0)=ty(s+y)=abdL(1+O(L^2))/16$, every compatible pair has

$$
\boxed{\displaystyle
\max\{|D_T|/K,|M_3-M_2|\}\ \ge\ \frac{abdL}{6}(1-O(L^2)).}
$$

Indeed when the dimensionless clock gap is less than $8F(0)/3$, the clock relation forces $|v|=O(F(0))$. Consequently the trace gap retains the indicated leading term. Otherwise the clock alone exceeds the claimed lower bound. In every family in which the zero-defect product route admits a matching two-leg route of common length, choosing that overlap attains the lower bound to relative order $O(L^2)$. This shows sharp joint resolution in those families. With a closed coordinate error bound on each route in both dimensionless clock and normalized trace, the common-report threshold for a fixed pair is exactly half the displayed maximum, by taking coordinatewise midpoints.

At an actual positive zero ordinate $\gamma$, under the chapter's RH input the normalized phase factor for a real time $T$ is $e^{i\gamma T}$. On the small-angle calibration $a,b,d=O(1/\gamma)$ and fixed $K$, the two clock times are $O(K/\gamma^2)$ and $|\gamma D_T|=O(1/\gamma)$. The complex phase contrast is therefore $2|\sin(\gamma D_T/2)|=\gamma|D_T|(1+O(1/\gamma^2))$. In particular an exact transport-trace coincidence forces a phase contrast at least $K\gamma bL(1-O(1/\gamma^2))$. For positive limiting leg proportions at the Cayley scale, this contrast has a lower scale $1/\gamma$, whereas the joint trace resolution with full product clock has scale $1/\gamma^4$. This uses actual critical-line phases and the stated geometric clock calibration, with the phase origin shared by the two routes. [Cayley-calibrated zero-height corners](ch03-s04-s02-four-leg-orthogonal-routes.md)

## A finite-scale trace obstruction for original native letters {#ou-native-elementary-trace-alias-obstruction}

`ARGUED` Suppose a positive acute three-leg round route with two local right joins is generated by three original native letters on the signed sphere $S^3$. If its total angular length satisfies $L\le 2^{-16}$, it cannot have the same endpoint, length and closed-return transport trace as any two-leg round right route with positive acute legs. The finite bound concerns one original bilateral Hurwitz gate per leg.

Let $G_1,G_2,G_3$ be the three native letters and $p_0$ the starting spinor. Each letter displaces $p_0$ by at most $2L$, by applying its isometry to the comparison with its own starting vertex. Its inverse gives the same displacement. The group $H$ generated by these letters has at most $288$ signed bilateral actions, and every group element can be represented using at most $287$ generators or inverses along a shortest Cayley graph path. Telescoping the displacements gives $|hp_0-p_0|\le574L$ for every $h\in H$. The group average of $p_0$ is therefore nonzero and its normalization is a unit fixed point $q_*$. Write the vertices in the form
$$
p_j=q_*(\cos\rho+\sin\rho\,v_j),\qquad |v_j|=1,\quad r=\sin\rho>0 .
$$
This representation follows because a letter $p\mapsto a p\bar b$ fixing $q_*$ becomes $x\mapsto b x\bar b$ after left translation by $q_*^{-1}$. The original right trigrams $b=(1\pm i\pm j\pm k)/2$ act as tetrahedral rotations of angle magnitude $2\pi/3$ around body-diagonal lines. Put $C_j=|v_j-v_{j-1}|$. The round chord is exactly $r C_j$, while the half-angle tangent of that leg is $rC_j/\sqrt{4-r^2C_j^2}$.

Suppose a trace coincidence occurs. By the preceding exact local-right theorem, with $x,y,z$ the three half-angle tangents, it requires
$$
\frac{y}{\sqrt{xz}}\le\lambda_*(2)<\frac{109}{500},
\qquad \frac{y(x+z)}{xz}<1.
$$
The upper bound follows by evaluating $\lambda+\sqrt{1+2\lambda}$ at $109/500$, where it exceeds $\sqrt2$. In particular the first and third axes are each distinct from the middle axis line. Otherwise the two adjacent rotations of magnitude $2\pi/3$ about the same line would have equal chord lengths, since distance to the line is preserved, giving $x=y$ or $z=y$ and violating the second inequality. Converting the first inequality to chords gives
$$
C_2\le\frac{109}{500}\frac{\sqrt{C_1C_3}}{\cos(L/2)}
<\frac{11}{25},
$$
where $C_1,C_3\le2$ and $\cos(L/2)>109/110$ on the stated domain.

Choose the nearest unit body diagonal $n$ on the middle axis line to $v_1$. If its angle to $v_1$ is $\theta\le\pi/2$, the middle chord is $C_2=\sqrt3\sin\theta$. The angle to $v_2$ is the same. Every other body-diagonal axis $m$ has $|m\cdot n|=1/3$, so
$$
|m\cdot v_j|\le\frac13+\frac{2\sqrt2}3\sin\theta
<\frac13+\frac{22\sqrt{2/3}}{75}<\frac{23}{40},\qquad j=1,2 .
$$
For the last strict inequality one may use $\sqrt{2/3}<41/50$. A rotation by $2\pi/3$ about axis $m$ displaces a unit vector $v$ by chord length $\sqrt3\sqrt{1-(m\cdot v)^2}$. The first rotation preserves its own axis component from $v_0$ to $v_1$, and the last acts on $v_2$. The two outer chords therefore each exceed $\sqrt{3213}/40$. Since each physical round angle exceeds or equals its chord,
$$
L\ge r(C_1+C_3)>r\sqrt{3213}/20,
\qquad \frac{|p_3-p_0|}{L}<\frac{40}{\sqrt{3213}}.
$$
For any two positive acute legs of angles $A,B$ and a right join with $A+B=L$, its signed endpoint chord has square $2(1-\cos A\cos B)\ge1-\cos L$. Its ratio to $L$ is therefore at least $(1-L^2/24)/\sqrt2$, using the sine Taylor bound. On $0<L\le2^{-16}$ this strictly exceeds $40/\sqrt{3213}$, as is checked by squaring positive quantities. Thus the endpoints cannot agree. The finite bound combines the continuous trace-coincidence constraint with the exact native stabilizer geometry. [Native small-route stabilizer reduction](appendix-g-matched-clock-prime-readouts.md)

## Classification of short composite Hurwitz trace coincidences {#ou-native-composite-trace-alias-classification}

`ARGUED` Now allow any finite product of the original native letters as the action of each leg. For a sufficiently short positive three-leg local-right route, equality of endpoint, length and transport trace to a continuous two-leg right route forces one of two analytic families with a coordinate half-turn on the middle leg. In both families the two outer leg angles are equal. Both families exist. If the two-leg counterpart is also required to use composite native actions, the coincidences are excluded for all sufficiently small positive total lengths.

Use the same group average as in the original-letter obstruction, with $L\le2^{-16}$. After the fixed-point translation every positive leg is a nonidentity tetrahedral rotation about a body diagonal with angle magnitude $2\pi/3$, or a half-turn about a coordinate axis. Write each vertex as $q_*(\sqrt{1-R}+\sqrt R\,v_j)$ where $|v_j|=1$, $R=r^2>0$. The average bound gives $r\le1148L$. As before let $C_j=|v_j-v_{j-1}|$, and put $B=C_2<11/25$ from the necessary continuous trace condition. Adjacent rotations around the same axis line have equal chord magnitudes and are excluded by that condition.

If the middle rotation has angle magnitude $2\pi/3$, its nearest axis direction $n$ has angle $\theta$ to $v_1,v_2$ with $\sin\theta=B/\sqrt3$. For a different diagonal outer axis its projective angle to $n$ is $\arccos(1/3)$, giving an outer chord lower bound $\sqrt{8/3}\cos\theta-B/3$. For a coordinate half-turn axis it is $\arccos(1/\sqrt3)$, giving $\sqrt{8/3}\cos\theta-2B/3$. Both follow by the spherical triangle inequality for distance to the unoriented axis followed by the chord formula. Thus
$$
C_1+B+C_3\ge2\sqrt{8/3}\sqrt{1-B^2/3}-B/3>1097/375>2\sqrt2 .
$$
Here $\sqrt{8/3}>8/5$ and $\sqrt{1-(11/25)^2/3}>24/25$. This bounds the signed endpoint chord divided by total angle above by $750/1097$, below $(1-L^2/24)/\sqrt2$, the two-leg lower bound. Thus the middle rotation is a coordinate half-turn.

In that case $\sin\theta=B/2<11/50$, so $\cos\theta>97/100$ and the distance of $v_1,v_2$ to their nearest middle axis direction $n$ is less than $2/9$. An outer coordinate half-turn about a distinct axis gives chord at least $2\cos\theta$ and an outer diagonal rotation gives at least $\sqrt2\cos\theta-B/2$. Even one outer half-turn gives total tangent chord length at least $(2+\sqrt2)\cos\theta+B/2$, too large for endpoint chord at most two and the two-leg lower bound. Both outer rotations are therefore diagonal rotations. If the outer limiting coordinate directions $n_0=G_1^{-1}n$ and $n_3=G_3n$ are not antipodal, the endpoint tangent chord is at most $\sqrt2+4/9$ while the total is at least $2\sqrt2\cos\theta$, giving ratio below $7/10$, again excluding a match. The antipodal case permits a signed permutation of coordinates putting $n=e_1,n_0=e_2,n_3=-e_2$.

Write
$$
v_1=(u,v,w),\quad v_2=(u,-v,-w),\quad
v_0=(\sigma w,u,\sigma v),\quad v_3=(\tau w,-u,-\tau v),
\qquad \sigma,\tau\in\{-1,1\}.
$$
These are all the signed cyclic permutations on the two outer legs with the indicated limiting directions. Put $D=v^2+w^2$, $A_\sigma=1-uv-\sigma w(u+v)$, $A_\tau=1-uv-\tau w(u+v)$. The two exact local-right equations are
$$
v(u+\sigma w)=D(1-RA_\sigma),\qquad
v(u+\tau w)=D(1-RA_\tau).
$$
Indeed each right join enforces $1-RD_{02}=(1-RD_{01})(1-RD_{12})$ in chord deficit coordinates $D_{ij}=1-v_i\cdot v_j$, and substitution gives the equations. Positive middle length and $u>97/100$ exclude $w=0$, since that would require $u=v(1-RA_\sigma)$ with $|v|<11/50$. If $\sigma\ne\tau$, subtracting the equations gives $v=RD(u+v)$, and substitution gives $1-RA_\sigma=R(u+v)(u+\sigma w)$. By Cauchy–Schwarz the right side has magnitude at most $2R$ and the left side is at least $1-2R$. But $R\le(1148L)^2<1/4$. Thus $\sigma=\tau$, and a signed change of the third coordinate gives $\sigma=\tau=1$.

### Exhaustive small-scale branches

In this normal form set $u=\sqrt{1-v^2-w^2}$ and $A=1-uv-w(u+v)$. The local equation is $v(u+w)=D(1-RA)$. The outer overlaps are both $s_a=1-RA$, the middle is $s_b=1-2RD$, and the endpoint overlap is $g=1-2R(1-w^2)$. With $g_0=s_a^2s_b$ and $r_{\rm def}=g-g_0$, the local equation gives $A=1-D-uw+RAD$ and
$$
-r_{\rm def}=2Rw(u-w)+R^2(A^2+2AD)-2R^3A^2D\le2R\sqrt D+8R^2.
$$
The outer chord lower bound above gives $A>1/2$, and $U=(2-RA)^2>3$. Writing the half-angle tangents as $x$ on each outer leg and $y$ on the middle, we have $2x\ge\sqrt R$ and $y\ge\sqrt{RD}$. The preceding necessary trace-coincidence defect bound then gives $-r_{\rm def}>Uy(2x+y)>3R\sqrt D$. Hence $\sqrt D<8R$ for any short coincidence.

The local equation has a unique analytic solution $v=v(R,w)$ near the origin by the implicit function theorem, since its derivative with respect to $v$ at $w=v=0$ is one. Its expansion is $v(R,w)=(1-R)w^2+O(w^3)$ with $v(R,0)=0$. Put $w=Rz$. The bound just proved ensures $z$ is bounded, and the expansions are
$$
A=1-Rz+O(R^2),\quad s_a=1-R+R^2z+O(R^3),\quad s_b=1-2R^3z^2+O(R^5),\quad
g=1-2R+2R^3z^2,
$$
$$
\eta:=r_{\rm def}/U=-R^2(1+2z)/4+O(R^3),\qquad
x=\sqrt{R/2}(1+O(R)),\quad y=R^{3/2}|z|(1+O(R^2)).
$$
The last expansion is uniform for bounded $z$ because the analytic solution has the factor $w^2$. The trace-coincidence quadratic from the local-right theorem, now with equal outer half angles, is $F(\eta)=\eta^2+(x^2+2xy-y^2)\eta+x^2y(2x+y)=0$. Dividing gives the uniform limit
$$
R^{-3}F(\eta)\longrightarrow -\frac{1+2z}{8}+\frac{|z|}{\sqrt2}.
$$
There are exactly two simple roots
$$
z_+=\frac1{4\sqrt2-2},\qquad z_-=-\frac1{4\sqrt2+2}.
$$
On a neighborhood of either fixed-sign root, factor the half tangents as $x=\sqrt R X(R,z)$, $y=R^{3/2}|z|Y(R,z)$ with positive analytic $X,Y$. Also $\eta$ has an analytic factor $R^2$. Consequently $F/R^3$ extends analytically there through $R=0$. Its derivative in $z$ is nonzero at each root, so the implicit function theorem gives unique analytic branches $z=z_\pm(R)$ with these limits. Their middle legs are positive, their overlaps are positive, and the trace quadratic and residual conditions give continuous acute two-leg counterparts of exactly the same total angle and endpoint. The rotations in the displayed normal form are tetrahedral rotations, hence are generated by the original trigrams and can be mounted as bilateral conjugations with left and right words equal. This realizes both families. Conversely every shrinking sequence has bounded $z$ and every limit solves the displayed two-root equation. It eventually lies in the implicit-function neighborhoods, proving exhaustiveness at sufficiently small scales.

### Exclusion when both paths use native composite actions

Suppose both matched paths were native along a sequence $L\to0$. In the initial average include the generators from both paths, which retain the same displacement bound and finite group. This gives a common $q_*$ and tangent orbit. In the normal form the three-leg initial and final directions tend to $e_2,-e_2$. A native midpoint direction $m$ of the two-leg route tends to a coordinate axis on a fixed-action subsequence. In fact it must tend to one perpendicular to $e_2$. The endpoint chord divided by $\sqrt R$ tends to two and total length divided by $\sqrt R$ tends to $2\sqrt2$. The local right join gives, at leading order, the sum of squared two tangent leg chords equal to four. Together with the sum of the two chord lengths tending to $2\sqrt2$, this forces each to tend to $\sqrt2$.

The exact right overlap equation of the two-leg counterpart is
$$
2w(w-m_1)=R(1-v_0\cdot m)(1-v_3\cdot m).
$$
It follows by expanding $g=(1-R(1-v_0\cdot m))(1-R(1-v_3\cdot m))$ and using $v_0+v_3=(2w,0,0)$. Divide by $R$ and pass to a limit on either branch. This requires $-2z_\pm\lim m_1=1$. The limit component belongs to $\{-1,0,1\}$ and neither $|z_+|$ nor $|z_-|$ is $1/2$. The contradiction proves that no both-native composite trace coincidence exists below some positive total-angle threshold. The explicit $2^{-16}$ reduction used above applies to every hypothetical sufficiently short pair, and the final exclusion uses the limiting analytic classification.

### Explicit exclusion radius for composite actions on both paths {#ou-native-composite-explicit-trace-exclusion}

The limiting two-native exclusion can be strengthened to the same explicit radius $0<L\le2^{-16}$ as the finite stabilizer reduction. In the common normal form obtained above, $R\le(1148L)^2<1/3000$ and $\sqrt D<8R$. Hence $u>99/100$ and $|A-1|\le16R+64R^2<1/100$. We have
$$
U=(2-RA)^2>39/10,\qquad
2x\ge\sqrt{2RA}>(7/5)\sqrt R,\qquad y\ge\sqrt{RD}.
$$
The trace coincidence requires $-r_{\rm def}>Uy(2x+y)>(273/50)R\sqrt D$. But the exact normal-form defect bound can now be sharpened using $A^2+2AD<21/20$ to give $-r_{\rm def}<2R\sqrt D+(21/20)R^2$. Together these imply
$$
\frac{\sqrt D}{R}<\frac{105}{346}.
$$

Include the generators of both routes in the initial group average. The two-leg native midpoint direction $m$ is a signed coordinate permutation of $v_0=(w,u,v)$ and therefore has one large component $\pm u$. If this component is along $e_2$, then $m$ lies within $12R$ of one of $e_2,-e_2$. The respective endpoint directions $v_0,v_3$ are also within $12R$ of these two directions because their squared distance is $2D/(1+u)$ and $\sqrt D<8R$. Thus the tangent chord sum of the two-leg route is at most $2+24R$. Its total round angle divided by $\sqrt R$ is at most $(2+24R)/\sqrt{1-R}<21/10$, using $\arcsin t\le t/\sqrt{1-t^2}$. However the three-leg angle divided by $\sqrt R$ is greater than $2(\sqrt2u-\sqrt D)>27/10$ by the outer chord bound. This contradicts equal total angle.

Otherwise $|m_2|\le8R$ and $|v_0\cdot m|,|v_3\cdot m|\le20R$, since $|v|+|w|\le\sqrt{2D}<12R$. The exact two-leg right overlap equation gives
$$
2w(w-m_1)=R(1-v_0\cdot m)(1-v_3\cdot m)
\quad\Longrightarrow\quad
\frac{|w|}{R}\ge\frac{(1-20R)^2}{2(1+8R)}>\frac{12}{25}.
$$
This contradicts $|w|/R\le\sqrt D/R<105/346$. All numerical inequalities used here reduce to rational comparisons at $R=1/3000$, with positive quantities squared when required. Hence for any two- and three-leg signed composite-native round paths of positive acute legs, local right joins, and total angle at most $2^{-16}$, exact equality of endpoint, total angle and closed-loop transport trace is impossible.

### Rational overlap excludes the critical trace alias for arbitrary outer legs {#ou-native-rational-critical-trace}

`ARGUED` Keep the local-right trace equation above. Suppose the three positive acute leg cosines and the signed endpoint overlap are rational. Then every exact trace coincidence forces $x/y$, $z/y$ and $xz$ to be rational. In particular the critical double root of the middle-leg threshold is impossible, even for unequal outer legs.

Indeed put $X=x^2$, $Y=y^2$, $Z=z^2$. These and $\xi$ are rational by the half-angle and residual-overlap formulas. Expanding the trace equation gives
$$
 (\xi-Y)xz+(\xi-Z)xy+(\xi-X)yz=\xi(\xi+Y),
 \qquad y(x+z)<\xi<xz.
$$
If $X,Y,Z$ have distinct square classes in $\mathbb Q_{>0}^\times/(\mathbb Q^\times)^2$, then $xz,xy,yz$ are the three nontrivial square roots in a biquadratic extension. Together with one they are linearly independent over $\mathbb Q$, contradicting the strictly positive right side. If precisely two classes agree, the irrational part must vanish. For $X,Z$ in the same class that part is $y(x+z)(\xi-xz)$, strictly negative. For $X,Y$ in the same class it is $z(x+y)(\xi-xy)$, strictly positive. For $Y,Z$ in the same class it is $x(y+z)(\xi-yz)$, also strictly positive. All three classes therefore agree, so the pairwise products and ratios of $x,y,z$ are rational.

Write $A=y/x$, $B=y/z$, $\alpha=A+B$, $\beta=AB$, and $u=\xi/(xz)$. The feasibility inequality gives $A,B>0$ and $A+B<u<1$. The quadratic $(1-u)(u-\alpha)=\beta(1+u)$ has discriminant
$$
 \Delta=(1+\alpha-\beta)^2-4(\alpha+\beta)
       =[(1-A)(1-B)]^2-8AB.
$$
Its root $u$ is rational, hence $\Delta$ is a rational square. If $\Delta=0$, the equation $[(1-A)(1-B)]^2=8AB$, considered as a quadratic in $B$, has discriminant $32A(1+A^2)$. Since $B$ is rational and $0<A<1$, there is a positive rational $w$ with $w^2=2A(1+A^2)$. Set $P=2A$, $Q=2w$. Then $0<P<2$ and $Q^2=P^3+4P$. The rational substitution
$$
 U=P+4/P>4,\qquad V=Q(P^2-4)/P^2\ne0
$$
gives $V^2=U^3-16U$ by direct multiplication. Hence
$$
 \ell=\frac{U^2-16}{|V|},\qquad r=\frac{8U}{|V|},\qquad h=\frac{U^2+16}{|V|}
$$
are positive rational numbers with $\ell^2+r^2=h^2$ and $\ell r/2=4$. Dividing each by two yields a rational right triangle of area one. Fermat's right-triangle theorem excludes this. For completeness, clearing denominators and dividing out the common integer factor would yield a primitive integer right triangle with square area. Its legs have the form $2mn,m^2-n^2$, where $m>n>0$ are coprime and of opposite parity. The four factors $m,n,m+n,m-n$ of the area are pairwise coprime, so each is a square. Write $m=r_0^2,n=s_0^2,m+n=t_0^2,m-n=u_0^2$. The odd squares $t_0^2,u_0^2$ differ by $2s_0^2$, so $s_0$ is even. The positive integer legs $(t_0+u_0)/2,(t_0-u_0)/2$ have hypotenuse $r_0$ and square area $(s_0/2)^2$, giving a triangle of strictly smaller hypotenuse. Repeating contradicts the least positive integer hypotenuse. Thus $\Delta>0$.

If $n_A,n_B$ are the reduced denominators of $A,B$, the nonzero square $\Delta$ has denominator dividing $(n_A n_B)^2$. In particular $\sqrt\Delta\ge1/(n_A n_B)$. The two algebraic endpoint-overlap candidates differ by exactly
$$
 \sin a\sin d\sqrt\Delta
 \ge\frac{\sin a\sin d}{n_A n_B}.
$$
If both are feasible, reading their endpoint overlaps with error strictly below half this gap separates the two candidates. With all three cosine denominators at most $H$, the half-angle ratios satisfy $n_A^2<2H^2$ and $n_B^2<2H^2$ by writing $A^2=Y/X$ and $B^2=Y/Z$ in terms of the reduced rational cosines. Thus the gap is at least $\sin a\sin d/(2H^2)$.

Every finite signed bilateral Hurwitz word is a rational orthogonal matrix. From a common rational projective seed, division by the common squared seed norm makes all signed endpoint and leg overlaps rational. This theorem excludes the continuous critical locus for every such route with the stated local-right and acute geometry. For roots of positive discriminant, further orbit and oriented-volume conditions may be needed. The result uses the exact route equation and arithmetic descent, independently of the prime spectral evaluation.

For an example of the remaining arithmetic requirement, choose equal outer half-angle tangents $x=z=1/5$ and $y=3/70$. Then $A=B=3/14$, $\Delta=(23/196)^2$, and the two roots are $u=3/4$ and $u=31/49$. The positive rational overlaps are $g=2449041/3318484$ and $g=30706421/40651429$, respectively. The angular total is below $\pi/2$, so the local residual circle and matching two-leg construction realize both continuous routes. However their oriented four-volume magnitudes, obtained from $\sin^2 a\sin b\sqrt{1-u^2}$, are $2625\sqrt7/829621$ and $18000\sqrt{10}/5807347$. A common rational projective seed forces rational oriented four-volume as well, since each of the four rational numerator vectors is divided by the same square root of the squared seed norm. Both candidates therefore fail that native-reachability condition. All displayed rational values and radicals are verified by exact arithmetic.

### Density of rational simple trace coincidences and rational-volume realization {#ou-native-rational-simple-trace}

For each rational $0<A<1$, set $c=1-A$, $k_0=c+4A/c$ and $k_* = k_0+\sqrt{k_0^2-c^2}$. For rational $k$ in $(k_0,k_*)$ put
$$
 B=\frac{2c(k-k_0)}{k^2-c^2},\qquad \delta=c-kB.
$$
Direct substitution gives $\delta^2=[(1-A)(1-B)]^2-8AB$. Moreover $B$ increases strictly from zero to the critical positive root $B_*(A)$ on this interval, since its derivative has the sign of $-k^2+2k_0k-c^2$. At $k_*$, $\delta=0$. The discriminant decreases strictly in $B$ on $[0,1]$, and its value at $B=1-A$ is negative, so $B_*(A)<1-A$. For $0<B<B_*(A)$ the discriminant is positive, and both roots of the normalized alias equation lie in $(A+B,1)$ by the threshold theorem. Rational choices of $k$ therefore give rational simple roots dense in this interval of middle-to-outer ratios. Varying rational $A$ gives density in the strict feasible ratio region.

For each of these rational ratio pairs and either rational root $u$, fix any positive rational $r$ and choose
$$
 C=1-u^2,\qquad x=\sqrt C\,r,\qquad y=A x,\qquad z=(A/B)x.
$$
All three leg cosines and $\xi=u xz$ are rational. By taking $r$ sufficiently small, the angular total is below $\pi/2$, so the preceding converse realizes both continuous routes. The oriented four-volume magnitude $\sin a\sin b\sin d\sqrt{1-u^2}$ is rational: each sine belongs to $\sqrt C\,\mathbb Q$ and the product has the factor $C^2$. Hence the rational oriented-volume obstruction can be removed by choosing the common half-angle square class appropriately.

A stronger rational-coordinate realization is available when $C=s_1^2+s_2^2$ for rational $s_1,s_2$. Take orthonormal vectors in $\mathbb R^4$ given by
$$
 e_0=(1,0,0,0),\quad e_1=(0,s_1,s_2,0)/\sqrt C,\quad
 e_2=(0,-s_2,s_1,0)/\sqrt C,\quad e_3=(0,0,0,1).
$$
Let $q_0=e_0$, $q_1=\cos a\,e_0+\sin a\,e_1$, $q_2=\cos b\,q_1+\sin b\,e_2$ and $n=-\sin a\,e_0+\cos a\,e_1$. Put
$$
 q_3=\cos d\,q_2+\sin d\,(u n+\sqrt C\,e_3).
$$
The displayed vectors are rational unit vertices. The tangent along each incoming arc is orthogonal to the chosen outgoing tangent at both joins. The endpoint overlap is $g=g_0-u\sin a\sin d$, as required by the trace equation. For example $A=B=3/14$ and $u=31/49$ give $C=(12/49)^2+(36/49)^2$, so the rational realization holds at arbitrarily small positive total angle. These vertices realize the local-right three-leg route and have a continuous two-leg counterpart with exactly the same total angle, endpoint and transport trace. The previously proved exclusion for two fully native composite routes applies at small angles, so common membership of these vertex sets in a native orbit is a further constraint. The construction also leaves rational coordinate realization of the two-leg counterpart as an additional condition.

### An exact pair and triple with rational unit vertices

Both routes can also have rational vertices at once. Set $C=8/9$, $u=1/3$, and choose the three half-angle tangents and the two half-angle tangents as follows:
$$
 (x,y,z)=\sqrt C\,(1/20,1/120,1/15),\qquad
 (p,q)=\sqrt C\,(5/56,207/5780).
$$
The ratio pair is $A=1/6,B=1/8$. It satisfies $(1-u)(u-A-B)=AB(1+u)=1/36$. Since $C=(2/3)^2+(2/3)^2$, use the preceding rational three-leg construction with $s_1=s_2=2/3$. Its endpoint overlap is $g=14612025367/14854421483$. For the two-leg route, take the initial midpoint $m=\cos(2\arctan p)e_0+\sin(2\arctan p)e_1$ and endpoint $q'_3=\cos(2\arctan q)m+\sin(2\arctan q)e_2$. The cosine product is exactly $g$. Both are rational unit vectors. If $q'_3\ne q_3$, the rational orthogonal reflection in the hyperplane normal to $q'_3-q_3$ fixes $e_0$ and maps $q'_3$ to $q_3$. Apply it to $m$ to get the desired two-leg midpoint. The local right condition is preserved.

Equality of total angle follows from the addition formula for the half angles. Canceling their common factor $\sqrt C$ gives the exact equality
$$
 \frac{1/20+1/120+1/15-C/(20\cdot120\cdot15)}{1-C(1/(20\cdot120)+1/(20\cdot15)+1/(120\cdot15))}
 =\frac{5/56+207/5780}{1-C(5/56)(207/5780)}.
$$
Both denominators are positive, and both totals are less than $1/4$ by the short-angle bound for the triple and the injectivity of tangent on $(0,\pi/2)$. The exact normalized common trace is $196440863/196442979$, obtained independently from the two Spin scalar formulas as well as the alias equation. Thus all five vertices, both corner conditions, the common endpoint, angular total and normalized trace admit simultaneous rational realization. The signed endpoint clock defect of the triple remains positive. The exact rational-coordinate construction includes no native orbit assumption.

### A uniform finite-radius stabilizer bound for native routes {#ou-native-stabilizer-plane-bound}

`ARGUED` For every finite collection of signed native composite paths from the same starting spinor, each with total round angular length at most $L\le1/4$, their cumulative actions have a common unit fixed point $q_*$. The squared transverse radius $R$ of every vertex around this point is bounded by
$$
 R\le \frac53 L^2 .
$$
In particular, every exact local-right three-leg native trace coincidence with a continuous two-leg right counterpart at the same endpoint and total angle $L\le1/4$ has equal outer leg angles. If both routes are composite-native, no such exact coincidence exists for $0<L\le1/72$.

For the finite group of signed bilateral Hurwitz actions, compute the rational matrix $Q_G=(I-G)^{\mathsf T}(I-G)$ for each action. The exact replay enumerates all 288 matrices using the 24 doubled Hurwitz units on each side. The identity is the sole zero. For the 205 nonsingular matrices, $Q_G>I/4$ in the positive-definite order. Each of the remaining 82 nonidentity matrices satisfies $Q_G=k E$ for $k=3$ or $4$, where $E$ is the orthogonal projection onto the complement of its two-dimensional fixed plane. There are 50 distinct such planes. For the 721 disjoint pairs their projection complements satisfy $E_i+E_j>I/18$. For every pair of distinct intersecting planes, the positive spectrum of $E_i+E_j$ is at least $2/5$. For the 696 triples whose planes intersect pairwise but have trivial collective intersection, $E_i+E_j+E_k>I/6$. These are exact rational comparisons. The certificate checks positive definiteness by leading principal minors, and the positive-spectrum estimate by nonnegativity of the principal minors of $(E_i+E_j)^2-(2/5)(E_i+E_j)$.

Write every vertex as $h p_0$ for a cumulative action $h$ of its own path, where $p_0$ is the common start. Its Euclidean displacement from $p_0$ is at most its round distance, and hence at most $L$. All nonidentity $h$ must have fixed planes since $L\le1/4$. For such a plane with complement projection $E$, $\|Ep_0\|^2\le L^2/3$. Any two disjoint planes would give a sum of squared projection distances greater than $1/18$, whereas $2L^2/3\le1/24$. Any three pairwise-intersecting planes with trivial common intersection give a sum greater than $1/6$, whereas $L^2\le1/16$. Consequently all planes share a nonzero subspace. In fact, two distinct planes share a line, and any further plane must contain that line by the triple condition. For two such planes the positive-spectrum bound gives the squared distance from $p_0$ to their line at most $(5/2)(2L^2/3)$. For a single distinct plane the bound is at most $L^2/3$. In either case the projection of $p_0$ onto the common subspace is nonzero. Normalize it to obtain $q_*$. Each cumulative action fixes $q_*$, so after left translation it acts by a tetrahedral conjugation, and $R$ is identical at all vertices.

The discrete normal-form argument in the earlier composite trace theorem up to equality of the two outer overlaps now applies for $L\le1/4$. Indeed $\cos(L/2)\ge127/128>109/110$, giving the same middle chord bound $C_2<11/25$. The two-leg endpoint lower ratio $(1-L^2/24)/\sqrt 2$ still exceeds $7/10>750/1097$, which preserves the axis and limiting-direction exclusions. The two local-right equations in the resulting signed cyclic normal form force the two signs to agree when $R<1/4$, guaranteed by $R\le5/48$. Thus the outer overlaps are exactly equal. The unequal outer angles of the exhibited rational five-vertex trace coincidence at total angle below $1/4$ rule out native reachability of its triple even after changing the common frame.

For $L\le1/72$, the stronger bound $R\le5/15552<1/3000$ satisfies every remaining small-transverse-radius comparison in the explicit composite-native exclusion. That result therefore applies with the improved angular radius $1/72$. No approximation to the finite-group matrices or their spectrum is used in the certificate or the exclusion.

### The endpoint-axis observation separates every local-right trace coincidence {#ou-local-right-trace-axial-obstruction}

Let the closed three-leg round route have vertices $p_0,p_1,p_2,p_3$ and return by the direct minor arc. Write $s_i=p_{i-1}\cdot p_i$, $g=p_0\cdot p_3$, $c=p_0\cdot p_2$, and $D=\det(p_0,p_1,p_2,p_3)$ in an oriented ambient frame. Assume the joins use short arcs, $0<g<1$ and $c>-1$. In an oriented tangent basis at $p_0$, put $v_i=p_i-(p_i\cdot p_0)p_0$ and $k=v_3/\sqrt{1-g^2}$. If the Spin lift of the closed transport is $(w,j)$ with the convention obtained by positive short-arc transport around the fan triangles, then
$$
 j\cdot k=\frac{D}{2\sqrt{(1-g)(1+s_1)(1+s_2)(1+s_3)}}.
$$
To verify this, close the first two legs via $p_2\to p_0$, then transport around the triangle $p_0,p_2,p_3$. The two unit-quaternion numerators are $(A_1,v_1\times v_2)$ and $(A_2,v_2\times v_3)$ with $A_1=1+s_1+s_2+c$, $A_2=1+c+s_3+g$. Their respective squared normalization factors are $N_1^2=2(1+s_1)(1+s_2)(1+c)$ and $N_2^2=2(1+c)(1+s_3)(1+g)$. In the chronological product the imaginary numerator is
$$
 A_2(v_1\times v_2)+A_1(v_2\times v_3)+(v_2\times v_3)\times(v_1\times v_2).
$$
Taking its dot product with $v_3$ gives $D(A_2-v_2\cdot v_3)=D(1+c)(1+g)$, since the double cross product is $-Dv_2$. Division by $N_1N_2\sqrt{1-g^2}$ proves the formula.

For two local right joins let $r=g-s_1s_2s_3$ and $U=(1+s_1)(1+s_3)$. If $H$ is the closed rotation matrix, the axial vector of $(H-H^{\mathsf T})/2$ is $2wj$. The earlier scalar formula therefore gives the exact signed endpoint-axis observation
$$
 \chi=2w(j\cdot k)=\frac{D(1+r/U)}{2\sqrt{1-g^2}}.
$$
In every feasible trace coincidence, $r/U=-\xi$ with $y(x+z)<\xi<xz<1$. The local-right residual circle gives $|D|=\sin a\sin b\sin d\sqrt{1-(\xi/(xz))^2}>0$. Hence $\chi\ne0$. A closed two-leg right route has axis perpendicular to the endpoint direction, so its $\chi$ is zero, including after any rotation of the tangent reference about $k$. This proves that a common fixed endpoint direction always distinguishes the full rotations in these local-right trace coincidences. The common-frame trace forgets precisely the additional endpoint-axis information used here. For the exact five-rational-vertex example, direct transport of all three tangent basis vectors confirms $\chi^2=8381499392/35712761343802173$ for the triple and zero for the pair.

### Uniform tilt threshold in collapsing trace coincidences {#ou-local-right-trace-axis-tilt}

For a local-right trace coincidence retain $X=x^2,Y=y^2,Z=z^2,t=xz$, $u=\xi/t$, $\alpha=y(x+z)/t$, and $P=t(1+\alpha-u)/(1-tu)$, the product of the matching two half-angle tangents. Denote the absolute latitude of the three-leg rotation axis relative to the plane perpendicular to the endpoint direction by $\Lambda\in(0,\pi/2]$. Since the two-leg right triangle has Spin scalar squared $1/(1+P^2)$, its common three-leg counterpart has imaginary part squared $P^2/(1+P^2)$. The endpoint-axis formula above and the exact local-right Gram determinant give
$$
 \sin^2\Lambda=\frac{(1+P^2)(1-tu)^2Y(1-u^2)}{(1+\alpha-u)^2[X+Y+Z+XYZ+2(1+Y)tu]}.
$$
Indeed $D^2=64t^2Y(1-u^2)/D_3^2$, $\prod_i(1+s_i)=8/D_3$ and $D_3(1-g)=2[X+Y+Z+XYZ+2(1+Y)tu]$, where $D_3=(1+X)(1+Y)(1+Z)$. The difference terms $XYZ+2Ytu$ are bounded by $O(L^2)(X+Y+Z+2tu)$. The prefactor $(1+P^2)(1-tu)^2=1+O(L^2)$ is uniform. Consequently
$$
 \sin^2\Lambda=\frac{Y(1-u^2)}{(1+\alpha-u)^2(X+Y+Z+2tu)}(1+O(L^2))
$$
uniformly as the total angular length $L\downarrow0$, even for legs collapsing at unequal rates.

For equal outer legs put $\lambda=y/x$. In the joint limit $L\to0,\lambda\to0$ the lower root satisfies $u_{\rm low}\sim2\lambda$, and the upper root satisfies $1-u_{\rm high}\sim2\lambda^2$, from $(1-u)(u-2\lambda)=\lambda^2(1+u)$. Their latitudes obey
$$
 \Lambda_{\rm low}\sim\lambda/\sqrt2,\qquad
 \Lambda_{\rm high}\sim\lambda/2.
$$
If each readhead independently may tilt by at most $\eta$, with free azimuth and roll, the two possible axis sets intersect for the first time at $\eta=\Lambda/2$. The spherical latitude has Lipschitz constant one for angular distance, and the matching axes on a common meridian attain the threshold. The equal rotation angle then gives equality of the entire observed rotation, including the native gate readings derived from it. A common synchronous frame rotation preserves relative axis separation and has no such effect.

In the two native composite three-leg analytic branches of the earlier classification, $w=Rz_\pm(R)$ and $\lambda\sim\sqrt2|z_\pm(0)|R$. The residual parameter $u=\xi/t$ tends to zero, so both branches use the lower trace root. The total length satisfies $L^2\sim8R$. The corresponding sharp independent tilt threshold therefore has the common quadratic scale
$$
 \eta_*\sim\frac{|z_\pm(0)|}{16}L^2,
 \qquad z_+(0)=\frac1{4\sqrt2-2},\quad z_-(0)=-\frac1{4\sqrt2+2}.
$$
This is a threshold for a native triple and its continuous two-leg counterpart under endpoint-referenced independent observer tilts.

## Induced geodesics with equal endpoint-registered transport orbits {#ou-induced-full-endpoint-roll-equivalence}

`MODEL / ARGUED` The thin induced-geodesic matching construction gives a stronger equivalence after adjusting the middle length at a different scale. For some fixed positive $a<1-1/\sqrt2$ there are continuous two- and three-leg induced-geodesic routes with common signed endpoints, physical lengths, normal reset clocks and relative transport angles, and the same signed axial component of the rotation about the common endpoint direction. Consequently their positive-scalar Spin lifts agree after an appropriate roll of the registered observation frame about that direction. All forward legs are positive, and all joins are right in both the normal and induced-geodesic metrics as in the underlying construction.

Use the [analytic matching family](appendix-g-matched-clock-prime-readouts.md) with parameters $(\epsilon,b)$. The three normal leg angles are $\epsilon a,\epsilon b,\epsilon$, and the three matching parameters of the two-leg route and the meridian orientation are analytic in $(\epsilon,b)$ near $(0,0)$. Keep the notation $N_1,V,E_2,E_3$, $K=\cos\alpha V+\sin\alpha E_3$, and $J=-\sin\alpha V+\cos\alpha E_3$. Let $n$ be the unit normal-sphere direction from the shared start to the shared finish. Define $\chi_m$ to be the signed projection of the skew vector $\sin\Omega_m\,\widehat n_m$ of the actual closed transport on $n$ in an oriented tangent frame.

At $b=0$ all three-route vertices are in the subspace spanned by $N_1,V,E_3$, which contains the meridian axis. Reflection in the remaining direction $E_2$ is an induced-metric isometry and fixes every short geodesic between these vertices. Their Gauss-normal path also lies in that subspace, so transport fixes $E_2$ and $\chi_3(\epsilon,0)=0$. The normal full-product transport formula, with matching orientation, gives
$$
\chi_{3,\mathrm{round}}=\frac{\sin(\epsilon a)\sin(\epsilon b)\sin\epsilon}{2\sqrt{1-H_0^2}},
\qquad H_0=\cos(\epsilon a)\cos(\epsilon b)\cos\epsilon .
$$
The analytic comparison between physical and round geodesics from the matching construction gives a transport error $O(\epsilon^4)$ uniformly for $b$ near zero. The unit endpoint direction is analytic after division of its numerator and norm by $\epsilon$. Therefore the axial difference between actual and round three-route transports is analytic, divisible by $\epsilon^4$, and vanishes at $b=0$. It has the factor $\epsilon^4 b$. Hence
$$
\chi_3=\epsilon^2b\,A(\epsilon,b),\qquad
A(0,0)=\frac{a}{2\sqrt{1+a^2}}>0.
$$
The normal two-leg return has zero axial skew identically, and the same comparison gives $\chi_2=\epsilon^4 B(\epsilon,b)$ with analytic $B$. We compute its value at the base of the matching family.

### The leading intrinsic correction to the pair's axial skew

At the waist use coordinates $(\lambda,h)$ where $\lambda$ is normal latitude and $h$ are angular normal coordinates in the unit two-sphere perpendicular to $K$, centered at $N_1$. The induced and round metrics are $D^2 d\lambda^2+f(\lambda)^2g_{S^2}$ and $d\lambda^2+\cos^2\lambda g_{S^2}$, with $D=1/\sqrt2$, $f(\lambda)=D\cos\lambda-1/2$, and $r=f(0)$. Both Christoffel arrays vanish at the chart origin. Their linear difference, evaluated on an arbitrary tangent displacement $d=d_K K+d_h$, is
$$
\Delta\Gamma(\lambda,h)(d,d)
=-\lambda\bigl(c_1|d_h|^2K+2c_2d_Kd_h\bigr),
\qquad c_1=1/(2D),\quad c_2=1/(2r).
$$
Indeed the meridional array has angular entries $-ff'/D^2$ in the induced metric and $\cos\lambda\sin\lambda$ in the round metric. The mixed angular entries are $f'/f$ and $-\tan\lambda$. The intrinsic angular Christoffel arrays are common. Taylor expansion gives the stated formula.

For a segment with leading scaled endpoints $P,Q$ and $d=Q-P$, the coordinate difference between its physical geodesic and its round geodesic is $\epsilon^3 z(t)+O(\epsilon^4)$ on $0\le t\le1$, with the same estimate for first derivatives. The geodesic equation and common boundary values give
$$
z''(t)=-\Delta\Gamma(P+td)(d,d),\qquad z(0)=z(1)=0.
$$
Thus $\int_0^1 z(t)\,dt=\Delta\Gamma((P+Q)/2)(d,d)/12$, because the Dirichlet Green weight in this integral is $t(1-t)/2$ and the forcing is affine.

The body tangent connection transported through the Gauss map is the spherical tangent connection. In a radial parallel frame the connection has linear term given by one half of the unit sphere curvature tensor applied to the coordinate position. Consequently the leading difference of the skew vectors of the two closed returns is, up to the fixed orientation convention, the first variation of the Euclidean area vector $\tfrac12\oint x\times dx$ in the chart. Terms of connection order at least two contribute $O(\epsilon^5)$ to this difference, and the commutator terms in the transport composition contribute $O(\epsilon^6)$ because each leading transport increment is $O(\epsilon^2)$ and its change is $O(\epsilon^4)$. On one segment the first area variation is $\epsilon^4\int_0^1 z\times d\,dt$, by integration by parts using the zero boundary values. Thus its coefficient, before a common orientation sign, equals
$$
\frac1{12}\lambda_{\rm mid}
(2c_2d_K^2-c_1|d_h|^2)K\times d_h.
$$

At $\epsilon=b=0$ the leading scaled start and finish are $-aV,E_3$. Put $u=\cos\alpha$, $v=\sin\alpha$, $Z=au+v$, $H=u-av>0$. Their difference is $ZK+HJ$. The first pair displacement $U$ is horizontal, of length $a$, with $U\cdot(HJ)=a^2$. Consequently it has $J$ component $j=a^2/H$ and $E_2$ component $k=\pm\sqrt{a^2-j^2}$. Both bearings belong to the original matching construction because the intersection with the horizontal plane is transverse. The return segment has zero $E_2$ displacement. On the first forward segment the meridional midpoint is $-au$, the meridional displacement is zero, and $|d_h|=a$. On the second these quantities are $(v-au)/2,Z$, and $|d_h|^2=H^2-a^2$. Taking the axial projection of the area expression gives, in absolute value,
$$
|B(0,0)|=\frac{H|k|}{12\sqrt{1+a^2}}|F_1-F_2|,
$$
$$
F_1=c_1a^3u,\qquad F_2=\frac{v-au}{2}\bigl(2c_2Z^2-c_1(H^2-a^2)\bigr).
$$

This coefficient is nonzero for all sufficiently small fixed $a>0$. To verify this, the simple angle root of the length equation at $b=0$ extends continuously to $a=0$ using the function $f_a$ in the matching proof. At $a=0$ it obeys $uB_1=v(A_1+1)$, where $A_1=\sqrt{1+C u^2}$, $B_1=\sqrt{1+C v^2}$ and $C=5+4\sqrt2$. The root is in $(0,\pi/4)$. At $v=1/3$, $u=\sqrt8/3$, one has $(A_1+1)^2-8B_1^2=2A_1-6>0$ since $C>9$. The strict decrease of the root function gives $0<v<1/3$ at $a=0$. There the bracket in $F_2$ is strictly less than $(2c_2-8c_1)/9=(2-2\sqrt2)/9<0$. Thus $F_2<0$ while $F_1=0$ in the limit. It follows by continuity that $F_1-F_2>0$ for sufficiently small fixed positive $a$. Also $k\ne0$ by $a<H$. Reflecting the pair bearing across the plane spanned by $K,J$ reverses its axial skew sign at $b=0$ while the rest of this limiting geometry is fixed. Choose the bearing that gives $B(0,0)>0$.

### Exact equivalence at a cubic middle length

The equality of signed axial skews within the matched family now reduces to the analytic equation
$$
b A(\epsilon,b)-\epsilon^2 B(\epsilon,b)=0 .
$$
Its $b$ derivative at the origin equals $A(0,0)>0$. The implicit function theorem gives an analytic choice
$$
b(\epsilon)=\epsilon^2\frac{B(0,0)}{A(0,0)}+O(\epsilon^3)>0
$$
for sufficiently small positive $\epsilon$. The middle normal angle and physical waist length are respectively $\epsilon b(\epsilon)$ and $r\epsilon b(\epsilon)$, both of order $\epsilon^3$. All three matching equations remain exact along this choice, so the principal transport angle, induced length and normal reset clock coincide. The signed axial skew also coincides. For small nonzero $\epsilon$, the common rotation has positive-scalar lift $(w,\mathbf v)$ with $w>0$ and $\sin\Omega\,\widehat n=2w\mathbf v$. Hence both routes have the same $w$ and the same $\mathbf v\cdot n$. These two numbers determine the orbit under rotations fixing $n$, since the length of the transverse component follows from unit norm. The returns therefore have identical transport in suitably rolled endpoint-registered frames. At any common subluminal constant speed the physical lengths also give equal elapsed time and proper time. This produces exact equivalence in the specified observation quotient using the continuous induced geodesics, with the middle leg retained at every positive scale.

### Required roll and common-frame distance

The same family has a strictly positive limiting roll between its two equivalent endpoint-registered frames. Keep the base parameters $u,v,H,Z,j,k$ above. At $b=0$ the leading three-leg Euclidean area vector is $aV\times E_3/2=aK\times J/2$. The two-leg area is $U\times(S-U)/2=U\times S/2$, where $U=jJ+kE_2$ and $S=ZK+HJ$. Since $|U|=a$, $|S-U|=1$ and these displacements are perpendicular, the two area vectors have the common norm $a/2$. The limiting oriented axes consequently have inner product $-jZ/a=-aZ/H$, obtained by taking the $E_2$ component of $U\times S$. The fixed orientation convention of the closed transport multiplies both area vectors by the same sign. The principal angle between the limiting axes is
$$
\beta_0=\arccos(-aZ/H)\in(\pi/2,\pi).
$$
Strictness follows from $Z>0$ and $k\ne0$. Along the cubic-middle equivalence branch let $t$ be the common axial component of the unit rotation axes relative to $n$. It is $O(\epsilon^2)$ by the just-derived axial skew and the rotation magnitude of order $\epsilon^2$. Then the least magnitude of a relative roll about $n$ aligning the two axes is exactly
$$
\beta(\epsilon)=\arccos\frac{\widehat n_2\cdot\widehat n_3-t^2}{1-t^2}
=\beta_0+O(\epsilon).
$$

Let the common positive Spin scalar be $w$ and imaginary radius $\sigma=a\epsilon^2/4+O(\epsilon^3)$. With a single fixed frame the two relative tangent rotations $F_2,F_3$ have operator distance
$$
\|F_3-F_2\|_{\rm op}=2\sqrt{1-M^2}
=a\epsilon^2\sqrt{\frac{1+aZ/H}{2}}+O(\epsilon^3),
\qquad M=w^2+\sigma^2\widehat n_2\cdot\widehat n_3.
$$
The exact equality uses the principal rotation of the quotient of their signed Spin lifts, whose scalar inner product is positive here. More generally suppose each mounting may independently roll about the common endpoint direction by an angle of magnitude at most $\delta\ge0$ from the shared fixed frame. The attainable difference of rolls covers the interval $[-2\delta,2\delta]$ modulo $2\pi$. The shortest residual azimuth separation is therefore $\beta_\delta=\max(\beta(\epsilon)-2\delta,0)$. Taking the two transverse components to their closest attainable directions gives the exact minimum operator distance
$$
2\sqrt{1-M_\delta^2},\qquad
M_\delta=1-\sigma^2(1-t^2)(1-\cos\beta_\delta).
$$
The positive scalar inner product of every mounted pair ensures that maximizing the inner product minimizes the rotation distance. In the unconstrained matrix-report error model with a closed operator-norm error radius on each route, half this minimum is the exact common-report threshold, attained at the midpoint of closest mounted matrices. With exact readouts, equivalence under the permitted rolls first occurs at $\delta=\beta(\epsilon)/2$, which tends to a value strictly larger than $\pi/4$. The shared clock and same endpoint-registered transport orbit thus coexist with a definite required observation-frame change.

### A concrete parameter and geodesic shooting diagnostic

The nonzero axial coefficient also holds at the explicit $a=7/25$, which lies in $(0,1-1/\sqrt2)$. The simple angle root of the length equation satisfies $1/5<v<1/4$. Indeed $213/20<C<533/50$. At $v=1/5$ we have $u>97/100$, $B_1>119/100$, $A_1<34/10$, so $u(B_1-a)> (97/100)(91/100)> (1/5)(44/10)>v(A_1+1)$. At $v=1/4$ the bounds $u<1$, $B_1<13/10$, $A_1>33/10$ give the opposite inequality. The monotonicity of the length-root function proves the claimed bracket. Consequently $u>24/25$, $v-au<0$, $Z>9/20$ and $H<1$. Since $c_2>12/5$ and $c_1<3/4$, the bracket in $F_2$ is strictly positive, bounded below by $(24/5)(9/20)^2-3/4>0$. Thus $F_2<0<F_1$ at this explicit choice. The same analytic existence proof applies.

A floating-point geodesic shooting replay at $a=7/25$ solves all four divided matching equations directly, using the actual induced metric and projected transport equations. At $\epsilon=0.04,0.02,0.01$ respectively, it gives $b/\epsilon^2=0.00495710825,0.00495683749,0.00495677018$, approaching the analytic coefficient $0.00495674751$. The required roll angles in degrees are $98.46819846,98.46993495,98.47036904$, approaching $98.47051373$. The largest of the scaled numerical residuals is below $5\cdot10^{-11}$. These computations check the analytic construction and its leading coefficient numerically.

### Projectively rational approximations with exact normal clocks

The continuous matching family admits projectively rational waypoint approximations preserving all normal overlap identities exactly. For fixed $a=7/25$, let $0<\delta\ll\epsilon^3$ be a desired waypoint error. There are projectively rational marked two- and three-leg routes with common signed normal endpoints and all contiguous normal products, whose corresponding unit normals differ from the continuous family by $O(\delta)$. Their physical length difference is $O(\delta)$, physical right-angle errors are $O(\delta/\epsilon^3)$, and the operator difference of their actual closed transports after endpoint-frame roll is $O(\epsilon\delta)$.

For the three-leg route use its orthonormal residual frame and approximate it by a rational orthogonal matrix within $O(\delta)$. Rational orthogonal matrices are dense because rational tangent-half-angle plane rotations approximate arbitrary plane rotations. Approximate each of the three half-angle tangents by a rational with error at most $\delta$, and express sine and cosine by the usual rational tangent-half-angle formulas. Recursively applying the Gram product construction then gives rational unit vertices $p_0,p_1,p_2,p_3$ with exact contiguous overlap products and the required accuracy, including a positive middle angle because $\delta\ll\epsilon^3$.

For the two-leg intermediate point, fix these rational endpoints and put $g=p_0\cdot p_3$. The homogeneous quadric
$$
F(X)=(p_0\cdot X)(p_3\cdot X)-g|X|^2=0
$$
is exactly the right-corner condition after normalizing $X$. Its rational point $p_0$ provides a secant parametrization. Write $B$ for its polar form, so $2B(p_0,d)=(p_3-gp_0)\cdot d$. Let $Q_*$ be the continuous two-leg intermediate normal before approximation and $d_*=Q_*-p_{0,*}$ the vector from its original start. For the unperturbed quadratic and overlap $g_*=p_{0,*}\cdot p_{3,*}$, we have $F_*(d_*)=-2B_*(p_{0,*},d_*)=-(v-g_*u)$, where $u=p_{0,*}\cdot Q_*$, $v=p_{3,*}\cdot Q_*$ and $uv=g_*$. Thus $v-g_*u=g_*(1/u-u)$ has order $\epsilon^2$ with positive leading coefficient, since the first pair leg is asymptotic to $a\epsilon$. Approximate $d_*$ by a rational vector $d$ within $\delta$. The point
$$
X=p_0-\frac{2B(p_0,d)}{F(d)}d
$$
is rational and satisfies $F(X)=0$ by quadratic polarization. Both the numerator and denominator of the secant ratio change by $O(\epsilon\delta)$ from their unperturbed values because $|d_*|=O(\epsilon)$ and the vector $p_{3,*}-g_*p_{0,*}$ has order $\epsilon$. Hence the coefficient $-2B(p_0,d)/F(d)$ differs from one by $O(\delta/\epsilon)$. Multiplying by $|d|=O(\epsilon)$ gives $X=Q_*+O(\delta)$. Normalizing produces the projectively rational intermediate normal with exact overlap product and positive acute legs. Both marked routes therefore have exactly the same signed endpoints and reset normal clock.

For an explicit height bound take $\delta=1/q$ for an integer $q$ with $q^{-1}\ll\epsilon^3$. Approximate the residual frame in a fixed rational Cayley chart near its limiting orthogonal frame. After one fixed rational orthogonal multiplication it has the form $(I-C)(I+C)^{-1}$ for a bounded skew matrix $C$. Rounding the independent entries of $C$ to denominator $q$ gives a rational frame with common denominator $O(q^4)$ by the four-dimensional determinant formula. The three half-angle approximations with denominator $q$ have sine and cosine denominators $O(q^2)$, so all three-route vertices have common denominator $D=O(q^{10})$. Write $p_0=P/D$, $p_3=T/D$ and $d=W/q$ with integer vectors. The cleared coordinates of the secant point are
$$
NP-MW,\qquad N=(P\cdot W)(T\cdot W)-(P\cdot T)|W|^2,\quad
M=(D^2T-(P\cdot T)P)\cdot W .
$$
Their absolute magnitudes are $O(D^3q^2)=O(q^{32})$. Clearing common factors can only reduce the projective coordinate height.

The body inverse Gauss map and the short induced-geodesic boundary-value maps are analytic in a common regular neighborhood. Lengths vary by $O(\delta)$, and initial and final geodesic velocities in a unit parameter interval vary by $O(\delta)$. Dividing by the original positive leg lengths, whose minimum has order $\epsilon^3$, gives the stated normalized tangent and right-angle error. In a radial tangent frame the spherical connection coefficients along these curves are $O(\epsilon)$. The curves and their derivatives vary by $O(\delta)$, so their transport equation coefficients vary by $O(\epsilon\delta)$ and the loop transport matrices have the same variation bound. The common endpoint direction changes by $O(\delta/\epsilon)$, and changing the roll axis by that amount changes the conjugation of a loop matrix of the form $I+O(\epsilon^2)$ by $O(\epsilon\delta)$. Thus the original exact relative roll still gives the asserted approximate equivalence at the new endpoint direction. In particular choosing $\delta=O(\epsilon^N)$ for any $N>3$ retains exact normal clocks while the remaining physical and transport errors decrease at the corresponding arbitrarily high algebraic orders.

At $\epsilon=0.04$ the rational construction has also been replayed using exact rational arithmetic for the frame, every triple overlap and the pair quadric. With approximation denominators $q=2^{28},2^{32},2^{36}$ the maximum waypoint errors were approximately $3.44\cdot10^{-9},2.98\cdot10^{-10},2.28\cdot10^{-11}$. The corresponding numerical physical length differences were $6.24\cdot10^{-10},2.11\cdot10^{-11},5.44\cdot10^{-12}$ and the rolled transport differences were $9.37\cdot10^{-11},2.56\cdot10^{-12},3.93\cdot10^{-13}$. All exact normal product checks passed. The length, physical angle and transport errors were calculated by induced-geodesic shooting.

## Rational prefix marks on the actual matched paths {#ou-actual-rational-prefix-realization}

`ARGUED` Use the [terminal-matched induced-geodesic family](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence) off the waist. The two paths have one and two right joins. They share the endpoint, physical length $L$, signed transport and total reset clock. Mark both paths at the same fraction $s=1/6$ of the physical length. There are arbitrarily short matched paths on which both prefix normals are rational, with either the same or different prescribed exact Hopf classes. The base can move on a fixed regular latitude. At a fixed rational base one can instead prescribe the full three-leg prefix normal jointly with the two-leg scalar overlap.

In the limiting chord frame set $C=1-A$ and $D=\sqrt{A^2+C^2}$. The meridional direction $U$ satisfies $U\cdot h=0$ and $U\cdot k=\eta$. Vary $A$ and $\eta$ near $2/3$ and $1/\sqrt2$. Keep the sign of $U\cdot n$ that gives a positive middle leg. The limit first directions for the three-leg and two-leg paths are

$$
e=\frac{Ah+Ck}{D},\qquad E=\frac{Ch+Ak}{D}.
$$

The matched construction extends smoothly in these parameters since its implicit matching Jacobian stays nonsingular. Its initial two outer fractions stay above $s$. A rotation of the mounting about $U$ rotates the nonzero angular projection of the actual first direction $T$ of the three-leg path. Its limiting meridional component is $C\eta/D$, with nonzero derivative in $\eta$. The two mount parameters therefore give local coordinates on $T$. At fixed base, the marked point of that path is $\exp_p(sLT)$. Thus its normal $N_3$ gives local coordinates on $(L,T)$ at positive length.

Let $\mu=U\cdot T$ and let $R_j=(1+N_0\cdot N_j)/2$ be the scalar prefix reading for path $j$, where $N_0$ is the initial normal. The normal metric is $K_tI+(2-K_t)U\otimes U$. Holding $L,T$ fixed gives

$$
R_2=1-\frac{s^2L^2}{4}\left[K_t+(2-K_t)\left(\frac{A}{C}\right)^2\mu^2\right]+O(L^3).
$$

The $A$ derivative of the displayed quadratic coefficient is nonzero since $d(A/C)^2/dA=2A/C^3$. The smooth remainder has the same order after differentiation. The map from the matched parameters to $(N_3,R_2)$ is therefore locally invertible. Choose $N_3$ rational in any prescribed [exact Hopf class](appendix-a-rational-observer-frames.md#ou-hopf-exact-eighty-four-classes), and independently choose $R_2$ rational in its open scalar interval. Every exact class is dense, and rational scalars integral at seven in any specified residue are dense. With rational $N_0$, the other scalar $R_3$ is automatically rational. It can have a different residue from $R_2$ modulo seven. This prescription is valid at the fixed base.

To prescribe both full normals, fix the base latitude $\lambda_0$ and allow its angular position to move. Write $N_j=(\sin\lambda_j,\cos\lambda_j\,\omega_j)$ and put $b=1/\sqrt2$, $\rho_0=b\cos\lambda_0-1/2$ and $\delta=\|\omega_2-\omega_3\|$. The leading changes are

$$
\lambda_2-\lambda_0=\frac{sLA\eta}{bD}+O(L^2),\qquad
\lambda_3-\lambda_0=\frac{sLC\eta}{bD}+O(L^2),\qquad
\delta=\frac{sL(A-C)\sqrt{2-\eta^2}}{\rho_0D}+O(L^2).
$$

The chord formula uses the angular part of $E-e=(A-C)(k-h)/D$. Set $I=(\lambda_2-\lambda_0)+(\lambda_3-\lambda_0)$ and take the invariant outputs $(\frac{\lambda_2-\lambda_0}{\lambda_3-\lambda_0},I,\delta/I)$. They extend smoothly to the collapse. Their limiting values are $A/C$, $0$ and $b(A-C)\sqrt{2-\eta^2}/(\rho_0\eta)$. The determinant in $(A,L,\eta)$ at the collapse is

$$
-\frac{2s(A-C)}{\rho_0 C^2D\eta\sqrt{2-\eta^2}},
$$

which is nonzero. The two latitudes and angular separation can therefore be independently prescribed on an open set for small positive $L$. The common angular $SO(3)$ action supplies the other three local coordinates of a distinct nonantipodal ordered pair of angular unit vectors. The two prefix normals thus range over a product neighborhood on the sphere. Choose two rational normals in the desired exact classes and use the inverse chart to obtain the matched paths. The shared initial normal depends on these marks in this version. A pair with equal marks in the 84-class record gives the same prefix label despite the different join counts.

### A native gate between the marked normals

Take $h=(1+i+j+k)/2$ and $g(q)=h(qi^{-1})h^{-1}i$. This is the ordered native pair of trigrams with imaginary signs $(+,+,+)$ and $(+,-,-)$. Its fixed plane is $F=\{(x+y(i+j+k))i:x,y\in\mathbb R\}$. The rational normal $q_0=(-4-11i+4j-4k)/13$ lies in $F$. Fix the base latitude by $\sin\lambda_0=-4/13$ and allow its angular position to move. Then arbitrarily short terminal-matched paths at this latitude can have rational marks $N_2=g(N_3)$.

To construct them, put $W=F^\perp$, let $U_N$ be the unit meridional tangent at $q_0$, and choose $A=2/3,\eta=1/4$. The squared norm of the projection of $U_N$ to $W$ is $338/459$. Indeed the scalar axis has squared projection $1/3$ to $F$, and its tangent projection to the normal sphere divides the remaining squared norm by $1-16/169$. Write $\alpha=1/b$ and $\beta=\cos\lambda_0/\rho_0>\alpha$. The desired leading difference of the marked normals has meridional component $m=s\alpha(A-C)\eta/D$ and angular magnitude $z=s\beta(A-C)\sqrt{2-\eta^2}/D$. The ratio $m^2/(m^2+z^2)$ is less than $1/31$. Thus a vector in $W$ can have length $\sqrt{m^2+z^2}$ and meridional component $m$. Solve $(g-I)v$ equal to this vector using the invertible restriction of $g-I$ to $W$. Add a tangent vector on the fixed line $F\cap q_0^\perp$ to make $U_N\cdot v=s\alpha C\eta/D$. This line has a nonzero meridional projection. Now $(v,gv)$ has the prescribed first-order latitude increments and angular separation.

Choose rational $N_3$ in the desired exact class within $O(\epsilon^2)$ of the normalization of $q_0+\epsilon v$, and set $N_2=g(N_3)$. The divided shape invariants from the preceding proof tend to their collapse values and have positive latitude sum. The inverse chart supplies exact matched paths with these marks and $L/\epsilon\to1$. Here the real common angular rotation contributes to the realized base orientation. The gate maps the split-denominator carrier to itself, since conjugation by $h$ cycles the imaginary axes and the axial factors preserve that carrier.

Exactly 24 basic gates can occur between such split-denominator marks. When the two sign triples differ in an odd number of positions, their dyadic cyclic exponents are different. The output exponent is the input exponent plus the left exponent minus the right, making the output nonintegral at two for these inputs. Equal triples form a conjugation and preserve the scalar coordinate, whereas the two marked latitudes differ. The remaining 24 pairs differ in two signs. The proper signed permutations of the angular coordinate axes act freely and transitively on these pairs and preserve the body metric and latitude. Applying each permutation to the constructed configuration realizes its gate. At any fixed base on the nondegenerate chart, the finite Hurwitz action can only relate two arbitrarily close marks if it fixes that base. Such an action preserves the initial-normal overlap, whose two values already differ at quadratic order.

### Keeping a gate tag in the RH prefix experiment

Choose $N_3$ with a nonzero dyadic label, zero ternary label and coordinate mod-seven frame. The gate cycles the nonzero dyadic labels and preserves the latter two entries. Rotate this one matched configuration by each of the 24 proper signed permutations. All configurations have the same physical length and scalar prefix overlaps. Each of the six ordered pairs of distinct dyadic labels occurs four times. A uniform admissible gate gives equal marginal label distributions when the gate is erased. Choose the reference dyadic label with zero on the $i$-axis. The unique coordinate where the two trigrams agree then gives the zero axis of the three-leg label. Keeping this three-valued tag identifies the route from one exact prefix. A binary tag has optimal equal-prior success $5/6$. In one tag bin let $d$ be its source counts minus target counts at the three labels. The other bin has difference $-d$, so the total variation is $\sum|d|/24$. At most eight gates cross a proper cut in one direction. Therefore $\sum|d|\le16$, attained by putting the eight gates of one source label in the first bin.

Use the [one-letter zero law](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) with the imported critical-line input. Conditioning the six-prime signs on admissibility accepts with probability $3/8+O(1/\log T)$. The conditional ordered-pair probabilities are $1/6+O(1/\log T)$. This gives equal-prior success $1/2+O(1/\log T)$ with the gate erased, $5/6+O(1/\log T)$ with an optimal binary tag, and one with the three-valued tag. Under independent shrinking Fejér offsets each of the six signs is balanced in the four gates for a fixed ordered pair. Thus all single-prime Fourier coefficients vanish and the [six-prime Landau window](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-narrow-arc-parity) sharpens the pair-probability error to $O(T^{-3/4}\log^7(3T))$. An optimal tag may be chosen constant on each ordered pair, for each fixed decision rule, so the sharpened error also applies to the optimal binary success.

## Minimum fidelity rank on the exact rational heap refinements {#ou-hopf-minimum-rational-fidelity-rank}

`ARGUED` Keep the mod-seven frame and the dyadic and ternary labels. A heap equivalence on a group comes from a normal subgroup, since specializing the middle entry of $[x,y,z]=xy^{-1}z$ yields multiplication. The largest normal subgroup contained in the frame stabilizer modulo seven is the center $\{\pm1\}$. Indeed, the action on the seven frames is faithful up to sign. The coordinate frame together with the two frames conjugated by $s=1+3i+6j+5k$ and $s^2$ has stabilizer $\{\pm1\}$. The latter frames have unique axes with a zero coordinate, along $(0,5,2)$ and $(5,2,0)$, respectively. Any signed coordinate permutation preserving both must be diagonal, and the two equal-sign constraints on these axes force the identity rotation.

Thus the split-denominator refinement is $X=(C_2^2\times C_3)\times P$, with $P=\mathrm{PSL}_2(\mathbb F_7)$ of order $168$. The corresponding refinement on spinors integral at three and seven is $Y=(A_4\times C_3)\times P$. The $A_4=C_2^2\rtimes C_3$ factor extends the dyadic bits by the cyclic action of a half-unit. The dyadic exponent is the unique power of the half-unit that makes the spinor integral at two after division. It acts by cyclic permutation of the dyadic bits. Multiplication by this half-unit supplies the three dyadic exponents, while the split-denominator witnesses can still freely specify the bits, the ternary label and the frame rotation. On these fixed groups, the minimum rational Gram ranks for Law II are $21$ and $30$, respectively.

The conjugacy classes of $P$ have orders $1,2,3,4,7,7$ and sizes $1,21,56,42,24,24$. The sum $F$ of its two conjugate degree-three characters takes values $(6,-2,0,2,-1,-1)$ on these classes. The individual degree-three rows have field $\mathbb Q(\sqrt{-7})$. The other character degrees are $1,6,7,8$. The finite replay verifies the six central convolution projections and their ranks $1,9,9,36,49,64$ from quaternion multiplication.

Write $B(t)=2$ at the identity of $C_3$ and $-1$ elsewhere. For $X$ with coordinates $(u,v,t,g)$, put

$$
\phi_X(u,v,t,g)=\frac{8+(-1)^u F(g)+(-1)^v B(t)}{16}.
$$

For $Y$ let $D$ be the degree-three tetrahedral rotation character, with values $3,-1,0$ at the identity, involutions and three-cycles, respectively. Use

$$
\phi_Y(a,t,g)=\frac{4+D(a)+B(t)+F(g)}{15}.
$$

Each fidelity $\kappa(x,y)=\phi(x^{-1}y)$ is a nonnegative central combination of characters with positive weights on its support. It preserves simultaneous left and right translations and gives a positive semidefinite Gram matrix. The maxima occur only at the identity, and the displayed constants make the attained minimum zero. The support ranks are $1+18+2$ and $1+9+2+18$.

For the lower bound, any allowed Gram matrix acts by scalars on the irreducible character blocks. The constant block contributes one because the fidelity is normalized and nonnegative. An active nontrivial $P$ block costs at least $36$ ranks when its degree is at least six. The paired degree-three rows cost at least $18$. Twisting them by a nontrivial external $C_3$ character costs at least $36$ because $\mathbb Q(\sqrt{-7})$ and $\mathbb Q(\sqrt{-3})$ are distinct quadratic fields, giving a Galois orbit of size four. The external $C_3$ must be seen by some active block, since otherwise distinct records would have fidelity one. Below rank $36$ it therefore costs at least two extra ranks. This proves $21$ on $X$. On $Y$ the normal Klein four subgroup of $A_4$ also must be seen. The one-dimensional characters erase it. The degree-three $A_4$ block costs at least nine ranks, and tensoring it with a nontrivial $P$ block costs at least $81$. If it carries the external $C_3$ as well, its conjugate pair costs eighteen. This gives the lower bound of $30$ on $Y$. Both records inherit the group heap and retain outer-slot noncommutativity.
