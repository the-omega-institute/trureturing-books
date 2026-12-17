# Spectral marks for calibrated native readouts

## Four comparisons with a retained mark {#ou-native-mark-four-tests}

Keep the balanced terminal clock and reveal the shared signed ordinate. Allow the signed Hurwitz recipe to depend on this mark before the comparison is chosen. At phase $\theta=\Gamma D$, let $\delta_p(\theta)$ be the smallest maximum absolute dark-probability error on four comparisons of the histories $00,10,01,11$. In order take $10:00$, $01:00$, $10:01$, $11:00$. For $v=1-2p$ and $c=\cos\theta$ the target real overlaps are
$$
(vc,vc,v^2,v^2(2c^2-1)).
$$
For consecutive values $l<u$ of the sorted grid $\{\cos(k\pi/6)\}$ and $l\le c\le u$,
$$
\delta_0(\theta)\ \ge\ \frac{(c-l)(u-c)}{2(2+2|c|+|l+u|)}.
$$
At $c=1/4$ this gives $1/96$. At every grid point the repeated rotation on the native plane is exact. Thus the zero set is exact, and two slots are minimal since mixing the two signs matches any single real overlap.

For one private draw use the real inner product on a purified carrier. Write the four outputs as $x,y,Rx,Ry$ with unit vectors and $R^{12}=I$. Put $A=(R+R^*)/2$, $B=(R-R^*)/2$, $a=\langle x,y\rangle$, $b=\langle x,Ax\rangle$. Half the difference of the third and fourth overlaps is $f=\langle y,Bx\rangle$. Since $(A-lI)(A-uI)\succeq0$ and $B^*B=I-A^2$,
$$
2f=2\langle y-ax,Bx\rangle\le 1-a^2+1-(l+u)b+lu.
$$
Consequently $f+ca+(l+u)b/2\le1+(c^2+lu)/2$ also after mixing. The noiseless target exceeds this bound by $(c-l)(u-c)/2$. Each overlap error is twice the probability error, proving the claim.

### Averaging the conditional error {#ou-native-mark-mean}

Take the signed Poisson law with $TD\to\infty$, including the full spectrum, and any $p=o(1)$. With $\ell=\log(1/D)$,
$$
\lim_{D\downarrow0}\frac{\mathbb E_T\delta_p(\Gamma D)}{D\ell}
=\frac1{2\pi Z}\int_0^\infty\frac{\delta_0(t)}{t^2}\,dt\ \in(0,\infty).
$$

Indeed the feasible four-vectors form a compact convex hull of preparations on finitely many endpoint pairs. Distance in maximum norm is continuous and $\delta_p\to\delta_0$ uniformly by the target formulas. Independently flipping the two endpoint signs with probability $p$ multiplies each simulated overlap by the same visibility factor as its target. Hence $\delta_p\le\delta_0\le\min(1,t^2)$ by the identity recipe at zero noise. The grid gap gives strict positivity on an interval.

Counting positive ordinates with multiplicity, Riemann–von Mangoldt gives $(D/\ell)\sum_{\gamma>0}\delta_{\gamma D}^{\rm Dirac}\to dt/(2\pi)$ on compact subintervals of $(0,\infty)$. Integrate $\delta_p(t)/(t^2+D^2/4)$ against this measure up to $TD$ and divide by $Z_T\to Z$. The part below $\eta<1$ has limsup $O(\eta)$ by counting up to $\eta/D$. Above $K>1$, partial summation of $\sum_{\gamma>K/D}\gamma^{-2}$ gives limsup $O(1/K)$. This proves the limit. On a fixed interval about $\arccos(1/4)$ the error exceeds $1/100$ for sufficiently small $D$, so the mass of marks with this error is of order $D\ell$ by counting and the mean bound.

The order of observation matters. Erasing the mark first permits exact agreement on these tests for small $D$ by the large-cutoff five-slot result followed by the same independent signs. Keeping it exposes a discrepancy even when the preparation knows the mark.

## Exact conditional error at cosine one quarter {#ou-native-mark-quarter}

