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

Consider any convergent semialgebraic arc of physical eight-page books of defect exactly $e$. Set $\tau=\cos e-\cos e_b\downarrow0$ and $u=\cos r(e)$, and suppose the height gap satisfies $G\sim g\tau^p$ with $g>0$. Assume $11/3\le p\le4$, using the general upper bound for the second inequality. Write

$$
 q=p-2,\qquad r_0=p-1=q+1,\qquad
 \varepsilon=4-p=2-q,\qquad b=\frac{p-3}{2}=\frac{q-1}{2}.
$$

Here $0\le\varepsilon\le b$, with $\varepsilon=b$ exactly at $p=11/3$. By the three–three–two classification, the three early pages $\mathcal A$ have slack orders $q\le a_i\le2$, the three middle pages $\mathcal D$ have orders $r_0\le a_i<p$, and the two terminal pages $\mathcal T$ have slacks $O(G)$. Here $a_i=\operatorname{ord}_\tau s_i$ for $s_i=F_i(1)-u$, with order $+\infty$ for a slack that vanishes identically. All eight limits are critical and their oriented axes positively span three-space. A generic unit window immediately to the right of $2$ shows that at least two middle orders are at most $3$. The limiting middle axes have no common positive open hemisphere and have rank at most two. The terminal axes have opposite limits on the line $L$. If the middle axes have rank two, their plane contains $L$ by window transfer. At rank one their line and $L$ span at most two dimensions. The five-axis obstruction used in the classification excludes five critical pages on one limiting line, so the middle axes and $L$ together span a plane $P$.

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

If $S$ is singular throughout a sufficiently short arc, then $\sigma=0$. Otherwise shorten the arc so that $S$ is invertible, and define

$$
 z=\frac{S^{-1}\mathbf 1}{\|S^{-1}\mathbf 1\|},\qquad
 \mathbf 1=(1,1,1)^{\mathsf T},\qquad
 m=\frac1{\|S^{-1}\mathbf 1\|}\ge\frac{\sigma}{\sqrt3}.
$$

The three projections at $z$ equal $m>0$. In the spherical disk of chordal radius $m/10$ about $z$, each remains between $9m/10$ and $11m/10$. By strip avoidance, choose a direction in this disk with all five later absolute projections at least $c_0m$ for a fixed $c_0>0$.

Suppose $d=\operatorname{ord}_\tau m<b$. Choose $1+d<x<q-d$ with $x+d\ne a_i$ for every early page, and set $v=\tau^x$. Since $1+x+d<\min(2x,r_0)$, the five later weak gains dominate their slacks, the quadratic errors and $G$. An early page with $x+d<a_i$ gains strongly at order $\tau^{x+d}$, with $x+d<2x<p$. An early page with $x+d>a_i$ retains its slack by the pinned Taylor bound, since $2x>2\ge a_i$ and $a_i<p$. The common endpoint gives a contradiction, so $m=O(\tau^b)$ and $\sigma=O(\tau^b)$.

For the strict upper bound, now assume $p>11/3$, so that $\varepsilon<b$.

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

## What would equality at $11/3$ require?

**Manual derivation.** Suppose a convergent semialgebraic arc of physical eight-page books of defect exactly $e$ satisfies $G\sim g\tau^{11/3}$ with $g>0$. The optimizing arc above would satisfy this hypothesis if $p_8=11/3$. In the three–three–two classification, $q=5/3$, $r_0=8/3$ and $b=1/3$. Put $w_i=\tau^2/s_i$ for $i\in A$ and $S_w=\operatorname{diag}(w_i)S$. Equality requires

$$
 a_i=\frac83\quad(i\in D),\qquad
 a_i=2\quad(i\in A),\qquad
 \sigma_{\min}(S),\ \sigma_{\min}(S_w)=\Theta(\tau^{1/3}).
$$

The limiting oriented axes in each triple form a strictly positive rank-two circuit. In each triple, every pair is independent and the three axes have a linear relation with all coefficients positive. For sufficiently small $\tau$, the strong branch is the unique pinned maximizer on every early page, and the reference angle parameter on every middle page satisfies $U_i\cdot V_i+u=\Theta(\tau)$.

The positive-disk estimate above gives $m=O(\tau^b)$ on every invertible arc and $\sigma_{\min}(S)=O(\tau^b)$ in either case.

