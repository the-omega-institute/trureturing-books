# E.8.1.17 How fast can a finite book approach the pinned radius? {#sec-appe-round-k4-critical-exponent}

**Manual derivation.** Join tetrahedra along a common edge $01$ to form a book. Pinning that edge makes its error zero and leaves five edges per page to fit. Turning the frame at the shared vertex $1$ moves two of the four fitting centers on every page. The two private vertices can then be fitted independently on each page. An improvement for the book requires a single direction and angle that work on every page, even as the gains and orientations vary with the defect. [The shared-edge fit and the eight-page construction](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Let $r(e)$ be the sharp pinned radius at defect $e$, and let $M_m(e)$ be the largest free fitting radius among $m$-page books of defect exactly $e$. Approach the critical defect $e_b$ from below and put $\delta=e_b-e>0$ in radians. For each fixed positive integer $m$, there are $c_m,\delta_m>0$ such that

$$
 r(e)-M_m(e)\ge c_m\delta^{\lceil m/2\rceil}
 \qquad (0<\delta<\delta_m).
$$

## Maximizing books and orders of slack

Normalize the gain on the shared edge to $1$, fix the frame at vertex $0$ to $1$, and write $W$ for the frame at vertex $1$. On each page, let $P,Q,S,T$ be its four unit centers. The private height $F(W)$ is the largest minimum of the following five scores over unit quaternions $y,z$.

$$
 y\cdot P,\quad y\cdot WQ,\quad z\cdot S,\quad z\cdot WT,\quad y\cdot z
$$

The adjacent dot products in the cycle $P,Q,T,S$ are the four face cosines. Conversely, any four unit centers are realized by taking the three gains from $0$ to be $1$ and assigning gains $QP^{-1},PS^{-1},ST^{-1}$ to the directed edges $12,23,31$, respectively. The private frames are $yP^{-1},zS^{-1}$. Since private frames are chosen independently on each page, the book's height at $W$ is

$$
 B(W)=\min\{\operatorname{Re}W,F_1(W),\ldots,F_m(W)\}.
$$

Put

$$
 \begin{gathered}
 k=\cos e,\qquad k_b=\cos e_b,\qquad \tau=k-k_b,\\
 K=\cos(e/2),\qquad H=\sin(e/2),\qquad
 u=\cos r(e),\qquad u_b=u(e_b),\\
 j=u/K,\qquad h=\sqrt{1-j^2},\qquad u=1-2j^2.
 \end{gathered}
$$

Since $dk/de=-\sin e$ and $\pi/2<e_b<\pi$, on the subcritical side $\tau>0$ and $\tau\sim\sin(e_b)\delta$. Exact defect means that all face cosines are at least $k$ and at least one equals $k$. These conditions, the unit constraints and the scores are polynomial in real quaternion coordinates. Since a higher cosine means a smaller radius, $\cos M_m(e)$ is the minimum of $\max_W B(W)$ over books of exact defect $e$. All the optima are attained by compactness. The optimized heights are continuous in their center data because the fitting variables range over fixed compact spheres. Quantifier elimination gives semialgebraic graphs for the optima. Semialgebraic choice selects a book attaining the minimum for every $\tau$ in a short positive interval. Its center coordinates are bounded and semialgebraic, so the selected book has a limit as $\tau\downarrow0$.

Set $G=\cos M_m(e)-u$. The strict inequality for every finite book below $e_b$ gives $G>0$. The function $u$ is the positive root of $4u^2+(1+k)u-(1+k)=0$, so $G$ is semialgebraic. If $G$ has a positive limit, the radius deficit is bounded below by a positive constant and the claimed power bound follows. Otherwise the one-variable semialgebraic Puiseux expansion gives

$$
 G\sim b\,\tau^p,\qquad b>0,\qquad p\in\mathbb Q_{>0}.
$$

Since $0<u_b<1$, the radius deficit then satisfies $r(e)-M_m(e)\sim G/\sqrt{1-u_b^2}$. Thus $p$ is also the radius exponent $p_m$ in $\delta$. Page $i$ has semialgebraic pinned slack $s_i=F_i(1)-u\ge0$. On a smaller interval each slack is identically zero, with order $a_i=+\infty$, or has the following form. Order zero means positive limiting slack.

$$
 s_i\sim b_i\tau^{a_i},\qquad b_i>0,\qquad a_i\in\mathbb Q_{\ge0}.
$$

## How a page responds to the direction of a turn

Take $W=\exp(vt)$, where $t$ is a unit imaginary quaternion and $v>0$ is a small angle. Each moving center changes its cosine by at most $v$, so every page satisfies

$$
 F_i(\exp(vt))\ge u+s_i-v.
$$

For a page whose slack tends to zero, write the pinned pairs as $A m_1\pm U_1$ and $B n_1\pm V_1$, with unit mean directions $m_1,n_1$ and $A,B\ge K$. The pinned slack estimate gives $s\ge c(|m_1+n_1|^2+A+B-2K)$, where $s$ is the slack of this page and $c>0$ can be chosen uniformly near $e_b$. The two terms measure the gains in height from departing from opposed means and from increasing their lengths beyond $K$. [Pinned equality and the slack estimate](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Right multiplication of centers and private points by $m_1^{-1}$ sets $m_1=1$ and preserves the left action of $W$. In these coordinates the actual centers are within $O(\sqrt{s})$ of the reference centers

$$
 P_0,Q_0=K\pm HU,\qquad S_0,T_0=-K\pm HV.
$$

The unit imaginary directions $U,V$ come from the first half-difference and the imaginary projection of the second one, respectively. The cross-pair face constraints give $d=U\cdot V\ge d_{\min}-O(\sqrt{s})$, with $d_{\min}=(1+3k)/(1-k)$. Since $d_{\min}(e_b)=-u_b>-1$, the reference directions considered here cannot be opposite. Take the oriented unit axes $I,I'$ along $U-V,U+V$, respectively, and write

$$
 U=DI+EI',\qquad V=-DI+EI',\qquad
 D=\sqrt{(1-d)/2},\qquad E=\sqrt{(1+d)/2}.
$$

When $U=V$, take $I'=U$ and choose a unit $I$ perpendicular to $U$. The choices can be made semialgebraically, so the axes of each page have limits. Write $N=II'$. Both reference private pairs $y_0=j+hJ,\ z_0=-j+hJ$, with $J=\pm N$, give five equal cosines $u$.

At either reference pair the first four cosine variations in the private variables can be prescribed independently. For $y$, the two variations fix the components along $1,U$, and the $J$ component enforces tangency. The equations for $z$ use $1,V,J$. Since $y_0-z_0=2j$, the variation in the mutual cosine equals $-j/K$ times the sum of the four private variations. If shifting the four centers gives variations with sum $L$ at the reference pair, tangent corrections can therefore equalize all five total variations at $L/(4+K/j)$. Normalizing the private points gives an error of order $O(s+v^2)$ in each cosine.

At the pin, the average of the sums $L_+,L_-$ for $J=\pm N$ is $2j(A+B-2K)-jB|1+n_1|^2=O(s)$. The attainable height for either sign is bounded above by $F(1)=u+s$, so each sum is bounded above by $O(s)$. The average then gives $|L_\pm|=O(s)$. Along $W=\exp(vt)$, the reference derivative sum is $H\{j(U-V)\cdot t-hJ\cdot[t\times(U+V)]\}$. For $J=-N$ it is $2H(jD+hE)(t\cdot I)$, and for $J=+N$ it is $2H(jD-hE)(t\cdot I)$. Taking the larger signed gain gives

$$
 F(\exp(vt))\ge u+\frac{2Hv}{4+K/j}
       \big[jD(t\cdot I)+hE|t\cdot I|\big]-C(s+v^2).
$$

The error includes the $O(v\sqrt{s})$ from using the reference derivative for the actual centers. This estimate also holds for the stated choice of axes when $U=V$. For $t\cdot I>0$, the linear factor $jD+hE$ has a uniform positive lower bound. For $t\cdot I<0$, the corresponding factor is $hE-jD$. The identities

$$
 (hE-jD)(hE+jD)=\frac{u+d}{2},\qquad
 \frac{d d_{\min}}{dk}=\frac{4}{(1-k)^2},\qquad
 \frac{du}{dk}=\frac{1-u}{8u+1+k}.
$$

show that $d_{\min}+u$ increases with positive derivative at $k_b$, and hence $hE-jD\ge c\tau-C\sqrt{s}$. Absorbing $v\sqrt{s}$ into the error gives a weak gain bound valid in every direction.

$$
 F(\exp(vt))\ge u+c\tau v|t\cdot I|-C(s+v^2).
$$

Among pages whose slack tends to zero, call a limiting page critical if its reference $d$ tends to $-u_b$. If the limit of $d$ is larger, the factor $c\tau$ in the last bound can be replaced by a positive constant. For a critical page, a fixed direction in the positive open hemisphere of its limiting oriented axis also gains a positive multiple of $v$, with error $O(s+v^2)$. These two rates determine which pages can obstruct a displacement at a given scale.

## Each scale requires at least two critical pages

Take $1<x<p-1$ with $x,x+1$ distinct from every finite $a_i$, and put $v=\tau^x$. If $a_i<x$, the slack dominates both $v$ and $G$, so the Lipschitz bound clears the target height $u+G$. If $a_i>x+1$, then $s_i,v^2,G$ are all $o(\tau v)$. The weak gain clears the target off the page's limiting equator, including when $a_i=+\infty$.

The remaining pages satisfy $x<a_i<x+1$, so $s_i=o(v)$. A noncritical page clears the target in every fixed direction off its limiting equator. A critical page clears it in the positive open hemisphere of its limiting oriented axis. If those critical pages shared a direction in their positive open hemispheres, their intersection would be open and a direction could be chosen there off all other relevant limiting equators. With no critical pages in the group, one could simply avoid those equators. Finitely many great circles cannot fill an open set on the sphere, and the chosen direction retains its projection margins as the parameter approaches the critical value. The shared edge also satisfies $\cos v>u+G$ since $u_b<1$. The whole book would then exceed its optimum $\max_W B(W)=u+G$. Thus each such interval contains at least two critical pages. If there are exactly two, their limiting axes are opposite, since the sum of two nonopposite unit axes points into both positive hemispheres.

The terminal group $a_i\ge p$ also contains at least two critical pages. Choose $0<x<p$ larger than every finite order below $p$ and take $v=\tau^x$. The Lipschitz bound clears the target on all pages of order below $p$. In the terminal group $s_i,G=o(v)$, so the same open-hemisphere argument applies. If this group has exactly two critical pages, their limiting axes are opposite as well.

Put $n=\lceil m/2\rceil$. If $p>n$, one can choose $n-1$ disjoint open unit intervals inside $(1,p)$ with endpoints avoiding all finite orders. For example, use left endpoints $1+\eta+j_0(1+\eta)$ for integers $0\le j_0<n-1$ and sufficiently small $\eta>0$. Together with the terminal group these require at least $2n$ critical pages. For odd $m$ this already exceeds the page count. For even $m$, each group has exactly two critical pages and the groups account for every page. The two opposite limiting axes of each group define a single unoriented line. For an interval $(x,x+1)$, the pages with order above $x+1$ are precisely those in the groups to its right, including the terminal group.

## With an even page count the lines must coincide

Consider an interval group whose limiting line differs from all the lines to its right. We can turn along the reference equator of one of its pages and preserve the pinned slack on the other. This requires estimates for the actual maximizing private fits on the two pages.

At the pin of a critical page, exactly the two signed pairs above attain the optimum. The four center constraints force $\operatorname{Re}y\ge j,\ \operatorname{Re}z\le-j$. Equality in the mutual cosine forces $y-z=2j$, with common imaginary part perpendicular to $U,V$. Weight the first four cosines by $j/K$ and the mutual cosine by $1$. For the opposed reference at the pin their weighted sum is

$$
 1+2j^2-\frac12|y-z-2j|^2.
$$

Set the five cosines equal to a common height. The first four private variations are independent, and the positive weights give the unique relation among all five private derivatives. Including the height variable gives full constraint rank. On the equality tangent space the height derivative is zero. A null vector of the weighted Hessian would have $\dot y=\dot z$ perpendicular to $1,U,V,J$, forcing both private variations to vanish. Thus the linearized equality and stationarity system is invertible. The implicit function theorem gives two smooth feasible branches, allowing the four centers and $W$ to vary independently. Compactness sends all nearby maximizers into neighborhoods of the two pinned pairs. Constraint independence persists, so their stationary multipliers, extended by zeros on slack constraints, converge to the unique strictly positive multipliers at the pin. All five constraints are therefore active at nearby optima, and the private height is the greater of the two branch heights.

On each interval page, select a branch attaining $u+s_i$ at its actual pin. At each current parameter the two signed reference pairs still satisfy the equality and stationarity conditions at the reference centers. By the derivative sum and the weight relation above, the branch derivative with respect to $W$ there is parallel to its oriented axis $I_i$. Smoothness gives a derivative difference of $O(\sqrt{s_i})$ at the actual centers and a uniform quadratic Taylor remainder.

Choose a unit direction on the first page's limiting equator with nonzero projection onto every line to the right. Each distinct right-hand line excludes only two points on this equator. Project the chosen direction onto the first page's reference equator at the current $\tau$ and normalize. Choose its sign so that the reference directional derivative of the selected branch on the second page is nonnegative. The reference derivative on the first page is zero, and the absolute projections on all right-hand axes stay bounded below. For $v=\tau^x$, both interval pages now satisfy

$$
 F_i(\exp(vt))\ge u+s_i-O(v\sqrt{s_i}+v^2).
$$

Since $a_i<x+1<2x$, the error is $o(s_i)$. Since $a_i<x+1<p$, also $G=o(s_i)$. Both pages clear the target. The lower-order pages still clear it by the Lipschitz bound, and the groups to the right do so by the weak gain away from their equators. The shared edge clears it too, giving a contradiction. Hence the limiting line of each interval group coincides with a line to its right. Starting with the last interval and proceeding backwards puts every line on the terminal group's line. If there are no interval groups, both pages already belong to the terminal group.

## The critical equator rules out the final case

Choose a unit direction $t$ perpendicular to the common line. On each page of the limiting book this direction lies on the critical equator. Write $t=\xi I'+\zeta N$ with $\xi^2+\zeta^2=1$. At the critical parameter, $D=h,\ E=j,\ Hj=K$. Left multiply by $W^{-1/2}$ and put $\ell=\sin(v/2)$ and $\gamma=\cos(v/2)$. The pair means are $\gamma K-\ell HtU$ and $-\gamma K-\ell HtV$, and the half-differences are $\gamma HU-\ell Kt$ and $\gamma HV+\ell Kt$. Starting with the pair for $J=-N$, take tangent vectors in the coordinates $(1,I,I',N)$ given by

$$
 \begin{aligned}
 Y&=(u_b\xi/j,\ j^3\zeta/h^2,\ -\zeta/h,\ u_b\xi/h),\\
 Z&=(u_b\xi/j,\ j^3\zeta/h^2,\ \zeta/h,\ -u_b\xi/h).
 \end{aligned}
$$

Normalizing $y_0+\ell Y,z_0+\ell Z$ cancels all five first variations. The weighted identity above gives the coefficient of $\ell^2$ in the weighted sum of the five moved cosines.

$$
 \begin{aligned}
 &-2j^2-\tfrac12|Y-Z|^2-2[(tU)\cdot Y+(tV)\cdot Z]\\
 &\qquad=\left(8u_b-\frac{2u_b^2}{h^2}-2j^2\right)\xi^2
 +\left(\frac{2}{h^2}-6j^2\right)\zeta^2 .
 \end{aligned}
$$

Here $j,h$ take their critical values. [The critical equator calculation](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

From $3/10<u_b<301/1000$, $j^2=(1-u_b)/2$ and $h^2=(1+u_b)/2$, the two coefficients exceed $7u_b-1$ and $3u_b$, respectively. Tangent corrections of order $\ell^2$ equalize the five quadratic coefficients at the weighted coefficient divided by $1+4j/K$. The normalized private points thus give five actual cosines strictly above $u_b$. Take a single positive $v$ small enough for all the limiting pages and for $\cos v>u_b$. At this fixed $W$, continuity gives a height bounded strictly above $u_b$ in the selected books for sufficiently small $\tau$. This contradicts $\cos M_m(e)\to u_b$.

Thus $p_m\le\lceil m/2\rceil$ whenever the optimized deficit tends to zero. The positive leading Puiseux coefficient gives the stated uniform power lower bound. For eight pages, the shifted eight-page construction supplies the other inequality. Its free radius at exact defect $e$ lies within $C\delta^3$ of $r(e)$, so the optimized deficit is at most that large and tends to zero. There are $c,C,\delta_0>0$ such that

$$
 c\delta^4\le r(e)-M_8(e)\le C\delta^3
 \qquad (0<\delta<\delta_0).
$$

The optimized eight-page deficit has leading term $a_8\delta^{p_8}$ with $a_8>0$ and $3\le p_8\le4$. The exact exponent $p_8$ and its leading coefficient $a_8$ remain open. [The shifted eight-page construction](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

## Nine pages with a quartic deficit

The innermost displacement need only be controlled in one axial coordinate. Two opposite shifted pages control that coordinate, and two unshifted pages on the same axes control its small values, including the equator. This gives a physical nine-page book of exact defect $e$ and free radius $R_9(e)$ with
$$
 r(e)-R_9(e)=\Theta(\delta^4),\qquad \delta=e_b-e\downarrow0.
$$

**Orientations and gains.** In the common right-handed imaginary basis $(e_0,e_1,e_2)$, take eight ordered integer pairs $(A_i,B_i)$ as follows.

| $i$ | $A_i$ | $B_i$ |
|---|---|---|
| 1 | $(99998,-588,40)$ | $(588,99998,-193)$ |
| 2 | $(316,80488,59343)$ | $(1185,-59343,80480)$ |
| 3 | $(-99998,551,-69)$ | $(551,99998,-135)$ |
| 4 | $(-322,-80501,-59326)$ | $(1189,-59325,80493)$ |
| 5 | $(0,0,1)$ | $(99988,-1574,0)$ |
| 6 | $(0,0,1)$ | $(1139,99994,0)$ |
| 7 | $(0,0,-1)$ | $(99987,-1588,0)$ |
| 8 | $(0,0,-1)$ | $(1184,99993,0)$ |

Normalize $A_i$ to $a_i$ and $|A_i|^2 B_i-(A_i\cdot B_i)A_i$ to $b_i$. Set $I_i=-a_i$, $I_i'=b_i$, $N_i=I_iI_i'$. Use $K=\cos(e/2)$, $H=\sin(e/2)$, $k=\cos e$, and the pinned height $u=\cos r(e)$ with $1-2(u/K)^2=u$. For fixed positive constants $A,B$ chosen below, assign shifts
$$
 s_1=\cdots=s_4=A\delta^2,\qquad
 s_5=s_7=0,\qquad s_6=s_8=B\delta^3.
$$
On each of these eight pages take
$$
\begin{aligned}
 a&=K-s_i/8,\quad b=\sqrt{1-a^2},\quad d=(k+a^2)/(1-a^2),\\
 D&=\sqrt{(1-d)/2},\quad E=\sqrt{(1+d)/2},\\
 U&=DI_i+EI_i',\qquad V=-DI_i+EI_i',\\
 P&=a+bU,\qquad Q=\exp(s_i I_i)(a-bU),\\
 S&=-a+bV,\qquad T=\exp(s_i I_i)(-a-bV).
\end{aligned}
$$
The signed rotations are $\exp(s_i I_i)=\cos s_i-a_i\sin s_i$. The ninth page is axial, with $a=K$, $b=H$, $s_9=0$ and $U=V=U_9=(100000,17,-2)/|(100000,17,-2)|$ in the same center formulas. Give all spokes unit gain and the cyclic rim gains $g_{12}=QP^{-1}$, $g_{23}=PS^{-1}$, $g_{31}=ST^{-1}$, with inverse gains on reverse edges. The two cross-face cosines on each nonaxial page are $P\cdot S=Q\cdot T=k$. The other two are
$$
 (2a^2-1)\cos s_i+2abD\sin s_i.
$$
Their $s_i$ derivative at $(e_b,0)$ is $2K(Hh-1/4)>0$, where $j=u/K$, $h=\sqrt{1-j^2}$ and $Hj=K$ at $e_b$. Thus all four face cosines are at least $k$ for small $\delta>0$, with equality on the cross-faces. On the axial page the within-pair cosines equal $k$ and the cross-face cosines are at least $k$. Every page has exact defect $e$.

**The critical cover.** For $W=\exp X$, write $v=|X|$ with $0\le v\le\pi$ and $t=X/v$ for $v>0$. At $e=e_b$ all shifts vanish and the eight nonaxial pages have $D=h,E=j$. The weighted two-column estimate of Section E.8.1.15.7 uses $c=a_i\cdot t$, $p=b_i\cdot t$, $q=N_i\cdot t$ and $w=\tan(v/2)$. Apply its three strict inequalities $c+wR>0$, $G>0$, $(1+wb)^2-w^2|a_0|^2>0$ (with the auxiliary quantities of that estimate). The certificate `certify_quartic_nine_pages` covers the six full cube faces $t=L/|L|$, with one coordinate of $L$ fixed to $\pm1$ and the other two in $[-1,1]$. It includes the closed interval $0\le w\le1/\sqrt8$. Every terminal box has a nonaxial page with strictly positive lower bounds for $c$ and all three margins. The six charts, in coordinate order and negative-before-positive sign order, visit $32033,32029,25035,25027,47797,47819$ boxes. Their minimum certified margins, in units of $10^{-14}$, are $160021263,1429660186,1471364789,439993975,507068693,127259130$. The calculation uses outward integer intervals with at most $200000$ boxes per chart. The difference-of-squares identity and the uniform Lipschitz estimate in the private half-difference variable from the two-column argument therefore bound the selected page's best private height by $u-\eta v^2$ for some $\eta>0$ throughout $0<v\le2\arcsin(1/3)$.

For larger displacements use the support polytope with vertices
$$
 \{h a_i\pm j b_i:1\le i\le8\}\ \cup\ \{\pm U_9\}.
$$
The alternating determinants of the four triples obtained by omitting one of the first four integer axes are
$$
 (214203407000,\ 13952388370,\ 214202894130,\ 13851679190).
$$
These positive cofactors give a positive linear relation and rank three, so the normalized axes positively span imaginary three-space. Their multiples $h a_i$ are midpoints of polytope vertices, hence the origin is interior. For every triple of distinct vertices $a,b,c$ and either orientation $n=\pm(b-a)\times(c-a)$, the interval check either finds a vertex $z$ with $n\cdot(z-a)>0$ or certifies
$$
 n\cdot a>0,\qquad (n\cdot a)^2-h^2|n|^2>0.
$$
The latter check retains 32 oriented triples with minimum squared margin $9562248506/10^{14}$. Each facet contains a noncollinear triple, so every facet plane has distance greater than $h$ from the origin. The polytope contains a ball of radius strictly greater than $h$. In every direction there is consequently a page with response $g=\max(-t\cdot U,t\cdot V)>h$. On $2\arcsin(1/3)\le v\le r(e_b)$ the annular bound of Section E.8.1.15.7 gives $f(v)\le h$, and $g>f(v)$ makes one pair mean norm strictly less than $u$. Together with the inner cover this excludes every $0<v\le r(e_b)$. [Interval certificate](../replay/two-page-quaternion-check.py)

**The scales below the transition.** With shared potentials $x_0=1$, $x_1=W$ and private potentials $x_2=yP^{-1}$, $x_3=zS^{-1}$ on each page, let $F_i(W)$ denote the largest minimum of the five private cosines $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$, over unit $y,z$. The shared and private cosines give
$$
 \cos R_9(e)=\max_W\min\{\operatorname{Re}W,F_1(W),\ldots,F_9(W)\}.
$$
For a nonaxial page near $W=1$, the two nondegenerate reference branches of the cubic construction apply at
$$
 X_i'=\log(\exp X\exp(s_i I_i))=X+s_i I_i+O(s_i v),\qquad
 x_i'=a_i\cdot X_i'=a_i\cdot X-s_i+O(s_i v).
$$
Write $v'=|X_i'|$. With $u_a=u(a)$ the pinned height at opposed means $\pm a$, $j_a=u_a/a$, $h_a=\sqrt{1-j_a^2}$, these branches have expansions
$$
\begin{aligned}
 F_i(W)&=\max(F_+,F_-),\\
 F_+&=u_a+\lambda_+ x_i'+O(v'^2),\qquad
 F_-=u_a-\lambda_- x_i'+O(v'^2),\\
 \lambda_+&=\frac{2b(h_aE-j_aD)}{4+a/j_a},\qquad
 \lambda_-=\frac{2b(j_aD+h_aE)}{4+a/j_a}.
\end{aligned}
$$
Uniformly near the critical parameters, $u_a\le u-\alpha s_i$ for some $\alpha>0$, $|\lambda_+|\le C(\delta+s_i)$, and $\lambda_-$ is bounded below by a positive constant. At $w=0$ the critical inner cover supplies closed direction sets with $c$ uniformly positive and the quadratic coefficient of $F_+$ uniformly negative, since its critical linear derivative vanishes and the best private height has the certified quadratic loss. Smooth dependence extends these strict bounds to fixed neighborhoods of the sets.

Choose a fixed sufficiently small $v_*>0$. Fix a sufficiently large $C_0$, then $L$, then $A$, and finally $B$, independently of $\delta$. For sufficiently small $\delta$ we have $LA\delta^2<C_0\delta<v_*$. The regions away from the identity are excluded up to the moving endpoint $v=r(e)$ by compactness and the strict critical cover, while $v>r(e)$ is excluded by the shared edge itself. Inside $v_*$ the following choices suffice.

- For $C_0\delta\le v\le v_*$, choose a page from the critical inner cover. The direction changes by $O(s_i/v)=O(\delta)$ and $v/2\le v'\le2v$. On that page the first branch is at most $u_a+C' \delta v'-\eta' v'^2\le u_a$ for large $C_0$, and the second is at most $u_a$ by its strictly negative linear slope.
- For $LA\delta^2\le v\le C_0\delta$, positive spanning supplies a page among $1$–$4$ with $a_i\cdot X\ge\kappa v$ for some fixed $\kappa>0$. With $L$ large, $x_i'\ge\kappa v/2$ and $v'\le2v$. Both branches are bounded by $u-\alpha A\delta^2+C'(\delta v+v^2)\le u$ for sufficiently large $A$.
- Put $V_0=LA$, $s_{\rm in}=B\delta^3$. For $v\le V_0\delta^2$ and $|X\cdot e_2|\ge2s_{\rm in}$ choose the shifted polar page $6$ or $8$ whose $a_i$ has positive projection on $X$. Then $x_i'\ge s_{\rm in}/2$, $v'\le2v$, and both branches are at most $u-\alpha B\delta^3+C''V_0\delta^3+O(\delta^4)\le u$ with $B>C''V_0/\alpha$.
- For $v\le V_0\delta^2$ and $|X\cdot e_2|<2s_{\rm in}$ choose the unshifted polar page $5$ or $7$ with $x_i'=|X\cdot e_2|$. The strong branch has nonpositive linear change, and both branches are bounded by $u+C\delta|X\cdot e_2|+Cv^2=u+O(\delta^4)$. This also handles the equator and $X=0$.

The constants in these bounds are uniform, using $s_i\le\delta$ for small $\delta$. Thus $\cos R_9(e)\le u+C_1\delta^4$.

**A common improving endpoint.** Take $X=(s_{\rm in}/20)e_2$ for all nine pages. Every shifted page has $s_i\ge s_{\rm in}$ for small $\delta$, hence $x_i'\le-19s_i/20+O(s_i v)$. If $u'_b$ denotes the derivative of $u(a)$ at $K(e_b)$, the strong branch on that page has height at least
$$
 u+s_i\left(\tfrac{19}{20}\lambda_-^b-\tfrac18u'_b\right)-O(\delta s_i+s_i^2).
$$
The critical ratio $\lambda_-^b/u'_b=Hh>1/2$ makes this gain at least a positive multiple of $s_i$. On page $5$ the weak branch gains at order $\delta s_{\rm in}$, since $(hE-jD)(hE+jD)=(d_{\min}+u)/2$ has a simple zero in $e$ at $e_b$ and $\lambda_+\asymp\delta$ on the left. On page $7$ the strong branch gains at order $s_{\rm in}$. The $O(s_{\rm in}^2)$ remainders are smaller than both gains.

For the axial page, the pinned private points $y=j+hJ$, $z=-j+hJ$ allow any unit imaginary $J\perp U_9$. Choose it to maximize the first variation in direction $t=e_2$. The sum of the four moving-center derivatives is $2Hh|e_2\times U_9|>0$. The four independent private tangent derivatives and the mutual derivative relation of Section E.8.1.15.7 make all five derivatives equal to this sum divided by $4+K/j$. The transverse factor is fixed and nonzero, so this page admits a gain of order $s_{\rm in}$ at the same endpoint. The shared cosine tends to $1>u(e_b)$, and private choices on different pages are independent once $W$ is fixed. Consequently $\cos R_9(e)\ge u+c_1\delta^4$ for some $c_1>0$.

The derivative of $\arccos$ has magnitude bounded above and below near the critical height. This yields the matching quartic order for the displayed family. By maximizing over physical nine-page books and using finite-book nonattainment below $e_b$,
$$
 0<r(e)-M_9(e)\le C_2\delta^4,\qquad 4\le p_9\le5.
$$
The upper exponent bound uses the universal nine-page estimate above. The exact optimized exponent $p_9$, as well as the possibility of a quartic eight-page construction, remains open.
