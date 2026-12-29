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

## Least body-angle defect at the explicit RH heights {#ou-rh-thin-native-angle-relaxation}

Fix the signed endpoints and exact full-span reset clock of the explicit weighted thin RH profile. Write $x_0=\sqrt{(1-c)/2}$, where $c$ is the direct overlap. The outer source angle is asymptotic to $\sqrt2 x_0$, and the middle angle $\beta$ is asymptotic to $x_0^3$. The normalized terminal slack satisfies $L\to 1/3$, and $P=H(h_2-h_1)/\beta^2\to 2/3$. For the two forward joins of a positive acute three-leg native route, let $E$ be the larger absolute cosine in the inverse-Gauss body metric. The larger absolute angular error from $\pi/2$ is $\arcsin E$. The four vertices lie in one signed word orbit of the 64 Ω-FRACTRAN gates. The three legs are the minor arcs between the sampled vertices, and the product clock is evaluated on these arcs.

With free interior heights, $\inf E=0$ at each sufficiently short positive span. The infimum is unattained. With the four exact RH heights, the minimum exists and is
$$
\min E = \left(\frac{R_*-2}{3\sqrt{R_*+1}}+o(1)\right)x_0^2,
\qquad R_*=6+4\sqrt2 .
$$
This minimum has the same leading coefficient when expressed as the larger angular error in radians.

For the formula for $E$, write $Q_0,Q_1,Q_2,Q_3$ for the four unit normals, $h_i$ for their heights, and $p_i=Q_{i-1}\cdot Q_i$. At join $i$ for $i=1,2$, the numerator and denominator of the signed body cosine are
$$
\begin{aligned}
F_i &=p_i p_{i+1}-Q_{i-1}\cdot Q_{i+1}
        +\gamma(h_i)(p_i h_i-h_{i-1})(h_{i+1}-p_{i+1}h_i),\\
D_i &=\sqrt{1-p_i^2+\gamma(h_i)(p_i h_i-h_{i-1})^2}\,
      \sqrt{1-p_{i+1}^2+\gamma(h_i)(h_{i+1}-p_{i+1}h_i)^2}.
\end{aligned}
$$
Here $\gamma(h)$ is the smooth meridional correction of the waist metric, with $\gamma(0)=\gamma=R_*-1$. These expressions are the metric pairing and the product of metric speeds of $p_i Q_i-Q_{i-1}$ and $Q_{i+1}-p_{i+1}Q_i$, divided by the same angular metric coefficient.

### Free heights and collapse of the outer legs

Use the second diagonal rank-one chart of the one-dominant-leg analysis. Write $r=x_0/\sqrt2$ and let the seed have imaginary coordinates $(t+u+3v,t-2u,t+u-3v)$. Its first relative action is $A(x,y,z)=(y,z,x)$, its second is $B(x,y,z)=(-y,-z,x)$, and its last is $BA^{-1}$. The fixed endpoint chord is $2\sqrt2 r$. At each small positive $r$, the exact endpoint and clock equations solve analytically for $t,v$ near $t=r,u=v=0$. The endpoint determines $t$ by a square root and the clock has nonzero $v$ derivative at the collapsed point. The clock solution has $v=O_r(u^2)$ since its first derivative in $u$ vanishes there. The two exact outer squared chord lengths are $s=18u^2+54v^2$.

Use the orthonormal endpoint-perpendicular frame whose first axis lies in the first two imaginary coordinates and whose second axis is the normalized projection of the third imaginary axis. Write the height axis in that frame as $\rho(U,V)$ off the endpoint plane, with $\rho=\beta/\sqrt{1-c^2}$ and $U^2+V^2=L^2$. Choose $U=0$. At $u=0$ the first derivatives of both outer chords are proportional to $(1,-1,0)$ in imaginary coordinates. They are perpendicular to the endpoint plane, the second perpendicular axis, and the limiting middle chord. Their body pairings with the middle leg therefore vanish at first order. For $u\ne0$ small, both $F_i$ are $O_r(u^2)$ and both $D_i\asymp_r |u|$. The normals stay distinct with strictly positive acute leg angles. The height axis and the two signed endpoints have the required Gram entries and admit a common orthogonal registration. This constructs $E\to0$ with exact full clock. The strict double-right exclusion at $L\to1/3$ proves nonattainment. Along this sequence the middle arc tends to the direct minor arc and the outer arcs tend to constant paths, so the signed closed Spin tends to the identity. The body length tends to the length of the direct inverse-Gauss arc. The angle infimum alone therefore permits a collapse of the loop observable.

A scale-dependent minimum within this chart quantifies the degeneration. Prescribe $u\ne0$ with $u=o(r^3)$ as $r\to0$, and keep the exact endpoint, clock and slack. Minimizing over registrations in this chart gives
$$
\min E=\left(\frac{\gamma}{4\sqrt{R_*}}\left(L_{\rm one}-\frac13\right)+o(1)\right)\sqrt{s}\,r,
$$
where $L_{\rm one}=2.24779868\ldots$ is the one-dominant-leg double-right threshold. To check this coefficient, put $A_*=Hh_1/s$, $B_*=H(H-h_2)/s$. Treat $A_*,B_*$ provisionally as independent. The equations $F_i/s=0$ have a local solution $A_*^0,B_*^0\to 1/(2\gamma)$ as in the one-dominant-leg calculation. To compute their required difference, let $p$ be the common outer overlap, $q$ the middle overlap, $N$ the common normal numerator divided by $s$, and $\tau=s/H^2$. The two exact residuals $F_i/s$ are
$$
\begin{aligned}
N+\gamma(h_1)p A_*[1-\tau(B_*+q A_*)],\
N+\gamma(h_2)[q-\tau(q B_*+A_*)][H^2/2+p B_*].
\end{aligned}
$$
The equality of the two normal numerators follows from the equal outer overlaps and $a\cdot b=b\cdot d$ for the three chord vectors. The Jacobian tends to $\gamma I$. Here $\tau=o(H^2)$, $p=1+o(H^2)$, $q=1-H^2/2+o(H^2)$ and $\gamma(h_2)=\gamma+\gamma_2 H^2+o(H^2)$, where $\gamma_2$ is the quadratic waist coefficient. Subtracting at the independent zero removes $N$. It gives $(A_*^0-B_*^0)/H^2\to 1/2+(\gamma_2/\gamma-1/2)/(2\gamma)=1/4+L_{\rm one}/(4\sqrt2)$. For an actual registration the difference is $12v Hm_3/s$, with $m_3$ the third imaginary coordinate of the height axis. Here $v/s\sim1/(24r)$, $H\sim2\sqrt2r$, and $m_3=Hr/2+\rho V+o(r^2)$ with $\rho\sim r^2$. Hence the actual difference divided by $H^2$ is $1/4+V/(4\sqrt2)+o(1)$.

The choice $U=(u/r^3)W$ makes both scaled height gains regular near zero. Their common limit is $3/2+2W/3$. Indeed the first chord $a$ satisfies $a\cdot(Q_3-Q_0)=3s/2+o(s)$, giving the $3/2$ from the endpoint-plane component. Its first perpendicular projection is $3\sqrt2 u(1+o(1))$, giving $2W/3$, and its other perpendicular projection is $O(u^2/r)$. The actual difference $A_*-B_*$ is $O(H^2)$ uniformly for bounded $W$. These expansions have the same convergence for derivatives in $W$: the height readout is linear in $U,V$, and $V=\pm\sqrt{L^2-(u/r^3)^2 W^2}$ has derivative tending to zero on bounded $W$. Substitution into the exact products gives the limiting sum $-1+2\gamma(3/2+2W/3)$, with nonzero derivative. Thus on each sign of $V$ the sum $F_1+F_2$ can be set to zero, with both height gains positive. The denominator at each join is $\sqrt{s}\sqrt{R_*}H(1+o(1))$. More generally any competitor with $E=O(\sqrt{s}r)$ has $F_i/s=O(r^2)$ because $D_i=O(\sqrt{s}r)$. The exact products force $A_*,B_*=O(1)$ there, since each long-leg slope divided by $H$ tends to one. The two scaled height gains consequently differ from their provisional double-right values by $O(r^2)$. The linear pairing of the first chord with the perpendicular height axis then forces $U=O(u/r^3)$, so $V\to\pm 1/3$. The difference of the two scaled numerators is
$$
(F_1-F_2)/s=\frac{\gamma H^2}{4\sqrt2}(V-L_{\rm one})+o(H^2).
$$
This follows by linearizing at $A_*^0,B_*^0$ using the limiting diagonal Jacobian on the $O(r^2)$ increments. The maximum absolute cosine is at least $|F_1-F_2|/(D_1+D_2)$. Its smaller leading coefficient is at $V\to1/3$, and the sum-zero choice attains it. This estimate is for the stated positive outer-leg scale within the diagonal chart.

### Four prescribed heights

The explicit profile has three positive height increments at short span. At fixed span each chord therefore has a positive lower bound given by its height increment. The exact product $p_1p_2p_3=c$ and acuteness give $p_i\ge c>0$. The feasible set is compact, since there are finitely many ordered relative signed actions, the unit seed and the orthogonal registration live in compact sets, and the product and height equalities are closed. In particular $h_1$ and $H-h_2$ are both asymptotic to $x_0$, so these heights force both outer chords to be at least $(1+o(1))x_0$. This rules out the two-outer-collapse chart. The native source belongs to this set. Its two body cosines are $O(\beta/x_0)$ since the source has exact normal right joins and its height corrections are $O(\beta^2)$. It suffices to consider competitors with $E=O(\beta/x_0)$ for the lower bound.

The leading tangent argument for the exact-height obstruction requires only $E=o(1)$. On the outer scale the middle height increment vanishes, so if the three leading horizontal displacements are $a,b,d$, then $a\cdot b=b\cdot d=0$ and $a+b+d=0$. Thus $b=0$. The clock makes both outer angles equivalent to the source outer angle. The finite tetrahedral reduction gives the same two configurations, with seed coordinates $x\asymp x_0$, $\delta^2=y^2+z^2=o(x^2)$, and middle overlap $1-2\delta^2$. In both charts $Q_0\cdot(Q_2-Q_1)=-2y(x+z)$. The endpoint-difference pairing with $Q_2-Q_1$ is $4y(x+z)$ in the first chart and $4xy$ in the second. Inserting these identities in the endpoint-plane projection $H(Q_3-cQ_0)/(1-c^2)$ shows that its height readout is $y(2+o(1))$. The perpendicular height projection has norm $O(x^2)$, so its contribution is $O(x^2\delta)$. Since the target height increment is $O(x^5)$, both charts satisfy $y=O(x^5+x^2\delta)$.

In the second configuration the clock expands as $x^4+2xy-4y^2-2z^2+o(x^4)=0$. The height estimate gives $y=o(x^3)$ and $xy=o(x^4)$, so $\delta^2\sim x^4/2$. The sum of the two angle numerators is $-4\delta^2(1+o(1))$. Indeed its normal part is $-2(p_1+p_3)\delta^2+4xy$ and its height correction is $O(\beta^2+x^2\delta^2)$. Since $D_i=O(x\delta)$, the resulting $E$ is bounded below by a positive multiple of $x$, excluding this configuration at the candidate scale.

In the first configuration the clock expands as $x^4+2x(y+z)+2yz-2y^2-4z^2+o(x^4)=0$. If $\delta/x^3$ were unbounded, the stronger height estimate would give $y=o(\delta)$, and $2xz$ would dominate all other terms. Hence $\delta=O(x^3)$, $y=O(x^5)$, and $z=-x^3/2+o(x^3)$. The endpoint equation gives $x/x_0\to1$. In the endpoint frame of this chart let $(U,V)$ denote the scaled perpendicular components of the height axis with $V$ oriented by the middle chord. With $A_0=4xy/\beta^2$ the exact height formula gives
$$
P=A_0+V+o(1),\qquad U^2+V^2=L^2 .
$$
The reflection that negates the last two seed coordinates exchanges $Q_0$ with $Q_3$ and $Q_1$ with $Q_2$. It preserves all overlaps, so the two normal numerators agree exactly. Their sum is $(A_0-1+o(1))\beta^2$ by the outer overlaps and the middle chord identity. Each metric correction is $(\gamma P/2+o(1))\beta^2$ because the prescribed outer height slopes are asymptotic to $H/2$ and the middle slopes to $h_2-h_1$. The corresponding denominators are $(\sqrt{R_*+1}+o(1))x_0\beta$. Each numerator thus has leading coefficient $(R_*P-1-V)/2$ in units of $\beta^2$. This number stays positive and is minimized asymptotically at $V=1/3$. It gives the lower bound.

For attainment in the limit, choose the $V>0$ orientation. Set $y=A_0\beta^2/(4x_0)$, $x=\sqrt{x_0^2-y^2}$, $z=x_0^3 Z/2$ and $w=\sqrt{1-x_0^2-z^2}$. This fixes the endpoint overlap and seed norm exactly. The clock polynomial is $p^2v-c$, where $p=1-x_0^2-z^2+x(y+z)+yz$ and $v=1-2(y^2+z^2)$. Dividing by $x_0^4$ gives $1+Z+O(x_0^2)$ with first derivatives on a fixed bounded neighborhood of $A_0=1/3,Z=-1$. This follows by inserting the scaled coordinates and expanding the square root for $x/x_0$ at one. The nonzero $Z$ derivative gives a uniform local clock solution with $Z=-1+O(x_0^2)$ and $\partial_{A_0} Z=O(x_0^2)$. The scaled seed parameter differs from $4xy/\beta^2$ by $O(x_0^2)$ in this chart. Set $V=\sqrt{L^2-U^2}$ near $U=0$. The two scaled height readouts
$$
\left(\frac{h_1+h_2-H}{\beta},\frac{H(h_2-h_1)}{\beta^2}\right)
$$
converge with first derivatives to $(U,A_0+\sqrt{1/9-U^2})$. In the midpoint readout the endpoint-plane contribution after subtracting $H$ is $H z(x-z)/(w^2+z^2)$, which is $O(x_0^2\beta)$. Its radial contribution, divided by $\beta$, has coefficient $2w(x-z)/[\sqrt{1-c^2}\sqrt{w^2+z^2}]\to1$. The exact increment is $H y(x+z)/x_0^2+2\rho V(y^2-xz)/x_0$. Multiplying by $H/\beta^2$ yields coefficients of $A_0,V$ tending to one. Every coefficient has a bounded analytic expression after inserting $y,z$ and treating $\beta/x_0^3,L$ as external parameters. The displayed clock bounds give these same limits for derivatives in $A_0,U$. At $(U,A_0)=(0,1/3)$ this map has nonsingular Jacobian. The source readouts converge to $(0,2/3)$, since its $V$ tends to $-1/3$ and its slack tends to $1/3$. The implicit function theorem gives exact matching heights with $V\to1/3$. Substitution into the normalized angles proves the upper bound with the same coefficient.

### Free heights with both outer angles at the source scale

The first thin word configuration also gives a sharp local minimum when the heights are free. In its middle-collapse neighborhood, keep $L\to1/3$ and the exact clock and signed endpoints. Among sequences converging to the leading shape of this word configuration, the smallest leading defect is
$$
\left(\frac{R_*-1}{2\sqrt{R_*+1}}
\left[1-\frac{\max_{U^2+V^2=1/9}(1-U/2)(1+V)}{R_*}\right]+o(1)\right)x_0\beta .
$$
The coefficient is $1.31836059\ldots$. These routes retain a middle chord asymptotic to $\beta$ and two outer angles asymptotic to the source outer angle. Their signed closed transport therefore retains the leading rotation at scale $\alpha^2$ from the first waypoint triangle. The statement gives the optimum in the specified configuration.

For the lower bound it suffices to consider $E=O(x_0\beta)$, as the construction below attains that order. In the first configuration put $\delta^2=y^2+z^2=o(x^2)$, $x\sim x_0$. Its exact normalized speeds are $D_i=O(x\delta)$, so $F_1+F_2=O(x^5\delta)$. The angle-sum estimate from the terminal-slack calculation still gives $x|y|=O(\delta^2+x^3\delta)$, since the added $O(x^5\delta)$ term is absorbed by $O(x^3\delta)$. If $\delta/x^3$ were unbounded this would give $y=o(\delta)$ and leave the sole leading clock term $2xz$, a contradiction. Now $\delta=O(x^3)$, $y=O(x^5)$ and $z\sim-x^3/2$. In particular $A_0=4xy/\beta^2$ stays bounded. Write $P'=H(h_2-h_1)/\beta^2$, with the heights of the native competitor. The exact height formulas and the two scaled numerator identities give
$$
P'=A_0+V+o(1),\qquad
(F_1+F_2)/\beta^2=R_* A_0+(R_*-1)V-1+o(1),
$$
and
$$
(F_1-F_2)/[(R_*-1)x_0^2\beta^2]=1-(1-U/2)P'+o(1).
$$
These are the sum and difference expansions used to count the thin body-right lifts. The assumed defect scale gives $P'=(1+V)/R_*+o(1)$. Divide the absolute numerator difference by $D_1+D_2\sim2\sqrt{R_*+1}x_0\beta$. Since $(1-U/2)(1+V)\le(7/6)(4/3)<R_*$ on the limiting circle, the difference has positive leading sign throughout it. This yields the lower bound in the formula above.

