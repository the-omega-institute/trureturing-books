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
