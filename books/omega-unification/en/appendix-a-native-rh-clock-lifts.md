# Exact native clock lifts at fixed endpoints

The limiting native clock configurations have different relations to the endpoint height. This appendix determines which shapes extend to exact body-metric right joins and the exact full-span reset clock. [Finite-station constraints](appendix-a-native-rh-finite-stations.md)

## Terminal slack for the nondegenerate native clock limit {#ou-rh-thin-native-nondegenerate-lift}

The sole nondegenerate real orbit from the saturated chart has an exact lift to body-metric double-right routes at the prescribed signed endpoints and exact full-span clock when the normalized terminal slack exceeds a second threshold. If that slack tends to a finite number $L$, the threshold lies in $(43.92100,43.92101)$. Below it no route converges to the nondegenerate orbit. Above it the representative chart gives two solutions for every sufficiently short span. The lifts also exist for logarithmically growing slack. They have total body length asymptotic to the nondegenerate normalized length $1.15263\ldots\,\alpha$.

Use the representative $A,B,C$ identified by the real quintic chart. Put $u=(x,y,1)$, let $t_i=(A_i-I)u/|(C-I)u|$ for $A_i=I,A,B,C$, and write $n=t_3$, $v_i=t_i\cdot n$, and $t_i^\perp=t_i-v_i n$. Let $\epsilon=\sqrt{2(1-c)}$. The signed native normals have common real part chosen for unit norm, with imaginary parts $\epsilon A_i u/|(C-I)u|$. Their direct overlap is exactly $c$, and the normal overlap on any pair is exactly $1-\epsilon^2|t_i-t_j|^2/2$.

Let $S,T$ be the unit endpoint sum and difference, respectively. If the perpendicular height-axis component has length $\xi$, its coordinates on $S,T$ are $\epsilon\sqrt{1-\xi^2}/2$ and $\sqrt{1-\epsilon^2/4}\sqrt{1-\xi^2}$. Choose an endpoint-perpendicular orthonormal frame whose imaginary part tends to a frame of $n^\perp$. Describe the perpendicular height component as $\epsilon^2 M$ in that frame. The coefficient of $\epsilon^3$ in the $i$-th height is
$$
h_i=\epsilon v_i+\epsilon^3 B_i+O(\epsilon^5),\qquad
B_i=\tfrac18 v_i-\tfrac14|t_i|^2+M\cdot t_i^\perp.
$$
Indeed the endpoint-difference pairing of the $i$-th vertex equals $\epsilon(v_i-1/2)$. Its endpoint-sum pairing is the sum of its two endpoint overlaps divided by $2\sqrt{1-\epsilon^2/4}$. These identities give the constant part of $B_i$; the product with the perpendicular height-axis component gives its linear term. The estimates are local analytic expansions for bounded $M$.

Set $a_i=t_i-t_{i-1}$, $s_i=|a_i|^2$, and $w_i=v_i-v_{i-1}$. Consider the three residuals consisting of the full clock product minus $c$ and the two body-angle numerators. Divide them by $\epsilon^2$. Their constant terms are the normalized leading clock and leading body polynomials from the preceding section. The coefficient of $\epsilon^2$ in the clock residual is $\sum_{i<j}s_i s_j/4$. Write $\gamma=R_*-1$ and $\gamma_2=\gamma+R_*/(2\mu)$. The coefficient in the residual at join $i$ is
$$
\frac{s_i s_{i+1}}4+
\gamma\bigl[w_i(B_{i+1}-B_i+s_{i+1}v_i/2)
            +w_{i+1}(B_i-B_{i-1}-s_i v_i/2)\bigr]
+\gamma_2 v_i^2w_iw_{i+1}.
$$
The first term expands the round cosine product. The remaining terms expand the two unnormalized height velocities and the even meridional correction factor, whose expansion is $\gamma+\gamma_2h^2+O(h^4)$.

