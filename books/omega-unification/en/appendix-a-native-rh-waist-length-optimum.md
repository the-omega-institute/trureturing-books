# The Exact Short-Window Waist Arc Cost

The original Hurwitz gates attain the smallest length per signed endpoint deficit with two gates launched in a coordinate plane. In the stationary short-window RH model, two explicit word families give the entire closed budget region for gate count and arc length. As the tolerance $\delta$ tends to zero, the entire joint budget region survives a minimum gate spacing up to a sharp threshold on the scale $\delta/\log(1/\delta)$. On this scale, constraining the mean delay in a convex hull of one- and two-letter laws gives the complete count and length budget for every finite spacing ratio. [Full spacing budget](#sec-waist-spacing-full-budget) At diverging spacing ratios with spacing below the tolerance scale, the half-turn curve gives a length formula with bounded remainder, and the count boundary acquires a logarithmic cost. [Diverging spacing ratios](#sec-waist-spacing-diverging) When the ratio of tolerance to minimum gate spacing tends to a finite limit, a six-gate word on a sign plane determines the onset of positive arc-length saving. [Onset of positive saving](#sec-waist-finite-tolerance-onset)

Near the onset, integrals of the target curvature give the exact trade-off between gate count and arc length at fixed tolerance. [Joint boundary at fixed tolerance](#sec-waist-finite-tolerance-budget) The fixed-spacing converse and the quadratic excess beyond its threshold are derived in the companion appendix. [Finite-spacing threshold](appendix-a-native-rh-waist-finite-spacing.md)

## The minimum {#sec-waist-length-optimum}

`ARGUED` Let $W$ be a finite word in the original 64 bilateral Hurwitz letters with signed unit imaginary vertices $q_0,\dots,q_J$. Each arc is strictly acute and nonconstant. Define
$$
D(W)=1-q_0\cdot q_J,\qquad L(W)=\rho_0\sum_{j=1}^J\arccos(q_{j-1}\cdot q_j),\qquad \rho_0=(\sqrt2-1)/2.
$$
The same arc length is charged when several letters occur at one station timestamp. [Joint gate and arc budgets](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources)

For $D(W)>0$, the infimum of $L(W)/(\rho_0D(W))$ is $G(t_*)/(1+t_*)$, where
$$
G(t)=\arccos\sqrt{t(1-t)}+\arccos(1-t),\qquad
(1+t_*)G'(t_*)=G(t_*),\qquad \tfrac12<t_*<1.
$$
There is a unique root in this interval. The normalized infimum is approximately $1.3857230802$ at $t_*\approx0.6309201240$. The word $(462,546)$ realizes the infimum on the real launch $-\sqrt{1-t_*}\,j+\sqrt{t_*}\,k$. Guarded even-norm integer seeds give the same infimum.

The scalar row of a bilateral operator $q\mapsto Uq\bar V$ is $\bar U V$. When $\bar U V\ne\pm1$, the condition that a prefix sends an imaginary input to the waist puts the input on one of three coordinate planes or four unoriented sign planes $\pm x\pm y\pm z=0$. Indeed, the signed Hurwitz units other than $\pm1$ are the six signed coordinate units and the sixteen half-entry units. This divides the analysis into the coordinate planes, the parts of the sign planes with all coordinates nonzero, and the complement. In these cases there are at most 24 possible waist vertices for any one launch. Deleting the subword between repeated vertices preserves the endpoints and weakly decreases both costs. The joint budget calculation therefore needs at most 23 letters per word. [Bilateral group and grades](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)

## Launches on a coordinate plane {#sec-waist-coordinate-planes}

### The acute graph for unequal magnitudes

The signed coordinate permutations of determinant one on imaginary space extend to quaternion automorphisms, permute the original alphabet and preserve the mod-four guard. We may arrange the signed unit launch as $(a,b,0)$ with $0<a<b$, $a^2+b^2=1$ and $b^2=t$. At an imaginary state with unequal nonzero magnitudes $a,b$, a half-entry bilateral matrix cannot keep the scalar coordinate zero, since the two scalar terms have magnitudes $a/2,b/2$. The other bilateral matrices are signed permutations because all four columns have ternary grade zero. They preserve the magnitude pattern. This establishes the same restriction at each successive gate. [Bilateral algebra and grades](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)

The original signed permutation matrices are exactly the signed 3-cycles of the four coordinates with positive sign on the fixed coordinate and an even number of sign changes on the cycle. Each original letter cubes to the identity, and each signed permutation letter is nonidentity. This forces the stated form. There are $4\cdot2\cdot4=32$ such distinct matrices, equal to the number of original equal-grade letters. Thus the graph of actual acute edges can be evaluated by their permutations and signs alone.

The graph has the 24 states consisting of one $\pm a$, one $\pm b$ and a zero. Distinct adjacent states have different coordinate support pairs. A 3-cycle among the imaginary coordinates changes both occupied positions. One involving the scalar coordinate changes the position of just one of the two occupied coordinates if the output remains imaginary. Since a sign choice has to give positive overlap on the common occupied coordinate, the only possible edge angles are
$$
f=\arccos\sqrt{t(1-t)},\qquad g=\arccos(1-t),\qquad h=\arccos t.
$$
The $f$ and $g$ steps move the larger coordinate, and the $h$ steps retain its position and sign. We have $g\ge f\ge\pi/3$ and $f+h\ge\pi/2\ge g$. The last inequality follows from $\sqrt{1-t^2}\ge\sqrt{t(1-t)}$.

A ratio below $4\pi/9$ needs endpoint overlap below $-1/2$. For angles at most $2\pi/3$, the spherical triangle bound gives length per deficit at least $4\pi/9$, since the derivative of $\theta/(1-\cos\theta)$ has the sign of $\tan(\theta/2)-\theta$, which first decreases, then increases and is still negative at $2\pi/3$. Also, three or more steps of types $f,g$ cost at least $\pi$, and $D\le2$. Between two successive steps of these types, fixing the larger coordinate gives the complete bipartite graph on the two choices of small-coordinate sign on each of the other two axes. This graph has diameter two. We can replace any run of $h$ steps by at most two, preserving its endpoints. It suffices therefore to compare paths with at most two steps of types $f,g$ combined and at most six of type $h$.

The only target patterns with overlap below $-1/2$ appear in the table. An angle count is ordered as $(n_f,n_g,n_h)$. Each row contains the componentwise minimal counts with $n_f+n_g\le2$ and $n_h\le6$. The two signs of the moved small coordinate in the third row give the same list.

| Target from $(a,b,0)$ | Endpoint deficit | Minimal counts |
|---|---:|---|
| $(-a,-b,0)$ | $2$ | $(1,1,1),(2,0,2),(0,2,2)$ |
| $(a,-b,0)$ | $2t$ | $(2,0,0),(0,2,0),(1,1,1)$ |
| $(0,-b,\pm a)$ | $1+t$ | $(1,1,0),(2,0,1),(0,2,1)$ |
| $(-b,-a,0)$ | $1+2\sqrt{t(1-t)}$ | $(0,2,1),(2,0,1),(0,1,2),(1,0,3)$ |

To construct the table, use the symbolic labels $a=1,b=2$. For every state, prepend a zero scalar coordinate and apply the 32 specified signed cycles. Discard any successor with nonzero scalar coordinate or identical state. There is one common supported position. If the product of its labels is negative discard the edge. Otherwise a product of $2,1,4$ labels the edge by $f,g,h$ respectively. Begin at $((1,2,0),0,0,0)$. Repeatedly add reachable state-count tuples by incrementing the edge count until no new tuple in the indicated count bounds arises. Retain a count vector for a target exactly when no different count vector for that target is coordinatewise smaller. These instructions use finite integer comparisons and give the displayed table.

### Comparing the four target types

The antipodal target costs at least $\pi$ by the spherical triangle inequality. The retained-small-coordinate target $(a,-b,0)$ requires $t>3/4$ to qualify and costs at least $2f$ by the table and $g\ge f$. On $[3/4,1)$, $f/t>4\pi/9$. In fact $f$ is convex there, and at $t=9/10$ we have $f>63/50$ and $139/100<f'<141/100$. The value bound follows by evaluating the degree-six lower cosine polynomial at $63/50$, which gives a value greater than $3/10$. The derivative is $40/(3\sqrt{91})$ and the two bounds follow by squaring. The two resulting tangent lower bounds, with slopes $141/100$ on $[3/4,9/10]$ and $139/100$ on $[9/10,1]$, are both greater than $(88/63)t$ at their interval endpoints. Since they are affine on each interval and $4\pi/9<88/63$, the claim follows.

For the swapped negative target, the minimal cost is at least $\min(2f+h,g+2h)$, since $g\ge f$ and $f+h\ge g$. If $t\le3/4$, then $h\ge\arccos(3/4)>2\pi/9$, giving $2f+h>8\pi/9$. The strict bound for $\arccos(3/4)$ uses $\cos(2\pi/9)\ge1-(2\pi/9)^2/2>3/4$ from $\pi<22/7$. If $t\ge3/4$, then $2f+h\ge5\pi/6$ and $(4\pi/9)(1+2\sqrt{t(1-t)})\le(4\pi/9)(1+\sqrt3/2)<5\pi/6$. To bound $g+2h$, put $x=\sqrt{1-t}$. We have $\arcsin(x^2)\le(\pi/3)x^2$ by convexity on $[0,1/2]$, $\arccos(1-x^2)\ge\sqrt2x$, and $\sqrt{1-x^2}\le1-x^2/2$. Consequently
$$
g+2h-\frac{4\pi}{9}\bigl(1+2x\sqrt{1-x^2}\bigr)
\ \ge\ \frac{\pi}{18}+\left(2\sqrt2-\frac{8\pi}{9}\right)x-\frac{\pi x^2}{3}+\frac{4\pi x^3}{9}>0.
$$
The linear coefficient is positive and the last two terms sum to at least $-\pi/36$ for $x\ge0$, with minimum at $x=1/2$.

For the target $(0,-b,\pm a)$ the cost minimum is $f+g$, by the table and the inequalities $g\ge f$ and $f+h\ge g$. Rotating the coordinate representation of the launch, this is the word $(462,546)$ from $-aj+bk$, with successive integer formulas $-ai-bj$ and $-ai-bk$. They give the two angle values $f,g$ and $D=1+t$. This yields the minimum below $4\pi/9$.

### The unique minimum and the exceptional directions

At $t=1/2$ the last ratio equals $4\pi/9$, and $(1+t)G'(t)-G(t)=\sqrt3-2\pi/3<0$. At $t\uparrow1$ this difference tends to $+\infty$. It is strictly increasing because $G''>0$ on $[1/2,1)$. To see this, write $s=\sqrt{t(1-t)}$ and calculate
$$
(\arccos s)''=\frac{1-2s^2+4s^4}{4s^3(1-s^2)^{3/2}},
\qquad
(\arccos(1-t))''=-\frac{1-t}{[t(2-t)]^{3/2}}.
$$
After multiplying by $t^{3/2}$ the first is at least $3/[16(1-t)^{3/2}]\ge3\sqrt2/8>1/2$. The magnitude of the second after multiplication is at most $1/2$. This proves the unique minimum.

On a coordinate axis the signed waist vertices in the orbit are basis units, so there are no nonconstant acute moves. At an intersection with two nonzero coordinates of equal magnitudes, take the numerator with two entries $\pm1$, of squared norm two. Signed permutation matrices preserve integrality. The half-entry matrices send a vector with two signed unit entries to an integer vector because each output is a sum of two signed halves. The norm stays two at every step, so at most twelve signed pure imaginary vertices can occur. Every acute step has overlap $1/2$, hence angle $\pi/3$. One step has $D=1/2$, two steps have $D\le3/2$, and three or more have angle sum at least $\pi$. Their ratios are all at least $4\pi/9$. Finally, along the displayed two-letter word rational ratios $b/a$ give a dense set of $t$ and integral prefixes after rescaling the seed. This proves equality of the real and guarded infima.

## Launches on a sign plane {#sec-waist-sign-planes}

### The 24-state graph

Signed coordinate permutations of positive determinant act by quaternion automorphisms on imaginary coordinates, preserving the alphabet and its guard. Global sign reversal commutes with every letter. We may therefore take the input proportional to
$$
q(t)=(t,1,-1-t),\qquad 0<t\le1,\qquad \|q(t)\|^2=P(t)=2(t^2+t+1).
$$
The launch lies on just one of the seven possible planes. Indeed an intersection with a coordinate or second sign plane would have a zero coordinate. The scalar row $\bar UV$ of a compatible bilateral prefix must therefore be $\pm1$ or one of the four $(\epsilon+\eta(i+j+k))/2$ with $\epsilon,\eta\in\{-1,1\}$. There are 12 possible operators per row in the signed bilateral group. Every compatible prefix sends the whole plane into the waist. The order-three pointwise stabilizer of this plane given by $q\mapsto uqu$, $u=(1+i+j+k)/2$, leaves at most $72/3=24$ distinct restrictions under right multiplication. The 24 signed even permutations of imaginary coordinates are restrictions of the full-waist maps $\pm\operatorname{Ad}(T)$, where $T$ is the group of 24 signed Hurwitz units. They are distinct on the plane because the reflection fixing this plane is no signed permutation. These are thus all the restrictions.

Represent a vertex by the pair of integer columns $(v_S,w_S)$ given by applying its signed even permutation $S$ to $(1,0,-1)$ and $(0,1,-1)$ respectively. Its actual unnormalized vector is $v_St+w_S$. Use unsigned permutations $(x,y,z),(z,x,y),(y,z,x)$ in that order and within each list the eight lexicographically ordered signings with plus preceding minus. Number labels starting at zero. The launch has label zero. To generate the directed edges, for each vertex and original letter $L(a,b)$ apply it to the two pure imaginary columns. Retain the edge if both images have zero scalar component and identify the two output columns with their unique label. The image of a valid prefix under a valid next letter is another compatible prefix, so it always has one of the labels. This enumeration gives 12 successors at each label with no need to decide acuteness yet. The formulas also give a graph on the whole closed parameter interval $[0,1]$. Its endpoint at zero may be used for enclosures of positive parameters.

An edge from $S$ to $T$ has cosine $n(t)/P(t)$, where $n(t)=(v_St+w_S)\cdot(v_Tt+w_T)$. The endpoint cosine at $T$ is given by the same formula from the launch. All these polynomials have integer coefficients. A strict acute word at a given parameter uses only edges with positive cosine and has length in units of $\rho_0$ equal to the sum of their arccosines. Retaining extra edges with an underestimated cost can only decrease the graph's shortest distance.

### Exact enclosure and comparison

For each $j=0,\ldots,999$, consider $t\in[l,r]=[j/1000,(j+1)/1000]$. For a quadratic $n(t)=At^2+Bt+C$ form the three coefficients
$$
n(l),\qquad Alr+B(l+r)/2+C,\qquad n(r)
$$
and do the same for $P(t)$. These are the degree-two Bernstein coefficients after the change of variable $t=l+(r-l)s$. The three denominator coefficients are positive. Thus the ratio lies between the minimum and maximum of the three coefficient ratios, since at each point it is a weighted average of the ratios with nonnegative weights proportional to the denominator coefficients times the corresponding basis polynomials.

For a directed edge let $c$ be the upper of its three ratios. Drop the edge if $c\le0$. If $c\ge1$ give it length zero. Otherwise give it integer length $h(c)$, the largest integer $0\le h\le157000$ with
$$
P_{10}(h/10^5)\ge c,\qquad
P_{10}(x)=1-x^2/2+x^4/24-x^6/720+x^8/40320-x^{10}/3628800.
$$
The alternating cosine series gives $P_{10}(x)\le\cos x$ on $[0,1.57]$, so $h(c)/10^5$ is a lower bound for any actual acute angle on this interval. If desired, $h(c)$ can be found by integer bisection because $P_{10}$ decreases on that interval. Its derivative is negative for $x>0$ since $1-x^2/6+x^4/120-x^6/5040+x^8/362880>0$ there. Compute shortest distances $d_T$ from label zero with these nonnegative integer lengths, assigning infinity if unreachable. Let $c_T^-$ be the lower coefficient ratio for the endpoint at $T$. Check the rational comparison
$$
\frac{d_T}{10^5}-\frac{693}{500}(1-c_T^-)>0
$$
for each finite $d_T$ with $1-c_T^->3/2$. If the upper endpoint deficit is at most $3/2$, the spherical triangle inequality gives a ratio at least $4\pi/9>693/500$. In the other cases every actual allowed distance is bounded below by $d_T/10^5$ and every actual endpoint deficit is bounded above by $1-c_T^-$. Thus the checked inequality proves the claim.

There are 4,382 interval-target comparisons. Their minimum difference is $2341418616000/200200200000000>0$, at $j=0$ and labels 10 and 20, where $d_T=209208$ and $c_T^-=-2006002/4004004$. To reproduce the calculation, the 64 original letters are generated by the eight doubled factors $(1,\pm1,\pm1,\pm1)$ on each side. Apply them by integer multiplication on the columns and division by four. Use ordinary shortest paths over the resulting 24 labels, and evaluate the rational comparisons at the endpoints given above. All operations in the check are integer addition, multiplication, rational comparisons and bisection.

### Strict comparison with the coordinate-plane word

At signed integer seed $-6j+8k$ the [guarded two-letter word](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources) has adjacent cosines $12/25$ and $9/25$ and endpoint deficit $41/25$. The degree-eight alternating upper cosine polynomial gives
$$
\arccos(12/25)<10702/10000,\qquad \arccos(9/25)<12026/10000.
$$
For these two inputs $x$ the rational polynomial $1-x^2/2+x^4/24-x^6/720+x^8/40320$ is strictly below the corresponding cosine target. Thus the angle sum is below $22728/10000<(693/500)(41/25)$. Together with the bound outside the seven planes, this places the global infimum within the coordinate-plane class.

## Launches outside the seven planes {#sec-waist-generic}

The scalar row of a bilateral operator $L(U,V)$ is $\bar U V$. Away from the seven planes, each prefix keeping this launch on the waist has row $\pm1$, and therefore preserves the full waist. Its consecutive quotients also preserve the waist. An original letter with that property has equal factors, since both have scalar part $1/2$. The effective group is the 12-element tetrahedral rotation group, and the letters are its eight rotations of order three. [Original group and grades](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)

A proper signed coordinate permutation of the imaginary coordinates extends to a quaternion automorphism and permutes the original alphabet. Global sign reversal of all states also preserves every step, since the operators are linear. Together these symmetries arrange the launch as $(x,y,z)$ with $0<x\le y\le z$ and $x^2+y^2+z^2=1$. In the tetrahedral group model, move from $gq$ to $g h q$. Right multiplication by any order-three $h$ is an original step, since the acting operator $g h g^{-1}$ is another original diagonal letter. Its common length in units of $\rho_0$ is $\arccos(q\cdot hq)$, independent of $g$. For an axis $(\pm1,\pm1,\pm1)/\sqrt3$ the cosine is $[(\pm x\pm y\pm z)^2-1]/2$. Acuteness therefore requires the absolute signed sum to exceed $1$.

Up to overall sign there are four sums $x+y+z$, $-x+y+z$, $x-y+z$, $x+y-z$. The last two cannot be acute if the second is below the threshold, since $|x+y-z|\le1$ when negative and $x+y-z\le x-y+z\le-x+y+z$. The second and third cannot both exceed $1$ because their sum is $2z\le2$. Thus there are at most two acute axes. If both exist they are $(1,1,1)$ and $(1,-1,-1)$ up to an overall sign. Put
$$
A=yz+x(y+z),\qquad B=yz-x(y+z),\qquad
\theta_1=\arccos A,\quad \theta_2=\arccos B,\quad 0<\theta_1\le\theta_2<\pi/2 .
$$
A word with endpoint angle at most $2\pi/3$ has ratio at least $4\pi/9$ by the spherical triangle inequality and the derivative of $\theta/(1-\cos\theta)$. A larger endpoint angle in the tetrahedral group can arise only from a half-turn. With one acute axis the reachable cyclic group contains no half-turn. With both axes, a word reaching a half-turn uses at least one letter from each, since one axis alone has order three. Thus its cost is at least $\theta_1+\theta_2$. The half-turn about the first coordinate needs at least three letters. The products of one rotation or its inverse from each of the two axes can have order two only about the second and third coordinates. This follows by multiplying $u=(1+i+j+k)/2$ and $v=(1+i-j-k)/2$ with opposite exponents. The products up to signs in the mixed orders are quaternion units $j,k$. Hence the cost for the first-coordinate half-turn is at least $2\theta_1+\theta_2$.

### Half-turns about the second or third coordinate

For either target the deficit is at most $2(1-y^2)$. If $y\ge1/2$ both endpoint angles are at most $2\pi/3$, so consider $0<y<1/2$. Hold $y$ fixed and let $x$ increase up to the point at which $B=0$, taking $z=\sqrt{1-x^2-y^2}$. This boundary is unique because $y+z-x$ is strictly decreasing, starts above $1$, and is below $1$ by $x=y$. At the boundary,
$$
z=\frac{1-y+\sqrt{1+2y-3y^2}}2 .
$$
The sum $\theta_1+\theta_2$ is nonincreasing as $x$ increases on this interval. To see this on its interior, use the expressions $A=((y+z+x)^2-1)/2$ and $B=((y+z-x)^2-1)/2$. Differentiation and squaring the positive factors shows that the derivative is nonpositive precisely when
$$
(z-x)^2(1+2A)(1-B^2)-(z+x)^2(1+2B)(1-A^2)\ge0.
$$
Using $x^2+y^2+z^2=1$, the left side is
$$
-4xy(yz-x^2)\bigl[y^4+2y^3z-yz^3-yz-2z^4+x^2\bigr].
$$
Here $yz\ge x^2$. The bracket is negative because $2y^3z\le yz/2$, $y^4+x^2\le5/16$, and $2z^4\ge1/2$. This proves the monotonicity and hence the lower bound $\theta_1+\theta_2\ge\pi-\arcsin(2yz)$ with the boundary value of $z$ above.

The exact inequality
$$
\sin\!\left(\frac{\pi}{9}(1+8y^2)\right)>y(1-y+\sqrt{1+2y-3y^2}),\qquad 0\le y\le1/2
$$
follows from the first integer interval certificate below. The sine argument is at most $\pi/3$, so this gives $\pi-\arcsin(2yz)>(8\pi/9)(1-y^2)$ as required.

### The half-turn about the first coordinate

For fixed $x$, $A$ and $B$ are largest when $y=z$, by their formulas in terms of the signed sums. The acute condition $y+z-x>1$ forces $x<1/3$, since $y+z\le\sqrt{2(1-x^2)}$. Thus it suffices to compare $2\arccos c_+(x)+\arccos c_-(x)$ with $(8\pi/9)(1-x^2)$, where
$$
c_\pm(x)=\frac{1-x^2}{2}\pm x\sqrt{2(1-x^2)},\qquad 0\le x\le1/3.
$$
Here $c_+$ is increasing and $c_-$ is decreasing. Indeed, with $w=\sqrt{2(1-x^2)}\ge4/3$ their derivatives are $-x\pm(w-2x^2/w)$, and $w-2x^2/w\ge7/6>x$. The second interval certificate gives the strict comparison on the entire closed interval. These cases prove the stated word bound.

### Reproducing the exact interval certificates

All coefficients and comparisons below are rational. For $v\ge0$ put $k(v)=\lfloor\sqrt{\lfloor 10^{12}v\rfloor}\rfloor$. Then $k(v)/10^6\le\sqrt v<(k(v)+1)/10^6$. One can compute the integer square root by bisection.

- For each $j=0,\ldots,499$ put $l=j/1000,r=(j+1)/1000$ and $R=(223/639)(1+8l^2)$. Compare $R-R^3/6$ to $r[1-l+(k(1+2r-3l^2)+1)/10^6]$. The least positive difference is $7678276629118573/3623848875000000000$ at $j=340$. The left bound uses $\pi>223/71$ and the alternating sine series. The truncated sine expression is increasing up to the largest $R$ used here.
- For each $j=0,\ldots,999$ put $l=j/3000,r=(j+1)/3000$. Upper bounds for $c_+(r)$ and $c_-(l)$ are $(1-r^2)/2+r(k(2(1-r^2))+1)/10^6$ and $(1-l^2)/2-lk(2(1-l^2))/10^6$. For either upper bound $v$, let $\alpha(v)=n/10000$ with $n$ the largest integer from $0$ to $15700$ such that $1-\alpha(v)^2/2+\alpha(v)^4/24-\alpha(v)^6/720\ge v$. The alternating cosine series gives $\alpha(v)\le\arccos v$. Compare $2\alpha(v_+)+\alpha(v_-)$ to $(176/63)(1-l^2)$, using $\pi<22/7$. The least positive difference is $292433/7875000$ at $j=999$. Monotonicity of $c_+,c_-$ makes the same lower angle bounds valid throughout each interval.

## Expected length in the short-window RH model {#sec-waist-length-rh}

Write $u(x)=1-K(x)/M$ for the normalized RH loss, where $M=K(0)$. Use the short-window hypotheses of the joint budget theorem. For $0<\delta<u(H)$ it gives the feasible upper budget closure $Hr_\delta\mathcal C$, with
$$
r_\delta=\max_{0<x\le H}\frac{u(x)-\delta}{x},
$$
and $\mathcal C$ the closed upper convex hull of the word budget pairs with $D>1/2$. Taking convex combinations, increasing the budgets and taking the closure all preserve the infimum of the length coordinate. The minimizing two-letter family has $D=1+t_*>1/2$. The infimum of expected length is therefore
$$
Hr_\delta\,\rho_0\,\frac{G(t_*)}{1+t_*}
\ \sim\ \frac{H\rho_0}{2M}\frac{G(t_*)}{1+t_*}\log(1/\delta)
\quad(\delta\downarrow0).
$$
The guarded integer launches give the same infimum through the stationary constructions of the joint budget theorem. [Probability law and short-window cusp](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources)

## The joint frontier {#sec-waist-joint-frontier}

Normalize count by $Hr_\delta$ and length by $Hr_\delta\rho_0$. The feasible upper budget closure is the closed convex upper hull of two curves
$$
(s,B(s)),\qquad (s,C(s)),\qquad 1\le s\le s_*=\frac2{1+t_*}.
$$
Writing $y=\sqrt{1-1/s}$ and $z_b(y)=(1-y+\sqrt{1+2y-3y^2})/2$, their length coordinates are
$$
B(s)=\frac s2G(2/s-1),\qquad
C(s)=\frac s2\bigl[\pi-\arcsin(2y z_b(y))\bigr].
$$
The endpoint $s=1$ is taken by a limit. The word $(462,546)$ with $t=2/s-1$ gives $B(s)$. To obtain $C(s)$, fix $y>0$ and let $x$ increase to the boundary $x=y+z-1$ with $z=\sqrt{1-x^2-y^2}$. The word $(2145,33)$ sends
$$
(x,y,z)\longrightarrow (-y,z,-x)\longrightarrow(-x,y,-z).
$$
Its two diagonal letters have sign pairs $(-++;-++)$ and $(-+-;-+-)$. The first cosine is $yz-x(y+z)$, which decreases to zero. The second is $yz+x(y+z)$, which is positive and strictly below one since $y<1/2$. The deficit stays $2(1-y^2)$ and the total angle tends to $\pi-\arcsin(2y z_b(y))$. Thus the curve is attained in the closure of the strict class. The two letters are signed permutations. Approximating the launch by rational directions, clearing denominators and doubling gives guarded integer seeds. Strict acuteness persists under approximation at each interior launch.

The word at $t_*$ minimizes length per deficit and dominates all words with normalized count at least $s_*$. A word with three or more letters has $J/D\ge3/2>s_*$. For a one-letter word the length ratio is at least $\pi/2$, the limiting length at count one. The monotonicity of $\theta/(1-\cos\theta)$ on $(0,\pi/2]$ gives this bound. Every remaining word has two letters and $D>1+t_*>8/5$. For the last inequality, at $t=3/5$ we have $f'=5/(2\sqrt{114})<1/4$ and $g'=5/\sqrt{21}<11/10$. The degree-six lower cosine polynomial at $9/8$ exceeds $2/5$, so $G(3/5)>\pi/3+9/8>54/25>(8/5)G'(3/5)$. By uniqueness of the stationary point, $t_*>3/5$. In particular, $y<1/2$ throughout the curves.

Outside the seven planes an endpoint with $D>8/5$ requires a half-turn. The first axis requires at least three letters. The third axis gives $D\le4/3$ since $z\ge1/\sqrt3$. The second axis gives $D=2(1-y^2)$ with $y<1/2$. The half-turn estimate above bounds the angle sum below by $\pi-\arcsin(2y z_b(y))$, so $C(s)$ is the best cost at that deficit.

For a coordinate-plane launch with unequal magnitudes the target-count table leaves two possibilities at $D>8/5$. Two acute steps cannot reach the antipode and the swapped negative target needs at least three steps. The target at deficit $1+t$ gives $B(s)$. For the target at deficit $2t$ the angle sum is $2\arccos\sqrt{t(1-t)}$ at its least. An example with this cost is $(462,14)$ sending $(a,b,0)$ through $(b,0,-a)$ to $(a,-b,0)$ with $t=b^2$. At the same deficit the word $(2145,33)$ starts at $x=0$, $y=\sqrt{1-t}$, $z=\sqrt t$ with both cosines equal to $yz$. Its angle sum decreases as $x$ moves to the boundary with $y$ fixed, by the derivative calculation for the second axis. Hence $C(s)$ is no larger than the coordinate flip cost. Axis and equal-magnitude launches have two-step deficit at most $3/2$.

For a sign-plane launch, take each two-edge path from label zero in the 24-state graph. Let $n_1,n_2$ be its edge cosine numerators and $n_0$ its endpoint cosine numerator, with denominator $P=2(t^2+t+1)$. Any path with $D>8/5$ passes three necessary tests on $[0,1]$.
$$
\min(5n_0+3P)<0,\qquad \max n_1>0,\qquad\max n_2>0.
$$
Evaluate each quadratic at zero, one and its interior critical point if present. Iterating through the two successor lists and removing duplicate triples up to exchange of $n_1,n_2$ gives
$$
\begin{array}{c|cc}
n_0 & n_1 & n_2\\
-2t^2-2t & 1-t-t^2 & t^2+3t+1\\
-t^2-3t-1 & 1-t-t^2 & 2t^2+2t .
\end{array}
$$
Acuteness requires $t^2+t<1$. In the first row $D<3/2$. In the second $D=3/2+2t/P<11/6$. Indeed $2t/P$ increases on $[0,1]$ and is at most $(\sqrt5-1)/4<1/3$ on $t^2+t\le1$. The two acute cosines sum to $1/2$. By concavity of arccosine on $[0,1]$, their angles sum to at least $5\pi/6$. The coordinate flip at the same deficit has $4/5<D/2<11/12$ and angle sum at most $2\arccos(\sqrt{11}/12)<5\pi/6$, since $\sqrt{11}/12>\cos(5\pi/12)$. The curve $C$ is at most that flip cost and therefore dominates this case as well.

Thus every word budget pair is bounded below in both coordinates by a point on one of the two curves. Both curves belong to the joint closure, so their closed convex upper hull gives precisely the joint budget.

## Minimum time between gates {#sec-waist-minimum-gate-spacing}

`ARGUED` Use the short-window signed-waist model and the joint budget above. Write $u(x)=1-K(x)/M$, $M=K(0)$, and take $H$ on the window where $u$ is strictly increasing and strictly concave and $u(H)<1/4$. Impose a deterministic spacing $\tau\in(0,H]$ between consecutive actual gates on every sample. In particular each timestamp carries at most one actual gate. All original letter, waist, strict acute, integer-guard and stationary law requirements remain. The error is the uniform discrepancy of the expected signed Gram on lags $[0,H]$. Write $N,A$ for the expected gate count and expected actual length over a span of length $H$ and $\rho_0=(\sqrt2-1)/2$.

Let
$$
d_\tau=\max_{0\le x\le\tau}\frac{\tau u(x)-xu(\tau)}{\tau+x}, \qquad
m_\tau=u(\tau)-\tau u'(\tau).
$$
For every $0<\tau\le H$, the exact least error is $d_\tau$ and is attained. It satisfies
$$
d_\tau=\frac{\tau}{2M}W(e^{-1})+O(\tau^2),
$$
where $W(e^{-1})$ is the positive root of $v e^v=e^{-1}$. For all $\delta\in[d_\tau,m_\tau]$, put $r_\delta=\max_{0<x\le H}(u(x)-\delta)/x$. The feasible upper budget closure is exactly
$$
N\ge H r_\delta,\qquad A\ge H\rho_0\frac{\pi}{2}r_\delta.
$$
Real and guarded even-norm integer directions give the same answers. Equivalently, the two infimal costs are approached jointly by single-letter binary paths.

### Exact lower bound from intervals that see at most one gate

For each actual gate let $d_j=1-q_{j-}\cdot q_{j+}\in(0,1)$, with $q$ the signed unit normal. The marked measure assigning $d_j$ to the gate time has expected mass $c x$ on $(s,s+x]$ by stationarity. It is locally finite and bounded in expectation by the deterministic spacing. For $0\le x\le\tau$ the interval contains at most one gate, including at $x=\tau$ under the half-open convention. Its endpoint deficit therefore equals the sum of its gate deficits, so the expected deficit is $cx$. Accuracy gives $u(x)-\delta\le cx$ and $c\tau\le u(\tau)+\delta$. Eliminating $c$ proves $\delta\ge d_\tau$. Conversely at $c=(u(\tau)+d_\tau)/\tau$ the upper error on this lag interval is at most $d_\tau$ by its definition and the lower error is at least $-d_\tau$ by concavity, using the endpoints $0,\tau$.

Strict concavity gives $0<d_\tau<m_\tau$. In fact $m(x)=u(x)-xu'(x)$ strictly increases from zero. For $0<x<\tau$, the strict upper bound follows from
$$
u(x)-x u(\tau)/\tau=\int_0^\tau\!\left[\min(x,a)-(x/\tau)a\right]b(a)\,da
<\int_0^\tau a b(a)\,da=m_\tau,\quad b(a)=-u''(a).
$$
The continuous maximum defining $d_\tau$ lies in the interior.

For $\delta\in[d_\tau,m_\tau]$, the maximizer of $(u(x)-\delta)/x$ occurs at the unique $\eta\le\tau$ with $m(\eta)=\delta$. This follows from its derivative $(\delta-m(x))/x^2$, including the endpoint $\eta=\tau=H$. In particular $r_\delta\ge u'(\tau)$, and every feasible law has $c\ge r_\delta$ by looking at lag $\eta$. Each gate satisfies $1\ge d_j$ and $\rho_0\theta_j\ge\rho_0(\pi/2)d_j$, for $0<\theta_j<\pi/2$ by the spherical angle-to-deficit bound. Adding these charges and taking expectations gives the two lower budget sides.

### A stationary realization on the entire window

Choose one original acute waist gate with endpoint deficit $D$ strictly between $1/2$ and $1$, and its legal inverse. Such $D$ can approach one with guarded even-norm integer launches by the one-letter construction in the [stationary budget theorem](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources). For any width $a\ge\tau$, use one fixed independent random grid phase and independent fair binary labels per cell. The state is one of the two signed endpoints. At a boundary where the label changes, execute the single gate or its inverse. A sample has gaps at least $a\ge\tau$. Its expected deficit at lag $x$ is $(D/2)\min(x/a,1)$ and its mean gate-deficit intensity is $D/(2a)$.

Let $b(a)=-u''(a)$ and use the integral representation of the short-window loss
$$
u(x)=x u'(H)+\int_0^H\min(x,a)b(a)\,da.
$$
Retain the width density $(2/D)a b(a)\,da$ on $[\tau,H]$ and the atom $(2/D)H u'(H)$ at $H$. Add an atom $(2/D)\tau(r_\delta-u'(\tau))\ge0$ at $\tau$. Fill the remaining probability with a constant path. The total prescribed probability is
$$
\frac2D\,[u(H)+\tau r_\delta-u(\tau)].
$$
The bracket differs from $u(H)$ by at most $\delta$. The lower difference follows by evaluating the defining maximum of $r_\delta$ at $\tau$. For the upper difference, $d_\tau\le\delta$ gives
$$
(u(x)-\delta)/x\le(u(\tau)+\delta)/\tau\quad(0<x\le\tau),
$$
and the maximum is attained in that interval. Since $u'(\tau)\ge0$, we have $u(H)+m_\tau\le u(H)+u(\tau)\le2u(H)<1/2$. Choose $D<1$ close enough to one to make this a probability. Every component is stationary on the whole real time axis.

The resulting deficit is $r_\delta x$ before $\tau$. For these lags the upper error is bounded by $\delta$ by the definition of $r_\delta$. The lower error follows by concavity of $u(x)-r_\delta x$ and its endpoint errors $0$ and $u(\tau)-r_\delta\tau\ge-\delta$. For $x\ge\tau$ the error is the constant $u(\tau)-\tau r_\delta$. This proves feasibility throughout $[0,H]$, including at $\delta=d_\tau$. In the constructed law $c=r_\delta$, all gates have the same deficit $D$ and the same angle $\arccos(1-D)$. Consequently
$$
(N,A)=\frac{H r_\delta}{D}\left(1,\rho_0\arccos(1-D)\right).
$$
Letting guarded $D\uparrow1$ approaches both lower budgets at once. Enlarge both budgets and take closure to obtain the entire rectangle.

### The cusp constant

The short-window cusp used in the [stationary budget theorem](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources) gives $b(a)=1/(2Ma)+O(1)$ near zero. Integrating twice with $u(0)=0$ gives $u(x)=(2M)^{-1}x\log(1/x)+C x+O(x^2)$. Put $x=\tau v$ for $0\le v\le1$. Uniformly in $v$ the expression defining $d_\tau$ becomes
$$
\frac{\tau}{2M}\frac{v\log(1/v)}{1+v}+O(\tau^2).
$$
Its limiting scalar factor vanishes at the endpoints. Its derivative in the interior has the sign of $-\log v-1-v$, so the unique maximum occurs at $v=W(e^{-1})$. Substitution gives maximum value $v$, yielding the stated expansion. The actual error floor scales linearly with enforced gate spacing, with positive coefficient fixed by the RH cusp.

### Count at larger tolerances and recovery of the joint frontier

The infimum of expected count is $H r_\delta$ throughout $m_\tau\le\delta<u(H)$. For every interval, including those with several spaced gates, $D_{\rm endpoint}\le J$. This holds for $J=0$ and $1$ directly and for $J\ge2$ since $D_{\rm endpoint}\le2$. Taking expectations over stationary intervals gives $N\ge H r_\delta$. For the matching upper bound use the undelayed single-letter binary law from the [stationary budget theorem](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources). If $\delta<m_H$, its retained widths start at the unique $\eta$ with $m(\eta)=\delta$, so $\eta\ge\tau$. If $\delta\ge m_H$, its sole active width is $H\ge\tau$. One letter per grid boundary gives the required spacing. Along guarded seeds with $D\uparrow1$ its costs converge to $(H r_\delta,H\rho_0(\pi/2)r_\delta)$. Thus the count infimum is $Hr_\delta$ for every $d_\tau\le\delta<u(H)$.

Fix $\delta\in(0,u(H))$. Set $a_{\delta/2}=m^{-1}(\delta/2)$ if $\delta/2<m_H$, and $a_{\delta/2}=H$ otherwise. Write $\mathcal C$ for the closed convex upper hull of word ratios $(J/D,L/D)$ in the [joint frontier](#sec-waist-joint-frontier). For $C_\delta=8r_{\delta/2}/3$ and sufficiently small $\tau$, the spaced feasible upper budget closure $\mathcal F_\tau(\delta)$ satisfies
$$
H r_{\delta-C_\delta\tau}\mathcal C
\ \subseteq\ \mathcal F_\tau(\delta)
\ \subseteq\ H r_\delta\mathcal C .
$$
At any fixed positive tolerance this traps the spaced budget region between two dilations of the undelayed region whose scale difference is $O_\delta(\tau)$.

For the first inclusion take $\delta'=\delta-C_\delta\tau$, with $\tau$ small enough that $\delta'\ge\delta/2$ and $2\tau\le a_{\delta/2}$. The two curves in the [joint frontier](#sec-waist-joint-frontier) are limits of strictly acute guarded two-letter words with $D>3/2$. Use one such word in the binary law at tolerance $\delta'$. All active widths are at least $a_{\delta/2}$. At each label change, use the same original word or its inverse as before, executing the first letter at the boundary and the second $\tau$ later. The gap to a gate at the next boundary is at least $a-\tau\ge\tau$. The uniform grid phase gives stationarity, and the intensity and length assignment of each letter are unchanged by this shift, so the expected count and length are unchanged.

At fixed width $a$ and observation time, the delayed path can differ from the instantaneous path only during the first $\tau$ of a cell whose label changed, an event of probability $\tau/(2a)$. The two Gram products at any pair of stations differ by at most two when at least one station is in such a segment. A union bound gives additional error at most $2\tau/a$ uniformly in lag. The active width law satisfies $\int a^{-1}\,d\nu=2r_{\delta'}/D$ by the resource identity in the [stationary budget theorem](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources). Thus the additional error is at most $4\tau r_{\delta'}/D\le(8/3)\tau r_{\delta/2}=C_\delta\tau$. The spaced law meets tolerance $\delta$. Finite mixtures and limits prove the inclusion. The reverse inclusion follows from dropping the spacing restriction. At tolerances between $\delta'$ and $\delta$ all maximizing lags are at least $a_{\delta/2}$. Evaluating at a maximizing lag for $\delta'$ gives $0\le r_{\delta'}-r_\delta\le C_\delta\tau/a_{\delta/2}$, as asserted.

## The sharp spacing threshold for length {#sec-waist-critical-length-spacing}

`ARGUED` Keep the stationary short-window model and the strict acute gate requirements above. Let $\kappa=1/(2M)$ and $\ell_\delta=\log(1/\delta)$. Suppose $\tau(\delta)>0$ and
$$
\lambda=\lim_{\delta\downarrow0}\frac{\tau(\delta)\ell_\delta}{\delta}\in[0,\infty).
$$
Write $A_\tau(\delta)$ for the infimum of expected actual arc length over a span $H$ at tolerance $\delta$ and spacing $\tau$. With $t_*$ and $G$ from the exact minimum, set
$$
g_*=\frac{G(t_*)}{1+t_*},\qquad
\alpha_*=\frac{\sqrt{t_*(1-t_*)}}{1+t_*},\qquad
\lambda_*=\frac{1}{\kappa\alpha_*}.
$$
Then $A_{\tau(\delta)}(\delta)/(H\rho_0\kappa\ell_\delta)\to g_*$ exactly for $\lambda\le\lambda_*$. For $\lambda>\lambda_*$ the lower limit is strictly greater than $g_*$. These tolerances are feasible for small $\delta$ because $\tau=O(\delta/\ell_\delta)$ and $d_\tau=O(\tau)$. The result holds for real launches and for guarded even-norm integer launches. [Exact minimum](#sec-waist-length-optimum) · [Joint-budget threshold](#sec-waist-joint-spacing)

### The Gram change under a two-letter delay

Take a fixed acute two-letter path $q_-\to v\to q_+$ and its inverse. Put
$$
p=(q_-+q_+)/2,\quad n=(q_+-q_-)/2,\quad z=(v-p)/2,\quad
D=1-q_-\cdot q_+,\quad \beta=p\cdot(v-p).
$$
At width $a\ge2\tau$, label each grid cell by an independent fair sign $B_j$. The state is $p+nB_j$ after the first $\tau$ of cell $j$. During the first $\tau$ it is
$$
p+z+\tfrac12 n(B_{j-1}+B_j)-z B_{j-1}B_j.
$$
Equal signs give the common endpoint, and opposite signs give $v$. The phase of the grid is uniform. Denote the expected Grams at lag $x$ by $F_a^\tau(x)$ for the delayed path and $F_a^0(x)$ for the path with both letters executed at the boundary. Write $T_b(x)=(b-|x|)_+$.

At fixed phase the mean is $p+z$ during the first $\tau$ and $p$ afterwards. By overlap of the early segments, its phase-averaged Gram changes by $\tau\beta/a+(\|z\|^2/a)\sum_{k\in\mathbb Z}T_\tau(x-ka)$. In the centered state the coefficient of $nB_j$ is the half-sum of the indicators of $[ja,(j+1)a)$ and $[ja+\tau,(j+1)a+\tau)$. The coefficient of $-zB_{j-1}B_j$ is the indicator of $[ja,ja+\tau)$. The sign monomials are orthogonal in expectation, so only overlaps of the coefficient of the same monomial contribute. This gives
$$
\begin{aligned}
F_a^\tau(x)-F_a^0(x)
&=\frac{\tau\beta}{a}
+\frac{\|z\|^2}{a}\left[\sum_{k\in\mathbb Z}T_\tau(x-ka)+T_\tau(x)\right]\\
&\quad+\frac{\|n\|^2}{4a}
\left[T_a(x+\tau)+T_a(x-\tau)-2T_a(x)\right].
\end{aligned}
$$
The unit norms of $v,q_-,q_+$ give $\beta+2\|z\|^2=\|n\|^2/2$. Thus the difference is $\beta x/a$ for $0\le x\le\tau$. For $x\ge\tau$, subtracting $\beta\tau/a$ leaves triangular pulses centered at $ka$ for integers $k\ge1$, including the pulse at $a$ from the last bracket.

Fix $0<\vartheta<1$ and use the stationary binary width law at tolerance $\delta'=\vartheta\delta$. Its least active width $\eta=m^{-1}(\delta')\sim\vartheta\delta/\kappa$ follows from the cusp and $m(x)=u(x)-xu'(x)$. In particular $\eta>4\tau$ for small $\delta$. Its continuous width density $(2/D)a b(a)$ is bounded, where $b(a)=-u''(a)$. A pulse $T_\tau(x-ka)$ integrates in $a$ to at most $\tau^2/k$ and has $a^{-1}\le k/(x-\tau)$ on its support when $x>\tau$. If any pulse contributes from $a\ge\eta$, then $x\ge\eta-\tau$ and $k\le (x+\tau)/\eta$. Summing after the $a^{-1}$ factor gives $O(\tau^2/\eta)$ uniformly in lag. The atom at $H$ contributes $O(\tau)$ because the pulse intervals for distinct positive multiples of $H$ are disjoint. The continuous part and the atom together obey $\int a^{-1}\,d\nu=2r_{\delta'}/D$. Integrating the Gram change over widths gives
$$
F^\tau(x)-F^0(x)=\alpha(W) r_{\delta'}\min(x,\tau)+O(\tau+\tau^2/\eta),
\qquad \alpha(W)=2\beta/D,\qquad 0\le x\le H .
$$
Here $W$ denotes the two-letter path and the remainder is $o(\delta)$ for finite $\lambda$.

For $(462,546)$ with $1/2<t<1$, the two step cosines are $\sqrt{t(1-t)}$ and $1-t$, and the endpoint overlap is $-t$. They give $\alpha(W)=\alpha(t)=\sqrt{t(1-t)}/(1+t)>0$. If $\kappa\lambda\alpha(t)<1$, choose $\vartheta$ with $\vartheta+\kappa\lambda\alpha(t)<1$. The last estimate and $r_{\delta'}\sim\kappa\ell_\delta$ give total error at most $\delta$ for small $\delta$. Spacing preserves the expected length. Its normalized limit for this word is $G(t)/(1+t)$, since the delayed law executes $r_{\delta'}/D$ words per unit time in expectation. The prescribed width mass is at most $2u(H)/D<1$. Guarded approximants to the fixed launch keep the strict error margin and approach its length ratio by continuity of the step angles and $D$.

For $\lambda<\lambda_*$ take $t=t_*$. At equality take any fixed $t>t_*$, use the strict margin from $\alpha(t)<\alpha_*$, then let $t\downarrow t_*$. Indeed $(\alpha^2)'(t)=(1-3t)/(1+t)^3<0$ on $[1/2,1)$. The undelayed bound supplies the opposite inequality throughout. [Undelayed expected length](#sec-waist-length-rh)

### Rigidity of near-minimal words

For any finite word let $D$ be its endpoint deficit, $\ell=L/\rho_0$ its sum of angles, and $S=\sum_j(1-\cos\theta_j)$ the sum of its individual letter deficits. The acute angle bound gives $S\le(2/\pi)\ell$. If $D>0$ and $\ell/D\to g_*$, then
$$
\frac{S}{D}\longrightarrow 1-\alpha_*.
$$
The uniform bounds $4\pi/9$ and $693/500$, both above $g_*$, restrict these words eventually to unequal-magnitude coordinate-plane launches. On those planes the gap $4\pi/9$ excludes all target types except $(0,-b,\pm a)$, whose deficit is $1+t$ and whose least angular cost is $G(t)$. The unique minimum of $G(t)/(1+t)$ forces $t\to t_*$. The ratio extends continuously to $t=1/2$ and $t=1$ with values above $g_*$. [Coordinate-plane comparison](#sec-waist-coordinate-planes)

The three letter angles $f,g,h$ have a positive lower bound near $t_*$. Since $D\le2$, near-minimal words have bounded angular cost and letter counts. They use at most two $f,g$ steps in total since three such steps cost at least $\pi$. Any run of more than two $h$ steps could be shortened with the same endpoints, saving at least one $h$ angle. This would give a fixed excess over $G(t)$ for the original word. The remaining counts lie in the table's range. At $t_*$ the alternative minimal counts $(2,0,1)$ and $(0,2,1)$ cost strictly more than $(1,1,0)$ because $g>f$ and $f+h\ge\pi/2>g$. Every nonminimal count adds at least one positive angle to a minimal count. The bounded counts and continuity therefore force $(1,1,0)$ eventually. The two cosines give $S/D=1-\alpha(t)$.

Consequently for each $\epsilon>0$ there is a finite $C_\epsilon$ such that every word satisfies
$$
S\le(1-\alpha_*+\epsilon)D+C_\epsilon(\ell-g_*D).
$$
For ratios sufficiently close to $g_*$ this follows from the limit and $\ell\ge g_*D$. Away from $g_*$, the positive gap in the ratio bounds $\ell$ by a fixed multiple of $\ell-g_*D$. The same bound holds at $D=0$, so $S\le(2/\pi)\ell$ gives the inequality in both cases.

### The short-lag constraint

Suppose feasible laws along a sequence $\delta\downarrow0$ have normalized lengths tending to $g_*$. At a maximizing lag $\eta_\delta$ for $r_\delta$, accuracy gives $\mathbb E D/\eta_\delta\ge r_\delta$. Stationarity gives $\mathbb E\ell/\eta_\delta=A/(H\rho_0)$, where $A$ is the expected length of the law over $H$. The bound $\ell\ge g_*D$ and $r_\delta\sim\kappa\ell_\delta$ then give
$$
\frac{\mathbb E D}{\eta_\delta}\sim\kappa\ell_\delta,\qquad
\frac{\mathbb E(\ell-g_*D)}{\eta_\delta}=o(\ell_\delta).
$$
Taking expectations in the rigidity inequality bounds the upper limit of the normalized letter-deficit intensity $\mathbb E S/(\eta_\delta\kappa\ell_\delta)$ by $1-\alpha_*+\epsilon$. This holds for each $\epsilon>0$.

At lag $\tau$ the half-open interval contains at most one actual gate. Its endpoint deficit equals the letter-deficit sum, whose intensity is the same by stationarity. Accuracy gives the intensity lower bound $(u(\tau)-\delta)/\tau$. For $0<\lambda<\infty$, the cusp expansion gives
$$
\frac{u(\tau)-\delta}{\tau\kappa\ell_\delta}\longrightarrow 1-\frac{1}{\kappa\lambda},
$$
since $\log(1/\tau)=\ell_\delta+O(\log\ell_\delta)$ and $\delta/(\tau\ell_\delta)\to1/\lambda$. Comparing the two intensity bounds yields $\lambda\le\lambda_*$. If $\lambda>\lambda_*$, a subsequence of normalized infima tending to $g_*$ would admit feasible laws with the same normalized limit by approximating each infimum. The intensity bound excludes this limit, proving the strict lower-limit assertion.

## The sharp threshold for the joint budget {#sec-waist-joint-spacing}

Let $R_\delta=\kappa\ell_\delta$. As in the [length threshold](#sec-waist-critical-length-spacing), assume $\tau(\delta)\ell_\delta/\delta\to\lambda<\infty$. Divide count budgets by $HR_\delta$ and length budgets by $H\rho_0 R_\delta$. The resulting closed upper regions recover the full undelayed region for $0\le\lambda\le\lambda_*$. More precisely, every finite limit of points of these regions belongs to the undelayed region, and every point of the undelayed region is a limit of points chosen for all sufficiently small $\delta$. For $\lambda>\lambda_*$ the undelayed least-length point cannot be such a limit. The result holds for real and guarded even-norm integer launches.

Write $\mathcal U$ for the closed convex upper hull of $(s,B(s))$ and $(s,C(s))$. Dropping the spacing condition bounds the normalized regions from above by $(r_\delta/R_\delta)\mathcal U$. Since $r_\delta/R_\delta\to1$ and $\mathcal U$ is closed, finite limits belong to $\mathcal U$. The strict lower limit for length above $\lambda_*$ excludes the point $(2/(1+t_*),g_*)$. [Undelayed joint frontier](#sec-waist-joint-frontier) · [Length threshold](#sec-waist-critical-length-spacing)

For the reverse inclusion, use actual strictly acute words of the two generating families with $D>3/2$. For a two-letter word the midpoint identity gives $2\beta=D-S$. If $\alpha(W)=(D-S)/D\ge0$ and $\kappa\lambda\alpha(W)<1$, choose $0<\vartheta<1-\kappa\lambda\alpha(W)$. The active width mass is at most $2u(H)/D<1$. The delayed Gram estimate bounds the uniform error by $(\vartheta+\kappa\lambda\alpha(W)+o(1))\delta$. The law executes $r_{\vartheta\delta}/D$ words per unit time in expectation, so its normalized costs tend to $(2/D,L/(\rho_0D))$. The strictly legal launches used below can be approximated by the corresponding rational directions, with the guard obtained by clearing denominators and doubling. The strict inequalities persist and the costs approach the real costs.

For $B$, the delay coefficient $\alpha(t)=\sqrt{t(1-t)}/(1+t)$ decreases on $[t_*,1)$. Thus for $\lambda<\lambda_*$ we can use every $t\in[t_*,1)$, and at $\lambda=\lambda_*$ we use $t>t_*$ and let $t\downarrow t_*$. Letting $t\uparrow1$ gives the count-one endpoint.

For $C$, the step cosines of $(2145,33)$ sum to $2yz$ and $D=2(1-y^2)$. At the boundary $z=z_b(y)$ the delay coefficient tends to
$$
\alpha_C(y)=\frac{yz_b(y)-y^2}{1-y^2}.
$$
For $0<y\le\sqrt{(1-t_*)/2}<1/2$, the formula for $z_b$ gives $z_b(y)\ge 1-y/2>y$. The sphere constraint gives $z_b(y)\le\sqrt{1-y^2}$. Hence, with $w=y/\sqrt{1-y^2}$, we have $0<\alpha_C(y)\le w-w^2\le1/4$.

To compare this bound with $\alpha_*$, evaluate the stationary expression $(1+t)G'(t)-G(t)$ at $t=2/3$. The cosine addition formula gives $\cos G(2/3)=(\sqrt2-2\sqrt{14})/9>-\sqrt2/2$, hence $G(2/3)<3\pi/4$. Differentiation gives $(5/3)G'(2/3)=(5/2)(1/\sqrt{14}+1/\sqrt2)>29/12>3\pi/4$, using $\sqrt{14}<15/4$, $\sqrt2<10/7$ and $\pi<22/7$. The stationary expression is strictly increasing, so $t_*<2/3$ and $\alpha_*>\alpha(2/3)=\sqrt2/5>1/4$. For any fixed $y>0$ the strict delay margin therefore holds as $x$ approaches the boundary through strictly acute launches. Let $y\downarrow0$ for the count-one endpoint.

Choose finite convex combinations of these curve points and nonnegative budget increments converging to a given point of $\mathcal U$. Each combination is approximated by fixing actual launches with strict delay margins and then taking $\delta$ small enough for all the finitely many laws. Finite mixtures of whole paths preserve stationarity and samplewise spacing. Convexity of the uniform error bound preserves the common tolerance. The two expected costs mix linearly, and upper budgets permit the nonnegative increments. At approximation accuracy $1/j$ choose decreasing cutoffs tending to zero so the fixed mixture meets that accuracy below the $j$th cutoff. Using it until the next cutoff gives convergence for all small tolerances.

## The least-length point above the threshold {#sec-waist-spacing-length-profile}

Put $g(t)=G(t)/(1+t)$ and $\mu=(\kappa\lambda)^{-1}$ for $\lambda>0$. For all $\lambda>\lambda_*$ sufficiently close to $\lambda_*$, let $t_\lambda\in(t_*,1)$ solve $\alpha(t_\lambda)=\mu$. It is given by
$$
t_\lambda=\frac{1-2\mu^2+\sqrt{1-8\mu^2}}{2(1+\mu^2)} .
$$
The normalized length infimum converges to $g(t_\lambda)$. Let $t_0=t_\lambda$ in this range and $t_0=t_*$ for $0\le\lambda\le\lambda_*$. Among feasible laws with normalized length tending to $g(t_0)$, the least possible lower limit of normalized count is $2/(1+t_0)$. Both coordinates can be attained together as limits.

For $\lambda>\lambda_*$ near $\lambda_*$, the upper bound comes from the delayed coordinate word with fixed $t>t_\lambda$. Its delay coefficient is strictly below $\mu$. Taking $t\downarrow t_\lambda$ after the tolerance limit gives the upper bound, including guarded launches.

To get the lower bound, fix a compact interval $I\subset(1/2,1)$ containing $t_*$ in its interior, small enough that $g''>0$ on $I$. Indeed $g''(t_*)=G''(t_*)/(1+t_*)>0$. By the rigidity proof, there is $\gamma>0$ such that every word with $D>0$ and $\ell/D<g_*+\gamma$ has the coordinate-plane target and the count $(1,1,0)$ found there, with parameter $t\in I$. Otherwise a sequence contradicts eventual membership in that class as $\ell/D\to g_*$. In this class $\ell/D=g(t)$ and $(D-S)/D=\alpha(t)$.

Set $p=-g'(t_\lambda)/\alpha'(t_\lambda)>0$ and $c=g(t_\lambda)+p\alpha(t_\lambda)$. As $\lambda\downarrow\lambda_*$, $p\to0$ and $c\to g_*$. For all sufficiently close $\lambda$, $g+p\alpha$ is strictly convex on $I$ and has its minimum $c$ at $t_\lambda$. Outside the near-minimal class, with $D>0$, we have
$$
\frac{\ell+p(D-S)}{D}\ge(1-2p/\pi)\frac{\ell}{D}+p
\ge(1-2p/\pi)(g_*+\gamma)+p>c ,
$$
where the first inequality uses $S\le2\ell/\pi$. For $D=0$, that same bound gives $\ell\ge pS$. Thus every word obeys $\ell\ge(c-p)D+pS$ with $c-p>0$. Apply this at a maximizing lag of $r_\delta$ and use the stationary letter-deficit intensity at lag $\tau$ to obtain
$$
\frac{A}{H\rho_0}\ge(c-p)r_\delta+p\frac{u(\tau)-\delta}{\tau}.
$$
After normalization the lower limit is at least $c-p\mu=g(t_\lambda)$.

The increase just above the threshold is quadratic. Differentiating $\alpha(t_\lambda)=(\kappa\lambda)^{-1}$ and using $g'(t_*)=0$ gives
$$
g(t_\lambda)-g_*=
\frac{G''(t_*)}{2(1+t_*)}
\left(\frac{\alpha_*}{\lambda_*\alpha'(t_*)}\right)^2
(\lambda-\lambda_*)^2+O((\lambda-\lambda_*)^3).
$$

For the count assertion take $p=0$, $c=g_*$ when $\lambda\le\lambda_*$. In both ranges the word excess $Z=\ell-(c-p)D-pS$ is nonnegative. For every $\epsilon>0$ there is $B_\epsilon<\infty$ with
$$
J\ge\left(\frac{2}{1+t_0}-\epsilon\right)D-B_\epsilon Z.
$$
Indeed, when $D>0$ and $Z/D\to0$, rigidity for $p=0$ forces $t\to t_0$ and $J=2$ eventually. For $p>0$ the strict gap outside the near-minimal class and the strict convex minimum on $I$ give the same conclusion. Away from $Z/D=0$ choose $B_\epsilon$ large enough that the right side is nonpositive. At $D=0$ this follows from $Z\ge0$.

At a maximizing lag $\eta_\delta$ of $r_\delta$, accuracy gives $\mathbb E D/(\eta_\delta R_\delta)\ge r_\delta/R_\delta\to1$. For $p>0$, the normalized lower bound for the $S$ intensity tends to $1-\mu$. In the identity $\ell=(c-p)D+pS+Z$, subtract these lower bounds for the first two expected terms. For laws whose normalized lengths tend to $g(t_0)$, the sum of the resulting nonnegative slacks and $\mathbb E Z/(\eta_\delta R_\delta)$ tends to zero, by $c-p\mu=g(t_0)$ for $p>0$ and $c=g(t_0)$ for $p=0$. Thus $\mathbb E Z/(\eta_\delta R_\delta)\to0$ and $\mathbb E D/(\eta_\delta R_\delta)\to1$. The word count bound and stationarity give $\liminf N/(HR_\delta)\ge2/(1+t_0)$ as $\epsilon\downarrow0$. The delayed coordinate construction gives the pair of limits at $t_*$ with strict slack below threshold. At equality and just above the threshold, approximate $t_0$ from above to keep strict slack. Decreasing tolerance cutoffs as in the joint-budget proof realize both limits together.

## Two gate-word families attain the same length bound {#sec-waist-spacing-mixed}

`ARGUED` Keep the stationary short-window setting, the strict acute condition and the scaling $\tau R_\delta/\delta\to\kappa\lambda$, with $R_\delta=\kappa\log(1/\delta)$ and $\mu=(\kappa\lambda)^{-1}>0$. The following interval has an optimum obtained by mixing whole stationary paths from two families of two-letter words. With the length and delay functions above and $g_C(y)=[\pi-\arcsin(2yz_b(y))]/[2(1-y^2)]$, put
$$
m_B(p)=\min_{1/2\le t\le1}\bigl(g(t)+p\alpha(t)\bigr),\qquad
m_C(p)=\min_{0\le y\le1/2}\bigl(g_C(y)+p\alpha_C(y)\bigr).
$$
There is exactly one $p_\times\in(1/5,11/50)$ with $m_B(p_\times)=m_C(p_\times)=m_\times$. The two minimizing parameters $t_B,y_C$ are unique. Put $a_B=\alpha(t_B)$, $a_C=\alpha_C(y_C)$ and $w=(\mu-a_C)/(a_B-a_C)$. For $a_C<\mu<a_B$, the normalized length infimum converges to the first value below. Among feasible laws whose lengths converge to it, the least possible lower limit of normalized count is the second value.
$$
m_\times-p_\times\mu,\qquad
w\frac{2}{1+t_B}+(1-w)\frac{1}{1-y_C^2}.
$$
The two limits are attained together, also with guarded even-norm integer launches. The endpoint delays are approximately $0.21202902$ and $0.27043032$. At $\mu=6/25$ the length and count are approximately $1.39488028$ and $1.14341008$. [Word families](#sec-waist-joint-frontier) · [Stationary normalization](#sec-waist-spacing-length-profile)

### The common bound for finite words

For step angles $\theta_j$, put $f_p(\theta)=\theta-p(1-\cos\theta)$ and $Q_p=p+\sum_j f_p(\theta_j)/D$ for $D>0$. On the acute interval $f_p$ is increasing and nonnegative for these $p$. The angular packing bound uses concavity of $f_p$ at fixed angle sum and the spherical triangle inequality. [Angular packing bound](#sec-waist-spacing-large-ratio)

To prove the word lower bound, fix $p$ in the band. The trial point $y=8/25$ has $g_C(y)+p\alpha_C(y)\le568535617/392700000<181/125$ using $\pi/2<11/7$, $\arccos(2yz_b)<9435/10000$ and $\alpha_C(y)<4977/23375$ at this trial. The last two bounds follow from $91723/100000<z_b<91724/100000$ and the degree-eight upper cosine polynomial at $9435/10000$. The universal acute-angle bound gives $Q_p\ge\pi/2$ for $D\le1$ and for $D=2$. The sign-plane calculation below separates those words from the trial. On coordinate axes there are no nonconstant acute words. On equal-magnitude coordinate intersections all steps have angle $\pi/3$ and a two-step endpoint has $D\le3/2$. Hence the two-step bound is $Q_p\ge4\pi/9+p/3$ and the bound for at least three steps is $Q_p\ge\pi/2+p/4$.

For unequal magnitudes, use launch $(s,1,0)$, $0<s<1$, and the 24 column pairs placing $\pm s$ and $\pm1$ at distinct positions. Order the position of $s$ first, then the position of $1$, and within each pair use plus before minus on each nonzero coordinate. The 64 letters on these pairs give 288 directed nonself edges. Use the shortest-path calculation given below for sign planes, with $P(t)$ replaced by $1+s^2$, and with three destinations omitted from the comparison. These are $(s,-1,0)$ and $(0,-1,\pm s)$. The least computed bounds for all the other destinations with $d_j^+>1$ are $73030739744901/50000000000000$ and $73365785032091/50000000000000$ for $p=1/5,11/50$ respectively, both at interval 999 and label 6. They exceed $29/20$. For the three omitted targets, put $t=1/(1+s^2)$ and let $f,g,h$ be the three angles of the coordinate-plane count table. Three or more $f,g$ steps give $Q_p\ge\pi/2+p/4$, and each run of $h$ steps can be shortened to at most two with the same endpoints and weakly smaller weighted cost. Thus the same count table applies to the omitted targets throughout the parameter range. By monotonicity of $f_p$ and $f_p(f)+f_p(h)\ge f_p(g)$, the moved target has weighted minimum $f_p(f)+f_p(g)$ and gives $g(t)+p\alpha(t)$. The retained target has minimum $2f_p(f)$. For $t\le3/4$ it gives $Q_p\ge4\pi/9+p/3$. Otherwise take $y=\sqrt{1-t}<1/2$ and compare the two angle sum and cosine sum with their acute-boundary values, starting from $x=0$. This gives $g_C(y)+p\alpha_C(y)$ as a lower bound.

For generic directions order the coordinates $0<x\le y\le z$. One acute axis permits only immediate endpoints on its three-cycle and gives $D<1$ whenever the endpoint changes. With both acute axes, set $d=z-y$ and $W=y+z=\sqrt{2(1-x^2)-d^2}$. Here $0<x<1/3$, $0\le d\le1$, $W>1+x$, and $W\ge d+2x$. The two step cosines are $A=((W+x)^2-1)/2$ and $B=((W-x)^2-1)/2$, ordered $A\ge B>0$. Each of the two remaining order-three axes needs at least one step of each type, and its endpoint deficit is at most $(3-(x-d)^2)/2$. The first-coordinate half-turn needs at least three steps and both types, so its weighted numerator is at least $2f_p(\arccos A)+f_p(\arccos B)$. Its deficit is $2(1-x^2)$. A second- or third-coordinate half-turn needs both types and has deficit at most $2(1-y^2)$. For $y<1/2$, move $x$ to the acute boundary with $y$ fixed, as in the [half-turn comparison](#sec-waist-generic). Both the angle sum and cosine sum decrease, so the weighted ratio is bounded below by $g_C(y)+p\alpha_C(y)$.

For the other generic cases the following interval certificate separates them from $181/125$. Enclose $(x,d)$ in rectangles with endpoints on the grid of denominator $2^{16}$, starting at $[0,\lceil2^{16}/3\rceil/2^{16}]\times[0,1]$. For a box $[a,b]\times[c,d_1]$, bound $W$ by the lower root of $2(1-b^2)-d_1^2$ and upper root of $2(1-a^2)-c^2$, rounded outward in units $10^{-6}$. Use zero for a negative lower radicand. Skip boxes with $a\ge1/3$, $W^+\le1+a$, or $W^+<c+2a$. Improve the lower bound to $W^-\ge1+a$. Upper bounds for the two cosines are $((W^++b)^2-1)/2$ and $((W^+-a)^2-1)/2$. Upper bounds for the three deficits, in the order first half-turn, remaining order-three targets, and second/third half-turn when $y\ge1/2$, are
$$
2(1-a^2),\quad (3-\max(0,a-d_1,c-b)^2)/2,\quad
2\bigl(1-\max(1/2,(W^--d_1)/2)^2\bigr).
$$
The last case is needed only when $(W^+-c)/2\ge1/2$. Bound each angle and weight as in the sign-plane calculation below, using the degree-ten lower cosine polynomial, angles of denominator 20000 through index 31415, and scale $10^9$. Evaluate $p$ plus the corresponding lower weighted numerator divided by the upper deficit at both ends of the band. If any needed comparison fails to exceed $181/125$, bisect the longer box dimension (bisect $x$ first in a tie), with the split grid index rounded down. The procedure settles 4657 boxes, 4645 needing the $y\ge1/2$ comparison, at depth at most 21. The least exact lower bounds in the three cases are $10445755627/7138671875$, $8955956468652007/6185051388671875$ and $1087321477/750000000$, each above $181/125$. Affinity in $p$ transfers the endpoint comparisons to the band. This proves $Q_p(W)\ge\min(m_B(p),m_C(p))$ for all launch classes. Both family boundaries are approached by legal two-letter words.

### Exact sign-plane comparison

Use 1000 closed parameter intervals $[l,r]=[k/1000,(k+1)/1000]$, $0\le k<1000$. Generate the 264 directed nonself edges by applying the 64 original bilateral letters to the two columns at each of the 24 labels. For each candidate edge with cosine numerator $n(t)$, drop it if the maximum of $n$ on $[l,r]$ is nonpositive. Compute the extrema of all quadratics by their endpoints and any interior vertex. With $P(t)=2(t^2+t+1)$, the upper bound on the edge cosine is
$$
u_{ij}=1-\frac{\min_{[l,r]}(P-n)}{P(r)} .
$$
For a destination label with launch-to-destination cosine numerator $n_{0j}$, use the upper endpoint deficit $d_j^+=\min(2,\max_{[l,r]}(P-n_{0j})/P(l))$. If $d_j^+\le1$, the universal acute-angle bound already gives $Q_p\ge\pi/2$. For the other labels bound the weighted path cost as follows.

Let $M=10^8$ and $P_6(x)=1-x^2/2+x^4/24-x^6/720$. For each retained edge take the largest integer $0\le m\le15707$ for which $\lfloor M P_6(m/10000)\rfloor\ge\lceil M u_{ij}\rceil$. If the inequality fails for every index, use $m=0$. The angle has lower bound $m/10000$ by the alternating cosine series and monotonicity. Give the edge integer weight
$$
\max\left(0,\left\lfloor M\frac{m}{10000}-p\bigl(M-\lfloor M P_6(m/10000)\rfloor\bigr)\right\rfloor\right).
$$
Divided by $M$, this lower bounds $f_p$ of the angle because $f_p(x)=x-p(1-\cos x)$ is increasing and nonnegative on the acute interval. Find shortest paths from label zero with these weights. For every reachable $j$ with $d_j^+>1$, add $p$ to the shortest distance divided by $Md_j^+$. The least such value over all intervals and labels is $109645047/75125075$ at $p=1/5$ and $220299103/150250150$ at $p=11/50$. Both minima occur at interval zero and label ten, and both exceed $29/20$. Every fixed-word $Q_p$ is affine in $p$, so the endpoint comparisons establish the band.

### The two contacts

For the crossing, in the $B$ variable $s$ the delay is $s/(2+s^2)$, increasing on $[0,1]$. The four one-dimensional comparisons below certify the two signs and exclude $s\le59/100$ for every $B$ minimizer in the band. For $B$ on $[a,b]$ use the upper cosines $b/(1+b^2)$ and $b^2/(1+b^2)$ and upper deficit $1+1/(1+a^2)$. For $C$ on $[a,b]$ use upper second cosine $b(1-a+\sqrt{1+2b-3a^2}^{\,+})$, upper deficit $2(1-a^2)$, and first angle $\pi/2$. Round square roots outward in units $10^{-10}$. Bound angles with the degree-ten lower and degree-twelve upper cosine polynomials on the grid of denominator 40000 up to index 62832, quantizing the cosine bounds outward in units $10^{-10}$. Use $3141592653589/10^{12}<\pi<3141592653590/10^{12}$, which follows from the alternating arctangent series in Machin's identity. Use the weight lower bound $m/40000-p(1-c^-)$ with $c^-$ the grid polynomial lower cosine at that angle. Clip it below by zero. Bisect each parameter interval failing its threshold comparison.

For an upper trial, bound the arccosine above with the first grid point whose upper cosine is at most the lower cosine of the target. Use the upper root in the positive delay term, and the upper bound on $\pi/2$ for the first angle of $C$. The printed fractions are upper bounds on the resulting trial costs.

| Lower comparison | Upper trial | Certified cells | Maximum depth |
|---|---:|---:|---:|
| All $C$ at $p=1/5$ | $B$ at $t=7/10$, $24525515139/17000000000$ | 217 | 11 |
| All $B$ at $p=11/50$ | $C$ at $y=8/25$, $64957799622227/44880000000000$ | 160 | 10 |
| $B$ at $s\le59/100$, $p=1/5$ | $B$ at $t=7/10$, $24525515139/17000000000$ | 34 | 8 |
| $B$ at $s\le59/100$, $p=11/50$ | $B$ at $t=7/10$, $246171666529/170000000000$ | 42 | 9 |

Each lower value strictly exceeds the displayed rational upper trial. The $B$ trial at $t=7/10$ corresponds to $s=\sqrt{3/7}$. In the last two rows the comparison against that fixed trial is affine in $p$ for each fixed $s$, so it holds throughout the band. Thus all $B$ minimizers have slope at least $(59/100)/(2+(59/100)^2)>1/4$. In fact $\alpha_C(y)<6/25$ on $[0,1/2]$. At the boundary $x_b=y+z_b-1\ge y/2$ because $\sqrt{1+2y-3y^2}\ge1$, so $z_b^2\le1-5y^2/4$. With $v=y/\sqrt{1-y^2}$, this gives $\alpha_C(y)\le v\sqrt{1-v^2/4}-v^2<6/25$. For the strict inequality, $(v^2+6/25)^2-v^2(1-v^2/4)=(5/4)v^4-(13/25)v^2+36/625$ has negative discriminant as a quadratic in $v^2$. For $p_2>p_1$, using a $B$ minimizer at $p_2$ shows $m_B(p_2)-m_B(p_1)\ge a_0(p_2-p_1)$ for $a_0>1/4$ as above. Using a $C$ minimizer at $p_1$ gives $m_C(p_2)-m_C(p_1)\le(p_2-p_1)/4$. The difference is strictly increasing and continuous. The two endpoint signs give the stated unique crossing. Neither family is minimized at its count-one endpoint since $m_\times<181/125<\pi/2$. The equal-magnitude boundary $t=1/2$ and the $C$ endpoint $y=1/2$ are likewise separated by the bounds for their classes, with the latter comparison extended by continuity. Thus both are limits of strictly acute actual words of the stated families.

For $1/5\le p\le11/50$, the minimizing parameters in both families are unique. For $B$, write $J=G(t)+p\sqrt{t(1-t)}$. In the notation $s=\sqrt{t(1-t)}$, the second derivative of $\arccos s$ has numerator $1-2s^2+4s^4$ and denominator $4s^3(1-s^2)^{3/2}$. The numerator is at least $3/4$ and $s''=-1/(4s^3)$. Thus
$$
t^{3/2}J''\ge\frac{53}{400(1-t)^{3/2}}-\frac{1-t}{(2-t)^{3/2}}>0
$$
for $1/2<t<1$. The first term is at least $53\sqrt2/200$ and the second is at most $\sqrt2/(3\sqrt3)$, as seen by monotonicity from $t=1/2$. The derivative numerator $(1+t)J'-J$ is strictly increasing. The minimum is interior by the endpoint comparisons, so it is unique.

For $C$ set $u=1+2y-3y^2$, $c=y(1-y+\sqrt u)$ and $K=\pi/2-2p+\arccos c+pc$. The ratio is $p+K/[2(1-y^2)]$. Direct differentiation gives
$$
c'=1-2y+\sqrt u+y(1-3y)/\sqrt u,\qquad
c''=-2+(2-9y)/\sqrt u-y(1-3y)^2/u^{3/2}.
$$
On $[0,1/2]$ one has $u\ge1$, $c''\le0$ and $c'(1/2)=2/\sqrt5>0$. Thus $c$ is increasing and $c'$ is decreasing. The derivative numerator of the ratio is strictly increasing if $(1-y^2)K''+2K>0$. Since
$$
K''=(p-1/\sqrt{1-c^2})c''-c(c')^2/(1-c^2)^{3/2},
$$
it suffices to bound $(1-y^2)c(c')^2/(1-c^2)^{3/2}<3<2K$. The second inequality follows from $c\le c(1/2)<81/100$, $\cos(3/5)\ge1-(3/5)^2/2>81/100$, and $\pi/2-2p+3/5>3/2$.

For the first inequality use 100 cells $[a,b]=[i/200,(i+1)/200]$. With $r^-,r^+$ the root bounds at denominator $10^6$, put $C^+=b(1-b+r^+(u(b)))$ and $V^+=1-2a+r^+(u(a))+a(1-3a)/R$, where $R=r^-(u(a))$ if the numerator of the last term is nonnegative and $R=r^+(u(a))$ otherwise. These upper bound $c$ and $c'$ throughout the cell. With roots formed by integer square root after scaling by $10^{12}$, every cell satisfies
$$
9(1-(C^+)^2)^3-(1-a^2)^2(C^+)^2(V^+)^4>1/10 .
$$
The smallest margin occurs at $i=93$. The derivative numerator is strictly increasing, and the interior minimizing parameter is unique.

### Stationary length, equality and gate count

Write $m=m_\times$, $p=p_\times$ and $Z=\ell-(m-p)D-pS\ge0$. The maximizing-lag intensity of $D$ is at least $r_\delta$, and the one-gate lag gives intensity of $S$ at least $(u(\tau)-\delta)/\tau$. The word lower bound also holds at $D=0$ since $\ell\ge(\pi/2)S$. The two coefficients are positive because $m\ge g_*>p>0$. After normalization the lower limit of length is $m-p\mu$. [Two intensity bounds](#sec-waist-spacing-length-profile)

First reduce the word by removing loops between repeated vertices. On a sequence of reduced words with $D>0$ and $Q_p\to m$, the universal lower bound excludes $D\le1$. All uniformly separated types in the preceding proof are also excluded. In the coordinate retained case, the weighted ratio is strictly above the acute-boundary $C$ value for $0<y<1/2$. Indeed, at positive $y$ the boundary has $x_b>0$ and the cosine sum $2yz$ strictly drops from its $x=0$ value. If a sequence in this case approached $m$, then $y$ would approach the interior point $y_C$. The strict cost gap is uniform on a small compact neighborhood of this parameter.

A moved coordinate word with $Q_p\to m$ has parameter tending to $t_B$. On a compact neighborhood of $t_B$, the angles $f,g,h$ are positive. The unique minimizing count vector in the table uses one step of type $f$ and one of type $g$. To see the strict comparison, use $g\ge f$, $f+h\ge g$, and the strict concavity of $f_p$ on $(0,\pi/2)$ to get $f_p(f)+f_p(h)>f_p(g)$. Any additional step costs a uniformly positive amount on the compact parameter neighborhood. The bound of at most two $f,g$ steps and at most six shortened $h$ steps accounts for every competitor whose ratio is below $181/125$. Thus the delay and count ratios converge to the $B$ contact.

A generic word that approaches $m$ has $y$ tending to $y_C$ and $x$ tending to $x_b(y)$ because both the angle sum and the cosine sum decrease along the fixed-$y$ comparison, with strict decrease of the cosine sum. On this compact interior set both limiting angles are positive. Every extra step gives a uniformly positive weighted excess. The third-coordinate half-turn has strictly smaller endpoint deficit than the second by $z_b(y)>y$, so only the second can approach equality. Its two steps give the delay and count of the $C$ contact. Thus the distance from the reduced-word pair $(1-S/D,J/D)$ to the set of the two contact pairs tends to zero whenever $Z/D\to0$. The uniform interpretation follows by taking convergent subsequences of the parameter and the at most 23 retained letters. In the original word, the count is at least the reduced count. The loop's removed letter deficit is bounded by its removed weighted cost divided by $\pi/2-p$, since $\ell_{\rm loop}\ge (\pi/2)S_{\rm loop}$. This cost is at most $Z$. So the original delay differs from the reduced-word delay by an amount tending to zero under $Z/D\to0$.

Let $k(a)=\beta+ra$ be the line through the two delay and count pairs in the statement. At $a=\mu$ its value is the stated interpolation. For each $\epsilon>0$ the preceding classification shows that $J\ge(\beta+r-\epsilon)D-rS$ when $Z/D$ is sufficiently small. This extends to all words as
$$
J\ge(\beta+r-\epsilon)D-rS-B_\epsilon Z
$$
for a finite constant $B_\epsilon$. For the complementary range, use $(\pi/2-p)S\le(m-p)D+Z$ and take $B_\epsilon$ large enough to make the right side nonpositive. The same argument covers $D=0$ directly. At a maximizing lag, laws attaining the optimum length satisfy $\mathbb E D/(\eta_\delta R_\delta)\to1$, $\mathbb E S/(\eta_\delta R_\delta)\to1-\mu$ and $\mathbb E Z/(\eta_\delta R_\delta)\to0$. Indeed the nonnegative excess and the slacks in the two intensity lower bounds sum to the excess above the supporting length, and both coefficients $m-p,p$ are positive. Stationarity gives $\liminf N/(HR_\delta)\ge\beta+r\mu-\epsilon$. Let $\epsilon$ tend to zero.

For joint attainment, take strictly acute approximants of the two contact words. Choose the entire stationary path from one of the two delayed laws, using the same internal tolerance $\delta'=\vartheta\delta$ and spacing $\tau$. The undelayed expected Grams agree because the width law scales by $2/D_i$ while its conditional loss scales by $D_i/2$. With path weights $w_i$, the leading change in the mixed Gram is
$$
r_{\delta'}\min(x,\tau)\sum_i w_i\alpha_i,\qquad \alpha_i=(D_i-S_i)/D_i .
$$
The sum of the two uniform error remainders is $o(\delta)$ for fixed approximants and fixed $\vartheta>0$. Thus the uniform error is bounded by $(\vartheta+\kappa\lambda|\sum_i w_i\alpha_i|+o(1))\delta$. First decrease the $B$ weight slightly from $w$, which gives strict slack. Take the actual directions near the contacts, using rational approximants and doubling for the guard when required. Choose a positive $\vartheta$ leaving strict slack in the stated bound. The two expectations converge after normalization to the corresponding mixture of word costs since $r_{\delta'}/R_\delta\to1$ and the word rate is $r_{\delta'}/D_i$. Decreasing tolerance cutoffs allow the $B$ weight to tend to $w$ and the directions to tend to the contacts. Their mean delay is then $\mu$, so the limiting length is $m-p\mu$ by the supporting equalities, and the count is $k(\mu)$. [Delayed Gram estimate](#sec-waist-critical-length-spacing)

### The adjacent single-family optima {#sec-waist-spacing-pure-contacts}

Write $t_B(p),y_C(p)$ for the unique minimizing parameters and $a_B(p)=\alpha(t_B(p)),a_C(p)=\alpha_C(y_C(p))$ for their delays. Use $a_B,a_C$ without an argument for their values at $p_\times$. The exact optimal-length and compatible-count limit covers the closed interval $[a_C(11/50),a_B(1/5)]$. On $[a_C(11/50),a_C)$ choose the unique $p$ for which $a_C(p)=\mu$, and the two costs are $\bigl(g_C(y_C(p)),1/(1-y_C(p)^2)\bigr)$. On $(a_B,a_B(1/5)]$ choose the unique $p$ for which $a_B(p)=\mu$, giving $\bigl(g(t_B(p)),2/(1+t_B(p))\bigr)$. On $[a_C,a_B]$ the mixed formula applies, including its two endpoints. The two outer delays are approximately $0.2116425061$ and $0.2715824067$.

Continuity of each minimizing parameter follows from compactness and uniqueness. For $p_1<p_2$, the minimizing parameters differ if the delay derivative is nonzero, since their interior stationarity equations at a common parameter would give $(p_2-p_1)\alpha'=0$. For distinct minimizers, addition of the two strict optimality inequalities gives $a(p_2)<a(p_1)$. For $B$, $(\alpha^2)'=(1-3t)/(1+t)^3<0$. For $C$, use $u,c,K$ from the contact calculation. The derivative numerator $N=(1-y^2)K'+2yK$ strictly increases. At $y=1/3$, $u=4/3$ gives $3/5<c<61/100$ and $7/5<c'<3/2$. The degree-six lower cosine polynomial gives $\arccos c>9/10$, and squaring gives $1/\sqrt{1-c^2}<127/100$. Hence throughout the support band
$$
N(1/3)>\frac{2}{3}\left(\frac{157}{100}+\frac9{10}-\frac{11}{50}\frac75\right)
-\frac{8}{9}\left(\frac{127}{100}-\frac15\right)\frac32=\frac{11}{750}.
$$
As $N(0)=2(p-1)<0$, each $y_C(p)$ is below $1/3$. On $[0,1/3]$ the scaled derivative $2(1-y^2)^2\alpha_C'(y)$ is $(1-y^2)c'+2yc-4y$. From $c'\ge c'(1/3)>7/5$ and $c\ge y(2-y)$ it is bounded below by $(7/5)(1-y^2)-4y+4y^2-2y^3$. This polynomial decreases on the interval and has value $38/135$ at the right endpoint. Both delay functions therefore decrease strictly.

For a single-family parameter, the two intensity bounds give limiting normalized length at least $m(p)-p\,a(p)$ with $m(p)=\min(m_B(p),m_C(p))$, equal to the selected word's length ratio. The positive gap to the other family for $p\ne p_\times$ leaves a single contact in the preceding near-equality argument. The same compactness, strict within-family comparisons and loop estimate apply at this fixed $p$. In the affine count inequality take $r=0$ and $\beta$ equal to the contact count. Its intensity argument gives that count as the lower bound at the length optimum. At $p=p_\times$ the same line through the two contacts bounds the count at both endpoint delays.

For joint attainment at these parameter values, mix in a small positive probability of a stationary one-letter law. The diagonal bilateral letter with equal factors $(1+i+j+k)/2$ acts by cyclic permutation on the imaginary coordinates. On the doubled integer seed $2(5,-1,2)$ its overlap is $1/10$, hence $D=9/10>2u(H)$ and $S=D$. The inverse step has the same values. This law has zero delay and its undelayed expected Gram agrees with that of the contact laws at the same inner tolerance by the width-law scaling. If the desired contact or endpoint has delay $\mu>0$, the mean delay after adding the one-letter law with weight $e$ is $(1-e)\mu$. At each fixed $e>0$ use strictly acute guarded approximants and a fixed positive inner tolerance fraction within the resulting margin. The preceding uniform error estimate and decreasing tolerance cutoffs apply. As $e\downarrow0$ the length and count tend jointly to the indicated contact costs, also at both endpoints of the mixed segment.

At smaller $\mu$, larger spacings lead to another single-family regime. The following asymptotic comparison identifies its limiting behavior.

## The least-length asymptotic at large ratios {#sec-waist-spacing-large-ratio}

For each fixed finite $\lambda$ let $\mathcal A_-(\lambda)$ and $\mathcal A_+(\lambda)$ be the lower and upper limits in $\delta$ of $A_{\tau(\delta)}(\delta)/(H\rho_0 R_\delta)$. As $\mu=(\kappa\lambda)^{-1}\downarrow0$, both limits satisfy
$$
\mathcal A_\pm(\lambda)=\frac{\pi}{2}-\mu+\left(\frac{\pi}{2}-1\right)\mu^2+O(\mu^3).
$$
The bounds are uniform over spacing schedules with the specified finite limiting ratio.

For the lower bound, take $p=1-e$ with $0<e<1$. On $[0,\pi/2]$ the function $f_p(x)=x-p(1-\cos x)$ is nonnegative, increasing and concave. At a fixed total angle the sum of $f_p$ over the individual angles is minimized by taking as many $\pi/2$ entries as possible and at most one nonzero remainder. Indeed, for two interior angles of fixed sum, the sum of their $f_p$ values is concave as a function of either angle. Moving to a minimizing endpoint puts one more entry at a boundary. The resulting minimum increases with total angle because $f_p$ increases and the values match at each multiple of $\pi/2$.

A word with endpoint separation $\Theta=\arccos(1-D)$ has total angle at least $\Theta$. For $0<D\le1$, the preceding bound is $\ell-pS\ge\Theta-pD\ge(\pi/2-p)D$. The last inequality follows from the chord bound on $1-\cos\Theta$ for $\Theta\le\pi/2$. For $1\le D\le2$, let $r=\pi-\Theta\in[0,\pi/2]$. Using $f_p(\pi/2)+f_p(\pi/2-r)$ for the minimum gives
$$
\frac{\ell+p(D-S)}{D}\ge h_p(r)
=\frac{\pi-r+p(\sin r+\cos r-1)}{1+\cos r}.
$$
Let $C_p=\min_{0\le r\le\pi/2}h_p(r)\le\pi/2$, the upper bound following from the endpoints. Thus $\ell\ge(C_p-p)D+pS$ in both ranges. At $D=0$ use $S\le2\ell/\pi$.

Put $c=\pi/2-1$. For $p=1$ and $s=\pi/2-r$, the sign of $h_1(r)-\pi/2$ is the sign of $f_1(s)-c\sin s$. This difference vanishes at both endpoints. Its derivative on the interior is $\cos s\bigl((1-\sin s)/\cos s-c\bigr)$, which changes sign once from positive to negative because $(1-\sin s)/\cos s$ decreases from one to zero. Hence the difference is positive inside. The inward derivative of $h_p$ at the endpoint $r=\pi/2$, as a function of $s$, is $1+p-\pi/2>0$ for $p$ near one, so $h_p\ge\pi/2$ in a fixed neighborhood of that endpoint. On compact subintervals away from both endpoints the strict gap persists. Near $r=0$ Taylor expansion gives
$$
h_{1-e}(r)=\frac{\pi}{2}-\frac e2r+\frac c4r^2+O(er^2+r^3).
$$
The test $r=e/c$ gives a value smaller than $\pi/2$ for small $e$. All minimizers are therefore near zero. Shrink this neighborhood and take small $e$ so the remainder is bounded by $cr^2/8$. The resulting lower bound and $C_{1-e}<\pi/2$ imply $r=O(e)$ at a minimizer. Completing the square on this range and testing $r=e/c$ gives $C_{1-e}=\pi/2-e^2/(4c)+O(e^3)$.

Take $e=2c\mu$, so $C_p-p>0$ for small $\mu$. The same maximizing-lag and short-lag estimates give a normalized lower limit at least $C_p-p\mu=\pi/2-\mu+c\mu^2+O(\mu^3)$.

For the upper bound, use the $C$ family from the joint-budget proof. The boundary cost is $g_C(y)=(\pi-\arcsin(2yz_b(y)))/(2(1-y^2))$. Since $\alpha_C(0)=0$ and $\alpha_C'(0)=1$, let $y_\mu$ be the small positive solution of $\alpha_C(y_\mu)=\mu$. For each fixed $y$ just below $y_\mu$, strictly acute launches close to the boundary have $\alpha(W)<\mu$. The delayed construction gives their limiting normalized length, with the same bound for guarded directions by approximation. Taking the tolerance limit first, then the boundary limit and $y\uparrow y_\mu$, bounds $\mathcal A_+(\lambda)$ by $g_C(y_\mu)$. The expansions
$$
z_b(y)=1-y^2+O(y^3),\qquad
\alpha_C(y)=y-y^2+O(y^3),\qquad
g_C(y)=\frac{\pi}{2}-y+\frac{\pi}{2}y^2+O(y^3)
$$
give $y_\mu=\mu+\mu^2+O(\mu^3)$ and $g_C(y_\mu)=\pi/2-\mu+c\mu^2+O(\mu^3)$, matching the lower bound.

## The exact least-length point at large spacing ratios {#sec-waist-spacing-large-exact}

For every sufficiently large finite $\lambda$, put $\mu=(\kappa\lambda)^{-1}$ and let $y_\mu>0$ be the small solution of $\alpha_C(y_\mu)=\mu$. The normalized length infimum converges to $g_C(y_\mu)$. Among feasible laws whose normalized lengths converge to this value, the least possible lower limit of normalized count is $1/(1-y_\mu^2)$. The two limits are attainable together, also with guarded even-norm integer launches. Here $g_C$ and $\alpha_C$ are the boundary length ratio and delay coefficient of the $(2145,33)$ family. [Boundary curve and coefficients](#sec-waist-spacing-large-ratio)

### Localization of the supporting minimum

For $D>0$ and $p=1-e$ with $e>0$ small, put
$$
Q_p(W)=\frac{\ell+p(D-S)}{D}.
$$
Deleting a segment between repeated vertices preserves $D$ and decreases $\ell-pS$, since the cost $f_p(\theta)$ is positive for $\theta>0$. Thus the infimum can be taken among paths with at most $23$ letters. The universal angle bound above gives $Q_p\ge\pi/2$ for $D\le1$ and $Q_p\ge h_p(r)$ for $D\ge1$, where $r=\pi-\arccos(1-D)$. The strict interior gap of $h_1$ and the positive inward derivative at $r=\pi/2$ show that along any sequence of reduced words with $e\downarrow0$ and $Q_p<\pi/2$, we have $D\to2$. At $D=2$ exactly, the bound $h_p(0)=\pi/2$ applies.

Pass to a subsequence of constant letter count and take limits of the angles. Since $S$ is bounded, $Q_1-Q_p\to0$. The universal angle bound gives $Q_1\ge\pi/2$, so the limiting sum of $f_1$ is $2c$, with $c=\pi/2-1$. The limiting total angle is at least $\pi$. The minimum sum of $f_1$ at a fixed total angle increases strictly with that angle. Strict concavity implies that a minimum at total angle $\pi$ has two right angles and all other angles zero. Thus every limiting word in this regime has that angle pattern.

### Comparison of launch directions

For a sign-plane launch $(t,1,-1-t)$, the limit of the first right-angle step must be perpendicular to the launch. The cosines between the launch and signed even permutations have numerators with signed summands $t^2,1,(1+t)^2$ for the identity permutation and $t,1+t,t(1+t)$ for the two cycles. With $0\le t\le1$, cancellation is possible only at $t=0$ or $t^2+t=1$. At the positive root the magnitudes are nonzero and distinct, so the $24$ vertices are distinct and no limiting angle is zero. Such a word must have two letters. The sign-plane two-edge comparison gives $D\le11/6$ for these words, excluding $D\to2$.

For $t\downarrow0$ use the labels of the sign-plane graph above. For an edge from $i$ to $j$, compute $A,B,C$ from the dot product of $v_i t+w_i$ and $v_j t+w_j$, in descending powers of $t$. The numerator is strictly positive near zero precisely when the first nonzero entry of $(C,B,A)$ is positive. A limiting right angle requires $C=0$ and a limiting zero angle requires $C=P(0)=2$. The only labels reached from zero using these edges are $0,2,4,6$. Their successors are
$$
\begin{array}{c|cc}
i & C=2 & C=0\\\hline
0&4&2\\
2&6&0\\
4&0&6\\
6&2&4
\end{array}
$$
To verify the table, for each of its four rows multiply both columns of the vertex by each original bilateral letter, keeping the results with zero scalar components. Identify the resulting column pair in the $24$ labels. Discard self-loops with $i=j$ before computing $C=w_i\cdot w_j$, $B=v_i\cdot w_j+w_i\cdot v_j$ and $A=v_i\cdot v_j$. Then apply the sign and value tests just stated. Only labels $3,7$ have limiting vector opposite to the launch. The displayed successors therefore exclude a limiting antipode. The coordinate-axis launches permit no nonconstant acute word. At the equal-magnitude coordinate intersections, all allowed angles are $\pi/3$, which also excludes the required pattern. [Sign-plane graph](#sec-waist-sign-planes) · [Two-edge comparison](#sec-waist-joint-frontier)

For a generic launch ordered as $(x,y,z)$, $D\to2$ requires a half-turn with both acute axes used. Their cosines $A=yz+x(y+z)$ and $B=yz-x(y+z)$ satisfy $0<B\le yz\le1/2$. At the limit the angles for both axes are either zero or right. Thus $B\to0$. If $A\to1$, the launch approaches the first rotation axis, where $B=-1/3$. Consequently $A\to0$, so $yz\to0$ and the ordered launch approaches $(0,0,1)$. Both angles then tend to a right angle. The word has just two letters for sufficiently small $e$. The first-coordinate half-turn requires three letters and the third-coordinate half-turn has $D=2(1-z^2)$, so the target is the second-coordinate half-turn with $D=2(1-y^2)$. For fixed $y$, both $\theta_1+\theta_2$ and $A+B=2yz$ decrease as $x$ approaches the acute boundary. Hence $\ell-pS=\theta_1+\theta_2-2p+p(A+B)$ is bounded below by its boundary value, yielding $Q_p\ge g_C(y)+p\alpha_C(y)$. [Generic launches](#sec-waist-generic)

For unequal-magnitude coordinate-plane launches, the endpoint table leaves two nonantipodal types with $D\to2$ and the required limiting angle pattern. The swapped target would require $t\to1/2$, where every letter angle tends to $\pi/3$. For the remaining types, $t\to1$, so $f,g\to\pi/2$. The limiting angle pattern allows at most two steps of types $f,g$. Each run of $h$ steps can be shortened to at most two, with no increase of weighted cost. The retained-small-coordinate target has $D=2t$ and minimal weighted cost $2f_p(f)$. The moved-small-coordinate target has $D=1+t$ and minimal weighted cost $f_p(f)+f_p(g)$. These comparisons follow from the count table and $f_p$ increasing. In the moved case, $f+h\ge g$ also implies $f_p(f)+f_p(h)\ge f_p(g)$ by concavity and $f_p(0)=0$.

For the retained case set $y=\sqrt{1-t}$. Its two $f$ angles have the same cosines as the two-axis generic formula at $x=0$, $z=\sqrt t$, with the same $D$. The comparison of $\theta_1+\theta_2+p(A+B)$ with its boundary value again gives the $C$ lower bound. The moved case gives the $B$ curve. Writing $a=\sqrt{1-t}$ gives $\alpha(t)=a/2+O(a^5)$ and $g(t)=\pi/2-a/2+(\pi/4-1/2)a^2+O(a^3)$. As a function of $\alpha$ its supporting value is $\pi/2-e\alpha+2c\alpha^2+O(\alpha^3)$. Values below $\pi/2$ near $t=1$ require $\alpha=O(e)$, so their infimum is at least $\pi/2-e^2/(8c)+O(e^3)$. The $C$ curve gives $\pi/2-e^2/(4c)+O(e^3)$ by testing $\alpha_C=e/(2c)$. The $B$ curve is therefore separated from the supporting minimum for small $e$. [Coordinate-plane count table](#sec-waist-coordinate-planes)

All these localizations hold uniformly for sufficiently small $e$. Otherwise sequences violating them would have the limiting endpoint and angle pattern already used in the exclusions. On a fixed small interval of $y$ about zero, $\alpha_C$ is invertible. As a function of $\sigma=\alpha_C(y)$, the boundary cost is analytic with expansion $\pi/2-\sigma+c\sigma^2+O(\sigma^3)$, hence is strictly convex near zero. Choosing $p=-g_C'(y_\mu)/\alpha_C'(y_\mu)=1-2c\mu+O(\mu^2)$ makes the unique supporting minimum on this interval occur at $y_\mu$. Denote its value by $C=g_C(y_\mu)+p\mu$. The preceding comparisons give $Q_p(W)\ge C$ for every word with $D>0$. Axis, sign-plane and excluded endpoint types are separated by $\pi/2>C$. The $B$ comparison gives its own positive gap. A sequence with $Q_p\to C$, after deleting segments between repeated vertices, therefore has $D\to 2(1-y_\mu^2)$ and at least two letters.

### From the word bound to the stationary budgets

The word inequality is $\ell\ge(C-p)D+pS$, also at $D=0$ by $S\le2\ell/\pi$. Here $C-p>0$ for small $\mu$. The maximizing-lag and one-gate-lag estimates yield a normalized lower limit at least $C-p\mu=g_C(y_\mu)$. For the upper bound take the delayed $C$ family with $y<y_\mu$ and with a strictly acute launch near its boundary. The strict delay margin gives feasible laws for all small tolerances. Their limiting costs are $(1/(1-y^2),g_C(y))$ as the launch tends to the boundary. Approaching $y_\mu$ with decreasing tolerance cutoffs gives both claimed limits, using rational approximation before each cutoff in the guarded case.

To verify the count lower bound set $Z=\ell-(C-p)D-pS$. For each $\epsilon>0$ there is $B_\epsilon<\infty$ with $J\ge(1/(1-y_\mu^2)-\epsilon)D-B_\epsilon Z$. For $D>0$ and $Z/D\to0$, the supporting comparison forces the stated limit of $D$ and $J\ge2$ after cycle deletion. Away from $Z/D=0$, enlarge $B_\epsilon$ so the right side is nonpositive, and at $D=0$ use $Z\ge0$. Under a sequence of feasible laws approaching the length infimum, the same nonnegative excess argument as for the least-length point near the threshold gives $\mathbb E Z/(\eta_\delta R_\delta)\to0$ and $\mathbb E D/(\eta_\delta R_\delta)\to1$ at a maximizing lag. Stationarity and the word count bound now give $\liminf N/(HR_\delta)\ge1/(1-y_\mu^2)$.

The exact boundary formula gives one more expansion. Using $z_b(y)=1-y^2+y^3+O(y^4)$ gives $\alpha_C(y)=y-y^2+O(y^5)$ and
$$
g_C(y)=\pi/2-y+(\pi/2)y^2-\tfrac23 y^3+c y^4+O(y^5).
$$
Inversion gives $y_\mu=\mu+\mu^2+2\mu^3+5\mu^4+O(\mu^5)$. Thus the common length limit at large ratios satisfies
$$
g_C(y_\mu)=\frac{\pi}{2}-\mu+\left(\frac{\pi}{2}-1\right)\mu^2+
\left(\pi-\frac83\right)\mu^3+(3\pi-8)\mu^4+O(\mu^5).
$$

## The least-length point at every finite spacing ratio {#sec-waist-spacing-all-ratios}

`ARGUED` In the stationary short-window model with the original signed Hurwitz gates, suppose $\tau\log(1/\delta)/\delta\to\lambda<\infty$. With $R_\delta=\kappa\log(1/\delta)$, normalize arc length by $H\rho_0 R_\delta$ and gate count by $H R_\delta$. Let $A_{\min}$ be the limit of the normalized length infimum and $N_{\min\mid A}$ the least possible lower limit of normalized count among feasible laws whose normalized lengths tend to $A_{\min}$. The two limits are jointly attainable, including for guarded even-norm integer launches.

For $0\le\lambda\le\lambda_*$ the pair is $(g_*,2/(1+t_*))$. For $\lambda>\lambda_*$ put $\mu=(\kappa\lambda)^{-1}$ and use $a_B,a_C,p_\times,m_\times$ from the [common supporting line](#sec-waist-spacing-mixed). Write $w=(\mu-a_C)/(a_B-a_C)$ on the mixed interval. Then
$$
(A_{\min},N_{\min\mid A})=
\begin{cases}
\bigl(g_C(y),1/(1-y^2)\bigr),\quad \alpha_C(y)=\mu, & 0<\mu<a_C,\\
\bigl(m_\times-p_\times\mu,\,w\,2/(1+t_B)+(1-w)/(1-y_C^2)\bigr), & a_C\le\mu\le a_B,\\
\bigl(g(t),2/(1+t)\bigr),\quad \alpha(t)=\mu, & a_B<\mu<\alpha_*.
\end{cases}
$$
The first inverse uses the increasing branch $0<y<y_C$, and the last uses $t_*<t<t_B$. The values agree at the transitions by the supporting-line identities. The joint upper budget region at and below $\lambda_*$ is given by the [joint threshold](#sec-waist-joint-spacing).

### The coordinate branch up to zero support weight

For $0\le p\le1/5$ the all-word supported minimum is $m_B(p)$, with a unique contact parameter. The associated delays decrease strictly and continuously from $\alpha_*$ to $a_B(1/5)$. The [two adjacent branches](#sec-waist-spacing-pure-contacts) already cover the positive weights between $1/5$ and the crossing.

Split the competing endpoints as in the weighted word proof. Generic second or third half turns with $y<1/2$ and the retained coordinate target with $t>3/4$ have the lower bound $m_C(p)$. For each fixed $y$, the difference between the $C$ trial and the $B$ trial at $t=7/10$ has slope $\alpha_C(y)-\sqrt{21}/17<0$, using $\alpha_C(y)<6/25$. At $p=1/5$ the first row of the crossing certificate separates every $C$ trial from this $B$ trial by a uniform positive gap. Decreasing $p$ preserves the gap. Thus every endpoint bounded through $C$ is separated from $m_B(p)$ on the whole interval.

For all other endpoints outside the unequal-magnitude coordinate $B$ target, use the single $B$ trial at $t=16/25$. At $p=0$ the old sign-plane gap is $693/500$, and the generic and other coordinate-plane estimates are at least $4\pi/9$. The [unweighted angle certificate](#sec-waist-sign-planes) gives $g(16/25)<693/500$. At $p=1/5$ every one of these competitors has the weighted lower bound $181/125$ or greater. The sign-plane and the general coordinate-target checks give $29/20$, the three generic box comparisons give $181/125$, and the retained target with $t\le3/4$ and the equal-magnitude cases have the direct bounds above. The $D\le1$ and $D=2$ cases give $\pi/2$. Meanwhile the trial is less than $693/500+12/205<181/125$. For each word $D>0$, $Q_p(W)-[g(16/25)+p\alpha(16/25)]$ is affine in $p$, so the two endpoint gaps give a uniform gap throughout. This uses the same endpoint partition at both weights.

For a $B$ endpoint, the same count table and the increasing letter cost $f_p$ give minimum $f_p(f)+f_p(g)$ for all $p$ in this interval. Three or more $f,g$ steps stay above $\pi/2$ in ratio. The $h$ repetitions can be shortened with the endpoint fixed. For $1/2<t<1$ we have $g>f$ and $f+h>g$. The latter is strict because $f+h\ge\pi/2>g$. Together with the concavity and monotonicity of $f_p$, this rules out equality for the other minimal count vectors, including at $p=0$. On a compact interior parameter range any additional step costs a uniformly positive amount.

At $t=1/2$ and $t=1$, the two bounds relative to the $16/25$ trial have a strictly positive gap at $p=0$ and $1/5$ and hence at all intervening weights. At $t=1/2$ the values are $4\pi/9+p/3$, and at $t=1$ the value is $\pi/2$. Thus every $B$ minimizer is interior. The displayed positive second derivative bound for $J$ uses only $p\le11/50$ and holds at $p=0$ as well. This proves uniqueness. The same compactness and interior stationarity argument gives strict monotonicity of $a_B$, since $\alpha'<0$.

For $p>0$ the single-contact rigidity and one-letter slack arguments apply directly. At $p=0$ the [threshold count argument](#sec-waist-spacing-length-profile) uses $Z=\ell-g_*D\ge0$. At a maximizing lag $\eta_\delta$, asymptotically optimal length forces $\mathbb E D/(\eta_\delta R_\delta)\to1$ and $\mathbb E Z/(\eta_\delta R_\delta)\to0$ by the length inequality and the deficit lower bound. The same uniform gaps and interior count classification give $J\ge(2/(1+t_*)-\epsilon)D-B_\epsilon Z$ for all words. To obtain this inequality, use the single-contact limit for reduced words with $D>0$ and small $Z/D$. Use $J\ge0$ and a sufficiently large $B_\epsilon$ elsewhere. Loop removal preserves $D$ and decreases $\ell$ and $J$, so the bound applies to the original word. Stationarity yields the required count bound without a letter-deficit intensity equality at zero support weight. The zero-delay one-letter law gives strict slack at $\mu=\alpha_*$, with both costs converging to their $B$ values as its weight vanishes. This proves joint attainment of the two limits throughout the extended branch.

### The half-turn branch up to unit support weight

Put $p_0=11/50$ and $U(p)=g_C(8/25)+p\alpha_C(8/25)$. For every $p_0\le p<1$, the all-word minimum in closure is $m_C(p)$ and its delay decreases continuously and strictly to zero. The comparisons below exclude all other word classes at each fixed weight.

**Deficits at most $3/2$.** For $1\le D\le3/2$ write $s=\arcsin(D-1)\in[0,\pi/6]$. The angular packing bound gives
$$
Q_p\ge \frac{\pi/2+s+p(\sin s+\cos s-1)}{1+\sin s}.
$$
The sign of the derivative is the sign of $(1-p)(\sec s+\tan s)-\pi/2-s+2p$, which is convex in $s$ and strictly negative at $\pi/6$ for $p\le1$. The fraction has its minimum at an endpoint, so $Q_p\ge\min(\pi/2,4\pi/9+p(\sqrt3-1)/3)$. The affine expression exceeds $U(p_0)$ at $p_0$ and has slope larger than $\alpha_C(8/25)<2/9$. Here and below, use the upper bound for $U(p_0)$ from the crossing certificate and obtain $\alpha_C(8/25)<2/9$ by squaring the positive radical bound $\sqrt{1+2y-3y^2}<231/200$ at $y=8/25$. The bound $Q_p\ge\pi/2$ for $D\le1$ and $D=2$ already follows from angular packing. Also $m_C(p)<\pi/2$ for $p<1$, since the derivative of the $C$ cost at $y=0$ is $p-1$. These comparisons give strict separation from $m_C(p)$ at each fixed $p<1$.

**The excluded generic and coordinate endpoints.** For a generic first-coordinate half-turn let $w=\sqrt{2(1-x^2)}$ and $c_\pm=(1-x^2)/2\pm xw$. In the same comparison, replacing the two cosines by $c_+,c_-$ lowers the corresponding $f_p$ costs. The endpoint needs both angle types and at least three letters, giving the cost lower bound $2f_p(\arccos c_+)+f_p(\arccos c_-)$. The coefficient of $p$ in this resulting $Q_p$ bound is $1/4+(xw-3x^2)/[2(1-x^2)]\ge1/4$ on $[0,1/3]$. The [unweighted first-half-turn certificate](#sec-waist-generic) for these same cosines gives a constant term of at least $4\pi/9$. This affine bound exceeds $U$ throughout $[p_0,1]$. All order-three targets and the second or third half-turns with $y\ge1/2$ have $D\le3/2$. The other generic half-turns retain the lower bound through $C$ by the fixed-$y$ comparison.

For unequal coordinate magnitudes, the only target with $3/2<D<2$ outside the moved $B$ and retained $C$ cases is the swapped target. Its deficit is $1+2s$ with $s=\sqrt{t(1-t)}>1/4$ and $1/2<t<(2+\sqrt3)/4<15/16$. At $p_0$ the existing coordinate graph lower bound exceeds $29/20>U(p_0)$. At $p=1$, words with at least three steps of types $f,g$ have ratio at least $\pi/2+1/4$. Otherwise the count table and shortening the $h$ runs give the smaller of the costs of $2f+h$ and $g+2h$, with each letter evaluated by $f_1$. The first gives $Q_1\ge1+[2(\pi/3-1/2)+13/48]/2$, since $\arccos(15/16)>1/3$. For $g+2h$ the unweighted bound is $4\pi/9$ and its delay is at least $1/4$, since $6s+4t\ge5$ by concavity and evaluation at the two interval endpoints. Both lower bounds exceed $U(1)<181/125+(1-p_0)(2/9)$. For each actual word, affinity gives the gap to $U(p)$ on the interval. The retained case with $t>3/4$ keeps the existing fixed-$y$ lower bound through $C$ at all $p\le1$.

**Sign-plane words.** Apply the same 264-edge sign-plane certificate at $p=4/5$, comparing the reachable labels with upper deficit $d_j^+>3/2$. The 1000 parameter intervals give 6467 comparisons. The least lower bound is $35818334103619/22639009375000>11/7$, at interval 618 and labels 10 and 20. It exceeds $\pi/2$ and $181/125+(4/5-p_0)(2/9)>U(4/5)$. The previous sign-plane bound at $p_0$ exceeds $29/20>U(p_0)$. Affinity at each word excludes these words up to $4/5$. Between $4/5$ and $1$ use the new bound and $Q_1\ge\pi/2$. Together with the low-deficit comparison this separates every sign-plane word from $m_C(p)$ at each fixed $p<1$.

**The moved coordinate targets.** Their minimum is $g(t)+p\alpha(t)$ by the count table for $p\le1$. For $t\le4/5$ the $B$ comparison at $p_0$ and $\alpha(t)\ge2/9$ separate this minimum from $U(p)$ for all larger $p$. At $p_0$ the numerator $(1+t)J'-J$ is positive at $4/5$, so the weighted $B$ profile at that weight increases on the rest of the interval. For $t\in[4/5,21/25]$ use the $C$ trial $y=27/100$, and for $t\in[21/25,7/8]$ use $y=9/40$. In each interval the weighted $B$ value at the left endpoint strictly exceeds the $C$ trial at $p_0$. The $B$ delay at the right endpoint exceeds the $C$ trial delay. These comparisons at the endpoints suffice by monotonicity in $t$ and affinity in $p$.

For these one-dimensional checks, round square roots outward in units of $10^{-8}$. Bracket angles on the grid of denominator $10^4$ using the degree-ten lower and degree-twelve upper cosine polynomials. The respective lower cost gaps exceed $34/10000$ and $16/10000$. The lower delay gaps exceed $41/10000$ and $28/10000$. At $t=4/5$, $J'=(3/4)(1/\sqrt{21/25}-p_0)+1/\sqrt{24/25}$. Use $1/\sqrt{1-x}\ge1+x/2$ and the upper angle bounds in $J$ to get $(1+t)J'-J>38/100$.

For $7/8\le t<1$, put $b=\sqrt{(1-t)/2}\le1/4$. The $C$ trial at $b$ has the same deficit as $B$ and larger total cosine, since $2z_b(b)\ge2-2b^2\ge15/8>\sqrt{2-4b^2}+2b$. The radical bound uses $\sqrt{1+2b-3b^2}\ge1+b-2b^2$, obtained by squaring, and the right-hand expression increases up to $b=1/4$. Thus $\alpha_C(b)>\alpha(t)>0$. The strict increase of $\alpha_C$ on $[0,1/3]$ supplies a smaller $y$ matching the $B$ delay and having larger deficit $D_C>D_B$. At a fixed delay $\sigma$ the cost with all the cosine sum concentrated in one angle is
$$
L(D)=\frac{\pi-\arcsin(2-D(1-\sigma))}{D}.
$$
It is strictly decreasing between $D_B$ and $D_C$. With $z=2-D(1-\sigma)\in[0,1/2]$ the derivative numerator is $(2-z)/\sqrt{1-z^2}-\pi+\arcsin z\le2-5\pi/6<0$. The cosine sum at $D_B$ is at most $(\sqrt7+1)/8<1/2$. Strict convexity of $\arcsin$ shows $g(t)>L(D_B)>L(D_C)=g_C(y)$. This $C$ point has the same delay at every weight. At $t=1$ the $B$ value is $\pi/2$. Compactness yields a positive gap from all moved coordinate targets at every fixed $p_0\le p<1$.

**The unique half-turn contact.** For $u,c,K$ from the uniqueness proof, write $N=(1-y^2)K'+2yK$. The derivative $N'=(1-y^2)K''+2K$ is affine in $p$. It is strictly positive at $p_0$ by the previous proof and at $p=1$ by the following 100-cell comparison. Use $[a,b]=[i/200,(i+1)/200]$ and the root and angle bounds just specified. Put $c^-=c(a)$ rounded down via the root and $c^+=c(b)$ rounded up via the root, and bound $c'(a)$ above by the same outward rule as before. Write $u^-,u^+$ for the exact extrema of $u$ on the cell. A lower bound for $-c''$ is the nonnegative part of $2-(2-9a)/R$, with $R$ the down-rounded root of $u^-$ when $2-9a\ge0$ and the up-rounded root of $u^+$ otherwise. Bound $2K$ below by twice $\pi/2-2+\arccos(c^+)+c^+$, with $\pi$ and the angle rounded down, using that $K$ decreases with $c$. To it add the lower bound for $(1-y^2)(1/\sqrt{1-c^2}-1)(-c'')$ using $1-b^2$, $c^-$, the up-rounded root in the coefficient and clipping that coefficient below by zero. Subtract the upper bound for $(1-y^2)c(c')^2/(1-c^2)^{3/2}$ using $1-a^2$, $c^+$, the upper bound on $c'(a)$ and the down-rounded root. The resulting rational bound exceeds $1/3$ in all cells, with its minimum at index $i=67$ on $[67/200,68/200]$.

Since $N(0)=2(p-1)<0$ and $N(1/3,p_0)>0$, the minimum is interior and below $1/3$. In fact the coefficient of $p$ in $N(1/3,p)$ is positive by the sign already proved for $\alpha_C'(1/3)$. The unique parameter is continuous by compactness, and the previously proved strict increase of $\alpha_C(y)$ below $1/3$ yields strict decrease of the minimizing delay as $p$ increases. At $p=1$ the same curvature bound and $N(0)=0$ give the unique endpoint minimum $y=0$, so the delays tend to zero.

For each fixed $p<1$ the preceding gaps and the strict fixed-$y$ comparison give the same reduced-word near-equality argument as at the mixed support. The retained coordinate limit has a strict cost gap at the interior contact. Near the contact the third-coordinate half-turn has strictly smaller deficit than the second, and a third letter with one of the two generic angle types costs a uniformly positive amount. Thus $D\to2(1-y_C(p)^2)$ and the reduced count is two. The two-intensity estimate applies because $g_C\ge4\pi/9$, $\alpha_C\ge0$ and $p\le1$, giving $m_C(p)-p>0$. In the [count inequality](#sec-waist-spacing-mixed), take the supporting slope $r=0$ and intercept $\beta=1/(1-y_C(p)^2)$. The count bound and the guarded one-letter slack construction prove both stationary limits throughout $0<\mu\le a_C(p_0)$.

## The full joint budget at finite spacing {#sec-waist-spacing-full-budget}

`ARGUED` Keep the short-window assumptions and $\tau R_\delta/\delta\to\kappa\lambda$, with $R_\delta=\kappa\log(1/\delta)$ and $0<\lambda<\infty$. Normalize count and length by $HR_\delta$ and $H\rho_0R_\delta$, respectively, and put $\mu=(\kappa\lambda)^{-1}$. The order of the three coordinates below is delay, normalized count, normalized length. Take the compact set
$$
\begin{aligned}
\mathcal T={}&\{(0,1,\pi/2)\}\\
&{}\cup\{(\alpha(t),2/(1+t),g(t)):3/5\le t\le1\}\\
&{}\cup\{(\alpha_C(y),1/(1-y^2),g_C(y)):0\le y\le1/\sqrt5\}.
\end{aligned}
$$
Here $\alpha(t)=\sqrt{t(1-t)}/(1+t)$ and $g(t)=G(t)/(1+t)$. In particular $z_b(y)=(1-y+\sqrt{1+2y-3y^2})/2$, $g_C(y)=[\pi-\arcsin(2yz_b(y))]/[2(1-y^2)]$ and $\alpha_C(y)=(yz_b(y)-y^2)/(1-y^2)$. Let $\mathcal B_\mu$ be the projection onto count and length of $\operatorname{conv}(\mathcal T)\cap\{a\le\mu\}$ plus $[0,\infty)^2$. Every finite limit of feasible upper budgets belongs to $\mathcal B_\mu$, and every point of $\mathcal B_\mu$ is the limit of feasible upper budgets as $\delta\downarrow0$, also for guarded even-norm integer launches.

For a word let $S$ be the sum of its one-letter deficits and set $Q_p=[\ell+p(D-S)]/D$ when $D>0$. For $p\in[0,1]$ and $v\ge0$ write $M(p,v)=\min_{(a,j,l)\in\mathcal T}(l+vj+pa)$.

### Weighted bounds for finite words

The finite-word bound is $\ell+vJ\ge(M(p,v)-p)D+pS$. To prove it, first use the minimum of $Q_p$ over all words just established. For $0\le p<1$ at least one contact giving that minimum is on the two families and has count less than $5/4$. Indeed $t_B(p)\ge t_*>3/5$ whenever $B$ is active, by the monotonicity of its delay and the strict minimum at zero weight. For active $C$, the contact lies below $1/3$. At $p=1$ the angular packing inequality gives $Q_1\ge\pi/2$, and the count-one limit is available. Consequently any word with $J/D\ge5/4$ is dominated for this support by one of these contacts. This eliminates all $J\ge3$, since $D\le2$, and all two-letter words with $D\le8/5$. One-letter words have $S=D$, $J/D\ge1$, and $\ell/D\ge\pi/2$, so the count-one point bounds them.

For a two-letter word with $D>8/5$, use the endpoint classification in the joint frontier above. The moved coordinate type gives the $B$ cost at the same deficit by the two-letter count table and monotonicity of $\theta-p(1-\cos\theta)$. The retained coordinate type gives the $C$ lower bound by starting the fixed-$y$ comparison at $x=0$. In the generic second-axis case the same comparison runs from the actual $x$ to the acute boundary. Both the sum of angles and the sum of cosines decrease along this comparison while $D=2(1-y^2)$ is fixed, so the bound applies also to $\ell-pS$. For the remaining sign-plane type, the two cosines sum to $1/2$ and $8/5<D<11/6$. At the same deficit the $C$ trial has cosines $0,c$ where $c=2yz_b(y)$ and $1/\sqrt{12}<y<1/\sqrt5$. The bound $z_b(y)\ge1-y^2$ gives $c\ge2y(1-y^2)\ge11/(12\sqrt3)>1/2$. For the radical inequality square $1+y-2y^2$ against $1+2y-3y^2$. The function $\arccos s+ps-p$ is concave and decreasing on $[0,1]$ for $p\le1$. Thus at cosine sum $1/2$ the weighted two-letter cost is bounded below by the cost at $(0,1/2)$, which is at least the cost at $(0,c)$. The count is unchanged. This proves the finite-word bound for $D>0$, and for $D=0$ it follows from $\ell\ge S$. The explicit launches for the two families give guarded approximations throughout the displayed ranges. The count-one limit has zero delay. [Word families](#sec-waist-joint-frontier) · [Count-one construction](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-waist-gate-resources)

### Support of the stationary budget

At a maximizing lag $\eta_\delta$ for $(u(x)-\delta)/x$, accuracy gives $\mathbb E D/\eta_\delta\ge r_\delta$ where $r_\delta/R_\delta\to1$. The expectation per unit time of $S$ is constant by stationarity. At lag $\tau$ at most one gate occurs in a half-open sampling interval, so this intensity is at least $(u(\tau)-\delta)/\tau$. The cusp gives $u(\tau)/(\tau R_\delta)\to1$, and $\delta/(\tau R_\delta)\to\mu$. The coefficient $M(p,v)-p$ is positive, since $Q_0\ge g_*>1$, $Q_1\ge\pi/2$ and $Q_p$ is affine in $p$. Taking the expectation at $\eta_\delta$, the stationary intensity of $\ell+vJ$ is $(A/\rho_0+vN)/H$. Division by $R_\delta$ therefore gives every finite limit $(n,l)$ the inequality
$$
l+vn\ge M(p,v)-p\mu,\qquad 0\le p\le1,\quad v\ge0.
$$
The count-only inequality $n\ge1$ follows from $J\ge D$.

These inequalities describe $\mathcal B_\mu$. For fixed $v$, minimize $l+vj$ on the convex hull under $a\le\mu$. Weak duality gives the lower bounds $M(p,v)-p\mu$. For equality let $h(x)=\min\{l+vj:(a,j,l)\in\operatorname{conv}(\mathcal T),\ a\le x\}$ for $x\ge0$. It is finite, convex and nonincreasing. Since $\mu>0$, take a finite supporting slope $-p$ there. Then $l+vj+pa\ge h(\mu)+p\mu$ for every $(a,j,l)$, giving equality with the dual maximum. Here $M$ is defined by the same compact minimum also at $p>1$. The count-one point gives $M(p,v)\le\pi/2+v$ for all $p$, and $M(1,v)=\pi/2+v$ by angular packing and $J\ge D$. Thus $p=1$ suffices in place of any $p>1$. The projected upper closure is closed and convex. A separating linear functional has nonnegative coordinates because the region is upper. A positive length coefficient yields one of the tested $v$ after rescaling, and the zero length coefficient yields the count-only inequality.

### Attaining the budget by stationary mixtures

For the reverse inclusion take a finite mixture of the generators with average delay $a\le\mu$. If necessary mix in positive probability of the count-one limit to make the delay strictly below $\mu$, with convergent costs as the added probability vanishes. Approximate by guarded strictly acute words with $D>2u(H)$, choosing them close enough that their mean delay $\widetilde a$ satisfies $|\widetilde a|<\mu$. Use a common inner tolerance $\vartheta\delta$. The undelayed Grams coincide, and the smallest active width, of order $\vartheta\delta$, exceeds $2\tau$ for all sufficiently small $\delta$. Thus the delayed laws satisfy samplewise spacing. Their two-letter delay coefficients multiply the same function $\min(s,1)$ in microscopic lag, and the one-letter correction vanishes. Mixing whole stationary paths gives uniform error at most $(\vartheta+\kappa\lambda|\widetilde a|+o(1))\delta$. Choose $\vartheta>0$ in the slack. The normalized costs tend to those of the fixed mixture since $r_{\vartheta\delta}/R_\delta\to1$. Decreasing the approximation error through tolerance cutoffs gives convergence for all small $\delta$, and upper budget increments give the full upper closure. The case $\lambda=0$ uses the same construction with no finite delay constraint and the lower bound at $p=0$. [Uniform Gram estimate](#sec-waist-critical-length-spacing)

## Arc length and gate count at diverging spacing ratios {#sec-waist-spacing-diverging}

`ARGUED` In the same short-window model, suppose $b=\delta/\tau\to\infty$ and $b/R_\delta\to0$. Write $P=\pi/2$, $U=u(\tau)/\tau$, and $G_C(v)=g_C(y)$ at the small root of $\alpha_C(y)=v$. For real launches and guarded even-norm integer launches, the infimum $A_{\min}$ of the expected arc length satisfies
$$
\frac{A_{\min}}{H\rho_0}
=U G_C(b/U)+O(1)
=P r_\delta-b+P\kappa\log b+(P-1)\frac{b^2}{R_\delta}
  +O\left(1+\frac{b^3}{R_\delta^2}\right).
$$
The bounds are uniform as $b\to\infty$ and $b/R_\delta\to0$. The leading saving from the single-gate length $H\rho_0 P r_\delta$ is $H\rho_0 b$.

The additional gate count required for this saving depends on $q_\delta=b^2/r_\delta$. For feasible upper budgets $(N,A)$ define
$$
X_\delta=\frac{N/H-r_\delta}{q_\delta},
\qquad Y_\delta=\frac{P r_\delta-A/(H\rho_0)}{b}.
$$
Suppose $q_\delta\to Q\in[0,\infty]$. The finite limits $(X,Y)$ of the upper budgets are exactly the following points. Both launch classes realize these limits along every spacing schedule satisfying the corresponding hypotheses.

| $Q$ | Region of finite limits |
|---|---|
| $0$ | $X\ge0$, $Y\le0$ |
| $0<Q<\infty$ | $X\ge0$ when $Y\le0$. $X\ge Y^2+(\kappa/Q)\log(1/(1-Y))$ when $0<Y<1$ |
| $\infty$ | $Y\le1$, $X\ge(\max(Y,0))^2$ |

### Uniform remainder for length

Set $r=r_\delta$, $\eta=m^{-1}(\delta)$, where $m(x)=u(x)-xu'(x)$. The cusp estimate $-u''(x)=\kappa/x+O(1)$ gives $\eta\sim\delta/\kappa$, $r=u'(\eta)=R_\delta+O(1)$, and $U-r=\kappa\log b+O(1)$. The half-turn curve at $y=0$ gives $G_C(v)=P-v+(P-1)v^2+O(v^3)$. These identities yield the displayed expansion from the bounded remainder. [Half-turn curve and angle packing](#sec-waist-spacing-large-ratio)

Set $v=b/U$, $p=-G_C'(v)$, $c=G_C(v)+pv$, and $a=c-p$. The half-turn supporting minimum gives $Z=\ell-pS-aD\ge0$ for every word. Here $p\to1$, $a\to P-1$, and $c\le P$. For a gate of angle $\theta$, put $d=1-\cos\theta$ and $w=\theta-cd\ge0$. Call a gate large if $\theta\ge0.8$, and let $T$ be the sum of the other angles. There is a uniform $\gamma>0$ for which $Z\ge\gamma T$. When there is exactly one large gate, its charge $w$ can be added to this bound. When there are at least three large gates, $\gamma$ times the sum of their charges can be added. [Half-turn supporting minimum](#sec-waist-spacing-large-exact)

With at most one large gate, the spherical triangle inequality and the Lipschitz bound for cosine give $|D-d|\le T$, taking $d=0$ if there is no large gate. The concave function $f_p(\theta)=\theta-p(1-\cos\theta)$ satisfies $f_p(\theta)\ge0.62\theta$ on $[0,0.8]$, and the limit of $a$ is strictly less than $0.62$. The sole large gate contributes $f_p-ad=w$. With at least three large gates, each contributes $f_p(\theta)\ge f_p(0.8)>0.496$, while $D\le2$ and $w\le P$. The inequality $3(0.496)>2(P-1)$ gives a uniform positive $\gamma$.

With two large gates, first erase loops from the word. Each erased angle contributes $f_p(\theta)\ge(1-2/\pi)\theta$. If both large gates remain, only reduced words of at most $23$ gates need be considered. Failure of a uniform bound gives a sequence with $v\to0$, $T>0$ and $Z/T\to0$. Pass to a fixed word and convergent launch directions. The limiting word attains equality in the angle-packing inequality at $p=1$. Positive deficit at most one permits only a single right angle at equality. A strict chord inequality covers deficits between one and two. At deficit two the sum of angles is at least $\pi$. The packed cost grows strictly with that sum, and strict concavity of $f_1$ forces two right angles and zero for all other angles at equality. Thus $T\to0$. Outside the seven planes, the two acute cosines would have to tend to one and zero. The first limit forces the ordered direction to approach $(1,1,1)/\sqrt3$, where the other cosine tends to $-1/3$. On the union of the planes pass to a fixed plane and write the launch as $q_0\cos t+q_1\sin t$ around the limiting direction $q_0$. The chord of any retained small gate is exactly $\lVert(P_i-P_{i-1})q_1\rVert|\sin t|$, where $P_i$ are the linear prefix maps. Its coefficient is positive because the gate is constant on $q_0$ and nonconstant along the sequence. Hence $t=O(T)$ and the two large angles have the form $P-z_i$, with $z_i=O(T)$. The expansion $f_p(P-z_i)=P-p-(1-p)z_i+O(z_i^3)$ and $D\le2$ give $Z\ge2(P-c)+0.62T-o(T)$, a contradiction. [The two cosines for generic launches](#sec-waist-generic)

For a feasible stationary law let $L=A/(H\rho_0)$ be the actual angular length rate and $s$ the rate of individual deficits. A half-open window of length $\tau$ contains at most one gate, giving $s\ge U-b$. Divide time into half-open bins of width $\tau$. Let $B_k$ be the rate of the charge $w$ of large gates with another large gate on both sides at bin distance less than $k$. The total charge rate is $W=L-cs$. Let $Z_k$ be the defect of a window of $k$ consecutive bins, with $k$ a sufficiently large multiple of four. Sum the charges over the $k$ placements of a given bin. A small gate earns at least its $w$. A large gate outside $B_k$ can be placed at the beginning or end with no other large gate in the window, earning its $w$. A gate counted by $B_{k/4}$ has at least $k/2$ middle placements with at least three large gates, earning $\gamma w$ each time. The three classes are disjoint. By stationarity, $\mathbb E Z_k/\tau\ge W-B_k+(\gamma k/2)B_{k/4}$.

For $k\tau\le H$, the cusp gives $u(k\tau)/\tau\ge kU-O(k(1+\log k))$. Apply the accuracy bound $\mathbb E D\ge u(k\tau)-\delta$ to $Z_k$, subtract $W$, and use $kp\ge c$ and $s\ge U-b$. This yields
$$
-B_k+\frac{\gamma k}2 B_{k/4}
\le (k-1)(L-cU+pb)+O(k(1+\log k)).
$$
Use $k_j=K4^j$, with $K$ a sufficiently large multiple of four, through the last index $J$ for which $k_J\tau\le H$. Sum with weights $8^{-j}$. Each negative term except the last is absorbed by the next term because $\gamma k_{j+1}/16\ge1$. The last loss is at most $8^{-J}P/\tau=O_H(\sqrt\tau)$, and the weighted errors sum to a constant. Hence $L\ge cU-pb-O(1)=UG_C(b/U)-O(1)$.

For recovery put $h=U/b$, $\epsilon=h^{-1/2}$, $r_0=u'(\tau)$, and $r_2=u'(h\tau)-u'(H)$. Set $T_0=b-m(\tau)/\tau-\epsilon$. Then $h\to\infty$, $h\tau\to0$, and $r_0-r_2=O(1+\log h)$. Use the stationary binary width law with density $2x(-u''(x))/D$ on $\tau\le x<H$ and atom $2Hu'(H)/D$ at $H$. Each component uses its own $D>1/2$, so the total mass is at most $4u(H)<1$. Use a single gate on $[\tau,h\tau)$ and at the atom, and the delayed half-turn pair on $[h\tau,H)$. The internal gap of the pair and the next possible gap are at least $\tau$.

Before delay the loss equals $r_0x$ for $x\le\tau$ and $u(x)-m(\tau)$ afterward. Take a strictly acute half-turn approximation with $|\alpha r_2-T_0|<\epsilon/4$. The integrated delay adds $\alpha r_2\min(x,\tau)$ to the Gram, with zero remainder up to $\tau$ and remainder $O(\tau/h)$ afterward. In the latter estimate the pulses involve only continuous widths at least $h\tau$ and contribute $O(\tau^2/(h\tau))$. The accuracy difference grows from zero on $[0,\tau]$. On $[\tau,H]$ it is $\delta-\epsilon\tau$ up to an error at most $\epsilon\tau/4+O(\tau/h)$, so it stays in $[0,\delta]$. The strict launches of both word types can be guarded by approximating with rational directions, clearing denominators, and doubling. [Width-law Gram estimate](#sec-waist-critical-length-spacing)

Delay preserves the angle and count rates. Approximating both angle ratios to within $\epsilon/U$ gives $L\le P(r_0-r_2)+r_2G_C(T_0/r_2)+o(1)$. For $F(r',T')=r'G_C(T'/r')$, one has $F_{r'}=P+O((T'/r')^2)$ and $F_{T'}\to-1$. After adding the single-gate term, replacing $r_2$ by $r_0$ costs $O((1+\log h)/h^2)$. With $r_0=U-\kappa+o(1)$ and $T_0=b-\kappa+o(1)$, this gives $L\le UG_C(b/U)-\kappa(P-1)+o(1)$.

### Gate-count boundary and recovery

First suppose $Q<\infty$ and $Y>0$. For laws with feasible budgets tending to $(X,Y)$, the actual count rate $n$ satisfies $r\le n\le r+(X+o(1))q_\delta$. The total rate of the differences $z=P-\theta$ is $Pn-L\ge(Y+o(1))b$. Take a window of length $x=a\eta$ for any fixed $a>0$. Accuracy and the cusp expansion give
$$
\frac{\mathbb E(J-D)}{x}\le n-\frac{u(x)-\delta}{x}=O_a(1+q_\delta),
\qquad
\frac{u(a\eta)-\delta}{a\eta}=r+\kappa(1-\log a-1/a)+o(1).
$$
Fix $0<\varepsilon<P$. In a one-gate window with $z\ge\varepsilon$ the gap is $J-D\ge\sin\varepsilon$. In a two-gate window with any $z\ge\varepsilon$, the endpoint angle is at most $\pi-\varepsilon$, so $J-D\ge1-\cos\varepsilon$. For $J\ge3$, one has $J\le3(J-D)$. Hence gates with $z\ge\varepsilon$ have rate $O_{a,\varepsilon}(1+q_\delta)$. Gates with a neighbor strictly within $x$ on both sides also have bounded rate. Such a gate in the middle third of a $3x$ window forces at least three gates, so their rate is at most $9[n-(u(3x)-\delta)/(3x)]$.

After excluding these two classes, the remaining cosine intensity divided by $b$ has lower limit at least $Y\cos\varepsilon$, since $z\le\cos\theta/\cos\varepsilon$. Assign every remaining gate one side without a neighbor within $x$. A gate missing a left neighbor is alone when placed in the last $\tau$ of the window. A gate missing a right neighbor is alone in the first $\tau$. The one-gate events are disjoint after assigning one side per gate. By stationarity their contribution to $\mathbb E(J-D)/x$ has lower limit at least $\kappa Y\cos\varepsilon/a$ because $\tau b/x\to\kappa/a$.

Now take windows containing exactly two gates with $z_1,z_2<\varepsilon$. They carry a rate at least $(Y+o(1))b$ of $z_1+z_2$. In the other windows the sum of the angle differences is bounded by a constant times $J-D$. Use $z\le P\cos\theta$ for a single gate, $J\le3(J-D)$ for at least three gates, and the bound $1-\cos\varepsilon$ for excluded pairs. On the selected pairs, $J-D\ge1-\cos(z_1+z_2)\ge c_\varepsilon(z_1+z_2)^2$, where $c_\varepsilon\to1/2$. The probability of such a window divided by its length is at most $n/2$. Cauchy–Schwarz then gives a gap rate at least $(2c_\varepsilon Y^2+o(1))b^2/n$. Add the disjoint single-gate and pair contributions and let $\varepsilon\downarrow0$ to obtain
$$
\liminf(n-r)\ge QY^2+\kappa(1-\log a-(1-Y)/a).
$$
For $0<Y<1$, take $a=1-Y$. For $Y\ge1$, letting $a\downarrow0$ excludes bounded excess count. For $Q=0$ and $Y>0$, taking $a=1$ already contradicts $n-r\to0$.

When $Q=\infty$, use the supporting minimum $M(0,v)$ from the finite-spacing section. Near zero, the count and angle ratios on the half-turn curve are $1+y^2+O(y^4)$ and $P-y+O(y^2)$. On the moved-coordinate curve near $t=1$, put $t_0=\sqrt{1-t}$. The ratios are $1+t_0^2/2+O(t_0^4)$ and $P-t_0/2+O(t_0^2)$. Away from these endpoints the count ratio is strictly above one. For large $v$, a parameter beating $P+v$ must be $O(1/v)$. Completing the squares gives improvements of $1/(4v)+O(v^{-2})$ and $1/(8v)+O(v^{-2})$, respectively, so $M(0,v)=P+v-1/(4v)+O(v^{-2})$. Apply the support inequality at lag $\eta$ with $v=Vr/b$. For each fixed $V>0$ it gives $Y\le VX+1/(4V)$. Taking the infimum in $V$ gives $Y\le\sqrt X$. The length asymptotic gives $Y\le1$, and $J\ge D$ gives $X\ge0$. [Supporting inequality for all words](#sec-waist-spacing-full-budget)

For $0<Q<\infty$ and $0<Y<1$, set the inner tolerance to $\delta'=(1-Y-b^{-1/2})\delta$ and use a delayed half-turn law with $\alpha_C r_{\delta'}=Yb$. The smallest active width is much larger than $\tau$. The pulse error $O(\tau)$ fits in the remaining margin $\sqrt b\,\tau$. Strict guarded approximants can change the angular rate, count rate and product $\alpha r_{\delta'}$ by $o(1)$ each. The cusp gives $r_{\delta'}-r\to\kappa\log(1/(1-Y))$. The two-gate ratio $1/(1-y^2)$ adds a count rate $Y^2Q+o(1)$, and the angular saving divided by $b$ tends to $Y$.

For $Q=\infty$ and $0<Y\le1$, set $d_0=\min(\sqrt{q_\delta},(\log b)/2)$ and $\delta'=\delta e^{-d_0}$. Then $\delta'/\tau\ge\sqrt b$ and $r_{\delta'}-r=O(1+d_0)=o(q_\delta)$. With $K\tau$ a uniform pulse bound, take $\alpha_C r_{\delta'}=Y(b-\delta'/\tau-K-2)$ and choose the strict approximation so that this product changes by less than one. The error is at most $\delta$. The angular saving and excess count rate have leading terms $Yb$ and $Y^2q_\delta$. Finally the single-gate law at inner tolerance $\delta$ brings $1-D$ arbitrarily close to zero, giving excess count rate $o(q_\delta)$ and angular rate change $o(b)$. This realizes $Y=X=0$. Enlarge the feasible upper budgets to obtain all remaining points.

## When finite spacing first permits an arc-length saving {#sec-waist-finite-tolerance-onset}

`ARGUED` Let $\delta,\tau\downarrow0$ with $\delta/\tau\to B\in(\kappa,\infty)$ in the short-window stationary model. Write $P=\pi/2$, $T=(\sqrt5-1)/2$, and $L_{\min}=A_{\min}/(H\rho_0)$ for the infimal angular rate. The exact onset of a positive saving below the single-gate rate is
$$
B_{\rm crit}=\kappa\,\frac{6T}{6T-1}=\kappa\,\frac{33+3\sqrt5}{29}.
$$
For $B\le B_{\rm crit}$ the saving $P r_\delta-L_{\min}$ tends to zero. For $B>B_{\rm crit}$ its lower limit is positive. Both conclusions hold for real launches and guarded even-norm integer launches. A six-gate word on a sign plane supplies the sharp constant.

### Consecutive gates and the stationary lower bound

For successive unit directions $q_i$ let $D(p,q)=1-p\cdot q$, $d_i=D(q_{i-1},q_i)$, and write $\theta_i=\arccos(1-d_i)$. The angular excess over the single-gate ratio is $e_i=\theta_i-Pd_i=E(1-d_i)$, where $E(c)=Pc-\arcsin c$. It is positive for $0<c<1$ by strict concavity and the zero values at $0,1$. The positive change in deficit from seeing two consecutive gates together is
$$
g_i=\big(D(q_{i-1},q_{i+1})-d_i-d_{i+1}\big)_+ .
$$
Let $C$ be the supremum of $\sum_i g_i/\sum_i e_i$ over nonempty closed acute words with cyclic indices. We compute $C=12T/\pi$ below. For each launch there are at most $288$ signed states and at most $64$ successors per state. In the graph of ordered adjacent states, a transition from $(q_{i-1},q_i)$ to $(q_i,q_{i+1})$ carries $g_i$ and $e_i$. Erasing closed subwalks leaves fewer than $64\cdot288$ transitions, so the gain over any finite segment is bounded by $C$ times its excess plus $2(64\cdot288)$. Mark each pair at its earlier gate. In an interval of duration $R$ at most one such mark is omitted by requiring both gates inside the interval. Taking expectations, dividing by $R$, and letting $R\to\infty$ gives a stationary positive-gain rate at most $Ce$, where $e$ is the rate of the $e_i$. If $s$ is the rate of the $d_i$, the total angular rate is $L=Ps+e$.

Put $m(x)=u(x)-xu'(x)$ and $\eta=m^{-1}(\delta)$, so $r_\delta=u'(\eta)$ and $\eta/\tau\to a=B/\kappa$ by the cusp. When $\tau\le\eta<2\tau$, a half-open window of length $\eta$ contains at most two gates. A pair with gap $b$ is seen together over a set of starting times of length $(\eta-b)_+\le\eta-\tau$. Summing the one-gate deficits and adding at most the positive pair gains gives
$$
r_\delta\le s+(1-\tau/\eta)Ce,\qquad L\ge Pr_\delta+[1-PC(1-\tau/\eta)]e .
$$
Define $a_*=6T/(6T-1)=(1-1/(PC))^{-1}<2$. For $\tau\le\eta\le a_*\tau$, the closed upper-budget region is the rectangle with corner $(Hr_\delta,H\rho_0 Pr_\delta)$. Indeed the endpoint deficit is at most the gate count on each window, and the earlier single-gate construction attains both bounds in the limit. This proves zero saving eventually for $B<B_{\rm crit}$. At $B=B_{\rm crit}$ the coefficient of $e$ tends to zero. Along near-minimizers, $L\le Pr_\delta+o(1)$ and the lag-$\tau$ window gives $s\ge(u(\tau)-\delta)/\tau$. The difference $u(\tau)/\tau-r_\delta$ tends to $\kappa(1+\log a)$, so $e$ is bounded. The saving again tends to zero. [Single-gate recovery and the cusp](#sec-waist-minimum-gate-spacing)

### The sharp cycle ratio

Use the signed coordinate permutations that preserve the gate alphabet. In the three cases they are the tetrahedral rotations, the proper signed permutations, and the signed even permutations, respectively. Their orbits contain the legal states described in the earlier direction classification. At a launch $q$, choose one relative map $h$ per acute successor $hq$. From a current frame $F$ at $Fq$ the next frame is $Fh$, since conjugation by $F$ preserves the alphabet. Thus a pair of relative moves $h,k$ contributes excess $E(c_h)$ and gain $(c_h+c_k-1-q\cdot hkq)_+$, where $c_h=q\cdot hq$. Conversely, these moves lift to legal letters in the current frame. A closed sequence in the relative-move graph lifts to a closed physical word by repeating it the order of its product in the finite group. The ratio stays the same. To bound any physical cycle, repeat it and decompose its relative-move sequence into simple cycles and a bounded remainder. Divide by the number of repetitions to remove the remainder. Axis directions have no acute moves. With two equal nonzero magnitudes and one zero coordinate, each acute cosine is $1/2$ and each two-step deficit is at most $3/2$. Thus the ratio there is at most $(1/2)/(\pi/12)=6/\pi$. [Coordinate, generic and sign-plane classifications](#sec-waist-coordinate-planes)

On a sign plane take the launch proportional to $p=(t,1,-1-t)$ with $0<t\le1$, and set $N=p\cdot p=2(t^2+t+1)$. The twelve compatible images in the sign-plane classification reduce to the following acute candidates. Omit type $B$ when $t\ge T$.

| Type | Relative maps of $(x,y,z)$ | Cosine numerator |
|---|---|---|
| $A$ | $(-z,x,-y),(y,-z,-x)$ | $t^2+3t+1$ |
| $B$ | $(-y,-z,x),(z,-x,-y)$ | $1-t^2-t$ |
| $R$ | $(x,-y,z)$ | $2(t^2+t)$ |
| $S$ | $(-x,y,z)$ | $2(t+1)$ |

For each ordered pair insert the two maps in $p\cdot(h+k-hk)p-N$ and take the positive part. For types $AB$ the positive candidates are $1+t-t^2$, $1+t-3t^2$, and $2t$, with maximum $1+t-t^2$ because $t<T$. For types $AR,AS,BR$ the maximum is $2t$. The other pairs give zero. Put $w=2t/N$, so $c_A=1/2+w\le5/6$. Concavity of $E$ gives $E(c)\ge(\pi/6)c$ up to $1/2$. The chord from $1/2$ to $\sqrt3/2$ gives $E(c)\ge\pi/12+(\pi/30)(c-1/2)$ on $[1/2,5/6]$, since $\sqrt3>12/7$. For $BR$, both cosines lie below $1/2$ and sum to $1/2$, giving a total excess of at least $\pi/12$ and gain at most $T/2$. For $AR$ and $AS$, $(6T/\pi)E(c_A)\ge T/2+(T/5)w\ge w$ because $w\le1/3$ and $T>3/5$. For $AB$, $(6T/\pi)(E(c_A)+E(c_B))\ge[2T+(2T/5)t]/N>(1+t-t^2)/N$ by $1+(19/25)t-t^2\le1+(19/25)^2/4<6/5$. Thus each pair gain is bounded by $6T/\pi$ times the sum of its two excesses. Summing on a cycle counts each excess twice.

For sharpness use $R,B_1,B_2$ twice, with the two $B$ maps in table order. At $p$, $R$ comes from the doubled factors $(1,-1,-1,1)$ and $(1,-1,1,1)$. The $B$ maps use equal doubled factors $(1,1,-1,1)$ and $(1,-1,1,-1)$, respectively. Bilateral multiplication gives the indicated images, and $B_1B_2=1$ while $R^2=1$. The cyclic two-step cosine numerators are $-(t^2+3t+1),N,-(t^2+3t+1)$ per three moves. As $t\uparrow T$ from below, the one-step cosines tend to $(1/2,0,0)$. The positive gains per three moves sum to $4t/N\to T$ and the excesses sum to $\pi/12$ in the limit. For rational $t=j/k<T$ the integer launch $(j,k,-j-k)$ has squared norm $2(j^2+jk+k^2)$ and all angles are strict. The conjugated letters preserve the even-norm guards. This gives the same sharp supremum in both launch classes. [Sign-plane alphabet](#sec-waist-sign-planes)

On a coordinate plane with unequal nonzero magnitudes take $p=(t,1,0)$, $0<t<1$, and $N=1+t^2$. Group the acute successors into four types as follows.

| Type | Relative maps | Weight $w_i$ |
|---|---|---|
| $f_+$ | $(y,z,x),(y,-z,-x)$ | $t$ |
| $f_-$ | $(-z,x,-y),(z,x,y)$ | $t$ |
| $g$ | $(x,z,-y),(x,-z,y)$ | $t^2$ |
| $h$ | $(-z,y,x),(z,y,-x)$ | $2t-t^2$ |

Multiplying pairs of these maps gives the matrix of groupwise maximal positive gain numerators, in table order,
$$
\begin{pmatrix}
p_0&2b&t&b\\0&p_0&0&t\\0&t&0&t\\t&b&t&0
\end{pmatrix},
\qquad b=t-t^2,\quad p_0=(-t^2+3t-1)_+\le t.
$$
The $(i,j)$ entry is at most $w_i+\phi_j-\phi_i$ with $\phi=(0,b,0,b)$. Thus summing around a cycle bounds the gain by $\sum_i w_i/N$. For $f_\pm,g$, the cosine is $w_i/N\le1/2$. For $h$, the cosine is $c=1/N$ and $w_h/N=W(c)=2\sqrt{c(1-c)}-(1-c)$. The function $F(c)=E(c)-(3/7)W(c)$ starts convex and then is concave on $[1/2,1]$, since the sign of $F''$ is the sign of the strictly decreasing $3/14-c^{5/2}/(1+c)^{3/2}$. It satisfies $F(1)=0$, $F(1/2)>0$ and $F(1/2)+F'(1/2)/2=\pi/3-1/\sqrt3-3/7>0$. Its tangent at $1/2$ bounds the convex portion from below and the chord to $1$ bounds the concave portion. Thus every excess is at least $(3/7)w_i/N$ and the cycle ratio is at most $7/3<12T/\pi$. [Coordinate-plane alphabet](#sec-waist-coordinate-planes)

Off the seven planes a single available rotation axis yields zero gain, since its rotations have order three. With two axes use the ordered launch proportional to $(u,(1-v)/2,(1+v)/2)$. Put $s=(1-v^2)/4$ and $d=u^2+(1+v^2)/2$. Then $0\le v<1$, $0<u<s$. The cosines are $A=(s+u)/d$, $B=(s-u)/d$, with $0<B\le1/2$ and $A\le8/9$. The last bound follows by maximizing in $u$ at $s$, where the value is $2s/(1-s)^2$. The relative moves $(z,x,y),(y,z,x),(-z,-x,y),(-y,z,-x)$ give the positive gain matrix multiplied by $d$,
$$
\begin{pmatrix}0&0&U_+&0\\0&0&Y&V_+\\V_+&0&0&0\\Y&U_+&0&0\end{pmatrix},
\quad U=3s-d+uv,\quad V=3s-d-uv,\quad Y=v(1-v).
$$
On $[1/2,8/9]$, $E(c)\ge\pi/12+(\pi/36)(c-1/2)$. Indeed the sixth-degree cosine lower polynomial at $19/40$ exceeds $8/9$, and $97\pi/648<19/40$, which gives the chord comparison at $8/9$. Together with the low chord this bounds $(36/(5\pi))dE$ below by the weights $w_A=\min(6(s+u)/5,d/2+(s+u)/5)$ and $w_B=6(s-u)/5$ for the corresponding cosines. In particular $w_A\ge w_B$. Listing simple cycles in the four-entry order reduces the bounds to $Y,U_++V_+\le w_A+w_B$ and $U_++Y\le w_A+2w_B$. Indeed, with one vertex of each type the totals are $Y$ or $U_++V_+$. With two of one type and one of the other the totals are $U_+$ or $V_++Y$, and $V_+$ or $U_++Y$, respectively. With two of each the totals are bounded by $2Y$, $2U_+$, $2V_+$ or $U_++V_++Y$.

For $Y$ use $Y\le2s$ and $Y\le1/4\le d/2$. For $U_++V_+$ it suffices to bound $U$ and $U+V$. Both are at most $12s/5$ by $d\ge1/2$ and $s,uv\le1/4$. Subtracting them from the other trial sum $d/2+7s/5-u$ gives, respectively, a quantity at least $1/10-v/4+23v^2/20>0$ and exactly $(5/2)(u-1/5)^2+(12/5)v^2$. To bound $U+Y$, subtract it from each trial sum for $w_A+2w_B$. Both differences decrease as $u$ increases to $s$. At $u=s$ their lower bounds are $7/20-5v/4+33v^2/20$ and $31/160-5v/4+177v^2/80$. Both are positive by completing the square. This bounds the generic ratio by $36/(5\pi)<12T/\pi$ and finishes the computation of $C$. [Generic angle types](#sec-waist-generic)

### A stationary construction above the onset

Fix $a=B/\kappa\in(a_*,2)$ and take a strict guarded cycle with $P(1-1/a)\sum g_i>\sum e_i$. Repeat it with gap $\tau$ after gate $i$ if $g_i>0$ and gap $2\tau$ otherwise. Use uniform phase over its period $T_0\tau$. Write $k(s)$ for the resulting expected endpoint deficit at lag $s\tau$ and $\ell_0=\sum\theta_i/T_0$. Counting one-gate deficits and pair placements gives
$$
\frac{k(s)}{s}=\frac{\sum d_i+(1-1/s)\sum g_i}{T_0},\qquad 1<s<2.
$$
Hence $Pk(a)/a>\ell_0$. Choose $\mu>\ell_0/P$ and a closed interval $I$ around $a$ in $(1,2)$ with $a$ in its interior and $k(s)/s\ge\mu$ there. Multiply $k$ by a smooth cutoff supported in $(1,2)$, equal to one on $I$ and valued in $[0,1]$, to obtain $0\le f\le k\le2$. For a small fixed $\gamma>0$ put $v(x)=u(x)-\gamma\tau f(x/\tau)$. The local bounds $-u''(x)=\kappa/x+O(1)$ and $u'(x)\to\infty$ preserve strict concavity and increase on the support. Off the support $v=u$, and $v'$ is locally absolutely continuous away from zero. Write $r_v=\max_{0<x\le H}(v(x)-\delta)/x$. At either endpoint $\tau s$ of $\tau I$, the unperturbed objective falls below $r_\delta$ by a quantity tending to $\kappa[\log(s/a)+a/s-1]>0$. Unimodality gives the same positive lower bound outside $\tau I$ for all small $\tau$. Choose $\gamma$ small enough that the perturbation at $\eta$ costs less than that gap. The maximizer $\eta_v$ therefore belongs to $\tau I$, and $r_v\le r_\delta-\gamma\mu$ because $f(s)/s\ge\mu$ there.

Use the stationary single-gate width law with density $2x(-v''(x))/D$ for $\eta_v<x<H$ and mass $2Hv'(H)/D$ at $H$, where the single-gate deficit $D>1/2$ approaches one from below. Its deficit $V$ equals $r_v x$ up to $\eta_v$ and $v(x)-\delta$ afterward. This follows by integrating the width deficit $(D/2)\min(x/w,1)$ and using $v(\eta_v)-\eta_v v'(\eta_v)=\delta$. Concavity gives $0\le v-V\le\delta$ over the window. All widths exceed $\tau$ and the active mass is at most $4u(H)<1$. Replace $\gamma\tau$ of the constant-path mass with the phased cycle. The combined error lies in $[-2\gamma\tau,\delta]$ because $u(x)-V(x)-\gamma\tau k(x/\tau)=(v(x)-V(x))+\gamma\tau[f(x/\tau)-k(x/\tau)]$. Take $2\gamma<B$ to make it feasible. The angular rate approaches at most $Pr_v+\gamma\ell_0\le Pr_\delta-\gamma(P\mu-\ell_0)$. For $B\ge2\kappa$, take any $a'\in(a_*,2)$ and apply the same construction at the stronger spacing $\sigma=B\tau/(\kappa a')>\tau$. The tolerance and reference rate are the same, and $\delta/\sigma\to\kappa a'$.

### The exact joint boundary at fixed tolerance {#sec-waist-finite-tolerance-budget}

`ARGUED` Put $a=\eta/\tau$ and $c=1/(2T)-1$. Let $s_\dagger>2$ be the unique root of $s-a_*=2\log(s/a_*)$ above two, and put $A_\dagger=a_*+T(s_\dagger-a_*)/(3+T)$. In the same short-window model, for each fixed ceiling $a_*<A<A_\dagger$, all sufficiently small $\tau$ and $a_*\le a\le A$, the closed upper budgets for count and angular rates have the following boundary. For $b\in[a_*,a]$, the excess count rate $j_\tau$ and angular rate saving $\Delta_\tau$ are

$$
\begin{aligned}
j_\tau(b)&=\int_b^a -\tau u''(s\tau)(1+cs)\,ds,\\
\Delta_\tau(b)&=P\int_b^a -\tau u''(s\tau)(s/a_*-1)\,ds .
\end{aligned}
$$

At the count cap $r_\delta+j_\tau(b)$, the least angular cap is $Pr_\delta-\Delta_\tau(b)$. When $a>a_*$, $j_\tau(b)$ decreases strictly to zero as $b$ runs from $a_*$ to $a$. Raising the count cap further gives the same saving $\Delta_\tau(a_*)$. When $a=a_*$, both budgets reduce to the single-gate rectangle. Real launches and guarded even-norm integer launches give the same closed region.

**Weighted cycle bound.** Add a count price $\lambda\ge0$ to the angular excess, giving $E_\lambda(z)=E(z)+\lambda z$ for a gate with cosine $z$. The total positive gain $G$ of a closed word satisfies $G\le 2T\sum z_i$. On a sign plane the positive pair gain divided by the sum of its two cosines is at most $T$. For $BR$ use $g\le T/2$ and cosine sum $1/2$. For $AB$ use $(1+t-t^2)/(2+2t)\le1/2$, and for $AR,AS$ use $w/(1/2+w)\le2/5$. Summing around the word counts each cosine twice. On a coordinate plane every cycle weight is at most its corresponding cosine because $2t-t^2\le1$. At the equal-magnitude intersections each gate cosine is $1/2$ and each pair gain is at most $1/2$.

For a generic direction keep the four-vertex matrix and use the unnormalized cosine weights $s+u,s-u$. The three cycle bounds now read $Y\le2s$, $U_++V_+\le2s$, and $U_++Y\le3s-u$. The first follows from $v(1-v)\le(1-v^2)/2$. The second follows from $d\ge s+uv$ and $d\ge2s$. For the third, the first suffices if $U\le0$. If $U>0$, the difference $d-(1+v)u-v+v^2$ decreases on $0\le u\le s$ and at $u=s$ is at least $1/4-5v/4+7v^2/4>0$. Thus the gain in this stratum is at most the sum of its cosines. Combining the cosine bound with $G\le(12T/\pi)\sum E(z_i)$ gives

$$
C_\lambda=\sup\frac{G}{\sum E_\lambda(z_i)}=\frac{12T}{\pi+6\lambda}.
$$

The same strict acute six-gate cycles approach equality. Per three gates, their gain, angular excess, and cosine sum tend to $T,\pi/12,1/2$. Cycle erasure therefore bounds the stationary positive-gain rate by $C_\lambda e_\lambda$, where $e_\lambda$ is the weighted excess rate. Since a gate contributes deficit $1-z$, we have $L+\lambda n=(P+\lambda)s+e_\lambda$, where $s$ is the rate of single-gate deficits. For $b\in[a_*,a]$ take $\lambda=P(b/a_*-1)/(1+bc)$. Then $(1-1/b)(P+\lambda)C_\lambda=1$. A pair in a window of length $b\tau<2\tau$ has a placement interval of length at most $(b-1)\tau$, which gives

$$
L+\lambda n\ge(P+\lambda)\frac{u(b\tau)-\delta}{b\tau}.
$$

Write $\rho_b=(\delta-m(b\tau))/\tau$. The two integrals equal $u'(b\tau)-r_\delta+c\rho_b$ and $P(r_\delta-u'(b\tau)+\rho_b/a_*)$. The identity $P/a_*-\lambda c=(P+\lambda)/b$ makes the proposed budgets attain equality in the weighted bound. Strict decrease of $j_\tau$ follows from $-u''>0$ and $1+bc>0$ in this interval. The window at $\eta$ bounds the count rate below by $r_\delta$, and $\lambda=0$ supplies the bound above the terminal count cap.

**Attaining the boundary.** For $b<a$, use the guarded six-gate cycles approaching the sharp ratio. Let $S,G,E_0$ be the sums of the six one-gate deficits, positive pair gains, and angular excesses. At the prescribed $\lambda$, set

$$
b_c=\frac{(P+\lambda)G}{(P+\lambda)G-E_0-\lambda(6-S)} .
$$

The cycle inequality and sharp limit give $q=b_c\ge b$ and $q\to b$, so choose $q<a$. Use two versions of the same guarded word. Both give the four positive-gain pairs gaps of $\tau$. Give the two zero-gain pairs gaps of $w_i\tau$, where $w_1=13/4$ and $w_2=5$. Let $k_i$ be the deficit averaged over a uniform phase of period $M_i=2(w_i+2)$ in units of $\tau$. Set $p_1=71/200$, $p_2=129/200$, $K=\sum_i p_i M_i k_i$ and $\mathcal L(s)=(S+G)s-G$. Then $K(s)=Ss$ on $[0,1]$ and $K(s)=\mathcal L(s)$ on $[1,2]$. In the latter interval each positive pair adds its gain over phase length $s-1$ and triple overlaps have phase measure zero.

At the limiting launch $p=(T,1,-1-T)$ use the four states $A=Rp$, $B=RB_1p$, $C=p$, $D=B_1p$ with $B_1(x,y,z)=(-y,-z,x)$. They have squared norm four and the dots $AB,AC,AD,BC,BD,CD$ are $0,2,-2-2T,-2-2T,-2T,0$. The quarter-unit array $U_i$ cycles through $A,B,A,C,D,C$ for $4,4w_i,4,4,4w_i,4$ cells respectively. With $N_i=4M_i$, each grid lag gives

$$
K_*(j/4)=\sum_i p_i\left(\frac{N_i}{4}
-\frac1{16}\sum_{h=0}^{N_i-1}U_i[h]\cdot U_i[(h+j)\bmod N_i]\right),
$$

An overlap changes affinely between grid lags. The common period is $42$, so $0\le j<168$ covers all grid values. For each value $a_j+b_jT$, use the upper bound $a_j+\max(b_jT_-,b_jT_+)$ with $T_-=6180339887/10^{10}$ and $T_+=6180339888/10^{10}$, as verified by $T^2+T=1$. Substitution into the dot sum gives a maximum $1387/100+787T/200$ at $j=76,92$ and bounds all grid values strictly below $16303/1000$. As the grid is fixed, the same strict upper bound for $\sup K$ holds close to the sharp launch.

Set $\beta=\rho_q/G$, and assign the two cycle types probabilities $p_i M_i\beta\tau$ so their combined deficit is $\beta\tau K(x/\tau)$. Put $d=136925/10^5$ and choose $e<1$ as below. For $s>q$ set $J_q(s)=s\log(s/q)-s+q$ and extend by zero for $s\le q$. Use

$$
F(s)=(\mathcal L(s)-(e\kappa/\beta)J_q(s))_+,\qquad v(x)=u(x)-\beta\tau F(x/\tau).
$$

Write $q_-=6T_+/(6T_+-1)$ and $q_+=6T_-/(6T_--1)$. For $y>1$, the first 24 terms of $2\sum_{n\ge0}z^{2n+1}/(2n+1)$ with $z=(y-1)/(y+1)$ bound $\log y$ below. Adding $2z^{49}/(49(1-z^2))$ bounds it above. The function $s-q-2\log(s/q)$ increases in $q$ for $q<2$. At $s=2799871/10^6$ evaluate with $q_+$ and the log lower bound to get a negative value. At $s=2799872/10^6$ use $q_-$ and the upper bound to get a positive value. This locates $s_\dagger$, since the function increases in $s>2$. The bounds give $A_\dagger<A_+=161363/10^5$, $C_\dagger=2T/(A_\dagger-a_*)>C_-=5057/1000$ and $4a_*/(2+a_*)>A_+$.

For $s\ge2$, the derivative in $q$ of $J_q(s)/(A-q)$ has the sign of $s\log(s/q)-A(s/q-1)$. It is positive by $\log y\ge2(y-1)/(y+1)$ and $2sq/(s+q)\ge4a_*/(2+a_*)>A$. For any small $\epsilon>0$, the cusp gives $1-\epsilon\le m'/\kappa\le1+\epsilon$ up to $(23/2)\tau$. Choose $e<1-\epsilon$ close enough to one, and the cycle close enough to the sharp launch, that $eG/((1+\epsilon)(A-a_*))>C_\dagger$. Then $(e\kappa/\beta)J_q(s)$ exceeds $C_\dagger J_{a_*}(s)$ by a uniform positive margin on $[2,13/4]$. In this interval $K_*(s)=(2+T)s+6$ by the overlap formula below. The minimum of $J_{a_*}(s)/(s-2)$ is at $s_\dagger$ and equals $(s_\dagger-a_*)/2$, so $C_\dagger J_{a_*}$ bounds $\mathcal L_*-K_*$ above there.

For $13/4\le s\le23/2$ use $(e\kappa/\beta)J_q(s)\ge C_- J_d(s)$ since $a_*<d$. Each row uses a strict log lower bound $L<\log(r/d)$ from the 24-term sum. Subtract the bracket upper bound of $(5+2T)j/4-2T-K_*(j/4)$ from the tangent lower bound $C_-((j/4)L-r+d)$. The last column gives the minimum over the indicated integers $j$.

| Tangency point $r$ | Log lower bound | Grid indices $j$ | Minimum bracket gap |
|---:|---:|:---|---:|
| $371/100$ | $99676/10^5$ | $13$–$17$ | $11142277/500000000$ |
| $97/20$ | $126471/10^5$ | $17$–$26$ | $187342727/10^{10}$ |
| $163/25$ | $156061/10^5$ | $26$–$46$ | $328099554391/250000000000$ |

Affine interpolation of the strict margins and convexity give the comparison between the grid lags. The same log sum gives $\log((23/2)/d)>2128/1000$, so at $23/2$ the value and slope of $C_-J_d$ exceed those of the limiting $\mathcal L_*$ and still do for nearby guarded cycles. Its slope increases thereafter, so $F=0$ from that lag onward. For $s\le2$ use $\mathcal L\le K$. Together these comparisons give $0\le F\le K$ everywhere.

On the curved positive branch, $v''=(-m'+e\kappa)/x<0$ and the positive part gives downward jumps of $v'$ at clipping points. The derivative of the perturbation is uniformly bounded, so the divergence of $u'$ at zero preserves increase on the support for small $\tau$. At $x_0=q\tau$, the slope is $r_v=u'(x_0)-\beta(S+G)$ and the intercept is $m(x_0)+\beta\tau G=\delta$, since $J_q(q)=J'_q(q)=0$.

Let $\nu$ be the Stieltjes measure of the decrease of $v'_+$ on $(x_0,H)$, with additional mass $v'(H-)$ at $H$. Its total mass is $r_v$. For single-gate deficit $D_0>1/2$, give the fair-block law of width $w$ probability mass $(2w/D_0)\nu(dw)$. At width $w$, the deficit is $(D_0/2)\min(x/w,1)$ and the gate rate is $1/(2w)$. The mixture deficit $V(x)=\int\min(x,w)\nu(dw)$ equals $r_vx$ up to $x_0$ and $v(x)-\delta$ afterward, since its right derivative there is $v'_+$. This accounts for atoms at derivative jumps. The active probability is $2V(H)/D_0\le4u(H)<1$, the count rate is $r_v/D_0$, and the angular rate is $\arccos(1-D_0)r_v/D_0$.

The cycle probabilities sum to $O(\tau)$ because $\beta$ is uniformly bounded. They fit in the remaining constant-path mass and all widths exceed $\tau$. The signed error equals $v-V-\beta\tau(K-F)$ with $0\le v-V\le\delta$. Before contact, $F=(\mathcal L)_+$, so $K-F=0$ on $[1,q]$ and on $[0,1]$ it equals $\min(Ss,G(1-s))\le G$. The early error is therefore at least $-\rho_q\tau>-\delta$. After contact $v-V=\delta$. The strict rational inequality and the increase of $(a-q_-)/a$ give $\beta\tau\sup K<2\delta$ uniformly for $a\le A$, taking the cusp error and launch error sufficiently small. The comparison is $(A_+-q_-)(16303/1000)/(2T_-)<2A_+$.

Thus $F\le K$ gives the upper tolerance and the contact split gives the lower tolerance. The two branches together contribute count and angular rates $6\beta$ and $\beta(PS+E_0)$ since $\sum_i p_i=1$. Let the one-gate deficit increase to one, then send the cycle to the sharp limit at fixed $\tau$. Using $\beta=\rho_q/G$, the total rates tend to $u'(b\tau)+c\rho_b$ and $P(u'(b\tau)-\rho_b/a_*)$. These are the two curvature-integral budgets. The single-gate law covers $b=a$ and the rectangle at $a=a_*$.

For fixed $a,b$ and $\tau$ tending to zero, the curvature weight $-\tau u''(s\tau)$ tends uniformly to $\kappa/s$. The two integrals therefore tend to $\kappa[\log(a/b)+c(a-b)]$ and $P\kappa[(a-b)/a_*-\log(a/b)]$, respectively.

At the least-length contact $b=a_*$ the threshold $A_\dagger$ is sharp for the following class. Retiming the same six-gate word gives gaps $(1,w_1,1,1,w_2,1)\tau$ with $w_i\ge1$ and $M=4+w_1+w_2$. The gap pair can have an arbitrary joint law in the scaled deficit, with branch masses weighted by $M\beta\tau$ and $q\to a_*$. The common concave width deficit $V$ has the tangent of $u(x)-\beta\tau\mathcal L(x/\tau)-\delta$ at $q\tau$. For $0\le s\le3$ the limiting scaled loss of each retimed word is

$$
K_*(s)=5s+2T(s-1)_+-(3+T)(s-2)_+
 -2\sum_{i=1}^2(s-w_i)_+-T\sum_{i=1}^2(s-w_i-1)_+ .
$$

Indeed the jumps of $U$ around the period are $X,Y,-Y,-X,Z,-Z$ with $X=A-C$, $Y=B-A$, $Z=D-C$. Their squared norms are $4,8,8$ and $X\cdot Y=2T$, $X\cdot Z=-2T$, $Y\cdot Z=6+2T$. Twice integrating the periodic correlation defining $K=M-\frac14\int_0^M U(t)\cdot U(t+s)\,dt$ by parts makes each slope jump the corresponding sum of ordered jump dot products divided by four. At zero the squared norms sum to $40$, so evenness gives initial slope five. One-gap contributions give $2T$ at lag one and $-2$ at each $w_i$. Two-gap contributions give $-(3+T)$ at two and $-T$ at each $w_i+1$. Three or more gaps have separation at least three and contribute zero through that lag. This also gives $K_*=(2+T)s+6$ through $s=13/4$ for the two recovery periods when $s\ge2$, since any separation of three or more gaps in those periods includes a long gap, and both long gaps are at least $13/4$.

For $2\le s\le3$ the formula bounds the loss above by $(2+T)s+6$. Convergence to the limiting formula is uniform in $(w_1,w_2)$ at fixed $s$. The start phases crossing a gate occupy length at most $6s$ and the maximum difference of normalized state-pair deficits tends to zero. Hence the envelope survives averaging over laws that vary with $\tau$. At $s\tau$ the upper tolerance requires $V\ge u-\delta-\beta\tau K$, while concavity bounds $V$ above by its prescribed tangent. If $a\to A_{\mathrm{lim}}$ then $\beta/\kappa\to(A_{\mathrm{lim}}-a_*)/(2T)$. Dividing the unperturbed tangent excess by $\kappa\tau$ gives the limit $J_{a_*}(s)$ by integrating the cusp curvature. Therefore

$$
A_{\mathrm{lim}}\le a_*+\frac{2T J_{a_*}(s)}{(3+T)(s-2)},\qquad 2<s\le3 .
$$

The derivative numerator of $J_{a_*}(s)/(s-2)$ is $s-a_*-2\log(s/a_*)$, so its minimizing lag is $s_\dagger$. Thus $A_{\mathrm{lim}}\le A_\dagger$. The two-period construction realizes every fixed range below this supremum.

The two-period construction also separates the achievable budget from the restriction to one fixed symmetric timing. Consider the least-length point $b=a_*$ with gaps $(1,w,1,1,w,1)\tau$ for fixed $w\ge1$. Set $M=2(w+2)$, $\gamma=M\rho_q/G$, and $\ell=\mathcal L/M$. Assume the concave width deficit $V$ has the prescribed tangent of $u(x)-\gamma\tau\ell(x/\tau)-\delta$ at $q\tau$ with $q\to a_*$. If $a\to A>a_*$ as $\tau\downarrow0$, the cusp gives $\delta/(\kappa\tau)\to A$ and $\gamma/(M\kappa)\to(A-a_*)/(2T)$. Tolerance in this class requires $A<1601/1000$.

At $s=w+2$, the half-period shift pairs states with their $R$ reflections. The limiting $Mk(s)$ is $(2+T)w+2$, so $M(\ell-k)$ tends to $(3+T)s+2$. The tangent bounds $V(s\tau)$ above, and the upper tolerance requires $V(s\tau)\ge u(s\tau)-\delta-\gamma\tau k(s)$. By integrating the cusp curvature between $q\tau$ and $s\tau$, the tangent excess divided by $\kappa\tau$ tends to $J_{a_*}(s)$. Thus $A\le a_*+2T J_{a_*}(s)/((3+T)s+2)$. The quotient increases in $s$ because the numerator of its derivative is $2\log(s/a_*)+(3+T)(s-a_*)>0$. For $w\le17/4$ use $s=25/4$.

For $w\ge17/4$, use the two exact period zeros at $nM\tau,(n+1)M\tau$. There $V\ge u-\delta$, so concavity gives $V\ge\operatorname{chord}(u)-\delta$ between them. The lower tolerance then requires $\gamma\tau k(w)\le 2\delta+u-\operatorname{chord}(u)$ at $(nM+w)\tau$. The chord error is bounded by $(M\tau)^2\operatorname{ess\,sup}(-u'')/8\le\kappa\tau M/(8n)+O(\tau^2)$, by comparison with the quadratic of constant curvature $-\operatorname{ess\,sup}(-u'')$. Send $\tau$ to zero at fixed $n$, then $n$ to infinity. Shifting one half of the limiting cycle by $w$ gives consecutive dot products $0,0,-2-2T,-2T,-2-2T$ over lengths $1,1,1,w-2,1$. Hence $Mk(w)$ tends to $(2+T)w+6$, and the required inequality gives $A\le a_*+4a_*T/((2+T)w+6-4T)$. The right side decreases in $w$. For the rational comparison let $s=25/4$, $q_0=1369248/10^6$, $z=(s-q_0)/(s+q_0)$ and $q_+=6T_-/(6T_--1)$. The first 24 terms of the log series plus $2z^{49}/(49(1-z^2))$ give an upper bound $U$ for $\log(s/q_0)$. The respective two bounds are below $q_++2T_+(sU-s+q_0)/((3+T_-)s+2)$ and $q_++4q_+T_+/((2+T_-)(17/4)+6-4T_+)$. Both rational expressions are below $1601/1000<129/80$.

### A positive saving requires an increase in gate rate

Let $n$ be the actual gate rate, $j=n-r_\delta\ge0$, and $c_\delta=r_\delta-(u(3\eta)-\delta)/(3\eta)$. For $\tau\le\eta$ and $3\eta\le H$,
$$
Pr_\delta-L\le P(\eta/\tau-1)j+3\sqrt3\,P\sqrt{j(j+c_\delta)}.
$$
Put $z_i=P-\theta_i$. In an $\eta$ window with gate count $J$ and endpoint deficit $D$, one has $\sum z_i^2\le3P^2(J-D)$. For one gate use $z_i\le P\cos\theta_i$. For two use $J-D\ge1-\cos(z_1+z_2)\ge2(z_1+z_2)^2/\pi^2$ by spherical distance. For at least three use $J\le3(J-D)$. Accuracy therefore bounds the squared shortfall rate by $3P^2j$. Any gate with a neighbor within $\eta$ on both sides forces $J\ge3$ whenever it lies in the middle third of a $3\eta$ window. Such gates have rate at most $9(j+c_\delta)$, so Cauchy–Schwarz gives the square-root term. For each other gate choose a vacant side within $\eta$. If the left side is vacant, then the gate is alone when placed in the last $\tau$ of an $\eta$ window. Use the first $\tau$ when the right side is vacant. These placements are disjoint for distinct gates, giving a remaining shortfall rate at most $P(\eta/\tau)j$. The total shortfall rate is $Pn-L$, which proves the estimate. Since $c_\delta\to\kappa(\log 3-2/3)$ and $\eta/\tau\to B/\kappa$, an $o(1)$ excess gate rate forces the positive saving to vanish.
