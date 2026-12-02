# E.8.1.18.1 The rate with four terminal pages {#sec-appe-round-k4-four-terminal}

**Manual derivation.** When the shared endpoint is pinned, each page has its own private fitting height $F_i(1)$. Its excess over the sharp pinned height $u$ is the slack $s_i=F_i(1)-u$. If the optimal height of the whole book is $u+G$, a page with slack much larger than $G$ can tolerate some loss in its private fit. On a page with slack of order $G$ or smaller, the available margin is itself at most of order $G$. Any shortfall must be supplied by turning the shared endpoint. Call the latter pages terminal pages. The group is determined by the orders of decay of the slacks.

Use the notation of Section E.8.1.18 and consider any convergent semialgebraic arc of eight-page books of defect exactly $e$, parametrized by $\tau=\cos e-\cos e_b\downarrow0$. Use the optimal height gap of the individual book,

$$
 G=\max_W B(W)-u\sim g\tau^p,\qquad g>0,\quad p>3.
$$

Write $a_i$ for the order of $s_i$, taking the order of an identically zero slack to be $+\infty$. The terminal pages are precisely those with $a_i\ge p$, equivalently $s_i=O(G)$. With exactly four terminal pages, every such arc satisfies $p<7/2$. If the two interval pairs have distinct limiting lines, then $p\le13/4$, and any such arc has seven critical limiting pages with two critical terminals on the first pair's line. Since the derivative of $\arccos$ at $u_b$ is finite and nonzero, these exponents apply to the radius deficit of the individual book as well. [Height gaps and slack orders](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## The two interval groups and the terminal lines

The general bound in the preceding section gives $p\le4$. For sufficiently small positive $\varepsilon$, choose the separated unit intervals $(1+\varepsilon,2+\varepsilon)$ and $(2+2\varepsilon,3+2\varepsilon)$, with endpoints avoiding the finite slack orders. Each interval requires at least two critical pages. Only four pages remain outside the terminal group, so each interval contains a critical pair, and these pairs account for every page of order below $p$. Letting $\varepsilon$ tend to zero, denote the pairs by $\mathcal A$ and $\mathcal B$, respectively. Their slack orders satisfy

$$
 \begin{gathered}
 1<a_i\le2\quad(i\in\mathcal A),\qquad
 2<a_i\le3\quad(i\in\mathcal B),\\
 a_+=\max_{i\in\mathcal A}a_i,\qquad
 b=\min_{i\in\mathcal B}a_i .
 \end{gathered}
$$

Unit intervals with left endpoint $x$ approaching $p-1$ within $2<x<p-1$ exclude the first pair and must therefore contain both members of the second. It follows that $b\ge p-1$.

The two oriented limiting axes of each pair are opposite and define one unoriented line. By the equatorial turn argument in the preceding section, the limiting line of each interval pair must occur among the critical pages of higher order. Starting with the second pair and proceeding backwards, both interval-pair lines occur among the critical terminal pages.

All eight limiting pages have zero pinned slack. If eight are critical, their oriented axes positively span three-space. If seven are critical, their axes positively span a plane, and the remaining noncritical page belongs to the terminal group and may have an axial limit. The interval pairs add no dimensions to the span of the critical terminal axes, so the latter span three-space or a plane, respectively.

