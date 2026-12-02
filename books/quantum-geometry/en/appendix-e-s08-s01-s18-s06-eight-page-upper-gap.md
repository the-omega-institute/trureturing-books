# E.8.1.18.6 How fast can eight pages approach the pinned radius? {#sec-appe-round-k4-eight-page-upper-gap}

**Manual derivation.** Consider a semialgebraic arc of physical eight-page books of defect exactly $e$ with convergent normalized centers. Put $\tau=\cos e-\cos e_b\downarrow0$, $u=\cos r(e)$, and $u_b=\cos r(e_b)$. Suppose the optimal height gap is $G=\max_W B(W)-u\sim g\tau^p$, with $g>0$. Page $i$ has pinned slack $s_i=F_i(1)-u$ of order $a_i=\operatorname{ord}_\tau s_i$, with $+\infty$ for identically zero slack. A page is critical when its limiting reference vectors satisfy $U\cdot V=-u_b$. If $p>7/2$, all eight limiting pages are critical, and their slack orders fall into three groups.

$$
 \begin{aligned}
 A&=\{i:p-2\le a_i\le2\}, & |A|&=3,\\
 D&=\{i:p-1\le a_i<p\}, & |D|&=3,\\
 T&=\{i:p\le a_i\le+\infty\}, & |T|&=2.
 \end{aligned}
$$

The two oriented limiting axes in $T$ are opposite and define a line $L$. The limiting axes of each triple have rank at most two, and the axes of $D$ together with $L$ also have rank at most two. Every physical arc under these hypotheses satisfies $p\le11/3$. Consequently the optimized eight-page radius deficit has leading term $a_8(e_b-e)^{p_8}$, with $a_8>0$ and $3\le p_8\le11/3$.

## Which turns raise the height of the whole book?

Fix the first shared endpoint at $1$ and put the second at $W=\exp(vt)$, where $t$ is a unit imaginary quaternion and $v=\tau^x$. The private vertices can be chosen independently on each page, and all pages use the same $W$. The book has height $B(W)=\min(\operatorname{Re}W,F_1(W),\ldots,F_8(W))$. If every page exceeds $u+G$, the shared cosine $\cos v\to1>u_b$ exceeds the target too, contradicting optimality. Write $I_i$ for the current reference axis and $I_i^*$ for its limit. At the same $W$, the surplus of a critical page over $u$ has each of the following lower bounds. The constants $c,C>0$ are uniform along a sufficiently short arc, and $\gamma_i$ is the bounded signed coefficient of the selected pinned maximizing branch at its reference page.

$$
 \begin{aligned}
 &s_i+v\gamma_i I_i\cdot t-C(v\sqrt{s_i}+v^2),\\
 &c\tau v|I_i\cdot t|-C(s_i+v^2),\\
 &cv I_i\cdot t-C(s_i+v^2) \qquad (I_i\cdot t\ge0).
 \end{aligned}
$$

