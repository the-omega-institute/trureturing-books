# E.8.1.18.5 The rate with three critical terminal pages {#sec-appe-round-k4-three-critical-terminal}

**Manual derivation.** Consider a convergent semialgebraic arc of physical eight-page books of defect exactly $e$. As $\tau=\cos e-\cos e_b\downarrow0$, let the optimal height gap of each book be $G=\max_W B(W)-u\sim g\tau^p$, with $g>0$. Write $a_i$ for the order of the pinned slack $s_i=F_i(1)-u$, using $+\infty$ for an identically zero slack. If exactly three critical pages belong to the terminal group $a_i\ge p$, then $p\le7/2$. If the noncritical eighth page is also terminal, the four-terminal bound strengthens this to $p\le13/4$. The allocation with three total terminals and only two critical terminals requires a separate analysis. [Height gaps and critical directions](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent) · [The rate with four terminal pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

Suppose $7/2<p\le4$. All eight limiting pages are pinned-active. If all eight are critical, the oriented axes positively span three-space. If seven are critical, their oriented axes positively span a plane, and the remaining noncritical page $X$ lies outside the terminal group, since the four-terminal bound would already give a contradiction. Set

$$
 \begin{aligned}
 \mathcal A&=\{i:\ i\text{ critical},\ 1<a_i\le2\},\\
 \mathcal B&=\{i:\ i\text{ critical},\ 2<a_i\le3\},\\
 \mathcal T&=\{i:\ i\text{ critical},\ a_i\ge p\}.
 \end{aligned}
$$

Windows whose left endpoints are just above $1$ or $2$ contain exactly the critical pages in $\mathcal A$ or $\mathcal B$, respectively. Each contains at least two critical pages, and their axes have no common positive open hemisphere. The same holds for $\mathcal T$. A critical pair in a window has opposite limiting axes and must share its line with a higher-order critical page. For a rank-two triple in a window, its plane must contain a higher-order critical line. As before, $I_i$ is the current reference axis and $v=\tau^x$ is the turn angle. The selected pinned maximizing branch on a critical page gives a height surplus over $u$ of at least $s_i+v\alpha_i(I_i\cdot t)-C(v\sqrt{s_i}+v^2)$, with bounded $\alpha_i$. The weak trial and the strong trial on the positive side give lower bounds $c\tau v|I_i\cdot t|-C(s_i+v^2)$ and $cv(I_i\cdot t)-C(s_i+v^2)$, respectively. Whenever these turns take every page above $u+G$, the same endpoint also takes the shared score above the target since $\cos v\to1>u_b$. [Scale windows and turn estimates](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## How can an interval pair clear a higher-order page on its line?

First consider how to include a noncritical page $X$ when the direction $t(\tau)$ is semialgebraic and independent of $x$. Let $g_X(t)$ be the directional derivative for the selected pinned trial. If $v^2,G=o(s_X)$, choose $x$ in the allowed open range away from $x+\operatorname{ord}|g_X(t)|=a_X$. If $v|g_X(t)|=o(s_X)$, the pinned trial retains $s_X-o(s_X)$, including the case of an identically zero derivative. If $s_X=o(v|g_X(t)|)$, the absolute-slope trial gives $cv|g_X(t)|-O(s_X+v\sqrt{s_X}+v^2)\gg G$. Both estimates include axial limits. [Pinned and absolute-slope trials for noncritical pages](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Suppose $\mathcal A$ is a pair and exactly one higher-order critical page $J$ shares its limiting line. Let $b_0>2$ be the minimum order among these higher-order critical pages and take

$$
 1<x<\min(b_0/2,b_0-1,p/2).
$$

On the limiting equator of $\mathcal A$, choose a direction in one of the two normal neighborhoods of $J$, away from the limiting equators of the other higher-order critical pages. Project onto the actual equator of the first $\mathcal A$ page and choose the sign to make the second page's reference linear term nonnegative. This gives a semialgebraic direction independent of $x$. Both $\mathcal A$ pages retain their slack since $v^2=o(s_i)$. The two-branch quadratic estimate near the normals requires only $a_J>2$, which gives $\sqrt{s_J}=o(\tau)$. Since $s_J=o(v^2)$, the gain on $J$ is at least $cv^2-O(s_J+v\sqrt{s_J}+v^3)\gg G$. The other higher-order critical pages have absolute projections bounded below, and $s_i,v^2,G=o(\tau v)$, so the weak trial suffices. [Quadratic gains near the two normals](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

If $X$ exists, choose rational $x$ away from the slope equality. When $v^2=o(s_X)$ one of the preceding two trials applies. When $s_X=O(v^2)$, perturb the direction by $O(v)$ to make $|I_X\cdot t|\ge Dv$ for a sufficiently large fixed $D$. When the projection is small, add a signed multiple of $vI_X$ and normalize. The ordinary trial gives $cDv^2-O(s_X+v^2)>G$. The perturbation costs only $O(v^2)$ on $\mathcal A$ and preserves the normal neighborhood for $J$ and the other projection margins. Thus a unique higher-order page on the first pair's line always gives a common improving turn.

Suppose instead that $\mathcal B$ is a pair and the only higher-order critical page on its limiting line is a terminal $J$, with all other higher-order critical pages also terminal. Take

$$
 2<x<\min(p-1,2p-5).
$$

Then $v^2=o(G)$. In the two-equator estimate for four terminals, take $i$ to be a page of $\mathcal B$ with smaller order $b\le3$. The weak projection thresholds $\lambda,\Lambda$ both have order $p-1-x$, and the protected width $q$ for page $i$ has order $b-x$. Since $3-x<2(p-1-x)$, the ratio $q/(\lambda\Lambda)$ diverges. If the maximum absolute projection onto $I_J$ on the equator of $I_i$ is at least $4\lambda$, a fixed positive length of arc has projection at least $2\lambda$ in absolute value. Otherwise, on the equator of $I_J$, the region $|I_i\cdot t|\le q$ has length at least $4\min(1,q/(4\lambda))$. In either case there is room to avoid the other terminal strips of total length $O(\Lambda)$. Choose the sign to make the other $\mathcal B$ page's reference linear term nonnegative. If the direction starts on the equator of $I_J$, tilt it toward $I_J$ by $O(G/v)$ to clear the target by the strong trial. Both $\mathcal B$ slacks dominate $G$, and the earlier critical pages retain their slacks by the Lipschitz bound. [Projection strips on the two equators](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

To include an arbitrary noncritical $X$, choose a short interval $[x_-,x_+]$ with rational endpoints inside the allowed range. Use sufficiently large fixed multiples of $\tau^{p-1-x_+}$ for $\lambda,\Lambda$, use $q=\eta s_i/\tau^{x_-}$ with small fixed $\eta>0$, and if needed use a positive tilt of a sufficiently large fixed multiple of $\tau^{p-x_+}$. The interval can be short enough that

$$
 b-x_-<2(p-1-x_+),\qquad
 p+x_--x_+>\max_{i\in\mathcal B}a_i.
$$

The first inequality leaves room to avoid the strips. The second makes the height cost of the tilt at most $O(\tau^{p+x_--x_+})$, absorbed by both $\mathcal B$ slacks throughout the interval. The required weak and positive projection bounds hold for every $x\in[x_-,x_+]$. These inequalities are semialgebraic and independent of $x$, so choose the direction, including the final tilt if needed, semialgebraically. Now $s_X\gg G\gg v^2$. Choose a rational $x$ in the interior away from the one slope equality and use the pinned or absolute-slope trial for $X$. This gives a common improving endpoint for an arbitrary noncritical $X$, including an axial limit.

## How are the lines allocated with seven critical pages?

Both $\mathcal A$ and $\mathcal B$ are pairs and account for the four nonterminal critical pages. Their lines occur at higher orders, so $\mathcal T$ spans the critical plane. If the line of $\mathcal B$ occurs only once in $\mathcal T$, the two-equator turn for the second pair gives a contradiction. Otherwise two terminals lie on the line $L$ of $\mathcal B$ and one lies on a different line $M$. Positive spanning forces $\mathcal A$ onto $M$, since otherwise only one oriented axis lies off $L$. The terminal on $M$ is the unique higher-order page on the first pair's line, so the turn near its normals gives a contradiction.

## How are the lines allocated with eight critical pages?

The three axes in $\mathcal T$ have no common positive open hemisphere and therefore have rank at most two. If both windows are pairs and the extra page has $a_i\le1$, the higher-order line conditions put both pairs in $\operatorname{span}\mathcal T$. A single ray outside this at most two-dimensional space cannot positively span three-space together with the axes inside it. The remaining possibilities are a triple in the first window, a triple in the second window, or two pairs and an extra page $R$ of order in $(3,p)$.

In each of these three possibilities $\mathcal T$ has rank two. If it had rank one and $\mathcal A$ were a triple, $\mathcal B$ would lie on the terminal line. A rank-two $\mathcal A$ plane would have to contain that line, while a rank-one $\mathcal A$ would add at most one line. If $\mathcal B$ were a triple, its plane would have to contain the terminal line, or its axes would add only one line. Then $\mathcal A$ would take a line already present at a higher order. If both windows were pairs, $\mathcal B$ would attach to $R$ or to the terminal line and $\mathcal A$ would also attach to a line at a higher order. Every case would give total rank at most two. Write $P=\operatorname{span}\mathcal T$. If a terminal line occurs twice, those two axes are opposite, since otherwise all three terminal axes would have a common positive open hemisphere.

### The first window contains a triple

If $\mathcal B$ lies on a unique terminal line, the two-equator turn suffices. Otherwise $\mathcal B$ lies on the repeated terminal line $L$, and the other terminal line $M$ occurs once. The axes of $\mathcal A$ have rank two. If they were collinear, their line and $L$ would span a space of dimension at most two with only the single terminal ray on $M$ possibly outside it. Let $Q$ be the plane of $\mathcal A$. It must contain a higher-order line. If it contained $L$, at most the single ray on $M$ would lie outside $Q$, so $Q$ contains $M$ and excludes $L$.

Normalize the cross product of two actual axes in $\mathcal A$ with independent limits and choose its sign to make the third page's reference linear term nonnegative. The resulting $t_0$ has nonzero limiting projection onto $L$. Windows with left endpoint approaching $p-1$ must contain both $\mathcal B$ pages, so $b=\min_{i\in\mathcal B}a_i\ge p-1$. Take $3/2<x<\min(b-1,p/2)$. Then $\mathcal A$ retains its slack and the weak trial clears the four pages on $L$. Write $d=\operatorname{ord}|I_M\cdot t_0|$ for the projection order on the terminal page on $M$, using $d=+\infty$ for zero projection. If $d<x-1$, the weak gain on this terminal dominates $v^2$ and $G$. If $d\ge x-1$, reset its projection to $\tau^{x-\epsilon}$ for small $\epsilon>0$. Keep the unit direction of the component in $I_M^\perp$ and give the vector the prescribed projection. The direction changes by $O(\tau^d+\tau^{x-\epsilon})$ and the height cost is $O(\tau^{x+d}+\tau^{2x-\epsilon})=o(\tau^2)$ because $2x-1>2$. The $\mathcal A$ slacks and the projection margins on $L$ survive, and the strong gain on $M$ dominates $v^2$ and $G$.

### The second window contains a triple

At least one limiting axis in $\mathcal B$ lies outside $P$, since otherwise the line condition for $\mathcal A$ would put every axis in $P$. Take the normalized cross product of two actual axes in $\mathcal B$, choosing independent limits when possible. If the limits are collinear, use any pair whose current axes are nonparallel. If all actual axes are parallel, select a common equator direction semialgebraically. Choose the sign to make the remaining page's reference linear term nonnegative. The resulting $t_0$ has limit $t_*$ perpendicular to all three limiting axes in $\mathcal B$. Hence $t_*$ is off the normal line of $P$ and is perpendicular to at most one distinct terminal line.

For every $2<x<p-1$, $\mathcal A$ clears the target by the Lipschitz bound, and $\mathcal B$ retains its slack because $2x>4$ and its orders are at most $3$. Terminal pages with nonzero limiting projections clear by the weak trial. If only one terminal $J$ has zero limiting projection, write $d=\operatorname{ord}|I_J\cdot t_0|$. If $d<p-3$, take $x$ close enough to $2$ that $1+x+d<p$, so its weak gain dominates $G$ and $v^2$. Otherwise $d\ge p-3$. Since $2p-4>3$, take $x$ close enough to $p-1$ that $x+d>3$. Reset the projection onto $I_J$ to $\tau^{p-x-\epsilon}$ for small $\epsilon>0$ with $p-\epsilon>3$ and $p-x-\epsilon>0$. The height cost $O(\tau^{x+d}+\tau^{p-\epsilon})=o(\tau^3)$ is absorbed by the $\mathcal B$ slacks, and the strong gain on $J$ dominates $G$. If every limiting projection is nonzero, the weak trials already suffice.

If two terminal projections vanish in the limit, the two pages lie on the same repeated terminal line $L$. The plane $t_*^\perp$ contains $\mathcal B$ and $L$ and excludes the other terminal line $M$. Positive spanning forces $\mathcal A$ onto $M$, since otherwise there is only one ray outside the plane. There is just one higher-order page on $M$, so the first pair's normal turn gives a contradiction.

### Both windows are pairs and a higher-order page remains

If the line of $\mathcal B$ lies in $P$, the line of $R$ lies outside $P$ and $\mathcal A$ must attach to $R$. Otherwise at most one ray lies outside $P$. Then $R$ is the unique higher-order page on the line of $\mathcal A$, and the normal turn applies. If $\mathcal B$ lies outside $P$, the higher-order line condition places $R$ on the same exterior line $J$. If $\mathcal A$ attaches to a terminal line occurring once, the first pair's normal turn again applies. Attaching to a repeated terminal line $L$ would leave only one ray outside $\operatorname{span}(J,L)$, contradicting positive spanning. If $\mathcal A$ also lies on $J$, both pairs and $R$ give five critical pages on one limiting unoriented line, and the other three pages are critical. The finite endpoint argument on the two latitudes excludes this configuration. [Finite endpoint exclusion for five nearly collinear critical pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

This exhausts the allocations with exactly three critical terminal pages and proves $p\le7/2$. Along each covered arc, $G\ge(g/2)\tau^{7/2}$ for sufficiently small $\tau$. If $R(e)$ is the free radius of the individual book, then

$$
 r(e)-R(e)\sim
 \frac{g\,\sin(e_b)^p}{\sqrt{1-u_b^2}}(e_b-e)^p.
$$

Attainment of $7/2$ remains open. An eight-page arc with $p>7/2$ must have either two terminal pages, both critical, or three terminal pages consisting of an opposite critical pair and a noncritical page. Whether the optimized eight-page exponent exceeds three remains open. [The optimized exponent for eight pages](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)
