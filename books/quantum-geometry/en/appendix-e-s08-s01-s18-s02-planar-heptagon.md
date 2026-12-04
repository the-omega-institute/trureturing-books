# E.8.1.18.2 A heptagonal eight-page book attains the critical pinned radius {#sec-appe-round-k4-planar-heptagon}

**Manual derivation with an integer interval certificate.** Section E.8.1.18 derives the planar condition for a supercubic sequence from small turns. When the seven critical axes positively span a plane, turning along either normal ray can improve those seven pages, so if the eighth page is axial, its axis must lie along the normal. This condition leaves open whether the actual private vertices can improve all eight pages at a finite turn. The regular heptagon below attains the pinned radius $r=r(e_b)$ at $e=e_b$. With vertex $0$ fixed, $W=1$ is the only shared endpoint where the book reaches height $u=u_b$. [Necessary limits for eight-page books](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

**Page geometry.** In a right-handed frame let $n=e_z$ and take the horizontal unit vectors $a_i$ at longitudes $2\pi i/7$ for $0\le i<7$. Set $C=72/97$, $\sigma=65/97$ and $b_i=\sigma(n\times a_i)+Cn$. Use $I_i=-a_i,\ I'_i=b_i$ and put $U_i=hI_i+jI'_i,\ V_i=-hI_i+jI'_i$. On the eighth page take $U=V=n$. Here $K,H,j,h$ have their values at $e_b$, where $Hj=K$.

On each page take $P,Q=K\pm HU$ and $S,T=-K\pm HV$. Give the spokes unit gain and take $QP^{-1},PS^{-1},ST^{-1}$ as the three rim gains on each page. The pages then share the same unit gain edge. The two within-pair face cosines are $k_b$ and the other two are $-K^2+H^2 U\cdot V$. The seven critical pages have $U\cdot V=-u$, so all four face cosines are $k_b$. The axial page has $U\cdot V=1$, and all eight pages have defect exactly $e_b$. At $v=0$ the pair $y=j+hJ,\ z=-j+hJ$, with $J$ a unit imaginary quaternion perpendicular to $U,V$, gives all five private cosines equal to $u$. For any private fit at height $u$ the means $\pm K$ force $\operatorname{Re}y\ge j$ and $\operatorname{Re}z\le-j$. Thus $|y-z|\ge2j$ and $y\cdot z\le u$, which gives $B(1)=u$.

**Outer annulus.** Write $W=\exp(vt)$ for a unit imaginary $t$ and $0<v\le\pi$. If $v>r$, the shared edge has cosine $\cos v<u$. Let $v_0=2\arcsin(1/3)$. For $v_0\le v\le r$, the smaller squared norm of the two center-pair means is $(1+k_b\cos v-\sin e_b\sin v\,g)/2$, where $g=\max(-t\cdot U,t\cdot V)$. At least one center cosine on a page falls below $u$ if

$$
g> f(v)=\frac{1-2u^2+k_b\cos v}{\sin e_b\sin v}.
$$

At $v=r$ take $t=-I$ on a critical page. After left multiplication by $W^{-1/2}=h-jt$, the two means are $Kh-Hj\,tU$ and $-Kh-Hj\,tV$. Using $tU=h-jN$, $tV=-h-jN$ and $Hj=K$, both reduce to $KjN$, so $f(r)=h$. Substitution of $k_b=-(1+u)/(3-u)$ and $0.300896<u<0.300897$ gives $f(v_0)<0.8064<h$, an inequality checked by the replay. The sign of $f'$ is the sign of the increasing function $-k_b-(1-2u^2)\cos v$. Thus $f(v)\le h$ throughout the closed annulus. [Pair-mean test](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Set $\zeta=t\cdot n,\ z_n=|\zeta|,\ R=\sqrt{1-z_n^2}$. If $z_n>h$, the axial page has $g=z_n$. If $z_n\le h$, on each critical page choose the vector among $ha_i\pm jb_i$ whose vertical component has the sign of $\zeta$, using either common sign on the equator. The seven vectors have equally spaced longitudes and horizontal length $\sqrt{1-j^2C^2}$. Taking the longitude nearest $t$ gives

$$
\max_i g_i\ge L\sqrt{1-z_n^2}+jCz_n,\qquad
L=\cos(\pi/7)\sqrt{1-j^2C^2}.
$$

The right side is concave on $[0,h]$. Its endpoint values exceed $h$ by at least $307076664118$ and $2607426181692$ units of $10^{-14}$, respectively. Thus even at $v=r$, where the shared edge reaches $u$, a private fit on at least one page falls strictly short.

**Two-column bound in the inner region.** For $0<v\le v_0$ let $w=\tan(v/2)\le1/\sqrt8$ and $\gamma=\cos(v/2)$. Left-multiply the private points and the four centers at $W$ by $W^{-1/2}$, then divide the centers by $K\gamma$. Write the two means as $A+B,A-B$ and the half-differences as $D_1,D_2$. Assign positive weights to the centers with total weight $2$. Let $M,M'$ be the two weighted centers. If the four center cosines reach $u$, the weighted value $(y\cdot M+z\cdot M')/2$ is at least $j/\gamma$, where $y,z$ now denote the rotated unit private points. Put $A'=(M+M')/2$ and $B'=(M-M')/2$. The mutual cosine constraint $y\cdot z\ge u$ gives $\eta=|y-z|/2\le j$. The half-sum and half-difference are orthogonal with lengths $\sqrt{1-\eta^2}$ and $\eta$. The sum of the two singular values of the corresponding two-column matrix bounds the weighted value, with square