Write $\sigma_w=\sigma_{\min}(S_w)$ and let $d_w=\operatorname{ord}_\tau\sigma_w$, with $d_w=+\infty$ if $\sigma_w$ vanishes identically. Suppose $d_w>b$, and choose a minimizing unit direction $n$ semialgebraically. On a shorter arc it has a limit $n_*$. The early projections satisfy $|I_i\cdot n|\le \sigma_w/w_i=o(1)$ since $a_i\ge q$. Thus $n_*$ is perpendicular to the limiting early axes and has a nonzero projection onto $P$ by three-dimensional positive spanning. Let $\lambda$ be a unit vector spanning $L$. Choose

$$
 b<k<\min(d_w,1/2),\qquad \max(2-k,1+k)<x<q.
$$

At $v=\tau^x$, the early linear losses within $O(\tau^k)$ of either sign of $n$ are $O(v\sigma_w/w_i+v\tau^k)=o(s_i)$. When $\sigma_w=0$ the first term vanishes. Otherwise the first term divided by $s_i$ is $O(\tau^{x+d_w-2})$. The Taylor errors are also $o(s_i)$. The two terminal-projection tests above apply. If the limiting projection vanishes, the finite-angle exclusions allow at most one middle page on $L$. Give it a favorable direction and avoid both terminal strips. If the limiting projection is nonzero, (1) bounds the two middle projection orders outside the page chosen for a strong gain by $\min(a_i-r_0,b)$. The comparisons in both tests are strict with $k>b$, giving another common improving endpoint. Since $w_i=O(1)$, $\sigma_{\min}(S_w)\le O(1)\sigma_{\min}(S)$. The semialgebraic orders and these bounds give the stated $\Theta(\tau^b)$ estimates for both singular values and for $m$.

Write $B_i=|I_j\times I_\ell|$ for the other two early rows and $B=\max_{i\in A}B_i$. Column $i$ of $S^{-1}$ has length $B_i/|\det S|$, and the corresponding column of $S_w^{-1}$ divides this length by $w_i$. Comparing the two inverse norms gives $B_i=O(w_iB)$. The triangle inequality for $|I_j\times I_\ell|=\|I_j I_j^{\mathsf T}-I_\ell I_\ell^{\mathsf T}\|_{\mathrm{op}}$ makes at least two $B_i$ comparable to $B$. Their weights are bounded below, so at most one early slack can have order less than $2$. If $a_i<2$, then $w_i\to0$ and the other two limiting early axes are collinear.

Some middle page $C$ of order $r_0$ must satisfy $|I_C\cdot z|=O(\tau^b)$. Otherwise, in the positive disk of radius $\sigma_{\min}(S)/10$ about $z$, every middle page of order $r_0$ retains a projection of order less than $b$. Strip avoidance gives all other later pages absolute projections at least a constant times $\tau^b$. Taking $x$ just above $1+b$ makes the weak gains dominate the respective slacks and errors, while the early pages clear by the positive-disk test. Since $Sz=m\mathbf1$, the limit $z_*$ is perpendicular to the limiting early axes. Its projection onto $P$ is nonzero because all eight limiting axes span three-space. If $z_*$ is perpendicular to $L$, the zero-projection line in $P$ is $L$, and the finite-angle exclusions allow at most one middle page there. If $z_*$ has a nonzero projection onto $L$, the common-endpoint test proving (1) also applies to $z$, since it protects the early pages by the Lipschitz bound alone. Pairing $C$ with either other middle page forces that page's projection to have order zero. Thus $C$ is the unique middle page with $I_C^*\cdot z_*=0$.

In fact $-I_C\cdot z=\Theta(\tau^b)$. If $I_C\cdot z\ge-\sigma_{\min}(S)/40$ along a sequence tending to zero, shift the center by $(\sigma_{\min}(S)/20)I_C$, normalize, and use a disk of radius $\sigma_{\min}(S)/100$. Early projections stay positive and $C$ gets a positive projection of order $\tau^b$. Avoid the terminal strips and take $x$ just above $1+b$. A strong gain on $C$ and weak gains on the other later pages again give a common improving endpoint. A second test rules out a middle slack order above $r_0$. If one exists, take $x$ just above $q$. Both signs of $z$ and their $O(\tau^b)$ neighborhoods protect the early slacks because $x+b>2$. Sign $z$ for the sole possible other middle page of order $r_0$, then tilt toward $I_C$ to give $C$ a positive projection of order $\tau^b$. Use strong gains on the order-$r_0$ pages and weak gains on the higher-order middle pages. After avoiding the two terminal strips, the terminal weak exponent $1+x+b$ is below $2x$ and $p$. This common endpoint would improve the book, so all three middle orders equal $8/3$.

