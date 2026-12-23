# E.8.1.18.3 Why quartic order requires at least nine pages {#sec-appe-round-k4-quartic-obstruction}

Approach the critical angle $e_b$ from below and write $\delta=e_b-e$. The optimized eight-page radius deficit $r(e)-M_8(e)$ has leading term $a_8\delta^{p_8}$ with $a_8>0$. If $p_8=4$, the pinned slacks force two pairs of opposite pages onto the same limiting line. Testing both poles of that line leaves two latitude circles that the remaining caps cannot cover. Hence $3\le p_8<4$. The explicit nine-page construction attains quartic order, making nine the minimum page count.

## Which pages must share a line at quartic order?

**Manual derivation.** Consider a convergent semialgebraic arc of eight-page books of exact defect $e<e_b$, parametrized by $\tau=\cos e-\cos e_b\downarrow0$. Write $u=\cos r(e)$ for the sharp pinned height and $u_b=u(e_b)$. If $F_i(W)$ is the optimal private height of page $i$ at the shared endpoint $W$, put

$$
 B(W)=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},\qquad
 G=\max_W B(W)-u,\qquad s_i=F_i(1)-u.
$$

Assume $G\sim g\tau^4$ with $g>0$. A positive slack has a Puiseux leading term $s_i\sim b_i\tau^{a_i}$, $b_i>0$. For $s_i\equiv0$ set $a_i=+\infty$. A page is terminal if $a_i\ge4$. Criticality is a property of the *limiting page*. In the pinned reference coordinates of E.8.1.18 it means $U_i\cdot V_i\to-u_b$. Denote the actual oriented reference axis by $I_i(\tau)$ and its limit by $\bar I_i$. A line is unoriented, whereas an axis in a cone or a hemisphere keeps its orientation.

The slack-order windows and small-turn trials leave at most the following two allocations of the **critical** pages. The open semicircle count also rules out the seven-critical allocation. [Exclusion of seven critical limits](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-seven-critical-exclusion)

| Critical limits | Slack order $2$ | Slack order $3$ | Terminal critical pages |
| --- | --- | --- | --- |
| Eight | Four axes forming a positive tetrahedral circuit | An opposite pair on $L$ | An opposite pair on $L$ |
| Seven | Three axes forming a positive triangular circuit in a plane $\Pi$ | An opposite pair on $L\subset\Pi$ | An opposite pair on $L$ |

