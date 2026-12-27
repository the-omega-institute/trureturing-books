# E.8.1.18.1 The rate with four terminal pages {#sec-appe-round-k4-four-terminal}

**Manual derivation.** Consider any semialgebraic arc of physical eight-page books of exact defect $e$, with convergent normalized page centers. Put $\tau=\cos e-\cos e_b\downarrow0$, $u=\cos r(e)$, $u_b=\cos r(e_b)$, and let the optimal height gap of the individual book be

$$
 G=\max_W B(W)-u\sim g\tau^p,\qquad
 B(W)=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},\qquad g>0,\quad p>0 .
$$

The pinned slack of page $i$ is $s_i=F_i(1)-u$. Write $a_i$ for its Puiseux order, with $+\infty$ for an identically zero slack. The terminal group consists exactly of pages with $a_i\ge p$, equivalently $s_i=O(G)$.

With exactly four terminal pages the greatest possible exponent is $3$, attained by the shifted eight-page construction. More generally, if physical eight-page books have height gaps $G=o(\tau^3)$, every accumulation point of their normalized centers consists of eight critical pages. The deficit of the free radius from the pinned radius has the same exponent because $\tau\sim\sin(e_b)(e_b-e)$ and the derivative of $\arccos$ at $u_b$ is finite and nonzero. [Height gaps and slack orders](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## Strict private fitting at a finite turn {#four-terminal-outer-fit}

First consider $p>3$. The necessary-limit argument of E.8.1.18 gives eight pinned-active limiting pages, at least seven of them critical. If a common endpoint and private points at the limiting book give every score strictly above $u_b$, continuity gives a fixed positive margin on the nearby arc. This contradicts $u+G\to u_b$.

Right-multiply each active limiting page so that its centers are $K_b\pm H_bU$ and $-K_b\pm H_bV$, where $U,V$ are unit imaginary quaternions and $U\cdot V\ge-u_b$. Right-multiply its private points by the same unit quaternion. Scores are unchanged, and right multiplication commutes with left multiplication by the common endpoint $W$, so all pages still use one common $W$. Write $h=\sqrt{(1+u_b)/2}$ and $j=\sqrt{(1-u_b)/2}$. For a nonaxial page let $I$ and $I'$ be the unit directions of $U-V$ and $U+V$, respectively, so $a=-I$ and $b_{\rm roll}=I'$. The two cap centers are

$$
 -U,V=D a\pm E b_{\rm roll},\qquad
 D^2=\frac{1-U\cdot V}{2},\qquad E^2=1-D^2,\qquad D,E\ge0 .
$$

For a critical page, $D=h$ and $E=j$. The strong branch gains linearly where $I\cdot t>0$. For an axial page, $D=0$, take $b_{\rm roll}=U=V$ and any unit $a$ perpendicular to it.

Set $q=159/200$. If a unit direction $t$ has both cap projections at most $q$ on one page, the outer-endpoint certificate gives five private cosines strictly above $u_b$ at $W=\exp(r(e_b)t)$. The certificate includes equality at $q$ and axial pages. If one $t$ satisfies this for all eight pages, restore the private points and keep them fixed while shortening the common turn slightly. Every private score remains strictly above $u_b$, and the shared score also becomes strictly larger than $u_b$, which is the excluded common improvement. Therefore the **open caps** $c\cdot t>q$ centered at the sixteen cap centers must cover the unit sphere. [Strict outer endpoint fit certificate](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

## The two interval groups and the terminal lines

Suppose there are exactly four terminal pages and $p>3$. The general bound in E.8.1.18 gives $p\le4$. For sufficiently small positive $\varepsilon$, choose the separated unit intervals $(1+\varepsilon,2+\varepsilon)$ and $(2+2\varepsilon,3+2\varepsilon)$, with endpoints avoiding the finite slack orders. Each interval requires at least two critical pages. Only four pages remain outside the terminal group, so each interval contains a critical pair, and these pairs account for every page of order below $p$. Letting $\varepsilon$ tend to zero, denote the pairs by $\mathcal A$ and $\mathcal B$, respectively. Their slack orders satisfy

$$
 \begin{gathered}
 1<a_i\le2\quad(i\in\mathcal A),\qquad 2<a_i\le3\quad(i\in\mathcal B),\\
 b=\min_{i\in\mathcal B}a_i .
 \end{gathered}
$$

Unit intervals with left endpoint $x$ approaching $p-1$ within $2<x<p-1$ exclude the first pair and must therefore contain both members of the second. It follows that $b\ge p-1$.

The two oriented limiting axes of each pair are opposite and define one unoriented line. By the equatorial turn argument in E.8.1.18, the limiting line of each interval pair must occur among the critical pages of higher order. Starting with the second pair and proceeding backwards, both interval-pair lines occur among the critical terminal pages.

All eight limiting pages have zero pinned slack, and at least seven are critical. If eight are critical, their oriented axes positively span three-space. If seven are critical, their axes positively span a plane, and the remaining noncritical page belongs to the terminal group and may have an axial limit. The interval pairs add no dimensions to the span of the critical terminal axes, so the latter span three-space or a plane, respectively.

If all eight limiting pages are critical, each interval-pair line can occur only once in the terminal group. Indeed, if two terminal pages lie on the same interval-pair line, the rank-three terminal group requires the other two terminal axes together with this line to span three-space. If both interval pairs attach to the repeated line, take a direction perpendicular to that line with strictly positive projections on both remaining terminal axes. If the other pair attaches to a different line, that line must belong to one of the two remaining terminal axes. Take a direction perpendicular to the two interval-pair lines and choose its sign to give a positive projection on the last terminal axis. In either case every limiting page has a positive strong linear gain or a strictly positive critical equatorial quadratic gain. At a sufficiently small fixed turn the heights of every page of the limiting book and the shared score would thus exceed $u_b$. By continuity the improving endpoint would give a fixed positive gain along the arc, contradicting $G\to0$. [The quadratic gain on the critical equator](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

## How close can the interval-pair lines be? {#both-interval-pairs-share-a-limiting-line}

Suppose all eight limiting pages are pinned-active and $G\to0$. Five critical lines cannot all make angles at most $1/50$ radian with the same unoriented line $L$ if at least one of the other three pages is critical. This follows from the six-cap argument on two latitudes. [Outer endpoint fits and the two-latitude argument](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

Take $L$ as vertical and use the latitudes at heights $\pm1/4$ with horizontal radius $\sqrt{15}/4$. The two cap centers of a critical page are $h a\pm j I'$, where $a=-I$ is orthogonal to $I'$. If the unoriented page line makes angle at most $1/50$ with $L$, rotate $a$ to the nearer pole through an angle at most $1/50$. Each cap center moves by a chord of length at most $2\sin(1/100)\le1/50$. After rotation, each center has height $\pm h$ and horizontal component of length $j$. Its original dot product on either latitude is therefore bounded above by

$$
 \frac{h}{4}+\frac{j\sqrt{15}}{4}+\frac1{50}
 <\frac{79420579}{100000000}<\frac{159}{200}.
$$

For the first strict inequality, bracket $u_b$ by $0.30089<u_b<0.30090$. The cubic $2u_b^3-5u_b^2-2u_b+1$ has opposite signs at these rational endpoints and is strictly decreasing on $[0,1]$. Squaring gives $h<0.8066$, $j<0.5913$ and $\sqrt{15}/4<0.9683$. Substitution of these rational bounds gives the displayed fraction. Thus all ten caps of the five pages miss both latitudes, for either orientation of each axis and every roll.

The six remaining caps include both caps of a critical page, whose centers have dot product $u_b$. The two-latitude argument applies to any such six centers. If they cover both circles, each halfwidth is less than $0.68$ and a cap's two halfwidths sum to less than $1.22$. The length and adjacent-gap bounds force every minimal cover to use all six centers, with every longitude gap less than $1.22$. A complete critical pair has smaller longitude separation less than $1.4$. Since $2\pi-4(1.22)>1.4$, its centers are consecutive, so their intervals intersect on both circles. But the intersection of the two spherical caps has chord diameter at most $2\sqrt{1-q^2/h^2}<1/2$, and the circles are at distance at least $1/2$. This rules out the cover. [Length, longitude and diameter bounds for the six-cap cover](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

If the two limiting lines of $\mathcal A,\mathcal B$ made angle at most $1/25$, choose unit representatives realizing the smaller angle and let $L$ be their bisector line. The four interval pages and one critical terminal on either interval-pair line would lie within $1/50$ radian of $L$. At least two of the other three pages are critical, which gives the excluded configuration. This proves strict separation.

## A turn that preserves the slack of the interval pages

All axes $I_i$ below are the actual reference axes at the current $\tau$. On each critical interval page, select a smooth fitting branch attaining $F_i(1)$ at the pin. The Taylor estimate from E.8.1.18 gives

$$
 F_i(\exp(vt))\ge
 u+s_i+v\alpha_i(I_i\cdot t)-C(v\sqrt{s_i}+v^2),
$$

where $t$ is a unit imaginary quaternion and the signed reference derivative coefficient $\alpha_i$ is uniformly bounded. For any critical page the weak trial gives the lower bound $u+c\tau v|I_i\cdot t|-C(s_i+v^2)$, and on the side $I_i\cdot t\ge0$ the strong trial gives $u+cv(I_i\cdot t)-C(s_i+v^2)$. For the noncritical terminal page, the ordinary trial gives the gain $cv|I_i\cdot t|$ with error $C(s_i+v^2)$, including at an axial limit. The constants $c>0$ and $C>0$ can be chosen uniformly along a sufficiently short arc. Whenever every page exceeds $u+G$ and $v\to0$, the shared score $\cos v\to1>u_b$ exceeds the target as well. This contradicts the definition of the optimal height. [Private fitting trials and the smooth branches](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## Quadratic gains near both normals of a critical terminal page

Take a critical page $T$ with slack order $a_T>2$, and let $I_T$ be its current reference axis. At the limiting reference page put $N=II'$. On the equator $t=\xi I'+\zeta N$, the two smooth branches have the quadratic coefficients computed in E.8.1.18. At $t=\pm N$ they are

$$
 \frac{2/h^2-6j^2}{4(1+4j/K_b)}
 \quad\text{and}\quad
 \frac{2/h^2+2j^2}{4(1+4j/K_b)} .
$$

Both are positive because $6j^2h^2\le3/2<2$. The branch heights depend smoothly on the logarithm of the common endpoint. Their quadratic coefficients are even quadratic forms in the direction. Hence both branches have a uniform positive quadratic coefficient in fixed open neighborhoods of the two opposite roll normals. The actual centers retain this lower bound after shrinking the neighborhoods and taking $\tau$ small. [The two equatorial quadratic forms](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

The actual centers differ from the reference centers by $O(\sqrt{s_T})$. At the pin, the first-order height change of either branch caused by the center displacement is $O(s_T)$, and the second-order remainder is also $O(s_T)$, so both actual pinned branch heights are $u+O(s_T)$. Their directional derivatives differ from the reference derivatives $\alpha_{\rm str}I_T\cdot t$ and $\alpha_{\rm weak}I_T\cdot t$ by $O(\sqrt{s_T})$. Since $d+u\ge c'\tau-C\sqrt{s_T}$ and $\sqrt{s_T}=o(\tau)$, for small $\tau$ we have $\alpha_{\rm str}\ge c>0$ and $\alpha_{\rm weak}\le-c\tau$. Choose the branch according to the sign of $I_T\cdot t$, so the reference linear term is nonnegative. In both normal neighborhoods,

$$
 F_T(\exp(vt))\ge u+c_1v^2-C_1(s_T+v\sqrt{s_T}+v^3),
 \qquad c_1>0 .
$$

The estimate permits the current reference axis to drift toward its limit at any rate. [Smooth branches and reference derivatives](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## Distinct pair lines with a unique terminal on the first line

Suppose $\mathcal A$ and $\mathcal B$ have distinct limiting lines, and exactly one critical terminal page $T$ lies on the line of $\mathcal A$. Fix $1<x<\min(b-1,p/2)$ and let $v=\tau^x$. Then $G=o(v^2)$ and $v^2=o(s_i)$ on both $\mathcal A$ pages. On both $\mathcal B$ pages $s_i=o(\tau v)$, and $v^2=o(\tau v)$.

On the limiting equator of $\mathcal A$, choose a direction $t_*$ in the interior of one of the two normal neighborhoods just described. Give it nonzero projections on the limiting line of $\mathcal B$ and on all critical terminal axes other than $T$. Each of those lines excludes only two points on the equator. Project $t_*$ onto the current reference equator of the first $\mathcal A$ page and normalize. Choose the sign so that the reference derivative of the selected branch on the second $\mathcal A$ page is nonnegative. The two normal neighborhoods can be taken antipodal, so either sign stays in their union and the other axes retain absolute projection margins bounded away from zero.

If there is a noncritical terminal page, let $I_0$ be its current unit reference axis. If $|I_0\cdot t|<D_0v$, add $2D_0vI_0$ with the sign of the current projection, choosing either sign at zero, and normalize. For fixed $D_0$ and sufficiently small $v$, the new absolute projection is at least $D_0v$ and the direction changes by $O(v)$. The ordinary trial gives this page height at least $u+cD_0v^2-C(s_i+v^2)$, including at an axial limit. Since $s_i=O(G)=o(v^2)$, a sufficiently large fixed $D_0$ makes this height exceed $u+G$.

The perturbation preserves the other critical projection margins and keeps $T$ in its normal neighborhoods. On the $\mathcal A$ pages the reference linear terms can lose at most $O(v^2)$. With the Taylor remainder, the losses are $O(v\sqrt{s_i}+v^2)=o(s_i)$. The error on $T$ is $o(v^2)$ because $s_T=O(G)=o(v^2)$. Each other critical page has a weak gain of order $\tau v$ from its projection margin, which dominates its slack, $G$ and $v^2$. Thus a single endpoint takes all eight pages and the shared edge above $u+G$, a contradiction.

## The allocation forced by four terminals {#the-second-pairs-line-occurs-on-exactly-one-critical-terminal-page}

The two interval-pair lines are strictly separated, and both occur among the critical terminal pages. At least two critical terminal pages lie on the first pair's line, since otherwise the turn near the two opposite normals gives an improvement. If all eight pages are critical, each pair line occurs only once in the terminal group, so the only remaining case has seven critical limiting pages. The three critical terminal pages then consist of two on the first pair's line and one on the second pair's line. The fourth terminal page is the unique noncritical page, which may have either an axial or a nonaxial limit.

The two axes on the first line have opposite orientations. Equal orientations would give a direction with positive projection on all three terminal critical axes because the two lines are distinct, contradicting the terminal scale test. Thus the first line $L$ carries four cap axes, two in each orientation. The second line carries three cap axes, since the pair itself has opposite orientations and one of the two orientations occurs once while the other occurs twice. The open semicircle on the side of the singleton orientation contains exactly that one cap axis.

## The open semicircle obstruction for seven critical pages {#seven-critical-open-semicircles}

Now consider any arc with $p>3$ and exactly seven critical limiting pages. Let $\Pi$ be their critical plane and $n$ a unit normal. The seven oriented cap axes positively span $\Pi$, and all eight limiting pages are active at the pinned endpoint. Denote the unique noncritical page by $X$. If $X$ is nonaxial, its cap axis $a_X$ lies in $\Pi$. If $X$ is axial, $U_X=V_X$ is parallel to $n$, so its two cap centers are $\pm n$. [Supercubic limits for eight pages](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

**The two cap centers of the exceptional page.** Put $d=\sqrt{1-q^2}$, $Z=qj+dh$, and $R=qh-dj$. Then $Z^2+R^2=1$, $Z>\max(q,j)$, and $0<R<d$. Every critical cap center $c$ has $|c\cdot n|\le j$. On the latitude $t\cdot n=Z$, write $z=c\cdot n$. Its support is at most $zZ+\sqrt{1-z^2}R$, which increases for $-j\le z\le j$ and has maximum $jZ+hR=q$. Thus the whole latitude misses every critical open cap. The two poles also miss all critical caps. The two cap centers of $X$ must therefore cover the two poles, with opposite signs of their normal heights and absolute heights larger than $q$. The negative-height center has support at most $dR<q$ on the positive latitude. The positive-height center must cover that entire latitude by itself. If its normal height is $A$, compactness of the latitude gives

$$
 AZ-\sqrt{1-A^2}R>q .
$$

The left side increases with $A$ and equals $q$ at

$$
 A_*=qZ+dR=(2q^2-1)j+2qdh ,
$$

because $\sqrt{1-A_*^2}=dZ-qR>0$. Reversing $n$ gives the same estimate for the other center. Thus both centers satisfy $|c\cdot n|>A_*>A_0$, where $A_0=93/100$.

**A semicircle containing only one critical cap axis.** Let $m$ be a unit vector in $\Pi$ and suppose the open semicircle $a\cdot m>0$ contains the cap axis of exactly one critical page $S$. Choose a unit vector $L$ in $\Pi$ perpendicular to $m$, and put $\ell=1/4$, $\rho=\sqrt{1-\ell^2}$. On the portion of either latitude $t\cdot L=\pm\ell$ with $t\cdot m\ge0$, every other critical cap axis has $a_i\cdot t\le\ell$, so both of its cap centers have support at most $h\ell+j<q$. Wherever $X$ also misses, only the two caps of $S$ can cover.

If a connected arc in one of these portions is covered by the two caps of $S$, and neither cap alone covers both endpoints, each cap is needed. Their relatively open intersections on the arc must then meet by connectedness. But every point in both caps satisfies $a_S\cdot t>q/h$ and lies in the ball centered at $(q/h)a_S$ with radius $\sqrt{1-q^2/h^2}$, by expanding $|t-(q/h)a_S|^2$. The diameter of this ball is below $1/2$, while the two latitudes are separated by at least $2\ell=1/2$. The two caps cannot therefore intersect on both latitudes.

### A nonaxial exceptional axis away from $L$

Write $b_S=I'_S$ and $N_S=I_Sb_S$. On the critical page, the weak branch has zero first derivative in every direction because $jD-hE=0$. At the normal $n$, take $\sigma=+1$ and $c_+=j^2+h^2=1$. The equatorial formula gives the coefficient of $v^2$ as

$$
 \frac{2j^2+2/h^2}{4(1+4j/K_b)}
 \big[(n\cdot N_S)^2-(n\cdot b_S)^2\big].
$$

If $|b_S\cdot n|<1/\sqrt2$, this coefficient is positive. Continuity keeps the quadratic form positive for a fixed direction $t=(n+\varepsilon m)/|n+\varepsilon m|$ with sufficiently small $\varepsilon>0$. Every other critical page has $a_i\cdot m\le0$. Strict negativity gives $I_i\cdot t>0$ and a strong linear gain. Equality gives $I_i\cdot t=0$ and a strict equatorial quadratic gain. Since $a_X$ lies in $\Pi$ and is not parallel to $L$, it has nonzero projection on $t$. The two reference trials on a noncritical page give a positive linear gain for either sign of this projection because $hE_X-jD_X>0$. A sufficiently small fixed turn therefore improves every page and the shared edge, a contradiction. Hence $|b_S\cdot n|\ge1/\sqrt2$. [Reference slopes and equatorial quadratic forms](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

On either latitude use the connected arc

$$
 t(w)=\pm\ell L+\sqrt{\rho^2-w^2}\,m+wn,\qquad |w|\le1/2 .
$$

The arc has $t\cdot m>0$. A cap center of $X$ has absolute normal height $A>A_0>1/2$. The bound $A|w|+\sqrt{(1-A^2)(1-w^2)}$ increases up to $|w|=1/2$. At $|w|=1/2$ the bound decreases for $A\ge A_0$, so the support is at most

$$
 A_0/2+\sqrt{3(1-A_0^2)}/2<q .
$$

The two cap centers of $S$ have opposite normal heights with absolute value at least $j/\sqrt2>2/5$. Each misses the endpoint whose normal sign is opposite, since its support there is at most $\sqrt3/2-1/5<q$. Both arcs would therefore require an intersection of the two caps of $S$, which cannot intersect on both latitudes.

### An exceptional axis parallel to $L$, or an axial exceptional page

If $X$ is nonaxial and $a_X$ is parallel to $L$, write its cap centers as $D a_X\pm E b_X$, with $b_X\in L^\perp$. In the axial case use the same form with $D=0$, $E=1$, and $b_X=n$, choosing $a_X$ parallel to $L$. Choose the sign of $b_X$ so $b_X\cdot n>0$. The normal heights give $E(b_X\cdot n)>A_0$. Let $m'$ be the unit vector in $L^\perp$ perpendicular to $b_X$ and oriented so $m'\cdot m>0$. Then $m'\cdot m=b_X\cdot n>A_0$ and $|b_X\cdot m|<\sqrt{1-A_0^2}$.

On either latitude use

$$
 t(w)=\pm\ell L+\sqrt{\rho^2-w^2}\,m'+wb_X,\qquad |w|\le d .
$$

Because $\rho^2A_0^2>d^2$, the arc satisfies $t\cdot m\ge\sqrt{\rho^2-d^2}\,A_0-d\sqrt{1-A_0^2}>0$. The support of either exceptional cap is at most $D\ell+Ed\le\sqrt{\ell^2+d^2}<q$. The midpoint of the two endpoints has norm $\sqrt{1-d^2}=q$. No unit cap center can have strict projection above $q$ at both endpoints, by Cauchy–Schwarz. Thus both arcs again require the two caps of $S$ to intersect, which is impossible.

### Exact rational support constants and the rate conclusion

The polynomial $2u_b^3-5u_b^2-2u_b+1$ is strictly decreasing on $[0,1]$ and has opposite signs at $300896/10^6$ and $300897/10^6$. Squaring gives

$$
 h\in(806,807)/1000,\qquad j\in(591,592)/1000,\qquad d\in(606,607)/1000 .
$$

Writing the endpoints of these rational intervals as $h_\pm,j_\pm,d_\pm$, all support and diameter steps use the exact inequalities

$$
 \begin{gathered}
 qj_-+d_-h_->\max(q,j_+),\qquad qh_--d_+j_+>0,\qquad qh_+-d_-j_-<d_-,\\
 (2q^2-1)j_-+2qd_-h_->A_0,\qquad h_+\ell+j_+<q<h_-,\qquad q^2>\rho^2h_+^2,\\
 q>A_0/2,\qquad (q-A_0/2)^2>3(1-A_0^2)/4,\qquad
 j_-^2/2>(2/5)^2,\qquad(q+1/5)^2>3/4,\\
 \rho^2 A_0^2>d^2,\qquad \ell^2+d^2<q^2,
 \qquad d^2=1-q^2,\qquad \rho^2=15/16 .
 \end{gathered}
$$

The seven cap axes positively span $\Pi$, so every open semicircle contains at least one axis. The two cases above exclude a semicircle containing exactly one axis. An axis on the boundary contributes zero to the open semicircle, even if several pages share it. Hence deleting any one critical page leaves at least one axis in every open semicircle, which is equivalent in the plane to positive spanning by the remaining six axes.

The four-terminal allocation forces an open semicircle containing exactly one critical cap axis. Therefore every such four-terminal arc has $p\le3$. If $R_{\rm book}(e)$ is the free radius of the individual book, then

$$
 r(e)-R_{\rm book}(e)
 \sim \frac{g\,\sin(e_b)^p}{\sqrt{1-u_b^2}}(e_b-e)^p .
$$

This uses $\tau\sim\sin(e_b)(e_b-e)$ and the finite nonzero derivative of $\arccos$ at $u_b$.

## A four-terminal arc attains cubic order {#four-terminal-cubic-attainment}

In the shifted eight-page construction, let $\delta=e_b-e$ and write $\sigma=A\delta^2$ for the common shift of four pages, with $A>0$ fixed as in the construction. The other four pages are unshifted and have $F_i(1)=u$. The book has exact defect $e$, and the matching upper and lower cubic bounds give $G\asymp\delta^3$. It remains to identify the four shifted pages' pinned slacks. [The shifted eight-page construction](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

At $W=1$ a shifted page evaluates its opposed reference fit at logarithm $\sigma I$, with mean length $a=K(e)-\sigma/8$. Write $u'_b>0$ for the derivative of the reference pinned height as a function of $a$, at $a=K(e_b)$. The strong branch at $\sigma I$ has height

$$
 u+\sigma\big(\lambda_-^b-u'_b/8\big)+O(\delta\sigma+\sigma^2),
 \qquad \lambda_-^b/u'_b=H_b h>1/2 .
$$

This is the reference slope of the shifted construction evaluated at its actual pin. It bounds the slack below by a positive multiple of $\sigma$. The Lipschitz bound from the reference pin gives height at most $u(a)+\sigma\le u+\sigma$, so the slack is also bounded above by $\sigma$.

To obtain a semialgebraic arc, record the graph of the exact-defect book data, $G/\tau^3$, and the four shifted pages' $s_i/\tau^2$, imposing $s_i=0$ on the four unshifted page labels. The graph is semialgebraic because the height and private slacks are defined by optimization over unit quaternions and $u$ is algebraic in $\cos e$. The computed bounds and $\tau\asymp\delta$ give an accumulation point at $\tau=0$ with all five ratios finite and positive. Semialgebraic curve selection at that point yields a convergent arc parametrized by $\tau$ on which $p=3$, four slack orders are $2$, and four are $+\infty$. Thus exactly four pages are terminal. [Exact-defect optimization and orders of slack](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Across all allocations, the optimized eight-page exponent satisfies $3\le p_8\le11/3$. [The quantitative bound for eight pages](appendix-e-s08-s01-s18-s06-eight-page-upper-gap.md#sec-appe-round-k4-eight-page-upper-gap)

## The cubic coefficient for two fixed frame orbits {#four-terminal-cubic-coefficient}

Keep the first four pages exactly centered at the pinned endpoint. For the frames below, the minimum of $\liminf_{e\uparrow e_b}(r(e)-R(e))/\delta^3$ over four independent signed axial shifts of the second orbit tending to zero is $C_0$. A common third-order shift of the first orbit then gives a physical eight-page book with exactly half the coefficient. For this last family,

$$
\begin{aligned}
 r(e)-R(e)&=\frac{C_0}{2}\delta^3+o(\delta^3),\\
 10.75259828132165 &\le C_0\le10.75259828137146,\\
 5.37629914066082 &\le \frac{C_0}{2}\le5.37629914068573,\\
 \limsup_{e\uparrow e_b}\frac{r(e)-M_8(e)}{\delta^3}
    &\le \frac{C_0}{2}.
\end{aligned}
$$

Measure angles in radians and write $\delta=e_b-e$, $\tau=\cos e-\cos e_b$, $s=\tau/\sin e_b=\delta+O(\delta^2)$, $k=\cos e$, $K=\cos(e/2)$ and $H=\sin(e/2)$. Let $u$ be the positive root of $1-2(u/K)^2=u$, so $r(e)=\arccos u$. Put $j=u/K$ and $h=\sqrt{1-j^2}$. A subscript $b$ denotes evaluation at $e_b$. The critical height $u_b$ is the unique root of $2u_b^3-5u_b^2-2u_b+1=0$ in $(0,1)$, bracketed by $0.30089628493153$ and $0.30089628493154$.

### Frames and exact face defects

In the imaginary quaternion basis $(e_0,e_1,e_2)$ with $e_0e_1=e_2$, take the axis and roll seeds

$$
\begin{aligned}
 A&=(-285,-852,366), & B&=(7797,-4485,-4369),\\
 A'&=(-502,-123,867), & B'&=(7142,-6196,3256).
\end{aligned}
$$

For each pair, normalize the axis and the perpendicular projection of the roll seed to obtain $(a,b)$. Apply the coordinate sign masks $(+++),(+--),(-+-),(--+)$ to both vectors, with indices $0,1,2,3$ within each orbit. For the resulting frames $(a_i,b_i)$ set $I_i=-a_i$, $I_i'=b_i$ and $N_i=I_iI_i'$. Each orbit positively spans three-space because its four axes sum to zero and all three seed coordinates are nonzero.

Define the constants at $e_b$, using the critical values of $K,H,k,j,h$ on the right.

$$
\begin{aligned}
 \gamma&=\frac{4j^2}{K+4j}, & \lambda&=\gamma Hh,\\
 \mu&=\frac{H}{(4+K/j)2jh}
       \left(\frac{8KH}{(1-k)^2}+\frac{\gamma H}{2}\right),\\
 \beta&=\frac{2/h^2+2j^2}{4(1+4j/K)}, &
 \kappa&=\frac{1-u_b^2}{5-u_b^2}.
\end{aligned}
$$

On the unmasked second frame, use subscripts $x,y,z$ for the three coordinates in order. Define the weak quadratic form matrix and the polar threshold.

$$
\begin{aligned}
 M&=NN^{\mathsf T}-bb^{\mathsf T}-\kappa aa^{\mathsf T},\\
 T_*&=\frac{a_z^2}{-4M_{zz}},\\
 z_*&=\frac{a_z}{-2M_{zz}}.
\end{aligned}
$$

The outward replay verifies $M_{zz}<0$ and

$$
 2.13156827101264\le T_*\le2.13156827101578,\qquad 4.96<z_*<4.97.
$$

Fix $t\ge0$. On every page set the half-angle of its axial shift by

$$
 \tan(\sigma_i/2)=
 \begin{cases}
  (t/\lambda)s^3 & \text{on the first orbit},\\\
  (\mu^2/(\beta\lambda))s^2(T_*+\sqrt{s}) & \text{on the second orbit}.
 \end{cases}
$$

Here $t=0$ gives the exactly centered family. The positive $\sqrt{s}$ correction makes the polar exclusion strict and leaves the limiting quadratic shift amplitude equal to $T_*$.

For the page mean norm $m$ put

$$
\begin{aligned}
 b_m&=\sqrt{1-m^2}, & d&=\frac{k+m^2}{1-m^2},\\
 D&=\sqrt{\frac{1-d}{2}}, & E&=\sqrt{\frac{1+d}{2}},\\
 U&=DI_i+EI_i', & V&=-DI_i+EI_i'.
\end{aligned}
$$

Use the four centers

$$
\begin{aligned}
 P&=m+b_m U,  & Q&=\exp(\sigma_i I_i)(m-b_m U),\\
 S&=-m+b_m V, & T&=\exp(\sigma_i I_i)(-m-b_m V).
\end{aligned}
$$

Choose $m$ near $K$ by the equation $(2m^2-1)\cos\sigma_i+2mb_mD\sin\sigma_i=k$. At $\sigma_i=0$ its left side has $m$ derivative $4K>0$. The unique nearby root satisfies $m=K-H_bh_b\sigma_i/2+O(\delta|\sigma_i|+\sigma_i^2)$, since $D_b=h_b$. The two within-pair face cosines equal the left side of the equation, and the two cross-face cosines equal $-m^2+b_m^2d=k$. Unit spokes and rim gains $QP^{-1},PS^{-1},ST^{-1}$, with inverse gains on reversed edges, give unit-quaternion pages with all four face defects exactly $e$. The half-angle formula expresses $\exp(\sigma_i I_i)$ rationally in $\tan(\sigma_i/2)$. The selected mean root and the resulting gains are semialgebraic in $\tau$. [Page gains and defect conventions](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

### Private fits near the pin

Set the shared potentials to $1,W$. On page $i$ choose private potentials $yP^{-1},zS^{-1}$ with $|y|=|z|=1$. Let $F_i(W)$ be the maximum of the minimum of $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$. The free radius $R$ of this family satisfies

$$
 \cos R(e)=\max_{|W|=1}\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},
$$

where the list of eight private fits includes both orbits. At $W=\exp X$ the reference page sees $X_i'=\log(\exp X\exp(\sigma_i I_i))=X-\sigma_i a_i+O(|\sigma_i||X|)$. Its height at $X_i'=0$ is the positive root $u_m$ of $1-2(u_m/m)^2=u_m$. The only maximizing pairs are $y=j_m\pm h_mN_i$, $z=-j_m\pm h_mN_i$ with matching signs, where $j_m=u_m/m$ and $h_m=\sqrt{1-j_m^2}$. The opposed means force $\operatorname{Re}y\ge j_m$, $\operatorname{Re}z\le-j_m$, and equality in the mutual cosine bound forces these pairs.

The four center-score differentials in the private variables are independent. With weights $(j_m/m,j_m/m,j_m/m,j_m/m,1)$ the score sum at the reference pin is $1+2j_m^2-|y-z-2j_m|^2/2$. On the tangent space to the five score equalities, a null Hessian direction would have equal increments of $y,z$ perpendicular to $1,U,V,N_i$, hence both zero. The five weights are strictly positive, so the two nonsingular stationary systems give smooth feasible branches $F_+$ (weak, upper sign) and $F_-$ (strong, lower sign). Compactness sends every nearby maximizing pair to one of the two pinned pairs, and positivity of the multipliers keeps all five constraints active there. Thus the actual nearby private optimum is $\max(F_+,F_-)$. [Stationarity of opposed reference pages](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Set $L_i(Z)=a_i\cdot Z$ and $Q_i(Z)=(N_i\cdot Z)^2-(b_i\cdot Z)^2-\kappa L_i(Z)^2$. The reference slopes multiplying $L_i$ are $2b_m(h_mE-j_mD)/(4+m/j_m)$ and $-2b_m(j_mD+h_mE)/(4+m/j_m)$. At zero shift use $(h_mE-j_mD)(h_mE+j_mD)=(u_m+d)/2$, $d=(1+3k)/(1-k)$ and $du_m/dm=4j_m^2/(m+4j_m)$. Differentiating with $dk/d\delta=2KH$ and $dK/d\delta=H/2$, and using $D_b=h_b$, $E_b=j_b$, $H_bj_b=K_b$, gives the expansion

$$
\begin{aligned}
 u_m&=u-\lambda\sigma_i/2+O(\delta|\sigma_i|+\sigma_i^2),\\
 F_+&=u_m+(\mu\delta+O(\delta^2+|\sigma_i|))L_i(X_i')\\
    &\quad+\beta Q_i(X_i')+O((\delta+|\sigma_i|)|X_i'|^2+|X_i'|^3),\\
 F_-&=u_m-(\lambda+O(\delta+|\sigma_i|))L_i(X_i')+O(|X_i'|^2).
\end{aligned}
$$

The equatorial second variation gives $\beta[(N_i\cdot X_i')^2-(b_i\cdot X_i')^2]$. In the symmetric frame obtained by left multiplication by $\exp(-X_i'/2)$, reversal of the $N_i$ component of $X_i'$ reflects the points by $\operatorname{diag}(1,-1,-1,1)$ in coordinates $(1,I_i,I_i',N_i)$ and reverses each center pair. Reversal of the $I_i'$ component acts by $\operatorname{diag}(-1,1,-1,1)$ and exchanges the two pairs with order reversed. Both operations preserve the branch sign and eliminate mixed quadratic terms. Along $t=-I_i$, at $e_b$, write $\ell=\sin(|X_i'|/2)$ and $c_0=\cos(|X_i'|/2)$. The pair means in the symmetric frame are $\ell H_bj_bN_i\pm(K_b c_0-\ell H_bh_b)$. The first-order mean equalities and unit constraints make the private derivatives with respect to $\ell$ perpendicular to $1,N_i$. Since $tU=h_b-j_bN_i$ and $tV=-h_b-j_bN_i$, the weighted second coefficient is $-2j_b^2-|\dot y-\dot z|^2/2$. Zero derivatives satisfy the first-order equalities and attain its maximum. The independent private differentials give second-order corrections equalizing the five scores. Dividing by $4(1+4j_b/K_b)$ converts the weighted coefficient in $\ell^2$ to the common coefficient in $|X_i'|^2$, which is $-\beta\kappa$. [Equatorial second variations](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

### Which shared endpoints can maximize the height?

The pin gives height at least $u$, so every maximizing endpoint has principal logarithm $|X|\le r(e)$. At $e_b$ both orbits are unshifted. For $0<|X|\le v_0=2\arcsin(1/3)$, the weighted two-column test excludes a private fit. For $v_0\le v=|X|\le r(e_b)$, the smaller pair-mean norm is below $u_b$ if the page's support $h_b(a_i\cdot X/v)+j_b|b_i\cdot X/v|$ exceeds

$$
 f(v)=\frac{1-2u_b^2+k_b\cos v}{\sin e_b\sin v}.
$$

The sign of $f'$ is the sign of $-k_b-(1-2u_b^2)\cos v$, an increasing function on this interval. The replay verifies $f(v_0)<0.8064<0.8065<h_b$, and $f(r(e_b))=h_b$. Thus a strict support bound above $h_b$ suffices on the full closed outer interval. The two tests cover all six direction charts in $68{,}794$ boxes. By continuity and compactness, every maximizing sequence has $X\to0$. [Inner and outer critical-angle tests](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

On the scale $X=(\mu/\beta)\delta x$, let $f_i(x)=L_i(x)+Q_i(x)$. On a bounded annulus, a page whose projection $L_i(x)$ is bounded below by a positive constant loses order $\delta$ on the strong branch. Its weak surplus in units of $(\mu^2/\beta)\delta^2$ is $f_i(x)-T+O(\delta)$, with $T=0$ on the first orbit and $T=T_*+\sqrt{s}$ on the second.

Write $x=\rho v$ with $\rho>0$ and $\max_j|v_j|=1$. Proper sign changes give the six charts $v=(1,p,\pm q),(p,1,\pm q),(p,q,\pm1)$ for $p,q\in[0,1]$. They permute each orbit and preserve its common threshold. Outside the two polar windows $v=(p,q,\pm1)$ with $|p|,|q|\le1/8$, use the smaller thresholds $0$ and $2.13$. For each closed box and each page with a strict positive projection lower bound, round $L_i(v),Q_i(v)$ outward in units of $10^{-14}$ to obtain upper bounds $c,q_0$. They give the upper polynomial $c\rho+q_0\rho^2-T$. A negative discriminant $\Delta=c^2+4q_0T$ excludes that page at all radii. Otherwise nonnegativity requires

$$
\begin{aligned}
 \rho&\ge\frac{2T}{c+\sqrt{\Delta}},\\
 \rho&\le\frac{c+\sqrt{\Delta}}{-2q_0}
           &&(q_0<0).
\end{aligned}
$$

In the nonpolar cover the necessary radial intervals have strictly empty intersection wherever the discriminant test does not already exclude the box. The replay visits $796$ boxes. Either test also certifies a page with a positive projection and a strictly negative quadratic form on that box.

In the positive polar window, second-orbit pages $0,3$ have strictly positive projections. Set $E=aa^{\mathsf T}+4T_*M$, $d=E_{xz}/E_{yz}$, $w=q+dp$ and use $v=(p,q,1)$. Since $E_{zz}=0$ and mask $3$ negates both transverse coordinates, the forms satisfy

$$
\begin{aligned}
 \min_{i\in\{0,3\}}v^{\mathsf T}E_i v
     &=K_p p^2+2B_p pw+E_{yy}w^2-2E_{yz}|w|,\\
 K_p&=E_{xx}-2dE_{xy}+d^2E_{yy},\\
 B_p&=E_{xy}-dE_{yy}.
\end{aligned}
$$

The outward bounds $K_p<-2.18$, $|B_p|<7.03$, $E_{yy}<1.85$, $E_{yz}>4.39$, and $|d|<0.018$ make this expression nonpositive for $|p|,|q|\le1/8$. Indeed, $|w|\le(1+|d|)/8$ and $2|B_p p|+E_{yy}|w|<2E_{yz}$. For the selected page, $L_i(v)^2+4T_*Q_i(v)\le0$ and its positive projection forces $Q_i(v)$ to be uniformly negative. The maximum of $\rho L_i(v)+\rho^2Q_i(v)$ is then at most $T_*$. The $\sqrt{s}$ correction dominates the uniform $O(\delta)$ error on bounded annuli, including the pole itself. A proper sign change gives the negative polar window.

If $\delta\ll|X|\to0$, the page with positive projection and uniformly negative quadratic form has strong linear and weak quadratic losses. If $\delta^2\ll|X|\ll\delta$, positive spanning by the second orbit supplies a page with $L_i(X)\ge c|X|$ for a fixed $c>0$. Its strong loss dominates the shift, and its weak loss of order $\delta^2$ dominates the turn terms. These cases and the finite nonzero $\delta$-scale limits exhaust the subsequences with unbounded $|X|/\delta^2$. All maximizing endpoints therefore satisfy $|X|=O(\delta^2)$ for every fixed $t\ge0$ in the construction.

### What coefficient do the pin and the displaced endpoint give?

Let $X/\delta^2\to Y$ along a maximizing subsequence. Every second-orbit weak branch lies strictly below $u$ at order $\delta^2$, so its strong branch imposes $L_i(Y)\le\mu^2 T_* /(\beta\lambda)$. For $Y\ne0$ let $J$ be the nonempty proper set of first-orbit pages with $L_i(Y)>0$. Each such page has a strong loss of order $\delta^2$ and weak cubic coefficient $\mu L_i(Y)-t$. With $A_i,A'_i$ the masked integer axes and $Z=Y/[(\mu^2/(\beta\lambda))|A'|]$, the linear program maximizes $b_0$ subject to

$$
\begin{aligned}
 A'_i\cdot Z&\le T_* &&(0\le i\le3),\\
 b_0-A_i\cdot Z&\le0 &&(i\in J),\\
 A_i\cdot Z&\le0 &&(i\notin J).
\end{aligned}
$$

The replay pairs a feasible rational vertex with a nonnegative dual bound for each of the $14$ sign cells with unit caps. The largest maximum is $284/41=852/123$. Its witness $Z_*=(0,-T_*/123,0)$ has positive first-orbit projections on precisely $0,2$ and second-orbit projections $(T_*,-T_*,T_*,-T_*)$. In height units the cubic bound for $Y\ne0$ is $g-t$, where

$$
\begin{aligned}
 g&=\frac{\mu^3}{\beta\lambda}\frac{284}{41}
       \sqrt{\frac{1018822}{941085}}\,T_*,\\
 C_0&=\frac{g}{\sqrt{1-u_b^2}}.
\end{aligned}
$$

For $Y=0$, choose a first-orbit page with nonnegative actual projection $L_i(X)$. Its strong branch is at most $u+t\delta^3+o(\delta^3)$ and its weak branch is $u-t\delta^3+o(\delta^3)$. The pin gives the lower bound $t$ because the second orbit has positive quadratic slack. For the other lower bound, take the common trial

$$
 X=(1-\varepsilon)\delta^2\frac{\mu^2}{\beta\lambda}|A'|Z_*,
 \qquad 0<\varepsilon<1.
$$

Contraction makes all four caps strict. The second-orbit pages and the negatively projected first-orbit pages thus gain at order $\delta^2$. The two positive first-orbit pages give weak cubic coefficient $(1-\varepsilon)g-t$. At this same endpoint the shared cosine tends to $1$. Taking the defect limit and then $\varepsilon\downarrow0$ gives the matching cosine coefficient $\max(t,g-t)$. For $t=0$ the first orbit is exactly centered and has radius coefficient $C_0$. The choice $t=g/2$ gives radius coefficient $C_0/2$ by the derivative of $\arccos$ at $u_b$. Its first four pinned slacks have order three and its last four order two.

### Can independent signed shifts improve the centered coefficient?

Keep the first orbit exactly centered and let all four second-orbit shifts $\sigma_i(e)\to0$ be real and independent. Write $G=\cos R-u$. At the pin each shifted page has slack $\lambda|\sigma_i|/2+O(\delta|\sigma_i|+\sigma_i^2)$ by the two branch expansions, so $G\ge0$. Along any sequence with $G/\delta^3$ bounded, take a subsequence on which the four normalized shifts converge in the extended reals.

$$
 T_i=\lim\frac{\beta\lambda\,\sigma_i(e)}{2\mu^2\delta^2}.
$$

For a fixed trial $X=(\mu/\beta)\delta x$, a finite-threshold page with negative projection has strong gain of order $\delta$. Its normalized weak surplus tends to $f_i(x)-T_i$ on a positive-projection page. If $T_i=-\infty$, the weak surplus is $-\lambda\sigma_i/2+o(|\sigma_i|)$ for any projection, since $\delta^2+\delta|\sigma_i|+\sigma_i^2=o(|\sigma_i|)$. If $T_i=+\infty$ on a negative-projection page, its strong surplus is $\lambda\sigma_i/2+\lambda|L_i(X)|+o(|\sigma_i|+\delta)$. These estimates also follow from the two branch expansions when the shifts are larger than the turn.

At $x=(-360,-1540,11)/1000$, the replay gives positive projections only on first-orbit pages $0,2$ and second-orbit page $0$. The first two have $f_i(x)>0$ and the last has $f_0(x)>1.72$. This single shared endpoint and its proper sign images force $T_i>1.72$ for all four shifts, including the exclusion of $-\infty$. Now set $D_p=a_y+2M_{yz}z_*$. At $x=(0,y,z_*)$ with $|y|\le1/10$, the only positive second-orbit projections belong to $0,3$. The positive first-orbit pages both have $f_i(x)>10$. The replay verifies $D_p>5.1$ and $M_{yy}>0$. If $T_0+T_3\le2T_*$, both thresholds are finite and $y=(T_0-T_3)/(2D_p)$ satisfies $|y|<1/10$. The two polar weak surpluses then both equal

$$
 T_*-\frac{T_0+T_3}{2}+M_{yy}y^2 .
$$

A strictly positive value would give a quadratic escape at one endpoint shared by all pages. Thus $T_0+T_3\ge2T_*$, with equality only when both entries are $T_*$. A sign change gives the same result for $T_1+T_2$.

Set $H_i=\min(T_i,2T_*-1.7)$. Each of the two polar pair sums is still at least $2T_*$ because the mate of a clipped entry exceeds $1.7$. Consequently one of the pairs $0,2$ and $1,3$ has sum at least $2T_*$. A mask lets us take $0,2$. Put $P=(H_0+H_2)/2$, $D_0=(H_0-H_2)/2$, $v_1=285/366$ and $d_0=-502+867v_1>0$. The common cubic trial uses

$$
 Z=\left(\frac{D_0}{d_0},-\frac{P}{123},\frac{v_1D_0}{d_0}\right)
$$

in place of $Z_*$ in the contracted endpoint formula. Its first-orbit projections on $0,2$ equal $(852/123)P$, and the other two are negative since $570/d_0<852/123$ and $|D_0|\le P$. The second-orbit projections are $H_0,H_2$ on $0,2$ and $-P\pm[(502+867v_1)/d_0]D_0$ on the remaining pages. The latter are strictly below $1.7$ by the replayed inequality $[(502+867v_1)/d_0]\,(T_*-1.7)<T_*+1.7$. Contraction gives strict caps for all finite thresholds. A $+\infty$ page has positive strong slack of order $\sigma_i$ at this scale. After the defect limit and $\varepsilon\downarrow0$, the trial gives cubic height at least $gP/T_*\ge g$.

Apply this argument to any sequence realizing a finite lower limit of the radius deficit divided by $\delta^3$. This proves the centered infimum $C_0$. If the lower limit equals $C_0$, both clipped sums on the pairs $0,2$ and $1,3$ are at most $2T_*$, since either pair with a larger sum yields a strictly larger trial. The total is therefore $4T_*$, and both clipped polar sums equal $2T_*$. No threshold can reach the clipping value, because its clipped mate exceeds $1.7$. The polar equality conditions force every limiting threshold to be $T_*$. By compactness of the extended reals, all four normalized shifts converge to $T_*$ along every subsequence realizing the minimum. When the full coefficient converges to $C_0$, this applies to the full limit.

### How much can a common amplitude improve a fixed shift pattern?

Fix a different pair of frames with seeds

$$
\begin{aligned}
 A&=(-216,-905,366), & B&=(820,-372,-435),\\
 A'&=(-480,-134,867), & B'&=(7522,-5714,3281).
\end{aligned}
$$

Use the same masks and exact face equation. Keep the centered orbit unchanged, and allow shifted pages with $\sigma_i=2\mu^2 T_0\alpha_i\delta^2/(\beta\lambda)+o(\delta^2)$, where $\alpha=(1,1,27/25,27/25)$ and $T_0>0$ is the common amplitude.

For $T_0\le4663/1000$, use $X=(\mu/\beta)\delta\,(-297,365916,-7106)/100000$. All eight projections are nonzero. At $T_0=4663/1000$ the replay certifies strictly positive normalized weak surpluses on the positive-projection pages. Reducing $T_0$ can only increase the shifted weak surpluses at this scale. The negative projections give strong gains of order $\delta$, so the radius deficit is at least a positive multiple of $\delta^2$.

For the construction take $T_0=467/100$ and $\tan(\sigma_i/2)=(\mu^2/(\beta\lambda))T_0\alpha_i s^2$ on the second orbit. The replay checks the same critical-angle inequalities. At the intermediate scale it substitutes $\rho=z/(1-z)$ and uses $c_i=L_i(v)$, $q_i=Q_i(v)$ and $T_i=T_0\alpha_i$ on the shifted orbit. It checks $c_i>0$ together with $(1-z)c_i+zq_i<0$ on a centered page or $z(1-z)c_i+z^2q_i-T_i(1-z)^2<0$ on a shifted page. The check for $0<z<1$ excludes every finite positive radial limit, and the check at $z=1$ gives a joint projection and quadratic margin. The two covers use $63{,}128$ and $17{,}652$ boxes, respectively. With the cap bounds divided by $T_0$, the linear program has maximum $2353/335$. A matching vector and its shifted cap values are

$$
\begin{aligned}
 Z_*&=\left(-\frac{61}{48300},-\frac{13}{1675},-\frac{3}{4025}\right),\\
 (A'_i\cdot Z_*)_{i=0}^3
    &=\left(1,\frac{171}{805},\frac{27}{25},-\frac{9227}{4025}\right).
\end{aligned}
$$

The same localization and sign-cell bounds give this construction's cubic coefficient $C_{\rm fix}$.

$$
\begin{aligned}
 C_{\rm fix}&=\frac{\mu^3}{\beta\lambda\sqrt{1-u_b^2}}\,
       \frac{467}{100}\frac{2353}{335}\sqrt{\frac{1000045}{999637}},\\
 22.96294414093208&\le C_{\rm fix}\le22.96294425577768 .
\end{aligned}
$$

For any $T_0>4663/1000$, the trial using $(1-\varepsilon)T_0 Z_*$ gives a height lower bound linear in $T_0$. Any finite cubic coefficient thus exceeds $22.92852431031394$, the certified lower endpoint for $C_{\rm fix}(4663/1000)/(467/100)$. The displayed $C_{\rm fix}$ is within $0.035$ of the infimum of finite cubic coefficients for these fixed frames and ratios.

The interval covers, rational vertices and restricted amplitude trial can be replayed from the experiment repository root. The unrestricted optimized cubic coefficient, the existence of a supercubic eight-page arc and attainment of the exponent $11/3$ remain open. [Exact interval and rational certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --cubic-coefficient

## How can seven critical pages be distributed among the slack orders? {#sec-appe-round-k4-seven-critical-exclusion}

Suppose a semialgebraic arc with $p>3$ has exactly seven critical limiting pages. Let $\mathcal A,\mathcal B,\mathcal T$ denote the critical pages with pinned slack orders in $(1,2]$, $(2,3]$, $[p,+\infty]$, respectively, with order $+\infty$ for identically zero slack. Since the list of finite orders is finite, disjoint open unit windows starting just above $1$ and $2$ can be chosen inside $(1,p)$ with critical members exactly $\mathcal A$ and $\mathcal B$. Each of the three groups contains at least two critical pages. If $\mathcal A$ has three members, $\mathcal B$ and $\mathcal T$ are opposite pairs and the groups exhaust all seven. The second window's line must occur on a higher-order critical page, so it coincides with the terminal pair's line. Four critical pages thus share a line. [Scale windows and their axis lines](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

If $\mathcal A$ is a pair, let $L$ be its limiting line. The window condition puts at least one critical page of order above $2$ on $L$. Suppose there is only one such page $J$. Let $b$ be the least order among all critical pages of order above $2$. Take $v=\tau^x$ with $1<x<\min(b,p)/2$. Then $G=o(v^2)$, every critical page of order above $2$ has $s_i=o(v^2)$, and both $\mathcal A$ pages have $v^2=o(s_i)$.

On the unit circle in $L^\perp$, choose a direction inside a neighborhood of one of $J$'s roll normals, avoiding the limiting equators of the other critical pages of order above $2$. Project onto the first $\mathcal A$ page's current reference equator, normalize, and choose the sign giving the second page's selected pinned maximizing branch a nonnegative reference derivative. The resulting semialgebraic direction $t_0(\tau)$ is independent of $x$. Each $\mathcal A$ page retains a surplus $s_i-O(v\sqrt{s_i}+v^2)>G$. A critical page of order at most $1$ retains $s_i-v>G$. On every critical page of order above $2$ with line different from $L$, the weak trial gives at least $c\tau v-O(s_i+v^2)\gg G$, including pages of order in $(3,p)$. In both antipodal normal neighborhoods of $J$, the strong and weak branches have quadratic coefficients bounded below by a positive constant. Since $\sqrt{s_J}=o(\tau)$, the sign of the current axis projection selects a branch with nonnegative reference linear term and gain at least $cv^2-O(s_J+v\sqrt{s_J}+v^3)\gg G$.

The same turn must also clear the noncritical page $X$. Let $g_X(t_0)$ be the slope of its selected pinned trial. Choose rational $x$ in the indicated interval avoiding $2x=a_X$ and $x+\operatorname{ord}|g_X(t_0)|=a_X$ whenever the orders in the respective equation are finite. If $v^2=o(s_X)$ and $v|g_X(t_0)|=o(s_X)$, the pinned trial retains $s_X-o(s_X)$, including when the slope vanishes identically. If $s_X=o(v|g_X(t_0)|)$ in this regime, the absolute-slope trial gives $c v|g_X(t_0)|-O(s_X+v\sqrt{s_X}+v^2)\gg G$. If $s_X=o(v^2)$, make a signed perturbation of size $O(v)$ along the current reference axis $I_X$ and normalize to obtain $|I_X\cdot t|\ge Dv$. For a sufficiently large fixed $D$, the ordinary noncritical trial gives $cDv^2-O(s_X+v^2)>G$, including axial limits and zero slack. The perturbation costs at most $O(v^2)$ on the $\mathcal A$ pages and preserves the projection margins on the other lines. Page $J$ stays in its normal neighborhood, where its branch can be chosen for the new projection sign. [The three trials for a noncritical page](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

The shared score satisfies $\cos v\to1>u_b$, so this one endpoint takes the book above its optimal height $u+G$. Hence at least two critical pages of order above $2$ share the line of $\mathcal A$. Both allocations force at least four of the seven critical axes onto a line. At most three then remain for the two open semicircles bounded by that line, each of which requires at least two. This excludes seven critical pages.

Now take any sequence of physical eight-page books with $r(e)-R=o((e_b-e)^3)$ and fix any accumulation point of the normalized centers. Semialgebraic curve selection gives an arc approaching those same centers with $G=o(\tau^3)$, since $\tau\sim\sin(e_b)(e_b-e)$ and the derivative of $\arccos$ at $u_b$ is finite and nonzero. Strict subcritical improvement gives $G>0$, so its Puiseux exponent satisfies $p>3$. Every such limit has at least seven critical pages. It follows that all eight are critical and their oriented axes positively span imaginary three-space. [Curve selection and positive spanning for sequences](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

## The equatorial estimate for a unique terminal line

The three-critical-terminal argument uses the following two-equator estimate.

To control the approach of an interval pair to a higher-order page, compare two actual equators. Consider a current interval pair, selecting one page $i$ and denoting the other by $j$. Suppose the pair's limiting line coincides with that of a critical terminal page $T$, and every other higher-order critical page has a different limiting line. Assume the lower-order pages retain their margins at the contemplated turn, $G+v^2=o(s_i),o(s_j)$, and $v\to0$. Put $\mathcal E=G+v^2$. Choose a sufficiently large fixed $C_0$ and define projection thresholds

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

## Can breaking the page symmetries beat cubic order? {#stable-cubic-neighborhoods}

Put $\delta=e_b-e>0$ and let $R$ be the individual book's optimal free radius, so $\cos R=u+G$. Fix a limiting book with all pages pinned-active and critical, and denote its oriented reference axes by $I_i^*$. Let $k\ge1$ be an integer. Suppose there are no $k$ mutually disjoint nonempty sets of page labels such that the convex hull of the axes in each set contains zero. Then some open neighborhood $\mathcal U$ of the ordered normalized centers of this book and constants $c,\varepsilon>0$ satisfy

$$
 r(e)-R\ge c\delta^k
 \qquad(0<\delta<\varepsilon,\ \mathcal C\in\mathcal U)
$$

for every physical book of exact defect $e$ with this page count and normalized centers $\mathcal C$.

There is also a bound over the full class of eight-page books. Write $s_{(1)}\le\cdots\le s_{(8)}$ for the ordered actual pinned slacks. For every fixed finite $L\ge0$, there are $c_L,\varepsilon_L>0$ such that every physical eight-page book of exact defect $e$ satisfies

$$
 s_{(4)}\le LG,\quad 0<\delta<\varepsilon_L
 \quad\Longrightarrow\quad r(e)-R\ge c_L\delta^3 .
$$

Both bounds follow from the same passage to an arc. If the neighborhood bound fails, for each positive integer $n$ take a book with $\mathcal C$ within $1/n$ of the prescribed centers, $0<\delta<1/n$ and $(r(e)-R)/\delta^k<1/n$. If the second bound fails for a fixed $L$, use $k=3$ and choose books with those radius ratios tending to zero, $\delta\downarrow0$ and $s_{(4)}\le LG$. In this case compactness gives a convergent subsequence of normalized centers, and a further subsequence fixes four labels with $s_i\le LG$.

On either sequence the radius deficit tends to zero, so $G\to0$. Now $\tau\sim\sin(e_b)\delta$ and the derivative of $\arccos$ at $u_b$ give

$$
 \frac{r(e)-R}{\delta^k}
 \sim\frac{\sin^k(e_b)}{\sqrt{1-u_b^2}}\frac{G}{\tau^k}
 \longrightarrow0 .
$$

The graph of $(\tau,\mathcal C,G/\tau^k)$ on exact-defect books is semialgebraic by the polynomial center constraints and optimization over unit quaternions. In the second case restrict it by the four fixed slack inequalities, which are semialgebraic as well. Curve selection at the limiting tuple with last coordinate zero gives an arc with the same limiting centers and $G/\tau^k\to0$, preserving the imposed inequalities. Use the eventually monotone positive coordinate $\tau$ as parameter. Strict subcritical improvement gives $G>0$, so $G\sim g\tau^p$ with $g>0$ and $p>k$. [E.8.1.18, Maximizing books and orders of slack, and the sequence argument in Necessary limits for an eight-page deficit smaller than cubic order](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Choose $k-1$ disjoint open unit windows $(x,x+1)\subset(1,p)$ with endpoints avoiding the finitely many finite slack orders. There is room for these windows since $p>k$. Their groups of critical pages, together with the critical pages of the terminal group $a_i\ge p$, are disjoint. The scale argument in E.8.1.18 shows that each group has no common positive open hemisphere. Otherwise one turn strictly improves every private fit and the shared score above $u+G$. By strict separation of a finite convex hull from zero, each group is nonempty and its limiting axes have zero in their convex hull. This contradicts the neighborhood hypothesis. In the second case the four imposed inequalities ensure at least four terminal pages, including identically zero slacks. The two disjoint windows require at least four further pages. Thus there are exactly four terminal pages, and the preceding four-terminal proof gives $p\le3$, a contradiction. [E.8.1.18, Each scale requires at least two critical pages](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

For a pinned-active all-critical eight-page limit with no opposite pair of axes, take $k=3$. Every set with zero in its convex hull then contains at least three pages, so three disjoint such sets would need nine. The cubic construction above uses the four even coordinate sign changes of each of the two axis seeds

$$
 \begin{aligned}
 A_1&=(-216,-905,366),\\
 A_2&=(-480,-134,867),\\
 I&=-A/|A|.
 \end{aligned}
$$

The conclusion can be made uniform in the axes themselves. For every fixed $\rho>0$, all eight-page books with defined current axes satisfying $|I_i+I_j|\ge\rho$ for $i\ne j$ admit common constants $c_\rho,\varepsilon_\rho>0$ in the cubic lower bound. Otherwise take a sequence violating the bound and pass to convergent normalized centers. Every page at that limit is active and critical, by the exclusion of seven critical limits. The reference axes are continuous there because the defining differences $U_i-V_i$ have nonzero limits. The separation passes to the limit, where the count of three disjoint groups above rules out a deficit smaller than cubic order. [Criticality of all eight limiting pages](#sec-appe-round-k4-seven-critical-exclusion)

For the displayed seeds, the least unnormalized dot products among distinct mask images within the first orbit, within the second and across the two are $-906325,-964133,-334912$, respectively. These are the minima over the four relative sign masks, omitting the identity within each orbit. The squared norms are $999637$ and $1000045$, so all distinct normalized nominal axes $J_i,J_j$ satisfy $J_i\cdot J_j>-97/100$ and $|J_i+J_j|>6/25$. If each actual axis moves by a chordal distance $|I_i-J_i|\le1/10$, then $|I_i+I_j|>1/25$. Thus the same $c_{1/25}$ works throughout these independent displacements, for arbitrary rolls and pinned slacks. [The exact eight-page frames](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

The full-class bound also covers two four-page conjugacy orbits at every defect. Simultaneous quaternion conjugation of the four centers preserves $F_i(1)$ by conjugating both private points. Each orbit has one pinned slack, and evaluating the whole book at $W=1$ gives

$$
 s_{(4)}=s_{(1)}=B(1)-u\le G .
$$

Thus $L=1$ works even when both prototypes and all conjugating frames vary with $e$. The full-class bound allows arbitrary symmetry breaking as long as the actual four smallest slacks satisfy the displayed hypothesis for a fixed $L$.

### The scale of the fourth-smallest slack

**Manual derivation.** There are uniform constants $c_4,C_4>0$ such that every family of exact-defect eight-page books with $G=o(\tau^3)$ eventually satisfies

$$
 c_4\tau^3\le s_{(4)}\le C_4G/\tau .
$$

In fact, $\max(G,s_{(4)})\ge c_4\tau^3$ uniformly over all exact-defect eight-page books of sufficiently small positive $\tau$. Otherwise take a sequence with $\widehat G=\max(G,s_{(4)})$ satisfying $\widehat G/\tau^3\to0$. Pass to convergent normalized centers and apply curve selection as above to the semialgebraic graph with last coordinate $\widehat G/\tau^3$. The resulting arc has $\widehat G\sim h_0\tau^\nu$ with $h_0>0$ and $\nu>3$. Since $G\le \widehat G$, all eight limits are critical and their axes positively span three-space. Every shared endpoint has height at most $u+\widehat G$.

Choose disjoint open unit windows starting just above $1$ and $2$, with right endpoints below $\nu$ and all endpoints off the slack orders. For each window $(x,x+1)$, the strong trial acts on pages in the window, the Lipschitz bound protects those with $a_i<x$, and the weak trial away from the limiting equators gives gains much larger than $\widehat G$ for $a_i>x+1$, since $x>1$ and $x+1<\nu$. Hence the window axes have no common positive open hemisphere. Taking $x$ between the largest order below $\nu$ and $\nu$ gives the same conclusion for the group of order at least $\nu$, using the strong trial and the Lipschitz bound. Each group needs at least two pages, and $s_{(4)}\le \widehat G$ puts at least four in the last group. Thus the windows are opposite pairs with orders in $(1,2]$ and $(2,3]$.

If a pair's line does not occur later, choose a direction on its limiting equator off the later limiting equators, then project onto the first page's current equator. Sign it for a nonnegative reference derivative on the second page. At the window's turn angle $v=\tau^x$ the two pages lose $o(s_i)$ and have $\widehat G=o(s_i)$. The weak trial clears $u+\widehat G$ on later pages and the Lipschitz bound protects earlier pages. Thus the pair lines transfer forward and both occur in the last group. The finite-angle exclusion of five aligned critical axes separates the two lines. If the first pair's line occurred on two or more pages of the last group, positive spanning would require exactly two on that line, one on the second pair's line and one independent axis. A direction perpendicular to the two lines, signed positive on the independent axis, gives every limiting page a strict equatorial quadratic gain or a positive linear gain. A sufficiently small fixed turn then contradicts $\widehat G\to0$.

There is therefore a unique page $T$ of the last group on the first pair's line. Let $a_*>2$ be the smaller order of the second pair and take

$$
 1<x<\min(a_*-1,\nu/2),\qquad v=\tau^x .
$$

On the first pair's limiting equator, choose a direction near a roll normal of $T$ and off every other later limiting equator. Project it onto the first page's current equator, normalize and choose the sign protecting the second page. Both early pages lose at most $O(v\sqrt{s_i}+v^2)=o(s_i)$. Page $T$ has a quadratic margin near either roll normal since $s_T=O(\widehat G)=o(v^2)$. Every other later page has a weak gain of order $\tau v$, which dominates its slack, $v^2$ and $\widehat G$. The shared edge and every private fit therefore exceed $u+\widehat G$. This proves the full-class bound and hence $s_{(4)}\ge c_4\tau^3$ in the supercubic regime. [Scale windows and line transfer](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

For the upper bound write $I_i$ for the current oriented reference axis and put $P_i=v I_i\cdot t$ at $W=\exp(vt)$. Write the selected pinned branch, weak trial and positive-side strong trial as lower bounds on the surplus of page $i$.

$$
\begin{aligned}
 &s_i+\gamma_i P_i-C(v\sqrt{s_i}+v^2),\\
 &c\tau |P_i|-C(s_i+v^2),\\
 &c P_i-C(s_i+v^2)\qquad(P_i\ge0).
\end{aligned}
$$

Here $\gamma_i$ is the signed reference slope of the selected branch. At a critical limit the strong slope is strictly positive and the weak slope vanishes. These estimates hold with common $0<c\le1$ and $C\ge1$ in a neighborhood of the compact set of pinned-active critical centers. Every supercubic family eventually enters any such neighborhood by the necessary limits above and compactness. All turn angles below tend to zero, so the shared score satisfies $\cos v>u+G$. [Critical-page trials and their slopes](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

The pin gives $s_{(1)}\le G$. If $s_{(2)}>0$, take $v=s_{(2)}/4$ along the first page's current strong axis. Its strong trial gives surplus at least $cv/2-CG$ once $Cv\le c/2$. Each other page retains at least $3v$. If $G<cv/[2(1+C)]$, this endpoint exceeds the optimum. Thus, including $s_{(2)}=0$,

$$
 s_{(2)}\le L_2G,\qquad L_2=8(1+C)/c .
$$

For $0<\xi\le1$, one can choose a unit direction with all eight absolute projections at least $\kappa\xi$, where $\kappa=1/1024$. Up to two specified axes can also be required to have positive projections, provided their sum has length at least $\xi$ when there are two. Take $t_0$ to be the normalized sum, the single specified axis, or any unit direction if none is specified. Parametrize a disk of radius $r_d=\xi/8$ in $t_0^\perp$ by $t=(t_0+y)/|t_0+y|$. The specified projections start at least $\xi/2$ and stay at least $\xi/8$. An axis with tangential projection of norm at least $1/2$ excludes a strip $|I_i\cdot(t_0+y)|<r_d/64$ of width at most $r_d/16$ and area at most $r_d^2/8$. An axis with smaller tangential projection misses this strip throughout the disk because its absolute projection at $t_0$ exceeds $\sqrt3/2$. The eight strips together have area smaller than the disk, and normalization gives the required absolute projections at any point outside them.

Put $Q=C^2+C$, so $Cv\sqrt{s}\le s/4+C^2v^2$, and choose

$$
 N=\max\{L_2,4(Q+1)\},\qquad
 \theta=\frac{c\kappa}{4C(N+1)},\qquad
 d_*=\frac{c\kappa}{4(CN+1)},\qquad
 v=\min\{s_{(4)}/4,\theta\tau\}.
$$

Use $\xi=1$ with no prescribed positive projections and sign the direction so the third page's selected linear term is nonnegative. If $s_{(3)}\ge N(G+v^2)$, that page retains at least $3s_{(3)}/4-Qv^2>G$. Otherwise it uses the weak trial. Each of the first three pages using the weak trial has surplus at least $c\kappa\tau v-CNG-C(N+1)v^2$. This exceeds $G$ if $G<d_*\tau v$, and the five other pages each retain at least $3v>G$. Thus

$$
 G\ge d_*\tau\min\{s_{(4)}/4,\theta\tau\}.
$$

Since $G=o(\tau^3)$, the minimum is eventually $s_{(4)}/4$, giving $C_4=4/d_*$. In particular, $s_{(4)}=o(\tau^2)$ and $s_{(4)}^2=o(G)$ since $s_{(4)}^2/G\le C_4^2G/\tau^2$. On a supercubic semialgebraic arc with $G\sim g\tau^p$, $g>0$, the two bounds give $s_{(4)}/G=\Theta(\tau^{-b})$ with $p-3\le b\le1$.

### How close must the axes come to opposition?

Use the minimum truncated chordal distance from opposition for the current axes,

$$
 \rho=\min\{1,\min_{i<j}|I_i+I_j|\}.
$$

Here $|I_i+I_j|=2\sin((\pi-\angle(I_i,I_j))/2)$. There is a uniform $c_0>0$ such that every supercubic family eventually satisfies $G\ge c_0\tau^3\rho^4$. If $s_{(3)}\le LG$ for a fixed $L$, the stronger bound is $G\ge c_3(L)\tau^3\rho^3$.

Set $b_0=c/(16C)$. In a smaller critical neighborhood every selected reference slope satisfies $\gamma_i\ge-b_0$. If $P_i>0$ and $Qv^2\le b_0P_i$, the page has surplus at least $b_0P_i$. Indeed, for $s_i\ge4b_0P_i$ the selected branch gives $3s_i/4-b_0P_i-Qv^2\ge s_i/4$. For $s_i<4b_0P_i$ the strong trial gives at least $(c-4Cb_0-b_0)P_i\ge b_0P_i$.

The bounds hold directly for $\rho=0$. For $\rho>0$ choose a uniform $d>0$ with $d\le1/4$, $Qd\le b_0\kappa$, $(2C+1)d\le c\kappa$ and $d\le b_0\kappa$. Use the angles

$$
 v_1=d\tau\rho,\qquad v_2=d\tau\rho v_1/4,\qquad v_3=d\tau\rho v_2/4 .
$$

At scale $j=1,2$ put in $J_j$ the pages with $d\tau\rho v_j<s_i<2v_j$. Pages at or above the upper boundary retain at least $v_j$. Pages at or below the lower boundary use the weak trial with projections of magnitude at least $\kappa\rho$, giving at least $(c\kappa-2Cd)\tau\rho v_j\ge d\tau\rho v_j$. If $J_j$ has at most two pages, use the disk estimate to give them positive projections while keeping all absolute projections at least $\kappa\rho$. The positive-side estimate then gives each of these pages at least $b_0\kappa\rho v_j$. At the third scale put $J_3=\{i:s_i<2v_3\}$. If it has at most two pages, give them positive projections in the same way. Each remaining page retains at least $v_3$.

The three page sets are disjoint because $2v_{j+1}=d\tau\rho v_j/2$. Among eight pages one set has at most two members. If $G<d\rho v_3$, its corresponding endpoint takes every page above $u+G$, since $d\tau\rho v_2=4v_3$ and the earlier margins are at least as large. This gives $c_0=d^4/16$. If $s_{(3)}\le LG$ and $G<d\tau\rho v_2/\max(1,L)$, the first three slacks are below both bands $J_1,J_2$. Thus the two disjoint bands use at most five pages, and one has at most two. This again gives an improving endpoint, proving the bound with $c_3(L)=d^3/[4\max(1,L)]$. An arc of exponent $p$ therefore has $\rho=O(\tau^{(p-3)/4})$, improved to $\rho=O(\tau^{(p-3)/3})$ with three terminal pages.

### The current pair in the two-terminal case

If a supercubic semialgebraic arc has two terminal pages, these are the two least-slack pages $T_1,T_2$ on a sufficiently short arc, and $s_{(3)}/G\to+\infty$. Their limiting axes are opposite. Fix $L\ge1$ bounding both terminal slacks by $LG$ and write $\rho_T=|I_{T_1}+I_{T_2}|$. When $\rho_T>0$, the normalized current sum has projection $\rho_T/2$ on each terminal axis. At $v=s_{(3)}/4$, the other six pages retain at least $3v>G$. The two terminal strong trials each give at least $cv\rho_T/2-C(LG+v^2)$. Since $v^2=o(G)$, optimality gives

$$
 \rho_T\le \frac{8[1+C(L+1)]}{c}\frac{G}{s_{(3)}} .
$$

This also holds at exact opposition. The displayed constant depends on the terminal slack bound $L$. Taking $L=L_2$ from the second-slack estimate makes it uniform. The separation here concerns the actual terminal pair.

At $p=11/3$, the three middle slacks all have order $8/3$, so the third-smallest slack satisfies $s_{(3)}=\Theta(\tau^{8/3})$. The two-terminal estimate therefore gives $|I_1+I_2|=O(\tau)$ for the axes of the two least-slack pages. [The three middle slack orders](appendix-e-s08-s01-s18-s06-eight-page-upper-gap.md#sec-appe-round-k4-eight-page-upper-gap)

This bound is uniform for books satisfying $G\le K\tau^{11/3}$ with fixed $K>0$. If uniformity failed, take a sequence with $\tau/\bigl(\tau+|I_1+I_2|\bigr)\to0$. Pass to a subsequence with fixed labels for the two least-slack pages. Semialgebraic curve selection preserves these labels and the inequality $G^3\le K^3\tau^{11}$, and gives an arc with the same vanishing ratio. Its height-gap exponent is at least $11/3$ by the inequality and at most $11/3$ by the eight-page exponent bound. The preceding estimate at equality contradicts the vanishing ratio.
