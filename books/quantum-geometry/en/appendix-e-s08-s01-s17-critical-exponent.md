# E.8.1.18 How fast can a finite book approach the pinned radius? {#sec-appe-round-k4-critical-exponent}

**Manual derivation.** Join tetrahedra along a common edge $01$ to form a book. Pinning that edge makes its error zero and leaves five edges per page to fit. Turning the frame at the shared vertex $1$ moves two of the four fitting centers on every page. The two private vertices can then be fitted independently on each page. An improvement for the book requires a single direction and angle that work on every page, even as the gains and orientations vary with the defect. [The shared-edge fit and the eight-page construction](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Let $r(e)$ be the sharp pinned radius at defect $e$, and let $M_m(e)$ be the largest free fitting radius among $m$-page books of defect exactly $e$. Approach the critical defect $e_b$ from below and put $\delta=e_b-e>0$ in radians. For each fixed positive integer $m$, there are $c_m,\delta_m>0$ such that

$$
 r(e)-M_m(e)\ge c_m\delta^{\lceil m/2\rceil}
 \qquad (0<\delta<\delta_m).
$$

For seven and nine pages the lower bounds sharpen to $c_7\delta^3$ and $c_9\delta^4$, respectively. The nine-page construction below makes the latter order exact. For eight pages the optimized exponent lies in $[3,11/3]$.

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

For a page whose slack tends to zero, write the pinned pairs as $A m_1\pm U_1$ and $B n_1\pm V_1$, with unit mean directions $m_1,n_1$ and $A,B\ge K$. Write $s=F(1)-u$. The common-perpendicular construction in Section E.8.1.16.2 and the slack estimates in Section E.8.1.16.7 give bounds uniform near the critical defect as follows.

Choose a unit quaternion $w$ perpendicular to $U_1,V_1,m_1-n_1$, oriented so that $\sigma=w\cdot m_1=w\cdot n_1\ge0$. At a raised target height $x=u+\epsilon$, set $\lambda=x/K$, $\beta=\sqrt{1-\lambda^2(1-\sigma^2)}-\lambda\sigma$, $y=\lambda m_1+\beta w$ and $z=\lambda n_1+\beta w$. The four center cosines are at least $x$, and

$$
 y\cdot z-x=1-(x/K)^2(1-m_1\cdot n_1)-x.
$$

At $x=u$ the right side equals $(j^2/2)|m_1+n_1|^2$. Near $e_b$, both $K$ and $j$ have positive lower bounds, and the gap from $u$ to $K$ is bounded below. The derivative of the right side in $x$ is therefore uniformly bounded in a fixed neighborhood of $u$. Take $\epsilon=c_1|m_1+n_1|^2$ with a sufficiently small uniform $c_1>0$. Then $x<K$ and the mutual cosine is still at least $x$, giving $s\ge c_1|m_1+n_1|^2$.

Using the same $w$, take separate ratios $x/A,x/B$ in place of $\lambda$ and the corresponding positive roots to make each private point a unit quaternion. The four center cosines are again at least $x$. Both points have positive projection onto $w$, and their perpendicular components have lengths at most $x/A,x/B$, respectively. Their mutual angle is thus at most $\arcsin(x/A)+\arcsin(x/B)$. Since $2\arcsin(u/K)=r(e)$ and

$$
 -\frac{\partial}{\partial a}\arcsin(u/a)
   =\frac{u}{a\sqrt{a^2-u^2}},\qquad K\le a\le1,
$$

at $x=u$ this angle bound lies below $r(e)$ by at least $c_2(A+B-2K)$ with $c_2=u_b/2$, since $a\le1$ and $u\ge u_b/2$ near the critical defect. The derivative in $x$ of $\arccos x-\arcsin(x/A)-\arcsin(x/B)$ is also uniformly bounded in the fixed neighborhood, shrinking it if necessary. Hence for a sufficiently small uniform $c_3>0$, the height $x=u+c_3(A+B-2K)$ still gives $y\cdot z\ge x$. This proves $s\ge c_3(A+B-2K)$. Taking the larger of the two slack bounds yields

$$
 s\ge c\big(|m_1+n_1|^2+A+B-2K\big)
$$

with $c=\min(c_1,c_3)/2>0$ independent of the page and of $e$ near $e_b$. [Pinned equality and the slack estimate](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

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

At either reference pair the first four cosine variations in the private variables can be prescribed independently. For $y$, the two variations fix the components along $1,U$, and the $J$ component enforces tangency. The equations for $z$ use $1,V,J$. Since $y_0-z_0=2j$, the variation in the mutual cosine equals $-j/K$ times the sum of the four private variations. If the displacements from the four reference centers give cosine changes with sum $L$ at the reference pair, tangent corrections can therefore equalize all five total variations at $L/(4+K/j)$. Normalizing the private points gives an error of order $O(s+v^2)$ in each cosine.

At the pin, the average of the sums $L_+,L_-$ for $J=\pm N$ is $2j(A+B-2K)-jB|1+n_1|^2=O(s)$. The attainable height for either sign is bounded above by $F(1)=u+s$, so each sum is bounded above by $O(s)$. The average then gives $|L_\pm|=O(s)$. Along $W=\exp(vt)$, only $Q,T$ move among the four reference centers, and the sum of the four center cosine derivatives is $H\{j(U-V)\cdot t-hJ\cdot[t\times(U+V)]\}$. For $J=-N$ it is $2H(jD+hE)(t\cdot I)$, and for $J=+N$ it is $2H(jD-hE)(t\cdot I)$. Taking the larger signed gain gives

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

The opposed reference centers for a critical page have independent directions $U,V$. At the pin of these reference centers, exactly the two signed pairs above attain the optimum. The four center constraints force $\operatorname{Re}y\ge j,\ \operatorname{Re}z\le-j$. Equality in the mutual cosine forces $y-z=2j$, with common imaginary part perpendicular to $U,V$. Weight the first four cosines by $j/K$ and the mutual cosine by $1$. For the opposed reference at the pin their weighted sum is

$$
 1+2j^2-\frac12|y-z-2j|^2.
$$

Set the five cosines equal to a common height. The first four private variations are independent, and the positive weights give the unique relation among all five private derivatives. Including the height variable gives full constraint rank. On the equality tangent space the height derivative is zero. A null vector of the weighted Hessian would have $\dot y=\dot z$ perpendicular to $1,U,V,J$, forcing both private variations to vanish. Thus the linearized equality and stationarity system is invertible. The implicit function theorem gives two smooth feasible branches, allowing the four centers and $W$ to vary independently. Compactness sends all nearby maximizers into neighborhoods of the two pinned pairs. Constraint independence persists, so their stationary multipliers, extended by zeros on slack constraints, converge to the unique strictly positive multipliers at the pin. All five constraints are therefore active at nearby optima, and the private height is the greater of the two branch heights.

Near a critical page, a higher-branch pin height of $u+s$ gives an exact reflected lower bound for the other branch. Symmetric physical pages attain it. [The two signed fitting heights at the pin](appendix-e-s08-s01-s18-s04-signed-pin.md#sec-appe-round-k4-signed-pin)

On each interval page, select a branch attaining $u+s_i$ at its actual pin. At each current parameter the two signed reference pairs still satisfy the equality and stationarity conditions at the reference centers. By the derivative sum and the weight relation above, the branch derivative with respect to $W$ there is parallel to its oriented axis $I_i$. Smoothness gives a derivative difference of $O(\sqrt{s_i})$ at the actual centers and a uniform quadratic Taylor remainder.

Choose a unit direction on the first page's limiting equator with nonzero projection onto every line to the right. Each distinct right-hand line excludes only two points on this equator. Project the chosen direction onto the first page's reference equator at the current $\tau$ and normalize. Choose its sign so that the reference directional derivative of the selected branch on the second page is nonnegative. The reference derivative on the first page is zero, and the absolute projections on all right-hand axes stay bounded below. For $v=\tau^x$, both interval pages now satisfy

$$
 F_i(\exp(vt))\ge u+s_i-O(v\sqrt{s_i}+v^2).
$$

Since $a_i<x+1<2x$, the error is $o(s_i)$. Since $a_i<x+1<p$, also $G=o(s_i)$. Both pages clear the target. The lower-order pages still clear it by the Lipschitz bound, and the groups to the right do so by the weak gain away from their equators. The shared edge clears it too, giving a contradiction. Hence the limiting line of each interval group coincides with a line to its right. Starting with the last interval and proceeding backwards puts every line on the terminal group's line. If there are no interval groups, both pages already belong to the terminal group.

## One extra page in a seven- or nine-page book

Suppose $m=7$ or $9$ and $p>(m-1)/2$. Use $(m-3)/2$ disjoint open unit intervals in $(1,p)$, as in the preceding count. With the terminal group this requires $m-1$ critical pages. Each group has two critical pages unless the one extra page is critical and belongs to a group, which then has three. Three critical axes in a group span at most a plane. Three independent axes would allow a vector with dot product $1$ against each axis, giving a common positive open hemisphere.

The extra page may have limiting slack zero and a limiting $d$ greater than $-u_b$, even with $U,V$ converging to the same direction. At such a noncritical page we need a bound that retains its actual pinned slack along a direction whose first variation is small. Write $s=F(1)-u$, and use the right-normalized centers $A\pm U_1$ and $Bn_1\pm V_1$. The slack estimate gives $A,B=K+O(s)$ and $|1+n_1|=O(\sqrt{s})$.

Let $b_0=u+s$. At a pinned maximizing pair all five scores equal $b_0$ for sufficiently small $\tau$. Indeed, every limiting maximizer is of the form $j+hJ,-j+hJ$, with $J$ perpendicular to $U,V$. Even when $U=V$, the first four derivatives in the private variables are independent at every such pair. The weighted identity above gives the unique positive relation with the mutual derivative. Adding the height variable makes the five constraint differentials independent. As at a critical page, the multipliers at nearby pinned maxima converge along each convergent subsequence to those positive weights after normalization. This forces all constraints to be active. Select a pinned maximizing pair semialgebraically.

The four center equalities at height $b_0$ give the circles

$$
 y=\alpha+\ell_y q,\qquad z=\beta n_1+\ell_z q',
 \qquad
 \alpha=b_0/A,\quad\beta=b_0/B,\quad
 \ell_y=\sqrt{1-\alpha^2},\quad\ell_z=\sqrt{1-\beta^2}.
$$

Here $q,q'$ are unit vectors in the two planes perpendicular to $(1,U_1)$ and $(n_1,V_1)$, respectively. Every such pair has mutual cosine at most $b_0$. If it were larger, increasing the common center height slightly with $q,q'$ fixed would increase the minimum of all five scores.

Take orthonormal principal bases $e_1,e_2$ and $f_1,f_2$ of the two planes so that $e_i\cdot f_j=\sigma_i\delta_{ij}$, with $1\ge\sigma_1\ge\sigma_2\ge0$. The reference planes share a unit vector perpendicular to $1,U,V$. The actual planes differ from their references by $O(\sqrt{s})$, so their largest principal cosine is $\sigma_1\ge1-O(s)$ and $|e_1-f_1|=O(\sqrt{s})$. Write the mutual cosine as

$$
 \begin{aligned}
 y\cdot z&=D_0-\ell_y\ell_z(1-q\cdot q')+L,\\
 D_0&=\alpha\beta(1\cdot n_1)+\ell_y\ell_z=u+O(s),\\
 L&=\alpha\ell_z(1+n_1)\cdot q'+\beta\ell_y(1+n_1)\cdot q .
 \end{aligned}
$$

Testing $(q,q')=(e_1,f_1)$ and $(-e_1,-f_1)$ gives $|L|=O(s)$ at those tests, since both mutual cosines are at most $b_0$ and $1-\sigma_1=O(s)$. The projections of $1+n_1$ on $e_1,f_1$ differ by $O(s)$, and the two weights in $L$ are bounded below. Each projection is therefore $O(s)$.

At the maximizing pair divide both second coordinates by two and take nonnegative first coordinates to restore unit length. If the original second coordinates are $q_2,q_2'$, the function

$$
 r\longmapsto \sqrt{(1-rq_2^2)(1-r(q_2')^2)}
$$

is concave on $[0,1]$, by differentiating twice in the interior and using continuity at the endpoints. At $r=1/4$, concavity and the nonnegative new first coordinates bound the new loss $1-q\cdot q'$ by one quarter of the original loss plus $O(s)$. Indeed the new overlap is at least $3\sigma_1/4$ plus one quarter of the original overlap, also when the original first coordinates have opposite signs. The new linear term is $L/2+O(s)$, by the first-axis projection bounds. At the original maximum $y\cdot z=b_0$, so $L=\ell_y\ell_z(1-q\cdot q')+O(s)$. The new mutual cosine is at least $u+\ell_y\ell_z(1-q\cdot q')/4-O(s)$, where the loss is the original one. The upper bound $b_0$ gives $1-q\cdot q'=O(s)$ and $L=O(s)$ at the original maximum.

Reflecting both transverse vectors, $(q,q')\mapsto(-q,-q')$, keeps the four pinned center scores at $b_0$ and changes the mutual cosine by $-2L=O(s)$. At both pairs $y-z=2j+O(\sqrt{s})$, since $|q-q'|=O(\sqrt{s})$. Let $g(t)$ and $\widetilde g(t)$ be the sums of the four center cosine derivatives with respect to $W$ at the selected and reflected pairs, respectively, divided by $4+K/j$. Only $Q,T$ move with $W$. At either pair the four private center derivatives can be assigned with uniformly bounded tangent moves. This follows from their independence at every limiting pinned pair and compactness. For a tangent move, the mutual derivative differs from $-j/K$ times the sum of the four private center derivatives by $O(\sqrt{s})$ times the move's norm. This follows from $y-z=2j+O(\sqrt{s})$ and the sums of the center pairs $2A,2Bn_1$. Equalize the linear changes by tangent moves of size $O(v)$ and normalize. With a common constant $C$ the two trials give

$$
 \begin{aligned}
 F(\exp(vt))&\ge u+s+vg(t)-C(v\sqrt{s}+v^2),\\
 F(\exp(vt))&\ge u-Cs+v\widetilde g(t)-C(v\sqrt{s}+v^2).
 \end{aligned}
$$

The two pairs have sums $2\alpha$ and $2\beta n_1$ in their respective private points, so

$$
 g(t)+\widetilde g(t)=\frac{4HjD}{4+K/j}(t\cdot I)+O(\sqrt{s}).
$$

All errors are uniform for unit $t$. The ordinary opposed trials also give $u+c v|t\cdot I|-C(s+v^2)$ for this noncritical limit. Together, the three trials give

$$
 F(\exp(vt))\ge u+c'v|g(t)|-C'(s+v\sqrt{s}+v^2).
$$

For $g(t)\ge0$ use the selected pinned pair. If $g(t)<0$ and $|t\cdot I|$ is at least a small fixed multiple of $|g(t)|$, use the ordinary trials. Otherwise the sum formula bounds $\widetilde g(t)$ below by $|g(t)|/2-O(\sqrt{s})$. The bounds remain uniform as $D$ or $\sigma_1-\sigma_2$ tends to zero.

## Which axes can the odd groups carry?

For an interval $(x,x+1)$, a pair of critical pages must have the same limiting line as some critical page of order $a_i>x+1$. A triple whose axes span a plane must contain the limiting line of some such later critical page in that plane. To prove the pair assertion, assume the lines differ and choose a projected equatorial direction and sign as in the even case. For the triple, assume the plane contains no later critical line. Use the normalized cross product of the current reference axes of two pages with independent limits. Choose its sign to make the third page's selected reference derivative nonnegative. Its limit up to sign is normal to the plane, so the absolute projections on the later critical axes stay bounded below. In both cases write the resulting direction as $t_0(\tau)$. The selected branches on the current critical pages preserve their slack up to $O(v\sqrt{s_i}+v^2)=o(s_i)$, and $G=o(s_i)$. A maximizing branch can be selected semialgebraically by choosing the private maximizer near one of the two reference pairs. The reference derivative is given by the signed formula above. Thus $t_0(\tau)$ can be chosen semialgebraically and independently of $x$ while the memberships are fixed.

Only when the current group is a pair can there be an extra noncritical page to check. A page with $a_i<x$ clears by Lipschitz continuity. For an extra noncritical page of order $x<a_i<x+1$, $|g(t_0)|$ is either identically zero or has a finite Puiseux order $b\ge0$. Vary $x$ in a small open interval preserving all memberships and disjointness, avoiding $x+b=a_i$ in the finite case. When $v|g(t_0)|=o(s_i)$ the selected pinned trial preserves the slack. When $s_i=o(v|g(t_0)|)$ the absolute-slope bound clears the target. Both comparisons use $v\sqrt{s_i}+v^2=o(s_i)$ and $G=o(s_i)$.

If the extra noncritical page has $a_i>x+1$, write $i_1,i_2$ for the current critical pair. Perturb $t_0$ by $O(\tau^\nu)$ for a fixed exponent $\nu$ satisfying

$$
 \max(a_{i_1},a_{i_2})-x<\nu<1.
$$

The direction can be chosen with $|t\cdot I_{\mathrm{extra}}|\ge\tau^\nu/3$. If the original projection is smaller, add $\tau^\nu I_{\mathrm{extra}}$ with the sign of the original projection, taking either sign at zero, and normalize. The height cost on the pair is $O(v\tau^\nu)=o(s_i)$ by Lipschitz continuity in $W$. The later critical projection margins persist. The noncritical opposed trial gains a positive multiple of $v\tau^\nu$, which dominates its $s_i+v^2$ and $G$. This argument applies even if the extra page tends to an axial page and tends to have zero projection on $t_0$.

All other pages clear $u+G$ by the same scale estimates as in the even case. In particular, every later critical page has a projection bounded away from zero and uses the weak gain. The shared cosine clears the target. The strict improvement contradicts optimality, proving both assertions about later lines.

If all groups are pairs, work backwards from the terminal line. Each interval pair takes a later critical line. All critical axes then lie on the terminal line unless the extra page is itself critical outside the chosen groups. In that case their span lies in the span of the terminal line and the extra line. If the terminal group is a triple, it spans at most a plane and the earlier pairs take lines in that span. If an interval group is a triple, all the later pairs take the terminal line. A rank-two triple then contains the terminal line in its plane by the triple assertion. A rank-one triple and the terminal line together span at most a plane. The earlier pairs take lines in the resulting span. Thus the critical axes span at most a plane in every case. When there is an extra noncritical page, the critical axes all lie on a single line.

## The critical equator gives a common improving ray

The critical axes lie on one line in the even case and span at most a plane in the seven- and nine-page cases. Choose a unit direction $t$ perpendicular to their span. On each critical limiting page this direction lies on the critical equator. Write $t=\xi I'+\zeta N$ with $\xi^2+\zeta^2=1$. At the critical parameter, $D=h,\ E=j,\ Hj=K$. Left multiply by $W^{-1/2}$ and put $\ell=\sin(v/2)$ and $\gamma=\cos(v/2)$. The pair means are $\gamma K-\ell HtU$ and $-\gamma K-\ell HtV$, and the half-differences are $\gamma HU-\ell Kt$ and $\gamma HV+\ell Kt$. Starting with the pair for $J=-N$, take tangent vectors in the coordinates $(1,I,I',N)$ given by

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

From $3/10<u_b<301/1000$, $j^2=(1-u_b)/2$ and $h^2=(1+u_b)/2$, the coefficients of $\xi^2$ and $\zeta^2$ in the weighted sum exceed $7u_b-1$ and $3u_b$, respectively. Tangent corrections of order $\ell^2$ preserve the weighted quadratic coefficient and equalize the five cosine coefficients at that coefficient divided by $1+4j/K$. The normalized private points thus give five actual cosines strictly above $u_b$ for every sufficiently small positive turn on a critical equator. This calculation starts on the strong branch $J=-N$, whose first derivative is a positive constant times $t\cdot I$ and vanishes along the equator.

A page with positive limiting pinned slack stays above $u_b$ by continuity. If the extra page is pinned-active and noncritical in the limit, the critical axes lie on a line. Its common equator admits a direction off the extra page's exceptional equator or, for an axial page, away from its two poles. Such a direction gives the extra page a strictly positive first derivative. If the exceptional equator coincides with the common equator, use the extra page's direction $t=N$. For this direction at the extra page's fixed $D>0$, take $Y=(0,L,-1/D,0)$ and $Z=(0,L,1/D,0)$, where $L=(-Kh/H+E/D)/D$. These tangents cancel the first variations, with $U\cdot Y=-Kh/H$ and $V\cdot Z=Kh/H$. Substituting them into the same weighted coefficient above gives $2(1-j^2D^2-2jhED)/D^2$. This is positive since $j^2<1/2$, $jh\le1/2$ and $2ED\le1$. The tangent correction equalizes the five coefficients as before, giving a strict gain on that page too. [Equatorial gains for a nonaxial page](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

Take a single positive $v$ small enough for all the limiting pages and for $\cos v>u_b$. At this fixed $W$, continuity gives a height bounded strictly above $u_b$ in the selected books for sufficiently small $\tau$. This contradicts $\cos M_m(e)\to u_b$.

Thus $p_m\le\lceil m/2\rceil$ whenever the optimized deficit tends to zero, with $p_7\le3$ and $p_9\le4$ in the two odd cases above. The positive leading Puiseux coefficient gives the corresponding uniform power lower bounds. A positive limiting deficit also satisfies these bounds. For eight pages, the shifted eight-page construction supplies the other inequality. Its free radius at exact defect $e$ lies within $C\delta^3$ of $r(e)$, so the optimized deficit is at most that large and tends to zero. There are $c,C,\delta_0>0$ such that

$$
 c\delta^4\le r(e)-M_8(e)\le C\delta^3
 \qquad (0<\delta<\delta_0).
$$

The optimized eight-page deficit has leading term $a_8\delta^{p_8}$ with $a_8>0$ and $3\le p_8\le11/3$. The exact exponent $p_8$ and its leading coefficient $a_8$ remain open. [The shifted eight-page construction](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

## Necessary limits for an eight-page deficit smaller than cubic order

Consider any sequence of physical eight-page books with defects tending to $e_b$ from below and free radius $R$ satisfying $r(e)-R=o(\delta^3)$. At every accumulation point of the normalized centers, all eight pages are pinned-active and critical, and their oriented axes positively span imaginary three-space. The scale and local turn arguments below establish that at least seven pages are critical and determine the geometry required if exactly seven are critical. The open semicircles and slack orders then exclude that allocation. [Exclusion of seven critical limiting pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-seven-critical-exclusion)

First consider the intermediate case of seven critical pages. Then their oriented axes must positively span a plane $\Pi$. Let $n$ be either unit normal to $\Pi$. An axial eighth page must have $U=V$ parallel to $n$. A nonaxial eighth page must have $I$ in $\Pi$ and its strong-branch equatorial trial must satisfy

$$
 Q_n=C_p(n\cdot I')^2+C_q(n\cdot N)^2<0.
$$

In particular, with $A=j^2$, $B=h^2$, $X=E/D$, and $L=3+A/B-B$ at $e_b$, the nonaxial page must satisfy

$$
 X>\frac{h/j+\sqrt{B/A+LB}}{L}>1,
 \qquad d=U\cdot V>0.
$$

For each book use its own height gap $G=\max_W B(W)-u$. The derivative of $\arccos$ at $u_b$ and $\tau\sim\sin(e_b)\delta$ give $G=o(\tau^3)$. Write $\mathcal C$ for the ordered tuple of normalized centers. At any prescribed accumulation point, apply semialgebraic curve selection to the graph of $(\tau,\mathcal C,G/\tau^3)$. This gives a semialgebraic arc approaching the same center data with $G/\tau^3\to0$. Parametrize it by the eventually monotone positive coordinate $\tau$. Strict subcritical improvement gives $G>0$, so its Puiseux leading term is $G\sim g\tau^p$ with $g>0$ and $p>3$. This lets the preceding order argument treat every accumulation point of an arbitrary sequence.

Choose two separated open unit intervals in $(1,p)$ whose endpoints avoid the finite slack orders $a_i$. By the scale argument above, the critical axes in each interval group and in the terminal group $a_i\ge p$ have no common positive open hemisphere. Each group therefore has at least two critical pages. In a group with exactly two critical pages the axes are opposite. In a group with exactly three critical pages the axes span at most a plane. An interval pair must share its limiting line with a later critical page. If an interval triple spans a plane, that plane must contain a later critical line. Here later means $a_i>x+1$ for the current interval $(x,x+1)$.

To see these two restrictions, use the preceding choice of direction. If the restriction fails for a pair, start on the first page's limiting equator away from every later critical equator, then project onto the first page's actual reference equator and normalize. For a triple, take the normalized cross product of two reference axes with independent limits. In each case choose the sign to give the remaining current critical page a nonnegative reference derivative on its selected maximizing branch. The resulting direction $t_0(\tau)$ has absolute projections bounded below on all later critical axes. It is semialgebraic and independent of $x$ while group membership is fixed. At $v=\tau^x$, the current critical pages retain their slack up to $O(v\sqrt{s_i}+v^2)=o(s_i)$ since $a_i<x+1<2x$. Also $G=o(s_i)$.

For every noncritical page in the current interval, apply the pinned maximizing trial and the absolute-slope estimate derived above. These give the respective lower bounds $s_i+v g_i(t_0)$ and $c v|g_i(t_0)|-O(s_i)$, both with error $O(v\sqrt{s_i}+v^2)$. These estimates include axial limits. For each $|g_i(t_0)|$ that is not identically zero near $\tau=0$, let $b_i$ be its order. Choose $x$ within the open range preserving all group memberships and avoid the finitely many equalities $x+b_i=a_i$. If $v|g_i(t_0)|=o(s_i)$, including when the slope vanishes identically, the first trial retains the slack. If $s_i=o(v|g_i(t_0)|)$, the second trial gains much more than the slack. Both cases clear $u+G$.

To handle all later noncritical pages at once, take $\max_{x<a_i<x+1}(a_i-x)<\nu<1$. In a spherical disk of radius $\varepsilon=\tau^\nu$ about $t_0$, choose a direction with $|t\cdot I_i|\ge c_0\varepsilon$ for each of those reference axes. Near zero each projection has a tangential gradient bounded away from zero, so each excluded strip occupies at most $O(c_0\varepsilon^2)$ of the disk. With small $c_0$ their union leaves room for a direction. The perturbation costs $O(v\varepsilon)=o(s_i)$ on every current page and preserves the later critical projection margins. The later noncritical pages gain at least $c v\varepsilon-O(s_i+v^2)$, with $v\varepsilon\gg\tau v\gg s_i,v^2,G$. The later critical pages use the weak gain, the earlier pages clear $u+G$ by slack, and the shared cosine satisfies $\cos v>u+G$. Thus one $W$ would exceed the book's optimum, a contradiction.

With six critical pages all three groups are pairs. Descending from the terminal pair puts every critical axis on its line. With seven, if the three groups are pairs, the descent keeps all pairs in the span of the terminal line and the ungrouped critical axis. If the terminal group is a triple, earlier pairs take lines in its span. If an interval group is a triple, the later pairs all lie on the terminal line. A rank-two triple then contains that line in its plane. A collinear triple and the terminal line also span at most a plane. Earlier pairs take lines in the resulting span. Thus seven critical axes span at most a plane.

Every equatorial direction gives a strict quadratic gain on a critical page. If all critical axes are collinear, their common equator is a full circle. A limiting page with positive slack stays strict under a small turn. An axial page requires avoiding only two poles, and a nonaxial noncritical page with a different equator requires avoiding only its two intersections with the circle. For a nonaxial page with the same equator, the strong-branch trial in direction $t=\xi I'+\zeta N$ equalizes the five cosines through second order with coefficient $(C_p\xi^2+C_q\zeta^2)/[4(1+4j/K)]$ in $v^2$. At $e_b$, substituting $Hj=K$, $D^2=1/(1+X^2)$, and $E=XD$ into the equatorial formulas gives

$$
 \frac{1+X^2}{2}C_p=B+2(h/j)X-LX^2,\qquad
 \frac{C_q}{2}=B+X^2-2jhX .
$$

[Equatorial coefficients in the local stability of the shared edge](appendix-e-s08-s01-s16-round-k4-local-stability.md#sec-appe-round-k4-local-stability)

The latter expression is $(X-jh)^2+B^2$, so $C_q>0$. Adding and expanding gives

$$
 \frac{1+X^2}{2}(C_p+C_q)
 =X^4-2jhX^3-(2A+A/B)X^2+(2hB/j)X+1+u_b
 \ \ge\ f(X),
$$

where $f(X)=X^4-X^3-5X^2/4+7X/4+13/10$. The bound uses $3/10<u_b<301/1000$, $A=(1-u_b)/2$, and $B=(1+u_b)/2$. On $0\le X\le1$, $X^4-X^3\ge-1$ and the linear and quadratic terms sum to a nonnegative value, so $f(X)\ge3/10$. The coefficients of $f(1+Y)$ in ascending order are $9/5,1/4,7/4,3,1$, giving positivity for $X\ge1$ as well. Thus each coincident equator has positive gain on a neighborhood of $\zeta^2\ge1/2$, which occupies strictly more than half the circle. At most two such pages still leave a common open arc, from which isolated exceptional directions can be removed.

Whenever a direction improves all limiting pages, one sufficiently small fixed $v>0$ makes their heights and the shared cosine at $W=\exp(vt)$ strictly greater than $u_b$. By continuity, that same endpoint along the convergent subsequence gives a height above $u_b$ by a fixed positive amount. This contradicts the optimum $u+G\to u_b$. Hence six critical pages are impossible, and seven cannot be collinear. In the planar case a normal gives every critical page a quadratic gain. A remaining page with positive slack would also clear $u_b$, so all eight limiting pages have zero slack.

If eight critical axes fail to positively span three-space, there is a nonzero $t$ with nonnegative projection onto every axis. After normalization, use the first-order trial on positive projections and the equatorial quadratic trial on zero projections. This improves all eight pages. If seven axes fail to positively span $\Pi$, there is likewise a nonzero $w\in\Pi$ with $w\cdot I_i\ge0$. Every direction on the unit semicircle in $\operatorname{span}(n,w)$ with nonnegative $w$ component improves the seven critical pages. If the remaining page is axial, choose a direction away from its poles. If it is nonaxial and its equator lies in a different plane, avoid the intersections with that equator. If the planes coincide, the semicircle contains $N$ or $-N$ of that page, giving a gain since $C_q>0$. Once the seven axes positively span a plane, the two normal rays are the only directions with nonnegative projection onto every axis.

The normal $n$ improves all seven critical pages, so the eighth must have zero first-order gain there. This requires $U=V$ parallel to $n$ for an axial page or $I$ in $\Pi$ for a nonaxial page. In the latter case, $Q_n>0$ is already enough for the equatorial trial. If $Q_n=0$, change the logarithm of the shared endpoint from $vn$ to $vn+r I$, with $r=\epsilon v^2$. In the strong branch starting at $J=-N$, a shared turn in direction $I$ gives a sum $2H(jD+hE)$ of the four center-score derivatives, to which only $Q,T$ contribute. The positive weight relation above and four independent private tangent variations equalize the five derivatives at

$$
 \lambda=\frac{2H(jD+hE)}{4+K/j}>0.
$$

Express the two equatorial trial paths in the original frame, add $r$ times these private tangent variations, and normalize. Smoothness gives each cosine as

$$
 u_b+\frac{Q_n v^2}{4(1+4j/K)}+\lambda r+O(v^3+v|r|+r^2).
$$

For fixed sufficiently small $\epsilon>0$, the Lipschitz cost $O(\epsilon v^2)$ on each of the seven critical pages preserves a strict quadratic margin. The eighth page now gains at leading order $\lambda\epsilon v^2>0$. This again gives a common improving endpoint, forcing $Q_n<0$. Since $C_q>0$, this requires $C_p<0$. The positive root of the first coefficient formula is the stated threshold for $X$. It exceeds $1$ because $L>0$ and $B+2h/j-L=2B-3-A/B+2h/j>0$, using $B>13/20$, $A/B<7/13$, and $h/j>13/10$.

At quartic order the pinned slacks would force two pairs of opposite critical pages onto one axis. Testing both poles of that axis removes two cap vertices from the latitude covers. If the remaining caps covered both circles at heights $\pm1/4$, one critical pair would overlap on both circles, beyond the diameter of its intersection. This rules out $p_8=4$. [Why eight pages cannot attain quartic order](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

On a semialgebraic eight-page arc the terminal group comprises the pages with pinned slack orders $a_i\ge p$. When $p>3$, the two order windows require at least four nonterminal pages. Four terminal pages give $p\le3$, with equality attained by the shifted eight-page construction. Thus an arc with $p>3$ has two or three terminal pages, all critical. Three critical terminals imply $p\le7/2$, so for $p>7/2$ the terminal group consists of one opposite pair. [The rate with four terminal pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal) · [The rate with three critical terminal pages](appendix-e-s08-s01-s18-s05-three-critical-terminal.md#sec-appe-round-k4-three-critical-terminal)

If $p>7/2$, all eight limiting pages are critical. Three slack orders lie in $[p-2,2]$, three in $[p-1,p)$, and the two terminal axes are opposite. A right singular vector for the smallest singular value of the three actual early axes controls their pinned slacks simultaneously. For $p>11/3$ a turn near this direction improves all eight pages at one endpoint. Hence $p_8\le11/3$. [The quantitative bound for eight pages](appendix-e-s08-s01-s18-s06-eight-page-upper-gap.md#sec-appe-round-k4-eight-page-upper-gap)

At the critical defect, seven planar critical pages on a regular heptagon and an axial page along the normal attain the pinned radius. The heptagon has no opposite pair of oriented axes, so this book cannot occur as a limit of a subcritical sequence with deficit $o(\delta^3)$. [The heptagonal construction](appendix-e-s08-s01-s18-s02-planar-heptagon.md#sec-appe-round-k4-planar-heptagon)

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

**The critical cover.** For $W=\exp X$, write $v=|X|$ with $0\le v\le\pi$ and $t=X/v$ for $v>0$. At $e=e_b$ all shifts vanish and the eight nonaxial pages have $D=h,E=j$. The weighted two-column estimate of Section E.8.1.16.7 uses $c=a_i\cdot t$, $p=b_i\cdot t$, $q=N_i\cdot t$ and $w=\tan(v/2)$. Apply its three strict inequalities $c+wR>0$, $G>0$, $(1+wb)^2-w^2|a_0|^2>0$ (with the auxiliary quantities of that estimate). The certificate `certify_quartic_nine_pages` covers the six full cube faces $t=L/|L|$, with one coordinate of $L$ fixed to $\pm1$ and the other two in $[-1,1]$. It includes the closed interval $0\le w\le1/\sqrt8$. Every terminal box has a nonaxial page with strictly positive lower bounds for $c$ and all three margins. The six charts, in coordinate order and negative-before-positive sign order, visit $32033,32029,25035,25027,47797,47819$ boxes. Their minimum certified margins, in units of $10^{-14}$, are $160021263,1429660186,1471364789,439993975,507068693,127259130$. The calculation uses outward integer intervals with at most $200000$ boxes per chart. The difference-of-squares identity and the uniform Lipschitz estimate in the private half-difference variable from the two-column argument therefore bound the selected page's best private height by $u-\eta v^2$ for some $\eta>0$ throughout $0<v\le2\arcsin(1/3)$.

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

The latter check retains 32 oriented triples with minimum squared margin $9562248506/10^{14}$. Each facet contains a noncollinear triple, so every facet plane has distance greater than $h$ from the origin. The polytope contains a ball of radius strictly greater than $h$. In every direction there is consequently a page with response $g=\max(-t\cdot U,t\cdot V)>h$. On $2\arcsin(1/3)\le v\le r(e_b)$ the annular bound of Section E.8.1.16.7 gives $f(v)\le h$, and $g>f(v)$ makes one pair mean norm strictly less than $u$. Together with the inner cover this excludes every $0<v\le r(e_b)$. [Interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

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
- Put $V_0=LA$, $s_{\mathrm{in}}=B\delta^3$. For $v\le V_0\delta^2$ and $|X\cdot e_2|\ge2s_{\mathrm{in}}$ choose the shifted polar page $6$ or $8$ whose $a_i$ has positive projection on $X$. Then $x_i'\ge s_{\mathrm{in}}/2$, $v'\le2v$, and both branches are at most $u-\alpha B\delta^3+C''V_0\delta^3+O(\delta^4)\le u$ with $B>C''V_0/\alpha$.
- For $v\le V_0\delta^2$ and $|X\cdot e_2|<2s_{\mathrm{in}}$ choose the unshifted polar page $5$ or $7$ with $x_i'=|X\cdot e_2|$. The strong branch has nonpositive linear change, and both branches are bounded by $u+C\delta|X\cdot e_2|+Cv^2=u+O(\delta^4)$. This also handles the equator and $X=0$.

The constants in these bounds are uniform, using $s_i\le\delta$ for small $\delta$. Thus $\cos R_9(e)\le u+C_1\delta^4$.

**A common improving endpoint.** Take $X=(s_{\mathrm{in}}/20)e_2$ for all nine pages. Every shifted page has $s_i\ge s_{\mathrm{in}}$ for small $\delta$, hence $x_i'\le-19s_i/20+O(s_i v)$. If $u'_b$ denotes the derivative of $u(a)$ at $K(e_b)$, the strong branch on that page has height at least

$$
 u+s_i\left(\tfrac{19}{20}\lambda_-^b-\tfrac18u'_b\right)-O(\delta s_i+s_i^2).
$$

The critical ratio $\lambda_-^b/u'_b=Hh>1/2$ makes this gain at least a positive multiple of $s_i$. On page $5$ the weak branch gains at order $\delta s_{\mathrm{in}}$, since $(hE-jD)(hE+jD)=(d_{\min}+u)/2$ has a simple zero in $e$ at $e_b$ and $\lambda_+\asymp\delta$ on the left. On page $7$ the strong branch gains at order $s_{\mathrm{in}}$. The $O(s_{\mathrm{in}}^2)$ remainders are smaller than both gains.

For the axial page, the pinned private points $y=j+hJ$, $z=-j+hJ$ allow any unit imaginary $J\perp U_9$. Choose it to maximize the first variation in direction $t=e_2$. The sum of the four center cosine derivatives with respect to $W$ is $2Hh|e_2\times U_9|>0$, with only $Q,T$ moving. The four independent private tangent derivatives and the mutual derivative relation of Section E.8.1.16.7 make all five derivatives equal to this sum divided by $4+K/j$. The transverse factor is fixed and nonzero, so this page admits a gain of order $s_{\mathrm{in}}$ at the same endpoint. The shared cosine tends to $1>u(e_b)$, and private choices on different pages are independent once $W$ is fixed. Consequently $\cos R_9(e)\ge u+c_1\delta^4$ for some $c_1>0$.

**The quartic coefficient.** Fix $A,B$ as in the localization estimates. Choose $v_*,C_0,L$ first, then take $A$ sufficiently large, and for this $A$ take $B$ sufficiently large. Hold them fixed as $\delta\downarrow0$. In formulas for critical constants, evaluate $K,H,j,h,k$ at $e=e_b$. Set

$$
 \gamma=u'_b=\frac{4j^2}{K+4j},\quad
 \lambda=\lambda_-^b=\gamma Hh,\quad
 \rho=1-\frac{\gamma}{8\lambda}=1-\frac1{8Hh}.
$$

The first identity follows by differentiating $1-2(u(a)/a)^2=u(a)$. Since $Hh>1/2$, we have $0<\rho<1$. The unshifted pages $5$ and $7$ have the same slope $\lambda_+(e)=\mu\delta+O(\delta^2)$. From $(hE-jD)(hE+jD)=(d_{\min}+u)/2$, $d_{\min}=(1+3k)/(1-k)$, and $K(e_b-\delta)=K(e_b)+H\delta/2+O(\delta^2)$, we obtain

$$
 \mu=\frac{H}{(4+K/j)2jh}
       \left(\frac{4\sin e_b}{(1-k)^2}+\frac{\gamma H}{2}\right)>0.
$$

The localization estimates and the common improving endpoint above ensure that every endpoint maximizing the book height satisfies $|X|\le LA\delta^2$ and $|X\cdot e_2|\le2B\delta^3$. Write

$$
 X=\delta^2Y_\delta+\delta^3 Z_\delta e_2,\qquad
 Y_\delta\in\operatorname{span}(e_0,e_1).
$$

Both $Y_\delta$ and $Z_\delta$ are bounded. For bounded normalized coordinates the six shifted pages satisfy the uniform expansions

$$
 F_+-u=-\frac{\gamma}{8}s_i+o(s_i),\qquad
 F_--u=\lambda(\rho s_i-a_i\cdot X)+o(s_i).
$$

Indeed, $u_a-u=-\gamma s_i/8+O(\delta s_i+s_i^2)$ and $x_i'=a_i\cdot X-s_i+O(s_i|X|)$. On the four outer pages $x_i'=O(\delta^2)$ and $s_i=A\delta^2$. On the two inner shifted polar pages $x_i'=O(\delta^3)$ and $s_i=B\delta^3$. For both groups the remainder $O(v'^2)=O(\delta^4)$ is $o(s_i)$, and the weak slope is $O(\delta+s_i)$. Thus the weak branch falls below $u$. Every limit $(Y,Z)$ of normalized maximizing endpoints must satisfy

$$
 a_i\cdot Y\le\rho A\quad(1\le i\le4),\qquad |Z|\le\rho B.
$$

Conversely, for any fixed $(Y,Z)$ satisfying these inequalities strictly, the shifted pages have positive height surpluses of order $\delta^2$ on the four outer pages and $\delta^3$ on the two inner pages.

**The two equatorial quadratic forms.** The unshifted polar pages require the actual maximizing private fits. At the critical parameter, turn a nonaxial page through angle $v$ along an equatorial unit direction $t=\xi I'+\zeta N$ and put $\ell=\sin(v/2)$. After left multiplication by $W^{-1/2}$ the pair means are $K\cos(v/2)-\ell HtU$ and $-K\cos(v/2)-\ell HtV$. The half-differences are $HU\cos(v/2)-\ell Kt$ and $HV\cos(v/2)+\ell Kt$. Let $\sigma=+1$ for the weak branch and $\sigma=-1$ for the strong branch. Start at the private pair $y_0=j+\sigma hN$, $z_0=-j+\sigma hN$, and set $c_\sigma=j^2+\sigma h^2$.

In an equatorial direction both smooth branch heights have zero first derivative, and all five constraints are equalities. Solving the four linearized center equalities and the unit-sphere tangency conditions gives all admissible first derivatives with respect to $\ell$, in coordinates $(1,I,I',N)$.

$$
 \begin{aligned}
 \dot y&=(f,L_1,\sigma h\zeta-hL_1/j,-\sigma jf/h),\\
 \dot z&=(f,L_2,-\sigma h\zeta+hL_2/j,\sigma jf/h),\\
 f&=-c_\sigma\xi/j.
 \end{aligned}
$$

For example, $tU=-j\xi-j\zeta I+h\zeta I'-h\xi N$ and $tV=-j\xi-j\zeta I-h\zeta I'+h\xi N$. The mean equations give the scalar component $f$, the half-difference equations give the $I'$ components, and tangency gives the $N$ components. The first variation of the mutual cosine also vanishes for these derivatives.

Weight the first four cosines by $j/K$ and the mutual cosine by $1$. The earlier weighted identity and $Hj=K$ give the $\ell^2$ coefficient of this weighted sum.

$$
 -2j^2-\tfrac12|\dot y-\dot z|^2
 -2[(tU)\cdot\dot y+(tV)\cdot\dot z].
$$

Substituting the tangent vectors and completing the squares gives

$$
 \begin{aligned}
 &(-2j^2-2c_\sigma^2/h^2+4(\sigma-1)c_\sigma)\xi^2\\
 &\quad+(2/h^2+(4\sigma-2)j^2)\zeta^2\\
 &\quad-\tfrac12(L_1-L_2)^2
 -\frac{h^2}{2j^2}\big[L_1+L_2-2j(\sigma+1/h^2)\zeta\big]^2.
 \end{aligned}
$$

The maximum occurs at $L_1=L_2=j(\sigma+1/h^2)\zeta$. The weighted sum bounds the second-order coefficient of either smooth equality branch. For the reverse bound, normalize the private points with the maximizing tangent vectors and make a tangent correction of order $\ell^2$. The private differentials of the first four cosines are independent, and the weight relation determines the fifth. Thus the correction makes all five second-order coefficients equal to the weighted coefficient divided by $1+4j/K$. This gives a matching lower bound for the private fit with that sign. Since $\ell^2=v^2/4+O(v^4)$, the coefficient of the angle squared is

$$
 q_\sigma(\xi,\zeta)=
 \frac{(-2j^2-2c_\sigma^2/h^2+4(\sigma-1)c_\sigma)\xi^2
       +(2/h^2+(4\sigma-2)j^2)\zeta^2}{4(1+4j/K)}.
$$

Extend these as homogeneous quadratic forms on the equator. On pages $i=5,7$ put

$$
 Q_i(Y)=q_+(Y\cdot b_i,Y\cdot N_i),\qquad
 S_i(Y)=q_-(Y\cdot b_i,Y\cdot N_i).
$$

The vector $N_i$ is a quarter-turn of $b_i$ in the horizontal plane. The sign of the quarter-turn drops out of the forms. On the bounded normalized region above, smoothness gives the following uniform expansions, with $\varepsilon_5=1$ and $\varepsilon_7=-1$.

$$
 \begin{aligned}
 F_{i,+}-u&=\delta^4\big[Q_i(Y_\delta)+\varepsilon_i\mu Z_\delta\big]+o(\delta^4),\\
 F_{i,-}-u&=-\varepsilon_i\lambda_-(e)\delta^3 Z_\delta
            +\delta^4 S_i(Y_\delta)+o(\delta^4).
 \end{aligned}
$$

The linear terms use the current slopes. In the quadratic terms, mixing a horizontal and axial component gives order $\delta^5$, and the pure axial term gives order $\delta^6$. The $O(\delta)$ change in the quadratic form contributes $O(\delta^5)$. In particular, the signed strong slopes are exactly opposite at each $e$.

**The projection polygon and its maximum.** Set $Y=\rho A y$ and define the horizontal quadrilateral

$$
 \mathcal P=\{y\in\operatorname{span}(e_0,e_1): f_l\cdot y\le1,\ 1\le l\le4\},
 \qquad f_l=(a_l\cdot e_0,a_l\cdot e_1).
$$

The first four axes positively span three-space, so their projections positively span the horizontal plane. Thus $\mathcal P$ is bounded with the origin in its interior. Let

$$
 \beta=\frac{2j^2+2/h^2}{4(1+4j/K)},\qquad
 T_i=n_i n_i^{\mathsf T}-b_i b_i^{\mathsf T},
 \quad n_i=(-b_{i,1},b_{i,0}) \quad(i=5,7),
$$

where $b_i$ is written in horizontal coordinates. Since $c_+=1$, the weak form is $Q_i(y)=\beta y^{\mathsf T} T_i y$, with $T_i^2=\operatorname{Id}_2$. On the supporting line $f_l\cdot y=1$ put $\Delta_{il}=f_l^{\mathsf T}T_i f_l$. When $\Delta_{il}<0$ the restriction is strictly convex, so its maximum over the edge is at an endpoint. When $\Delta_{il}>0$ the restriction is strictly concave, and its maximum over the entire line and the point attaining it are

$$
 \frac{\beta}{\Delta_{il}},\qquad \frac{T_i f_l}{\Delta_{il}}.
$$

The trace of $T_i$ is zero, so its quadratic coefficient on a unit tangent to the line is $-\Delta_{il}/|f_l|^2$. The stationary point follows from the multiplier equation and $T_i^2=\operatorname{Id}_2$. The only interior stationary point is the origin, with value zero. The four supporting lines and vertices therefore suffice to determine the largest weak value.

The comparisons use only integers, rationals and square roots. Write $C_l=(A_{l,0},A_{l,1})$ and $r_l=|A_l|$, so that $f_l=C_l/r_l$. The intersection of lines $l,m$ is

$$
 y_{lm}=\frac{(r_l C_{m,1}-r_m C_{l,1},\ C_{l,0}r_m-C_{m,0}r_l)}
                   {C_{l,0}C_{m,1}-C_{l,1}C_{m,0}}.
$$

For the other two indices in increasing order, check the signs of $r_n-C_n\cdot y_{lm}$.

| $(l,m)$ | $(1,2)$ | $(1,3)$ | $(1,4)$ | $(2,3)$ | $(2,4)$ | $(3,4)$ |
|---|---|---|---|---|---|---|
| Signs | $++$ | $+-$ | $++$ | $++$ | $+-$ | $++$ |

The four feasible vertices satisfy $0.99<|y_0|<1.01$ and $1.23<|y_1|<1.25$. To obtain the comparisons by rational interval substitution, bracket each $r_l$ between $p_l/10^6$ and $(p_l+1)/10^6$, with $p_l=\lfloor\sqrt{10^{12}(A_l\cdot A_l)}\rfloor$.

For the weak forms take $w_i=(B_{i,0},B_{i,1})$ and $w_i^\perp=(-w_{i,1},w_{i,0})$. Here $b_i=w_i/|w_i|$, so the supporting-line comparisons use rational numbers alone.

$$
 \Delta_{il}=\frac{(C_l\cdot w_i^\perp)^2-(C_l\cdot w_i)^2}
                   {(A_l\cdot A_l)(w_i\cdot w_i)}.
$$

The two polar pages and the four integer axes give

$$
 \begin{gathered}
 \Delta_{i1},\Delta_{i3}<0\quad(i=5,7),\\
 \frac{6476}{10000}<\Delta_{72}<\Delta_{52}
             <\Delta_{74}<\Delta_{54}<\frac{648}{1000}.
 \end{gathered}
$$

The candidate $y_*=T_7 f_2/\Delta_{72}$ is in the relative interior of edge $2$. Substitution with the same rational square-root brackets puts each of the other three slacks $1-f_l\cdot y_*$ in $(0.97,2.01)$ for $l=1,3,4$. Thus $Q_7(y_*)=\beta/\Delta_{72}$, where $\Delta_{72}=64765157907838076592/99999315619246538537$.

To bound the vertex values and strong branches, use the critical root $u_b$ of $2u^3-5u^2-2u+1=0$, obtained by eliminating $K,H$ using $K=Hj$ and $K=u_b/j$. The root in $(0.300,0.301)$ satisfies

$$
 0.30089628493153<u_b<0.30089628493154
$$

because the polynomial is strictly decreasing there and has opposite signs at the two endpoints. Substituting $j^2=(1-u_b)/2$ and $h^2=(1+u_b)/2$ gives $0.16<\beta<0.17$ and puts both coefficients of $q_-$ in $(0,0.07)$. Using $|b_{i,1}|<0.016$ and $b_{i,0}>0.999$, either weak form at any vertex is less than

$$
 0.17(1.25+0.016\cdot1.01)^2
       -0.16(0.999\cdot0.99-0.016\cdot1.25)^2<0.13.
$$

The strong average $(S_5+S_7)/2$ throughout the polygon is at most $0.07(1.01^2+1.25^2)<0.19$ because the maximum of the squared norm is attained at a vertex. Since $\beta/\Delta_{72}>0.16/0.648>0.19$, the strict supporting-line comparisons give

$$
 m_7=\max_{\mathcal P}Q_7=\frac{\beta}{\Delta_{72}}
   >\max_{\mathcal P}Q_5,\qquad
 m_7>\max_{\mathcal P}\frac{S_5+S_7}{2}.
$$

**The book height at the maximizing boundary.** At a maximizing endpoint, if the higher branch on either of pages $5,7$ is weak, its height bounds the book height from above. Along any subsequence realizing the upper limit of the scaled height, extract a convergent subsequence of $(Y_\delta,Z_\delta)$. The resulting coefficient is at most $(\rho A)^2m_7+\mu\rho B$. If both pages use the strong branch, their minimum is bounded above by their average. The opposite linear terms cancel exactly, and the coefficient is at most $(\rho A)^2\max_{\mathcal P}(S_5+S_7)/2$. Therefore

$$
 \limsup_{\delta\downarrow0}\frac{\cos R_9(e)-u}{\delta^4}
 \le(\rho A)^2m_7+\mu\rho B.
$$

For a matching lower bound, fix $0<\eta<1$ and use $Y=(1-\eta)\rho A y_*$, $Z=-(1-\eta)\rho B$ at the actual endpoint $X=\delta^2Y+\delta^3Ze_2$. All six limiting inequalities for the shifted pages are strict. The weak branch on page $7$ gains $\delta^4[Q_7(Y)-\mu Z]+o(\delta^4)$, and the strong branch on page $5$ gains a positive term of order $\delta^3$. Since $Y\ne0$ and $U_9$ has a nonzero $e_2$ component, choose the axial page's common transverse direction $J=-Y\times U_9/|Y\times U_9|$. The same first-order equalization used for the common improving endpoint gives a private fit with surplus $2Hh|Y\times U_9|\delta^2/(4+K/j)+o(\delta^2)$. The shared cosine tends to $1$. For each fixed $\eta$ the lower limit of the scaled book height is consequently at least

$$
 (1-\eta)^2(\rho A)^2m_7+(1-\eta)\mu\rho B.
$$

Take the lower limit as $\delta\downarrow0$ first, and then let $\eta\downarrow0$. This recovers the maximum on the supporting edge and at the axial boundary.

The derivative of $\arccos$ converts the height increment to the radius deficit for the displayed book.

$$
 \begin{gathered}
 r(e)-R_9(e)=(c_A A^2+c_B B)\delta^4+o(\delta^4),\\
 c_A=\frac{\rho^2\beta}{\Delta_{72}\sqrt{1-u_b^2}},
 \qquad c_B=\frac{\mu\rho}{\sqrt{1-u_b^2}} .
 \end{gathered}
$$

Both coefficients are positive. Using $\sin e_b=2KH$, the critical root bracket and outward rational square-root bounds give $0.18187121883<c_A<0.18187121886$ and $0.28821870051<c_B<0.28821870054$. For example, with integer endpoints in units of $10^{-14}$, the square root of a nonnegative interval $[p,q]10^{-14}$ is enclosed by endpoints $\lfloor\sqrt{p10^{14}}\rfloor$ and $\lfloor\sqrt{q10^{14}}\rfloor+1$ in the same units.

Maximizing the radius over all physical nine-page books and applying the uniform lower bound still gives $c_9\delta^4\le r(e)-M_9(e)\le C_2\delta^4$. Thus the optimized deficit has leading term $a_9\delta^4$ with $a_9>0$. The calculation above determines the coefficient of the displayed family at fixed $A,B$, and the optimized $a_9$ remains open. Repeating a page preserves the defect and free radius. Quartic decay with fewer than eight pages would therefore give it with eight, contradicting $p_8<4$. The minimum count for quartic decay is nine. The exact eight-page exponent and its optimized leading coefficient remain open.
