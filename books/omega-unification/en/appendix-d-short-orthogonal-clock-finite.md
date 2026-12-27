# Exact clock minima at finite short angles

For the equal-angle right-joined paths from the [short-leg comparison](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-short-orthogonal-clock-minimax), put $c=\cos\alpha$ and $s^2=1-c^2$. The five-leg overlap minimum for $0.99\le c<1$ is
$$
\delta_5(\alpha)=s^2\bigl(\sqrt[3]{c^3+2c}-c\bigr).
$$
For $0.997\le c<1$, the six-leg overlap minimum and the five- and six-leg logarithmic minima are determined by the root equations below. In the Cayley height chart at a common zero ordinate $\gamma$, with the zero placed on the critical line by classical RH [@thm-ou-ch03-imported-rh], $c=(4\gamma^2-1)/(4\gamma^2+1)$. The finite-angle interval includes $\gamma\ge13$.

## Transported tangent comparison

Use the unit vectors $v_i$ of the preceding tangent problem as exact transported directions. Let $A(v)$ rotate the plane of the first axis $e_0$ and $v$ through $\alpha$ from $e_0$ toward $v$, fixing the complementary directions. The frame at the $j$th point is $A(v_1)\cdots A(v_j)$. The arriving previous tangent and the new outgoing tangent are the images of consecutive $v_i,v_{i+1}$ under the same frame. Thus right-joined spherical paths and consecutive-orthogonal tangent chains correspond via this parallel transport.

On any contiguous block of $j$ legs, write the overlap as $c^j-s^2S_j$. Applying each $A(v)$ to a pair $(X,sY)$ sends it to
$$
\bigl(cX-s^2v\cdot Y,\ s[Y+v(X+(c-1)v\cdot Y)]\bigr).
$$
Start at $(1,0)$ and apply the relative factors from right to left. As before use $a_i=v_i\cdot v_{i+2}$ and signed coefficients $b_i$ of the cross products. Write $B_i=b_i b_{i+1}$, $D_i=a_ia_{i+2}-b_i a_{i+1}b_{i+2}$, and $P=a_4 B_1+b_4(a_3a_2b_1+b_3a_1)$. The length-three, four and five comparisons beginning at tangent index $i$ are
$$
\begin{aligned}
S_3&=a_i,\\
S_4&=c(a_i+a_{i+1})+B_i,\\
S_5&=c^2(a_i+a_{i+1}+a_{i+2})+c(B_i+B_{i+1})+c a_i a_{i+2}-b_i a_{i+1}b_{i+2}.
\end{aligned}
$$
The full six-block comparison is
$$
\begin{aligned}
S_6={}&c^3\sum_{i=1}^4 a_i
 +c^2(a_1a_3+a_1a_4+a_2a_4+B_1+B_2+B_3)\\
 &+c(-a_1a_3+a_1B_3-a_2a_4+a_4B_1+D_1+D_2)
 +P-a_1a_4-a_1B_3-a_4B_1 .
\end{aligned}
$$
There is zero discrepancy for blocks of one or two legs. All endpoint overlaps are positive on the stated intervals, since even $5\arccos(0.99)$ and $6\arccos(0.997)$ are both below $\pi/2$.

## Five-leg overlap and logarithmic roots

For overlap, consider normalized error $e\le447/1000$ and write $x,y,z$ for the three $a_i$. Then $x,y,z\in[-e,e]$. A flip from a positive $B_1$ to a negative $B_2$, up to reversal, requires
$$
\sqrt{1-e^2}\sqrt{1-y^2}+c|y|\le(1+c)e,
$$
by taking the best allowable endpoints $x=-e,z=e$ in the two four-block inequalities. The left side is minimized at $y=0$, giving $e\ge1/\sqrt{1+(1+c)^2}\ge1/\sqrt5$. This excludes the flip.

For equal $B_i$ signs put $T_x=\sqrt{1-x^2}$ and similarly for $y,z$. The normalized five-block sum is $c^2(x+y+z)\pm cT_y(T_x+T_z)+c xz-yT_xT_z$. The two-positive case has its minimum with $x=z=-e$, by changing their signs to nonpositive and using the positive derivatives there. The concave function of $y$ then has minimum $-2c^2e+ce^2+2c(1-e^2)-e|c^2-1+e^2|>e$. In the two-negative case the maximum has $x=z=e$ by the corresponding sign and derivative bounds. Maximizing the remaining convex function in $y$ gives $2c^2e+ce^2-2c(1-e^2)+e|c^2-1+e^2|$. This is below $-e$ for $e\le2/5$. For $e>2/5$ its maximizing endpoint is $y=e$, and requiring at least $-e$ gives $(c+e)^3\ge c^3+2c$. The attaining root is in $(2/5,447/1000)$, and its four-block sums $2ce+e^2-1$ lie in $(-e,e)$. Thus equal $a_i=e$ and alternating $b_i$ signs attain the displayed overlap minimum.