For the upper bound choose the limiting maximizing $(U,V)$ and realize its direction at the exact slack. First solve the exact clock for the scaled $z$ coordinate. The normalized numerator sum depends with limiting derivative $R_*>0$ on $A_0$, so it can be set to zero at each small span. The scaled difference and the two equivalent speeds give precisely the coefficient above. The maximizer has $U<0$ and $V>0$ since the two factors are positive and favor those signs. Write $U=-\sqrt{1/9-V^2}$. The unique interior maximum satisfies $V(1+V)=\sqrt{1/9-V^2}\,(2+\sqrt{1/9-V^2})$ for $0<V<1/3$, because the left side increases strictly and the right side decreases strictly. This gives $(U,V)=(-0.17001097\ldots,0.28671829\ldots)$.

### The axial Spin gap for vanishing angle errors

Let $\Psi$ be the relative closed tangent rotation angle from the continuous double-right repair in the same registered frame, with the same minor return arc. Allow free native interior heights. For any sequence at the explicit RH endpoints and exact clock with $E\to0$,
$$
\liminf\frac{\Psi}{\alpha\beta}\ \,\ge\,\ \frac{k(2/3)-1}{2\sqrt2}.
$$
In particular, matching the continuous repair to $o(\alpha\beta)$ requires a defect bounded away from zero.

To prove the inequality, take any subsequence where $\Psi=O(\alpha\beta)$. The leading argument for the unrestricted registered Spin obstruction uses the homogeneous waist body pairings, which also vanish when $E\to0$. Indeed each product of speeds is $O(\alpha^2)$ by the clock and bounded waist coefficients. Thus the route with this leading transport must have a collapsed middle chord at the outer scale and both outer angles equivalent to $\alpha$. The signed actions reduce to the same two word configurations. Use $x\sim x_0$ and $\delta^2=y^2+z^2=o(x^2)$. The sum of the normalized-angle numerators is $o(x\delta)$ because $D_i=O(x\delta)$. The body sum estimate with $L$ bounded gives
$$
4R_*xy-4\delta^2+o(x|y|+\delta^2)+O(x^3\delta)=o(x\delta).
$$
In both configurations this forces $y=o(\delta)$, since $\delta=o(x)$. In the first configuration the exact clock now forces $\delta=O(x^3)$ by dominance of $2xz$ if $\delta/x^3$ is unbounded. It then gives $z\sim-x^3/2$.

For the second configuration the determinant of the four signed normals is $-4wz(x-y)(x+y)$ in the common-real-part chart. Its registered absolute value is unchanged. By the exact axial Spin formula, the absolute axial coordinate of the small positive-scalar lift is asymptotic to the absolute determinant divided by $4\sqrt{1-c^2}$. The continuous axial coordinate is of order $\alpha\beta$, and a relative rotation $O(\alpha\beta)$ bounds the difference of the absolute axial coordinates by the same order. Since $y=o(\delta)$ and $|z|\sim\delta$, this forces $\delta=O(\beta)$ also in the second configuration. That is impossible, since its clock residual divided by $x^4$ then tends to one.

In the surviving first configuration the corresponding determinant is $-4w(x-z)(xz-y^2)$. The preceding estimates give the axial magnitude $\alpha\beta/(4\sqrt2)(1+o(1))$. The continuous magnitude is $k(2/3)$ times larger to leading order. The absolute difference of the two axial magnitudes times $2+o(1)$ bounds the relative tangent angle from below. This proves the claimed inequality on every subsequence with bounded ratio, and hence for the full limit inferior.

## Body-angle defect and midpoint feasibility at prescribed heights {#ou-thin-native-prescribed-height-defect}

Fix the signed normal endpoints of overlap $c$ and heights $0,H$. Put $r=\sqrt{(1-c)/2}$ and let $\beta=r^3(1+B_1r^2+O(r^4))$ be the middle angle of the thin native reference. A candidate has three acute minor normal arcs joining four stations of a signed Hurwitz word orbit and satisfies the exact reset product $p_1p_2p_3=c$. Define
$$
\rho=\frac{\beta}{\sqrt{1-c^2}},\qquad
H=\sqrt{1-c^2}\sqrt{1-\rho^2 L^2},\qquad
M=\frac{h_1+h_2-H}{\beta},\qquad P_r=\frac{H(h_2-h_1)}{\beta^2}.
$$
Here $h_1,h_2$ are the prescribed interior heights and $L$ is the scaled endpoint-perpendicular component of the height axis. Write $E$ for the maximum absolute cosine of the two body-metric joins and $R=6+4\sqrt2$.

If $(M,P_r,L)\to(m,P,\ell)$ with $P>0$ and $|m|<\ell<\infty$, then
$$
\min E=\left(\frac{\bigl|\,|RP-1|-\sqrt{\ell^2-m^2}\,\bigr|}{2\sqrt{R+1}}+o(1)\right)\frac{\beta}{r}.
$$
When this coefficient vanishes, the next scale satisfies
$$
\liminf\frac{\min E}{\beta r}\ge
\frac{R-1}{2\sqrt{R+1}}\bigl|(m/2-1)P+1\bigr|.
$$
For $\ell\le1$ the latter coefficient is positive on the vanishing locus, since there $P\le2/R$ and $|m/2-1|\le3/2$.