$$
(1-\eta^2)|A'|^2+\eta^2|B'|^2+
2\eta\sqrt{1-\eta^2}|A'\wedge B'|.
$$

If $|B'|>|A'|$, this increases on $[0,j]$ since $j^2<1/2$. To exclude height $u$, it suffices to evaluate the square at $\eta=j$, divide by $j^2$ and obtain a strict upper bound below $1/\gamma^2=1+w^2$. [Derivation of the two-column bound](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

**Near the poles.** If $R\le w$, the scaled means on the axial page are $A\pm1$ with $A=(w/j)(\zeta-t\times n)$. Take $M=(1+\mu)(A+1)$ and $M'=(1-\mu)(A-1)$ with $\mu=-w\zeta/j$. The weights are positive because $j>59/100$. Then $A'$ is imaginary with length $wR/j$, and $B'$ has real part $b=1-w^2\zeta^2/j^2$ and imaginary part $\mu A'$. Hence $|B'|\ge b\ge1-1/(8j^2)>1/(8j)\ge|A'|$. The squared two-column bound divided by $j^2$ is

$$
(b+\beta wR/j)^2+\frac{w^4\zeta^2R^2}{j^4},\qquad \beta=h/j .
$$

The first base is positive and at most $1$, since $h<81/100<7/8\le\zeta^2$ and $R\le w$. The second term is at most $w^6/j^4<w^2$ since $w^2\le1/8<j^2$. This includes both normal rays $R=0$.

**The rest of the inner region.** For $R\ge w>0$ write $N=II'$ and $t=-cI+pI'+qN$ on a selected critical page. Quaternion multiplication in the frame $(1,I,I',N)$ gives

$$
\begin{aligned}
 A&=w(p,q,0,c), & B&=(1-\beta wc,0,-\beta wq,\beta wp),\\
 D_1&=(0,\beta+wc,1-wp,-wq), & D_2&=(0,-\beta-wc,1+wp,wq).
\end{aligned}
$$

Take $c\ge0$ and define $m=-p/(1-\beta wc)$, $a=-q/(\beta+wc)$ and $d_0=m\beta q+ap$. Weight the two pairs by setting

$$
\begin{aligned}
 M&=(1+wm)(A+B)+(wa+w^2d_0)D_1,\\
 M'&=(1-wm)(A-B)+(-wa+w^2d_0)D_2 .
\end{aligned}
$$

All four weights are positive and sum to $2$ when $1-w(|m|+|a|)-w^2|d_0|>0$. Substitution cancels the first three coordinates of $A'$, giving $A'=wn_0N$ and $B'=(1+wX,wY,wT,wV)$ with

$$
\begin{aligned}
 \ell_0&=m\beta p-aq,\quad n_0=c+w\ell_0,\quad X=-\beta c+wmp,\\
 Y&=w\big(mq+d_0(\beta+wc)\big),\quad
 T=-\beta q+a-w^2d_0p,\quad V=\beta p+wmc-w^2d_0q .
\end{aligned}
$$

Put $D_\perp=\sqrt{(1+wX)^2+w^2(Y^2+T^2)}$. Then $D_\perp=1+wE_0$ with $E_0=(2X+w(X^2+Y^2+T^2))/(1+D_\perp)$. The squared two-column bound divided by $j^2$ becomes $(D_\perp+\beta w|n_0|)^2+w^2V^2$. Test both signs by substituting $+\beta wn_0$ and $-\beta wn_0$ for the absolute-value term. Subtracting each expression from $1+w^2$ gives the two differences

$$
\begin{aligned}
 w^2(Q_0-P_0),\qquad & w^2(Q_0+P_0)+4\beta wc,\\
 Q_0&=1-2mp-X^2-Y^2-T^2-V^2-\beta^2n_0^2,\\
 P_0&=2\beta(\ell_0+n_0E_0).
\end{aligned}
$$

With $s=w/R$ and $x=c/R$, the second difference divided by $wR>0$ is $s(Q_0+P_0)+4\beta x$. The certificate selects a page on each accepted box with strictly positive bounds for the weight, $|B'|^2-|A'|^2$, $Q_0-P_0$ and this last expression.

**Closed domain and replay.** The identity $N_i=C(n\times a_i)-\sigma n$ gives $c,p,q$ directly from the angles. Write $t=(R\cos\phi,R\sin\phi,\cos\theta)$ with $R=\sin\theta$. Sevenfold rotation reduces $\phi$ to $[-\pi/7,\pi/7]$. Replacing $(\phi,\zeta,i)$ by $(-\phi,-\zeta,-i)$ keeps $c$ and negates $p,q$ together, preserving all four checks. Hence $0\le\theta\le\pi/2$ suffices. The certificate uses rational unit-circle coordinates over $\tan(\phi/2)\in[-1/4,1/4]$, $\tan(\theta/2)\in[0,1]$ and $s\in[0,1]$, with $w=Rs$. It evaluates $x$ as $\cos(\phi-2\pi i/7)$, so no division by $R$ or $w$ is needed on their zero faces. Those faces enter the interval calculation, and the pinned fit handles the actual endpoint $v=0$. The half-angle denominators are at least $1$ and $1+D_\perp\ge1$. For $0\le c\le1$, both $\beta+wc$ and $1-\beta wc$ are positive, the latter by $h<81/100$, $j>59/100$ and $w\le1/\sqrt8$. The replay also checks its positivity on the boxes used.

The seven rotations use the algebraic cosine. The sum of the seventh roots of unity gives $8x^3+4x^2-4x-1=0$, with $\cos(2\pi/7)$ the unique root above $1/2$. The bracket $[0.62348980,0.62348981]$ also certifies $\tan(\pi/14)<1/4$. The interval operations round outward in integer units of $10^{-14}$. Each bisection retains both closed halves. A box is discarded only when the lower bound for $w$ exceeds the upper bound for $1/\sqrt8$. Every other leaf has a page with $x>0$ that passes all four checks. Of $6711$ visited boxes, $3111$ leaves pass and $245$ lie outside the inner region. The minimum lower bounds in the check order above are $35575546576461,\ 13286210667212,\ 26266806114,\ 8806268783$ rounding units. Run the replay from the experiment repository root. [Integer interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --heptagon

**Critical extremum and subcritical exponent.** The free radius of this book is $r(e_b)$, which attains the universal pinned bound and gives $M_8(e_b)=r(e_b)$. If a subcritical sequence with deficit $o(\delta^3)$ accumulated at these centers, curve selection and the slack-order argument of Section E.8.1.18 would give two disjoint unit interval groups in $(1,p)$ and a terminal group. Each of the three disjoint groups needs at least two critical pages. With seven critical pages, at least one group has exactly two, whose limiting oriented axes must be opposite. The seven heptagonal axes have no such pair, so this critical book cannot be an accumulation point of a sequence with that deficit. A planar book with an opposite pair is also excluded as a supercubic limit whenever exactly seven pages are critical. [Exclusion of seven critical limiting pages](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-seven-critical-exclusion)