At the leading root, let $J$ be the $3\times2$ Jacobian in $x,y$ of the normalized residuals, and let $N=J_1\times J_2$ be the cross product of its columns. Taking the dot product with $N$ kills any first-order change of the seed direction. Denote the resulting constant and linear terms in the coefficient above by $C_0$ and $B_0\cdot M$. The exact rational isolating interval for the quintic root and outward-rounded evaluation give
$$
1.65202\cdot10^{-5}<|N_3|<1.65203\cdot10^{-5},\quad
1.10613\cdot10^{-5}<C_0<1.10614\cdot10^{-5},\quad
2.01476\cdot10^{-6}<|B_0|<2.01478\cdot10^{-6}.
$$
The replay uses finer enclosures to put $8|C_0|/|B_0|$ in the stated interval.

The nonzero minor $N_3$ allows the clock and the first angle equation to solve analytically for $x,y$. In the remaining equation the perpendicular height-axis coordinates may first be treated as an independent vector $\eta$. After elimination the residual, scaled by the nonzero Jacobian minor, has expansion $\epsilon^2 C_0+B_0\cdot\eta+O((\epsilon^2+|\eta|)^2)$. The construction is analytic in $\epsilon^2,\eta$: the height divided by $\epsilon$, the angle numerators divided by $\epsilon^2$, and the endpoint frame pairings have even expansions in $\epsilon$. Substituting $\eta=\epsilon^2 M$ and dividing by $\epsilon^2$ leaves the line equation $C_0+B_0\cdot M=0$ with a remainder $O(\epsilon^2(1+|M|)^2)$, along with the corresponding derivative bounds. Since $\rho/\epsilon^2\to1/8$, normalized terminal slack $L$ gives a circle of radius $L(1+o(1))/8$ in $M$. A transverse line-circle intersection continues to an exact solution. Below the critical radius the line misses the circle by a positive distance. For $L=O(\ell)$ tending to infinity, parameterize the circle near each intersection by the coordinate parallel to $B_0$. The derivative of the remaining equation in this coordinate tends to $|B_0|$, and the residual remainder tends to zero uniformly. This again gives two exact nearby lifts. They exhaust this chart because any solution must have the same parallel coordinate to within $o(1)$. For bounded slack near the threshold, the solution curve has a unique nondegenerate local minimum of the squared radius, giving an analytic finite-span threshold with correction $O(\epsilon^2)$.

The height axis and the two signed endpoints in the constructed chart have the specified Gram entries, so one common orthogonal map registers all three. The leading nondegenerate shape stays acute at short spans. The induced body length follows from the positive chord lengths in the limiting waist metric.

## Native clock lifts with one dominant leg {#ou-rh-thin-native-single-leg-lift}

Keep the signed endpoints of the thin common profiles and let $L$ be the normalized terminal slack, with finite limit or logarithmic growth. Write $R_*=6+4\sqrt2$, $\gamma=R_*-1$, and $\gamma_2=\gamma+R_*/(2\mu)$. The one-dominant-leg native body-right clock limit has its long leg in the middle, and has an exact lift for terminal slack strictly above
$$
L_{\rm one}=2\sqrt2\left(\frac12+
                 \frac{\gamma_2/\gamma-1/2}{\gamma}\right)
           =2.24779868\ldots .
$$
Below this limiting threshold there are no such lifts. Above it the surviving representative gives two lifts, also for logarithmically growing slack. Both have body length $\alpha(1+o(1))$. Here the vertices are sampled from one signed word orbit of the 64 Ω-FRACTRAN gates, and the clock is evaluated on the three minor arcs between those samples. Executing a primitive-letter refinement with the same clock is a separate open constraint.

The finite leading reduction uses the same tetrahedral group as above. If the first two legs are small relative to the third, the three relative actions of the first cluster fix the limiting seed direction. They are the three rotations of a cyclic subgroup of order three. The first and second displacements form successive sides of an equilateral triangle and have normal pairing minus half their common squared norm. The body-right equation of the second and long third leg forces the second displacement's height component to be little-oh of its length. To see this, divide their body pairing by the product of the two lengths and use that the long leg approaches the vertical direction. The meridional coefficient is positive and the horizontal component of the long leg tends to zero. The first body pairing is then asymptotic to the negative normal pairing above. This rules out the two-small-first case. Reversal about the endpoint frame gives the same exclusion when the last two legs are small, because the limiting vertical axis changes sign and both limiting metric coefficients stay the same.

