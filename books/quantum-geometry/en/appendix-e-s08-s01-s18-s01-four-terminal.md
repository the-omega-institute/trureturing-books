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