The [two-chart reduction](#ou-rh-thin-native-angle-relaxation) applies because the outer height jumps are $H/2+o(r)$, the middle jump is $O(\beta^2/r)$, and the horizontal endpoint displacement is $O(\beta)$. For a competitor with $E=O(\beta/r)$ the outer angles are asymptotic to $\sqrt2 r$ and the middle angle is $o(r)$. In the second configuration the clock gives the middle radius $\delta^2\sim r^4/2$. The sum of the two normal angle numerators is $-4\delta^2(1+o(1))$, while the total metric correction is $O(\beta^2+r^2\delta^2)$ and the denominators are $O(r\delta)$. This gives a lower bound of order $r$ on $E$ there.

In the first configuration use $y=A\beta^2/(4r)$, $x=\sqrt{r^2-y^2}$, $z=r^3Z/2$, and $w=\sqrt{1-r^2-z^2}$. The reset residual divided by $r^4$ is $1+Z+O(r^2)$ with its derivatives in bounded $(A,Z)$ neighborhoods. The solution has $Z=-1+O(r^2)$ with the same bound for its $A$ derivative. Write $(U,V)$ for the scaled perpendicular coordinates of the height axis, with $U^2+V^2=L^2$. The exact midpoint and increment are
$$
h_N=\frac{H(w^2+xz)}{2(w^2+z^2)}
       +\rho U\frac{w(x-z)}{\sqrt{w^2+z^2}},\qquad
h_2-h_1=\frac{Hy(x+z)}{r^2}+\rho V\frac{2(y^2-xz)}r ,
$$
where $h_N=(h_1+h_2)/2$. Substitution gives $(M,P_r)=(U,A+V)+O(r^2)$ with first derivatives near either sign of $V=\pm\sqrt{L^2-U^2}$ in the interior. The limiting Jacobian in $(U,A)$ has determinant one, so both signs of $V$ give exact height matches. The prescribed height increments bound all three chords away from zero at fixed $r$. Compactness follows from the finite action list and the closed height and clock equations on the unit seed and registration spaces.

The normal numerators at the two joins agree because the orthogonal map $(w,x,y,z)\mapsto(w,x,-y,-z)$ exchanges the first and last stations and the two middle stations in this configuration. The signed body numerators satisfy $F_i/\beta^2\to(RP-1-V)/2$. The long member in each speed product has normal chord $\sim\sqrt2 r$ and height numerator $\sim r$, and the short member has normal chord $\sim\beta$ and height numerator $o(\beta)$. Thus both body denominators satisfy $D_i\sim\sqrt{R+1}\,r\beta$. Taking the better sign proves the minimum formula. On the locus where its coefficient vanishes, only the sign with $V=RP-1$ achieves $E=o(\beta/r)$. Put $\Delta=h_2-h_1$ and $k=1-v$ for the middle overlap $v$. The difference of the two height products in the body correction is
$
\Delta\,[p(h_1+h_2)-H]+k[p h_1^2+h_2(H-p h_2)] .
$
Here $p(h_1+h_2)-H=(M-2+o(1))r^3$, $\Delta=P_r\beta^2/H$, and the second bracket is asymptotic to $2r^2$, with $k\sim\beta^2/2$. The waist metric factor $\gamma(h)$ is even with $\gamma(0)=R-1$, and $\gamma(h_1)-\gamma(h_2)=O(r\Delta)$. Each height product is $O(\beta^2)$, so the difference of the two factors contributes $O(\beta^4)=o(r^2\beta^2)$. It follows that $(F_1-F_2)/[(R-1)r^2\beta^2]\to(m/2-1)P+1$. Use $E\ge |F_1-F_2|/(D_1+D_2)$. The finer bound is attained along height profiles obtained by fixing $U=m$, taking the cancelling sign on the height circle, and solving $F_1+F_2=0$ for $A$. The derivative of the normalized sum tends to $R$.

### Endpoints of the midpoint range

Let $L$ stay in a compact subset of $(0,\infty)$ and keep $P_r$ bounded. For each $\sigma=\pm1$ the first configuration has an exact extremum near $M=\sigma L$, a maximum for the plus sign and a minimum for the minus sign. Its value and transverse coordinate satisfy
$$
\begin{aligned}
M_\sigma^*&=\sigma L+(\sigma L-1)r^2+
  \left[\frac{5\sigma L}{8}+\left(\frac{\sigma L}{4}-\frac12\right)P_r-1+B_1\right]r^4+O(r^6),\\
V_\sigma^*&=-\sigma L\left(\frac{\sigma L}{4}-\frac12\right)r^4+O(r^6).
\end{aligned}
$$
Near that endpoint, put $d=\sigma(M_\sigma^*-M)$. The first configuration has two height registrations for $d>0$, one for $d=0$, and zero for $d<0$, in the chosen representative. For positive $d$ tending to zero the two coordinates satisfy
$$
V=V_\sigma^*\pm\sqrt{2Ld}\,[1+O(r^2+\sqrt d)] .
$$
If $P_r\to P>0$, the two-chart reduction shows that all routes with $E=O(\beta/r)$ near the endpoint have these registrations up to the signed coordinate symmetries and common rigid rotations.

Put $Z=-1+Z_1r^2+O(r^4)$. The coefficient of $r^6$ in the reset residual $p^2v-c$ is $A/2+Z_1$, where $p=1-r^2-z^2+x(y+z)+yz$ and $v=1-2(y^2+z^2)$. Hence $Z_1=-A/2$. The two terms in the midpoint formula now give
$$
M=U+(U-1)r^2+
    [5U/8+(U/4-1/2)A-1+B_1]r^4+O(r^6).
$$
These expansions hold with two derivatives in the bounded chart coordinates. Write $U=\sigma\sqrt{L^2-V^2}$ and solve the increment equation for $A=P_r-V+O(r^2)$. The derivative of $M$ at $V=0$ is $-(\sigma L/4-1/2)r^4+O(r^6)$ and the second derivative near zero is $-\sigma/L+O(r^2+|V|)$. The unique critical point and its value give the displayed coefficients. Taylor expansion there factors $d$ into $(V-V_\sigma^*)^2$ times $1/(2L)+O(r^2+|V-V_\sigma^*|)$, and strict curvature gives the count. In the canonical reference $B_1=1/2$. The exact normal right joins give $A=1+O(r^2)$ and therefore $z=-r^3/2-r^5/4+O(r^7)$. Substitution into $2\arcsin\sqrt{y^2+z^2}$ gives the stated value.

### Angle error at the endpoint scale

Suppose $L\to\ell>0$, $M\to\sigma\ell$, $d\ge0$ with $d/r^4\to D<\infty$, and $P_r=1/R+\Pi r^2+o(r^2)$. Put $\mu=1/\sqrt2-1/2$ and $\gamma_2=R-1+R/(2\mu)$, the coefficient of $h^2$ in $\gamma(h)$. The minimum now satisfies
$$
\lim\frac{\min E}{\beta r}
=\frac{\bigl|\,|R\Pi+1+2B_1+\gamma_2/R|-\sqrt{2\ell D}\,\bigr|
      +(R-1)\bigl|1+(\sigma\ell/2-1)/R\bigr|}{2\sqrt{R+1}}.
$$

The endpoint registrations give $V/r^2\to\pm\sqrt{2\ell D}$, with limit zero for the single registration at $d=0$. The exact sum of the normal numerators is $-2pk+4y(x+z)$. Here $k=(r^6/2)(1+Ar^2+O(r^4))$, so this sum divided by $\beta^2$ is $A-1+(1-3A/2+2B_1)r^2+O(r^4)$. The increment formula gives $P_r=(1-3r^2/2+O(r^4))A+(1+O(r^2))V$. Since $V=O(r^2)$, the normal sum becomes $P_r-V-1+(1+2B_1)r^2+O(r^4)$ in the same units.

The sum of the height products is $\Delta[H+p(h_1-h_2)]+k[p(h_1^2+h_2^2)-Hh_2]$. The first term differs from $P_r\beta^2$ by $O(\Delta^2)$ and the second bracket is $O(r^4)$. Since $h_i=r+O(r^3)$, each metric coefficient is $R-1+\gamma_2r^2+O(r^4)$. Thus $(F_1+F_2)/\beta^2=RP_r-1-V+(1+2B_1+\gamma_2P_r)r^2+O(r^4)$. The scaled difference tends to $(R-1)[1+(\sigma\ell/2-1)/R]$. The maximum of the two absolute numerators equals half the sum of the absolute signed sum and difference. Both denominators are asymptotic to $\sqrt{R+1}\,r\beta$, so minimizing over the available transverse signs gives the formula.

## Individual reset clocks and axial Spin at the height endpoint {#ou-thin-native-endpoint-clocks-spin}

Keep the [prescribed-height endpoint scale](#ou-thin-native-prescribed-height-defect), so $P_r\to1/R$, $V=O(r^2)$, and $R=6+4\sqrt2$. Compare a candidate with $E=O(\beta r)$ to the canonical thin native reference with exact normal right joins. Both have exact aggregate reset product $c=1-2r^2$. Write $p,v,p$ for the three candidate overlaps and $p_{\rm ref},v_{\rm ref},p_{\rm ref}$ for the reference overlaps. With $\chi=1-1/R$, the limits are
$$
\frac{v-v_{\rm ref}}{r^8}\to\frac{\chi}{2},
\qquad
\frac{p-p_{\rm ref}}{r^8}\to-\frac{\chi}{4},
\qquad
\frac{|z_{\rm ref}|-|z_{\rm axial}|}{r^6}\to\frac{\chi}{8},
$$
where $z_{\rm axial}$ denotes the endpoint-axis component of the normalized closed Spin lift.

The height increment gives $A=P_r-V+O(r^2)\to1/R$ in the first configuration, and exact normal rightness gives $A_{\rm ref}\to1$. The second configuration has body error at least of order $r$. From $y=A\beta^2/(4r)$ and $z=-r^3/2-Ar^5/4+O(r^7)$ we get $v=1-r^6/2-Ar^8/2+O(r^{10})$. The outer differences follow by differentiating $p=\sqrt{c/v}$. The three differences of the logarithmic reset readings $-\log p,-\log v,-\log p$ have the opposite leading signs and sum to zero exactly. For the raw overlaps the sum of the differences is $\chi r^{10}/2+o(r^{10})$, since the derivative of $2\sqrt{c/v}+v$ at $v_{\rm ref}$ is $1-p_{\rm ref}/v_{\rm ref}=r^2+O(r^4)$.

The determinant of the ordered vertices $(w,z,x,y),(w,x,y,z),(w,x,-y,-z),(w,z,-x,-y)$ is $4w(x-z)(y^2-xz)$. The four-station Hamilton projection has magnitude
$$
|z_{\rm axial}|=\frac{4w(x-z)(y^2-xz)}{2\sqrt{(1-c)(1+p)^2(1+v)}}.
$$
The numerator is $2r^5(1+Ar^2/2+O(r^4))$ and the denominator is $8r(1-r^2/2+O(r^4))$. Thus $|z_{\rm axial}|=r^4/4+(A+1)r^6/8+O(r^8)$, which gives the stated gap. The endpoint-axis magnitude difference bounds below the Euclidean distance of the unit Spin lifts under any common endpoint registration. As both lifts tend to the identity, their relative principal rotation angle is at least twice that distance, giving a lower bound $(\chi/4+o(1))r^6$. Exact individual reset readings and exact signed full Spin of the reference are excluded at the endpoint angle scale.

## Sharp gap for the full registered Spin {#ou-rh-thin-native-full-spin-gap}

Keep the signed endpoints and exact full-span clock of the explicit thin RH profile. Let $\beta$ be the source middle angle, $x_0=\sqrt{(1-c)/2}$ for direct overlap $c$, and $k=k(2/3)$ the limiting middle stretch of the continuous double-right repair. Allow free native interior heights and arbitrary normalized body-angle errors. The four waypoints may be sampled from any signed word orbit of the 64 Ω-FRACTRAN gates. For positive acute legs the infimum of the registered relative closed tangent rotation angle is
$$
\inf \Psi=\left(\frac{k-1}{\sqrt5}+o(1)\right)x_0\beta.
$$
The common direct minor arc closes both paths. The near-identity signed Spin lifts have half the relative tangent rotation angle. The minimizer at leading order has the middle chord's transverse component stretched by $b_*=(4+k)/5$. In particular the full rotation stays separated even when the two body joins can move by arbitrary angles.

A competitor with $\Psi=O(x_0\beta)$ necessarily matches the leading $x_0^2$ rotation. Pass to a subsequence of fixed signed relative actions and a limiting fixed quaternion. As in the finite clock reduction, the clock excludes repeated vertices and the Klein four subgroup. The remaining actions generate the tetrahedral group and their three displacements bound the tangent seed radius by $O(x_0)$. In the leading tangent limit let $a,b,d$ be the three cumulative displacements from the initial vertex, divided by $x_0$. The clock requires $|a|^2+|b-a|^2+|d-b|^2=|d|^2$. The leading rotation bivector is half of $a\wedge b+b\wedge d$, and the target has size $|d|^2/4$ and zero axial component. The other leading equations are therefore $\det(a,b,d)=0$ and $4|a\times b+b\times d|^2=|d|^4$. For each signed triple of tetrahedral actions, the cumulative displacements are $(A_i-I)u$ for one leading imaginary seed $u$. These three homogeneous equations have rational coefficients. Saturating by $|a|^2|b-a|^2|d-b|^2|d|^2$ gives the unit ideal on each of the three disjoint projective charts for all 28 signed class representatives. The calculation uses the same coordinate normalizers and reversal as the finite body-right enumeration. This rules out three nonvanishing legs. If one leg vanishes, the clock makes the remaining two round-orthogonal and the leading area makes them equal in length. The cyclic subgroup along a diagonal axis has an equidistant orbit and cannot give this triangle. A coordinate axis has the six signed coordinate directions as its orbit. The remaining triangle has opposite endpoints and a perpendicular interior direction. The signed endpoint chart can therefore use
$$
A=(w,z,x,y),\qquad D_1=(w,z,-x,-y),\qquad D_2=(w,-z,-x,y)
$$
with the surviving interior vector $(w,x,y,z)$ and $x/x_0\to1$, $\delta^2=y^2+z^2=o(x^2)$. The half-turn fixing the leading interior direction gives the existing two middle-collapse charts. For collapse of the first leg the half-turn fixing the leading initial direction instead gives
$$
 B=(w,-z,x,-y),\qquad C=(w,x,y,z).
$$
For each of the three required leading directions the tetrahedral stabilizer has order two, so the collapsed vertex is determined and there are two choices of each noncollapsed relative action. Reflecting the third imaginary coordinate exchanges the two actions sending the initial direction to the interior direction and preserves the set of terminal actions. This accounts for the two listed charts. Collapse of the last leg reduces to collapse of the first by reversal. The two closed transports after reversal are conjugate to the inverses of the original transports by the common direct-arc transport, so their relative angle is preserved.

Write $v$ for the vector part of the positive-scalar Spin lift and $T=(D-cA)/\sqrt{1-c^2}$ for the common unit departure direction. The round axial identity gives
$$
|v\cdot T| = (1+O(x_0^2))\frac{|\det(A,B,C,D)|}{4\sqrt{1-c^2}}.
$$
For first-leg collapse the two determinants divided by $4w$ are
$$
x^2 y-xyz-xz^2+y^2z,\qquad x^2 y+xyz-xz^2-y^2z.
$$
Thus $|v\cdot T|=O(x_0\beta)$ implies $|y|=O(\beta+z^2/x)$, by collecting all terms linear in $y$ and absorbing $y^2z$ using $\delta=o(x)$. The clock expansions for the two charts are
$$
0=x^4-2y^2-2yz-4z^2+o(x^4),\qquad
0=x^4-2xz-4y^2-2z^2+o(x^4).
$$
They follow by multiplying the factors $1-|Q_{i+1}-Q_i|^2/2$ and subtracting $c$. The residual polynomials have the displayed quadratic terms, the indicated pure quartic, mixed quartic terms that are $o(x^4)$, and terms of degree six. In the first chart the positive quadratic form gives $\delta\asymp x^2$ and the determinant estimate then gives $y=O(x^3)$, $|z|\sim x^2/2$. In the second chart, $\delta/\beta$ unbounded would imply $y=o(\delta)$ and $|z|\sim\delta$, leaving $-2xz$ as the sole leading term of the clock. Therefore $\delta=O(\beta)$ and $z\sim\beta/2$ in the second.

Let $M=4\|v-(v\cdot T)T\|$. As a reference let $M_0$ be its value for a single balanced triangle from $A$ to $D$ with midpoint radius $x_0$ and equal endpoint overlaps $1-x_0^2$. If $q=C-A$ and $a=B-A$, project these vectors to the tangent space at $A$. Use subscripts $T$ and $\perp$ for the longitudinal component and the component orthogonal to the endpoint plane. For first-leg collapse the transverse part of the fan cross vector, after removing the fixed quarter-turn by $T$, is
$$
(\sqrt{1-c^2}-a_T)q_\perp + q_T a_\perp .
$$
The exact fan triangle lifts have vector parts equal to their tangent cross vectors divided by $\sqrt{2(1+g_1)(1+g_2)(1+g_3)}$, where the $g_i$ are the three overlaps of that triangle. The denominator tends to four. For the large triangle its difference from the reference denominator is $O(x_0\delta+\delta^2)$ in both first-leg-collapse charts. Indeed both long chord lengths differ by $O(\delta)$ from the balanced chord lengths. Its cross magnitude is $O(x_0^2)$, and the short fan triangle has cross magnitude $O(x_0\delta)$. Changes in the denominator factors and multiplication of the near-identity triangle lifts therefore contribute $o(x_0\delta)$ to $M-M_0$. In taking the norm of the displayed vector, the linear correction from $a_\perp$ is its projection along $q_\perp$. The remaining correction is $O(\delta^2)=o(x_0\delta)$.

In both first-leg-collapse charts, $a_T=O(\delta^2/x_0)$, $q_T=x_0+o(x_0)$ and $a_\perp\cdot \widehat{q_\perp}=-2z+O(\delta^2/x_0)$, where the hat denotes the unit direction. In the first chart, $\|q_\perp\|=x_0-z+O(\delta^2/x_0)$. In the second, $\|q_\perp\|=x_0+O(\delta^2/x_0)$. For the first chart the radial direction before projection is the first imaginary axis, projected off $(w,z,0,0)$ and $(0,0,x,y)$. For the second it has unit representative $(0,x,-z,0)/x_0$, orthogonal to $(w,0,0,y)$ and $(0,z,x,0)$. Taking components along these axes gives the radial terms above. The other perpendicular components are $O(\delta)$, so their effects on the radial norm and the short-chord projection are $O(\delta^2/x_0)$. It follows that
$$
 M-M_0=-4x_0 z+o(x_0\delta)\quad\text{or}\quad M-M_0=-2x_0 z+o(x_0\delta),
$$
respectively.

For middle collapse write $N=(B+C)/2$ and $W=C-B$. The transverse part of the fan cross vector in the same convention is
$$
(\sqrt{1-c^2}+W_T)N_\perp+(\sqrt{1-c^2}/2-N_T)W_\perp.
$$
Here $N_T$ denotes the tangent longitudinal component of $N-A$. In the thin charts $N_T=\sqrt{1-c^2}/2+O(\beta)$ when $\delta=O(\beta)$. The middle-collapse determinants are $-4w(x-z)(xz-y^2)$ and $-4wz(x-y)(x+y)$. If the axial coordinate is $O(x_0\beta)$, they give $|z-y^2/x|=O(\beta)$ and $|z|=O(\beta)$, respectively. If $\delta/\beta$ were unbounded, the first clock would give $y+z=o(\delta)$, yielding $|z|\asymp\delta$ and $y^2/x=o(\delta)$, in conflict with the first determinant bound. The second clock instead has sole leading term $2xy$ when $z=O(\beta)$ and $|y|\asymp\delta\gg\beta$. Hence $\delta=O(\beta)$ in both. Put $a_0=2y/\beta$, $b_0=-2z/\beta$. The transverse midpoint radii are $x_0+b_0\beta/2+o(\beta)$ and $x_0+o(\beta)$, respectively. Both charts have $W_T=a_0\beta+o(\beta)$, with $a_0=b_0-1+o(1)$ in the first and $a_0=-1+o(1)$ in the second by the exact clock. The same fan denominator estimate, now with $\delta=O(\beta)$, gives
$$
 M-M_0=(2b_0-1)x_0\beta+o(x_0\beta)\quad\text{or}\quad
 M-M_0=-x_0\beta+o(x_0\beta).
$$
For the actual continuous repair, start from the cubic-middle signed template of the thin common-height construction, with seed coordinates $(x_s,y_s,z_s)$, $x_s^2+y_s^2=x_0^2$, $y_s=O(x_s^5)$, $z_s\sim-\beta/2$, and $\beta\sim x_0^3$. Its two interior normals share midpoint $(w,x_s,0,0)$ and differ by $(0,0,-2y_s,-2z_s)$. The endpoint sum line lies along $(w,z_s,0,0)$ and the difference line along $(0,0,x_s,y_s)$. Projecting off them, the source has midpoint radius $w(x_s-z_s)/\sqrt{w^2+z_s^2}=x_0+\beta/2+o(\beta)$ and middle vector of size $\beta(1+o(1))$ perpendicular to the midpoint radius and endpoint plane to leading order. The first and last midpoint overlaps agree and differ from $(1+c)/2$ by $O(x_0\beta)$, giving $N_T=\sqrt{1-c^2}/2+O(x_0^2\beta)$ on the source. The positive-stretch repair moves the midpoint by $o(\beta)$ and replaces the middle vector by $k$ times its source value plus $o(\beta)$, by the bounded heading and midpoint corrections in the thin common-height construction. Hence the continuous repair has $\|N_\perp\|=x_0+\beta/2+o(\beta)$, $W_T=o(\beta)$ and $N_T=\sqrt{1-c^2}/2+O(\beta)$. [Thin common-height construction](appendix-a-native-rh-finite-stations.md#ou-rh-thin-all-common-clock) Its transverse magnitude therefore satisfies $M_{\rm cont}-M_0=x_0\beta+o(x_0\beta)$. Its axial magnitude is $(k/4+o(1))x_0\beta$ by the determinant of its stretched middle chord.

The first outer-collapse chart is excluded from any sequence with bounded $\Psi/(x_0\beta)$, because its transverse discrepancy has order $x_0^3$. In the second outer-collapse chart and the second middle-collapse chart, the transverse discrepancy alone bounds $\Psi$ below by $(1+o(1))x_0\beta$. In the first middle-collapse chart the axial magnitude is $(|b_0|/4+o(1))x_0\beta$. For near-identity unit Spin lifts, $\Psi=(2+o(1))\|v-v_{\rm cont}\|$. The squared distance between the spin vectors is at least the sum of the squared differences of axial magnitudes and transverse magnitudes. Consequently
$$
\frac{\Psi}{x_0\beta}\ \ge
\sqrt{(b_0-1)^2+\tfrac14(|b_0|-k)^2}+o(1).
$$
The right-hand coefficient is minimized on the positive side, since replacing a negative $b_0$ by its absolute value decreases the first squared term. Its positive minimizer is $(4+k)/5$, with minimum $(k-1)/\sqrt5<1$. This bounds every competing sequence. Conversely, use that fixed positive $b_0$ and the exact clock solution in the first middle-collapse chart. The determinant has the sign of the continuous stretched middle chord in the same oriented registration. A direct-plane preserving rotation aligns the transverse Spin directions, while interior heights are free and the physical endpoints remain fixed. The axial and transverse differences then realize the stated coefficient.

### Angle budget and the registered gap

For the explicit profile, impose a fixed positive upper bound $e$ on the maximum absolute body cosine $E$. Define $b_e$ by $b_e=b_*$ when $e\ge E_1(b_*)$, and otherwise as the unique solution in $(1,b_*)$ of
$$
E_1(b_e)=e,\qquad
E_1(b)=\frac{R_*(b-1)}{\sqrt{(R_*+1)\left[b^2+R_*(b-1)^2\right]}} .
$$
The sharp coefficient for $\inf_{E\le e}\Psi/(x_0\beta)$ is
$$
\sqrt{(b_e-1)^2+\tfrac14(b_e-k)^2}.
$$
The unconstrained optimum uses $E_1(b_*)=0.6650575758\ldots$. As $e$ decreases to zero the coefficient tends to $(k-1)/2=0.9796690688\ldots$.

Indeed the full-gap upper bound at $b=1$ already gives a coefficient $(k-1)/2<1$ and has $E\to0$. This excludes the other charts when minimizing with any fixed $e>0$. In the first middle-collapse chart the clock forces $2y/\beta=b-1+o(1)$. The normal angle numerators have leading term $2xy$, and the meridional correction changes this to $2R_*xy+o(x_0\beta)$. The outer speed with its angular factor removed is $(\sqrt{R_*+1}+o(1))x_0$, and the middle speed is $(\sqrt{b^2+R_*(b-1)^2}+o(1))\beta$. Thus the limit of $E$ is the displayed expression for positive $b\ge1$, with an absolute value in its numerator for other $b$. For $b<0$ the first absolute difference $|b-1|$ alone exceeds one. For $0\le b<1$ the axial difference $(k-b)/2$ exceeds the value at $b=1$. On $b\ge1$ the function $E_1(b)$ is strictly increasing because $(b-1)/b$ increases. The quadratic for the squared transport error decreases until $b_*$. This proves the lower bound. For the upper bound, approximate $b_e$ from below by feasible fixed $b\ge1$ so that the limiting angle defect is strictly below $e$, and use the exact clock construction and the aligned registration. This also covers equality at the transition. The case $E\to0$ itself achieves the limiting coefficient by the exact-clock choices $b=1$ with aligned registration.

## Full Spin gap at matched proper time {#ou-rh-thin-native-isoproper-spin-gap}

Keep the explicit RH signed endpoints and the exact full-span reset clock. Require the same proper time as the continuous double-right repair at the same fixed ultrastatic arrival time $\mathcal T$. Traverse each route at constant induced body arclength speed, with the native interior heights and angles free. Write $R=6+4\sqrt2$ and $k=k(2/3)$. The infimum of the full registered relative tangent rotation is
$$
\left(\sqrt{1+\tfrac14(k-\sqrt{k^2-1})^2}+o(1)\right)x_0\beta .
$$
The leading coefficient is $1.0037806831\ldots$. The minimizing native routes have a first or last leg that vanishes at the outer scale, and their maximum body cosine tends to $(R-1)/(R+1)$. The three arc segments join sampled vertices in one signed 64-gate word orbit.

At constant induced body speed, exact proper time equality at fixed arrival is equivalent to exact body length equality, by strict monotonicity of sqrt(T^2-L^2) for L in (0,T). The new full-Spin proof reduces any sequence with bounded cost Psi/(x0 beta) to middle-collapse charts 1 and 2 or the second outer-collapse chart and its reversal. In all these charts the small leg is O(beta) and the other two angles differ by O(beta) from the two reference long angles. The exact clock implies that the sum of the two long-angle deviations is o(beta) since the small leg has angle O(beta), the reference long angles are equivalent and differ by o(beta), and -log cos theta has derivative tan theta ~ sqrt(2)x0 on both long legs. The reference also has exact clock and small leg O(beta). Taylor remainders are O(beta^2) in the clock and the angle derivative is of order x0.

Write lambda=1/sqrt(2), mu=lambda-1/2, B=lambda^2-mu^2, and g=(R-1)/sqrt(R+1). The leading waist length of a long leg of angle theta with a height gain h is sqrt(mu^2 theta^2+B h^2). The scaled exact inverse-Gauss length converges in C^2 to this flat expression on compact short-span long-leg charts that keep theta/x0 away from zero, as in rh-thin-native-uniform-proper-time-en.txt. Each long-leg angular derivative therefore tends to the same number, and the total angular variation contributes o(beta). The height derivative with respect to the gain tends to B/sqrt(lambda^2+mu^2)=mu g because both leading gains are x0. Each gain perturbation is O(beta) by the endpoint-plane formulas and the O(x0^2) perpendicular height-axis norm. Free shifts of the midpoint height cancel because the gain derivative is the same. The sum of the two long-leg height perturbations is, up to o(beta), minus the small-leg height gain h_s. The published sine interpolation gives the C^2 control even for variations of the separate absolute heights, whose leading effect depends only on their difference. Thus the two-long-leg length changes by -mu g h_s+o(beta). The short angle is beta times a positive bounded factor in all charts relevant to a length match. Its length is sqrt(mu^2 theta_s^2+B h_s^2)+o(beta) by the same sine interpolation, since all heights are O(x0).

In middle chart 1 write b=-2z/beta, a=2y/beta=b-1+o(1). The short height gain is a beta+o(beta), and its normal angle is sqrt(a^2+b^2) beta+o(beta). Dividing the exact length difference (native minus continuous) by mu beta gives
$$
f_1(b)=\sqrt{b^2+R(b-1)^2}-k-g(b-1)
$$
to leading order. In middle chart 2 the clock instead gives a=-1+o(1), and the length difference is
$$
f_2(b)=\sqrt{b^2+R}-k+g.
$$
This coefficient is strictly positive. In the second first-leg-collapse chart set a=2y/beta. The clock forces z/beta -> 1/2. The short leg has height gain o(beta), by a_T=O(beta^2/x0) and the O(x0^2) perpendicular height-axis norm. Its round angle is sqrt(1+a^2) beta+o(beta), so the length difference is
$$
f_3(a)=\sqrt{1+a^2}-k.
$$
For a path with the last leg collapsed, reversal gives the same length equation. It preserves the axial magnitude and the full relative angle.

Any bounded-cost sequence with exact proper time equality has a subsequential limit at one of these roots. The middle-1 roots solve the quadratic in s=b-1, with coefficients (1+R-g^2), 2-2kg, 1-k^2. Both satisfy k+g s>0. They lie in (0.55349,0.55350) and (5.71616,5.71617) in b. Their respective lower bounds sqrt((b-1)^2+(b-k)^2/4) exceed 1.2831 and 4.9134. The outer chart forces |a|=sqrt(k^2-1). Its signed spin magnitude along the axial direction is (|a|/4+o(1))x0 beta by the outer determinant. Its transverse discrepancy has magnitude (1/2+o(1))x0 beta by the full-Spin proof. These two bounds combine to the smaller coefficient in the statement.

For attainment, set y=a beta/2 with a near the positive root sqrt(k^2-1). Set z=beta Z/2 and x=sqrt(x0^2-z^2) to fix the exact signed endpoint overlap. The exact product-clock equation divided by x0^4 tends in C^1 to 1-Z, so gives a unique continuous lift Z=1+o(1) there. Register oriented endpoints, whose complement preserves one angular freedom. Throughout a small interval about the positive root choose the continuous registration that aligns the transverse Spin with the target. The determinant has the target axial sign throughout, by the choice of the common orientation. The length difference divided by mu beta tends to f3(a) uniformly on this interval. The length is continuous in a after alignment. A sign bracket around the simple root yields an exact length match at every sufficiently short span and forces a back to that root. The limiting angle cosine between the two long legs is (R-1)/(R+1). For the join with the small first leg the limiting absolute cosine is 1/(k sqrt(R+1)): the small leg is horizontal to leading order, its dot with the long chord is -2x0 z+o(x0 beta), and the two body speeds have product (k sqrt(R+1)+o(1))x0 beta after removing the angular factor. The long-leg cosine is greater. This realizes the smaller full-rotation coefficient under exact proper time equality.

If the speed schedule is free, the sharp equal-proper-time coefficient returns to $(k-1)/\sqrt5$. At $b_*=(4+k)/5$ the first middle-collapse length coefficient $f_1(b_*)$ is negative. Its value lies in $(-2.20255,-2.20253)$, so the full-rotation optimizer has shorter body length $L_n$ than the continuous target length $L_c$. Let the continuous route move at constant body speed over $\mathcal T$ and put $d=\mathcal T-\sqrt{\mathcal T^2-L_c^2}$. For all sufficiently short spans, $0<d<L_n$ since $d=O(x_0^2)$ and $L_n\asymp x_0$. The speed $v=2(d/L_n)/(1+(d/L_n)^2)$ gives $(1-\sqrt{1-v^2})/v=d/L_n$. Traveling the path at $v$ and waiting for $\mathcal T-L_n/v$ yields exactly the target proper time. The waiting time is positive because $L_n<L_c$ implies $d>\mathcal T-\sqrt{\mathcal T^2-L_n^2}$, and the deficit per unit length increases strictly with $v$. The geometry and the registered Spin are inherited from the optimal route.

## Full Spin and proper time for primitive gate words {#ou-rh-thin-native-primitive-spin-gap}

Fix the signed endpoints and exact full-span product clock of the explicit thin RH profile. Measure closed Spin against the continuous double-right repair in a common registered frame. Allow any number of positive acute primitive legs from the 64-gate alphabet. There are no sequences with at least three primitive legs and relative tangent rotation $o(x_0^2)$. For arbitrary primitive words, with free interior heights, the sharp full registered angle gap at the exact clock is
$$
\inf\Psi=(k/2+o(1))x_0\beta,qquad k=k(2/3).
$$
If both routes are traversed at constant induced body arclength speed and exact proper time is prescribed at the common fixed arrival time, no primitive word can have relative rotation $o(x_0^2)$.

### Reduction at arbitrary word length

Each primitive step has overlap at least $c=1-2x_0^2$, so every step is $O(x_0)$. In a finite bilateral Hurwitz orbit any visited vertex is connected to the initial vertex by a simple subpath of the visited graph. Hence all vertices are $O(x_0)$ from the start even when the number of steps varies. Pass to a subsequence with a fixed set of used letters and a limiting initial quaternion. Every used letter fixes that limit. In the relative quaternion chart its action on the imaginary coordinates is conjugation by the right trigram, a rotation by $\pm2\pi/3$ around a body diagonal. This is the same fixed-point reduction as for the three-letter obstruction. If $r>0$ is the imaginary seed radius and $u$ its unit direction, write cumulative motions as $g_i$, so the right multipliers $h_i=g_{i-1}^{-1}g_i$ are order-three tetrahedral rotations. Their axes in seed coordinates belong to four diagonal lines $\eta_i$. The squared chord per $r^2$ for a letter on line $\eta_i$ is
$$
p_i=3(1-\langle u,\eta_i\rangle^2).
$$
Any two distinct diagonal lines have absolute mutual inner product $1/3$, so the two squared projections sum to at most $4/3$. Thus $p_i+p_j\ge2$. Using two distinct lines forces some letter chord to be at least $r$, and hence $r=O(x_0)$. The direct chord also gives $x_0\le r$. If a single line is used, the endpoints lie in the corresponding equilateral three-point orbit, all positive chords have the same overlap, and the exact product clock allows one leg only.

Let $p$ be the smallest of the four costs and call every letter around one chosen minimizing line a step on that line. Other letters are counted separately, including ties. The normalized leading clock budget is at most four. Indeed the direct chord per $r$ is at most two and $-2\log(1-r^2 p_i/2)/r^2\ge p_i$. If $p\to0$, the other costs tend to $8/3$, so at most one step uses another line. If exactly one does, call its cost $q$ and the number of other steps $N$. The direct normalized squared chord also tends to $8/3$, since the walk is in one approximate diagonal cluster before that letter and another after it. For the exact budget write $L_r(u)=-2r^{-2}\log(1-r^2u/2)$. The clock gives $N L_r(p)+L_r(q)=L_r(|D|^2)$. Since $L_r(u)=u+O(r^2u^2)$ uniformly on bounded costs and $Np$ is bounded, it follows that $Np=|D|^2-q+O(r^2)\to0$, with the error independent of $N$. Each same-line portion moves in its own equilateral triple, whose physical chord is $r\sqrt p$. Erasing backtracks has no transport effect. The nontrivial closed loops in that triple are oriented three-edge triangles, whose signed rotation is $O(r^2p)$ by the spherical triangle formula. Use the bi-invariant round distance on the unit Spin group. If a closed loop lift is $H$ and the rest of the path contributes $P,Q$ in the transported frames, deletion changes $PHQ$ to $PQ$. Their distance equals the distance of $H$ from the identity for every surrounding word. The telescoping triangle inequality over at most $N$ deletions bounds the signed lift change by $O(Nr^2p)=o(r^2)$, including its sign. The reduced portion has at most two cheap edges per triangle and one other edge, and its closed leading area vanishes as $p\to0$. This contradicts the target's nonzero limiting normalized rotation. Thus every leading match of at least three legs has $p$ bounded away from zero, and the number of steps is bounded. Passing to a fixed word and unit seed limit now gives exact leading clock $\sum p_i=|D|^2$, with $D$ the direct chord in seed units. The leading closed cross vector $A$ must obey $A\cdot D=0$ and $4|A|^2=|D|^4$.

If two or more steps are off the chosen minimizing line, the sum of costs for $n$ steps is at least $(n-2)p+2q_*\ge4+(n-4)p$, where $q_*$ is the smallest of the other three costs. This leaves at most four steps. For four steps equality requires $|D|^2=4$ and $p+q_*=2$. The maximal-eigenvector condition for the two diagonal projections puts $u$ on a face diagonal, where the two cheaper costs are both one. All four steps must therefore use those two lines and the endpoint must be antipodal. Taking $u=(0,1,1)$ before normalization, exact enumeration gives 16 four-step walks reaching $-u$, each with $|A|^2=24$. The required value in those units is 16. Three steps are excluded by the three-leg leading area classification and the fact that a primitive cannot realize a coordinate-axis half-turn as its collapsing leg.

If exactly one step is off the minimizing line, let $q$ denote its cost and $N$ the number of steps on the minimizing line. Shortcut both same-line portions by a single edge in their respective triangle, or a constant path for equal endpoints. Each shortcut chord is at most $\sqrt p$. For the three shortcut edge vectors $a,d,b$ in order, the cross vector with the direct return is $a\times d+a\times b+d\times b$. Its norm is at most $2\sqrt{pq}+p$. Replacing a portion by its shortcut changes the cross sum by exactly the sum around the closed cheap portion, with no cross terms between that portion and the other edges. The difference from each shortcut is a signed sum of equilateral triangle loops. The norm of the cross vector of an oriented equilateral triangle of side $\sqrt p$ is $\sqrt3p/2$, and a closed walk of length $m$ in its graph has signed winding at most $m/3$. Closing each cheap portion by its shortcut uses a total of at most $N+2$ edges. Thus
$$
|A|\le 2\sqrt{pq}+p+(N+2)p/(2\sqrt3).
$$
Since $|D|^2=q+Np$ and a leading match requires $|A|=|D|^2/2$, putting $s=\sqrt{q/p}$ gives
$$
\left(\tfrac12-\tfrac1{2\sqrt3}\right)N
\le 2s-\tfrac12s^2+1+1/\sqrt3
\le 3+1/\sqrt3 .
$$
After completing the square in $s$, this gives $N\le10+4\sqrt3<17$. Since $N$ is an integer, $N\le16$.

### The finite one-off-axis calculation

A signed coordinate normalization takes the minimizing rotation to $C(x,y,z)=(y,z,x)$. Powers of $C$ conjugate the other three diagonal lines transitively, so one can take the intervening letter to be either $B=SCS$ or $B^{-1}$ for $S=\operatorname{diag}(1,-1,-1)$. The two same-line portions have integer signed counts $j,l$, with $|j|+|l|\le N$ and $N-|j|-|l|$ even. Their endpoint action is $C^j B^{\pm1}C^l$. Their leading cross vector is the one for the corresponding monotone signed counts. Opposing steps cancel in the cross sum after erasing adjacent backtracks in each portion, without altering the endpoint or the number of steps used for the clock. The calculation takes $3\le N\le16$, since the shorter cases use at most three legs. For each permitted combination the three polynomial equations in the seed direction are the leading clock, $A\cdot D=0$, and $4|A|^2=|D|^4$. Saturate by $p|D|^2$. The 3,542 systems over $\mathbb Q$ give 120 nonunit charts across the three projective patches. All surviving charts have a univariate eliminant in one real seed coordinate. Exact real-root counts give zero for all 120. This completes the exclusion of longer primitive routes.

### Sharp two-letter gap and the proper-time obstruction

A two-letter loop closes as one fan triangle, whose axial Spin is exactly zero. The continuous target has axial spin magnitude $(k/4+o(1))x_0\beta$. Hence the relative tangent angle is at least $(k/2+o(1))x_0\beta$. This bound is attainable. Take
$$
Q_0=(w,z,x_0,0),\quad Q_1=(w,x_0,0,z),\quad Q_2=(w,z,-x_0,0),
\qquad w^2=1-x_0^2-z^2 .
$$
The successive rotations on the imaginary coordinates are $(a,b,c')\mapsto(b,c',a)$ and $(a,b,c')\mapsto(c',-a,-b)$, both primitive. The direct overlap is $c=1-2x_0^2$. The two leg overlaps are $1-x_0^2-z^2+x_0z$. The small solution of $x_0z-z^2=\sqrt c-1+x_0^2$ gives them both exactly $\sqrt c$, with $z\sim-x_0^3/2$. In the endpoint plane complement the interior radius is then $x_0/\sqrt{1-x_0^2}=x_0+\beta/2+o(\beta)$. The triangle denominator and the continuous repair's large-triangle denominator differ by $O(x_0\beta)$, and the transverse Spin radii agree to $o(x_0\beta)$ by the fan formula. Align the transverse directions by an endpoint-preserving rotation. The only leading separation is axial, giving the claimed sharp coefficient.

It remains to compare lengths for every two-letter clock route at leading Spin agreement. Write the two leg overlaps as $\sqrt c\exp(-x_0^2 a)$ and $\sqrt c\exp(x_0^2 a)$. From leading area equality the limiting legs must have equal length, so $a=o(1)$. Project the height axis into the endpoint plane. Its component outside has size $O(x_0^2)$. Removing it changes the waypoint height by $O(\beta)$, since the waypoint has perpendicular radius $O(x_0)$. At leading balance the two length derivatives with respect to the gains agree, so the two opposite height changes contribute $o(\beta)$. For the plane projection, the waypoint height is exactly $H(q-cp)/(1-c^2)$, where $p,q$ are the two overlaps and $H$ the terminal height. The scaled gains tend in $C^2$ on a fixed small interval in $a$ to $1+a,1-a$, and the scaled two angles to $\sqrt{2(1+a)},\sqrt{2(1-a)}$. The Taylor errors are $O(x_0^2)$ with the first two derivatives. By the inverse-Gauss arc length expansion the exact summed length divided by $x_0$ is $O(x_0^2)$-close in $C^2$ to
$$
\mu\big(f(1+a)+f(1-a)\big),\qquad f(t)=\sqrt{2t+(R-1)t^2}.
$$
The symmetric limit has zero first derivative at balance and is strictly concave, since $f''(t)=-[2t+(R-1)t^2]^{-3/2}$. Thus the exact two-letter length exceeds its balanced value by at most $O(x_0^3|a|)+o(\beta)=o(\beta)$. The balanced length agrees with the continuous repair's two long legs to $o(\beta)$, because their long angles differ from $\arccos\sqrt c$ by $o(\beta)$ and the opposite first-order height offsets cancel. The continuous repair also has middle body length $(\mu k+o(1))\beta$. Its total length exceeds the competing two-letter length by at least $(\mu k+o(1))\beta$ at leading Spin agreement. At fixed arrival and constant induced body speed, proper time is strictly decreasing in total body length; exact equality is impossible under this leading Spin constraint.

When variable speed and waiting are allowed, the same exact-clock two-letter optimizer attains the coefficient $k/2$ even at exact proper time. Its body length is shorter than the continuous repair's by $(\mu k+o(1))\beta$. The constant moving speed followed by waiting from the preceding construction therefore attains the target proper time and leaves the two-letter closed Spin fixed.

## Finite prime observations for primitive and sampled routes {#ou-rh-thin-native-primitive-prime-panel}

Fix the explicit thin RH endpoints and full-span clock. Compare each native route with the continuous double-right repair. Register the departure axis and allow an independent roll about that axis for each route, common to all its prime observations. Use the archived raw trace panel, with either forward traces alone or both traversals. Write $Z_c$ for the continuous repair's signed weighted axial Spin coordinate. For every sufficiently short span the least common-report radius over all positive acute primitive words is exactly
$$
2|Z_c|=(k/2+o(1))x_0\beta .
$$
The first 142 positive zeta zeros attain this exact radius. Every earlier prefix gives a strictly smaller optimum over primitive competitors.

For one sampled three-leg route in a signed word orbit, the smallest full-panel radius instead has leading coefficient $(k-1)/3$ in units $x_0\beta$. The optimal signed middle stretch is $b=(k+2)/3$. The first 142 zeros attain that leading coefficient, and every earlier prefix has a strictly smaller coefficient bound. When the two paths have exactly equal proper time under constant body speed at the common arrival time, the sampled-route full-panel coefficient rises to
$$
z_*+\sqrt{\tfrac12-z_*^2}=0.7492854435\ldots,
\qquad z_*=(k-\sqrt{k^2-1})/4.
$$
In the primitive model with the same speed and proper-time constraints, the radius is bounded below by a positive multiple of $x_0^2$ for every feasible word.

The finite panel input is the archived odd-row norm on a difference vector $(X,Y,Z)$ of weighted Spin coordinates $wv$. It is the maximum of $2|X|,2|Y|,2|Z|$ and $|X|+|Y|+|Z|$. All its extremal rows occur by zero 142, including the three doubled coordinate rows at 13, 22 and 142. The latter have exactly zero even difference. Any row strictly before 142 has axial coefficient at most one in absolute value. For near-identity lifts of vector size $O(x_0^2)$, the raw even half-difference of every gate is $O(x_0^2\|\Delta v\|)$, by the quadratic terms of the trace formula and the positive unit-quaternion normalization. Thus the even differences are negligible at the leading scale whenever the aligned vector discrepancy is $O(x_0\beta)$. These row properties apply to the specified zero-phase addresses. [Archived row norm and exact address indices](appendix-g-reflected-route-transport.md)

At the exact clock every primitive return has Spin near the identity with vector size $O(x_0^2)$, uniformly even when its word length is unbounded. The fixed-point reduction gives this for bounded words with all edges $O(x_0)$. If the length is unbounded, the minimizing axis cost must tend to zero. Two other-axis steps exceed the normalized clock budget. In the one-off-axis case erase cheap triangle cycles, whose total holonomy is bounded by $O(r^2 Np)=O(x_0^2)$, using the clock. The remaining finite loop has the same bound. A single-axis loop uses one step by the exact clock. This rules out any far lift being read as near identity through a vanishing scalar factor.

If the 142-prefix radius for any primitive path is $O(x_0\beta)$, the doubled rows force the weighted Spin difference to be $O(x_0\beta)$ at the attaining rolls. Near the identity this implies full registered angle $o(x_0^2)$. The primitive classification leaves precisely two letters, so the native axial coordinate is exactly zero. The doubled axial row then gives the exact lower bound $2|Z_c|$. The balanced two-letter construction has a transverse disagreement $o(x_0\beta)$ with aligned rolls, and $|Z_c|\asymp x_0\beta$. Its earlier rows and all other raw rows are bounded by $|Z_c|+o(x_0\beta)$, using the odd coefficient bound and the uniform quadratic estimate for the even contributions. Thus the doubled axial row is the sole extremal type on this attaining path and the exact radius is as stated. The same construction gives an upper bound for all prefixes through 141, uniformly strictly below $2|Z_c|$. At matched proper time with constant body speed, radius $o(x_0^2)$ would force the excluded leading rotation agreement and is therefore impossible.

For sampled routes put $g$ equal to the difference of the transverse weighted radii in absolute value and $z$ equal to the absolute weighted axial difference, both normalized by $x_0\beta$. Optimal independent rolls for the odd gap yield
$$
\Phi(g,z)=
\begin{cases}
2z,&g\le z,\\
z+\sqrt{2g^2-z^2},&g\ge z .
\end{cases}
$$
To obtain this, first align the transverse directions, giving their smallest difference length $g$. The angular minimax of the odd norm is nondecreasing in this length, and the aligning azimuth is chosen by equating the larger doubled horizontal coordinate to the corner bound when $g\ge z$. For $g\le z$ aligning along a transverse coordinate axis attains $2z$. At these rolls the even terms vanish in the normalized limit. A competing full-panel radius $O(x_0\beta)$ implies the leading area and clock relations, so the same shape exhaustion as for full Spin applies.

In the first middle-collapse chart $g=|b-1|/2+o(1)$ and $z\ge ||b|-k|/4+o(1)$, with equality at matching axial sign. In the second middle or outer chart $g=1/2+o(1)$, which gives $\Phi\ge1/\sqrt2+o(1)$ for any axial error. The first outer-collapse chart has a larger-scale transverse error. For the first middle chart $b<0$ gives $g\ge1/2+o(1)$, and $0\le b<1$ gives $2z\ge(k-1)/2+o(1)$. Values $b>k$ give $\Phi\ge\sqrt2g\ge(k-1)/\sqrt2+o(1)$. On $1\le b\le k$ write $g=(b-1)/2$, $z=(k-b)/4$. The axial branch decreases until $g=z$, at $b=(k+2)/3$. On the other branch the derivative of $z+\sqrt{2g^2-z^2}$ is positive, since it is $-1/4+(g+z/4)/\sqrt{2g^2-z^2}\ge -1/4+1/\sqrt2$. The minimum is $(k-1)/3$, strictly below $1/\sqrt2$, and the exact clock construction attains it to leading order. The 142-prefix gives the same lower bound, since it contains the whole odd norm. For any prefix through 141 the exact-clock choice $b=1$ gives negligible transverse gap and axial gap $(k-1)/4+o(1)$, so all earlier prefixes have strictly smaller leading strength.

At exact matched length, the two permissible first middle roots from the proper-time calculation give $\Phi$ in $(1.20292,1.20293)$ and $(3.95203,3.95205)$. The second middle chart has no length-match root. In the second outer chart $g=1/2$ and the minimizing signed axial choice gives $z=z_*$, so that chart gives the smaller full-panel coefficient. The existing aligned length lift realizes it, followed by the optimal independent rolls for the observation. If variable-speed schedules with waiting are allowed, the unconstrained sampled minimum also has a length deficit. Indeed $f_1((k+2)/3)<-2.13$, so the same time-scheduling construction realizes equal proper time, leaving its smaller observation radius unchanged.

### Exact sampled-route minimum near the transition

In the first middle-collapse clock chart let $g(b)$ and $z(b)$ now denote the unscaled weighted gaps at matching axial sign, and write $\tau(b)=|w_n(b)^2-w_c^2|$. For each sufficiently short span the minimizing sampled stretch for the raw panel is the unique local root $b_{
m raw}$ of $g+\tau=z$. Its exact radius is $2z(b_{
m raw})$. For the inversion-odd panel the minimizer $b_{
m odd}$ instead satisfies $g=z$. The shift and radius increase are
$$
b_{
m raw}-b_{
m odd}=-\left(\frac{2(k-1)}9+o(1)\right)x_0^2,
\qquad
E_{\rm raw}-E_{\rm odd}=\left(\frac{k-1}{9}+o(1)\right)x_0^3\beta.
$$

The previous leading minimax forces every sequence of minimizing competitors into this chart, with $b\to(k+2)/3$ and axial sign matched. At fixed endpoints the local clock solves for $2y/\beta$ as a smooth function of $b$, with limiting derivative one. The exact fan and volume formulas are analytic in those scaled seed variables. After subtracting the common balanced triangle, their transverse expansion has first derivative $(1/2+o(1))x_0\beta$ for $g$, and the volume gives $z'=-(1/4+o(1))x_0\beta$. The continuous target is held fixed in these derivatives. The scaled expansions follow from the explicit chord polynomials and the smooth positive fan denominators on a fixed neighborhood of $(k+2)/3$. In that neighborhood the weighted transverse radius for both routes is $x_0^2/2+o(x_0^2)$. Calling the two axial coordinates $Z_n,Z_c$, the unit quaternion identity is
$$
(R_n^2-R_c^2)+(Z_n^2-Z_c^2)
 =(1-w_n^2-w_c^2)(w_n^2-w_c^2).
$$
The transverse radii satisfy $R_n-R_c=g>0$ and the axial coordinates have size $O(x_0\beta)$. It follows that $\tau=x_0^2g(1+o(1))$ and $\tau'=O(x_0^3\beta)$. The signs in all three absolute gaps stay fixed nearby. Hence both roots are unique by monotonicity, and the mean-value theorem gives the two shifts above.

For the raw panel the doubled axial row and the four signed real-factor corners give the exact lower bound $\max(2z,g+z+\tau)$, also for forward-only traces since the requisite signs occur by 118. Its decreasing and increasing branches meet precisely at $b_{
m raw}$. To attain the bound at that root, align the transverse difference along a transverse coordinate axis. Here $g/z\to1$ and $g+\tau=z$. The doubled axes have zero even difference. Active real-factor corners contribute $g+z$ from the odd part and exactly $\tau$ from the even part. For all the other rows whose odd part is asymptotic to $2z$, the archived signed-axis enumeration bounds the limiting absolute even coefficient divided by $x_0^2g$ by $1/2$. This enumeration applies because the leading mean vector is on the chosen transverse axis and the axial-to-transverse difference ratio tends to one, with either axial sign. Thus those even contributions are strictly smaller than $\tau$ at sufficiently short spans. All remaining rows have a strict leading odd margin. This attains $2z$ for the full raw panel and for the 142-prefix. Without the even term the same argument at $g=z$ attains the exact odd minimum. The shorter-prefix bound from the previous section proves that 142 is the first full-strength prefix for both exact minima.

## Sharp short-prefix radii {#ou-rh-thin-native-short-prime-prefix}

In the explicit thin RH profile, keep signed endpoints and exact full-span clock. Register the common departure axis and permit a separate roll for each route. For a prefix of $J$ positive zeta zeros, minimize the common-report radius over the corresponding native route class. Divide by $x_0\beta$, where $2x_0$ is the direct endpoint chord and $\beta$ the source middle angle. The sharp leading coefficients below hold for forward raw traces, paired raw traces, and their inversion-odd panel. Put $k=k(2/3)=2.959338\ldots$.

| Prefix $J$ | Primitive gate words | Three sampled arcs in a signed word orbit |
|---|---:|---:|
| $1$–$4$ | $0$ | $0$ |
| $5$–$6$ | $k/8$ | $(k-1)/10$ |
| $7$–$12$ | $k/4$ | $(k-1)/(4+2\sqrt2)$ |
| $13$–$17$ | $k/4$ | $(k-1)/(4+\sqrt5)$ |
| $18$ | $k/4$ | $(k-1)/(4+\sqrt2)$ |
| $19$–$141$ | $k/4$ | $(k-1)/4$ |
| $J\ge142$ | $k/2$ | $(k-1)/3$ |

For the prefix through $J$, join each archived odd coefficient row to its negative. Write $K_J$ for the intersection of their unit half-spaces in $(X,Y,Z)$ coordinates. The odd radius is the gauge of this polytope at the weighted Spin difference. At $J=5$ the individual horizontal rows $(1,0,0)$, $(0,1,0)$ and the corner $(1,1,-1)$ span the three coordinates. From that index onward an $O(x_0\beta)$ raw radius forces the weighted difference to be $O(x_0\beta)$. In fact all exact-clock competitors have near-identity Spin of size $O(x_0^2)$. The even raw half-difference at each address is bounded by $O(x_0^2\|\Delta v\|)$, where $v$ is the Spin vector. The map $v\mapsto \sqrt{1-|v|^2}v$ has derivative uniformly close to the identity here. Thus the spanning rows control the weighted difference and the even terms can be absorbed in their norm estimate, including for forward traces. At the resulting scale the even contribution is $o(x_0\beta)$. If $J\le4$ all odd rows are horizontal. The balanced primitive route and the first sampled clock chart at stretch one both have $o(x_0\beta)$ transverse difference under aligning rolls, proving the zero coefficients.

The following vertex data use positive zeros through 142. Cosine phase signs for the twelve primes through 37 are certified by outward intervals. Normalize each nonzero odd row up to sign. The rows that first occur after zero 5 and up to zero 22 are
$$
\begin{array}{c|rrrrrr}
J&7&12&13&18&19&22\\\hline
\text{row}&(0,0,1)&(1,-1,-1)&(0,2,0)&(1,1,1)&(1,-1,1)&(2,0,0).
\end{array}
$$
The additional rows before 142 occur at 33, 55, 60 and 110. At 142 the row is $(0,0,2)$. On the bounded polytopes for $J\ge5$, set
$$
U_J=\max|Z|,\qquad V_J=\max\sqrt{X^2+Y^2},\qquad
M_J=\max\left(\sqrt{X^2+Y^2}+2|Z|\right).
$$
These convex functions have maxima at vertices. Intersect each triple of independent signed row planes and retain intersections satisfying every signed inequality. Exact rational vertex enumeration and radical comparison give the following maxima. A row persists until the next change below.

| First index | $U_J$ | $V_J$ | $M_J$ |
|---|---:|---:|---:|
| $5$ | $2$ | $\sqrt2$ | $5$ |
| $7$ | $1$ | $\sqrt2$ | $2+\sqrt2$ |
| $13$ | $1$ | $\sqrt5/2$ | $2+\sqrt5/2$ |
| $18$ | $1$ | $\sqrt5/2$ | $2+\sqrt2/2$ |
| $19$ | $1$ | $1$ | $2$ |
| $22$ | $1$ | $\sqrt2/2$ | $2$ |
| $142$ | $1/2$ | $\sqrt2/2$ | $3/2$ |

For larger prefixes, the first 142 rows already impose the full odd norm. Its bound on the even error gives the same limiting optimal value for every such prefix.

For primitive words, $O(x_0\beta)$ radius implies leading registered Spin agreement, so the arbitrary-word exhaustion leaves two letters. The normalized axial difference has absolute value $k/4+o(1)$ because a two-letter fan triangle has zero axial Spin. Thus the radius coefficient is at least $k/(4U_J)$. The balanced two-letter lift has transverse radial disagreement $o(x_0\beta)$. The two transverse radii are both asymptotic to $x_0^2/2$, so independent rolls can realize any prescribed leading difference vector of size $O(x_0\beta)$ in the transverse plane. This follows directly from the interval of possible difference lengths, from the absolute difference of the radii to their sum, and common rotation of the difference. Scaling a vertex attaining $U_J$ gives the matching upper bound.

For a sampled route the shape classification again applies at $O(x_0\beta)$ radius. In the first middle-collapse chart let $b$ be the signed middle stretch. In normalized units its minimal transverse difference is $g=|b-1|/2+o(1)$, and its axial difference has absolute value $z\ge ||b|-k|/4+o(1)$, with equality at matching axial sign. For the full difference vector let $h=\sqrt{X^2+Y^2}\ge g+o(1)$. The triangle inequality gives $h+2|Z|\ge (k-1)/2+o(1)$ for either sign of $b$. Hence the gauge coefficient is at least $(k-1)/(2M_J)$. For an attaining vertex $(X_*,Y_*,Z_*)$, multiply it by $C=(k-1)/(2M_J)$ and put $h=C\sqrt{X_*^2+Y_*^2}$. Choose $b=1+2h$, which lies in $[1,k]$ and gives $(k-b)/4=C|Z_*|$. The exact-clock branch with that $b$ and matching axial sign realizes those two differences with aligning rolls. The common azimuth makes the transverse coordinates equal to the scaled vertex to leading order. Central symmetry allows the vertex sign required by the axial coordinate. This attains the lower bound with the raw even terms included.

The second middle and second outer charts have $h\ge1/2+o(1)$ and coefficient at least $1/(2V_J)$. In the table $M_J>(k-1)V_J$ at every index, so those charts have strictly larger coefficient. The first outer chart has transverse difference on a larger scale. This proves the sharp minimum for each archived prefix.

### Full-rank prefixes at matched constant-speed proper time

Now require the same proper time at the same fixed ultrastatic arrival time, traversing each route at constant induced body arclength speed. For primitive words the radius of any prefix $J\ge5$ is bounded below by a positive multiple of $x_0^2$ on all feasible words, since the spanning rows would otherwise force the excluded leading registered Spin match. For sampled routes the following are the sharp coefficients in units $x_0\beta$. Here $b_-$ is the smaller length-matching root in the first middle-collapse chart, and $z_m=(k-b_-)/4$, $z_o=(k-\sqrt{k^2-1})/4$.

| Prefix $J$ | Sampled coefficient at matched proper time |
|---|---:|
| $5$–$6$ | $z_m/2$ |
| $7$–$11$ | $1/(2\sqrt2)$ |
| $12$–$18$ | $\sqrt{1/4-z_o^2}$ |
| $19$–$21$ | $1/2+z_o$ |
| $J\ge22$ | $z_o+\sqrt{1/2-z_o^2}$ |

The clock and equal-length expansions leave the two first middle-collapse roots and the second outer-collapse chart. In the lower middle root the transverse minimum is $g_m=(1-b_-)/2$ and the smallest axial discrepancy is $z_m$. In the other middle root the transverse minimum exceeds two. The outer chart has transverse minimum $1/2$ and smallest axial discrepancy $z_o$. The two length roots in the middle chart also lift at fixed exact clock. For each of their neighborhoods the exact length difference divided by $\mu\beta$ converges uniformly to the signed length function $f_1(b)$ from the proper-time calculation, with each root simple. Taking an oriented endpoint registration continuously in $b$, a fixed small sign bracket produces an exact length solution with the stated limit. The outer lift was constructed above. Thus the required geometries exist before choosing independent observation rolls.

At $J=5$ the rows $X+Y$ and $X+Y-Z$ give radius at least $|Z|/2$. For the smaller middle root the choice $(X,Y,Z)=(z_m/2,0,z_m)$ attains it since $z_m/2>g_m$. Achieve this difference by independent rolls. The larger middle root has higher transverse cost by the vertex table, and the outer chart costs at least $1/(2\sqrt2)>z_m/2$. At $J=7$ the pure axial row excludes the smaller middle chart from any coefficient below $z_m$. The outer chart achieves $1/(2\sqrt2)$ at opposite horizontal coordinates of that magnitude and $|Z|=z_o$. The horizontal bound $V_J=\sqrt2$ proves optimality through 11.

From index 12, the two corners with a common sign on $X,Z$ and opposite signs on $Y$ require $|X-z_o|+|Y|\le E$ for the smallest signed outer axial gap, after simultaneous sign reversal when necessary. The bounds $|X|,|Y|\le E$ and $E\ge z_o$ imply $X^2+Y^2\le E^2+z_o^2$. To see this, maximize on the upper envelope $|Y|=E-|X-z_o|$ for $z_o-E\le X\le E$. The squared norm is convex on each of the two linear pieces, so only their endpoints are needed. The point $(E,-z_o,z_o)$ attains the lower bound $E=\sqrt{1/4-z_o^2}$ and satisfies the new rows at 13 and 18. The opposite axial sign of the outer lift gives axial magnitude $(k+\sqrt{k^2-1})/4$ and is excluded by the pure axial row. The lower middle root still costs at least $z_m$ and the upper root remains more expensive.

At index 19 all four corners impose $|X|+|Y|+|Z|\le E$. The outer chart attains $1/2+z_o$ by horizontal axis alignment. The lower middle root costs at least $g_m+z_m$, which is larger. Index 22 adds the remaining doubled horizontal row, so its sharp angular minimum on the outer chart is $z_o+\sqrt{1/2-z_o^2}$. This follows by making the larger doubled horizontal term equal to the corner bound. The later rows lie below this optimum on the attaining direction. The axial doubled row at 142 has value $2z_o$ there, and the lower middle root still has strictly larger corner bound. Each comparison uses the isolated intervals for the two length roots. The even terms are negligible at these bounded coefficients, so the same table holds for both raw conventions.

## Minimum number of selected zero addresses {#ou-rh-thin-native-minimal-prime-addresses}

Keep the explicit thin RH endpoints and exact reset clock, and allow independent rolls about the common departure axis. Among fixed subsets of the archived zero addresses, the minimum size that preserves the complete panel's sharp leading radius is three for primitive words and seven for sampled three-arc routes. This holds for forward traces, paired traces, and the odd part alone. In the primitive case the three indices $13,22,142$ give the exact full radius for sufficiently short spans. For sampled routes, seven addresses also give the exact full radius for sufficiently short spans. With both traversals or just the odd part, select the three doubled coordinates and the four corners at $5,12,18,19$. For forward raw traces choose the four signed corners specified below.

### An exact-clock primitive route for one axial reading

The necessity of three indices uses a longer primitive route with exact axial agreement. Let $t=x_0$, start with imaginary coordinates proportional to $(x,y,1)$, and use the four order-three right multipliers $C,B,B,C$, where
$$
C(x,y,z)=(y,z,x),\qquad B(x,y,z)=(-z,-x,y).
$$
Their cumulative terminal action is $\operatorname{diag}(1,-1,-1)$. The physical letter at each step is the conjugate of its right multiplier by the previous cumulative action. It is one of the eight order-three rotations implemented by the equal left and right trigrams of the primitive alphabet. Thus all four primitive steps are admissible and all have positive leading chord.

Write $s=t/\sqrt{1+y^2}$ for the imaginary scale and choose the common real part to make every vertex unit. The direct chord is exactly $2t$. Before this scaling, the difference of the sum of the squared chords from the direct squared chord is $4(2x^2+(y-1)^2)$. The cross vector of the closed polygon dotted with the direct chord is $4(y-1)(x^2+xy+x-y)$. These identities follow by multiplying the listed actions. Put $x=tX$ and $y=1+t^2Y$. At $(x,y)=(0,1)$ each unscaled letter chord has squared length two. Dividing the product clock residual by $t^4$ gives the smooth extension with limiting value $3/2-2X^2$. The first term comes from the six pairs of leading overlap deficits. The second is the quadratic chord-cost excess after scaling.

The weighted axial Spin divided by $t^4$ extends smoothly in $(t,X,Y)$. For fixed $(x,y)$ the closed polygon is a product of fan triangle lifts. Its leading Spin vector is $s^2/4$ times the tangent cross vector, with a remainder of order $s^4$ analytic after division by $s^4$. This can be seen by transporting the starting unit quaternion to the real axis with the short plane rotation. Imaginary tangent projections in that frame are $s$ times functions of $s^2$, the departures have the same form, and the triangle denominators and scalar parts are smooth in $s^2$. The contribution from the leading axial polynomial after this scaling is $-Y/(4\sqrt2)$, up to the simultaneous orientation sign of the chosen frame. The remaining limit is independent of $X,Y$ since $(x,y)\to(0,1)$. Thus at $X=\sqrt3/2$ the product residual has nonzero $X$ derivative and the axial residual has nonzero $Y$ derivative. The scaled continuous target is bounded and tends to a signed value of magnitude $k/4$. The implicit function theorem supplies, at each sufficiently short span, an exact-clock route with its weighted axial coordinate exactly equal to the target. The four leg angles are strict and acute by their positive leading squared chords. At this seed the unscaled closed cross vector has squared norm $24$, so the four-letter route's transverse spin radius is $(\sqrt6/4+o(1))t^2$, while the target's is $(1/2+o(1))t^2$.

### Three indices for primitive words

The three doubled coordinates give a norm on the weighted Spin difference with zero even contribution. A competitor with radius $O(t\beta)$ then has leading registered Spin agreement and must use two primitive letters. Its axial coordinate is zero. The doubled axial index gives the exact lower bound $2|Z_c|$, attained by the balanced two-letter word. This proves sufficiency.

Consider any one or two selected rows. If their horizontal coefficient projections are independent, use the balanced two-letter word. Solve the two linear equations in the horizontal difference to cancel the axial odd difference. The solution has size $O(t\beta)$, and independent rolls realize that horizontal difference to leading order because the transverse radii agree to $o(t\beta)$. The even half-differences are then $o(t\beta)$.

If the horizontal projections span at most one dimension, use the four-letter axial lift. Align both transverse vectors perpendicular to that line, so every selected odd difference is exactly zero. For any gate factors $(a_0,a)$ and $(b_0,b)$, the even half-difference at those rolls is
$$
2\big((a\cdot e)(b\cdot e)-a_0b_0\big)
\big(\rho_n^2-\rho_c^2\big)+o(t^4),
$$
where $e$ is the shared transverse direction and $\rho_n,\rho_c$ are the unweighted transverse radii. The two weighted axial coordinates agree and are $O(t^4)$, so the axial products and their differences enter only at $o(t^4)$. The absolute gate coefficient preceding the difference of squares is at most two by Cauchy–Schwarz and the unit factor norms. Also $(\rho_n^2-\rho_c^2)/t^4\to1/8$. Thus all selected raw half-differences are at most $(1/4+o(1))t^4$, strictly below the full coefficient $k/2$ in the same units. This covers both forward and paired panels. Two indices are therefore insufficient at leading order.

### Seven indices for sampled routes

The three doubled coordinate rows and one from each of the four corner types impose the full odd norm. Coercivity absorbs the even terms at the leading scale, and the known sampled optimum gives the upper bound. For necessity regard every row up to sign. The archived row types either have a single doubled coordinate or have entries of absolute value at most one.

If the doubled axial row is absent, the first clock chart at $b=1$ has negligible transverse difference and a leading axial coordinate difference $(k-1)/4$ in units $t\beta$. Thus this subset gives a coefficient at most $(k-1)/4<(k-1)/3$. If a doubled horizontal row is absent, take the second middle-collapse chart with exact leading axial agreement and aligned transverse difference along the missing horizontal axis. Its normalized difference vector has just one entry of magnitude $1/2$ to leading order. The selected radius coefficient is at most $1/2<(k-1)/3$.

If a corner type is missing, choose coordinate signs matching that missing corner and consider the point with coordinate magnitudes $(1/2,\varepsilon,1/2)$ for $0<\varepsilon<1/2$. All the remaining unit inequalities hold. A noncorner row with entries of magnitude at most one has support in at most two coordinates, so its bound follows from those magnitudes. Each remaining corner disagrees in at least one sign, even up to overall sign, and its absolute value is at most one. The doubled axes also bound this point by one. But its support value $\sqrt{X^2+Y^2}+2|Z|$ exceeds $3/2$. The first clock chart realizes a scaled version of this vector, by the same stretch and roll construction as for prefixes. Its radius coefficient is strictly smaller than $(k-1)/3$. In these constructions the even half-differences are negligible at the leading scale. Thus all seven row types are necessary.


### Exact attainment with seven sampled addresses

For the odd part, the seven selected rows give the full odd norm for every pair of rolls, so they preserve the exact infimum. For paired raw traces choose the real-factor corners at $5,12,18,19$, in addition to $13,22,142$. For forward raw traces compare native minus continuous weighted Spin in the registered coordinates. Near the minimizing chart the native transverse radius is larger, so $w_n^2-w_c^2<0$. Write $\sigma=\operatorname{sgn}(Z_n-Z_c)$. Select the four forward corners at $5,19,20,59$ if $\sigma=-1$, or at $12,18,79,118$ if $\sigma=+1$. In the exact optimal chart the target axial sign is fixed and the native axial magnitude is smaller, so this choice can be fixed for all sufficiently short spans in that orientation.

In each case the selected doubles first force weighted Spin discrepancy $O(t\beta)$ for any competitive route. The selected corner types then force the full odd norm to leading order and hence the first middle-collapse chart with stretch near $(k+2)/3$ and matching axial sign. Under that matching, the signed corners impose the exact lower bound $g+z+\tau$ for every allowed roll, while the doubled axial row imposes $2z$. Thus the selected panel inherits the previous section's exact lower bound at $g+\tau=z$. The full panel attains that bound, giving equality for the selected rows. The strict leading loss without any of the seven types also proves necessity for exact attainment.

### Best sampled coefficient by address count

With at most two selected addresses the sharp leading sampled coefficient is zero. With a budget of three to six addresses it is $(k-1)/(2+\sqrt2)=0.5738768538\ldots$ and is attained by the three doubled coordinates. With seven or more addresses it reaches $(k-1)/3$.

For at most two addresses with independent horizontal rows, use the exact-clock stretch $b=1$ and select a small transverse difference canceling the two odd readings, as for the balanced primitive route. If the horizontal rows span at most one dimension, use the axial-matched second middle chart and align transverse vectors perpendicular to that line. These sampled routes have full Spin difference $O(t\beta)$ even when its projection vanishes, so the raw even terms are $o(t\beta)$ in both constructions.

For the three doubled coordinates the unit polytope is the cube $|X|,|Y|,|Z|\le1/2$. Its support value from the prefix calculation is $M=1+\sqrt2/2$ and its transverse maximum is $V=\sqrt2/2$. The first middle chart therefore gives $(k-1)/(2+\sqrt2)$ while the second middle and second outer charts cost at least $1/\sqrt2$, with the first outer chart excluded at this scale. The coefficient is attained at $b=(k+\sqrt2)/(1+\sqrt2)$ with the transverse difference along a diagonal. A selection with a missing doubled coordinate has coefficient at most $1/2$ by the witnesses above. If all three doubles are selected and there are at most six addresses, some corner is missing. The cube vertex with all three magnitudes $1/2$ and that missing sign pattern satisfies every selected inequality, because the other corners have absolute reading $1/2$ there and mixed rows use at most two coordinates. Its support attains the cube maximum, giving a sampled witness at the same coefficient. Thus adding up to three addresses to the doubled-coordinate panel cannot improve its leading strength.

## Six exact paired observations at matched proper time {#ou-rh-thin-native-isoproper-exact-prefix}

Keep the thin RH endpoints and the exact reset clock. At a common fixed arrival time traverse each path at constant body arclength speed and require equal proper time. For sufficiently short spans, the infimum of the full raw-panel radius over sampled three-leg routes and independent observation rolls is attained by the prefix through positive zero 22 when both traversals are retained. Six selected zeros, namely $5,12,13,18,19,22$, give exactly the same infimum. No subset of five zeros attains it. The first prefix with this property is 22.

Let $R_i$ and $Z_i$ be the transverse radius and axial coordinate of the weighted Spin vector $w_i v_i$. Set $g=|R_1-R_2|$, $z=|Z_1-Z_2|$, $\tau=|w_1^2-w_2^2|$ and $q=z+\tau$. At arbitrary rolls write $X,Y$ for the absolute transverse coordinates of the weighted difference. The six selected zeros include four real-factor corners and the two doubled transverse axes. Taking both traversals gives the lower bound
$$
\max(2X,2Y,X+Y+q).
$$
In particular $X+Y\ge g$. Exact constant-speed proper-time equality is exact body length equality. A sequence with bounded six-row radius in units of $x_0\beta$ has weighted Spin discrepancy $O(x_0\beta)$ by those rows. The exact clock forces every sampled leg to have angular size $O(x_0)$, so its return Spin lies on the near-identity branch. The same length and Spin chart exhaustion therefore applies as for the full panel.

Write $k=k(2/3)$ and let $b_-<b_+$ be the first middle-collapse roots of the length equation. At $b_-$ the selected rows cost at least $(1-b_-)/2+(k-b_-)/4>0.82$ to leading order. At $b_+$ the transverse gap alone is larger than $2$. The second middle chart has no length root. In the second outer chart, including reversal, the opposite axial sign costs at least $(k+\sqrt{k^2-1})/4>1$. The aligned length lift in the matching-sign outer chart gives a full-panel leading coefficient below $0.75$. This separates all the competing chart limits already on the selected six rows.

For a pair in the winning outer chart write $z_o=(k-\sqrt{k^2-1})/4$. There $g/(x_0\beta)\to1/2$, $z/(x_0\beta)\to z_o$, $R_i/x_0^2\to1/2$ and $Z_i=O(x_0\beta)$. The unit-quaternion norm identity gives $\tau\sim x_0^2g$. Thus $0<q<g$ and the angular minimum of the six-row lower bound is
$$
q+\sqrt{2g^2-q^2}.
$$
Choose aligned rolls with the larger and smaller transverse coordinates differing by $q$. The doubled axial row lies strictly below this radius. For the other rows use the [exact full-panel comparison](appendix-g-reflected-route-transport.md#exact-full-panel-radius-for-the-cubic-equal-length-pair). Its balanced-case bound uses only the limits of $R_i/x_0^2$, the axial size and $0<\lim z/g<1$. At this interior limiting ratio the only active odd rows are a doubled transverse axis and the matching corner. A non-real-factor active corner has absolute even term at most $(1/\sqrt2+o(1))\tau$, while the real-factor corner gives exactly $\tau$. All other rows have strict slack. The selected and full radii are therefore exactly equal for every candidate approaching the winning chart limits. The chart separation transfers this equality to the infima over all exact-length routes.

For the strict comparisons, a minimizing route exists for each sufficiently small fixed positive span. The sampled vertices lie on a compact sphere and the word types are finite. In a minimizing sequence the chart separation keeps the short leg at a positive multiple of $\beta$ and both other legs at positive multiples of $x_0$. A convergent subsequence thus retains the three positive acute legs, the same word type, the clock, and the exact length. With the aligned attaining rolls for this pair, the two attaining row types in any open horizontal quadrant are the doubled larger transverse coordinate and that quadrant's real-factor corner. If a proposed subset lacks a doubled axis, choose that axis as the larger coordinate and tilt slightly toward it. If a corner is missing, choose its quadrant and tilt slightly toward the diagonal. In either case the remaining active row strictly decreases, and the other rows retain their slack. There are two doubled-axis types and four distinct corners for the fixed nonzero signed axial difference, so at least six indices are required. Before 22 the first doubled transverse coordinate is absent. The same tilt proves a strict inequality for the prefix through 21 and hence for every shorter prefix.

## The exact forward-only prefix at matched proper time {#ou-rh-thin-native-isoproper-forward-prefix}

For the same fixed-arrival, constant-speed proper-time match, the shortest exact forward-only prefix ends at positive zero 118 in the stated orientation of the thin RH profile. The six selected indices $12,13,18,22,79,118$ give the full raw-panel infimum. Reversing the ambient orientation while keeping the address convention fixed gives prefix 59 and the six indices $5,13,19,20,22,59$. Reversing the order of travel with its departure tangent leaves the applicable signed corner set unchanged.

To identify the sign, label the larger transverse radius by $R_1$. In the matching-sign outer chart the transverse expansion gives $R_1=R_c$, the continuous target's radius, since $R_c-R_n\sim x_0\beta/2$. The profile source has the ordered volume $-4w(x_s-z_s)(x_s z_s-y_s^2)>0$. Its continuous repair multiplies the leading middle chord by the positive stretch $k$ and preserves the leading volume sign. The [signed axial formula](appendix-g-reflected-route-transport.md#one-complete-round-return-distinguishes-the-equal-length-routes) therefore gives $Z_c>0$ in the ambient quaternion orientation. The native magnitude is smaller and has the same sign. Thus $Z_1-Z_2=Z_c-Z_n>0$, while $w_1^2-w_2^2=-\tau<0$. Reversing a path conjugates its inverse return by direct-arc transport and reverses the departure tangent under the same transport. The two sign changes cancel in the signed axial coordinate, and the transverse radius is preserved. This verifies the sign for both first- and last-leg collapse.

Normalize a real-factor corner's odd row to $(1,\chi,\zeta)$, and let $\epsilon$ be its normalized signed even offset in units of $\tau$. With $\sigma=\operatorname{sgn}(Z_1-Z_2)$, a corner gives the full sum bound in the quadrant with horizontal signs $s_x,s_y$ precisely when $(\chi,\zeta,\epsilon)=(s_xs_y,\sigma s_x,s_x)$. The archived first occurrences with $\epsilon=\sigma\zeta$ end at 118 for $\sigma=+1$ and at 59 for $\sigma=-1$. Along with the two doubled horizontal axes, the four corresponding corners give $\mathcal P(g,z+\tau)$ for any competing rolls in the winning outer chart. At the aligned angle this is attained on the full panel by the exact balanced comparison above.

The claim also holds when minimizing over routes. In either selected forward set the four corner rows, considered up to sign, span the weighted Spin discrepancy and give the lower bound $|X|+|Y|+|Z|$ up to the even error. The exact clock gives both Spin vectors size $O(x_0^2)$, so the maximum even error is $O(x_0^2\|\Delta(wv)\|)$. This makes the same chart exclusion valid for these forward-only rows. It forces minimizing sequences into the signed outer chart, where the signed forward rows impose the exact bound. For strictness, choose a full-panel minimizing route and the aligned angle in the quadrant of the last missing signed corner, with the first transverse coordinate larger. The missing corner and the doubled first axis are the only row types that attain the radius in this quadrant. For the preceding prefix a small common tilt toward the diagonal decreases the doubled first-axis row, and the other present rows retain their strict slack. The same omission argument in all quadrants shows that six remains the minimum number of selected forward indices.

The forward and paired raw infima also have the same leading excess over the inversion-odd infimum in this length-matched regime. In units of $x_0^3\beta$ the excess tends to
$$
\frac12\left(1-\frac{z_o}{\sqrt{1/2-z_o^2}}\right),\qquad
z_o=\frac{k-\sqrt{k^2-1}}4.
$$
For each competing pair near the winning chart, differentiate $q+\sqrt{2g^2-q^2}$ in $q$ from $z$ to $z+\tau$. The limits $g/(x_0\beta)\to1/2$, $z/(x_0\beta)\to z_o$ and $\tau/(x_0^3\beta)\to1/2$ give this coefficient uniformly along minimizing sequences for either convention. Evaluating at odd and raw minimizers bounds the difference of the two infima from above and below by this same first correction.

## The first raw correction across the matched-time forward prefixes {#ou-rh-thin-native-isoproper-forward-correction}

Retain the matched constant-speed proper time, the exact reset clock and independent observation rolls. Let $E_J$ be the optimized forward-only raw radius through zero $J$, and let $E_{\rm odd}$ be the optimized inversion-odd radius of the full panel. Put $\lambda=2z_o$, $C=\sqrt{2-\lambda^2}$, $\kappa=(C^2+\lambda C-1)/2$ and $\gamma=(1-\lambda/C)/2$, with $z_o=(k-\sqrt{k^2-1})/4$. For each fixed $J\ge22$,
$$
E_J-E_{\rm odd}=(\gamma m_J+o(1))x_0^3\beta.
$$
The forward corrections are

| Orientation | Prefix | $m_J$ |
|---|---:|---:|
| Stated RH orientation | $22\le J\le87$ | $-1$ |
| Stated RH orientation | $88\le J\le117$ | $\kappa$ |
| Stated RH orientation | $J\ge118$ | $1$ |
| Reversed ambient orientation | $22\le J\le58$ | $-1$ |
| Reversed ambient orientation | $J\ge59$ | $1$ |

In particular the loss relative to the full raw panel at the last incomplete prefix is $(\gamma(1-\kappa)+o(1))x_0^3\beta$ at 117, and $(2\gamma+o(1))x_0^3\beta$ at 58 in the reversed ambient orientation.

Use the same notation $g,z,\tau$ as for the exact paired panel. By 22 the four geometric corners and the two doubled transverse axes are available, so the even error estimate and the length-chart separation force any near-minimizing sequence for these prefixes or for the odd panel into the winning signed outer chart. In that chart $z/g\to\lambda\in(0,1)$ and $\tau/(x_0^3\beta)\to1/2$. Consider a fixed pair there. Write its rolled weighted transverse difference as $h e$, with $e$ a unit vector in the transverse plane. The odd minimum at length $h$ is $z+\sqrt{2h^2-z^2}$ for $h\ge g$ near $g$. This is strictly increasing in $h$. The even error is $O(x_0^2(h+z))$, so any minimizing sequence has $h/g\to1$ and angular position tending to the odd balance angle, up to quadrant and interchange of the transverse axes.

This leading condition suffices to control the effect of independent rolls on the first correction. If $e_i$ are the separate transverse unit directions and $R_1>R_2$ their weighted radii, then
$$
h^2-g^2=R_1R_2\|e_1-e_2\|^2 .
$$
Hence $R_2\|e_1-e_2\|=o(g)$ and both $e_i=e+o(1)$. The unweighted Spin difference is $h e+(Z_1-Z_2)e_3+o(g)$ and the mean spin vector is $(x_0^2/2)e+o(x_0^2)$. The leading even term at the limiting angle can therefore be evaluated from these two vectors for independently rolled pairs as well as aligned pairs.

In a fixed quadrant, the only active odd row types at that angle are the doubled larger transverse coordinate and the corner matching the quadrant and the axial sign. A real-factor row of this corner type shifts its positive odd half-gap by exactly $+\tau$ or $-\tau$. For a corner with neither factor real, let $\rho$ be its actual odd row and $r,s$ its scalar factors. Its vector factors are $-s\rho,-r\rho$, with $|rs|=1/4$. The signed even offset divided by $\tau$ tends to $2rs(C^2+\lambda C-1)$ times the sign of the odd half-gap. Thus the possible offsets are $-1,-\kappa,\kappa,1$ to first order. Write $m$ for the largest available offset in the chosen quadrant at prefix $J$. The other rows have a strict leading odd margin. The local objective consequently agrees up to $o(\tau)$ with
$$
\max(2X,2Y,X+Y+z+m\tau).
$$
Minimizing this expression gives $\mathcal P(g,z+m\tau)$. For the lower bound, the angular minimum is increasing with $h\ge g$ and the even expansion holds along every near-minimizing independent-roll sequence. For the upper bound, align the rolls at $h=g$ and take the angle that balances the larger doubled component and the modified corner. The quadrant with the smallest available maximum $m$ wins.

The interval-certified zero addresses give the table by recording each quadrant's running largest offset. In the stated orientation the last quadrant to attain $1$ is $(-,-)$. Its opposite-offset real corner occurs by 5. The non-real corner at 88 raises its offset to $\kappa$, and the real corner at 118 raises it to $1$. The other incomplete quadrant has reached $1$ by 79. In the reversed ambient orientation the last quadrant is $(+,-)$, with opposite-offset real corners at 12 and 47 and the required real corner at 59. The same row enumeration confirms the minima for all intervening prefixes.

Finally, expand $\mathcal P(g,z+m_J\tau)-\mathcal P(g,z)$ in its second argument. Its derivative tends to $1-\lambda/C$. This and the limit of $\tau/(x_0^3\beta)$ give $\gamma m_J$ for each pair approaching the winning chart. The expansion holds along both raw and odd minimizing sequences, so evaluating the two objectives on each other's minimizing sequences transfers the same correction to their route infima.

## The independent-roll gain from the corner at zero 88 {#ou-rh-thin-native-isoproper-relative-roll}

Use the stated RH orientation and retain exact constant-speed proper time and reset clock. For a fixed forward prefix $88\le J\le117$, let $E_J^{\rm align}$ require that the two weighted transverse Spin vectors share their rolled direction, and let $E_J$ allow independent rolls. With $\lambda=2z_o$ and $C=\sqrt{2-\lambda^2}$,
$$
E_J^{\rm align}-E_J=
\left(\frac{\lambda^2(1-\lambda^2)^2}{8C}+o(1)\right)x_0^5\beta .
$$
The optimum relative roll has absolute angle $(\lambda(1-\lambda^2)+o(1))g$, where $g$ is the weighted transverse radius gap of an optimizing pair.

The previous prefix correction confines both minima to the matching-sign outer chart and to the negative horizontal quadrant. The largest corner offset in this quadrant is due to the unique reinforcing non-real corner at 88. The other corners either have a strict leading odd margin or have an even offset below this corner by a positive multiple of $\tau$. Locally the only two rows that can attain the maximum are therefore this corner and the doubled larger transverse axis. Both choices of the larger axis have the same aligned minimum.

For a fixed pair, order the weighted transverse radii as $R_1>R_2$ and take the first coordinate as the larger one. Set $x=x_0$ and write the transverse difference direction as $e=(-\cos\theta,-\sin\theta)$. Use $e_\perp=(\sin\theta,-\cos\theta)$. Both rolled weighted vectors have the same component $t$ along $e_\perp$. Their longitudinal components are $L_i=\sqrt{R_i^2-t^2}$, and $h=L_1-L_2$. Near the odd balance, $t=o(x^2)$, $h/g\to1$, and $a=\cos\theta-\sin\theta\to\lambda$, $c=\cos\theta+\sin\theta\to C$. The exact two competing half-gaps are
$$
D=2h\cos\theta,\qquad
K=hc+z+\tfrac12(P_1^2-P_2^2-\tau),\qquad
P_i=\frac{cL_i+at+Z_i}{w_i}.
$$
Indeed the oriented odd corner is $(-1,-1,1)$ and the factor scalars have a reinforcing normalized product of $1/4$. The non-real corner factors are proportional to its odd row, so the even quadratic term is the difference of the displayed squared projections and the scalar-square difference.

For every small $t$ under consideration the locally optimal angle balances $D=K$. The derivative of $D$ in $\theta$ is negative, the derivative of $K$ is positive, and the derivative of their difference is $-gC+o(g)$. Write $B(t,\theta)=(P_1^2-P_2^2-\tau)/2$. At fixed angle,
$$
B(t,\theta)-B(0,\theta)=O(g|t|+x^2(h-g)),\qquad B_\theta=O(x^2g).
$$
For the first estimate, write $P_1^2-P_2^2=(P_1-P_2)(P_1+P_2)$. The change of the sum is $O(|t|)$ and the change of the difference is $O(h-g+\tau|t|)$. The balance equation then bounds the change of angle by $O((h-g)/g+|t|)$. Consequently the angular minimum increases from its aligned value by at least a positive constant times $h-g$ minus $O(g|t|)$. Since $h-g$ is bounded below by a positive constant times $gt^2/x^4$, every optimum has $t=O(x^4)$.

Put $t=x^4 u$. The expansions
$$
h-g=(2u^2+o(1))gx^4,qquad
B(t,\theta(t))-B(0,\theta(0))=(\lambda(C+\lambda)u+o(1))gx^4
$$
hold uniformly for bounded $u$. The second uses $P_1-P_2=(C+\lambda+o(1))g$ and the common displacement $at$ in both projections. The equalizing angle moves only by $O(x^4)$, which changes $B$ by $o(gx^4)$. The partial derivatives of the angular radius $q+\sqrt{2h^2-q^2}$, with respect to $h$ and $q$, tend to $2/C$ and $1-\lambda/C$. Hence the change of minimum from the aligned value, in units of $gx^4$, is
$$
\frac{4}{C}u^2+\frac{2\lambda(1-\lambda^2)}{C}u+o(1).
$$
It is minimized at $u=-\lambda(1-\lambda^2)/4+o(1)$. If the second transverse coordinate is the larger one, the linear term and $u$ reverse sign and the gain is identical. The actual angle between the two rolled transverse directions is $|\arcsin(t/R_1)-\arcsin(t/R_2)|=(4|u|+o(1))g$. Finally $g/(x_0\beta)\to1/2$ gives the claimed gain. Both the aligned and independent route minima satisfy the same chart limits, so comparing the two radii along both minimizing sequences transfers the fixed-pair expansion to their route infima.

## Long primitive words with exact clock and matched body length {#ou-rh-thin-native-primitive-backtrack-length}

Keep the explicit thin RH profile, the exact full-span reset clock, and equal proper time under constant body arclength speed at the same arrival time. There are feasible primitive words with arbitrarily many legs in the short-span limit. They alternate a gate and its inverse on one diagonal line for an odd number $N$ of steps, then take one primitive step on another line. For these words the optimized raw-panel radius, already to leading order at the prefix through zero 22, is $(1/\sqrt2+o(1))x_0^2$. This is sharp within the sector in which the smallest normalized gate cost goes to zero.

Take the rotation $C(a,b,d)=(b,d,a)$ and $B=SCS$ with $S=\operatorname{diag}(1,-1,-1)$. Let $\eta=(1,1,1)/\sqrt3$, and choose a unit vector $v\perp\eta$. Put $u=\sqrt{1-\varepsilon^2}\eta+\varepsilon v$. In the relative primitive orbit the first vertex has imaginary seed $r u$, the alternating part ends at $r C u$, and the last step ends at $r B C u$. Choose $r=2x_0/|BCu-u|$ to fix the signed endpoint overlap $1-2x_0^2$. An oriented endpoint mounting identifies this pair with the prescribed endpoints.

Let $A=(C-I)v$, $d_0=B\eta-\eta$, and $s=A\cdot d_0/(\sqrt3|d_0|)$. Then $|A|=\sqrt3$, $|d_0|^2=8/3$ and the projection of $d_0/|d_0|$ onto $\eta^\perp$ has norm $1/\sqrt3$. Thus the direction of $v$ can be chosen continuously for any $s$ in a compact subinterval of $(0,1/\sqrt3)$. The normalized cheap squared chord is $p=3\varepsilon^2$. Write $q=|BCu-Cu|^2$ and $Q=|BCu-u|^2$. Then $Q-q=2\varepsilon A\cdot d_0+O(\varepsilon^2)$. For $L_r(a)=-2r^{-2}\log(1-r^2 a/2)$ the exact clock is
$$
N L_r(p)=L_r(Q)-L_r(q).
$$
Set $\varepsilon=t/N$, divide by $\varepsilon$, and extend at $1/N=0$ and $x_0=0$. The left side tends to $3t$ and the right side to $2\sqrt3|d_0|s$, with smooth extensions and nonzero derivative of the residual with respect to $t$. The positive root therefore persists uniformly on the chosen interval for large odd $N$ and short spans. Every leg then has positive acute angle. The $N$ cheap steps are traversals of the same minor arc in alternating directions.

Let $\lambda_b=1/\sqrt2$ and $\mu=\lambda_b-1/2$ be the limiting meridional and angular body scales. The expensive step tends to the direct chord in direction, and the height axis tends to that chord. Its length divided by $x_0$ tends to $2\lambda_b$. The cheap step has longitudinal cosine tending to $s$, and $N r\sqrt3\varepsilon/x_0\to4s$ by the clock root. Using the short-span inverse-Gauss metric, the total primitive length divided by $x_0$ tends uniformly to
$$
2\lambda_b+4s\sqrt{\mu^2+(\lambda_b^2-\mu^2)s^2}.
$$
The continuous target has two long legs with leading angle $\sqrt2 x_0$ and leading height gains $x_0$. Its limit is $2\sqrt{\lambda_b^2+\mu^2}$. The primitive expression at $s=1/40$ is strictly smaller and at $s=1/8$ strictly larger. By continuity the exact lengths match at some intermediate direction for every sufficiently short span and sufficiently large odd $N$. Taking $N$ to infinity with decreasing span gives the claim at exact proper time.

Each pair of cheap backtracks has exactly identity round transport. The remaining two-leg fan has Spin vector $O(x_0^2/N)=o(x_0^2)$. The continuous target has weighted transverse radius $(1/2+o(1))x_0^2$ and axial coordinate $o(x_0^2)$. Both doubled transverse rows, present by 22, force a radius at least $(1/\sqrt2+o(1))x_0^2$. Rolling the transverse difference to a diagonal attains this leading coefficient, since the geometric corner bound and the larger doubled transverse row coincide there to leading order. The even terms are of smaller order. More generally, the vanishing-cost reduction for arbitrary primitive words erases same-line loops with total signed rotation $o(x_0^2)$ and leaves a reduced route with the same vanishing leading rotation. The same doubled-axis lower bound therefore holds throughout this sector.

## A four-leg primitive improvement at matched body length {#ou-rh-thin-native-primitive-four-leg-upper}

There are four-leg primitive words with the prescribed endpoints, exact reset clock and exact constant-speed proper time whose leading full raw-panel coefficient is enclosed by $(0.63557,0.63559)$ in units of $x_0^2$. Thus the sharp bound in the vanishing-cost sector is strictly above a feasible coefficient in the nonvanishing-cost sector.

Use the preceding $C,B,\eta,v$ and $d_0$ and take the primitive word $C,C^{-1},C,B$. Write $A=(C-I)v$ and $W=(B-I)Cv$. The normalized cheap displacement is $a=\varepsilon A$, the expensive displacement is $d=\sqrt{1-\varepsilon^2}d_0+\varepsilon W$, and the direct chord is $D=a+d$. The limiting product-clock equation is $3|a|^2=|D|^2-|d|^2$. For $s$ near the length root it reduces, after division by $\varepsilon>0$, to
$$
m\varepsilon=f\sqrt{1-\varepsilon^2},\qquad
m=6-2A\cdot W,\qquad f=2A\cdot d_0 .
$$
Both $m$ and $f$ are positive, and $\varepsilon=f/\sqrt{m^2+f^2}$ is a simple root. Hence the normalized exact product-clock equation has a continuous small-span solution uniformly near this root.

Write $\widehat D=D/|D|$ and $\ell(e)=\sqrt{\mu^2|e|^2+(\lambda_b^2-\mu^2)(e\cdot\widehat D)^2}$. The leading body length in units of $x_0$ is $2[3\ell(a)+\ell(d)]/|D|$. Subtract the continuous leading coefficient $2\sqrt{\lambda_b^2+\mu^2}$. The difference is strictly negative at $s=0.07108843$ and strictly positive at $s=0.07108844$ by outward interval arithmetic. The exact-clock continuation thus has an exact body-length match inside that bracket for every sufficiently short span. All four legs remain acute with positive length.

The first two legs cancel exactly in round transport. The remaining fan triangle has zero axial Spin and weighted transverse radius $(|a\times d|/|D|^2+o(1))x_0^2$. The continuous target has weighted transverse radius $(1/2+o(1))x_0^2$ and negligible leading axial component. The two doubled transverse rows at 13 and 22 give the leading odd lower bound. A diagonal roll also fits all the corners within that bound to leading order, and the even terms are of lower order. The leading radius coefficient $\sqrt2(1/2-|a\times d|/|D|^2)$ over the whole isolating interval lies in $(0.63557,0.63559)$, strictly below $1/\sqrt2$.

### A finite word bound for improving this witness

Any primitive family with a leading panel coefficient at most $0.636$ has at most $260$ legs at small spans. The vanishing-cost sector is excluded by its leading coefficient. For positive limiting minimum cost $p$, the earlier clock bound gives at most four legs when two or more are off the minimizing line. A word using only that line has vanishing Spin. In the remaining case, put $N$ for the number of cheap legs, $q$ for the expensive squared chord, and $s=\sqrt{q/p}$. Use the leading clock $|D|^2=q+Np$. Shortcutting each cheap portion to one edge gives $|D|\le\sqrt q+2\sqrt p$, hence $N\le4s+4$.

Let $A$ denote the leading cross vector of the whole closed polygon in this estimate. The doubled transverse rows force $|A|/|D|^2\ge1/2-0.636/\sqrt2>1/20$. The same-line loop estimate gives
$$
\frac{|A|}{|D|^2}
\le\frac{2s+1+(N+2)/(2\sqrt3)}{s^2+N}
\le\frac{2+2/\sqrt3}{s}+\frac{1+\sqrt3}{s^2}.
$$
The last expression is below $1/20$ at $s=64$ and decreases thereafter. Thus $s<64$, $N<260$, and the total number of legs is at most $260$. This restricts the search for a better coefficient to a finite family of leading clock and length equations.

## The matched-time search reduces to seven primitive legs {#ou-rh-thin-native-primitive-seven-leg-bound}

At exact reset clock and matched constant-speed proper time, every primitive family with leading full-panel coefficient at most $0.636$ has at most seven legs for sufficiently short spans. The two-or-more expensive-step case still has at most four legs. With exactly one expensive step, there are at most three cheap steps if only one cheap portion has a nonzero shortcut, and at most six if both portions do.

Use the positive-cost reduction from the preceding word bound. Let $N$ be the number of cheap steps, $p$ their normalized squared chord, $q$ the expensive squared chord, and $s=\sqrt{q/p}$. Write $j\in\{0,1,2\}$ for the number of nonzero shortcuts of the cheap portions. Each such shortcut has length $\sqrt p$. If $j=0$, the direct squared chord is $q$, and the leading clock would require $Np=0$. Otherwise the leading clock gives $Q=|D|^2=p(s^2+N)$ and the chord bound gives $N\le2js+j^2$.

The reduced polygon has cross norm at most $j\sqrt{pq}+\binom j2p$. The deleted loops use, after adding the shortcuts, at most $N+j$ cheap edges. Their cross norm is at most $(N+j)p/(2\sqrt3)$ by the signed winding estimate on the equilateral triangle. Combined with $|A|/Q>1/20$ from the doubled-axis observations, this confines $s$ to
$$
s\ge\max(1,(N-j^2)/(2j)),\qquad
\frac{s^2+N}{20}\le js+\binom j2+\frac{N+j}{2\sqrt3}.
$$
The second inequality gives an explicit upper endpoint for $s$.

To use the length constraint, let $d$ be the expensive edge, $D$ the full chord, and $\widehat D=D/|D|$. The sum of the cheap projections onto the chord, divided by $|D|$, is
$$
\rho=\frac{(D-d)\cdot D}{Q}
=\frac{Np+|D-d|^2}{2Q}\le\frac{N+j^2}{2(s^2+N)}.
$$
Let $\lambda_b=1/\sqrt2$, $\mu=\lambda_b-1/2$, and $B=\lambda_b^2-\mu^2$. At leading order the body length of a vector $e$ is the norm of $(\mu|e|,\sqrt B\,e\cdot\widehat D)$. Summing the cheap norms and applying the triangle inequality bounds their contribution divided by $|D|$ below by $\sqrt{\mu^2N^2/(s^2+N)+B\rho^2}$. The expensive contribution is at least $\lambda_b(1-\rho)$. The sum of these two bounds is decreasing in $\rho\ge0$, since $\sqrt B<\lambda_b$. Substitute the upper bound on $\rho$ and put $t=1/(s^2+N)$. The resulting lower bound is
$$
\lambda_b\left(1-\frac{N+j^2}{2}t\right)
+\sqrt{\mu^2N^2t+B\frac{(N+j^2)^2}{4}t^2}.
$$
It is concave in $t$, so testing the two endpoints of the interval for $s$ suffices to exclude an exact leading length match. The target normalized length is $\sqrt{\lambda_b^2+\mu^2}$.

The earlier coarse bound gives $N\le259$. Outward interval evaluation over this finite range leaves cheap counts $1,2,3$ for $j=1$ and $2,3,4,5,6$ for $j=2$. For excluded counts with nonempty $s$ interval, the smallest certified excess over target length is greater than $0.00551$ for $j=1$ and $0.00292$ for $j=2$. The resulting total is at most seven legs. Removing words that fail an endpoint test only uses necessary leading constraints, so the remaining counts still require the clock, length, and signed panel comparison on their actual seed directions.

## Global primitive matched-time radius enclosure {#ou-rh-thin-native-primitive-seven-leg-global}

Let $E_{\mathrm p}(x_0)$ be the infimum of the full raw-panel radius over arbitrary positive acute primitive words with the prescribed thin RH endpoints, reset clock, and constant-speed proper time. Then
$$
0.635578860
\ \le\ \liminf_{x_0\to0}\frac{E_{\mathrm p}(x_0)}{x_0^2}
\ \le\ \limsup_{x_0\to0}\frac{E_{\mathrm p}(x_0)}{x_0^2}
\ \le\ 0.635578861 .
$$
The upper bound is realized to this precision by the four-leg backtrack witness. The lower bound covers every primitive word length.

A single primitive leg with the prescribed endpoints has leading normalized length $\lambda_b$, below the target $K_b=\sqrt{\lambda_b^2+\mu^2}$. For two legs, the leading clock makes the two chord vectors orthogonal. Write $t$ and $1-t$ for their squared lengths divided by the squared direct chord. The normalized body length is $f(t)+f(1-t)$, where $f(t)=\sqrt{\mu^2t+Bt^2}$ and $B=\lambda_b^2-\mu^2$. This is strictly concave and reaches $K_b$ only at $t=1/2$. Thus a length-matched two-leg sequence would preserve the leading transverse return after alignment. The earlier order-$\beta$ length deficit excludes this sequence at exact proper time. The vanishing-minimum-cost sector has leading radius $1/\sqrt2$. Any sequence approaching the lower threshold in the display therefore has positive limiting minimum cost and, by the seven-leg bound, admits a subsequence with a fixed word of three through seven legs.

For a fixed word of rotations, write $M_i$ for the cumulative action, $M_0=I$, and let its leading displacement vectors and direct chord be $a_i=(M_i-M_{i-1})u$ and $D=(M_n-I)u$. Put $Q=|D|^2$ and let $A=\sum_{i<j}a_i\times a_j$. The exact leading conditions and the quantities relevant to the panel are
$$
\sum_i |a_i|^2=Q,\qquad
\sum_i\sqrt{\mu^2|a_i|^2 Q+B(a_i\cdot D)^2}=K_b Q,\qquad
z=\frac{|A\cdot D|}{Q^{3/2}},\quad
g=\left|\frac{|A\times D|}{Q^{3/2}}-\frac12\right|.
$$
These quantities use seed units. Since $r=2x_0/|D|$ and the leading fan Spin is $r^2 A/4$, the displayed $z,g$ are the magnitude of the axial difference and the transverse radial gap in units of $x_0^2$. Any radius at most $e=0.635578860$ would require
$$
2z\le e,\qquad
g^2\le(e/2)^2+(e/2-z)^2.
$$
Indeed the doubled axes and corners require transverse magnitudes $X,Y\le e/2$ and $X+Y\le e-z$, while $X^2+Y^2\ge g^2$. For $0\le z\le e/2$ the largest possible squared magnitude occurs at $(X,Y)=(e/2,e/2-z)$ or its swap.

The finite replay forms the clock matrix with integer entries and uses exact rational congruence to diagonalize it. A definite form gives no seed. A semidefinite form can be evaluated on its kernel, which has dimension at most one in the retained list. A zero direct chord on that kernel gives a word on one line and thus no exact multi-leg clock. For an indefinite form, select the one coordinate of isolated sign. In each of the two projective charts the remaining coordinates are $1$ and $t\in[-1,1]$. Solve for the isolated coordinate by a square root with both signs. This covers every real nonzero seed of the conic, including its rank-two cases. Dyadic subdivision with outward intervals excludes a box only when the length residual has a strict sign or one of the two panel inequalities fails. The square-root enclosure uses the known nonnegativity of the radicands, including boxes at zero-length boundaries of leading legs.

Conjugation by signed coordinate rotations and reversal with inverse gates preserve the clock, body lengths, and the two panel magnitudes. For three and four legs the replay takes representatives of all primitive words. For five through seven legs the previous bound leaves exactly one expensive gate and two nonzero cheap shortcuts. Conjugation puts the cheap line on the line of $C$ and the expensive gate on $B$ or $B^{-1}$. The replay handles both signs, both cheap orientations, and every interior placement. The respective representative counts are $16,102,26,64,164$. Every chart or kernel is excluded at $e$, with no uncovered interval. Any violation of the lower display would yield a leading seed in this covered list and contradict the certified exclusions.

For the upper bound, narrow the four-leg length bracket to $[0.0710884335232,0.0710884335234]$. The endpoint length signs persist, and outward evaluation of the radial coefficient gives $0.635578860959$ with radius less than $3.0\cdot10^{-13}$. The simple positive clock root lifts the bracket to every sufficiently short span as before.

## Exact leading matched-time primitive radius {#ou-rh-thin-native-primitive-seven-leg-minimum}

The infimum over all primitive routes at exact reset clock and matched constant-speed proper time has a leading asymptotic coefficient
$$
\lim_{x_0\to0}\frac{E_{\mathrm p}(x_0)}{x_0^2}
=\sqrt2\left(\frac12-\sqrt{t_*(1-4t_*)}\right)
=0.635578860959065284836\ldots .
$$
Here $t_*$ is the unique root in $(0,1/4)$ of
$$
3\sqrt{\mu^2t+4Bt^2}
+\sqrt{\mu^2(1-3t)+B(1-2t)^2}
=K_b,\qquad
B=\lambda_b^2-\mu^2,\quad K_b=\sqrt{\lambda_b^2+\mu^2}.
$$
Exactly three word classes can give the minimizing leading coefficient under the signed-coordinate conjugations and reversed inverse words used in the finite certificate. All have four legs.

Use the same representatives as in the global enclosure. Run the interval exclusion at its upper endpoint $0.635578861$. Every representative is excluded except the four-leg classes $(0,1,4,1)$, $(0,4,0,6)$, and $(0,4,1,4)$ in the replay's fixed gate ordering. The indices enumerate the eight order-three relative rotations. The three separate classes have the same leading length and panel problem.

In each case two consecutive legs are mutually inverse and cancel exactly in the round return. Let $a$ be the surviving cheap displacement, $d$ the expensive one, $p=|a|^2$, $q=|d|^2$, and $Q=|a+d|^2$. All three cheap legs have squared length $p$ and the same absolute projection on $D=a+d$. For the repeated-arc representatives this is immediate. In the split representative, the two cheap backtracks are after the expensive leg. The endpoint action $M$ is a half-turn and their cheap displacement is $Ma$. Since $M^T D=-D$, their absolute longitudinal projection again agrees with that of $a$. These relations are also checked by the exact integer edge matrices.

The clock is $Q=3p+q$, so $a\cdot d=p$. Put $t=p/Q$. Then $q/Q=1-3t$, $a\cdot D/Q=2t$, and $d\cdot D/Q=1-2t$. The normalized total length is the left side of the equation for $t_*$. The surviving triangle has zero axial Spin, and its weighted transverse radius divided by $x_0^2$ tends to $|a\times d|/Q=\sqrt{t(1-4t)}$. The cross identity confines $t$ to $[0,1/4]$. On this interval the length function is strictly concave. The first square-root summand is strictly concave. For the second, the quadratic under the square root has $4ac-b^2=-9\mu^4-8B\mu^2<0$ when written as $at^2+bt+c$. The length function is below $K_b$ at zero and above $K_b$ at $1/4$, yielding a unique crossing. Outward intervals isolate it near $0.002584847431000735875$.

For each retained class a real clock chart has a simple isolated coordinate on a bracket where $t$ crosses $t_*$. The clock residual divided by the squared seed radius extends smoothly to the leading quadratic with nonzero derivative in that coordinate. The bracket therefore continues to the exact clock for short spans, and its two strict body-length signs persist. The exact body length follows by continuity. Conversely, any sequence approaching the infimum must eventually lie below the certified upper threshold to leading order, so its subsequential limits belong to the three retained classes. Their unique normalized length root gives the same panel coefficient. This establishes the limit and the leading optimal classes.