Suppose both outer legs are small. Then the first cumulative action $A$ and $K=B^{-1}C$ both fix the limiting seed axis. The body equations, at the scale of small times long displacement, force the two small chords to be perpendicular to $Bn-n$ at leading order, where $n$ is the leading seed axis. The two linear pairings on $n^\perp$ are $(Bn-n)^{\mathsf T}(A-I)$ and $(Bn-n)^{\mathsf T}(C-B)$. To see why the perpendicular component of the height axis gives no new leading term, note that it is $O(\alpha^2(1+\ell))=o(1)$. The leading vertical direction is therefore exactly the endpoint axis.

The replay enumerates these two linear forms over the signed tetrahedral actions. After coordinate relabeling $n$ has representative $(0,1,0)$ or $(1,1,1)$. The coordinate cases with $Bn=-n$ belong to the Klein four orbit excluded by the exact clock. The other eight coordinate cases all have rank two on $n^\perp$. Of the 36 diagonal cases, 24 have rank two and 12 have rank one. Coordinate permutations preserving $(1,1,1)$ split the rank-one cases into two classes of six. In both use $A(x,y,z)=(y,z,x)$ and write the seed as $t(1,1,1)+u(1,-2,1)+v(3,0,-3)$, where $u,v=o(t)$. In the first class take $B=\operatorname{diag}(-1,-1,1)$, $K=A$; in the second take $B(x,y,z)=(-y,-z,x)$, $K=A^{-1}$. Always $C=BK$.

Write $a,b,d$ for the native displacement chords. In the first class the combined cross pairing $a\cdot b+b\cdot d+a\cdot d$ is exactly $-18u^2-54v^2$. The full-clock residual differs from it by $O(t^2(u^2+v^2))$. This follows by multiplying the three overlaps $1-|a_i|^2/2$, since both outer chords are small. The exact clock excludes the whole first class.

In the second class the first and third chords have squared norm $s=18u^2+54v^2$, and $a\cdot b=b\cdot d$. The clock correction to the combined cross pairing is again $O(t^2(u^2+v^2))$, and the pairing is $24tv-18u^2+24uv-54v^2$. Fix the direct chord $\epsilon=\sqrt{2(1-c)}$ and put $r=\epsilon/(2\sqrt2)$. The direct chord is $(-2t-2u-6v,-2t+4u,0)$ in the imaginary chart. Thus the endpoint fixes $t=r(1+o(1))$. For $u/t\to0$, the clock solves $v=(3/4+o(1))u^2/t$. One can first determine $t$ by the direct chord, then solve the clock near $u=v=0$ in the chart $u/r,v/r$, by its nonzero derivative in $v/r$. The resulting function vanishes to order two in $u/r$. In particular $u=0$ gives both outer chords zero.

Let $h_B=A_h$ and $H-h_C=B_h$ be the two small height gains, and put $p=1-s/2$, $q=1-|b|^2/2$. The normal parts of the two angle equations agree, each asymptotic to $-s/2$ on the exact clock. In the two height corrections, set $A_h=(s/H)A_*$ and $B_h=(s/H)B_*$. Dividing by $s$ gives
$$
\gamma(A_h)\,p A_*[1-(B_h+q A_h)/H],\qquad
\gamma(H-B_h)[q-(q B_h+A_h)/H][H^2/2+pB_*].
$$
Here $\gamma(h)=\gamma+\gamma_2h^2+O(h^4)$. Both products must cancel the same normalized normal part. They solve analytically for $A_*,B_*$ near $1/(2\gamma)$, with nonzero separate height derivatives at the limit. Subtracting and using $q=1-H^2/2+o(H^2)$ gives
$$
A_*-B_*=
\frac{H^2}{2}\left(1+\frac{\gamma_2/\gamma-1/2}{\gamma}+o(1)\right).
$$
The terms involving $s/H^2=o(1)$ multiply either the difference $A_*-B_*$ or a factor of order $H^2$. This also shows that the difference is analytically divisible by $r^2$ in the scaled small-chord chart.