For the unit logarithmic clock let $\lambda$ be the prospective worst discrepancy, $k=s^2/c^3$, $R=e^\lambda$ and $E=(1-1/R)/k$. A block constraint is
$$
-Rc^{j-3}E\le S_j\le c^{j-3}E,\qquad R=(1-kE)^{-1}.
$$
For $c\ge0.997$, the five-leg minimum is $\lambda_5=-\log(1-kE)$, where $E\in(0.44,0.445)$ is the unique root of
$$
E^3+3cE^2+(3c^2-1)E-2c+\frac{c^2E}{1-kE}=0.
$$
The root function increases with $E$ and with $c$ on the stated rectangle. Its endpoint signs at $(1,0.44)$ and $(0.997,0.445)$ are negative and positive. A competitor with $E$ at most the root satisfies $RE<0.447$, so the same flip and positive-pair exclusions apply. The two-negative upper estimate rules out $E\le2/5$ using $RE<0.402$ in that case. On the actual asymmetric interval $[-RE,E]$, the five-block expression is convex in each endpoint coordinate. Its increase from $-RE$ to $E$ is positive, since the linear increase exceeds $E$ and $\sqrt{1-E^2}-\sqrt{1-R^2E^2}<E^2/200$. With both endpoint coordinates equal to $E$, convexity in the middle coordinate and $c^2-1+E^2>3/20$ give its maximum at $E$ as well. Reaching the allowed lower five-block sum $-Rc^2E$ therefore requires the displayed root. Taking the three $a_i=E$ attains that sum and the upper three-block sums, with the four-block sums strictly inside their bounds.

## The six-leg overlap and logarithmic minima

Use the signs $(+,-,+,+)$ for $b_i$. For overlap take $(a_i)=(E,E,x,-E)$ and solve $S_5=-E$, $S_6=E$, using the first five-block sum. For logarithmic error take $(a_i)=(E,E,x,-RE)$ and solve $S_5=-Rc^2E$, $S_6=c^3E$. These equations specify a unique root for each $0.997\le c<1$ with $E\in[0.5368,0.5383]$ and $x\in[0.232,0.238]$. The minima are $s^2E$ and $-\log(1-kE)$ respectively. Each inactive comparison is strict.

Let $f,g$ denote the two active sums minus their targets. The interval replay on 300 consecutive closed $c$ intervals certifies $g_E,g_x>0$ and $f_Eg_x-f_xg_E>0$. It first brackets the unique root $x$ of $g$ for each $c,E$. The signs of $f$ at the two extreme $E$ values on this level are opposite, and $f$ increases along the level. This gives the asserted active root. The replay also verifies $RE<0.5403$, $RcE<0.5385$ and $E<c^3$ in the logarithmic case. The last inequality gives $Rc^2\le1$.

For any competitor at least as good as a construction, $a_i\in[-0.5403,0.5383]$, the four-block sums have magnitude at most $0.5385$, and the five- and six-block sums at most $0.5383$. The outward-rounded cover uses $S_j(c)=S_j(1)+(c-1)Q_j(c)$, obtained by subtracting the tangent polynomial at $c=1$ exactly. In 8,454 boxes it confines competitors, up to reversal and a common sign change of all $b_i$, to $(+,-,+,+)$ and
$$
a_1,a_2\in[0.46,0.56],\quad a_3\in[0.15,0.315],\quad a_4\in[-0.56,-0.46].
$$
The order of moves from the tangent proof still applies to $F=S_5,G=S_6$. The finite-angle derivative signs on this larger box follow in 6,857 subintervals. Lower $a_4$ to the attaining $-E$ or $-RE$, then lower $a_3$ to the active first five-block sum. Raise $a_1,a_2$ to $E$ along that level. The bounds at the current and attaining $a_3$ keep the level inside the box during these moves. Every nontrivial move lowers $G$, while its final value is precisely the active six-block upper target. This proves the global minima. Run the integer interval certificate and rational five-block bounds with Python 3 using experiments/ch39-omega-research/replay/short-orthogonal-clock-finite.py.

## The quartic corrections

With $h=2\sin(\alpha/2)$ and $r=\sqrt[3]3-1$, write the optimum as $C_mh^2+Q_mh^4+O(h^6)$. The five-leg overlap correction is $-r/4-(5/3^{5/3}-1)/2$. The five-leg logarithmic correction is $5r/4+r^2/2+(4r+r^2/2-1)/(3(1+r)^2)$. For either six-leg branch differentiate its two active equations at $c=1$, taking $dE/dc$ with $x$ determined simultaneously. This gives $Q_6=-C_6/4-E'(1)/2$ for overlap and $Q_6=5C_6/4+C_6^2/2-E'(1)/2$ for logarithmic error. Their approximate values are $-0.0382665302$ and $1.0072714389$. The $\kappa$-scaled logarithmic clock multiplies the corresponding coefficients by $\kappa$.