To determine the limiting middle axes, choose any middle pair $i,j$. In the common displacement $X=vt$, use the ellipsoid $X^{\mathsf T}Q_{ij}X\le\eta^2$, where

$$
 Q_{ij}=\tau^{-4}\mathrm{Id}+\frac{I_i I_i^{\mathsf T}}{s_i^2}+\frac{I_j I_j^{\mathsf T}}{s_j^2}.
$$

For small fixed $\eta>0$, the ellipsoid protects the selected pair and the early slacks. Choose the sign of $X$ for the selected linear term on the third middle page. In the ball obtained by rescaling the ellipsoid, avoiding two strips gives both terminal projections a fixed fraction of their respective ellipsoid supports. For this fixed middle pair, $\min_{T\in\mathcal T}h_T\le K_0 G/\tau$ for some fixed $K_0$ and all sufficiently small $\tau$, where $h_T=(I_T^{\mathsf T}Q_{ij}^{-1}I_T)^{1/2}$. Indeed, if both supports exceeded $K_0G/\tau$, strip avoidance would give simultaneous terminal weak gains above $G$ for large enough $K_0$, since $s_T=O(G)$ and $v^2=O(\tau^4)=o(G)$. By semialgebraicity one fixed terminal realizes the minimum on a sufficiently short arc, so its support is $O(\tau^{8/3})$. Its square $h_T^2$ is the minimum of $s_i^2c_i^2+s_j^2c_j^2+\tau^4\|E\|^2$ over $I_T=c_iI_i+c_jI_j+E$. Since $s_i,s_j=\Theta(\tau^{8/3})$, this gives

$$
 I_T=c_iI_i+c_jI_j+E,\qquad
 |c_i|+|c_j|=O(1),\qquad \|E\|=O(\tau^{2/3}).
$$