The actual chord difference $a-d=(0,0,12v)$ in imaginary coordinates gives $A_h-B_h=12v\,m_3$, where $m_3$ is the third imaginary coordinate of the height axis. Its endpoint-plane part is asymptotic to $Ht/2$. Let $V$ be the component along the endpoint-perpendicular projection of the third imaginary axis, divided by $\rho=\beta/\sqrt{1-c^2}$. The required height difference therefore forces $V=L_{\rm one}+o(1)$, since $\rho/r^2\to1$ and $H/r\to2\sqrt2$. This proves the exclusion below threshold.

For existence, let $U$ be the other perpendicular component, along the direction tending to $(-1,1,0)/\sqrt2$, with both components normalized by $\rho$. The actual first height gain has leading equation
$$
9(3\gamma-1)\,u/r^3+12\gamma U=0
$$
after comparison with the required $A_h$. Indeed $a\cdot D\sim3s/2$ and the corresponding perpendicular pairing is $3\sqrt2\,\rho Uu$ to first order. Both sides of the exact first-height equation can be divided by $u$, and both sides of the height-difference equation by $v$. These quotients extend analytically after the clock solution and the $u/r^3$ scaling. The leading second equation is $V=L_{\rm one}$ with derivative one. On a circle $U^2+V^2=L^2>L_{\rm one}^2$, there are two transverse intersections, both with $U\ne0$. The two equations therefore give two exact branches with $u\ne0$. For growing slack use $V$ as circle coordinate, with $U=\pm\sqrt{L^2-V^2}$ and $u/r^3=O(1+L)$. The expansions after the stated divisions have first-derivative errors bounded by a positive power of $r$ times a polynomial in $1+L$, since the functions are analytic before scaling and $\rho/r^2=1+O(r^2)$. Thus the two transverse solutions persist and exhaust the small-outer-leg lifts in that representative chart. The same reasoning exhausts every sequence away from the limiting threshold because the required $V$ has only the stated limit and the first-height equation determines $u/r^3$. The signed endpoints and height axis are registered by their exact Gram entries.

The three limiting length classes give a classification away from the thresholds. In a middle-collapse limit with two nonzero outer chords, the middle relative action fixes the limiting seed axis. The diagonal-axis orbit has only equidistant distinct vertices, which cannot satisfy the leading two-chord clock. On a coordinate-axis orbit, squared distances are $2r_0^2$ or $4r_0^2$, where $r_0>0$ is the leading seed radius. The clock forces the two outer squared distances to equal $2r_0^2$ each and the direct squared distance to equal $4r_0^2$. Thus the endpoints are opposite and the middle direction perpendicular. The leading heights are the prescribed thin heights, so the terminal-slack criterion of the first configuration applies. Along with the saturated nondegenerate calculation and the one-dominant-leg analysis, this covers all native routes in the stated endpoint regime.

In particular no native route exists when $L$ tends to a finite limit below $L_{\rm one}$. This includes the explicitly weighted RH profile with $L\to1/3$, even when both interior heights can vary. For $L_{\rm one}<L<L_{\rm crit}$ in the limit, only the one-dominant-leg class occurs. Its relative registered tangent rotation is $\alpha^2/2+o(\alpha^2)$, since its own leading loop area vanishes. Its proper time at fixed arrival exceeds the continuous repair's by $\alpha^2/(2R_*\mathcal T)+o(\alpha^2)$. Above $L_{\rm crit}$, the bounded-height-error branches attain the smaller proper-time gap previously derived. The nondegenerate chart enters above its separate threshold $43.92100\ldots$. These statements use strict comparisons at the limiting thresholds.

## Finite-span threshold for one dominant middle leg {#ou-rh-thin-native-single-leg-threshold}