If all eight limiting pages are critical, each interval-pair line can occur only once in the terminal group. Indeed, if two terminal pages lie on the same interval-pair line, the rank-three terminal group requires the other two terminal axes together with this line to span three-space. If both interval pairs attach to the repeated line, take a direction perpendicular to that line with strictly positive projections on both remaining terminal axes. If the other pair attaches to a different line, that line must belong to one of the two remaining terminal axes. Take a direction perpendicular to the two interval-pair lines and choose its sign to give a positive projection on the last terminal axis. In either case every limiting page has a positive strong linear gain or a strictly positive critical equatorial quadratic gain. At a sufficiently small fixed turn the heights of every page of the limiting book and the shared score would thus exceed $u_b$. By continuity the improving endpoint would give a fixed positive gain along the arc, contradicting $G\to0$. [The quadratic gain on the critical equator](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

## A turn that preserves the slack of the interval pages

All axes $I_i$ below are the actual reference axes at the current $\tau$. On each critical interval page, select a smooth fitting branch attaining $F_i(1)$ at the pin. The Taylor estimate from the preceding section gives

$$
 F_i(\exp(vt))\ge
 u+s_i+v\alpha_i(I_i\cdot t)-C(v\sqrt{s_i}+v^2),
$$

where $t$ is a unit imaginary quaternion and the signed reference derivative coefficient $\alpha_i$ is uniformly bounded. For any critical page the weak trial gives the lower bound $u+c\tau v|I_i\cdot t|-C(s_i+v^2)$, and on the side $I_i\cdot t\ge0$ the strong trial gives $u+cv(I_i\cdot t)-C(s_i+v^2)$. For the noncritical terminal page, the ordinary trial gives the gain $cv|I_i\cdot t|$ with error $C(s_i+v^2)$, including at an axial limit. The constants $c>0$ and $C>0$ can be chosen uniformly along a sufficiently short arc. Whenever every page exceeds $u+G$ and $v\to0$, the shared score $\cos v\to1>u_b$ exceeds the target as well. This contradicts the definition of the optimal height. [Private fitting trials and the smooth branches](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Suppose the limiting lines of $\mathcal A$ and $\mathcal B$ are distinct. Then

$$
 2b\le a_++3 .
$$

Otherwise choose $(a_++1)/2<x<b-1$ and take $v=\tau^x$. Since $a_+>1$ and $b\le3<p$, we have $1<x<p-1$. On the actual reference equator of the first member of $\mathcal A$, choose a direction $t_0$ whose absolute projections on the two axes of $\mathcal B$ are uniformly bounded below. The distinct limiting lines permit this choice. Select the sign of $t_0$ to make the reference directional derivative of the selected branch on the second member of $\mathcal A$ nonnegative. The weak trial suffices on $\mathcal B$, since $\tau v$ dominates both of its slacks, $G$, and $v^2$.

Put

$$
 \mathcal E=G+v^2,\qquad z=\frac{C_0\mathcal E}{\tau v},
$$

where $C_0$ is a sufficiently large fixed constant. Every terminal slack is $O(G)$, so each terminal page exceeds the target whenever $|I_i\cdot t|\ge z$. Here $z\to0$, but the terminal axes may drift and even approach the same line. Take a spherical disk of radius $Rz$ about $t_0$, with a large fixed constant $R$. Each terminal page excludes a strip $|I_i\cdot t|<z$. Within the strip the spherical gradient of the projection has norm bounded below uniformly. The level circles of the projection intersect the disk in arcs of length $O(Rz)$ uniformly within the strip. Integrating over the projection levels gives an excluded area of at most $O(Rz^2)$ per strip. The disk area is comparable to $R^2z^2$. Choosing $R$ sufficiently large and then taking $\tau$ sufficiently small leaves a direction outside all four strips.

The resulting direction retains the projection margins on both members of $\mathcal B$. On the two members of $\mathcal A$, the change in direction costs at most $O(vz)=O(\mathcal E/\tau)$ in height. Since $2x>a_++1$ and $p>3\ge a_++1$, this cost is $o(s_i)$. The Taylor errors are $o(s_i)$ as well, and $G=o(s_i)$, so both members of $\mathcal A$ still exceed the target. The whole book has a common improving endpoint, a contradiction. This proves the inequality, and $a_+\le2$ gives $b\le5/2$, whatever the relative rates of angular drift among the terminal axes.

## Quadratic gains near both normals of a critical terminal page

Let $T$ be a critical terminal page and let $I_T$ be its current reference axis. At its limiting reference page use $I,I',N=II'$ and the critical values $D=h$, $E=j$, $Hj=K$, and $Kj=u_b=1-2j^2$. The strong branch starts at the private pair $j-hN,-j-hN$, and the weak branch starts at $j+hN,-j+hN$. At $t=N$ the strong branch has $v^2$ coefficient $(2/h^2-6j^2)/[4(1+4j/K)]>0$, since $6j^2h^2\le3/2<2$. [The strong trial on the critical equator](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

An explicit pair of unit private points gives a positive quadratic gain for the weak branch as well. Put $\ell=\sin(v/2)$ and $\gamma=\cos(v/2)$, and write $U=hI+jI'$ and $V=-hI+jI'$. Left multiply all centers and private points by $W^{-1/2}$. In this frame the pair means are $\gamma K-\ell HNU$ and $-\gamma K-\ell HNV$, and the half-differences are $\gamma HU-\ell KN$ and $\gamma HV+\ell KN$. Use the unit private points

$$
 y=\frac{j+hN+\ell jI}{\sqrt{1+j^2\ell^2}},\qquad
 z=\frac{-j+hN+\ell jI}{\sqrt{1+j^2\ell^2}} .
$$

The identities $NU=hI'-jI$ and $NV=-hI'-jI$ give the same mean score $(\gamma Kj+\ell^2Hj^2)/\sqrt{1+j^2\ell^2}$ on each pair. The half-difference scores are $\ell Kh(\gamma-1)/\sqrt{1+j^2\ell^2}$ and its negative. Write $C_r(v)$ for any of the four center scores, with $1\le r\le4$. The scores satisfy

$$
 \begin{aligned}
 C_r(v)&=u_b+\frac{u_b h^2}{2}\ell^2+O(\ell^3),\\
 y\cdot z&=1-\frac{2j^2}{1+j^2\ell^2}
          =u_b+2j^4\ell^2+O(\ell^4).
 \end{aligned}
$$

Apply the inverse rotation to obtain private points in the original frame. They approach the weak pinned pair. Restrict the private fit to a sufficiently small closed neighborhood of that pair. The pinned maximizer is isolated there, so the restricted maximizers converge to it and lie in the interior for small turns. Constraint independence and strict positivity of the multipliers then force all five scores to be equal, and the unique nearby stationary branch gives the restricted height. Since $\ell^2=v^2/4+O(v^4)$, the trial bounds the weak branch's $v^2$ coefficient below by $\min(u_b h^2/2,2j^4)/4>0$.

The quadratic coefficients of both smooth branches are even quadratic forms in $t$. They have a common positive lower bound in two fixed open neighborhoods of $N$ and $-N$, and a positive lower bound persists for the actual centers at small $\tau$. The change from the current reference centers to the actual centers is $O(\sqrt{s_T})$. At the pin, the first-order change in each branch height is the corresponding $L_\pm/(4+K/j)=O(s_T)$, and the Taylor remainder in the center variables is $O(s_T)$. Hence both actual pinned branch heights are $u+O(s_T)$.

The actual directional derivatives differ by $O(\sqrt{s_T})$ from their signed reference values $\alpha_{\rm str} I_T\cdot t$ and $\alpha_{\rm weak} I_T\cdot t$. The bound $d+u\ge c'\tau-C\sqrt{s_T}$ and the estimate $\sqrt{s_T}=O(\tau^{p/2})=o(\tau)$ give $\alpha_{\rm str}\ge c>0$ and $\alpha_{\rm weak}\le-c\tau$ for small $\tau$. Use the strong branch when $I_T\cdot t\ge0$ and the weak branch otherwise. The reference linear term is then nonnegative, so in both neighborhoods the uniform Taylor bound is

$$
 F_T(\exp(vt))\ge u+c_1v^2-C_1(s_T+v\sqrt{s_T}+v^3),
 \qquad c_1>0 .
$$

The branch choice uses the current reference axis and allows either sign of the direction as the axes drift.

## Distinct pair lines with a unique terminal on the first line

Suppose $\mathcal A$ and $\mathcal B$ have distinct limiting lines, and exactly one critical terminal page $T$ lies on the line of $\mathcal A$. Fix $1<x<\min(b-1,p/2)$ and let $v=\tau^x$. Then $G=o(v^2)$ and $v^2=o(s_i)$ on both $\mathcal A$ pages. On both $\mathcal B$ pages $s_i=o(\tau v)$, and $v^2=o(\tau v)$.

On the limiting equator of $\mathcal A$, choose a direction $t_*$ in the interior of one of the two normal neighborhoods just described. Give it nonzero projections on the limiting line of $\mathcal B$ and on all critical terminal axes other than $T$. Each of those lines excludes only two points on the equator. Project $t_*$ onto the current reference equator of the first $\mathcal A$ page and normalize. Choose the sign so that the reference derivative of the selected branch on the second $\mathcal A$ page is nonnegative. The two normal neighborhoods can be taken antipodal, so either sign stays in their union and the other axes retain absolute projection margins bounded away from zero.

If there is a noncritical terminal page, let $I_0$ be its current unit reference axis. If $|I_0\cdot t|<D_0v$, add $2D_0vI_0$ with the sign of the current projection, choosing either sign at zero, and normalize. For fixed $D_0$ and sufficiently small $v$, the new absolute projection is at least $D_0v$ and the direction changes by $O(v)$. The ordinary trial gives this page height at least $u+cD_0v^2-C(s_i+v^2)$, including at an axial limit. Since $s_i=O(G)=o(v^2)$, a sufficiently large fixed $D_0$ makes this height exceed $u+G$.

The perturbation preserves the other critical projection margins and keeps $T$ in its normal neighborhoods. On the $\mathcal A$ pages the reference linear terms can lose at most $O(v^2)$. With the Taylor remainder, the losses are $O(v\sqrt{s_i}+v^2)=o(s_i)$. The error on $T$ is $o(v^2)$ because $s_T=O(G)=o(v^2)$. Each other critical page has a weak gain of order $\tau v$ from its projection margin, which dominates its slack, $G$ and $v^2$. Thus a single endpoint takes all eight pages and the shared edge above $u+G$, a contradiction.

In particular, if seven limiting pages are critical and the line of $\mathcal B$ occurs more than once among the three critical terminal pages, exactly two critical terminals lie on that line and the third is on a different line. The pair $\mathcal A$ must attach to the third terminal's line. If both pairs attached to the repeated line, only one oriented axis would lie outside it, and the critical axes could not positively span a plane. The third terminal is unique on the line of $\mathcal A$, so the turn just constructed excludes this allocation.

## The equatorial estimate for a unique terminal line

To control the approach of an interval pair to a higher-order page, compare two actual equators. Consider a current interval pair, selecting one page $i$ and denoting the other by $j$. Suppose the pair's limiting line coincides with that of a critical terminal page $T$, and every other higher-order critical page has a different limiting line. Assume that the lower-order pages already exceed $u+G$ at the contemplated turn and that $\mathcal E=G+v^2=o(s_i),o(s_j)$. Choose a sufficiently large fixed $C_0$ and define projection thresholds

$$
 \begin{gathered}
 \rho=\mathcal E/v,\qquad \lambda=C_0\mathcal E/(\tau v),\\
 \Lambda=\frac{C_0\max(\mathcal E,\max_{\ell}s_\ell)}{\tau v},
 \qquad q=\eta s_i/v .
 \end{gathered}
$$

The inner maximum is over the other higher-order critical pages, excluding $T$, and $\eta>0$ is a sufficiently small fixed constant. The weak trial on $T$ clears the target whenever $|I_T\cdot t|\ge\lambda$, while the weak trials on the other higher-order critical pages clear it whenever $|I_\ell\cdot t|\ge\Lambda$. The strong trial also clears the target on $T$ when its positive projection is at least a sufficiently large constant times $\rho$. A noncritical terminal page, if present, clears the target when its absolute projection is at least a sufficiently large constant times $\rho$. To protect the selected branch on the current page $i$, impose $|I_i\cdot t|\le q$. Suppose $\lambda,\Lambda\to0$ and

$$
 \frac{q}{\lambda\Lambda}\longrightarrow+\infty .
$$

Then all these requirements can be met. Write $\beta=\sqrt{1-(I_i\cdot I_T)^2}$. On either actual equator, that of $I_i$ or that of $I_T$, the planar projection of every other higher-order critical axis has norm bounded below uniformly. For a planar projection of norm $d_0$, the strip where the absolute projection is below $z_0<d_0$ excludes length $4\arcsin(z_0/d_0)$ on the unit circle. Thus excluding the strips of threshold $2\Lambda$ for all these other axes costs only $O(\Lambda)$ in arc length.

If $\beta\ge4\lambda$, the part of the $I_i$ equator with $|I_T\cdot t|\ge2\lambda$ has length bounded below by a positive constant, and $I_i\cdot t=0$ there. Directions remain after removing the other critical strips. If $\beta<4\lambda$, work on the $I_T$ equator instead. The arc length on which $|I_i\cdot t|\le q$ is at least $4\min(1,q/(4\lambda))$, with the entire circle available when the two axes are collinear. The ratio hypothesis ensures that this length exceeds the total length removed by the other strips.

In both cases the surviving directions are symmetric under $t\mapsto-t$, so choose the sign to make the reference derivative of the selected branch on page $j$ nonnegative. The linear loss on page $i$ is at most $\eta|\alpha_i|s_i$. With sufficiently small $\eta$ and $v^2=o(s_i),o(s_j)$, both pages retain strict margins. In the second case, tilt toward $I_T$ by $O(\rho)$ and normalize to clear the target by the strong trial. If a noncritical terminal is present, a further $O(\rho)$ perturbation can give its absolute projection a sufficient lower bound, using the gradient of the spherical projection when that projection is small. First fix the constant for this perturbation, then take the constant in the tilt toward $T$ large enough that its strong gain survives. Since $\rho=o(\lambda)$ and $\lambda\le\Lambda$, all the weak projection margins survive as well. The height cost $O(v\rho)=O(\mathcal E)$ of the perturbations is $o(s_\ell)$ on both current pages, and the whole book exceeds its optimum. Under the stated scale conditions, optimality therefore precludes divergence of the ratio.

## The second pair's line occurs on exactly one critical terminal page

Suppose the limiting line of $\mathcal B$ occurs on exactly one critical terminal page. Apply the equatorial estimate to $\mathcal B$, choosing its page of slack order $b$ for page $i$ and taking

$$
 \max(2,p/2)<x<p-1,\qquad v=\tau^x .
$$

Such $x$ exist. The earlier pair $\mathcal A$ exceeds the target by the Lipschitz bound, and $v^2=o(G)$, $G=o(s_i),o(s_j)$. The terminal slacks are $O(G)$, so both $\lambda$ and $\Lambda$ are comparable to $\tau^{p-1-x}$, while $q$ is comparable to $\tau^{b-x}$. The ratio $q/(\lambda\Lambda)$ has order $b+x+2-2p$. A negative order would produce a contradiction. Letting $x$ decrease to $2$ (since $p\le4$) gives

$$
 2p\le4+b.
$$

When the pair lines are distinct, the preceding turn rules out a repeated terminal line for $\mathcal B$, so this estimate applies. The disk estimate gives $b\le5/2$, and hence $p\le13/4$. The line of $\mathcal A$ must then occur more than once among the critical terminals, which excludes the case of eight critical pages. Exactly two of the three critical terminals lie on the line of $\mathcal A$, and the third lies on the line of $\mathcal B$. The two on the first line have opposite orientations. Otherwise one direction would make a positive projection on all three critical terminals, contrary to the terminal-group scale argument.

## Both interval pairs share a limiting line

In this case the critical terminal on the common line is unique. This was established above when all eight pages are critical. If seven are critical, a repeated terminal line shared by both pairs would place all but at most one of the seven critical axes on that line, precluding positive spanning of the plane.

The estimate for a unique terminal line then gives $2p\le4+b\le7$. The inequality can be made strict. Apply the two-equator argument to $\mathcal B$ again, this time at $x=2-\varepsilon$ with sufficiently small $\varepsilon>0$ and $2x>p$. By semialgebraicity the unoriented actual reference lines of the two members of $\mathcal A$ approach the actual line of either the selected member of $\mathcal B$ or $T$ at distance $O(\tau^r)$ for some common $r>0$. Require $\varepsilon<r$ as well. On either initial equator, the reference derivative costs on the first pair are $O(v\tau^r)=o(\tau^2)$, the final perturbations cost $O(G)$, and the Taylor errors are $o(s_i)$. Since the orders in $\mathcal A$ are at most $2$, the first pair still exceeds the target.

The equatorial ratio for $\mathcal B$ again has order $b+x+2-2p$. If $2p\ge4+b$, the order is strictly negative, yielding a common improving endpoint. Thus the common-line case requires

$$
 2p<4+b\le7 .
$$

Among arcs with exactly four terminal pages, only a common pair line can still give $p>13/4$. For eight-page books with $p>3$, the scale count allows two, three, or four terminal pages. The two- and three-terminal allocations remain open, and the optimized eight-page exponent $p_8$ is still bounded by $3\le p_8\le4$.