The terminal may depend on the pair. If the pair has collinear limits, the bounded coefficients force their line to be $L$. Equally oriented axes would give the middle triple an open positive hemisphere or put five critical pages on $L$. Opposite axes would give two opposite pairs on $L$ with slacks $o(\tau^2)$. The earlier exclusions rule out these cases. The limiting middle axes are therefore pairwise independent. They lie in $P$ and have no common positive open hemisphere, so they form a strictly positive rank-two circuit. [Finite-angle trial for two collinear opposite pairs](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

The same middle page $C$ constrains the early triple. Put $\nu=\tau^{1/3}$, so $m/\nu\to m_0>0$ and $-I_C\cdot z/\nu\to c_0>0$. The other two middle pages have nonzero projections of opposite signs on $z_*$ by the positive relation among the middle axes. Let $H_i^{\mathrm w}(W)$ be the actual weak branch height and $\gamma_i^{\mathrm w}$ its reference derivative coefficient along $I_i$. Write $d_i=U_i\cdot V_i$ and set $H=\sin(e/2)$, $K=\cos(e/2)$, $j=u/K$, and $h=\sqrt{1-j^2}$. The reference derivative formula and face constraints give

$$
 \gamma_i^{\mathrm w}
 =-\frac{H(d_i+u)}{(4+K/j)(hE_i+jD_i)},\qquad
 d_i+u\ge c\tau-C\sqrt{s_i},
$$

where $D_i=\sqrt{(1-d_i)/2}$ and $E_i=\sqrt{(1+d_i)/2}$. The factor multiplying $-(d_i+u)$ is bounded above and below by positive constants. Thus $\gamma_i^{\mathrm w}\to0$ on every critical page. Put $b_i=H_i^{\mathrm w}(1)-u$. The signed pin bound gives $|b_i|=O(s_i)$, and the actual derivative differs from the reference derivative by $O(\sqrt{s_i})$. Hence

$$
 H_i^{\mathrm w}(\exp(vt))-u
 =b_i+v\gamma_i^{\mathrm w}(I_i\cdot t)+O(v\sqrt{s_i}+v^2).
$$

The remainder is uniform over all unit directions $t$. [Reference derivatives and actual branches](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent) · [The signed pin bound](appendix-e-s08-s01-s18-s04-signed-pin.md#sec-appe-round-k4-signed-pin)

Select a pinned maximizing branch semialgebraically on each early page, allowing either choice at a tie. Let $\mathcal K$ be the closed convex cone generated by the limiting oriented axes of early pages of order $2$ whose selected branch is strong. Suppose $-I_C^*\notin\mathcal K$. Cone separation gives a fixed vector $\xi$ with $I_i^*\cdot\xi\ge0$ on every generator and $I_C^*\cdot\xi>0$. For a sufficiently large fixed $R$, normalize $z+R\nu\xi$ to obtain the disk center. At this center the actual early projections divided by $\nu$ tend to $m_0+R I_i^*\cdot\xi$, and the corresponding limit for $C$ is $-c_0+R I_C^*\cdot\xi$. In a disk of radius $\eta\nu$ for sufficiently small fixed $\eta>0$, the early pages generating the cone and page $C$ have positive projections bounded below by a constant times $\nu$. All early absolute projections are $O(\nu)$. Avoiding two terminal equatorial strips in the same disk gives both actual terminal absolute projections at least $c'\nu$.

Take $v=\tau^x$ with $4/3<x<5/3$ sufficiently close to $5/3$. For each early page with $a_i<2$, take $x+1/3>a_i$, so a linear loss $O(v\nu)$ on its selected branch is $o(s_i)$. For each order-$2$ early page with a selected weak branch, $\gamma_i^{\mathrm w}$ either vanishes identically or has positive Puiseux order, so $x$ can also ensure $v\nu|\gamma_i^{\mathrm w}|=o(s_i)$. The Taylor errors are $o(s_i)$ for both sets of pages. The remaining early pages and $C$ gain strongly at exponent $x+1/3<2$. The other two middle pages gain weakly at exponent $1+x<\min(8/3,2x)$, and both terminal pages gain weakly at exponent $1+x+1/3<\min(11/3,2x)$. All eight pages would clear $u+G$ at the same $W=\exp(vt)$. The shared cosine tends to $1>u_b$ and clears the target too, contradicting the optimal height. Thus $-I_C^*\in\mathcal K$.

If the early limits had rank one, their line would then lie in $P$, putting all eight axes in $P$. Hence the early limits have rank two. If one early order were less than $2$, the cofactor bound would make the two order-$2$ limiting axes collinear, and the cone inclusion would put their line in $P$. At most one early ray would have nonzero image in $\mathbb R^3/P$. A single ray cannot positively span this one-dimensional quotient, whereas the eight limiting axes positively span three-space. All three early orders therefore equal $2$.

Now suppose $I_C^*\notin\mathcal K$. Separate with a vector $\xi$ that is again nonnegative on the generators and satisfies $I_C^*\cdot\xi<0$. Normalize $z+R\nu\xi$ as before. For all sufficiently large $R$, the constants $m_0+R I_i^*\cdot\xi$ have absolute values at least $m_0/2$, and those on the generators are positive. Fix $0<\eta<m_0/8$. For each sufficiently large fixed $R$ and sufficiently small $\tau$, the disk of radius $\eta\nu$ preserves these signs and margins of order $\nu$. It also gives $I_C\cdot t\le-cR\nu$ with $c>0$ independent of $R$. The strip argument gives both terminal absolute projections at least $c'\nu$ with $c'$ independent of the disk center and $R$.

Set $v=\alpha\tau^{4/3}$. First fix $\alpha>0$ small enough that the two terminal weak gains, bounded below by a constant times $\alpha\tau^{8/3}$ before errors, dominate the quadratic error $O(\alpha^2\tau^{8/3})$. Their slacks are $O(G)=o(\tau^{8/3})$. Each positively projected early page clears the target by a strong gain at order $5/3$. A negatively projected early page has a selected weak branch. Since $\sqrt{s_i}=\Theta(\tau)$ there, the face bound gives $\gamma_i^{\mathrm w}\le C\tau$. The possible linear loss is at most $O_R(v\tau\nu)$, and the Taylor error $O(v\sqrt{s_i}+v^2)$ still leaves total loss $o(s_i)$. Both transverse middle weak gains have order $7/3$ and dominate their slacks and quadratic errors.

On $C$, $\sqrt{s_C}=\Theta(\tau^{4/3})=o(\tau)$, so $\gamma_C^{\mathrm w}\le-c_1\tau$. The actual weak branch exceeds $u$ by at least

$$
 \big(c_2R\alpha-C_0-C_1\alpha-C_2\alpha^2\big)\tau^{8/3},
$$

where the constants are independent of $R$. The three subtracted terms bound the pinned offset, the derivative difference from the reference branch, and the quadratic remainder. With $\alpha$ fixed, choose a sufficiently large fixed $R$ and then take $\tau$ small. All eight pages would clear the target at one endpoint. Thus $I_C^*\in\mathcal K$.

If two limiting early axes had the same orientation, the independent third axis would give the three a common positive open hemisphere, excluded by the scale window. If two were opposite, their line would be the only line contained in the cone of all three early axes. It would contain $I_C^*$ and thus lie in $P$, again leaving only one ray with nonzero image in $\mathbb R^3/P$. Hence all three pairs are independent. Rank two and the absence of a common positive open hemisphere give a nonzero nonnegative dependence, and pairwise independence forces all three coefficients to be positive. Positive spanning of the eight axes makes the two limiting planes distinct, so their intersection is $\mathbb R I_C^*$. Every proper subset generates a cone containing no line, while $\mathcal K$ contains both signs of $I_C^*$. All three selected maximizers must therefore be strong. If a weak branch tied along a sequence tending to zero, semialgebraicity would make it tie throughout a short arc. Selecting that weak branch there would contradict the cone inclusions. The strong branch on every early page is therefore the unique pinned maximizer.

The same endpoint estimates bound the middle angle parameters. On every middle page, $|b_i|=O(\tau^{8/3})$ and $-\gamma_i^{\mathrm w}\ge c\tau$. For either transverse middle page $i$, take the sign of $z$ that makes its limiting projection negative. The other transverse page keeps a positive projection. An $O(\nu)$ tilt toward the actual axis $I_C$ makes the projection of $C$ positive by at least a constant times $\nu$. Avoid both terminal strips in a small disk there. At $v=\alpha\tau^{5/3}$, a sufficiently small fixed $\alpha>0$ preserves the early slacks against linear losses $O(\alpha\tau^2)$. The other two middle pages gain strongly, and the terminal weak gains are bounded below at order $3$, which dominates both the $O(\tau^{10/3})$ quadratic error and $G$. These seven pages clear $u+G$, so the weak branch on page $i$ must satisfy

$$
 b_i+c\alpha\tau^{5/3}(-\gamma_i^{\mathrm w})\le O(\tau^3).
$$

This gives $-\gamma_i^{\mathrm w}=O(\tau)$ and $b_i=-\Theta(\tau^{8/3})$ on both transverse pages.

For $C$, keep the sign of $z$ and use a small disk of radius $\eta\nu$ where the early projections stay positive and $I_C\cdot t\le-c\nu$. Avoid both terminal strips and take $v=\alpha\tau^{4/3}$ with $\alpha>0$ fixed small enough that the terminal weak gains dominate the quadratic error. The early pages, the two transverse middle pages, and the terminals clear the target. Hence

$$
 b_C+c\alpha\tau^{5/3}(-\gamma_C^{\mathrm w})
 \le G+O\big((\alpha+\alpha^2)\tau^{8/3}\big).
$$

The actual derivative error and the quadratic remainder are both $O(\tau^{8/3})$ here. With $|b_C|=O(\tau^{8/3})$, this gives $-\gamma_C^{\mathrm w}=O(\tau)$. The reference derivative formula then yields $d_i+u=\Theta(\tau)$ on all three middle pages.

The projection conditions can coexist at the level of oriented axes and slacks. Normalize the rows below and assign slacks $\tau^2$ and $\tau^{8/3}$ to the early and middle groups, respectively.

$$
 \begin{array}{c|ccc}
 A&(-1,0,\nu)&(3/5,4/5,\nu)&(3/5,-4/5,\nu)\\
 D&(1,0,-4\nu)&(-1,0,1)&(-1,0,-1)
 \end{array}
$$

Here $z=e_z$, and the two early matrices coincide and have smallest singular value $\Theta(\nu)$. The sole middle projection tending to zero is $-4\nu/\sqrt{1+16\nu^2}$. Both limiting triples are strictly positive rank-two circuits. Every actual middle pair spans the plane $y=0$, so the terminal pages can have zero slacks and axes either $\pm e_x$ or $\pm e_z$, where $e_x,e_z$ are coordinate unit vectors. The example specifies only axes and slacks. Whether the physical quaternion fit admits exponent $11/3$, or any exponent strictly above $3$, remains open. [Exact-defect optimization and the eight-page cubic construction](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Even when both limiting triples form positive circuits, a book attaining the critical radius can have a cubic lower bound throughout its neighborhood. One explicit book has exactly three maximizing shared endpoints, and moving six of its pages gives the matching cubic upper bound. [The sharp rate near the double-triangle book](appendix-e-s08-s01-s18-s07-double-triangle.md#sec-appe-round-k4-double-triangle)

An exact-defect eight-page family attains the eleven-thirds exponent on the closed cap around the pinned endpoint. A single finite turn outside the cap gives a positive lower bound on its full height gap. [The closed-cap construction](appendix-e-s08-s01-s18-s08-local-eight-exponent.md#local-eight-page-exponent)