Near the one-dominant-leg threshold, the smallest slack giving a strict route differs from the slack of the collapsed route at the same chart by a fourth-order term. Write $r=\sqrt{2(1-c)}/(2\sqrt2)$, and let $L_{\rm zero}(r)$ denote the slack at $u=0$ in the analytically extended equations. The least strict slack is
$$
L_{\min}(r)=L_{\rm zero}(r)-
  \frac{2\gamma^2 L_{\rm one}^3}{(3\gamma-1)^2}\,r^4+O(r^6).
$$
For all sufficiently small positive $r$, in a fixed neighborhood of $L_{\rm one}$, this chart has zero strict routes below $L_{\min}(r)$, one at $L_{\min}(r)$, two between $L_{\min}(r)$ and $L_{\rm zero}(r)$, one at $L_{\rm zero}(r)$, and two above $L_{\rm zero}(r)$. Throughout this neighborhood the other leading classes are excluded by their larger limiting thresholds.

Use the two exact, analytically divided height equations of the surviving diagonal chart. They solve for $u/r^3$ and $V$ as functions of $r,U$ near $r=U=0$. Indeed their limiting Jacobian in $u/r^3,V$ is diagonal with nonzero entries. In these height equations the first at $u=0$, after division by its chord parameter, is a nonzero constant times $U$ for fixed small $r$. The part of the first small chord linear in $u$ is entirely along the first perpendicular axis, while its projections onto the endpoint plane and the second perpendicular axis start at order $u^2$. Its required height from the normalized angle equation also starts at order $u^2$. Thus $u=0$ occurs precisely at $U=0$. The normalized $V$ there is positive and defines $L_{\rm zero}(r)$.

To see the shift of the minimum, put $q=u/r$, $p=v/r$ in the clock chart. At $r=0$ the direct endpoint equation gives $t/r=1+q/2+O(q^2)$, and the clock equation gives
$$
p=\tfrac34 q^2-\tfrac98 q^3+O(q^4).
$$
Consequently $s/v=24r(1+3q/2+O(q^2)+O(r^2))$. In the prescribed height difference write
$$
m_3=\frac{s}{12v H}(A_*-B_*).
$$
The quotient $(A_*-B_*)/H^2$ has no term linear in $q$ at $r=0$. The argument $s/H^2$ starts at order $q^2$. The common normal numerator divided by $s$ starts at $-1/2+O(q^2)$ at $r=0$, using the exact clock and the ratio $(a\cdot d)/s=1+O(q^2)$. Also the middle squared chord divided by $H^2$ starts at $1+O(q^2)$. These are the three shape-dependent arguments of the height equations at this order. The endpoint-plane contribution $m_S S_3$ is $Hr(1+3q/2+O(q^2)+O(r^2))/2$, since the transverse seed coordinate in that component is $t+u-3v$. The remaining axis projection has coefficient $1+O(r^2)$. Thus the normalized $V$ has derivative $3L_{\rm one}/2$ in $q$ at $r=q=0$. Dependence on $U,V$ through the endpoint height normalization enters at $O(r^4)$, since the squared slack is $\rho^2(U^2+V^2)=O(r^4)$.

Now $q=r^2(u/r^3)$ and the first solved height equation gives $\partial_U(u/r^3)=-4\gamma/[3(3\gamma-1)]+O(r^2)$. It follows that
$$
V(r,0)=L_{\rm one}+O(r^2),\qquad
\partial_U V(r,0)=-\frac{2\gamma L_{\rm one}}{3\gamma-1}r^2+O(r^4).
$$
The equations in these scaled variables are analytic and even in $r$. The squared slack function $U^2+V(r,U)^2$ is strictly convex near zero for small $r$, because its second derivative tends to two. Its minimum occurs at
$$
U_*(r)=\frac{2\gamma L_{\rm one}^2}{3\gamma-1}r^2+O(r^4)>0.
$$
The slack at that minimum is strictly less than $V(r,0)$. Taylor expansion of the squared slack at its minimum, followed by the square root, gives the displayed fourth-order loss. There is one double root at the minimum, and both roots above it are simple. The collapsed root $U=0$ is discarded only at $L_{\rm zero}(r)$. Compactness in the leading circle equation excludes other roots for slack in a sufficiently small fixed threshold neighborhood.