For the [four comparisons](#ou-native-mark-four-tests) with $p=0$ and $\cos\theta=1/4$, the optimal maximum probability error is $(1/4-x)/2$, approximately $0.01185582577957$, where $x$ is the unique root in $(0.2262883484408,0.2262883484410)$ of
$$
4096x^4-997376x^3+1190272x^2-300768x+18657=0.
$$
The polynomial changes sign from negative to positive and has positive derivative throughout this interval.

For ordered endpoints $U,R$ let $M_i$ be the symmetric parts of $U,R,U^\top R,RU$ in order. These give the overlap vector by quadratic forms. Two families suffice for attainment. Their vectors have forms
$$
(a,1/2,1/4+a/2+g,a/2-1/4-g),\qquad (b,0,t,-t),
$$
where $a^2/(3/4)+g^2/(3/8)\le1$ and $b^2+t^2\le1$. The finite check below gives both families. In each the normalized pair of matrices for the two variable coordinates consists of anticommuting symmetric involutions. Their joint expectations fill the unit disk under mixing. Indeed every unit linear combination squares to identity and has eigenvalue one by anticommutation with the perpendicular combination. A unit eigenvector for this eigenvalue attains the corresponding boundary point.

Take
$$
a=\frac1{16x},\quad b=\frac{x-1/8}{1-2x},\quad
g=\sqrt{3/8-a^2/2},\quad t=\sqrt{1-b^2}.
$$
Mix the displayed vectors with weights $2x,1-2x$. The quartic gives $2xg+(1-2x)t=11/16+x/2$. Indeed squaring twice yields the polynomial up to a positive factor, and on the root interval the right side is positive with square greater than the sum of squares on the left. Thus the mixture equals $(x,x,1-e,-7/8+e)$ for $e=1/4-x$.

For optimality set
$$
r=b/t,\quad h=a/(2g)-r,\quad k=2(1/t-1/4-3/(8g)),\qquad
w=(r,k,h+1/2,h-1/2).
$$
The support in direction $w$ on the disk is $\sqrt{1+r^2}=1/t$. On the ellipse it is $k/2+1/4+3/(8g)=1/t$. Both displayed points attain it. The signs of $w$ are $(+,+,+,-)$, so the target exceeds this support by $e\|w\|_1$. This forces maximum overlap error at least $e$ once all other endpoint pairs are checked.

For reproducibility enumerate the 288 distinct actions $z\mapsto u z\bar v$ of Hurwitz unit pairs. In the ellipse test require $M_2=I/2$, $M_4=M_1-M_3$, $X=M_1$, $Y=M_3-I/4-X/2$, with $X^2=3I/4$, $Y^2=3I/8$ and $XY+YX=0$. In the circle test require $M_2=0$, $M_4=-M_3$, $X=M_1$, $Y=M_3$, $X^2=Y^2=I$ and $XY+YX=0$. The counts are 384 and 144 respectively. For the other 82416 pairs all four leading principal minors are positive for
$$
1017500I-\sum_i n_i M_i,\qquad n=(188278,242916,549660,-450340).
$$
The root interval gives $\|10^6w-n\|_\infty<1$ and $1/t>1.01757$. Since each $M_i$ has norm at most one, the remaining supports are below $1.017504$. This completes the check.

## An exact conditional phase interval {#ou-native-mark-arc}

In the [noiseless four comparisons](#ou-native-mark-quarter), put $c=|\cos\theta|$. For $1/10\le c\le2/5$ the optimal maximum dark-probability error is $(c-x)/2$, where $2c^2<x<c$ is the unique solution of
$$
\sqrt{3x^2/2-2c^4}+\sqrt{(1-2x)^2-(x-2c^2)^2}=1-c-c^2+x/2.
$$
Negating both endpoints reverses just the first two overlaps, so it suffices to take a positive cosine. Use the preceding ellipse and circle in proportions $2x,1-2x$, with
$$
a=c^2/x,\quad b=(x-2c^2)/(1-2x),\quad
g=\sqrt{3/8-a^2/2},\quad t=\sqrt{1-b^2}.
$$
The first two overlaps equal $x$ and the last two sum to $2c^2$. The equation makes the third equal to $1-c+x$. Thus all four errors in overlap have magnitude $c-x$.

Write $F$ for the left side minus the right side. Both radicals are concave in $x$ by concavity of $\sqrt{u^2-v^2}$ on $u>|v|$. At $2c^2$ the difference is $c-2c^2>0$. At $x=c$ it is negative since the third overlap would have to reach one, whereas the circle contributes $t=\sqrt{1-c^2}<1$ with positive weight and the ellipse contributes at most one. This gives a unique root with $F_x<0$. Also $F_c\ge1+2c-4c^3/(2c^2)=1$ because the first radical is at least $2c^2$ and the second is nondecreasing in $c$ at fixed $x$ in this region. Thus the root increases with $c$.

Use the preceding formulas for $r,h,k,w$. They still expose both points with support $1/t$. The following interval certificate checks $r,k>0$, $|h|<1/2$ and excludes larger support on the remaining 82416 pairs.

Start with the stated interval. On $[l,u]$ enclose $x$ between the lower bisection bound at $l$ and the upper bound at $u$, taking 35 steps from each initial bracket $[2c^2,c]$. For radicals $\sqrt P+\sqrt Q$ and positive right side $L$, test positivity of $F$ by $L^2<P+Q$ or $(L^2-P-Q)^2<4PQ$. Apply ordinary rational interval operations to the formulas for $a,b,g,t,r,h,k$ in order, bounding each square root by its floor at ten decimal places and the next decimal unit. Subdivide if the bounds do not establish $0<a<4/5$, $0<b<1$ or the required signs.

Put $N=10^{10}$. Round the midpoint of the box for $Nw$ down componentwise to $n$. With $\Delta$ denoting interval width, set
$$
E=(\Delta r+\Delta k+2\Delta h)/2+4/N,\qquad
J=\lfloor N(1/t_{\max}-E)\rfloor.
$$
Whenever $JI-\sum n_i M_i$ has positive leading principal minors, the pair is certified on this entire interval since $\|w-n/N\|_1\le E$ and $\|M_i\|\le1$. Pass only uncertified pairs to both halves. All tests finish by depth 16 with 19581 nodes including the root. This proves the support bound and hence optimality by the same sign argument.

## The transition near zero cosine {#ou-native-mark-small}

Continue the [conditional phase interval](#ou-native-mark-arc) with $c=|\cos\theta|$ and $p=0$. Put
$$
s=\sqrt3/2,\quad d=1/\sqrt3-1/2,\quad a_0=\frac{3d}{4(s-1/4)}.
$$
Let $c_0$ be the root in $(0.07766402935,0.07766402936)$ of
$$
(464+256\sqrt3)c^3-(24+16\sqrt3)c^2-(51+16\sqrt3)c+6=0.
$$
The preceding two-preparation formula extends down to $c_0$. For $0<c\le c_0$ the optimal maximum dark-probability error is $(c-x)/2$, where $c^2/a_0\le x<c$ and
$$
2sx+2c^2(1/2-d)+\sqrt{(1-2x)^2-(x-2c^2)^2}=1-c+x.
$$
At zero the circle alone gives zero error.

Add the point $Z=(0,1/2,s,-s)$ to the ellipse and circle. It is attainable by the matrix check below. The ellipse satisfies $g+da\le s-1/4$, with equality at $a_0$. Use this equality point, $Z$, and the circle point $b=(x-2c^2)/(1-2x)$, $t=\sqrt{1-b^2}$ with respective weights
$$
2c^2/a_0,\qquad 2x-2c^2/a_0,\qquad 1-2x.
$$
The first two overlaps are $x$ and the last two sum to $2c^2$. The equation sets the third to $1-c+x$. Its left side minus right side decreases strictly in $x$ since the radical has derivative $-(2+b)/t$. At $x=c$ the difference is negative since the circle contributes less than one. At $x=c^2/a_0$ moving the radical to one side and comparing squares gives the sign of the displayed cubic (the difference of squares is $c/3$ times the cubic and both sides are positive). The cubic decreases on $[0,1/10]$ and changes sign in the stated bracket. This proves existence and uniqueness and gives zero weight on $Z$ at the transition.

Use the support vector $(r,k,h+1/2,h-1/2)$ with $r=b/t$, $k=2(1/t-s)$ and $h=d-r$. Since $0<b\le c<0.078$ its signs are $(+,+,+,-)$. All three points give support $1/t$. To certify the upper bound on every remaining pair, take the 992 simultaneous conjugacy representatives from the previous check and denote their four symmetric matrices by $A,B,C,D$. Put $z=b/(1+t)$ and
$$
H=3(1+z^2)I-6(1+z^2)B+3(1-z^2)D
+\sqrt3(1-z^2)(3B-C-D)-6z(A-C-D).
$$
This is the support gap matrix times $3(1-z^2)$. Substitute $z=y/(20(1+y))$, covering $0\le z<1/20$. In every case all coefficients in $y,\lambda$ of $\det(\lambda I+(1+y)^2H)$ are nonnegative by expansion over $\mathbb Q(\sqrt3)$. Hence no negative eigenvalue is possible, since a positive $\lambda$ cannot be a root. This proves optimality by the four signed errors.

Exactly two representatives have $A=0$, $B=I/2$, $C=-D$, $C^2=3I/4$ and $\operatorname{tr}C=0$, giving $Z$ on a top eigenvector. For $c_0\le c\le1/10$ the preceding two-preparation root satisfies $x\le c^2/a_0$. Indeed when $c^2/a_0<c$ the cubic sign at that point is nonpositive and the two equations coincide there. Thus $a\ge a_0$ and the ellipse support dominates $Z$ since $a/(2g)\ge d$. On the other representatives the preceding interval test passes on $[0.077,0.1]$ by depth eight.

## Reaching cosine one half {#ou-native-mark-half}

The [two-preparation formula](#ou-native-mark-arc) remains optimal for $2/5\le c<1/2$. At $c=1/2$ the exact error is zero by a repeated grid rotation. Together with the [small-cosine transition](#ou-native-mark-small) this determines the four-test optimum throughout $0\le|\cos\theta|\le1/2$ at $p=0$.

The same concavity proof gives the unique root $2c^2<x<c$. Thus $2/5<a=c^2/x<1/2$. To bound $b=(x-2c^2)/(1-2x)$, test $b_0=1/4,3/8$ with
$$
X=\frac{2c^2+b_0}{1+2b_0},\qquad
P=3X^2/2-2c^4,\qquad
L=1-c-c^2+X/2-(1-2X)\sqrt{1-b_0^2}.
$$
Both test values lie in $(2c^2,c)$. Substitute $c=(4+5y)/(10+10y)$. The coefficients of $(1+y)^2L$ and $\sigma(1+y)^4(P-L^2)$ are nonnegative with positive constant terms for $\sigma=1,-1$ respectively at the two tests. The root is consequently between the test values and $1/4<b<3/8$.

Use the ellipse and circle parameters
$$
q=\frac{g-1/2}{1/2-a},\qquad z=\frac b{1+t},\qquad
a=\frac{2q^2+4q-1}{2(1+2q^2)},\quad
g=\frac{1+2q-2q^2}{2(1+2q^2)}.
$$
The bounds just proved give $2/5<q<1/2$ by the ellipse equation and $3/25<z<1/5$. With $v=(1+z^2)/(1-z^2)$, $r=2z/(1-z^2)$, $h=a/(2g)-r$ and $k=2v-1/2-3/(4g)$, the support vector $w=(r,k,h+1/2,h-1/2)$ has signs $(+,+,+,-)$. The two preparations attain support $v$.

For the 992 remaining simultaneous conjugacy representatives use independent nonnegative variables $y,u$ and substitute
$$
q=\frac{4+5y}{10(1+y)},\qquad z=\frac{3+5u}{25(1+u)}.
$$
Form the integer polynomial matrix
$$
H=32\cdot250000(1+2q^2)g(1-z^2)(1+y)^2(1+u)^2
\left(vI-\sum_{i=1}^4w_iM_i\right).
$$
In all 992 cases expanding $\det(\lambda I+H)$ gives nonnegative coefficients. To reproduce the check encode $y^iu^j$ at index $i+9j$ for each power of $\lambda$ and use integer convolution in the determinant expansion. Each entry has degree at most two in each variable, so no product of four entries causes an index collision. The leading coefficient in $\lambda$ is one. Thus no positive $\lambda$ can be a root, proving positive semidefiniteness and completing the support argument.

## The exact small-phase coefficient {#ou-native-mark-cap}

For the [four comparisons](#ou-native-mark-four-tests) let $s=\sqrt3/2$, $m=1+s$ and let $n$ be the positive root of $n^2+(8+9\sqrt3)n-5/4=0$. With $c=|\cos\theta|$ and $s\le c\le1$,
$$
\delta_0(\theta)=\frac{(1-c)(c-s)}{2m+n+1}
=\frac{1-s}{2(2m+n+1)}\theta^2+O(\theta^4)\qquad(\theta\to0).
$$
By sign symmetry take a positive cosine. The normal $w=(m,m,n,-1)$ has support $2m+n-1$ on the native overlap vectors. The identity and repeated rotation through $\pi/6$ give equality at $(1,1,1,1)$ and $(s,s,1,1/2)$. The target exceeds this support by $2(1-c)(c-s)$, giving the claimed lower bound after division by $2\|w\|_1$.

Here are finite checks of the support and a third attaining point. Use the [symmetric matrices](#ou-native-mark-quarter) $M_i$ and put $H=(2m+n-1)I-\sum_i w_i M_i$. For every ordered pair the sums of principal minors of $H$ at each size one through four are nonnegative. Equivalently $\det(\lambda I+H)$ has nonnegative coefficients, proving $H\succeq0$. One may use the 992 residual representatives and one example of each circle and ellipse family since each family has the same support throughout. For exact arithmetic reduce in the basis $1,\sqrt3,v,v\sqrt3$ with $v=2n$ and $v^2=5-(16+18\sqrt3)v$. For opposite signs in $A+Bv$ compare $-A/B$ to the positive root using this quadratic.

Choose
$$
2U=\begin{pmatrix}-1&-1&-1&-1\\1&1&-1&-1\\1&-1&1&-1\\1&-1&-1&1\end{pmatrix},
\qquad
R=\begin{pmatrix}0&-1&0&0\\0&0&0&1\\0&0&1&0\\-1&0&0&0\end{pmatrix}.
$$
Here $\det H=0$ and $\operatorname{tr}(\operatorname{adj} H)>0$. The normalized adjugate is a rank-one state on the kernel. Tracing against $M_i$ gives $(a,a,f,j)$ with $0.942<a<0.943$ and $0.834<f<0.836$ by the same field arithmetic.

Write $e=2(1-c)(c-s)/(2m+n+1)$. Give the kernel point weight $\alpha=e/(1-f)$, the repeated rotation weight $\beta=(1-c+e-\alpha(1-a))/(1-s)$ and the identity the rest. Since $1-a<1-f$, $\beta\ge0$. Also $e+\alpha(a-s)\le 1.5e\le c-s$, so $\alpha+\beta\le1$. The first three coordinates are $c-e,c-e,1-e$ and equality in the support forces the fourth to be $2c^2-1+e$. Thus this preparation attains the bound.

## Worst phase of the four comparisons {#ou-native-mark-peak}

The [noiseless conditional error](#ou-native-mark-four-tests) has a unique maximizing **absolute cosine** $c_*$ over all phases. It satisfies
$$
0.23282834768728<c_*<0.23282834768730,\qquad
0.01191350447417<\max_\theta\delta_0(\theta)<0.01191350447418.
$$

First exclude $1/2\le c\le7/8$. Sort the 288 distinct Hurwitz actions lexicographically by their row-major entries. Index ordered pairs starting at zero with the second action varying fastest. For each row below mix pairs $6825,4050,4046$ in proportions $A,B,10000-A-B$. Use normalized input vectors $(0,k,-l,k)$, $(p,q,r,t)$ and $(0,6280,-6280,4597)$ respectively.

~~~text
16c     A     B    k     l      p      q     r      t
  9  8470  1530  140  9998  -3150  -3645  8654  -1378
 10  6859  3141  285  9992  -3028  -3712  8606  -1733
 11  5190  3671  411  9983  -2983  -3760  8576  -1850
 12  3451  2987  510  9974  -2966  -3820  8553  -1858
 13  1629  1639  597  9964  -2944  -3880  8530  -1873
~~~

Direct rational substitution gives maximum probability errors below $0.007$. Use the exact grid match at $1/2$ and the [small-phase formula](#ou-native-mark-cap) at $7/8$, which also bounds all larger cosines by $0.002$. Mix neighboring preparations by linear interpolation in $c$. Only the fourth target probability is nonlinear, and its interpolation error is at most $1/1024$. Thus the whole middle interval has error below $0.008$.

On the [small-cosine branch](#ou-native-mark-small), $x\ge3c/4$ so the error is at most $c/8<0.01$. To check this when $3c/4$ is inside the root bracket, substitute it into the equation and isolate the radical. Both its required right side and the difference of squares (radicand minus squared right side) divided by $c$ are positive for $0<c\le0.078$, by expanding after $c=0.078u/(1+u)$ and clearing $(1+u)^4$.

The [quarter-cosine witness](#ou-native-mark-quarter) now forces a maximum inside the [two-preparation branch](#ou-native-mark-arc), continued [up to one half](#ou-native-mark-half). Put $e=c-x$ and form
$$
P=3x^2/2-2c^4,\quad Q=(1-2x)^2-(x-2c^2)^2,\quad L=1-c-c^2+x/2,
\qquad H=(L^2-P-Q)^2-4PQ.
$$
After substituting $x=c-e$, stationarity implies $H=H_c=0$ since the branch is differentiable. Isolate the roots of $\operatorname{Res}_e(H,H_c)$ by Sturm counting on $[0.077,1/2]$. Besides $1/2$ there are just two, one in the stated bracket and the other in $(0.46282831791206,0.46282831791208)$. Refine both brackets to width $10^{-17}$ and bisect the original unsquared equation 70 times at the left endpoints. The optimum is 1-Lipschitz in $c$ here because each target probability is, so the bracket width bounds the additional error. The second candidate gives less than $0.003$, leaving only the first and yielding the stated bounds.

Consequently for $TD\to\infty$ and $p=o(1)$ the supremum of the optimal conditional error over retained marks tends to this same maximum. Indeed Riemann–von Mangoldt supplies an ordinate with $\gamma D$ in every fixed neighborhood of $\arccos c_*$ for all sufficiently small $D$. Continuity and uniform convergence of $\delta_p$ to $\delta_0$ give the lower limit and the global upper bound. This concerns mark-dependent preparation before the comparison is drawn.

## Motion of the conditional peak {#ou-native-mark-noise}

Write $f(c,p)$ for the optimal [four-test error](#ou-native-mark-four-tests) at absolute cosine $c$ and independent record flip probability $p$. For sufficiently small $p\ge0$ its maximum $M(p)$ occurs at a unique $c(p)$. Both functions are analytic at zero, with
$$
-1.406123399<M'(0)<-1.406123398,\qquad
1.771560759<c'(0)<1.771560761.
$$
Put $v=1-2p$, $m=vc$, $e=2f(c,p)$ and $x=m-e$. Near the [noiseless peak](#ou-native-mark-peak) the target is $(m,m,v^2,2m^2-v^2)$. Use
$$
P=3x^2/2-2m^4,\quad Q=(1-2x)^2-(x-2m^2)^2,\quad
L=v^2-m-m^2+x/2,\quad H=(L^2-P-Q)^2-4PQ.
$$
At the peak $P,Q,L,L^2-P-Q$ are positive and $H_e<0$. The implicit root of $H=0$ therefore satisfies $\sqrt P+\sqrt Q=L$ locally. In the [ellipse and circle construction](#ou-native-mark-arc) replace $c$ by $m$ in $a,b$, retaining weights $2x,1-2x$. The four overlaps become $(x,x,v^2-e,2m^2-v^2+e)$. The signs of the supporting normal and all residual matrix gaps are strict at the peak by the interval certificate, hence persist nearby. Both active families retain equality by their support formulas. This proves local optimality and analyticity.

At the noiseless peak $H_c=0$. Implicit differentiation gives
$$
K=-f_{cc}=\frac{H_{cc}}{2H_e}\in(0.394586557,0.394586558),\quad
M'(0)=-\frac{H_p}{2H_e},\quad c'(0)=\frac{H_{ce}H_p-H_{cp}H_e}{H_{cc}H_e}.
$$
The bounds follow by expanding the numerators and denominators separately at $p=0$ and bounding each monomial on the preceding peak brackets for $c,e/2$. Strict negative curvature gives a unique nearby analytic critical point. Uniform convergence to the noiseless error and its unique maximum exclude all maximizers outside this neighborhood for small $p$.

If $TD\to\infty$ and $p=o(1)$, then
$$
0\le M(p)-\sup_{0<\gamma\le T} f(|\cos(\gamma D)|,p)=O(D^2).
$$
Indeed Riemann–von Mangoldt with remainder $O(\log t)$ puts an ordinate within a sufficiently large fixed distance of $\arccos(c(p))/D$. Its cosine misses by $O(D)$ and the first derivative at the maximum vanishes. The second derivative is uniformly bounded nearby.

## Marks near the worst phase {#ou-native-mark-window}

Keep the [moving peak](#ou-native-mark-noise) and the normalized signed Poisson law. Let $\epsilon\downarrow0$, $D=o(\sqrt\epsilon)$, $p=o(1)$ and $TD\to\infty$. Put $c_*=c(0)$ and $K=-f_{cc}(c_*,0)$. Then
$$
\Pr_T\{f(|\cos(\Gamma D)|,p)\ge M(p)-\epsilon\}
\sim\frac{\sqrt{2/K}}{\pi Z(1-c_*^2)^{3/2}}\,D\log(1/D)\sqrt\epsilon .
$$

By uniqueness, compactness and uniform convergence only the analytic neighborhood contributes. Taylor expansion about $c(p)$ gives the two boundary displacements $\pm\sqrt{2\epsilon/K}(1+o(1))$. Thus on the positive phase axis the event consists of intervals about $|j\pi+\arccos c(p)|$, $j\in\mathbb Z$, of common asymptotic length
$$
w=2\sqrt{2\epsilon/K}/\sqrt{1-c_*^2}.
$$
For fixed $j$ write $t_j=|j\pi+\arccos c_*|$. Counting both signs through the positive ordinate with its full weight, Riemann–von Mangoldt gives the mass of this interval as
$$
(1+o(1))\frac{D\log(1/D)w}{2\pi Z t_j^2}.
$$
Indeed the ordinate interval has length asymptotic to $w/D\to\infty$, absorbing the logarithmic counting remainder. For every $j$, including intervals clipped by the cutoff, the count is $O((1+w/D)\log((2+|j|)/D))$ and the weight per occurrence is $O(D^2/(1+|j|)^2)$. Dividing by $D\log(1/D)w$ therefore gives a summable majorant independent of the parameters. Sum the limits and use $\sum_{j\in\mathbb Z}t_j^{-2}=\csc^2(\arccos c_*)$ from the cotangent partial fractions.

Under the RH input use [Littlewood's counting remainder](ch12-shared-arithmetic-clock.md) $O(\log t/\log\log t)$. Write $B=\log\log(1/D)$. The same equivalent holds under the weaker width requirement $D/B=o(\sqrt\epsilon)$. Indeed each interval count is now bounded by $O((w/D+1/B)\log((2+|j|)/D))$ since its ordinate height is at least a constant times $1/D$. For fixed $j$ the new remainder is negligible and the same summable majorant applies. Moreover a sufficiently large fixed multiple of $1/B$ on either side of $\arccos(c(p))/D$ supplies a positive count by the main term. The preceding quadratic sampling loss therefore improves to $O(D^2/B^2)$.

## How much of the peak can one bit retain? {#ou-native-mark-bit}

In the [shrinking window regime](#ou-native-mark-window), disclose just one bit about the common mark before choosing the comparison. It may be randomized using the mark alone. On the event $E$ that the bit equals one, average the four target probabilities before taking their distance to the native preparation set in maximum norm. Denote this conditional error by $J(E)$. The recipe can adapt to the bit, with no access to the selected comparison.

Let $w$ be the [ellipse and circle normal](#ou-native-mark-quarter) at the [noiseless peak](#ou-native-mark-peak), $\lambda=-w_4/\|w\|_1>0$, and $\ell=\log(1/D)$. Then
$$
\sup_{J(E)\ge M(p)-\epsilon}\Pr_T(E)
\sim \rho(c_*)\sqrt{12/\lambda}\,D\ell\sqrt\epsilon,\qquad
\rho(z)=\frac{1}{4\pi Z(1-z)\sqrt{1-z^2}} .
$$
The bit can select a band of signed cosine $X=\cos(\Gamma D)$ about the **positive** maximizer $c(p)$. Both signs of the ordinate are included.

First consider any sequence of qualifying events. Every weak limit of the conditional laws of $X$ is supported on $\{\pm c_*\}$ by convexity of distance to the feasible convex set, uniform convergence and uniqueness of the maximizing absolute cosine. A nontrivial mixture of the two signs gives strictly smaller error. Indeed mix the attaining preparations in the same proportions. This gives strict slack in the first two errors by sign cancellation. Now add a small positive fraction of a repeated grid recipe matching the last two entries exactly. The latter exists by mixing repeated cosines zero and one to attain second moment $c_*^2$. The first two errors still have slack. Continuity thus forces every limit to be a point mass.

Put $\mu=|\mathbb E[X\mid E]|$ and $V=\operatorname{Var}(X\mid E)$. After sign reflection the averaged overlap target differs from the target at $\mu$ only by $2v^2 V$ in its fourth entry. Near the peak the distance is analytic in $(\mu,p,V)$. Indeed in the [moving-peak equations](#ou-native-mark-noise) replace $m^2$ by $m^2+v^2 V$ throughout, keeping $m=v\mu$. The implicit derivative in the error variable is nonzero, and the strict support gaps persist. The support inequality at the peak is tight, so differentiating the distance in this fourth coordinate gives $w_4/(2\|w\|_1)$ in overlap units. Consequently
$$
M(p)-J(E)=(K/2+o(1))(\mu-c(p))^2+(\lambda+o(1))V .
$$

For centers $z_D\to z=\pm c_*$ the measures of $(X-z_D)/\sqrt\epsilon$ divided by $D\ell\sqrt\epsilon$ converge locally to $\rho(z)$ times Lebesgue measure. Apply the preceding interval count to each inverse branch and sum using the same majorant. The positive phase centers are $|2j\pi+\arccos z|$ and their inverse squares sum to $1/(2(1-z))$. The change of variable contributes $1/\sqrt{1-z^2}$.

Center at the signed conditional mean. The scaled selected submeasure is dominated by this full measure and its second moment is at most $(1/\lambda+o(1))$ times its mass. Chebyshev puts at least half its mass on a fixed compact interval, giving bounded total mass and then tightness. Along any convergent subsequence the limiting mass $b$ has density bounded by $\rho(z)$ and second moment at most $b/\lambda$ by lower semicontinuity. Filling the centered interval first minimizes this moment, giving $b^3/(12\rho(z)^2)\le b/\lambda$. The larger density is at $+c_*$. Conversely choose $|X-c(p)|\le r\sqrt\epsilon$ for fixed $r<\sqrt{3/\lambda}$. The scaled conditional law tends to the uniform law on $[-r,r]$, giving loss $(\lambda r^2/3+o(1))\epsilon$. Letting $r$ increase to the endpoint proves the formula.

Dividing by the full-mark near-peak mass gives $(1+c_*)\sqrt{6K/\lambda}/4\in(0.83985478934,0.83985478935)$. For arithmetic verification substitute $m^2+V$ for $m^2$ in $H$ at $p=0$ and evaluate $H_V/(2H_e)$ at the peak and $V=0$. The peak brackets give $0.31883821662<\lambda<0.31883821663$. The ratio compares two masses. Membership in the selected event need not imply that the individual error exceeds the same threshold.

## Allocating two bits between the peaks {#ou-native-mark-two-bits}

Use the [one-bit setting](#ou-native-mark-bit) with four possible outputs. Sum the probabilities of all outputs whose conditional error is at least $M(p)-\epsilon$. Write $B_2$ for the supremum of this sum and $B_1$ for the one-bit supremum. Put $\kappa=K/2$, $q=(1-c_*)/(1+c_*)$ and
$$
F_m=\sqrt{\frac{m^2\lambda}{\lambda+(m^2-1)\kappa}}.
$$
Then $B_2/B_1\to F_2+q\in(1.80566309311,1.80566309312)$. Two selected outputs go to the positive cosine peak and one to the negative peak. The fourth collects the remainder.

Each qualifying output has probability at most $B_1=o(1)$, leaving at most three such outputs. Pass to subsequences fixing their peak signs as in the one-bit proof. At one peak with density $\rho$, center at the signed moving peak and scale displacements by $1/\sqrt\epsilon$ and masses by $1/(D\ell\sqrt\epsilon)$. For $m$ selected outputs let the limiting masses be $b_i$ with sum $b$. The aggregate limit has density bounded by $\rho$ since output probabilities given a mark sum to one. The scaled means stay bounded and the scaled variances are bounded by the loss expansion. Tightness and convergence of first moments follow, and zero limiting masses can be dropped.

Let $T$ be the aggregate second moment about the peak and $T_i$ each output's second moment about its own mean, without normalizing masses. By lower semicontinuity and $\lambda>\kappa>0$, the summed loss constraint gives
$$
b\ge\kappa T+(\lambda-\kappa)\sum_iT_i
\ge\frac{\kappa b^3+(\lambda-\kappa)\sum_i b_i^3}{12\rho^2}
\ge\frac{b^3}{12\rho^2}\left(\kappa+\frac{\lambda-\kappa}{m^2}\right).
$$
The second inequality fills intervals at density $\rho$ about the respective centers. Thus the bound is $F_m$ times the one-cell limit at this peak. For $m=1,2$ it is sharp. Divide the centered interval of length $F_m\sqrt{12/\lambda}$ into $m$ equal parts. Their limiting losses are equal by reflection and every moment bound is tight. Shrink the interval by a fixed factor below one before taking limits, then let the factor tend to one.

The negative-to-positive density ratio is $q<1$. The preceding bounds on $\lambda,K,c_*$ give $F_3<1+q$ and $F_2>1$. Hence concentrating all three outputs on either side loses to splitting them, and $F_2+q>1+qF_2$. This proves the allocation and the limit.

## A finite partition for any fixed alphabet {#ou-native-mark-finite}

Use the [two-bit notation](#ou-native-mark-two-bits) and put $\tau=\kappa/\lambda$. At either peak multiply the scaled displacement by $\sqrt\lambda$. Define $L_m$ to be the maximum total length assigned to $m$ labels in a partition of $[-4,4]$ with an additional discard label. Each nonempty selected label, under uniform length on its union of intervals, must satisfy
$$
\operatorname{Var}(Y)+\tau(\mathbb E Y)^2\le1.
$$
It suffices to allow $3\binom{m+1}2$ internal cuts. Put $L_0=0$. For $n\ge2$ fixed outputs, the supremum of total qualifying probability is asymptotic to
$$
\frac{D\ell\sqrt\epsilon}{\sqrt\lambda}
\max_{i+j=n-1}\left(\rho(c_*)L_i+\rho(-c_*)L_j\right).
$$

Indeed the preceding compactness argument applies to any fixed number of outputs. At least one must be discarded. After division by the local density, limiting measures have aggregate density at most one. For mean $a$ the loss is the minimum over $z$ of the expectation of $Y^2-2(1-\tau)zY+(1-\tau)z^2$, attained at $z=a$. Since $\tau>0.6$, $|a|\le1/\sqrt\tau$ and this integrand at $a$ exceeds one for $|Y|>4$. Discarding such tails preserves feasibility and decreases length, so for the maximum one must also exclude any advantage from using the tails.

To retain the mass, first sum the losses weighted by the respective masses. The aggregate second moment times $\tau$ is at most the total mass $b$, and filling at unit density gives $\tau b^3/12\le b$. Thus $b<5$. There is enough unused density in $[-5/2,5/2]$ to relocate all mass outside $[-4,4]$. For every original mean $a$ the fixed quadratic above is lower everywhere in this inner interval than anywhere outside the outer one, since $(1-\tau)|a|<0.52$. Relocation preserves each mass and can only reduce its loss after minimizing again.

For the finite partition step allow measurable label probabilities summing to one, counting discard as label zero. The attainable vectors of moments of degrees zero through two for labels $1,\ldots,m$ form a compact convex body by weak-star compactness. Equal probabilities give an interior point by small independent quadratic perturbations absorbed by the discard label, since the polynomial Gram matrix is invertible. At any interior moment vector maximize the integral of $jY^3$ summed against the label probabilities $j=0,\ldots,m$. The concave value function has a supporting affine majorant there. Subtracting its linear moment charges makes the optimizer maximize pointwise among cubics $jY^3+P_j(Y)$ with $\deg P_j\le2$. Ties occur only at the stated finite number of possible cuts. Boundary moment vectors follow by approximation and compactness of ordered cuts and finitely many label sequences. This preserves all three moments and proves attainment. Conversely shrink a maximizing partition slightly toward zero and apply local measure convergence as in the one-bit proof. All nonempty cells then have strict slack. Let the shrink factor tend to one.

For $m\ge3$ the earlier bound $L_m\le\sqrt{12}F_m$ is strict. Attainment of equality would require equal lengths filling adjacent intervals centered collectively at zero. Their means have unequal absolute values, so with equal variances they cannot all have loss one. Yet $L_3>L_2$. Set
$$
r=0.04,\qquad a=2.03732,\qquad b=2.04990.
$$
Use $[r,a]$ and its reflection separately. Assign the remaining part of $[-b,b]$ to a third label, combining the center and both ends. Endpoints may be assigned arbitrarily. The previous rational brackets give
$$
\frac{(a-r)^2}{12}+\tau\frac{(a+r)^2}4<1,\qquad
\frac{r^3+b^3-a^3}{3(r+b-a)}<1,\qquad
b>\frac{2}{\sqrt{\tau+1/3}}+0.00023.
$$
Thus $L_3\ge2b>L_2+0.00046$. This is a certified gain, without a claim of optimality for this partition.

## Quadratic envelopes of optimal labels {#ou-native-mark-envelope}

For the [finite partition problem](#ou-native-mark-finite) an optimum fills one interval containing zero in at most $2m-1$ consecutive pieces, for $m\ge1$. Every used label has loss exactly one.

Take an optimizer, dropping empty labels and merging labels with identical means. Freeze each remaining mean $a_i$ and put
$$
Q_i(y)=y^2-2(1-\tau)a_i y+(1-\tau)a_i^2-1 .
$$
Maximize mass over measurable assignments on $[-4,4]$ subject to each assigned integral of $Q_i$ being nonpositive. The original optimizer remains optimal because recomputing means only relaxes feasibility. Each $Q_i(0)<0$ since $|a_i|\le1/\sqrt\tau$ and $\tau>1/2$. Dividing a small neighborhood of zero among all labels gives strict feasibility.

The attainable vectors of these integrals and mass are compact and convex when randomized assignments are allowed. By finite-dimensional separation with strict feasibility, multipliers $t_i\ge0$ exist so that the optimizer selects the largest of zero and the scores $1-t_i Q_i(y)$ almost everywhere, with complementary slackness. A zero multiplier would give a positive score everywhere, forcing mass eight, whereas the previous moment bound gives mass below five. Hence every multiplier is positive and every constraint tight. The positive score sets are intervals containing zero, so their union is one interval. Distinct means give distinct polynomials, with only finitely many ties.

Read the winning labels from left to right, suppressing repetitions on adjacent pieces. No subsequence $ijij$ with $i\ne j$ can occur since the score difference would change sign three times. If the first symbol occurs $k$ times, the intervening blocks and the suffix use disjoint alphabets. At least $k-1$ blocks are nonempty. Induction on the alphabet gives total length at most $k+2(m-1)-(k-1)=2m-1$.

For three labels the strict gain over two requires all three. Enumerating words of lengths three through five up to reflection and relabeling gives $012,0102,0120,01020,01210$. Let $h=1/\sqrt\tau$. Every used label has mean strictly inside $(-h,h)$ by positive variance. A nondegenerate interval inside $[-h,h]$ has loss strictly below one. Indeed for midpoint $z$ its half-length is at most $h-|z|$, and $(h-|z|)^2/3+\tau z^2<1$ for $|z|<h$ by strict convexity and $\tau>1/3$.

In $012$ both ends of the middle interval lie between the two outer means, contradicting tightness. In $0120$ the common endpoint of the two inner intervals lies between their means. Tightness then forces their other endpoints past $-h$ and $h$ respectively. The outer label has $\mathbb E Y^2>h^2$, forcing loss at least $\tau\mathbb E Y^2>1$. Thus only $0102,01020,01210$ remain.

## The symmetric five-piece candidate {#ou-native-mark-symmetric}

If a three-label optimizer has [word](#ou-native-mark-envelope) $01020$, it is symmetric and its length in the original local coordinate is $2B$, where
$$
B^3-3B=4(1-\tau)/\tau,\qquad 2.0499088088<B<2.0499088091.
$$
This length is feasible regardless of which word wins.

For the symmetry argument rescale the local coordinate by $\sqrt\tau$, so the loss budget becomes $\tau$ and all means lie in $(-1,1)$. Put $\delta=1-\tau$. For a mean $z$ the frozen quadratic is $Q_z(y)=y^2-2\delta zy+\delta z^2-\tau$. A single interval of mean $z$ has half-length $w(z)=\sqrt{3\tau(1-z^2)}$ by saturation. Let $M$ be the mean of label zero. At both ends of an inner interval the scores tie, so
$$
t_z Q_z-t_0 Q_M=(t_z-t_0)((y-z)^2-w(z)^2).
$$
Here $t_z>t_0$ by the score ordering inside and outside. Comparing linear coefficients and then evaluating at $z$ gives
$$
(t_z/t_0-1)\tau z=\delta(z-M),\qquad
(t_z/t_0-1)2w(z)^2/3=\delta(z-M)^2 .
$$
Distinct means therefore force $M=3z-2/z$. The two inner means are $p,-q$ with $pq=2/3$ and $M=3(p-q)$.

For the full interval with midpoint $b$ and half-length $W$, summing the losses gives $b^2+W^2/3\le1$. Hence $|b|+W\le2<4\sqrt\tau$ and neither boundary is clipped. Both are zeros of the outer score, so $b=\delta M$. Suppose $p>q$ after reflection. Comparing first moments gives
$$
\tau W=w(p)+w(q)+\frac{qw(q)-pw(p)}{3(p-q)}
=w(p)+w(q)+\frac{\tau(p+q)(p^2+q^2-1)}{qw(q)+pw(p)}.
$$
Since $2/3<p,q<1$ and $pq=2/3$, $4/3\le p^2+q^2\le13/9$. Thus $w(p)+w(q)\ge\sqrt{5\tau/3}>1$. The denominator is at most $\sqrt{3\tau}<1.37$ and $p+q>1.6$, so the last fraction exceeds $0.23$. This contradicts $W\le\sqrt3$ since $0.618<\tau<0.619$. Hence $p=q=\sqrt{2/3}$ and $M=0$.

Back in the original coordinate the inner intervals have half-length one and centers $\pm\sqrt{2/(3\tau)}$. Give their complement in $[-B,B]$ to label zero. Its mean vanishes and integrating $y^2-1$ over this complement gives zero precisely at the displayed cubic. The root exceeds $1+\sqrt{2/(3\tau)}$ and is unique there by monotonicity, proving feasibility.

## Three labels favor an asymmetric partition {#ou-native-mark-three}

For the [local length problem](#ou-native-mark-finite) the optimal word up to reflection and relabeling is $0102$, with
$$
4.11452034<L_3<4.11452037 .
$$
Use the [rescaled coordinate](#ou-native-mark-symmetric) with loss budget $\tau$. An independent lower certificate has consecutive endpoints
$$
(-1.60028796772,-0.03876172188,0.38538311482,1.45431465225,1.63632055877).
$$
Assign labels $2,0,1,0$. Integrating $1,y,y^2$ on each label gives all losses below $0.618788051$ and length above the claimed lower bound after division by $\sqrt\tau$. This excludes the symmetric candidate.

To exclude $01210$, let the full interval have half-length $W$ and midpoint $(1-\tau)M$ for outer mean $M$. Remove the middle block of half-length $kW$ and midpoint $b$. The mean identity gives $b=(1-\tau/k)M$ and strict containment implies $\tau|M|<kW$. The variance of the remaining outer label is $W^2(1+k+k^2)/3-k(b-M)^2$ by subtraction of moments. Saturation gives
$$
W^2(1+k+k^2)/3=\tau+\tau M^2(\tau/k-1).
$$
For $k\ge\tau$ this implies $W^2\le3\tau$. Otherwise containment gives $W^2[1/3-2k/3+(1/3+1/\tau)k^2]\le\tau$. The bracket has minimum $1/3-1/[9(1/3+1/\tau)]>1/4$. In both cases the original length is less than four.

It remains to optimize $2010$. Let the block $010$ have midpoint $b$ and half-length $W$, with the inner interval of mean $z$ and half-length $kW$. Its left endpoint exceeds $-1$ because the leftmost singleton has mean above $-1$. Thus $z>0$ by saturation. The [inner mean identity](#ou-native-mark-symmetric) gives the mean $M$ of label zero. Put
$$
s=z^{-2}-1,\quad M=z(1-2s),\qquad b=M+k(z-M),\qquad k^2W^2=3\tau sz^2 .
$$
The remaining label-zero variance is $W^2(1+k+k^2)/3-k(z-M)^2=\tau(1-M^2)$. Dividing by $sz^2$ yields $\tau(1+k+k^2)/k^2-4ks=\tau(5-4s)$. Hence
$$
s=\frac{\tau(1+k-4k^2)}{4k^2(k-\tau)},\qquad z=(1+s)^{-1/2}.
$$
Positivity requires $k>\tau$ and $1+k-4k^2>0$. Containment requires $W>2sz$, hence $4k^2+2k-1>3\tau$. Together these give $0.63<k<0.641$. Write $l=b-W$ for the right endpoint of label two. It satisfies $-1<l<1$. Its saturated half-length and the total original length are
$$
v=\frac{3\tau l+\sqrt{3\tau(1+3\tau-l^2)}}{1+3\tau},\qquad F(k)=2(W+v)/\sqrt\tau .
$$

Here are interval checks for the last maximization. On $[0.6375,0.6387]$ direct interval differentiation gives $F''<0$. At $0.63813672$ and $0.63813675$ the derivative is respectively positive and negative. The intervening root satisfies the strict containment and endpoint conditions. Substitution gives the displayed length bounds. Conversely the formulas reconstruct the saturated intervals at this root, so the maximum is attained.

On both remaining intervals bisect until infeasibility or $F<4.11$ is certified. When $1+k-4k^2<0.0001$, bound $s$ above by replacing the numerator factor by $0.0001$ and use $F\le2(\sqrt3+\sqrt{3s}/k)$. For the central derivative check bisect until every second derivative interval is negative. Use the preceding curvature and variance brackets for $\tau$ and bound the root value by midpoint evaluation plus the derivative bound times the bracket width.

## Strict gain from every additional label {#ou-native-mark-split}

For the [local lengths](#ou-native-mark-finite) with $0.6<\tau<1$ and $m\ge1$,
$$
L_{m+1}-L_m\ge\frac{1-\tau}{500000(2m-1)^6}.
$$

Take an [optimal envelope](#ou-native-mark-envelope). Its longest piece $[c-r,c+r]$ has $r\ge1/(2m-1)$ since $L_m\ge L_1=\sqrt{12}$. Let its label have total length $b<5$ and mean $a$. Split the entire label with probabilities $(1\pm f)/2$, setting $f=0$ outside this piece and, for $y=c+ru$,
$$
h=c-(1-\tau)a,\qquad f=\frac{ru-5h(3u^2-1)/2}{30}.
$$
Here $r\le4$ and $|h|<5$, so $|f|<1$. With $Q_a(y)=y^2-2(1-\tau)ay+(1-\tau)a^2-1$, integration over the piece gives
$$
\int f\,dy=\int f Q_a\,dy=0,\qquad \tfrac12\int yf\,dy=r^3/90=:d.
$$
Indeed the linear and quadratic terms of $Q_a(c+ru)$ are $2hru+r^2u^2$, and the two contributions cancel since $\int_{-1}^1 u^2(3u^2-1)/2\,du=4/15$.

Both children have mass $b/2$ and zero integral of $Q_a$. Using their own means $z=a\pm2d/b$ decreases each integral by $2(1-\tau)d^2/b$. Since $|z|\le1/\sqrt\tau$, we have $Q_z<22$ throughout $[-4,4]$. Add the claimed extra length from the unused set of length greater than three to one child. Its cost at the frozen $z$ is below the available slack because $22/500000<2/(5\cdot90^2)$. Reoptimizing its mean only helps. The finite moment partition argument converts this assignment to intervals without changing feasibility.

Consequently every optimal allocation in the two-peak coefficient assigns unboundedly many labels to **each** peak as the output count tends to infinity, provided both densities are positive. Indeed $L_m$ increases to a finite limit, so its successive differences vanish. Along any subsequence with one count fixed, moving a label from the growing side eventually gives a strict weighted gain. This concerns the coefficients after taking the small-window limit at each fixed output count.

Put $L_\infty=\sup_m L_m$. For every $k\ge1$,
$$
\frac{1-\tau}{5000000(2k-1)^5}\le L_\infty-L_k
\le L_k\left(\sqrt{1+\frac{1-\tau}{\tau k^2}}-1\right).
$$
The lower bound follows by summing the gain and comparing with the integral of $(2x-1)^{-6}$ from $k$ to infinity. For the upper bound group the labels of any finite optimizer by dividing $[-1/\sqrt\tau,1/\sqrt\tau]$ into $k$ equal bins for their means. In each occupied bin the merged loss equals the mass-weighted average loss plus $1-\tau$ times the weighted variance of the means. The variance is at most $1/(\tau k^2)$ by comparison with the bin midpoint. Contract all coordinates by the reciprocal of the displayed square root to restore feasibility with at most $k$ labels, then take the supremum.

### Matching orders from the central interval {#ou-native-mark-central-rate}

In fact $L_{m+1}-L_m\ge (1-\tau)/(440000000m^3)$. On $I=[-1/10,1/10]$ every used mean $a$ satisfies
$$
1/5<w=-Q_a\le1,\qquad R=(y-a)/w,\qquad
R'=\frac{1+y^2-2ay+(1-\tau)a^2}{w^2}>3/5.
$$
These follow from $|a|<1.3$ and completing the square in $w$. Thus every envelope score is positive here. Write $s_i$ for each label's length in $I$ and $b_i$ for its full length. By Cauchy twice,
$$
(1/5)^4=(\sum s_i)^4\le m^2(\sum s_i^2)^2
\le m^2\sum b_i\sum s_i^4/b_i.
$$
Choose a label with $s^4/b\ge1/(3125m^3)$. On its central portion take a length median $t$ and put $f=\operatorname{sgn}(y-t)/(5w)$ there, zero elsewhere. The split with probabilities $(1\pm f)/2$ still preserves zero integral of $Q_a$ in each child. The centered moment shift satisfies
$$
d=\tfrac12\int(y-a)f\,dy
=\tfrac1{10}\int_{\rm central}|R(y)-R(t)|\,dy
\ge \tfrac3{50}\cdot s^2/4\ge s^2/80,
$$
since the integral of distance to $t$ is minimized by filling the centered interval. A child of mass $p$ now gains slack $(1-\tau)d^2/p\ge(1-\tau)s^4/(6400b)$. Adding unused length as above proves the claim. Summing and using the bin estimate gives
$$
\frac{1-\tau}{880000000m^2}\le L_\infty-L_m\le\frac{5(1-\tau)}{2\tau m^2}.
$$

For two fixed positive peak densities, splitting $N$ labels as evenly as possible gives weighted deficit $O(N^{-2})$. Each optimal side must therefore use $\Omega(N)$ labels by the lower bound, and the optimal weighted deficit is $\Theta(N^{-2})$.

### The cost of merging adjacent means {#ou-native-mark-merge}

Write $\Delta_m=L_{m+1}-L_m$. Then
$$
\frac{1-\tau}{440000000m^3}\le\Delta_m\le\frac{2125(1-\tau)}{m^3}.
$$
Order the means of an optimal assignment with $m+1$ labels. Strict gain ensures all labels occur and no means coincide. For adjacent masses $b_i,b_{i+1}$ put $B_i=b_i+b_{i+1}$ and let $g_i$ be their mean gap. Merging increases the integrated loss by
$$
e_i=(1-\tau)\frac{b_i b_{i+1}}{B_i}g_i^2\le(1-\tau)B_i g_i^2/4.
$$
Hölder gives $(\sum_i e_i^{1/3})^3\le(1-\tau)(\sum_i B_i)(\sum_i g_i)^2/4<17(1-\tau)$ since the sums are below $10$ and $2.6$. Choose the least cost $e$, hence $e\le17(1-\tau)/m^3$.

Freeze the merged mean $a$. With probability $p=25e/(1+25e)$ use the assignment giving only $I$ to the merged label and discarding everything else. Otherwise use the merged assignment. Since $a$ lies between the two original means, $\int_I Q_a\le-1/25$. The mixed integral is at most $(1-p)e-p/25=0$, and all other labels remain feasible. Recompute the means and apply the finite moment partition argument. The mass lost is at most $5p\le125e$, proving the upper bound.

For two positive weights $u,v$, let $i,j\ge2$ maximize $uL_i+vL_j$ at fixed sum. Moving one label in either direction gives $u\Delta_i\le v\Delta_{j-1}$ and $v\Delta_j\le u\Delta_{i-1}$. With $H=(2125\cdot440000000)^{1/3}$ this yields
$$
H^{-1}(u/v)^{1/3}(j-1)\le i\le 1+H(u/v)^{1/3}j .
$$
These uniform comparisons do not identify a limiting ratio.

### A growing alphabet in the RH window {#ou-native-mark-growing}

In the [RH window](#ou-native-mark-window) with $D/B=o(\sqrt\epsilon)$, let $P_n$ be the supremal qualifying probability for $n$ randomized outputs as in the [finite problem](#ou-native-mark-finite). Uniformly over all finite $n\ge2$,
$$
\frac{\sqrt\lambda P_n}{D\ell\sqrt\epsilon}
=\max_{i+j=n-1}\{\rho(c_*)L_i+\rho(-c_*)L_j\}+o(1).
$$
In particular any $n\to\infty$ gives the limit $(\rho(c_*)+\rho(-c_*))L_\infty$.

Assign each qualifying output to the sign $\sigma$ of its conditional mean of $X$. Use $Y=\sqrt{\lambda/\epsilon}(X-\sigma c(p))$ and divide probabilities by $\rho(\sigma c_*)D\ell\sqrt{\epsilon/\lambda}$. The [one-bit expansion](#ou-native-mark-bit) gives $\operatorname{Var}Y+\tau(\mathbb EY)^2\le1+o(1)$ uniformly. Otherwise selecting one offending output per instance would contradict that expansion. Conversely on bounded $Y$ the normalized error loss differs from this quadratic by uniformly $o(1)$.

Fix an integer $k$. For either sign the conditional means of $Y$ lie in $[-2,2]$ eventually. Merge outputs of that sign by $k$ equal bins of these means. As before the quadratic loss after merging is at most $1+4(1-\tau)/k^2+o(1)$. The merged mean and second moment stay bounded, so the averaged target remains in the analytic neighborhood and the same Taylor expansion applies even with unbounded support. Thus all merged events qualify at width $\epsilon'=(1+5/k^2)\epsilon$. Relabel everything else as one discard output. The RH width condition persists and the fixed $2k+1$ output formula bounds the limsup of the normalized mass by
$$
\sqrt{1+5/k^2}\,(\rho(c_*)+\rho(-c_*))L_\infty .
$$
For $n\to\infty$ the lower limit is at least $(\rho(c_*)+\rho(-c_*))L_k$ by using $k$ labels per sign at the original width. Let $k\to\infty$. The finite coefficient on the right of the claimed formula has the same limit by equal splitting and monotonicity. Any sequence of output counts has a constant or divergent subsequence, proving uniformity by contradiction. This gives an absolute $o(1)$ with no claim that it resolves the $n^{-2}$ deficit.

### Resolving the deficit at finite cutoff {#ou-native-mark-cutoff-rate}

The uniform remainder above is $O(R)$, where
$$
R=|p|+\sqrt\epsilon+\ell^{-1}+(TD)^{-1}+\frac{D}{B\sqrt\epsilon}.
$$
Indeed on $[-4,4]$ the rescaled full law for each sign differs from length by $O(R)$ on **every** subinterval. To see this, use the [interval count](#ou-native-mark-window) with phase branches $t_j=|2\pi j+\arccos(\sigma c_*)|$. The phase Jacobian and inverse-square weight have relative errors $O(|p|+\sqrt\epsilon+D^2)$ uniformly, by analyticity of $c(p)$ and separation from phase zero. The counting density $\log(t/(2\pi D))/(2\pi)$ at phase $t$ contributes a relative correction $O(\log(2+|j|)/\ell)$ to the leading density. Littlewood's endpoint errors after weighting and rescaling are bounded per branch by
$$
O\left(\frac{D}{B\sqrt\epsilon}\frac{1+\log(2+|j|)/\ell}{(1+|j|)^2}\right).
$$
These bounds sum absolutely. Missing or clipped leading terms contribute $O(1/(TD))$ by the inverse-square tail. The normalization tail is $O(\log T/T)$ by partial summation, absorbed by $1/\ell$ since $T\ge1/D$ eventually.

For any qualifying output the preceding uniform quadratic bound gives bounded scaled second moment. Taylor expansion of the analytic distance in mean and variance now bounds the quadratic loss by $1+O(R)$. Indeed the scaled mean displacement is bounded, the original variance is $O(\epsilon)$, and the coefficients vary by $O(|p|)$ at the moving peak. The same comparison in both directions holds on bounded scaled support.

For one sign let $b$ be the total scaled qualifying mass. Each conditional second moment is at most $(1+O(R))/\tau$. Integrating $(1-Y^2/6)_+$ against the full scaled law and using the interval estimate by layers gives
$$
b(1-(1+O(R))/(6\tau))\le 4\sqrt6/3+O(R),
$$
so $b<4.7$ eventually. The inner interval $[-5/2,5/2]$ has mass $5+O(R)$. Relocate all selected mass outside $[-4,4]$ into unused inner capacity for this sign, preserving label masses. This decreases each frozen quadratic because its vertex has modulus below $0.53$. We may work separately for each sign for this upper bound. In particular some output must be discarded since total qualifying probability tends to zero.

Normalize the restricted full law on $[-4,4]$ to mass eight, a factor $1+O(R)$. Couple it monotonically to length. Its cumulative mass differs from $y+4$ by $O(R)$, so both ends of every quantile block at an atom are within $O(R)$ of the atom's translated position. Hence the displacement is uniformly $O(R)$. Carry labels through this coupling in either direction, using conditional randomization at atoms. Even conditional on an arbitrarily small positive label, its first two moments change by $O(R)$, by the displacement bound and bounded support.

For the upper bound transfer the relocated labels to length, then contract the assignment by $1-CR$ for a sufficiently large constant $C$, keeping label probabilities at corresponding points and discarding the uncovered strip. Masses scale linearly and losses quadratically, so the finite partition bound applies. Conversely contract each optimal length assignment before transferring to the corresponding restricted law. The same slack absorbs both transport and Taylor errors. The two physical windows are disjoint eventually and share one discard label. Total scaled mass is bounded on each side, so these operations cost only $O(R)$ independently of the output count. Thus when $n\to\infty$ and $n^2R\to0$, the normalized deficit from $(\rho(c_*)+\rho(-c_*))L_\infty$ is $\Theta(n^{-2})$.

### Keeping the logarithmic density correction {#ou-native-mark-log-density}

For $z=\pm c_*$ write $t_j=|2\pi j+\arccos z|$ and use the weights
$$
\rho_D(z)=\rho(z)+
\frac{1}{2\pi Z\ell\sqrt{1-z^2}}\sum_{j\in\mathbb Z}
\frac{\log(t_j/(2\pi))}{t_j^2}.
$$
With these weights in the finite maximum the normalized error is uniformly $O(R_*)$, where
$$
R_*=|p|+\sqrt\epsilon+(TD)^{-1}+\frac{D}{B\sqrt\epsilon}.
$$
Indeed the normalized counting density contributes exactly $1+\log(t_j/(2\pi))/\ell$ at each branch center. Its variation over the shifted window is $O((|p|+\sqrt\epsilon)/(\ell t_j))$. Multiplication by the previous weight and Jacobian errors is harmless since $\sum_j(1+|\log(t_j/(2\pi))|)/t_j^2$ converges. The omitted weighted tail at $A=TD$ is $O((1+\log A/\ell)/A)$. For $A\le1/D$ this is $O(1/A)$, and beyond that point it is $O(D)$ by monotonicity. Also $\log T/T\le D\ell$ eventually and $2\sqrt{D/B}\le R_*,\quad D\ell=o(\sqrt{D/B}),\quad D\ell=o(R_*)$ by the arithmetic-geometric mean inequality applied to the two width terms and $\sqrt B\,\sqrt D\,\ell=o(1)$ for the normalization estimate.

As $\rho_D(z)\to\rho(z)>0$, dividing by the corrected weights restores the interval estimate with error $O(R_*)$. The same transport proof applies. In particular take $\epsilon=D/B$, $p=0$ and $TD\ge\sqrt{B/D}$. For $n\to\infty$ with $n=o((B/D)^{1/4})$ the deficit relative to $(\rho_D(c_*)+\rho_D(-c_*))L_\infty$ is $\Theta(n^{-2})$. The moving reference matters because the correction itself can exceed this deficit.

Both corrections are strictly negative. Put $q=\arccos(z)/(2\pi)\in(0,1/3)$ since $|z|<1/2$. After multiplying the series by $4\pi^2$, the term at zero is $\log(q)/q^2<-9\log 3$. The two terms for $|j|=1$ are each at most one. For $|j|=k\ge2$, the function $\log(x)/x^2$ decreases for $x\ge5/3$, so each tail is bounded by $1+\int_1^\infty\log(x)x^{-2}\,dx=2$ by comparison at $k-1/3$. Thus the sum is below $6-9\log 3<0$. In the displayed regime with $n/\sqrt\ell\to\infty$, the deficit from the **fixed** limiting reference therefore has order $\ell^{-1}$.

### Relative attenuation of the two peaks {#ou-native-mark-relative-attenuation}

Write $\rho_D(z)/\rho(z)=1+H(q)/\ell$. By the inverse-square sum, $H(q)$ is the mean of $\log|j+q|$ with weights $|j+q|^{-2}$. It increases strictly on $0<q<1/2$.

Indeed pair $j=k,-k-1$ for $k\ge0$. Put $x=k+1/2$, $s=1/2-q$. The two distances are $x-s,x+s$. Their weighted mean logarithm decreases strictly with $s$ since the smaller distance gains weight and the derivative at fixed normalized weights is proportional to $(x+s)^{-3}-(x-s)^{-3}<0$. These pair means increase with $k$ because the distance intervals are disjoint and ordered. The pair weight $W_k=(x-s)^{-2}+(x+s)^{-2}$ satisfies
$$
\partial_s\log W_k=\frac{2s}{x^2+s^2}+\frac{4s}{x^2-s^2}.
$$
This decreases with $k$. Thus increasing $s$ reweights the old means by a decreasing sequence, which cannot increase their average by the covariance inequality. This argument passes from finite sums by absolute convergence, with strict decrease retained already by the change of the first pair mean at positive limiting weight.

Consequently for sufficiently small $D$,
$$
1<\frac{\rho_D(c_*)}{\rho_D(-c_*)}<\frac{\rho(c_*)}{\rho(-c_*)}.
$$
At fixed label budget the corrected coefficient cannot favor a larger positive-side count than any uncorrected maximizer. Indeed after dividing by the negative weight the competing lines have strictly increasing slopes $L_i$. A line winning at the smaller ratio cannot have a larger slope than one winning at the larger ratio. This comparison concerns the two coefficient problems only.

### Label counts at finite cutoff {#ou-native-mark-count-stability}

Let $N=n-1$, $r=\rho(c_*)/\rho(-c_*)$, $r_D=\rho_D(c_*)/\rho_D(-c_*)$, and let $i_0$ be the smallest maximizer of $F_r(k)=rL_k+L_{N-k}$ over $0\le k\le N$. Suppose a randomized rule falls short of the optimal normalized qualifying mass by at most $\delta\ge0$. Count its positive and negative qualifying outputs of positive mass as $i,j$ respectively. Then uniformly
$$
0\le N-i-j=O(N^3(R_*+\delta)),\qquad
(i-i_0)_+=O(N^3\ell(R_*+\delta)).
$$
Indeed the transport upper bound used only the actual counts on each side. Comparing with the full lower construction and dividing by $\rho_D(-c_*)$, bounded away from zero, gives
$$
0\le\big[\max_k F_{r_D}(k)-F_{r_D}(i)\big]+[L_{N-i}-L_j]
=O(R_*+\delta).
$$
Both brackets are nonnegative. Each increment through index $N$ is at least $(1-\tau)/(440000000N^3)$, including $L_1-L_0$. This controls the second bracket from below. If $i>i_0$, the first bracket is at least
$$
F_{r_D}(i_0)-F_{r_D}(i)
=F_r(i_0)-F_r(i)+(r-r_D)(L_i-L_{i_0})
\ge(r-r_D)(L_i-L_{i_0}).
$$
The strict comparison of the two values of $H$ gives $r-r_D=\Theta(1/\ell)$, proving the bounds. Thus if $N^3\ell(R_*+\delta)\to0$, eventually all $N$ slots qualify and $i\le i_0$. For fixed $N$ this forces $i=i_0$, since every smaller index has a fixed positive gap at $r$ and there are only finitely many.

### Joint tags for the 64 gates and the spectral output {#ou-native-mark-gate-tags}

Use the [calibrated single-frame experiment](appendix-a-native-gate-calibration-and-clocks.md#ou-postgate-two-frame-progress) and an independent choice of gate. Every one of the $n$ spectral symbols, including discard, must be possible with every gate. Set the initial right phase to zero. For each gate $g$ and used symbol $m$, the encoder sends one noiseless tag $f(g,m)$. The state may then be chosen arbitrarily among the three endpoints. The same tag must work for every report in each state's closed error ball, using one calibrated post-gate observation. From the tag and one frame with principal angular error at most $\eta$, recover the symbol and distinguish departure from either arrival with zero error. The minimum tag count is
$$
\begin{cases}
4n & 0\le\eta<60^\circ,\\
8n & 60^\circ\le\eta<90^\circ.
\end{cases}
$$
At $\eta\ge90^\circ$ even a known gate fails by the common midpoint of departure and arrival.

For each gate form the attitude triple of $q_0,iq_0,q_0j$ after the same bilateral action. Join gates when the departure of one and an arrival of the other have distance at most $2\eta$ in either order. Their error balls intersect precisely in this case. Multiplying the quaternions by $\sqrt{32}$ gives integer coordinates. Identify opposite representatives by taking the lexicographic minimum. The 64 gates give 16 distinct triples. The largest absolute cross inner product between departure and arrival for a pair of triples is $0,16$ or $32$, corresponding to minimum distances $180^\circ,120^\circ,0^\circ$.

In lexicographic order starting at zero the two graphs have cliques $(1,6,9,12)$ and $(0,1,3,4,6,7,9,12)$ and proper colorings $0000111112233010$ and $0112344536677250$ respectively. Pairing the color with the symbol suffices. Conversely on a clique all gate-symbol pairs need different tags. For distinct gates use the conflicting endpoints, and for the same gate use identical departure frames with different symbols. Thus even a decoder using the frame to infer the symbol cannot reduce this budget.

### Identifying which arc arrived {#ou-native-mark-three-way-tags}

Keep the same encoding assumptions and now distinguish all three states, departure, outer semicircle arrival and S-arc arrival. This costs exactly one additional binary digit in a fixed-length tag. The minimum counts become $8n$ for $0\le\eta<60^\circ$ and $16n$ for $60^\circ\le\eta<90^\circ$.

For two triples maximize the absolute inner product over the six ordered pairs of distinct state indices. With the preceding integer scaling and numbering, partition the triples into
$$
(1,2,5,6,9,10,11,12),\quad(0,7,14,15),\quad(3,4,8,13).
$$
Direct enumeration gives zero on the diagonal, $32$ for distinct triples within one block and $16$ across blocks. Thus below $60^\circ$ each block is a clique and its position numbers can be reused across blocks. At $60^\circ$ every pair conflicts. The same clique argument with the symbol proves both lower bounds. With a tag budget $A$ the available spectral alphabet including discard therefore has size at most $\lfloor A/8\rfloor$ or $\lfloor A/16\rfloor$ respectively, attained by the product encoding.

### A single oriented Hopf axis {#ou-native-mark-hopf-axis}

Fix one pure unit $u$ before the gate is chosen. Read only $h_u(q)=qu\bar q$ on the sphere after the gate, with spherical angular error at most $\eta$. Under the same tag rules the best possible threshold, for either endpoint task, is
$$
\eta<\arccos(1/\sqrt3)=\tfrac12\arccos(-1/3).
$$
Indeed for departure $d$ and arrival $a$ the relative rotations $\bar d a$ run through the three coordinate half-turns up to sign, by the integer enumeration above. For axis $e$ of such a turn the two observed vectors have inner product $2(u\cdot e)^2-1$. The closest pair within a gate, minimized over gates, therefore has separation $2\arccos\|u\|_\infty$ for the binary task. A coordinate choice can give exact coincidence. The optimum requires all three absolute coordinates equal. The midpoint obstruction applies even with a known gate.

Conversely take any body diagonal $u=(\pm i\pm j\pm k)/\sqrt3$. The replay conjugates the signed integer vector by each scaled quaternion, yielding four vectors of squared length $3\cdot32^2$ with pairwise inner product $-32^2$. Thus the outputs form a regular tetrahedron. Each projected triple uses three different vertices. Below the threshold the nearest vertex is unique. For binary classification transmit the departure vertex. For three states transmit the ordered projected triple, of which there are exactly eight. Each pair of distinct projected triples shares a vertex at different state indices, as checked over all 28 pairs. Hence the eight triples form a conflict clique. The binary lower bound of four already follows from the full-frame clique, since coincident attitudes have coincident projections. Including the spectral symbol therefore requires exactly $4n$ and $8n$ tags respectively throughout this range.

### Two ordered axes with separate errors {#ou-native-mark-two-axes}

Read $(h_i(q),h_j(q))$ with angular error at most $\eta$ on each oriented vector. Allow the two reports to deviate separately, so they need not remain perpendicular. For $0\le\eta<45^\circ$ the binary and three-state budgets are respectively $4n,8n$. For $45^\circ\le\eta<90^\circ$ they are $8n,16n$. At $\eta\ge90^\circ$ even a known gate cannot guarantee the binary decision.

Indeed two reports can coincide precisely when the larger of the two spherical separations is at most $2\eta$, by taking a midpoint on each sphere. For the gate attitudes the absolute scaled quaternion inner products $32,16,0$ give maximum axis separations $0^\circ,90^\circ,180^\circ$, respectively. The replay conjugates both coordinate vectors and checks that the smaller inner product of corresponding images is respectively $1024,0,-1024$ before normalization. Thus the same conflict graphs apply with the first transition moved from $60^\circ$ to $45^\circ$. The noiseless ordered pair determines the frame by the cross product, but its two separate error balls admit additional common reports.

### Optimizing the axis pair {#ou-native-mark-tilted-axes}

For binary classification the orthogonal pair $i,(j+k)/\sqrt2$ restores the sharp $60^\circ$ threshold at $4n$ tags. Use colors $0123132210103320$ in the preceding order. For every same-color departure and arrival the replay checks that the relative rotation is a coordinate half-turn or a $120^\circ$ turn about a body diagonal with opposite second and third signs. Each half-turn moves one measured axis to its antipode. Each indicated diagonal is perpendicular to the second measured axis, which therefore moves through $120^\circ$. Conversely a common full-frame report always gives common individual axis reports, so the full-frame lower bound applies.

For three states with $8n$ tags the optimal threshold is strictly below $60^\circ$. Suppose feasible errors approach this angle from below. Pass to a convergent subsequence of orthogonal pairs. For each of the 16 triples choose one representative gate per symbol. Two of these $16n$ inputs share a tag, and we may fix this pair along a subsequence. Identical triples with different symbols already conflict at departure. For distinct triples the replay checks that different state indices yield either an exact coincidence somewhere or at least three distinct body-diagonal lines of relative $120^\circ$ turns.

In the limit every one of those three turns must move some measured axis through at least $120^\circ$, hence exactly that angle. The measured axis must therefore be perpendicular to the turn axis. One measured axis covers two lines, so up to signed coordinate permutation it is $(i+j)/\sqrt2$, perpendicular to the two lines with opposite first and second signs. The other measured axis is perpendicular both to this one and to a third line with equal first and second signs, forcing it to be $\pm(i-j)/\sqrt2$. But a coordinate half-turn about $i$ occurs within a gate and moves both of these axes by only $90^\circ$, contradicting the limiting separation requirement. The single body diagonal construction with any perpendicular second axis supplies the lower threshold $\arccos(1/\sqrt3)$.

### Sharp three-state threshold for two axes {#ou-native-mark-golden-axes}

With $8n$ tags the exact condition is $\eta<\arccos h$ (about $58.2825^\circ$), where
$$
\phi=(1+\sqrt5)/2,\qquad h=1/\sqrt{1+\phi^2},\qquad A=\phi h,\qquad t=A-h.
$$
Thus $A^2+h^2=1$, $t^2=4h^2-1$ and $t/h=h/A$. For a unit vector $u$ the cosine of half its displacement under a coordinate half-turn is the absolute corresponding component. For a body-diagonal turn with sign vector $d$ it is $\sqrt{1+(d\cdot u)^2}/2$ by the rotation formula. Take the smaller cosine over the two axes for each turn.

Use axes $(A,h,0)$ and $(-h,A,-t)/\sqrt{1+t^2}$ with colors $0121340546753762$. The replay excludes identity and the line $(1,1,-1)$ for different states of any same-color pair. Each coordinate half-turn has smaller cosine at most $h$. The first axis has absolute dot product $t$ with sign vectors whose first two signs differ, and the second is perpendicular to $(1,1,1)$. Thus all required separations are at least $2\arccos h$.

For necessity suppose $\eta\ge\arccos h$. The same shared-tag argument forces coverage of at least three diagonal lines, each requiring absolute dot product strictly below $t$ with one measured axis because the error balls are closed. Some axis covers two. By signed coordinate permutation write it as $(a,b,c)$ with $a\ge b\ge0$ and $a-b+|c|<t$ (the two lines have representatives $(1,-1,\pm1)$). Indeed the dot bounds first give $|a-b|+|c|<t$, so the first two components must have the same sign by unit length. Then $b>h$, since otherwise
$$
1=a^2+b^2+c^2\le(a+|c|)^2+b^2<(h+t)^2+h^2=1.
$$
Thus $a+b-|c|>2h-t>t$. The other axis $(x,y,z)$ must cover a third line with equal first two signs. The coordinate half-turns require $|x|,|y|<h$. Put $Z=|z|$. We show $Z-|x+y|\ge t$, a contradiction.

If $xy\le0$, put $X=\max(|x|,|y|)$ and $Y=\min(|x|,|y|)$. Then $Z-|x+y|=Z+Y-X\ge\sqrt{1-X^2}-X>A-h=t$.

If $xy>0$, orthogonality gives $b|x+y|\le|ax+by|=|c|Z$. Thus $|x+y|<(h/A)Z$ and $1\le Z^2+|x+y|^2<Z^2/A^2$. Hence $Z>A$ and $Z-|x+y|>(1-h/A)A=t$. In either case neither remaining diagonal can be covered.

In fact the minimum three-state tag count optimized over fixed orthogonal pairs jumps directly from $8n$ to $16n$ at $\eta=\arccos h$, remaining $16n$ until $\eta=90^\circ$ where classification fails. Below the jump the full-frame clique and the golden construction match. At or above the jump any budget below $16n$ still forces two of the $16n$ representative inputs to share a tag, so the entire obstruction applies. The coordinate pair with a tag for each triple and symbol attains the upper budget below $90^\circ$.

### Spectral cost of the angular transition {#ou-native-mark-angular-cost}

Let $J$ count the available noiseless tags. Keep the spectral encoder mark-only and allow the joint encoder to see its output and the gate. Use the recovered spectral symbol alone for the conditional comparison. Optimize the two fixed orthogonal axes separately for each error tolerance. For binary classification put $k=4$ and $\eta_0=60^\circ$, and for three states put $k=8$ and $\eta_0=\arccos h$. With $J\ge4k$, the supremal qualifying probabilities below $\eta_0$ and from $\eta_0$ up to but excluding $90^\circ$ are respectively
$$
P_{\lfloor J/k\rfloor},\qquad P_{\lfloor J/(2k)\rfloor}.
$$
Indeed the geometric bounds limit the spectral alphabet including discard, and the corresponding product encodings transmit every such alphabet. Unused symbols may be omitted.

Under the RH window assumptions let $J\to\infty$ and $J^2R_*\to0$. The loss across the transition satisfies
$$
\frac{\sqrt\lambda}{D\ell\sqrt\epsilon}
\left(P_{\lfloor J/k\rfloor}-P_{\lfloor J/(2k)\rfloor}\right)=\Theta(J^{-2}).
$$
Indeed write $m=\lfloor J/(2k)\rfloor$. The larger alphabet has $2m$ or $2m+1$ symbols. In the corrected coefficient start from the optimal allocation of $m-1$ qualifying slots and add all extra slots to the positive peak. There are at least $m$ increments, each at least $(1-\tau)/(440000000(2m)^3)$ before weighting. The corrected weight stays bounded away from zero. For the upper bound split the smaller budget evenly up to rounding and use the inverse-square deficit bound against the infinite reference with the same weights. Both transport errors are $o(J^{-2})$.

### Keeping the sensors fixed {#ou-native-mark-fixed-sensors}

Suppose one fixed orthogonal pair handles three states with fewer than $16n$ tags for errors approaching $\arccos h$ from below. At the threshold this very pair fails even with the gate known. Thus the higher-budget continuation of the optimized curve requires changing axes.

Pass to a subsequence fixing two representative inputs sharing a tag. In the [threshold proof](#ou-native-mark-golden-axes) the three diagonal bounds now hold weakly. Thus $a-b+|c|\le t$ and $b\ge h$ by the same norm calculation. In particular $a+b-|c|>t$, so the other axis must cover a third line. Assume all within-gate separations strictly exceed $2\arccos h$. The coordinate half-turns then force $|x|,|y|<h$ even when $b=h$. The case $xy\le0$ gives the same strict contradiction. If $xy>0$, then $|c|/b<h/A$ because equality would require $b=h$ and $|c|=t$, whereas $b=h$ forces equality in $1\le(a+|c|)^2+b^2\le1$ and hence $c=0$. The strict contradiction for positive product follows as before. Since the pair works arbitrarily close from below, some within-gate separation is exactly $2\arccos h$.

### Two budgets on one axis pair {#ou-native-mark-budget-frontier}

For three states require a single orthogonal pair to work with $16n$ tags at every error below $\arccos s$, where $1/2\le s\le h$. Put $U=\sqrt{1-s^2}$ and $d=U-s$. The best threshold with $8n$ tags on that pair is
$$
\arccos\left(\frac{\sqrt{1+d^2}}2\right).
$$
Use $(U,s,0)$ and $(-s,U,-d)/\sqrt{1+d^2}$ with the golden coloring at low budget and separate triples at high budget. The coordinate half-turns have smaller half-angle cosine at most $s$. The three required diagonal dot products are bounded by $d$ as before, and $4s^2\le1+d^2$ by monotonicity and equality at $h$.

Conversely, feasibility at the displayed low-budget boundary would require three diagonal lines covered with strict dot bound $d$. In the previous notation $a-b+|c|<d$ implies $b>s$ by $1<(b+d)^2+b^2$. Since $2s-d>d$, the second axis must cover a third line. The high-budget requirement forces $|x|,|y|\le s$ from within-gate half-turns. For $xy\le0$ the previous estimate gives $Z-|x+y|\ge U-s=d$.

For $xy>0$ one has $b>\sqrt3|c|$. Otherwise $a<b+d-|c|\le\sqrt3 d$, $b\le\sqrt3 d$ and $|c|<d$, contradicting $1<7d^2\le7(1-\sqrt3/2)<1$. Thus orthogonality gives $|x+y|<Z/\sqrt3$, so $Z>\sqrt3/2$ and $Z-|x+y|>(\sqrt3-1)/2\ge d$. Neither sign case permits the strict third bound.

### Beyond sixty degrees {#ou-native-mark-frontier-extension}

The same optimum holds down to $s=(\sqrt{2-d_0^2}-d_0)/2$ with $d_0=37/100$. Indeed $d\le d_0$ and $s>d_0$ throughout the extension. Only the positive-product estimate needs strengthening. Put $r=|c|/b$. Since $a<b+d-|c|$, substituting $|c|=rb$ gives
$$
1<((1-r)b+d)^2+(1+r^2)b^2\le(2/r^2+1)d^2
$$
when $r>0$, since $r<1$ and $b\le d/r$. Thus also for $r=0$ we have $r<113/200$ by $2d_0^2/(1-d_0^2)<(113/200)^2$. Consequently
$$
Z-|x+y|\ge(1-r)/\sqrt{1+r^2}>d_0 .
$$

The formula does fail farther out. At $s=2/5$ use the normalized orthogonal pair $(5,5,3)/\sqrt{59}$ and $(-3,-3,10)/\sqrt{118}$. For each coordinate at least one absolute component is at most $3/\sqrt{59}<s$. With the golden coloring the first axis covers the two lines with unequal first signs at absolute dot product $3/\sqrt{59}$, and the second covers $(1,1,1)$ at $4/\sqrt{118}<3/\sqrt{59}$. This gives a low-budget threshold at least $\arccos\sqrt{17/59}$, strictly above the extrapolated value since $d=\sqrt{1-s^2}-s>1/2>3/\sqrt{59}$. This example does not establish optimality at $s=2/5$.

### Exact threshold at two fifths {#ou-native-mark-two-fifths}

Fix $s=2/5$. For $0.38\le d\le0.381$ put
$$
r=d\sqrt{2/(1-d^2)},\quad W=d/(1-r),\quad Y=W-d-s.
$$
Let $d$ solve $W^2+s^2+Y^2=1$. Both $W$ and $Y=rW-s$ increase strictly and $0<Y<s$ on this interval. Rational square-root bounds bracket the root between $0.38011521628524$ and $0.38011521628525$. The sharp low-budget threshold is $\arccos(\sqrt{1+d^2}/2)$, approximately $57.662624^\circ$.

For the construction put $b=d/r$. Use $(b,b,d)$ and $(-s,-Y,W)$ with the golden coloring. Both are unit and orthogonal since $s+Y=rW$. The three coordinate minima are at most $s$. The two unequal-first-sign lines have absolute dot product $d$ with the first axis and $(1,1,1)$ has dot product $W-s-Y=d$ with the second.

At equality the same shared-tag argument requires strict dot bounds $d$ on three lines. Write the axis covering two as $(a,b,c)$ in the earlier convention. Since $d<s$ and $s+d<\sqrt{1-s^2}$, we have $b>s$, and the other axis $(x,y,z)$ must cover a third line with $|x|,|y|\le s$. Opposite signs or a zero component are excluded by $Z-|x+y|\ge\sqrt{1-s^2}-s>d$, where $Z=|z|$. For equal signs put $P=|x|+|y|$. The ratio estimate above gives $|c|/b<r$, so orthogonality and the third line imply
$$
Z-d<P<rZ,\qquad Z<W,\qquad P<rW=s+Y.
$$
For two nonnegative components bounded by $s$ with sum at most $s+Y$, the sum of squares is at most $s^2+Y^2$ by filling one component first. Thus $1=Z^2+x^2+y^2<W^2+s^2+Y^2=1$, excluding the boundary.

### A single crossover for the two constructions {#ou-native-mark-crossover}

For $2/5\le s\le1/2$ put $D_s=\sqrt{1-s^2}-s$. Extend the preceding functions $r(d),W(d)$ to $0\le d\le0.381$ and set $P(d)=W(d)-d$. Define $d_s$ by
$$
W(d_s)^2+s^2+(P(d_s)-s)_+^2=1.
$$
There is exactly one root. The left side increases strictly in $d$ from $s^2$, and at $0.381$ it exceeds one already for $s=2/5$. At this endpoint $P<0.54$, so the left side increases with $s$ throughout the stated interval. The sharp low-budget threshold is
$$
\arccos\left(\sqrt{1+q^2}/2\right),\qquad q=\min(D_s,d_s).
$$

If $q=D_s$ use the first construction. If $d_s<D_s$, then $P(d_s)>s$, since otherwise $W(d_s)=\sqrt{1-s^2}$ implies $d_s\ge D_s$. Now $0<P(d_s)-s<s$ and $d_s<s$, so the two-fifths construction applies with $Y=P(d_s)-s$.

To exclude equality repeat the two-fifths obstruction with strict dot bound $q<s$. The paired axis has $b>s$ since $s+q\le\sqrt{1-s^2}$. Opposite signs give a gap at least $D_s\ge q$. Equal signs require $Z<W(q)$ and $|x|+|y|<P(q)$, so
$$
1<W(q)^2+s^2+(P(q)-s)_+^2\le1.
$$
The last inequality uses $q\le d_s$. This also treats $P(q)\le s$, when the two smaller squares sum to at most $s^2$.

Extend $r$ to $D_s$ by the same formula. The crossover occurs at
$$
r(D_s)=s/\sqrt{1-s^2},\qquad 0.49509830716061<s<0.49509830716062.
$$
Indeed $D_s<1/\sqrt3$ and this equality is equivalent to $W(D_s)=\sqrt{1-s^2}$, hence $P(D_s)=s$. The left side strictly decreases while the right side strictly increases. Squaring with positive sides gives the bracket by the sign change of $(2-2s^2)^2-4s^2(1-s^2)(2-s^2)^2$. Below the crossing $W(D_s)>\sqrt{1-s^2}$, so $d_s<D_s$. Above it $P(D_s)<s$ and $d_s>D_s$.

### Contact with a coordinate half-turn {#ou-native-mark-half-turn-contact}

Keep the preceding root equation on $0.38\le s\le0.4$. Its root satisfies $0.38<d_s<0.381$. Indeed on this rectangle $0.52<P(d)<0.54$, so the left side increases strictly in each variable. The replay bounds it below one at $(d,s)=(0.38,0.4)$ and above one at $(0.381,0.38)$. Thus $d_s$ decreases strictly and crosses $s$ exactly once, at
$$
0.38086103621164<s_0<0.38086103621165.
$$
For $s_0\le s\le0.4$, the sharp formula continues with $q=d_s$. Indeed $d_s\le s$, so the third component of the first axis in the two-fifths construction meets the high-budget bound, including equality. Also $s+d_s<\sqrt{1-s^2}$, so $b>s$ in the obstruction and $2b-|c|>d_s$ even at contact.

For $0.38\le s<s_0$ the extrapolated threshold is strictly too high. Otherwise compactness of orthogonal pairs and finiteness of the tag patterns give a limiting pair with weak dot bounds $d=d_s$ on three lines. Again $b>s$ since $s+d<\sqrt{1-s^2}$. Hence $|x|,|y|\le s$ and $Z\ge\sqrt{1-2s^2}>s$, forcing $|c|\le s<d$ by the third half-turn. In particular $a+b-|c|>d$ since $a+b\ge\sqrt{1-c^2}$ and $s+d<\sqrt{1-s^2}$. The second axis must cover the third line.

Opposite signs still give a gap strictly above $d$. For equal signs the ratio estimate is strict even with weak dot bounds. Indeed for $r=|c|/b>0$ we have $b<d/r$ and $r<1$, so $1\le((1-r)b+d)^2+(1+r^2)b^2<(2/r^2+1)d^2$. Hence $r<r(d)$, also true for zero ratio. Now $Z-d\le |x+y|<r(d)Z$ still implies $Z<W(d)$, giving the same strict contradiction to unit length.

### When the third component saturates {#ou-native-mark-active-third}

For $0.35\le s\le s_0$ the sharp threshold with $8n$ tags is $\arccos(\sqrt{1+d^2}/2)$ with the following new root. For $s\le d\le0.46$ put
$$
e=d-s,\quad T=\sqrt{2-2s^2-e^2},\quad
A=(T+e)/2,\quad B=(T-e)/2,\quad
Y=\frac{s(s+d-B)}{A-s},\quad W=s+d+Y.
$$
Solve $W^2+s^2+Y^2=1$. Here $1.30<T<1.33$, so $B>s$, $s+d>B$ and $2s+d<T$, giving $0<Y<s$. The identity $AY+Bs=sW$ shows that $W,Y$ increase strictly with $d$ since $(A-s)Y'=s-B's-A'Y>0$ by $B'<0$ and $A'\le1/2$. At $d=s$ the left side reduces to the preceding contact expression and is at most one. At $d=0.46$ we have $Y>0.35(0.81-0.665)/(0.72-0.35)>0.13$, so $W>0.94$ and the left side exceeds one. The axes $(A,B,s)$ and $(-Y,-s,W)$ are orthonormal at the root. They satisfy the coordinate bounds and the three golden-coloring dot bounds since the three absolute dot products used are $d,|e-s|,d$.

At $d=s$ write $B=\sqrt{(1-s^2)/2}$. Then $Y=s(2s-B)/(B-s)$ is positive and strictly increasing on $[0.35,0.381]$ because the numerator increases and the positive denominator decreases. Thus $(2s+Y)^2+s^2+Y^2$ increases strictly. At contact $s=s_0$ it equals one since $r(s)=s/B$ gives $W(s)=s/(1-r(s))=2s+Y$ in the preceding equation.

Here $s+d\le0.381+0.46<\sqrt{1-s^2}$. In the extension below, the strict upper bound follows from the right endpoint having squared norm greater than one. For the strict covering reduction, one axis covers two of the three lines. By signed permutation their representatives are $(1,-1,\pm1)$. Thus $|a-b|+|c|<d$ and the first two entries have the same sign by unit length and $d<1$. Take $a\ge b\ge0$. If $b\le s$, then $1\le(a+|c|)^2+b^2<(s+d)^2+s^2<1$. Hence the coordinate minima force $|x|,|y|\le s$ and $Z=|z|\ge\sqrt{1-2s^2}>s$, giving $|c|\le s$. The first axis misses both remaining lines since $a+b-|c|\ge\sqrt{1-s^2}-s>d$. If $xy\le0$, put $X=\max(|x|,|y|)$ and $J=\min(|x|,|y|)$. Then $Z-|x+y|=Z+J-X\ge\sqrt{1-X^2}-X>d$, so the second axis also misses them.

Fix the constructed root $d$ throughout the lower bound. A competitor with third smallest diagonal cost $d'<d$ covers three lines strictly below $d$, including when $d'<s$. The comparison uses $0\le f=a-b<d-C$ and enlarges this interval to its endpoint at the fixed root. No lower bound on $d'$ is required.

For necessity use the strict three-line bound $d$. As $s+d<\sqrt{1-s^2}$ the previous argument gives $b>s$, $C=|c|\le s$, $|x|,|y|\le s$, and the second axis must cover the third line with $xy>0$. Write $P=|x|+|y|$. Then $Z<P+d$. If $P\le s$, unit length fails since $Z^2+x^2+y^2<(s+d)^2+s^2<1$. Thus $s<P\le2s$. Orthogonality gives
$$
CZ\ge a(P-s)+bs\ge (C/s)\big[A(P-s)+Bs\big].
$$
For the second inequality first fix $C$. The middle expression is $(P\sqrt{2-2C^2-f^2}+(P-2s)f)/2$ with $f=a-b$. It decreases as $f$ increases to $d-C$. Strictly, $P\sqrt{2-2C^2-f^2}+(P-2s)f>PV+(P-2s)(d-C)$ with $V=\sqrt{2-2C^2-(d-C)^2}$, since $P>0$, $P-2s\le0$ and $0\le f<d-C$.

In the first inequality $CZ=a|x|+b|y|$ because $xy>0$. Subtracting $a(P-s)+bs$ leaves $(a-b)(s-|y|)\ge0$. Its positive lower bound $bs$ excludes $C=0$, and $P=s$ was excluded by the norm bound. For the scalar comparison put $V=\sqrt{2-2C^2-(d-C)^2}$. At the enlarged endpoint $2a/C=(V+d)/C-1$ and $2b/C=(V-d)/C+1$. The derivatives of $(V\pm d)/C$ multiplied by $VC^2$ are $d^2-2-dC\mp dV$. Even the larger is negative since $V-C\le\sqrt{2-d^2}$ and $d<1$. Thus both ratios are bounded below by their values at $C=s$, namely $A/s,B/s$.

Therefore $A(P-s)+Bs<s(P+d)$, or $P<s+Y$. Hence $Z<W$ and $x^2+y^2\le s^2+Y^2$, contradicting unit length.

### Completing the high-budget range {#ou-native-mark-complete-range}

For $0<s<0.35$ keep the [same construction](#ou-native-mark-active-third) with $U=\sqrt{1-s^2}$. Search $s\le d\le U-s$ subject to $s+d\ge B$. The unique root $W^2+s^2+Y^2=1$ in this range gives the same sharp threshold $\arccos(\sqrt{1+d^2}/2)$.

Indeed $T^2-(2s+d)^2$ decreases in $d$ to $2Us-5s^2>0$. Thus $B>s$ and $Y<s$. At the right endpoint $s+d=U>B$, so $Y>0$ and $W>U$. At the left feasible endpoint either $Y=0$ and $W=B<U$, or $d=s$ with $2s\ge B$, which requires $s\ge1/3$. In the latter case $Y=s(2s-B)/(B-s)<0.05$ since $B>0.66$, so $W<0.75$ and the squared norm is below one. The derivative argument above gives a unique interior root.

For the obstruction, $s+d<U$ still forces $b>s$, $|x|,|y|\le s$ and $|c|\le s$. The remaining line needs the second axis because $a+b-|c|\ge U-s>d$. The opposite-sign argument still applies. To check the derivative in the equal-sign argument set $V=\sqrt{2-2C^2-(d-C)^2}$. Then $V-C\le\sqrt{2-d^2}$ by squaring since $d<1$. Hence $d(V-C)+d^2-2<0$. The same component-sum bound gives the contradiction.

At $s=0$ the high-budget requirement covers all errors strictly below $90^\circ$. The coordinate pair achieves the low-budget threshold $45^\circ$. No larger threshold is possible since this pair of budget requirements implies each positive-$s$ requirement and $0<Y<s$, $W^2=1-s^2-Y^2$ force $d=W-s-Y\to1$ as $s\downarrow0$. The threshold is a supremum of guaranteed open radii. No guarantee at equality is asserted.

### Reading the complete two-budget formula {#ou-native-mark-budget-table}

Let $s_1$ denote the [crossover](#ou-native-mark-crossover) and $s_0$ the [contact](#ou-native-mark-half-turn-contact). For the same orthogonal pair require the $16n$-tag threshold to be at least $\arccos s$. The largest $8n$-tag threshold for the three states is $\arccos(\sqrt{1+q^2}/2)$ with the following $q$.

| Range | Value of $q$ |
| --- | --- |
| $s=0$ | [Endpoint](#ou-native-mark-complete-range) $1$ |
| $0<s<s_0$ | [Third component saturated](#ou-native-mark-active-third), root $d$ with $Y\ge0$ |
| $s_0\le s<s_1$ | [Positive-part equation](#ou-native-mark-crossover), root $d_s$ |
| $s_1\le s<h$ | $\sqrt{1-s^2}-s$ |
| $h\le s\le1$ | [Golden pair](#ou-native-mark-golden-axes), $t=A-h$ in the golden notation |

At $s_0$ both root constructions give $q=s_0$, and at $s_1$ the positive-part term vanishes. At $h$ the third formula for positive $s$ gives $t$. For $s\ge h$ the golden pair already satisfies the high-budget requirement and its low-budget threshold is globally optimal.

### A direct test for an installed axis pair {#ou-native-mark-installed}

For the three-state task with fixed orthonormal $u,v$ define
$$
C=\max_{j=1,2,3}\min(|u_j|,|v_j|),\qquad
D_l=\min(|u\cdot l|,|v\cdot l|),\quad l=(1,\pm1,\pm1).
$$
Write $D_{(3)}$ for the third smallest of the four values with repetitions. Put $\beta=\arccos C$ and $\alpha=\arccos\max(C,\sqrt{1+D_{(3)}^2}/2)$. For $n$ symbols the exact minimum is $8n$ for $\eta<\alpha$, $16n$ for $\alpha\le\eta<\beta$, and classification is impossible for $\eta\ge\beta$. The middle interval can be empty.

The coordinate half-turns occur within gates, giving the obstruction at $\beta$. Below $\beta$ all such turns separate, so a tag for each triple and symbol always works. A diagonal line is usable exactly when $\sqrt{1+D_l^2}/2<\cos\eta$. If fewer than three lines are usable, any shared tag among the $16n$ representatives is excluded by the three-line enumeration, including at equality of the corresponding error radii.

If at least three lines are usable, omit a line with largest $D_l$. In the original triple order the replay verifies the following colorings, each avoiding identity and its omitted line across different states of the same color. The eight-clique lower bound for full frames also applies here.

| Omitted line | Coloring |
| --- | --- |
| $(1,-1,-1)$ | `0123145567603427` |
| $(1,-1,1)$ | `0102334565276174` |
| $(1,1,-1)$ | `0121340546753762` |
| $(1,1,1)$ | `0123435210467756` |

For fixed sensors with $\alpha<\beta$ the [spectral transition estimate](#ou-native-mark-angular-cost) therefore holds at $\alpha$ with $k=8$ as long as the second tolerance stays below $\beta$. When $\alpha=\beta$ there is no second feasible regime for this pair.

### Binary decisions on the same sensors {#ou-native-mark-binary-installed}

For departure versus either arrival, group the four lines $l=(1,y,z)$ by the product $yz$. Define
$$
D_{\rm bin}=\min_{\sigma=\pm1}\max_{yz=\sigma}D_l,\qquad
\alpha_{\rm bin}=\arccos\max(C,\sqrt{1+D_{\rm bin}^2}/2).
$$
The minimum tag count is $4n$ below $\alpha_{\rm bin}$ and $8n$ from $\alpha_{\rm bin}$ up to but excluding $\beta$. At $\beta$ and beyond a within-gate pair already conflicts.

Below $\beta$ only identity and unusable diagonal turns cause conflicts. Four colors suffice if one entire group is usable. For unusable lines confined to $yz=1$ use `0123132210103320`, and for $yz=-1$ use `0101220323132130`. The identity clique $(1,6,9,12)$ gives the matching lower bound. If both groups contain an unusable line then $(0,1,3,4,6,7,9,12)$ is a clique and the earlier eight colors suffice. The replay verifies all sixteen subsets of unusable lines.

In particular $i,(j+k)/\sqrt2$ gives $C=0$ and $D_{\rm bin}=0$ via the group $yz=-1$. These fixed sensors attain both binary thresholds $60^\circ,90^\circ$, so the spectral loss estimate applies across the first threshold without reorientation.

### One tag for successive decisions {#ou-native-mark-prefix}

Fix the axes, tolerance $\eta<\beta$ and spectral symbol alphabet. An optimal binary tag can always be chosen as a prefix of an optimal three-state tag. Send the same spectral symbol first. The gate suffix needs one extra bit except when the unusable lines form exactly one whole $yz$ group, in which case it needs two. These lengths are sharp by the preceding tag counts since $b$ appended bits multiply the number of possible messages by at most $2^b$.

For at most one unusable line, omit it or choose any line if all work. In the order of the [four colorings](#ou-native-mark-installed), pair their colors according to
$$
(07,16,25,34),\quad(04,12,36,57),\quad(02,17,34,56),\quad(06,14,25,37).
$$
Send the pair index first and the member bit second. Each pair index still works for binary classification if the other line in the same group becomes unusable. In that case use two bits after the index to specify the triple among its four members.

When both groups contain unusable lines, pair the triple indices directly as
$$
(0,15),(1,2),(3,13),(4,8),(5,6),(7,14),(9,10),(11,12).
$$
The pair index solves the binary problem and one bit identifies the triple. The replay checks both partitions for every unusable subset.

### One encoding for all tolerances {#ou-native-mark-all-tolerances}

Fix the sensor pair and spectral alphabet. Require a single ordered gate bit string independent of task and tolerance. Each decoder reads a prescribed number of leading gate bits after the spectral symbol. Over $0\le\eta<\beta$ the smallest possible worst excess over the separate optimal lengths is zero if $\alpha_{\rm bin}=\beta$ and one bit otherwise.

Order the lines by decreasing $D_l$ and omit the first in the preceding paired coloring. Send two bits for the pair, one for the color and one for the triple within its color. Until both groups contain unusable lines the first two bits suffice for binary decoding because unusable sets are nested. For three states the first three bits suffice while at most one line is unusable. Use all four bits in the remaining cases.

When $\alpha_{\rm bin}<\beta$, a three-bit prefix optimal both for noiseless three-state decoding and for binary decoding at $\alpha_{\rm bin}$ would need sixteen values per fixed symbol. Indeed for every mixed unusable subset the replay checks all pairs of distinct triples. Each pair has either coincident attitudes at different state indices or a binary conflict at the larger tolerance. Thus no two triples can share this prefix.