A positive circuit is a minimal set of axes admitting a linear dependence with strictly positive coefficients. Each selected pinned maximizing branch on the order-$2$ pages is strong. In the seven-critical case the allocation argument treats the exceptional page $N$ at every positive slack order, including $+\infty$. The limiting geometric restrictions of E.8.1.18 still apply. An axial $N$ has $U=V$ parallel to the normal of $\Pi$. A nonaxial $N$ has its axis in $\Pi$ and a strictly negative strong-branch equatorial coefficient in the normal direction. The same section gives two starting facts for this proof. All eight limits are pinned-active, and the critical axes positively span $\mathbb R^3$ in the eight-critical case or $\Pi$ in the seven-critical case. [Pinned height, page axes, and supercubic limits](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## Directional gains and the exceptional page

Use a common endpoint $W=\exp(vt)$ with $t$ a unit imaginary quaternion, $v=\tau^x$, and $\mathcal E=G+v^2$. In what follows a margin $m\gg\mathcal E$ means $m/\mathcal E\to+\infty$. Each critical page has two smooth private fitting branches near the pin. Choose one attaining $F_i(1)$, semialgebraically in $\tau$. Its reference directional derivative is $\gamma_i(I_i\cdot t)$, where $\gamma_i$ is bounded and has a positive limit on the strong branch. The weak branch has coefficient tending to zero. The reference centers are within $O(\sqrt{s_i})$ of the actual centers. The Taylor bound on the chosen branch and the lower bounds from the strong and weak trials give

$$
 \begin{aligned}
 F_i(\exp(vt))-u
 &\ge s_i+v\gamma_i(I_i\cdot t)-C(v\sqrt{s_i}+v^2),\\
 F_i(\exp(vt))-u
 &\ge cv(I_i\cdot t)-C(s_i+v^2) &&(I_i\cdot t\ge0),\\
 F_i(\exp(vt))-u
 &\ge c\tau v|I_i\cdot t|-C(s_i+v^2).
 \end{aligned}
$$

The constants $c>0$ and $C>0$ can be chosen uniformly along a short arc. The first inequality uses the selected branch, while the other two are trial bounds for the private optimum at the same $W$. The private height also loses at most $v$ from its value at the pin, by Lipschitz continuity in the moving centers. [Private fitting branches and their reference derivatives](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

We often take $x=q-\varepsilon$ for $q=2$ or $3$. All turn exponents can be chosen rationally. Fix the semialgebraic direction $t(\tau)$ before taking $\varepsilon>0$ sufficiently small. Pages of fixed order $a_i<q$ retain a positive fraction of their slack by Lipschitz continuity once $x>a_i$. An order-$q$ page retains its slack if the selected branch is weak or if the selected strong branch has nonnegative limiting derivative. Indeed, a negative part tending to zero is $O(\tau^r)$ for some $r>0$, or vanishes identically, by semialgebraicity. With $\varepsilon<r$, its loss is $o(\tau^q)$. Also $v\sqrt{s_i}+v^2=o(s_i)$ since $2x>q$. A page of order $q<a_i<\min(2x,4)$ can retain its slack on its actual equator or with the sign of $t$ chosen to make its actual selected reference derivative nonnegative. A fixed positive limiting projection gives a strong gain of order $v$ for higher-order pages. A fixed nonzero absolute limiting projection gives a weak gain of order $\tau v$ on every page with $a_i\ge q+1$. In each use of these bounds the positive surplus is much larger than $\mathcal E$. When all the pages clear $u+G$, so does the shared cosine $\cos v\to1>u_b$, contradicting the definition of $G$.

Here is how to incorporate $N$ in a turn that already gives all critical pages margins much larger than $\mathcal E$ for an open interval of $x$. Start with a semialgebraic $t(\tau)$ independent of $x$. The powers used to construct it, including any angular perturbations, can be fixed rationally first. The pinned maximizing pair of $N$ gives the selected slope $g_N(t)$. The reflected private pair reverses the transverse components in the two pinned fitting circles and gives slope $\widetilde g_N(t)$. The four pinned center scores of the reflected pair agree with those of the selected pair, and the fifth score changes by $O(s_N)$. Equalizing the first variations by private tangent corrections gives the bounds

$$
 \begin{aligned}
 F_N(\exp(vt))-u
 &\ge s_N+vg_N(t)-C(v\sqrt{s_N}+v^2),\\
 F_N(\exp(vt))-u
 &\ge -Cs_N+v\widetilde g_N(t)-C(v\sqrt{s_N}+v^2),\\
 g_N(t)+\widetilde g_N(t)&=c_1(\tau)I_N\cdot t+O(\sqrt{s_N}).
 \end{aligned}
$$

Here $c_1(\tau)=4HjD_{\mathrm{ref}}/(4+K/j)$ is bounded, with $K=\cos(e/2)$, $H=\sin(e/2)$, $j=u/K$, and $D_{\mathrm{ref}}=\sqrt{(1-U_N\cdot V_N)/2}$. The slope sum follows by adding the center derivatives of the selected and reflected pairs, whose sums in the two fitting circles are parallel to their mean directions. The ordinary trial also gives $cv|I_N\cdot t|-C(s_N+v^2)$ above $u$, uniformly for a noncritical limit, including an axial one. These estimates use the actual pinned maximizing pair and hold even when the axial pinned maximizers form a circle. [Selected and reflected trials, including axial limits](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Together the trials give a lower bound $c'v|g_N(t)|-C'(s_N+v\sqrt{s_N}+v^2)$ above $u$ in the same direction. If $g_N(t)\ge0$ use the selected pair. If $g_N(t)<0$ and $|I_N\cdot t|\ge c_0|g_N(t)|$ for a sufficiently small fixed $c_0>0$, use the ordinary trial. In the remaining case the slope sum gives $\widetilde g_N(t)\ge |g_N(t)|/2-O(\sqrt{s_N})$, so the reflected trial suffices. This choice changes only the private fit of $N$.

If $s_N\gg\mathcal E$, then $v\sqrt{s_N}+v^2=o(s_N)$. The selected slope along the fixed semialgebraic $t(\tau)$ vanishes identically or has a finite order $b$ in absolute value. Choose $x$ inside its open interval so that $x+b\ne a_N$ when $b$ is finite. If $v|g_N|=o(s_N)$, the selected pair retains the slack. If $s_N=o(v|g_N|)$, the absolute-slope bound gives a surplus much larger than $s_N$.

If $s_N=O(\mathcal E)$, use the ordinary trial after an angular perturbation of size $O(\mathcal E/v)$. In every turn where this step is used, $0<x<4$, so $\mathcal E/v\to0$. Fix a constant $K_0$ large enough relative to the bound on $s_N/\mathcal E$. If $|I_N\cdot t|<K_0\mathcal E/v$, add $2K_0(\mathcal E/v)I_N$ with the sign of $I_N\cdot t$, choosing either sign at zero, and normalize to obtain $t'$. The absolute projection is then at least $K_0\mathcal E/v$ for small $\tau$. The ordinary gain dominates its error and $G$ by the choice of $K_0$. Since

$$
 |\exp(vt')-\exp(vt)|=\sin v\,|t'-t|=O(\mathcal E),
$$

the change costs only $O(\mathcal E)$ on each critical page, even if the direction originally lay exactly on its actual equator. The critical margins survive. For a fixed $x$, the Puiseux orders of $s_N$ and $\mathcal E$ put every slack in one of these two regimes. The bounded-ratio regime includes finite leading coefficients at equal orders as well as zero slack. In particular the proof covers $a_N=2,3,4,+\infty$ and all intermediate orders.

## What the open windows force

For generic $1<x<3$, consider the window $(x,x+1)$ of slack orders, with both endpoints avoiding all finite orders. Its critical axes have no common positive open hemisphere. Otherwise take a fixed direction strictly positive on all of them and off all relevant later equators and the equator of $N$ if present. Earlier pages have slack much larger than $v$. Critical pages inside the window gain strongly, since $s_i=o(v)$. Later critical pages gain weakly, since $s_i,v^2,G=o(\tau v)$. The ordinary trial on a noncritical page of order above $x$ has surplus of order $v$. These give a common improving endpoint. For the terminal group, choose $x<4$ above every order below $4$. The earlier pages retain their slacks and the terminal pages all have $s_i,G=o(v)$, so the same open-hemisphere argument applies. Consequently each window and the terminal group have at least two critical members. A pair consists of opposite axes. A triple has rank at most two, because three independent axes admit a vector with projection $1$ on each.

There are two further restrictions for an interval group. The line of an interval pair occurs as a later critical line, and the plane of a rank-two interval triple contains a later critical line. Here later means order $>x+1$. If a pair's line were absent among later critical axes, take a fixed direction in its limiting equator with nonzero projections on all later axes. Project it onto the first member's actual reference equator and sign it for the selected reference derivative on the other member. If a triple's plane contained no later line, use the normalized cross product of the actual axes of two members with independent limits and sign it for the third. These choices are semialgebraic and independent of $x$ while membership is fixed. The selected branches preserve the current slacks since $a_i<x+1<2x$ and $a_i<4$. Earlier pages retain their slacks by Lipschitz continuity. Later critical pages have weak gains $\gg\mathcal E$ from their nonzero limiting projections. The preceding argument inserts $N$ if present and gives a contradiction in both cases. We use these restrictions by transferring an interval line, or a line in an interval plane, to a later critical axis. [Scale windows and equatorial turns](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

No critical order is below $2$. To see this, take a generic $1<x<2$ and choose $y>x+1$ sufficiently close to $x+1$, with $y+1<4$ and endpoints again avoiding finite orders. The windows $(x,x+1)$, $(y,y+1)$, and the terminal group use at least six critical pages. With eight critical pages, if exactly two precede the first window, the six others form three pairs on the same line by backward transfer. The two preceding rays cannot positively span the two-dimensional quotient by that line. Three preceding pages would violate the count. If exactly one precedes the first window, the other seven have one of two forms. With three pairs and a single ungrouped ray, every pair lies in the span of the terminal line and the ungrouped ray by backward transfer. This includes a ray in the gap between the windows. With two pairs and a triple, a terminal triple has rank at most two and both interval pairs transfer into its span. If the triple is an interval group, the later pairs lie on the terminal line. A rank-two interval triple contains that line in its plane, while a collinear triple and that line together have span of dimension at most two. Earlier pairs transfer into the resulting span. Thus in every case the other seven rays have span of dimension at most two, and the single preceding ray cannot positively span the nonzero quotient. With seven critical pages, a single preceding ray leaves exactly three pairs, all on one line. That ray cannot supply both signs in the quotient of the critical plane by the line. These quotient arguments use the fact that projections of a positive spanning set must positively span the quotient. Taking generic $x$ arbitrarily close to $2$ proves the claim.

Define the following sets of **critical pages** by their slack orders.

$$
 \begin{aligned}
 A&=\{a_i=2\}, & J&=\{2<a_i<3\}, & B&=\{a_i=3\},\\
 H&=\{3<a_i<4\}, & D&=B\cup H, & T&=\{a_i\ge4\}.
 \end{aligned}
$$

In set notation $B$ denotes order-$3$ critical pages, while $B(W)$ is the book height. Windows with left endpoints just above $1$, just above $2$, and just below $3$ contain exactly $A$, $J\cup B$, and $D$, respectively, among critical pages. Finiteness of the orders lets us choose each window with untied endpoints. Thus $A,J\cup B,D,T$ each have at least two members and no common positive open hemisphere. An $A$ pair transfers to $J\cup D\cup T$, and a $D$ pair transfers to $T$. A rank-two $D$ triple has a terminal critical line in its plane. The disjoint sets $A,D$ account for at least four pages outside the terminal group, so the total number of terminal pages, including $N$, is at most four. Four total terminals give $p\le3$, excluding that count at quartic order. A terminal slack may be identically zero. [The four-terminal bound](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

In particular, when $J=\varnothing$ the right-of-$2$ window forces $|B|\ge2$. When $|J|=1$ it forces $|B|\ge1$. If $|J|=|B|=1$, their axes are opposite. This distinction will be needed even when $D$ itself is a pair.

## A cone test at order $2$

For a set of oriented axes, its cone consists of all their nonnegative linear combinations. The lineality of a cone $C$ is $C\cap(-C)$, and its dual $C^\vee$ consists of all $t$ with $c\cdot t\ge0$ for $c\in C$. Suppose $J=\varnothing$, and let $C$ be the cone of the limiting $A$ axes whose selected branches are strong. The lineality of $C$ contains the span of a positive circuit of $B$.

Take a unit $t_0\in C^\vee$. Call a $B$ axis cofacial at $t_0$ if it has zero projection on $t_0$. Suppose the cofacial axes contain no positive circuit. Their convex hull then omits zero, so a separating direction $z$ gives all of them strictly positive projections. The component of $z$ in $t_0^\perp$ suffices. If there are cofacial axes, tilt $t_0$ toward this component by $\tau^\eta$ and normalize. Choose $\eta>0$ below the positive drift rates of the actual $B$ axes, so the cofacial projections are at least $c\tau^\eta$. With no cofacial axes, keep $t_0$ for this first step.

Choose rational exponents $0<\eta<\eta'<1/4$, both smaller than every $a_i-3$ for $i\in H$. Within a spherical disk of radius $\tau^{\eta'}$ about the resulting direction, choose a direction with all $H,T$ absolute projections at least $c'\tau^{\eta'}$. This is possible with fixed small $c'>0$. Each strip with a projection of absolute value below $c'\tau^{\eta'}$ costs $O(c'\tau^{2\eta'})$ in area because the tangential gradient near zero is bounded below and the level arcs in the disk have length $O(\tau^{\eta'})$. The disk has area comparable to $\tau^{2\eta'}$, and there are finitely many strips. Polynomial constraints in the spherical coordinates and the rational powers permit a semialgebraic choice. The second perturbation is smaller than the first and preserves the cofacial $B$ projection margins.

Now take $x=2-\varepsilon$ with $\varepsilon>0$ below $\eta$ and the relevant drift rates. The $A$ slacks survive because the limiting selected strong derivatives are nonnegative, the weak coefficients vanish, and $v\tau^\eta=o(\tau^2)$. The noncofacial $B$ pages gain weakly at order $3-\varepsilon$. The cofacial $B$ pages gain strongly at order $2-\varepsilon+\eta<3$. The $H,T$ weak gains have order $3-\varepsilon+\eta'$, strictly below $2x$, $4$, and every $a_i$ in $H$, for all sufficiently small $\varepsilon$. Thus all the critical surpluses are $\gg\mathcal E$, and the exceptional-page argument produces a common improving endpoint if needed. This contradiction shows that the cofacial $B$ axes at every such $t_0$ contain a positive circuit.

The $B$ axes have no common positive open hemisphere, so $B$ contains at least one positive circuit. The finitely many $B$ circuits give a cover of $C^\vee$ by the orthogonal complements of their spans. A convex cone contained in a finite union of linear subspaces lies in one of them. Indeed, its relative interior contains an open subset of its span, while a finite union of proper subspaces of that span has empty interior. Thus for some $B$ circuit of span $S$, $C^\vee\subset S^\perp$, and polarity for the closed finitely generated cone $C$ gives $S\subset C\cap(-C)$. In particular, if $A$ is a pair on a line $M$, the circuit must be an opposite $B$ pair on $M$. The same turn argument works for an individual $t_0\in C^\vee$ when there is one $J$ page with strictly positive limiting projection on $t_0$. Its strong gain has order $x<a_J$ and survives both perturbations.

## Two turn tests at order $3$

**Two terminals and at most one $H$ page.** Suppose $T$ is an opposite pair on $L$ and $D$ has at most one $H$ member. Then $L$ lies in the lineality of the cone of the $D$ axes. To prove this, suppose there is a unit $t_0$ in that cone's dual with nonzero projection on $L$. At $x=3-\varepsilon$, each $B$ page retains its slack. The $H$ page, if present, either has a strictly positive limiting projection and gains strongly, or has zero limiting projection and keeps its slack on its actual equator. In the latter case project $t_0$ onto that equator and normalize. The resulting direction has the same limit, and $\varepsilon$ can be chosen so that $a_H<2x$ and all order-$3$ slacks survive the drift. Earlier pages retain their slacks and both terminals gain weakly. After inserting $N$ if present this contradicts optimality. The dual cone must lie in $L^\perp$, giving the lineality claim by polarity.

**A $D$ pair and three terminals.** Suppose $D$ is a pair on $M$, with at least one $B$ member, and $|T|=3$. Then $T$ contains an opposite pair on $M$. In the absence of such a pair, at most one terminal axis lies on $M$. Indeed, two parallel terminal axes with the same orientation and a third axis other than their opposite would have a common positive open hemisphere.

Take $t_0\in M^\perp$ generic for the transverse terminal axes. Project it onto the actual equator of the $H$ member if present, or of either $D$ member if both belong to $B$. If a sole parallel terminal exists, sign the direction to give its actual axis nonnegative projection and tilt toward that axis by $\tau^\eta$. If there is no parallel terminal, no tilt is needed. Choose a rational $\eta$ and then $x=3-\varepsilon$ so that

$$
 \max(0,\max_{i\in D}a_i-3)<\eta<1,\qquad
 \max_{i\in D}a_i-x<\eta<4-x.
$$

With $\varepsilon$ sufficiently small the projected $D$ page retains its slack before the tilt, and the other order-$3$ slacks survive by the small-drift bound. The tilt costs $O(v\tau^\eta)=o(s_i)$ on $D$. Its positive projection on the sole parallel terminal gives a strong gain of order $x+\eta<4$, also below $2x$ for these $x,\eta$. Every transverse terminal gains weakly from its nonzero limiting projection. All critical margins are $\gg\mathcal E$, and the exceptional-page argument gives the contradiction.

## Seven critical limits

Write tuples in the order $(|A|,|J|,|D|,|T|)$. The minima $(2,0,2,2)$ use six critical pages, leaving one extra. The four placements of that page give the following cases.

**$(2,0,2,3)$.** Here $D=B$ and the order-$2$ cone test puts the opposite $B$ axes on the $A$ line $M$. The three-terminal turn test puts an opposite terminal pair on $M$. Only one critical ray could lie outside $M$, which cannot supply both signs in the quotient of the critical plane by $M$. If $N$ is terminal, the four-total-terminal bound also applies.

**$(2,1,2,2)$.** Transfer puts the $D$ pair and the terminal pair on the same line $L$. If the $A$ line $M$ equals $L$, a lone $J$ ray cannot supply both transverse signs in the critical plane. Otherwise take $t_0\in M^\perp$ with nonzero projection on $L$ and choose its sign for the actual selected reference derivative on $J$. At $x=2-\varepsilon$, $A$ retains its slacks by the small-drift bound. The $J$ page retains its slack because $a_J<3<2x$ and the reference derivative has favorable sign. Both pairs on $L$ gain weakly. This turn uses only $a_i\ge3$ on $D$. In particular the right-of-$2$ window may contain the $J$ page and only one order-$3$ page.

**$(2,0,3,2)$.** The cone test puts an opposite $B$ pair on the $A$ line $M$. If $L=M$ for the terminal pair, the third $D$ ray cannot supply both transverse signs. Otherwise choose $t_0\in M^\perp$ nonorthogonal to $L$, with strictly positive projection on the third $D$ axis if it is transverse to $M$. At $x=3-\varepsilon$ the $B$ pair retains its slacks and the terminals gain weakly. The third $D$ page gains strongly if transverse, retains its order-$3$ slack if parallel and in $B$, or retains its slack after projection onto its actual equator if parallel and in $H$. These margins also accommodate $N$.

**$(3,0,2,2)$.** Here $D=B$, and its two pages are opposite on the terminal line $L$ by transfer. This allocation satisfies the window constraints. A seven-critical limit violates the open semicircle count.

## Eight critical limits with three terminals

Since $A,D$ use at least two pages each, exactly one extra page goes into $A,J,D$. The tuples are $(3,0,2,3)$, $(2,1,2,3)$, and $(2,0,3,3)$.

**$(3,0,2,3)$.** The three-terminal turn test forces an opposite terminal pair on the $D=B$ line $L$. The cone test puts $L$ in $\operatorname{span}(A)$, which has dimension at most two. The lone remaining terminal ray cannot positively span the quotient by $\operatorname{span}(A)$.

**$(2,1,2,3)$.** The $D$ pair has at least one $B$ member. The three-terminal test again puts an opposite terminal pair on its line $L$. Transfer puts the $A$ line on $L$, on the $J$ line, or on the third terminal's line. In the first case only two rays are available in the two-dimensional quotient by $L$. In either other case the axes on $L$ and the line to which $A$ transfers span at most a plane, with just one ray left to fill the nonzero quotient. Full positive span fails.

**$(2,0,3,3)$.** The cone test puts an opposite $B$ pair on the $A$ line $M$. We claim $T$ contains antipodes on $M$. Otherwise at most one terminal lies on $M$. If the third $D$ axis lies on $M$, use the three-terminal turn just proved with the actual equator of that third page if it is in $H$, or of any $D$ page if all three are in $B$. All other $D$ pages have order $3$ and their slacks survive. The same scale inequalities for $\max_{i\in D}a_i$ apply. If the third $D$ axis is transverse, choose $t_0\in M^\perp$ strictly positive on it and generic for the transverse terminals. At $x=3-\varepsilon$, if a parallel terminal exists, tilt toward its actual axis by $\tau^\eta$ with $0<\varepsilon<\eta<1$ and $\eta$ below its drift rate. This gives it positive projection at least $c\tau^\eta$ because its original projection is $O(\tau^r)$ for some $r>\eta$. Both $B$ slacks survive after $\varepsilon$ is taken below their drift rates. The third $D$ page gains strongly and the transverse terminals gain weakly. With no parallel terminal the unperturbed direction suffices. Thus absence of terminal antipodes on $M$ gives a common improving turn. With such antipodes, only the third $D$ and third $T$ rays can project nontrivially to the two-dimensional quotient by $M$. Two rays cannot positively span that quotient.

## Eight critical limits with two terminals

Let $L$ be the opposite terminal line. Distributing the two extra pages among $A,J,D$ beyond $(2,0,2)$ gives six tuples.

**$(4,0,2,2)$.** Here $D=B$ and the pair lies on $L$ by transfer. This allocation satisfies the window constraints. The two-pole test below rules out the two opposite pairs on one axis line.

**$(3,1,2,2)$.** Transfer puts the $D$ pair on $L$. If $L$ lies outside $\operatorname{span}(A)$, take a normal of $\operatorname{span}(A)$ nonorthogonal to $L$ and choose its sign for the selected reference derivative of the $J$ page. At $x=2-\varepsilon$, $A$ retains its slacks by the small-drift bound, $J$ retains its slack by the signed derivative, and $D,T$ gain weakly. If $L$ lies inside $\operatorname{span}(A)$, the lone $J$ ray cannot fill the nonzero quotient.

**$(2,2,2,2)$.** Let $M$ be the $A$ line. The $D$ pair lies on $L$. If $M=L$, the two $J$ rays cannot positively span the two-dimensional quotient. For $M\ne L$, full positive span requires strictly opposite signs of the two $J$ projections in the one-dimensional quotient by $\operatorname{span}(M,L)$. Project the $J$ axes onto $M^\perp$; both projections are nonzero. If their rays are not opposite, there is an open set of directions in $M^\perp$ strictly positive on both. Choose one nonorthogonal to $L$. If the projected rays are opposite, their common line in $M^\perp$ differs from the projection of $L$ by the nonzero quotient projections. Its normal in $M^\perp$ is therefore nonorthogonal to $L$. Project that normal onto the first $J$ page's actual equator and sign the result for the second $J$ page's selected reference derivative. In either case at $x=2-\varepsilon$ the $A$ slacks survive. Both $J$ pages gain strongly in the first case and retain their slacks in the second, while $D,T$ gain weakly.

**$(3,0,3,2)$.** At least two $D$ members belong to $B$, so the first order-$3$ test puts $L$ in the lineality of the $D$ cone. A triple with no common positive open hemisphere is collinear, contains an opposite pair with a transverse third axis, or is a positive planar circuit. In the circuit case the order-$2$ cone test must use the entire triple as its $B$ circuit. Hence $\operatorname{span}(D)\subset\operatorname{span}(A)$, and $L$ lies there too. In the collinear and opposite-pair cases the lineality of the $D$ cone is the opposite line $M$, so $M=L$. The only span of a $B$ circuit is $M$, and the order-$2$ test places $M$ in $\operatorname{span}(A)$. The $D$ group then contributes at most one transverse ray. Since $\operatorname{span}(A)$ has dimension at most two, all alternatives contradict full positive span.

**$(2,0,4,2)$.** The cone test puts an opposite $B$ pair on the $A$ line $M$, so at most two of the remaining $D$ pages are in $H$. If $\operatorname{rank}(D)\le2$ and $L$ lies outside $\operatorname{span}(D)$, choose a normal of $\operatorname{span}(D)$ nonorthogonal to $L$. Project it onto one actual $H$ equator if present and choose its sign for the other $H$ page's selected derivative if there are two. At $x=3-\varepsilon$, the $H$ pages and all $B$ pages retain their slacks and the terminals gain weakly. If $L$ lies inside $\operatorname{span}(D)$, the axes of rank at most two already fail to span three-space. Now suppose $\operatorname{rank}(D)=3$. For $L=M$ only two rays can fill the two-dimensional quotient by $M$. For $L\ne M$ the two $D$ axes beyond the opposite $B$ pair have independent projections on $M^\perp$. Choose a direction there strictly positive on both and nonorthogonal to $L$. At $x=3-\varepsilon$ these two pages gain strongly, the opposite $B$ pair retains its slacks, and the terminals gain weakly.

**$(2,1,3,2)$.** Let $M$ be the $A$ line and $\ell_J$ the line of the $J$ page. If $B$ has just one member, the right-of-$2$ window forces the $J$ axis opposite that $B$ axis. Thus $\ell_J\subset\operatorname{span}(D)$. A rank-two $D$ triple has $L$ in its plane by interval transfer. If $\operatorname{rank}(D)=1$ and $L$ were outside its span, take a normal of $D$ nonorthogonal to $L$, project it onto the first actual $H$ equator, and sign it for the other $H$ page. At $x=3-\varepsilon$, these two pages retain their slacks, as does $B$, and the terminals gain weakly. Therefore $L\subset\operatorname{span}(D)$ in either rank. Transfer then puts $M$ in the same span, whose dimension is at most two.

If $B$ has at least two members, $D$ has at most one $H$ member. The first order-$3$ test puts $L$ in the lineality of the $D$ cone. If $\ell_J=M\subset\operatorname{span}(D)$, every axis lies in $\operatorname{span}(D)$. If $\ell_J=M$ lies outside $\operatorname{span}(D)$, take $t_0\in M^\perp$ generic for $D,T$ and sign it for the selected $J$ derivative. At $x=2-\varepsilon$ the $A,J$ slacks survive and $D,T$ gain weakly. Finally, if $\ell_J\ne M$, choose $t_0\in M^\perp$ strictly positive on $J$ and off every $B$ equator except those of axes on $M$. The $J$ page gains strongly at $x=2-\varepsilon$. The cofacial test with this $t_0$ forces an opposite $B$ pair on $M$, since the cofacial axes are all on $M$ and without antipodes they admit a common positive direction. The $D$ cone then has lineality $M=L$. Only the $J$ ray and the third $D$ ray remain to fill the two-dimensional quotient by $M$, which is impossible.

## The surviving circuits and the optimized exponent

In each allocation allowed by the window and cone tests, $B=D$ is an opposite pair on the terminal line $L$. The order-$2$ cone test puts $L$ in the lineality of the cone of selected strong $A$ axes. The cone of all $A$ axes therefore already equals the cone of all critical axes, since the additional rays belong to $L$. It is the full critical space of dimension $d=3$ or $d=2$, with exactly $d+1$ axes. They have a strictly positive dependence. For example, express the negative of each axis as a nonnegative combination of the axes and sum the resulting relations. Their rank is $d$, so the space of relations is one-dimensional, and the positive relation makes every proper subset linearly independent. Each proper subset thus generates a pointed cone. Since the strong $A$ cone contains a line, every $A$ page must have a selected strong branch. This gives the positive tetrahedral and triangular circuits in the table.

For the optimized gap $\cos M_8(e)-u$, compactness and semialgebraic choice give a minimizing physical book for each sufficiently small $\tau>0$ and a convergent semialgebraic arc of such books after restriction. If $p_8=4$, the open semicircle count excludes the seven-critical allocation. The arc must then have eight critical pages with the four $A$ axes forming the positive tetrahedral circuit above.

## Testing the two poles at a finite angle

We now turn the shared endpoint through a finite angle about a direction near this line. For the cap calculation write $a=-I$. Reversing all four axes preserves the two opposite pairs and their common line.

**Manual derivation with an integer interval check for the constant comparisons.** Consider eight-page books whose defect $e$ approaches the critical value $e_b$ from below and whose normalized centers converge. Write $\tau=\cos e-\cos e_b>0$. Suppose that all eight limiting pages are active at the pinned endpoint and that at least seven meet the critical angle condition. Choose a unit vector $\lambda$ spanning $L$. Suppose four critical pages have oriented cap axes tending to $\lambda,\lambda,-\lambda,-\lambda$ and each of their actual pinned slacks is $o(\tau^2)$. Then the optimal free height of the book is at least $u(e)+c\tau^2$ for some $c>0$ and all sufficiently small $\tau$. The eighth page may be any pinned-active noncritical page, including an axial page, and its slack may tend to zero at any rate.

## Which pages can block a common outer endpoint?

Normalize the shared edge gain to $1$. On each page $P,Q,S,T$ are four unit quaternion centers and $W$ is the quaternion at the second shared vertex. The private height $F(W)$ is the maximum over unit quaternions $y,z$ of the minimum of the five cosines $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$. Set $B(W)=\min(\operatorname{Re}W,F_1(W),\ldots,F_8(W))$ and $G=\max_W B(W)-u$. Put

$$
 k=\cos e,\quad K=\cos(e/2),\quad H=\sin(e/2),\quad
 u=\cos r(e),\quad j=u/K=\sin(r(e)/2),\quad h=\sqrt{1-j^2}.
$$

Here $4u^2+(1+k)u-(1+k)=0$. Subscript $b$ denotes evaluation at $e_b$. A page has pinned slack $s=F(1)-u$ and is pinned-active in the limit when $s\to0$. A common right multiplication puts the limiting centers of such a page in the form $P,Q=K_b\pm H_bU$, $S,T=-K_b\pm H_bV$ for unit imaginary quaternions $U,V$. The four face cosines are at least $k_b$, so $U\cdot V\ge-u_b$. The critical angle condition is $U\cdot V=-u_b$. For $U\ne V$, choose $I,I'$ along $U-V,U+V$, respectively. For $U=V$ take $I'=U$ and any unit $I\perp I'$. Write $a=-I$ for the oriented cap axis. On a critical page the two cap centers $-U,V$ are $h_ba\pm j_bI'$ and have dot product $u_b$. [Pinned equality and the face constraints](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Take $q=159/200$. At $W=\exp(r(e_b)t)$, a page admits a private fit with all five cosines strictly above $u_b$ if the unit direction $t$ satisfies

$$
 g(t)=\max(-t\cdot U,t\cdot V)\le q.
$$

The outer endpoint fit certificate covers the full range $0\le D=\sqrt{(1-U\cdot V)/2}\le h_b$, including the axial case $D=0$. In coordinates $t=-cI+pI'+\xi II'$, the response is $g=Dc+E|p|$, with $E=\sqrt{1-D^2}$. Changing the sign of $p$ exchanges the center pairs and applies an orthogonal reflection. Changing the sign of $\xi$ reflects both pairs and reverses the two centers within each pair. Both operations preserve the five fitting constraints. The four closed cube faces used in the certificate therefore cover all directions, including $c<0$ and the boundary $g=q$. [Strict outer endpoint fit certificate](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

If the sixteen closed caps $\{t:t\cdot(-U)\ge q\}$, $\{t:t\cdot V\ge q\}$ leave a direction uncovered, all eight limiting pages admit strict private fits at that one outer endpoint. Hold the private points fixed in the original frame and shorten the shared turn slightly. The private cosines stay strictly above $u_b$, and the shared cosine also rises strictly above $u_b$. Continuity carries this fixed positive margin to the approaching books. Thus $G\to0$ requires the sixteen caps to cover the sphere.

## Why does each pole need a cap from another page?

At $t_*\in\{\lambda,-\lambda\}$, the two collinear critical pages with axes opposite to $t_*$ have $g=-h_b$. Suppose the other four pages also have $g\le q$ at the pole. These six pages admit strict private fits. The two critical pages whose axes point toward the pole are at contact there. On each of them the two moved pair means in the symmetric half-angle frame both equal $u_bN$, where $N=II'$ on that page.

If the limiting roll directions $I'$ of the two contact pages are parallel, turn $t_*$ through a sufficiently small fixed angle $\theta\ne0$ on the equator of their common roll line. The response $g$ on both pages becomes $h_b\cos\theta$. The smaller moved mean has squared norm

$$
 \frac{1+k_bu_b-\sin e_b\sin r(e_b)\,g}{2}>u_b^2.
$$

The unit direction of each pair mean has cosine equal to the mean norm against each of the two unit centers. The mutual cosine of those two private points tends to $1$ as $\theta\to0$. Hence a sufficiently small fixed angle gives all five private cosines strictly above $u_b$ on both pages and preserves the strict margins on the other six. Shortening the shared turn slightly gives a fixed positive height gain.

If the two roll directions are independent, right-multiply the current centers on each contact page to normalize the first mean direction to $1$. Write $P,Q=A\pm r_1U$, $S,T=Bn\pm r_2V$, with $r_1^2=1-A^2,\ r_2^2=1-B^2$, where $U$ is unit imaginary and $V$ is unit tangent at $n$. The pinned slack estimates give $A,B=K+O(s)$ and $n=-1+O(\sqrt{s})$. Let $V_0$ be the normalized imaginary projection of $V$ and $N$ a unit imaginary normal to $U,V_0$. At the two reference private pairs $j\pm hN,-j\pm hN$ for the centers $K\pm HU,-K\pm HV_0$, the two sums of changes in the four center scores are both $O(s)$. Indeed, their average is $2j(A+B-2K)-jB|1+n|^2=O(s)$. Tangent corrections distribute either sum among all five scores with factor $1/(4+K/j)$ and an $O(s)$ normalization error. The actual pinned height $u+s$ therefore bounds each sum above by $O(s)$, and their average gives the corresponding lower bounds. The difference of the sums is $4hB\,N\cdot n$, so $N\cdot\operatorname{Im}n=O(s)$. [Pinned slack and the signed variation sums](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Set $Z=-Vn^{-1}$. This is a unit imaginary quaternion with $Z=V_0+O(\sqrt{s})$. Since $V=-Zn$, $\operatorname{Re}n=-1+O(s)$ and $U\times Z$ lies within $O(\sqrt{s})$ of the line through $N$, we have

$$
 U\cdot V=-(\operatorname{Re}n)U\cdot Z-(U\times Z)\cdot\operatorname{Im}n
         =U\cdot Z+O(s).
$$

The average of the two cross-pair face cosines satisfies $AB\operatorname{Re}n+r_1r_2U\cdot V\ge k$. This gives $U\cdot Z\ge d_{\min}-Cs$, where $d_{\min}=(k+K^2)/H^2$.

The actual edge quaternions are $QP^{-1}=2A^2-1-2Ar_1U$ and $TS^{-1}=2B^2-1+2Br_2Z$. At $W=\exp(vt)$ the two moved within-pair cosines are

$$
 (2A^2-1)\cos v+2Ar_1\sin v\,U\cdot t,\qquad
 (2B^2-1)\cos v-2Br_2\sin v\,Z\cdot t .
$$

The two contact pages' vectors $U+Z$ converge to nonzero multiples of their independent roll directions. Take the normalized cross product of the two actual vectors and choose the sign tending to $t_*$. On each page the two signed projections $-U\cdot t,Z\cdot t$ are equal and at most

$$
 |(Z-U)/2|\le D_e+Cs,\qquad D_e=\sqrt{(1-d_{\min})/2}.
$$

Using $2A^2-1,2B^2-1=k+O(s)$, $2Ar_1,2Br_2=\sin e+O(s)$, and $v=r(e)$, both squared pair means are at least

$$
 \frac{1+ku-\sin e\sin r(e)\,D_e}{2}-Cs=u^2+B_e^2-Cs.
$$

To evaluate the expression, use the exactly opposed page with $U\cdot V=d_{\min}$ and $t=-I$. Its symmetric-frame means are $uN\pm B_e$, where $E_e=\sqrt{(1+d_{\min})/2}=K/H$ and $B_e=hK-jHD_e$. The identity

$$
 (hE_e-jD_e)(hE_e+jD_e)=(u+d_{\min})/2
$$

has right-hand side zero at $k_b$, and both $u$ and $d_{\min}$ have positive derivatives with respect to $k$ there. Thus $B_e$ has a positive leading coefficient at order $\tau$ and vanishes at the limiting contact. Since $s=o(\tau^2)$, both mean norms are at least $u+c_0\tau^2$. The normalized means realize those norms as the four private center scores, and their mutual cosine tends to $1$. The other six pages retain fixed positive margins. Hold the private points fixed in the original frame and shorten the angle by $\eta\tau^2$ for a sufficiently small fixed $\eta>0$. Each private score changes by at most $\eta\tau^2$, and the shared score increases by $\eta\sin r(e_b)\tau^2+o(\tau^2)$.

Consequently, along a sequence with $G=o(\tau^2)$, for each pole $t_*$ some cap center $v$ from the other four pages satisfies $v\cdot t_*>q$. The two poles require distinct centers.

## Can the remaining caps cover both latitude circles?

Put $L$ along the vertical axis. Use the two circles at heights $t_z=\pm\ell$, where $\ell=1/4$ and $R=\sqrt{1-\ell^2}$. All eight cap centers from the four collinear critical pages have heights $\pm h_b$. Their support on either circle is at most $h_b\ell+j_bR<q$. A cap centered at any height $z$ with $|z|\ge q$ has support at most $q\ell+R\sqrt{1-q^2}<q$, because $\ell x+R\sqrt{1-x^2}$ decreases for $q\le x\le1$. The two caps required by the pole test have such heights. At most six caps remain to cover the two circles.

A cap with center at height $z$ and longitude $\phi$ cuts each circle in a closed interval centered at $\phi$, with halfwidth

$$
 w_\pm=\arccos\frac{q\mp\ell z}{R\sqrt{1-z^2}}.
$$

The intersection is empty when the ratio is greater than $1$ or $|z|=1$. An empty interval contributes zero length. The numerator is positive and the ratio has minimum $\sqrt{(q^2-\ell^2)/(1-\ell^2)}$ as $z$ varies. Thus each halfwidth is less than $0.68$ radians. When both intervals exist, concavity of $\arccos$ on $[0,1]$ gives $w_++w_-\le2\arccos(q/R)<1.22$. The same bound on the sum holds when just one interval exists.

Covering the two circles requires total halfwidth at least $2\pi$. Five caps give at most $5(1.22)<2\pi$, so six are required. Take an inclusion-minimal interval cover of each circle. If two of the twelve possible cap and circle incidences are missing, the total is less than $5(1.22)$ when both are missing for the same cap, or less than $4(1.22)+2(0.68)=6.24$ when they are missing for two different caps. Both are below $2\pi$. At most one incidence is missing.

In a minimal circle cover, two intervals with the same center can be replaced by the longer one. The longitude gap between consecutive centers is at most the sum of their halfwidths. Otherwise pick a point in the gap outside both intervals. Lift the circle to the real line and choose the lift of an interval covering this point. Its center lies to the left of the left neighbor or to the right of the right neighbor. It then contains the entire interval at that neighbor, contradicting minimality.

In the six-center cyclic order, a gap whose endpoints both occur in the other circle's cover is bounded by the smaller of the two sums of halfwidths. The average of those sums is less than $1.22$. If one center is omitted on the other circle, the two gaps beside it form a single gap in the five-center order and have combined length less than $2(0.68)$. The four other gaps would each be less than $1.22$, making the circumference less than $6.24<2\pi$. Therefore all six centers occur in both covers, and every gap in the common cyclic order is less than $1.22$.

## Why does a complete critical pair prevent the two covers?

At least three of the four other pages are critical and at most two of their caps are absent from the two covers. So both caps of at least one critical page occur in the covers. Call their centers $v_1,v_2$, with $v_1\cdot v_2=u_b$. Each cap must reach the circle opposite the sign of its own center height. Thus

$$
 q\le-\ell|z|+R\sqrt{1-z^2},
 \qquad |z|\le-\ell q+R\sqrt{1-q^2}<Z_0,\qquad Z_0=0.389 .
$$

The smaller longitude separation $\Delta\in[0,\pi]$ of the centers satisfies

$$
 \cos\Delta=\frac{u_b-z_1z_2}{\sqrt{(1-z_1^2)(1-z_2^2)}}
 \ \ge\ \frac{u_b-Z_0^2}{1-Z_0^2}>\cos(1.4).
$$

Here the numerator is positive, the denominator is at most $1-z_1z_2$, and $(u_b-x)/(1-x)$ decreases with $x$. Hence $\Delta<1.4$. If the two centers were nonconsecutive, the complement of the shorter longitude arc would contain at most four gaps, so $\Delta>2\pi-4(1.22)>1.4$. They are therefore consecutive, and their two intervals must overlap on each latitude circle.

The intersection of their caps is contained in the cap centered at $(v_1+v_2)/(2h_b)$ of height $q/h_b$. Its chord diameter is at most $2\sqrt{1-q^2/h_b^2}<1/2$ because $q^2>(15/16)h_b^2$. Points on the two different latitude circles are separated by at least $1/2$. The same pair of caps therefore cannot overlap on both circles, which contradicts the required cover.

The strict comparisons above use a rational bracket for $2u_b^3-5u_b^2-2u_b+1=0$, outward-rounded square roots, upper bounds from the alternating cosine series, and $\pi>3.14$. In particular $2(3.14)-4(1.22)=1.4$, so the longitude comparison needs no numerical evaluation of an inverse cosine. Run the check from the experiment repository root. [Integer interval check](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --quartic-obstruction

If the lower limit of $G/\tau^2$ were zero, a subsequence would have $G=o(\tau^2)$. It would retain the given limits and the four slack estimates, producing the contradiction above. This proves $G\ge c\tau^2$.

## Why is nine the minimum?

In both slack allocations the four collinear pages have slack $o(\tau^2)$. The finite-angle endpoint gives $G\ge c\tau^2$, contradicting $G\sim g\tau^4$. Semialgebraic choice would supply such a physical arc if the optimized exponent were four. Thus eight pages have a strictly smaller exponent. Repeating a page preserves the free radius and defect, so every smaller page count is also excluded. The nine-page construction attains quartic order. Whether eight pages can beat cubic order and the value of their optimized leading coefficient remain open. [The nine-page quartic construction](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent) The early-axis constraint at lower slack orders further gives $p_8\le11/3$. [The quantitative bound for eight pages](appendix-e-s08-s01-s18-s06-eight-page-upper-gap.md#sec-appe-round-k4-eight-page-upper-gap)