A turn can also cost a page at most $v$ in height. Changing $t$ to $t'$ at fixed angle costs at most $\sin v\,|t'-t|$. If a critical page $C$ has $a_C>2$, there is a further lower bound $c_Cv^2-O(s_C+v\sqrt{s_C}+v^3)$ in neighborhoods of its two opposite limiting roll normals $N_C$ and $-N_C$, which are perpendicular to $I_C^*$. The estimate uses $\sqrt{s_C}=o(\tau)$. The two pinned branch heights are $u+O(s_C)$, their reference derivative coefficients have opposite signs, and both quadratic coefficients have a positive lower bound in the two neighborhoods. Choose the branch according to the sign of the current axis projection. This gives a positive quadratic margin when $s_C=o(v^2)$. [Scale windows and physical fitting trials](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent) · [Quadratic gains near both normals](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

With seven critical limits, include the sole noncritical page $X$ as follows. Put $\mathcal E=G+v^2$. Write $f\gg h$ for $h=o(f)$. If $s_X\gg\mathcal E$, use the pinned and absolute-slope trials in the chosen direction. When $t(\tau)$ is semialgebraic and independent of $x$ over an open range, choose $x$ away from $x+\operatorname{ord}_\tau|g_X(t)|=a_X$, where $g_X(t)$ is the selected slope. If $v|g_X(t)|=o(s_X)$, the selected trial retains the slack, including the case of identically zero slope. If $s_X=o(v|g_X(t)|)$, the absolute-slope trial gives a larger margin. If $s_X=O(\mathcal E)$, change the direction by $O(\mathcal E/v)$ to achieve $|I_X\cdot t|\ge K\mathcal E/v$. A sufficiently large fixed $K$ makes the ordinary bound $cv|I_X\cdot t|-C(s_X+v^2)$ exceed $G$. This also covers axial limits and zero slack. Critical margins much larger than $\mathcal E$ absorb the $O(\mathcal E)$ loss. For a page using the quadratic bound, choose a direction in the interior of its normal neighborhoods and apply the bound again after perturbing. [Selected and reflected noncritical trials](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

In any spherical disk of radius $\rho\to0$, one can choose a direction with absolute projection at least $c_0\rho$ on each of finitely many unit axes, with a uniform $c_0>0$. Near zero, each projection has spherical gradient bounded away from zero, and its level circles have arcs of length $O(\rho)$ in the disk. Each excluded strip therefore takes up area $O(c_0\rho^2)$, an arbitrarily small fraction of the disk for small fixed $c_0$. One can use chordal radii and rational powers of $\tau$ to choose the direction semialgebraically.

## Why does an exponent above $7/2$ require three, three, and two pages?

For a physical arc with $p>3$, the open semicircle count at a finite endpoint excludes a seven-critical limit. The scale argument below also treats that case directly to identify the slack orders controlled by each window. [Exclusion of seven critical limits](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-seven-critical-exclusion)

The existing uniform bound gives $G\ge \cos M_8(e)-u\gtrsim\tau^4$, so $p\le4$. Suppose $p>7/2$ and put $q=p-2$ and $r=p-1$. All eight limiting pages are active at the pin. With seven critical limits their oriented axes positively span a plane. With eight they positively span three-space. In a window $(x,x+1)$ with $1<x<r$ and endpoints avoiding the finite $a_i$, the critical axes have no common positive open hemisphere. The same holds for the critical axes in the terminal group, so each group has at least two critical pages. If a group has exactly two, their oriented limiting axes are opposite. An interval pair's axis line must recur on a later critical page. The plane of a rank-two interval triple must contain a later critical line. Here later means $a_i>x+1$. [Limits and the axis constraints from scale windows](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Two disjoint windows account for at least four critical pages, leaving at most four total terminal pages. The bounds for four total terminals and for three critical terminals leave exactly two critical terminals. Their opposite limiting axes define $L$. [The bound for four terminal pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal) · [The bound for three critical terminal pages](appendix-e-s08-s01-s18-s05-three-critical-terminal.md#sec-appe-round-k4-three-critical-terminal)

If a critical order were below $q$, choose two windows $(x,x+1)$ and $(y,y+1)$ with $1<x<q$, with $x$ above that order, and with $x+1<y<r$. Let $\ell$ count the critical pages before $x$. With seven critical limits, $\ell=1$ and both windows and the critical terminal group are pairs. The interval pairs take their lines from later pages, so both lie on $L$. One remaining oriented axis cannot positively span the quotient of the critical plane by $L$. With eight critical limits and $\ell=2$, the same three pairs lie on $L$, and two rays cannot positively span the two-dimensional quotient. With eight and $\ell=1$, process the windows and ungrouped axes in descending order, starting from the terminal pair. The other seven critical pages consist of three pairs and one ungrouped axis, or two pairs and a triple. An interval pair takes a line already present. The single extra axis or a collinear triple adds at most one dimension. A rank-two triple adds at most one dimension because its plane contains a later line. Hence all seven span at most two dimensions, and one earlier ray cannot positively span the nonzero quotient. Any larger $\ell$ violates the count. Thus every critical order is at least $q$.

Partition the critical nonterminals into $A,J,D$ with orders in $[q,2]$, $(2,r)$, $[r,p)$, respectively. Windows just above $1$ and just below $r$ contain exactly $A$ and $D$, respectively, so each has at least two pages. If $D$ were a pair its line would recur in $T$. This would give two opposite pairs on $L$, all with slack $o(\tau^2)$. A finite-angle turn at the poles of that line gives $G\ge c\tau^2$, contradicting $p>7/2$. Thus $|D|\ge3$. With seven critical limits, $(|A|,|J|,|D|)=(2,0,3)$. With eight, the possibilities are $(2,0,4)$, $(2,1,3)$, and $(3,0,3)$. When $|D|=3$, the space $P=\operatorname{span}(\{I_i^*:i\in D\}\cup L)$ has dimension at most two. If $D$ spans a plane, the window's line constraint places $L$ in that plane. If $D$ is collinear, adjoining $L$ gives at most a plane. [The finite-angle test for two collinear opposite pairs](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

### How can the later axes drift when the first group is a pair?

Suppose $A$ is a pair with limiting line $M$. At least one later critical page shares $M$. Three such pages would give five collinear critical limits, excluded by the finite-angle covering condition on two latitudes. If just one later page $C$ shares $M$, let $b_0$ be the least order among the other later critical pages and choose

$$
 1<x<\min(a_C/2,b_0-1,p/2).
$$

On the unit circle in $M^\perp$, choose a direction inside a normal neighborhood of $C$ and off the other later limiting equators. Project it onto the first $A$ page's actual equator, normalize, and sign it to make the second $A$ page's selected linear term nonnegative. Both opposite normal neighborhoods are available. The $A$ pages retain their slack since $v^2=o(\tau^2)$. Page $C$ has a quadratic margin much larger than $G$, and the other later pages gain weakly at scale $\tau v$. If $X$ is present, use the noncritical estimate to choose $x$ or perturb the direction by $O(v)$. This perturbation keeps $C$ in its normal neighborhood, preserving its margin of order $v^2$. All pages then exceed the target at one endpoint. There must therefore be exactly two later critical pages $C_1,C_2$ on $M$. [The exclusion of five nearly collinear critical pages](appendix-e-s08-s01-s18-s01-four-terminal.md#both-interval-pairs-share-a-limiting-line)

In allocation $(2,1,3)$, if $M\subset P$, at most the single axis in $J$ lies outside $P$, precluding positive spanning of three-space. If $M$ lies outside $P$, only $J$ can recur on $M$, contradicting the required two later pages on that line. Thus $J$ is empty whenever the first group is a pair, and all later critical orders are at least $r$.

Put $q_0=\min(a_{C_1},a_{C_2},p)$. If $q_0>3$, take rational $x,k$ such that

$$
 \frac32<x<\min(q_0/2,p-2,p/2),\qquad 2-x<k<x-1.
$$

Choose a direction in $M^\perp$ off the other later limiting equators. Project it onto the first $A$ page's actual equator and sign it for the second selected branch. In a disk of radius $\tau^k$ around it, choose a direction with absolute projections at least $c_0\tau^k$ on both $C_1,C_2$. The additional cost to $A$ is $O(v\tau^k)=o(\tau^2)$. The weak gain scale $\tau v\tau^k$ on the two collinear pages dominates $v^2$, which in turn dominates their slacks and $G$. On the other later pages the absolute projections are bounded below, and $x<p-2$ ensures $\tau v\gg s_i,v^2,G$. Fix $k$ and the direction while varying $x$ in a short open interval to handle $X$ if present. Thus $q_0\le3$. If $M=L$, the two later pages on $M$ would be $T$, giving $q_0=p>3$. Hence $M\ne L$, and $C_1,C_2$ both belong to $D$. Relabel so that $a=a_{C_2}=\min(a_{C_1},a_{C_2})$, giving $r\le a\le3$.

Use the same actual axes at both turn scales. Put $\beta=|I_{C_1}\times I_{C_2}|$ and $d=\operatorname{ord}_\tau\beta$, with $d=+\infty$ for identically parallel axes.

**Earlier turn.** If $d<a/2-1$, take $1+d<x<a/2$. At least one axis $I_{C_i}$ has a projection of length at least $\beta/4$ onto the first $A$ page's actual equator. Indeed, temporarily orient both axes toward the first $A$ axis. Their distances to that axis are at most twice their respective equatorial projection lengths, and their separation bounds $\beta$ from above. Call the other page $C_j$. In the limiting equator, choose two independent unit directions inside a normal neighborhood of $C_j$ and off all other later limiting equators. Their normalized projections onto the first $A$ page's actual equator form a uniformly nondegenerate basis. At least one projected direction has absolute projection $\gtrsim\beta$ on $I_{C_i}$. Choose that direction and sign it for the second $A$ page's selected branch. Page $C_i$ gains weakly at scale $\tau v\beta\gg v^2$. Page $C_j$ has a positive quadratic margin, since $2x<a$ makes both slacks $o(v^2)$. The other later pages gain weakly with $\tau v\gg s_i,v^2,G$, and both $A$ slacks survive. The direction can be chosen independently of $x$. If $X$ is present, the required $O(v)$ perturbation preserves the projection onto $I_{C_i}$ since $v=o(\beta)$, and keeps $C_j$ in its normal neighborhood. All pages exceed the target, so

$$
 d\ge a/2-1.
$$

**Later turn.** If $d>a-r$, take $2<x<r$ with $x+d>a$. For $d=+\infty$, any $2<x<r$ works. On the actual equator of $C_1$, one has $|I_{C_2}\cdot t|\le\beta$. Page $C_1$ has zero reference linear term, while page $C_2$ loses at most $O(v\beta)=o(s_{C_2})$. Since $2x>p$, the Taylor errors are $o(s_i)$ on both $D$ pages, and both slacks dominate $G$. The Lipschitz bound protects $A$. If $D$ has three pages, choose a direction in $M^\perp$ strictly positive on the third $D$ axis and with nonzero projection onto $L$, and project it onto the actual equator of $C_1$. The third page gains strongly at scale $v$, and the terminal pair gains weakly with $\tau v\gg G$. The direction is independent of $x$, and all critical margins dominate $\mathcal E\sim G$, so $X$ can be included.

If $D$ has four pages, its other two axes lie off $M$. If $D$ has rank three, their projections into $M^\perp$ are independent. Choose a direction strictly positive on both and with nonzero projection onto $L$, and project it onto the actual equator of $C_1$. If $D$ has rank two, positive spanning puts $L$ outside its plane. Normalize the cross product of the actual axis of $C_1$ and one transverse $D$ axis, and sign it for the other transverse page's selected branch. Both transverse pages retain their slacks, and the terminal pair has nonzero limiting projections. In either case the common endpoint improves the book. Thus

$$
 d\le a-r=a-p+1.
$$

These bounds concern the same pair and the same smaller slack order $a$. Together they give $p\le2+a/2\le7/2$. All allocations with a first pair are excluded. The remaining eight critical pages have $(|A|,|J|,|D|,|T|)=(3,0,3,2)$. Both $A$ and $D$ have rank at most two since neither has a common positive open hemisphere.

## The early projections and the common endpoint

Put the actual oriented unit reference axes $I_i$ of the three early pages in the rows of $S(\tau)$. For a unit turn direction $t$, the entries of $St$ are the three projections along that same direction. The smallest singular value $\sigma=\min_{\|t\|=1}\|St\|$ measures how small those projections can be made simultaneously. In a minimizing direction each projection has absolute value at most $\sigma$, so the linear terms of all three pinned branches can be controlled together.

Consider any convergent semialgebraic arc of physical eight-page books of defect exactly $e$. Set $\tau=\cos e-\cos e_b\downarrow0$ and $u=\cos r(e)$, and suppose the height gap satisfies $G\sim g\tau^p$ with $g>0$. Assume $11/3<p\le4$, using the general upper bound for the second inequality. Write

$$
 q=p-2,\qquad r_0=p-1=q+1,\qquad
 \varepsilon=4-p=2-q,\qquad b=\frac{p-3}{2}=\frac{q-1}{2}.
$$

The strict inequality $p>11/3$ gives $\varepsilon<b$, and $\varepsilon\ge0$. By the three–three–two classification, the three early pages $\mathcal A$ have slack orders $q\le a_i\le2$, the three middle pages $\mathcal D$ have orders $r_0\le a_i<p$, and the two terminal pages $\mathcal T$ have slacks $O(G)$. Here $a_i=\operatorname{ord}_\tau s_i$ for $s_i=F_i(1)-u$, with order $+\infty$ for a slack that vanishes identically. All eight limits are critical and their oriented axes positively span three-space. A generic unit window immediately to the right of $2$ shows that at least two middle orders are at most $3$. The limiting middle axes have no common positive open hemisphere and have rank at most two. The terminal axes have opposite limits on the line $L$. If the middle axes have rank two, their plane contains $L$ by window transfer. At rank one their line and $L$ span at most two dimensions. The five-axis obstruction used in the classification excludes five critical pages on one limiting line, so the middle axes and $L$ together span a plane $P$.

For a unit imaginary quaternion $t$ and angle $v>0$, the one physical endpoint shared by every page is $W=\exp(vt)$. Each page can fit its private vertices independently, with optimal height $F_i(W)$, and the shared edge has height $\operatorname{Re}W=\cos v$. Thus

$$
 G=\max_W\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\}-u.
$$

The three lower bounds for $F_i(\exp(vt))-u$ on a critical page are

$$
 \begin{aligned}
 &s_i+v\gamma_i(I_i\cdot t)-C(v\sqrt{s_i}+v^2),\\
 &c\tau v|I_i\cdot t|-C(s_i+v^2),\\
 &cv(I_i\cdot t)-C(s_i+v^2)\qquad\text{if }I_i\cdot t\ge0.
 \end{aligned}
$$

The first uses a branch attaining the actual pinned optimum and has bounded signed reference coefficient $\gamma_i$. The other two are the weak trial and the strong trial on the positive side. The constants $c,C>0$ are uniform for the eight pages after shortening the arc. The Lipschitz estimate also gives $F_i(\exp(vt))\ge F_i(1)-v$. Whenever a single $W$ takes all private heights above $u+G$ with $v\to0$, it takes the shared edge above the same target, since $u+G\to u_b<1$ and $\cos v\to1$. This contradicts the definition of $G$. [Shared-edge height and critical-page turn estimates](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## How the smallest singular value protects the early slacks

We first show $\sigma=O(\tau^b)$. This holds if $\sigma$ vanishes identically. Otherwise $\sigma>0$ on a shorter arc and has order $d=\operatorname{ord}_\tau\sigma\ge0$. Suppose $d<b$ and set

$$
 z=\frac{S^{-1}\mathbf 1}{\|S^{-1}\mathbf 1\|},
 \qquad \mathbf 1=(1,1,1)^{\mathsf T},
 \qquad m=\frac1{\|S^{-1}\mathbf 1\|}\ge\frac{\sigma}{\sqrt3}.
$$

At $z$ the three early projections are exactly equal to $m>0$. In the disk on the unit sphere with center $z$ and chordal radius $\sigma/10$, each projection changes by at most $\sigma/10$. All three therefore stay positive and between fixed positive multiples of $m$.

The disk also contains a direction that avoids the five middle and terminal equatorial strips. In a disk of chordal radius $\rho\le1/10$, the strip $|I\cdot t|<\eta\rho$ for a unit axis $I$ has area $O(\eta\rho^2)$, uniformly in the axis and the center. If the strip meets the disk, the projection on $I$ is near zero at the center and its tangential gradient is bounded away from zero. In local coordinates along the gradient the strip has width $O(\eta\rho)$ and transverse length $O(\rho)$. The disk has area at least a fixed positive multiple of $\rho^2$. A sufficiently small fixed $\eta>0$ leaves room outside all five strips, including when some coincide. Here $\sigma\le1$, since the three squared singular values sum to the squared norms of the three unit rows, which sum to $3$. Choose $t(\tau)$ semialgebraically in the disk with all five absolute projections at least $c_0\sigma$ for some fixed $c_0>0$. This choice is independent of the angle exponent.

Take rational $1+d<x<q-d$, avoiding the finitely many equalities $x+\operatorname{ord}_\tau m=a_i$ for early pages, and put $v=\tau^x$. The interval is nonempty because $2d<2b=q-1$. For the middle and terminal pages the weak gain is at least a positive multiple of $\tau^{1+x+d}$, and

$$
 1+x+d<2x,\qquad 1+x+d<r_0<p.
$$

It therefore dominates $v^2$, their slacks and $G$. On an early page, $\operatorname{ord}_\tau m\le d<x$, so $x+\operatorname{ord}_\tau m<2x<2q\le p$. If $s_i=o(vm)$, the positive projection yields a strong gain of order $vm$ that dominates $s_i,v^2,G$. If $vm=o(s_i)$, the pinned branch has signed loss $o(s_i)$, and its errors are $o(s_i)$ because $2x>2\ge a_i$. The retained slack dominates $G$ because $a_i\le2<p$. Excluding equality of orders makes the two comparisons exhaustive. This gives a common improving endpoint and proves $\sigma=O(\tau^b)$.

Choose a unit right singular vector $n(\tau)$ semialgebraically by minimizing $\|Sn\|$ on the unit sphere. The choice is available even if the minimum is attained on a space of dimension greater than one. Each early page has $|I_i\cdot n|\le\sigma$. On a shorter arc $n$ has a limit $n_*$ orthogonal to all limiting early axes. If $n_*$ were perpendicular to $P$, all eight limiting axes would lie in $n_*^\perp$, contradicting positive spanning in three-space. Thus $n_*^\perp\cap P$ is a line.

Fix rational $k,x$ with

$$
 \varepsilon<k<b,\qquad \max(2-k,1+k)<x<q.
$$

The intervals are nonempty because $k>\varepsilon=2-q$ and $k<b=(q-1)/2$. These strict inequalities give

$$
 x+k>2,\qquad x+b>x+k,\qquad k<x,\qquad
 x+k<r_0,\qquad 1+x+k<2x<p,\qquad 1+x<r_0.
$$

Here $x+k<r_0$ uses $k<b\le1/2<1$, and $2x<p$ uses $x<q\le p/2$. At $v=\tau^x$, a unit direction within $O(\tau^k)$ of either $n$ or $-n$ has early projections $O(\tau^b+\tau^k)$. The signed loss in the pinned estimate is $o(s_i)$ because $x+b>x+k>2\ge a_i$. The errors $v\sqrt{s_i}$ and $v^2$ are likewise $o(s_i)$ because $2x>2\ge a_i$. All three early pages thus retain $s_i-o(s_i)\gg G$ with either sign.

## When the terminal projections vanish in the limit

Let $\lambda$ be a unit vector on $L$. If $n_*\cdot\lambda=0$, then $n_*^\perp\cap P=L$. At most one limiting middle axis lies on $L$. Three there would give five critical axes on that line together with the terminals. If exactly two are there with the same orientation, start with a vector perpendicular to $L$ that is positive on the transverse middle axis. Adding a small positive component along the common ray gives the three middle axes a common positive open hemisphere. If the two axes are opposite, they and the terminals form two opposite pairs on one limiting line. Their four slacks are $o(\tau^2)$ since $r_0>2$ and $p>2$. The finite-angle bound for two opposite pairs gives $G\ge c\tau^2$, contrary to $p>11/3$. [Finite-angle trial for two opposite pairs](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

If there is a middle page $C$ on $L$ in the limit, choose the sign of $n$ so that $I_C\cdot n\ge0$ and normalize $n+\tau^k I_C$. Its projection on $I_C$ is at least $\tau^k/(1+\tau^k)$. In the disk of chordal radius $\tau^k/8$ about that direction, the projection on $I_C$ stays at least $\tau^k/3$ for small $\tau$. If there is no such $C$, center the disk at $n$. Avoiding the two terminal strips gives a single direction in the disk with both absolute terminal projections at least $c_1\tau^k$ for some fixed $c_1>0$. Each transverse middle axis lies in $P$ in the limit and off $L$, so each of its absolute projections is bounded away from zero.

The transverse middle pages gain weakly at exponent $1+x<\min(r_0,2x)$. Page $C$, when present, gains strongly at exponent $x+k<\min(r_0,2x)$. The terminal pages gain weakly at exponent $1+x+k<\min(2x,p)$. These gains dominate the respective slacks, the quadratic errors and $G$. The direction is still within $O(\tau^k)$ of a sign of $n$, so the early pages retain their slacks. The estimates hold for each drifting terminal axis, and the common endpoint gives a contradiction.

## When the terminal projections stay nonzero

If $n_*\cdot\lambda\ne0$, let $d_i=\operatorname{ord}_\tau |I_i\cdot n|$ for each middle page, with order $+\infty$ for an identically zero projection. For every pair of distinct middle pages $i,j$,

$$
 \min(d_i,d_j)\le\min(a_i,a_j)-r_0. \qquad (1)
$$

To prove this, relabel so $a_i\le a_j$, and set $d'=\min(d_i,d_j)$. If (1) fails, then $d'>a_i-r_0\ge0$. Project $n$ onto the actual equator of $I_j$ and normalize. The movement is $O(|I_j\cdot n|)$, so the new absolute projection on $I_i$ is still $O(\tau^{d'})$, or remains zero if both original projections vanish identically. Choose the sign to make the reference linear term on the third middle page's selected branch nonnegative. Take a separate rational $y$ with

$$
 2<y<r_0,\qquad y+d'>a_i.
$$

Such a $y$ exists because $r_0>2$ and $d'>a_i-r_0$. For $d'=+\infty$ the second condition is automatic. At $v=\tau^y$, page $i$ has signed loss $o(s_i)$, page $j$ has zero reference linear term, and the third page has a favorable sign. For every middle page $h$, $2y>4\ge p>a_h$, so its Taylor errors are $o(s_h)$ and its slack dominates $G$. The early pages retain their slacks by the Lipschitz bound since $y>2\ge a_h$ on those pages. The terminal absolute projections are bounded away from zero. Their weak gain dominates $G+v^2$ because $1+y<p$ and $1+y<2y$. This common improving endpoint proves (1).

Choose a middle page $C$ of maximal $d_C$. For each of the other two middle pages, (1) gives

$$
 d_i\le\min(a_i,a_C)-r_0\le a_i-r_0,\qquad
 d_i\le3-r_0=\varepsilon .
$$

The second bound holds because at least two of the three middle orders are at most $3$, so each pair contains a page of order at most $3$. Return to the fixed $k,x$. Choose a sign of $n$ with $I_C\cdot n\ge0$ and normalize $n+\tau^k I_C$ to obtain $t$. Page $C$ has a positive projection at least $\tau^k/(1+\tau^k)$ and gains strongly at exponent $x+k<\min(2x,r_0)$. Each other middle page retains its absolute projection order $d_i$ because the direction moves by $O(\tau^k)$ and $k>\varepsilon\ge d_i$. Its weak gain satisfies the strict comparisons

$$
 1+x+d_i\le1+x+\varepsilon<1+x+k<2x,\qquad
 1+x+d_i<r_0+d_i\le a_i<p.
$$

The terminal absolute projections remain bounded away from zero and their weak exponent satisfies $1+x<\min(p,2x)$. The three early pages retain their slacks within the $O(\tau^k)$ perturbation. The same physical endpoint now clears $u+G$ on every page and on the shared edge, giving the final contradiction.

Every convergent physical semialgebraic arc under consideration therefore has $p\le11/3$. In the exact-defect optimization, a larger radius corresponds to a smaller cosine, so $G_{\mathrm{opt}}=\cos M_8(e)-u$ minimizes the height gap over the books of defect exactly $e$. The exact-defect constraints give a compact set of unit centers and the minimum is attained at every parameter. Semialgebraic choice gives a bounded optimizing arc that converges after restriction. The eight-page cubic construction gives $r(e)-M_8(e)\le C\delta^3$, where $\delta=e_b-e$. Strict subcritical improvement gives $G_{\mathrm{opt}}>0$, and the cubic bound forces it to tend to zero. Its leading Puiseux coefficient is positive, and

$$
 \tau\sim\sin(e_b)\delta,\qquad
 r(e)-M_8(e)\sim\frac{G_{\mathrm{opt}}}{\sqrt{1-u_b^2}} .
$$

Thus the same optimized exponent $p_8$ governs the leading terms of the height gap and radius deficit. The cubic construction implies $p_8\ge3$, and the common-endpoint argument implies $p_8\le11/3$. There are $c,C,\delta_0>0$ such that for all $0<\delta<\delta_0$,

$$
 3\le p_8\le\frac{11}{3},\qquad
 c\delta^{11/3}\le r(e)-M_8(e)\le C\delta^3 .
$$

The existence of a physical arc of exponent $11/3$, or of any physical arc of exponent strictly above $3$, remains open. [Exact-defect optimization and the eight-page cubic construction](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)
