# Coherent sign pointers on the zero pi S routes

## A coherent sign pointer for the two equal-time routes {#ou-zero-pis-coherent-signed-pointer}

Assume the apparatus has an accessible orthogonal source $|\sigma,\gamma\rangle$ for the signs $\sigma\in\{+1,-1\}$ of a spectral magnitude $\gamma$. Use a two-dimensional route register $r\in\{S,O\}$, a four-state pointer $|r,\sigma\rangle$, and a clock qubit initialized in $|+_x\rangle$. Two controlled bit flips write the route and sign into the initialized pointer. The controls are the route and the sign factor of the source. The map is unitary since it permutes an orthonormal basis. For a countable magnitude register the construction acts separately on each basis magnitude. The pointer-controlled clock operation on branch $(r,\sigma,\gamma)$ is $\exp(-i(\varphi_r+\sigma\gamma t_r)Z/2)$, where $t_r$ is its calibrated duration and $\varphi_r$ the apparatus phase. This orthogonal block sum is unitary and retains both control registers.

Conditional Pauli $X,Y$ give the cosine and sine of $\varphi_r+\sigma\gamma t_r$. A zero-delay calibration reads $\varphi_r$ itself. After compensating that phase, the additional pointer-controlled bias $\sigma\pi/2$ changes the $X$ expectation on each branch to $-\sin(\gamma t_r)$. Thus subsequent sign pairing retains this quadrature. A fixed-magnitude source uses dimension $2\cdot2\cdot4\cdot2=32$ for the four registers. If the apparatus supplies an exact finite rational phase table $z$, the branch operation $\operatorname{diag}(1,z)$ also fixes the branch scalar, so it specifies an operation on coherent route superpositions as well as the conditional clock law.

For the standard connection $A=(x\,dy-y\,dx)/(1+|z|^2)$ on the printed planar example, the outer upper semicircle of radius $R$, run from left to right, gives $\int_O A=-\pi R^2/(1+R^2)$. Reversal after $z\mapsto-z$ pairs the two $S$ halves and makes $\int_S A=0$. The relative horizontal phase $S/O$ is therefore $\exp(-i\pi R^2/(1+R^2))$, equal to $-i$ at $R=1$. With a fixed sign and common endpoint carrier, the balanced tagged route state in the basis $|O\rangle|O,\sigma\rangle$, $|S\rangle|S,\sigma\rangle$ has logical $Y$ expectation $-1$. This is a joint route-and-pointer measurement. A route-only $Y$ expectation vanishes when the orthogonal pointer is traced out. [The printed S-arc and connection](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

The critical-line chart has $|({\rho-1})/\rho|=1$ for both $\rho=1/2+i\gamma$ and its conjugate. Identical geometric carriers for those two signs are therefore consistent with the chart. Any sign pointer obtained from identical input states has identical output distributions. The extra operational premise in the construction above is access to the orthogonal sign-correlated source and its marking coupling. Matching durations with a shared spectral draw and compensated apparatus phases gives identical conditional clock states for the two routes. The geometric holonomy and the retained sign require their respective calibrations.

## The mounting angle determines the duration of exact signed transport {#ou-zero-pis-mounted-echo-optimal-duration}

Mount the zero pi S arc and the outer semicircle in a common ambient spin register. The arcs share their original diameter, and the outer arm may rotate about it. The two tangent lifts relative to their midpoints have unit imaginary quaternion axes $e,f$. Put $c=e\cdot f$ and retain a signed arclength drive $x$. In this calibration a relative call of duration $a$ is

$$
U_a(x)=\exp(ax f)\exp(2a|x|e),\qquad a|x|\le\pi/4.
$$

Allow $U_a$, its inverse, and fixed ambient $\mathrm{SU}(2)$ rotations between calls. Charge the sum of the call durations. For a unit target axis $g$ and $t>0$, require the exact output $\exp(txg)$ on both sides of zero. If $|c|<1$, write $\theta=\arccos|c|$. The minimum total duration is

$$
t\left\lceil\frac{\pi}{2\theta}\right\rceil .
$$

For orthogonal axes, two calls of duration $t/2$ attain the minimum. Any nonzero tilt away from orthogonality at least doubles the exact duration. Parallel axes cannot extract the signed rotation in this model.

For the construction, put $M=\lceil\pi/(2\theta)\rceil$ and divide a great semicircle of unit axes from $f_0=g$ to $f_M=-g$ into $M$ equal steps of angular length $\pi/M\le2\theta$. Each pair of neighbours admits a unit axis $e_j$ with dot product $c$ with both. For nonantipodal neighbours, multiply their unit angle bisector by $c/\cos(\pi/(2M))$ and add the required component along the normal. For the single orthogonal step take the normal itself. Fixed rotations carry $(e,f)$ to each ordered pair. At $a=t/2$, multiply the forward call of the first pair by the inverse call of the second. The intervening even factors cancel, leaving $\exp(ax f_j)\exp(-ax f_{j+1})$. Multiplying along the semicircle cancels the interior axes. The endpoint factors give $\exp(txg)$, using $2M$ calls.

The lower bound uses rigidity of rotations with one shared parameter. Suppose a finite product of $\exp(xB_i)$ equals $\exp(xH)$ on an open interval. First combine adjacent collinear quaternion generators and remove zero terms. In the remaining matrix product set $x=iy$ and send $y$ to positive infinity. Each factor has leading term $e^{y\|B_i\|}$ times a rank-one projection. The consecutive axes are noncollinear, so consecutive projection ranges are nonorthogonal and the product of leading projections is nonzero. The growth rate is $\sum_i\|B_i\|$. The right side has growth rate $\|H\|$, while differentiation at zero gives $H=\sum_i B_i$. The strict triangle inequality forces the reduction to leave only the target axis. Thus the signed coefficient sums on each unoriented axis are separately conserved. Complex continuation applies because each product with its side of the sign fixed is entire, as is the target.

Move the fixed controls to one end of the schedule. Let $X_i,Z_i$ be the conjugated and direction-signed axes of the odd and even exponents of call $i$, with $X_i\cdot Z_i=c$. Apply conservation separately on the two sides of zero. Subtraction gives a zero coefficient sum on each even axis. Addition gives the odd-axis sum $t[g]$, writing $[-g]=-[g]$. At each even axis, pair the durations with opposite orientations, splitting weights when needed. Their total paired weight is half the full call duration. Each pair contributes $w([u]-[v])$ for unit vectors $u,v$ having dot product $c$ with the same even axis. Therefore $\angle(u,v)\le2\theta$.

Let $d_\theta(u,v)=\lceil\angle(u,v)/(2\theta)\rceil$ count the allowed steps on the sphere. The odd function $\phi(u)=(d_\theta(u,-g)-d_\theta(u,g))/2$ varies by at most one in a step and has $\phi(g)=M/2$. Applying it to the odd-axis sum $t[g]$ shows that $tM/2$ is at most the total paired weight. This proves the lower bound. For $|c|=1$, equality of the two first derivatives forces the signed even vector sum to vanish. The odd sum is parallel term by term with the same ratio, so it also vanishes and cannot give the target derivative.

The exact duration is the same when the output is the whole frame in $\mathrm{SO}(3)$. Fix the spin lift of the schedule to be the identity at zero. Its lift and the target lift now cover the same continuous frame path. Their ratio lies in $\{1,-1\}$ continuously and equals $1$ at zero, so the lifts coincide throughout the interval.

For uniform approximation on a fixed bounded interval on both sides of zero, the minimum limiting budget is $t/\sqrt{1-c^2}$. Write $d=\sqrt{1-c^2}$ and use a two-call comparison that cancels the even factors and leaves $\exp(ax(ce+dg))\exp(ax(-ce+dg))$ with $e\perp g$. Repeating it $N$ times with $a=t/(2dN)$ gives unitary product-formula error at most $|c|t^2x^2/(2dN)$ in that budget. For the converse, any sequence with uniformly bounded budgets has uniformly bounded second derivatives on either side. Uniform convergence therefore forces convergence of both one-sided first derivatives to $tg$. The even vector sum tends to zero, and every projected odd axis $f_i-ce_i$ has norm $d$, giving the lower bound by the triangle inequality. These durations concern the calibrated tangent transport. The common Hopf fibre phase and the availability of acute native gates on unknown data require their own calibrations.

### Exact mountings with fixed controls from the 64 gates {#ou-zero-pis-native-mounted-control}

Restrict the fixed controls to spinor actions generated by the 64 bilateral Hurwitz gates and take the S axis to be the coordinate axis $e=i$. A word acts as $q\mapsto aq\bar b$. Conjugating a left tangent call cancels the right factor, so only conjugation by the left factor rotates the tangent axes. The left-axis rotations are cyclic permutations of the coordinate axes with an even number of sign changes. [The 64 gates and their left and right axis counts](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words)

A nonzero exact target $\exp(txg)$ requires $g$ on an unoriented native orbit line of $f$. If $f\cdot e=0$, a native half-turn about $e$ reverses $f$ and the minimum duration is still $t$. If $c=f\cdot e\ne0$, exact transport exists precisely when all three coordinates of $f$ have absolute value $1/\sqrt3$, so that $f$ is a body diagonal. Its minimum duration is $3t$.

For the existence condition, use the preceding conservation of signed coefficients on each axis. Equal amounts of time can be paired between the opposite orientations of each even axis. The odd contribution of a pair is $w([u]-[v])$, with both directions having dot product $c$ with the same positively oriented coordinate axis. The coordinate magnitudes of each direction are a cyclic shift of $(|c|,|f_j|,|f_k|)$. Whenever the triple has at least two distinct entries, the shifts are distinct and identify the paired coordinate axis. Fix one magnitude tuple and use the sign of that coordinate there and zero on the other tuples. This odd function vanishes on every paired difference and is nonzero on the corresponding target orbit, contradicting the required coefficient $t[g]$. Directions outside the orbit also have zero coefficient. In particular, a coordinate diameter confines both tangent axes to a coordinate plane, where the perpendicular case supplies the exact transport.

For a body diagonal the four oriented odd directions have a fixed product of coordinate signs. For each direction $F$, the available even axes are exactly the three signed coordinate axes $E$ with $F\cdot E=c$. Take an even axis $E_0$ of the target $F$ and a perpendicular signed coordinate axis $E_1$. Choose native odd directions $F_0,F_1$ with dot product $c$ against $E_0,E_1$ and $E_1,-E_0$, respectively. Each choice fixes two signs and leaves the third determined by their product. Write $U_b(E,F)$ for the fixed conjugate of duration $b$. The product

$$
U_b(E_0,F_0)^{-1}U_b(E_1,F_0)
U_b(E_1,F_1)^{-1}U_b(-E_0,F_1)
=\exp(-4b|x|E_0)
$$

cancels the two odd pairs and then the inner $E_1$ factors. Take $b=t/2$ and multiply on the left by $U_t(E_0,F)$ to get $\exp(txF)$. Inverting the schedule gives the opposite target. These five calls cost $3t$ and are valid for $t|x|\le\pi/4$.

The lower bound tracks the even exponents preceding each odd one. Choose the target $F_\ast$ in the oriented orbit and orient the three coordinate lines by $n_k$ such that $F_\ast\cdot n_k=c$. For any odd axis $F$, its available even axis on line $k$ is $s(F,k)n_k$ for a unique sign $s(F,k)\in\{1,-1\}$. Use $x>0$. Let $h$ be the reduced sequence of preceding even exponents, with even coefficients divided by two. Reduction combines adjacent equal axes and deletes zero terms. At each odd exponent record its signed coefficient at $(h,F)$. Combining adjacent odd exponents adds the two contributions at a common $h$. Combining adjacent even exponents changes only the expression for this prefix. By rigidity, an exact target reduces to one odd exponent. The final $h$ is empty and the only nonzero recorded coefficient is $t$ at $(\varnothing,F_\ast)$.

Set $\Phi(h)=-2\max(r,0)$, where $r$ is the first coefficient of $h$ and $r=0$ for the empty prefix. At the empty prefix give $F_\ast$ weight $3$ and every other direction weight $1$. At a one-letter prefix on line $\ell$ give direction $F$ weight $s(F,\ell)$. Use zero at longer prefixes. A forward call contributes the odd coefficient $a$ at $h$, then moves to $h'$ by its even step $s(F,k)a$. Its inverse reverses both contributions. With $w_F(h)$ the odd weight, we have

$$
\left|a w_F(h)+\Phi(h')-\Phi(h)\right|\le a .
$$

Starting at the empty prefix, the potential change is $0$ or $-2a$, and $F_\ast$ always gives $-2a$. From a one-letter prefix, a move along its line has potential change in $[-2a,0]$ or $[0,2a]$ according to its sign, while changing lines leaves the potential unchanged. A longer prefix keeps its first letter through a single move. Sum over the schedule. The potential telescopes and the recorded odd coefficients contribute $3t$. Hence the duration is at least $3t$.

All fixed controls in the construction stay strictly acute on an explicit domain near the unit spinor. Every positive-half left trigram can use a right trigram differing in one sign, giving unit-start overlap $1/2$. Each coordinate half-turn has a two-step word with the same overlaps. For the half-turn about $i$ use addresses $2,10010$, with cyclic axis permutations for the other two. These rotations and the identity exhaust the twelve projective left actions. Implement a conjugated call with such a word before the relative call and its inverse word after it. At $x=0$ the relative call is the identity, so the fixed steps retrace their path. If the initial chord distance to $1$ is $\delta$ and the total relative duration is $A$, the state at each fixed step moves by at most $\delta+3A|x|$ from its unit-start, zero-mark reference. This uses the bound $3a|x|$ on the change of each relative call of duration $a$. A fixed isometry's overlap is $2$-Lipschitz, so $\delta+3A|x|<1/4$ keeps all these overlaps in $(0,1)$. For the body-diagonal construction from $1$ this permits $|x|<1/(36t)$ within the chart.

The limiting native budget for uniform approximation is the least $A$ with $tg\in A K$, where $K$ is the convex hull of the signed native orbit of $f-ce$. The two one-sided first derivatives force this condition for a bounded-budget approximating sequence. Conversely, each orbit vector has a two-call comparison using the native half-turn about its even axis. The even factors cancel and the derivative is the projected odd axis times the total duration. Realize a convex representation of $tg/A$ by these comparisons, scale all durations by $1/N$, and repeat the resulting product $N$ times. Its error is $O(A^2x^2/N)$ by the same unitary product estimate. For a coordinate-plane mounting, $K$ is the coordinate octahedron of radius $\sqrt{1-c^2}$. For a body diagonal, $K$ is the hull of the signed coordinate permutations of $(0,1,1)/\sqrt3$, given by $\|v\|_\infty\le1/\sqrt3$ and $\|v\|_1\le2/\sqrt3$. The latter identification follows by intersecting with each octant, where the vertices are zero, single coordinate vertices and two-coordinate vertices at the coordinate bound. Thus a body-diagonal target has limiting budget $3t/2$.

### When the Hopf endpoint agrees, what does the clock retain? {#ou-zero-pis-literal-seam-turns}

Use the same signed starting spinor $p=e^{i\alpha}$ for both routes. Here a route with one right turn uses two consecutive literal gates, and a route with two right turns uses three. Each gate is $q\mapsto u_a q\bar u_b$ with $u_a=(1+a_1i+a_2j+a_3k)/2$ and $a_\ell,b_\ell\in\{-1,1\}$. Connect consecutive spinors by strictly acute minor arcs on the round unit $S^3$. Use the fixed Hopf readout $H_i(q)=qi\bar q$ and the overlap clock $-K\sum_j\log(q_j\cdot q_{j+1})$ with the same $K>0$ on both routes.

Only eight starting phases, in the range $0\le\alpha\le\pi/4$, admit one right turn. Four also admit two. Their signed endpoints and their projective endpoints $[q]=[-q]$ are disjoint between the two route lengths at every phase. For the fixed Hopf readout there are shared endpoints at two phases. In every such pair, the two-turn route takes exactly $K\log\rho$ more on the overlap clock, where $\rho$ is the unique root greater than two of
$$
\rho^3-2\rho^2-\rho-2=0.
$$
These statements extend by symmetry to the whole fibre. Left multiplication by $i$ changes $\alpha$ by $\pi/2$, and conjugation by $j$ changes its sign. Each transformation conjugates the literal gate set to itself, preserves all overlaps and applies a fixed orthogonal map to the Hopf readout.

In the fundamental interval the shared Hopf endpoints give 128 pairs of words. In every pair the terminal spinors satisfy $q_{\rm two}=\pm q_{\rm one}i$. Thus the $i$ axis has the same readout, while any perpendicular analyzer reverses. For a unit analyzer making angle $\theta$ with $i$, the two readout vectors have Euclidean separation $2|\sin\theta|$. Closed Euclidean error balls of radius $\epsilon$ around them intersect exactly when $\epsilon\ge|\sin\theta|$.

In every matching pair, the three leg cosines of the two-turn route are the two leg cosines of the one-turn route plus $1/\rho$, counted with multiplicity. Their round arclength gap is therefore exactly $\delta=\arccos(1/\rho)$, approximately $1.185228$ radians. With the same constant round speed $v$ on the unit sphere the elapsed-time gap is $\delta/v$.

If an independent calibrated drive can append a round arc in the right $i$ fibre, then adding $q_{\rm one}\exp(\pm i\delta)$ as the shorter route's final point matches the fixed $H_i$ endpoint, the overlap clock, and the common-speed elapsed time. In fact a padding path of length $\delta$ and normalized clock increment $\log\rho$ must use just one positive-length leg. For positive angles $x,y$ with $x+y<\pi/2$, $\cos(x+y)<\cos x\cos y$, so splitting any such angle strictly decreases the clock cost. The single leg has the same Hopf endpoint precisely when it runs in the fibre, hence these two signs give the possible additions. The target full spinor and its antipode are both a distance $\pi/2$ from the shorter route's original endpoint. Even allowing arbitrary acute padding with that time budget, both the full spinor and projective endpoint remain distinguishable. With either fibre correction, an analyzer at angle $\theta$ to $i$ gives separation $2|\sin\theta|/\rho$.

`CERT` The table uses $t=\tan\alpha$. Each displayed polynomial has one root in the indicated rational interval. The last column counts three-gate words for which a two-gate word has the same fixed Hopf endpoint.

| Polynomial in $t$ | Interval | Two gates, one turn | Three gates, two turns | Three-gate words with a Hopf match |
| --- | --- | ---: | ---: | ---: |
| $t^4-8t^3-2t^2-8t+1$ | $(.119,.120)$ | 4 | 0 | 0 |
| $3t^3+t^2+5t-1$ | $(.188,.190)$ | 16 | 8 | 0 |
| $t^4+t^3+3t-1$ | $(.319,.320)$ | 16 | 0 | 0 |
| $2t^3+t^2+2t-1$ | $(.376,.377)$ | 32 | 32 | 16 |
| $t^3+2t-1$ | $(.453,.454)$ | 32 | 32 | 16 |
| $t^4+3t^3+t-1$ | $(.516,.517)$ | 16 | 0 | 0 |
| $t^3+t-1$ | $(.682,.683)$ | 16 | 8 | 0 |
| $t^4+t^2-1$ | $(.786,.787)$ | 4 | 0 | 0 |

For the replay, store each vertex as $(A+tB)/(4\sqrt{1+t^2})$ with integer quaternions $A,B$. Start from $(4,4i)$. Each gate acts on both entries by multiplication by $2u_a$ on the left and $2\bar u_b$ on the right, followed by division by four. The overlap numerator $h_{xy}$ for two vertices is the polynomial $(A_x+tB_x)\cdot(A_y+tB_y)$, with denominator $D=16(1+t^2)$. At a junction $x,y,z$ the projected tangents are orthogonal exactly when $D h_{xz}-h_{xy}h_{yz}=0$. The two open inequalities are $0<h_{xy},h_{yz}<D$.

For the $64^2$ ordered pairs, factor the nonzero junction polynomials over the rationals and isolate their roots in $[0,1]$. Test the open inequalities there by the signs of the overlap polynomials and their complements $D-h$. Extend each surviving pair by each of the 64 possible third gates and repeat the junction and acute tests. At a root with minimal polynomial $F$, compare signed spinor numerators and the quadratic numerators of $H_i$ after reduction modulo $F$. For projective endpoints identify both signs of the reduced spinor. For a shared Hopf endpoint, compare the two spinor numerators after right multiplication by $i$ and identification of both signs. The perpendicular analyzer reverses because conjugation by $i$ fixes the $i$ component of an imaginary quaternion and negates its other components. The one-turn clock product is $h_{02}/D$ by the first junction identity, and the two-turn product is $h_{01}h_{12}h_{23}/D^3$. At the two roots with matching Hopf endpoints, reduction of the ratio of these products gives $2t^2+t+2$ and $t^2+t+2$, respectively. Substitution of either expression into the displayed cubic gives zero by its corresponding equation for $t$. Both exceed two, where the cubic is strictly increasing, so the clock gap is common to all the matching pairs. For the arclength calculation, reduce each of the two overlap numerators together with the extra term $D/\rho$ modulo $F$. They reproduce the three reduced overlap numerators with multiplicity.

On the actual horizontal $R=1$ seam, the fixed starting phase is $\alpha=\pi(1-1/\sqrt2)/2$. Indeed the first half of the planar S arc is $z(l)=-\cos^2 l+i\sin l\cos l$ on $[0,\pi/2]$. Its connection integral is $-\int_0^{\pi/2}\cos^2 l/(1+\cos^2 l)\,dl=-\alpha$. The section equals $1$ at the join, so horizontal transport from the common start gives $e^{i\alpha}$. The bounds $.46<\alpha<.461$ give $.49<\tan\alpha<.5$ by the sine and cosine series. This lies within the whole interval $.46\le t\le .51$, which the rational root table excludes for a literal acute turn. The phase and clock tests concern the stated short-arc native controls. A calibrated continuous drive would give a different attainable set of starting phases and clock settings.

The exclusion has a finite angular margin at the horizontal seam. Machin's identity for $\pi$, rational bounds on $1/\sqrt2$ and alternating trigonometric sums give $.4955<t<.4956$. Over this interval the strict acute tests have constant outcomes. For the 2304 acute ordered pairs, rational Horner bounds give $|D h_{xz}-h_{xy}h_{yz}|>D^2/100$. The denominator in the tangent angle cosine is $\sqrt{(D^2-h_{xy}^2)(D^2-h_{yz}^2)}\le D^2$. Thus the magnitude of every acute corner cosine at the seam exceeds $1/100$.

### Signed returns supply arbitrarily fine relative clock settings {#ou-zero-pis-native-return-centres}

If the corner is tested on the fixed round Hopf base itself, the native orbit of any $e^{i\alpha}$ admits no strictly acute first right turn. Indeed its $H_i$ images are signed coordinate permutations of $i$, $\cos(2\alpha)j+\sin(2\alpha)k$, or $-\sin(2\alpha)j+\cos(2\alpha)k$, since Hurwitz conjugations permute the signed coordinate axes. Write $c=|\cos(2\alpha)|$ and $s=|\sin(2\alpha)|$. A proposed right corner $i,v,w$ would have $h=i\cdot v$, $k=i\cdot w$ and $d=v\cdot w$ satisfying $k=hd$ and $0<k<h<1$. Thus $h,k$ are the distinct values $c,s$, and the remaining nonzero components of $v,w$ have magnitudes $k,h$. If these components lie on different axes then $d=hk$, forcing $h=1$. If they lie on the same axis then positive $d$ must be $2hk$, forcing $h^2=1/2$ and $k=h$. Both contradict the strict inequalities. This concerns minor geodesic arcs between the reported base points.

Start from the actual horizontal seam $p=e^{i\alpha}$ with $\alpha=\pi(1-1/\sqrt2)/2$. Use the left unit $(1-i-j-k)/2$ in each of two literal gates. Take the right unit equal to the left unit for the first gate, and $(1-i+j+k)/2$ for the second. Their overlaps at $p$ are $A=\cos^2\alpha$ and $B=\sin^2\alpha$. Substituting $(1+it)/\sqrt{1+t^2}$ into the two bilateral actions gives the numerators $1$ and $t^2$ over the common denominator $1+t^2$. Each gate followed by its inverse returns to the same signed spinor along two acute arcs, with clock costs $U=-2K\log A$ and $V=-2K\log B$.

`ARGUED` The ratio $U/V$ is irrational. By the Gelfond–Schneider theorem, $Z=e^{2i\alpha}$ is transcendental as the value of $(-1)^{1-1/\sqrt2}$ from $\log(-1)=i\pi$. If $A$ were algebraic, so would be $\cos 2\alpha=2A-1$, and $Z$ would solve $Z^2-2(\cos 2\alpha)Z+1=0$ over the algebraic numbers. If $U/V=b/c$ for positive integers $b,c$, then $A^c=(1-A)^b$, again forcing $A$ algebraic. [Gelfond–Schneider theorem](https://mathworld.wolfram.com/GelfondsTheorem.html)

For a target step $h>0$, let $a/q$ be a continued-fraction convergent to $U/V$. Among $q\le M<2q$ the values of $Ma/q$ have equally spaced residues modulo one. Choose the nearest residue to $h/V$ and an integer $N$ with $|Ma/q-N-h/V|\le1/(2q)$. For large $q$ the chosen $N$ is nonnegative. Since $|U/V-a/q|<1/q^2$, the step $h'=MU-NV$ satisfies $|h'-h|<5V/(2q)$. For a positive integer $m$, use $jM$ copies of the first return and $(m-j)N$ copies of the second, for $0\le j\le m$. The $m+1$ choices all return to the same signed terminal spinor. Their logged clock settings form an exact arithmetic progression of step $h'$ and use $O(q)$ letters per choice for fixed $m,U,V,h$. The first clock reading varies with $q$.

For any acute literal word from this same seam, the overlap clock determines its number of gates. More precisely, put $D=1+t^2$. Taking all 64 scalar products at the seam gives six positive overlaps, each eight times,
$$
(a_0,a_1,a_2,b_0,b_+,b_-)
=\frac1D\bigl(1,t,t^2,(1-t^2)/2,(1+t)^2/2,(1-t)^2/2\bigr).
$$
The other overlaps are $-t/D$ and $(t^2-1)/(2D)$. At any prefix, conjugating the next bilateral action back to the start preserves the Hurwitz units and their real parts $1/2$, so it is still a literal gate. This gives the same six overlap values at every acute step.

The seam slope $t$ is transcendental since $Z=(1+it)/(1-it)$. Equality of total clocks therefore gives a rational-function identity between the two overlap products. For the count differences $(x_0,x_1,x_2,y_0,y_+,y_-)$, orders at $t=0,-1,1$ give $x_1+2x_2=y_0+2y_+=y_0+2y_-=0$. The pole at $t=i$ gives a zero total count difference. These conditions force $(u,-2u,u,-2v,v,v)$ for integers $u,v$. Conversely the two relations $a_0a_2=a_1^2$ and $b_+b_-=b_0^2$ give equal clocks for exactly these count differences. Thus equal clocks identify these type counts up to the two indicated replacements and always preserve the total length of the gate word.

Without a terminal constraint, there are exactly $(N+1)(2(N+1)^2+1)/3$ distinct clock readings for words of $N$ gates. Each type can be realized at any prefix $F$ by conjugating a root gate of that type by $F$. If $b$ of the gates use the three $b$ types, the order at $t=0$ ranges over all integers from $0$ to $2(N-b)$. The order at $t=-1$ ranges independently from $0$ to $2b$, and the order at $t=1$ is its complement to $2b$. Summing $(2b+1)(2N-2b+1)$ over $b$ gives the stated count.

Exact recovery of the gate count has no uniform error tolerance for unbounded word lengths. For a convergent $a/q$ to $U/V$, the $q$ first returns and the $a$ second returns have the same signed endpoint. Their counts $2q$ and $2a$ are distinct for large $q$, while the clock difference is less than $V/q$.

The actual lengths in these near matches separate at a linear rate. Write $P=2\arccos A$ and $Q=2\arccos B$ for the unit-sphere lengths of the two returns. Since $A>B$, the angle $\arccos A$ is smaller. The function $f(x)=-\log\cos x$ is strictly convex with $f(0)=0$, so $U/P<V/Q$. Therefore $qP-aQ=q(P-(U/V)Q)+O(q^{-1})$ tends to positive infinity. At common unit-radius round speed, the physical elapsed-time gap grows in the same proportion.

`CERT` Even for one fixed signed fibre correction, minimizing the overlap clock and minimizing travel give different controls. To reach $pi$ from $p$, the greatest acute-word overlap product is $a_0^2b_+^2=(1+t)^4/(4(1+t^2)^4)$. The four-letter word $(1,11,3,10)$ attains it. Addresses here are zero-based positions of the pairs of sign triples, with $-1$ first in lexicographic order. To certify optimality, assign each of the 144 orbit vertices the product $P_v$ of one attaining candidate path with $P_p=1$. For all 6912 acute edges $v\to w$ with overlap $c$, verify $P_w\ge P_vc$ by clearing positive denominators and bounding each numerator on a rational enclosure of $t$. Multiplying along a path gives the upper bound $P_w$ at its end, for any number of letters. The clock count relations force every minimizer for $pi$ to use two $a_0$ legs and two $b_+$ legs, with round length between $2.189$ and $2.190$. The two-letter word $(1,56)$ also ends at $pi$ and has round length between $1.719$ and $1.720$, as certified by the arc cosines. Thus a lower overlap clock can require a longer physical path even when the signed endpoint is fixed.

The orbit supplies exactly eight same-$H_i$ endpoints at the actual seam, namely $Wp^{\pm1}$ with $W\in\{1,-1,i,-i\}$. To see necessity, write an endpoint as $L p\bar R$. If it lies in the right $i$ fibre of $p$, the $j,k$ coordinates of both $L\bar R$ and $L i\bar R$ vanish separately, since the slope $t$ is transcendental and the coefficients rational. Thus $W=L\bar R$ is one of the four coordinate units in the $1,i$ plane, and $Ri\bar R=\pm i$. The 144 verified acute-reachable vertices include all eight choices. Their overlaps with $p$ lie in $\{0,\pm1,\pm\cos(2\alpha),\pm\sin(2\alpha)\}$. Both trigonometric values are transcendental, as nonconstant rational functions of $t$. In particular a native word from the actual seam cannot end at a same-$H_i$ point with overlap $1/\rho$ from the fixed-axis clock correction.

There is also a smaller phase symmetry of the literal classification. Left multiplication by $h=\exp(i\pi/4)$ sends $\alpha$ to $\alpha+\pi/4$. Its conjugation fixes $i$ and sends $j,k$ to $k,-j$, so it preserves the eight possible left factors. It conjugates each literal gate to another literal gate, preserves every edge overlap, and rotates all $H_i$ readings by the same spatial rotation. Together with $\alpha\mapsto-\alpha$, it pairs the eight phases in $[0,\pi/4]$ across $\pi/8$. In particular the two phases supporting Hopf endpoint matches are related by $\alpha\mapsto\pi/4-\alpha$, or $t\mapsto(1-t)/(1+t)$, and have the same clock gap by this symmetry. This change of frame cannot itself be enacted from the actual horizontal seam by native words. Its proposed endpoint $hp$ would have the same $H_i$ reading and algebraic overlap $1/\sqrt2$ with $p$, outside the eight attainable values above.

Suppose $K=r/s$ is rational and positive. A clock difference $\log X$ for a positive algebraic $X$ would require the overlap ratio, raised to $r$, to equal $X^s$. Transcendence of $t$ forces this equality as a rational-function identity over the algebraic numbers. All four orders vanish, so the same two count relations force overlap ratio one and $X=1$. In particular a common additive offset and rational $K$ cannot place two such literal clock readings exactly at distinct logarithms of algebraic numbers.

Under a detector calibration that uses these clock differences as logarithmic window shifts, fixes the Gaussian width and height cutoff, and allows the initial window center to be set, this gives approximate arithmetic settings for the [positive Gaussian cutoff filter](appendix-h-actual-theta-clock-errors.md#ou-gaussian-binomial-cutoff-tail). Put $h=\pi/H$, $e=H(h'-h)$ and $p_0=(wH)^{-2}$. The equally spaced binomial weights have multiplier $\cos^m((\pi+e)z/2)$ at $z=\gamma/H$. The leading cancellation coefficient of the ideal filter survives as $wH\to\infty$ with $\eta=w(wH)\log(2+H)\to0$ and $e=o(p_0)$.

In the normalized residual and its first scaled clock derivative, the change for $|e|\le p_0$ is $O_{m,X,Y}((1+\eta)|e|p_0^{m-1})$ on $|y|\le Y$, with $\eta=w(wH)\log(2+H)$. In the main integral at $z=1+p_0u$, differentiate the cosine power with respect to $e$. Its absolute cosine during interpolation is at most a constant times $p_0(1+u)$, so the difference has a factor $|e|p_0^{m-1}$ against integrable exponential moments. In the Stieltjes remainder put $r=(z^2-1)/(2p_0)$, use $z-1\le p_0r$ and $dz/dr=p_0/z$, and differentiate also in $z$. The latter derivative loses at most one cosine power and $dz/dr$ supplies the missing $p_0$. The endpoint change is $O(|e|^m)$. This bounds the remaining weighted integral by the same factor times $\eta$. Taking sufficiently large convergent denominators makes $H|h'-h|=o(p_0)$, with the corresponding growth in the physical length of the return words.

#### The two clocks together recover all six leg counts {#ou-zero-pis-native-two-clock-counts}

For acute literal words starting at the same horizontal seam $p=e^{i\alpha}$, keep the overlap clock and the elapsed time at a common constant speed on the round unit sphere. Their joint readings agree exactly when the words have the same six leg counts in the preceding overlap types. The result holds for every transcendental $t=\tan\alpha$ in $(0,1)$.

`ARGUED` The overlap-clock calculation leaves count differences of the form $(u,-2u,u,-2v,v,v)$ for integers $u,v$. Their arclength changes are $-u\Delta_a-v\Delta_b$, where
$$
\begin{aligned}
\Delta_a&=2\arccos(a_1)-\arccos(a_0)-\arccos(a_2),\\
\Delta_b&=2\arccos(b_0)-\arccos(b_+)-\arccos(b_-).
\end{aligned}
$$
Each defect is positive. If the leg has clock cost $s=-\log c$, its angle $\arccos(e^{-s})$ is strictly concave in $s>0$, and each count replacement preserves the sum of the two clock costs.

Suppose $u\Delta_a+v\Delta_b=0$ at a transcendental $t_0$. For each overlap $c(t)$, the phase $e^{i\arccos(c(t))}=c(t)+i\sqrt{1-c(t)^2}$ is algebraic over $\mathbb Q(i)(t)$. Thus $F(t)=e^{i(u\Delta_a(t)+v\Delta_b(t))}$ is algebraic over that field. Clear denominators in its irreducible minimal polynomial $P(t,Z)$. The value $F(t_0)=1$ gives $P(t_0,1)=0$. Transcendence implies the polynomial $P(t,1)$ vanishes identically. Irreducibility in $Z$ then gives the factor $Z-1$ as the entire minimal polynomial over $\mathbb Q(i)(t)$. Hence $F=1$ on $(0,1)$. The real exponent is continuous there and takes values in $2\pi\mathbb Z$, so it is constant.

As $t\downarrow0$, the expansions of the three $a$ types give $\Delta_a=\pi/2-(2+\sqrt2)t+O(t^2)$. The $b$ types all tend to $1/2$, and the opposite derivatives of $b_+$ and $b_-$ cancel, so $\Delta_b=O(t^2)$. Constancy forces $u=0$. Since $\Delta_b$ is strictly positive on $(0,1)$ and tends to zero at $0$, it also forces $v=0$. Both clocks therefore fix all six counts. Different gate orders and addresses can still share these counts.

### Native durations for arbitrary mounting axes {#ou-zero-pis-native-general-frame}

Keep the same two-sided reversible relative call and allow an arbitrary S axis $e$. Here a plane axis has exactly two nonzero coordinates, and a body diagonal has all three coordinates of absolute value $1/\sqrt3$. A nonzero exact target $\exp(txg)$ requires $g$ on an unoriented native orbit line of $f$ and one of the following mountings.

| Even axis $e$ | Odd axis $f$ | Minimum duration |
| --- | --- | --- |
| Coordinate axis | Perpendicular to $e$ | $t$ |
| Coordinate axis | Body diagonal | $3t$ |
| Body diagonal | Coordinate axis | $2t$ |
| Plane axis | Coordinate normal to its plane | $2t$ |

The coordinate S classification gives the first two rows. In the third row any two signed odd axes on different coordinate lines have a common native body-diagonal even axis with the prescribed dot product $c$. Two signs specify it, and the native orbit fixes the product of all three signs. Thus two comparisons connect $g$ to $-g$ through a perpendicular coordinate direction at duration $2t$. The ambient bound is exactly $2t$ because $|c|=1/\sqrt3$.

In the fourth row the native half-turn about $f$ fixes $f$ and reverses $e$. Comparing two calls with the same odd axis gives

$$
U_b(e,f)^{-1}U_b(-e,f)=\exp(-4b|x|e).
$$

Take $b=t/2$ and multiply on the left by $U_t(e,f)$ to cancel its even factor and get the target at cost $2t$. For the lower bound, again record odd coefficients at the preceding reduced even word $h$, with even coefficients divided by two. Each unoriented even line has two oriented native versions with the same associated forward odd axis. The half-turn that reverses the even axis fixes that odd axis. Give a nonempty prefix potential $-|r|$ if its first letter is associated with $g$, $+|r|$ if associated with $-g$, and zero otherwise, where $r$ is the first coefficient. The empty prefix has potential zero. At the empty prefix give odd axes $g,-g$ weights $2,-2$, with all other weights zero. A call of duration $a$ contributes a combined change of potential and odd weight of absolute value at most $a$. At the empty prefix this follows directly, and elsewhere it follows from the $1$-Lipschitz absolute value. The potential telescopes and the target charge contributes $2t$, giving the sharp bound.

To exclude the other mountings, first consider the stabilizers of the unoriented axes. Nonidentity rotations in the native tetrahedral group are coordinate half-turns and third-turns about body diagonals. Only coordinate axes, plane axes and body diagonals can therefore have nontrivial unoriented stabilizer. If the even stabilizer is trivial, each unoriented even line belongs to one native pair only, and zero even coefficients force all the signed pair durations to vanish. If the odd stabilizer is trivial, a one-axis target would leave nonzero duration on just one native pair, violating even cancellation. Two body diagonals are also excluded. Their oriented orbits each select one orientation per line. In those choices the total even and odd coefficients agree, so a zero even total prevents a nonzero odd target.

When both axes are plane axes, choose one common nonzero coordinate of the original axes. The image of each zero coordinate determines the native cyclic permutation, so either unoriented line identifies the image of the common coordinate. Orient the even and odd lines by the corresponding component relative to their original signs. Each forward native pair then has the same orientation sign in both counts. The two totals agree and the even total vanishes. If the even axis is a plane axis and the odd axis a coordinate line in its plane, the two forward pairs on any one even line reverse both axes simultaneously. Cancellation of the even coefficients on each such line cancels its odd contribution as well.

It remains to pair a plane axis with a body diagonal. The two orientations of a plane line each occur in exactly one native pair. Their associated body diagonals $D,D'$ are distinct and nonantipodal. The factor order can be tested by an action on a set. Give each oriented diagonal $D$ its own disjoint positive ray $P_D(s)$ for $s>0$, and use a common origin $o$. On the positive analytic side, the exponents of each individual unoriented axis form an additive real group, with the even coefficients divided by two. Represent each group by translation on a line through $o$ and by the identity off its line. Different groups can use some of the same rays.

If the plane axis is even, let its negative and positive half-lines be $P_D$ and $P_{D'}$, respectively. Give each odd diagonal $D$ the ray $P_D$ as its positive half-line and a fresh ray as its negative half-line. A forward call first sends $o$ to $P_D(a)$ by the odd coefficient $a$. This point has coordinate $-a$ on its even line and the even translation returns it to $o$. The call with the opposite even direction returns from $P_{D'}(a)$ in the same way. If the plane axis is odd, let its positive and negative half-lines be $P_D$ and $P_{D'}$, and take $P_D$ as the negative half-line of even diagonal $D$. A forward call again moves from $o$ to the specified ray and then returns by the even translation.

In either case every native relative call and its inverse fixes $o$, while a nonzero odd exponent on any target orbit line moves it. The analytic rigidity argument reduces equal exponential words by combining adjacent letters on the same axis, and translations satisfy those same combinations. The fixed-base-point action thus excludes an exact native word for the target and completes the classification.

### Rational and quadratic fields for the relative calls {#ou-zero-pis-native-rational-call-boundary}

Require the input and output of every relative call to be nonzero quaternions over a real coefficient field $K$. A quaternion inverse is its conjugate divided by its squared norm. Thus the operator of each call must belong to $\mathbb H[K]$. The fixed native gates have rational coefficients, so native conjugations and inversion preserve that condition.

For the two exact mountings with a body diagonal, one nonzero mark gives $K$-valued boundaries throughout an optimal analytic schedule precisely under these field conditions.

| Even axis | Odd axis | Condition on $K$ |
| --- | --- | --- |
| Coordinate axis | Body diagonal | $\sqrt3\in K$ |
| Body diagonal | Coordinate axis | $\sqrt3\in K$ or $\sqrt6\in K$ |

First take even axis $i$ and odd axis $(\sigma_i i+\sigma_j j+\sigma_k k)/\sqrt3$. Put $a=\cos s$, $b=\sin s/\sqrt3$, $A=\cos(2|s|)$ and $B=\sin(2|s|)$. Signed sums and differences of the $j,k$ coefficients of the relative call recover $2bA,2bB$. Its scalar and $i$ coefficients then give $aA,aB$. For $0<|s|<\pi/4$, the ratio $b/a\in K$ gives $a^2=1/(1+3(b/a)^2)\in K$. The nonzero value $A=2a^2-1$ gives $a,b\in K$, and $B=2\sqrt3a|b|$ gives $\sqrt3\in K$. At the endpoints the coefficients yield $1/\sqrt2$ and a nonzero rational multiple of $1/\sqrt6$, so their ratio again gives $\sqrt3$.

Now use odd axis $i$ and a signed body-diagonal even axis. Change the notation to $b=\sin s$ and $B=\sin(2|s|)/\sqrt3$. The $j,k$ coefficients give $aB,bB$, and the scalar and $i$ coefficients give $aA,bA$. In the interior this again forces $a,b\in K$, and $B=2a|b|/\sqrt3$ forces $\sqrt3\in K$. At the endpoints all four coefficients are integer multiples of $1/\sqrt6$, with at least one multiplier equal to $\pm1$. Thus the exact endpoint condition is $\sqrt6\in K$.

Both field conditions are attained. For the coordinate-even five-call schedule, use angles $\beta,2\beta$ with $\tan(\beta/2)=\sqrt3 r$ for a sufficiently small nonzero rational $r$. Then $\cos\beta$ and $\sin\beta/\sqrt3$ are rational, as are the corresponding double-angle expressions. For the diagonal-even four-call schedule all durations are equal. With $\sqrt3$ use an interior angle with rational sine and cosine. With $\sqrt6$ use the endpoint $|s|=\pi/4$ in all four calls. A spinor over a quadratic extension can be stored as $u+\sqrt d\,v$ with rational quaternions $u,v$. The left factor $A+\sqrt d\,B$ acts by $(Au+dBv,Av+Bu)$ on the eight rational coordinates. A fixed native gate acts on the two components separately.

The $\sqrt6$ endpoint schedule admits one set of fixed native control words that is strictly acute for both marks at a rational initial spinor. Take $e=(i+j+k)/\sqrt3$, $f=i$ and initial spinor $(-13-3i-3j-3k)/14$. The odd-axis chain is $i,-j,-i$. The two even axes are $(i-j-k)/\sqrt3$ and $(-i-j+k)/\sqrt3$. In chronological order the four inverse frame words have addresses $(7,14)$, $(165)$, $(70)$ and $(13,21)$. For each conjugated call, check its fixed inverse frame word on both its input and output spinors. Reversing the latter path checks the post-call frame word. All overlaps are between $1/98$ and $40/49$ for both marks. The final spinor is left multiplication by $\pm i$ of the initial one, as required at $tx=\pm\pi/2$. [Exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-native-quadratic-endpoint.py)

At these endpoints every relative call is $A/\sqrt6$ for an integral quaternion $A$ of squared norm $6$. An exact intermediate spinor is therefore $r/(\sqrt6)^\eta$ with rational quaternion $r$ and bit $\eta$. The call sends $(r,0)$ to $(Ar,1)$ and $(r,1)$ to $(Ar/6,0)$. Fixed native gates preserve the bit. For an oriented ray, where positive scaling is identified, one can use integer representatives of $r$ alone. The relative update on the ray is $r\mapsto Ar$ and unit normalization recovers the spinor with its sign. The two final spinors are antipodal. Identifying negative rescalings as well would make the two endpoint readings coincide.

The squareclass of the squared norm classifies the rational-rotation orbits of oriented rational rays. Rational rescaling changes the squared norm by a square, and rational rotations preserve it. Given two rays with the same squareclass, rescale the second representative $r$ by a positive rational $\lambda$ to the norm of the first $q$. The rational unit quaternion $(\lambda r)q^{-1}$ gives a left rotation between them. One endpoint relative update multiplies the invariant by the nontrivial class of $6$, so its action on even one rational ray requires an operation outside the rational rotation group. Two updates restore the class. The four-call construction has final actions $\pm i$, both available as native words.

One added integer ray action suffices for this endpoint family. For reference axes $(i+j+k)/\sqrt3,i$, the positive update uses $A=(1+i)(i+j+k)=-1+i+2k$. The negative numerator is $(-i)A$, and conjugation by $j$ gives $\bar A$, which implements the inverse ray update since $\bar A A=6$. Native conjugation moves these reference axes through their oriented tetrahedral orbit. Reversing the coordinate axis changes the mark sign, and reversing the diagonal multiplies the endpoint operator by the native central sign. Thus the ray update $r\mapsto Ar$ and fixed native words generate the endpoint updates for signed coordinate and diagonal axes.

For primitive integer coordinates $r=(w,x,y,z)$, the common divisor of the four coordinates of $Ar$ divides $6$ by $\bar A Ar=6r$. It contains $2$ exactly when $w=x$ and $y=z$ modulo $2$. It contains $3$ exactly when $y=x-w$ and $z=w+x$ modulo $3$. Reducing the four coordinates of $Ar$ gives these tests, so primitive normalization uses only these two factors.

After each of the first three calls of the replay the two signed spinors are orthogonal. The last call sends them to antipodal spinors. At an intermediate sample with positive-mark numerator $r_+$, a detector onto its ray has the rational matrix $r_+r_+^{\mathsf T}/\|r_+\|^2$ and gives readings one and zero for the two marks. The same projective test at the final sample gives identical readings. Each intermediate pairing uses the two paths of the same fixed schedule and the same initial spinor.

A single literal gate also supplies a scalar distinction after the second call. Use address $11$ on a separately reset probe and read the normalized signed overlap $\langle q,Gq\rangle/\|q\|^2$. It gives $1/98$ for the negative mark and $79/98$ for the positive mark, with both values strictly acute. Enumerating all $64$ addresses gives maximum separations $26/49$, $39/49$, $39/49$, and $0$ after the successive calls when the probe must be acute for both signs. At the endpoint every such scalar gate reading is even under the antipodal sign.

For a perpendicular mounting with a coordinate even axis, the scalar and even coordinate of the call give $aA,aB$, now with $b=\sin s$. In the interior $a^2=(aA)^2+(aB)^2$ recovers $a,b,A,B$ as rational numbers through the double-angle formulas. Removing the right rotation forces the odd axis to be rational. At an endpoint $aB=1/\sqrt2$ precludes a rational call. With a coordinate odd axis normal to an even plane axis, the scalar and odd coordinate give $aA,bA$. The interior calculation forces the even axis to be rational. An irrational plane axis can still permit an individual rational call at an endpoint.

The endpoint possibility cannot give an exact analytic schedule with rational boundaries. If the even axis is irrational and all calls are rational at one nonzero mark, every duration equals $a_0=\pi/(4|x|)$. On the positive analytic side, express odd coefficients in units of $a_0$ and even ones in units of $2a_0$. The letters now have integer coefficients. For each unoriented coordinate odd line, use translations on a separate integer line through a common point $o$. Denote the images under its positive and negative unit translations by $P_F,P_{-F}$. Each unoriented even line has one associated forward odd direction $F$, because reversing its plane axis by the native half-turn fixes the coordinate normal. Let either unit sign of that even letter act by transposing $o$ and $P_F$. Every relative call and inverse fixes $o$, and any nonzero odd integer coefficient moves it. These actions respect addition of coefficients on each line, so the analytic reduction to a single odd factor is impossible.

Thus a nonzero exact native schedule has rational states at its relative-call boundaries at some nonzero mark precisely in the two perpendicular configurations with both axes rational. The construction takes $\tan(\beta/2)$ to be a sufficiently small nonzero rational and uses the optimal schedule with arguments $\beta$ or $2\beta$. The associated double angles and the fixed gates all have rational coordinates.

For rational rays the operator need only be proportional to a rational quaternion, since it can be recovered up to scale by dividing the output representative by the input representative. In the diagonal configurations the interior component calculations now give rational $b/a$ and $B/A$. Since $a^2$ and $A$ are then rational, so is $B$. Yet its formula in terms of $a^2$ and $|b/a|$ still has a factor $\sqrt3$ or $1/\sqrt3$. This excludes both interior cases. At the endpoints the coordinate-even call has coefficients in ratio $\sqrt3$. The diagonal-even call has the integral ray coordinates already described.

In the perpendicular coordinate-even case, an interior rational ray requires rational $B/A$ and rational $\tan(s)f$, after removing the rational ray of the right coordinate factor. The squared norm $\tan^2(s)$ and the double-angle ratio $B/A$ force $\tan(s)$ rational. The odd axis is therefore rational. At the endpoint the even factor has rational ray $i$ and $\tan(s)=\pm1$, giving the same axis condition. In the perpendicular coordinate-odd case, the interior scalar and odd coordinate give rational $\tan(s)$. Removing this left factor yields rational $\tan(2|s|)e$, forcing $e$ rational. If an irrational axis uses endpoints alone, the same integer-letter obstruction applies. Thus oriented rational rays allow the rational perpendicular schedules and the diagonal-even endpoint schedule with its signed integral representatives.

### The shared endpoint, the intervening half-turn and the overlap clock {#ou-zero-pis-endpoint-frame-clock}

Follow the positive-mark frame path and return along the negative-mark frame path in the $\sqrt6$ experiment. Their identical initial spinor and antipodal final spinors yield a closed loop in $SO(3)$. In the double cover by unit spinors, the lift first follows the positive path, then follows the reversal of the negative of the other path. It ends at the negative of its starting point and hence has the nonzero class in $\pi_1(SO(3))=\mathbb Z/2$. For any continuous matching of the two time parameters that respects the endpoints, the signed inner product varies continuously from $1$ to $-1$. It vanishes somewhere. The spatial angle $2\arccos|\langle q_-,q_+\rangle|$ reaches $\pi$ there. In the displayed schedule it reaches $\pi$ after each of the first three calls.

After the second call the integer numerators are $(-30,30,-66,-30)$ and $(-30,-30,30,-66)$ with common squared norm $7056$. Use the same body vector $(-40i+15j-24k)/49$ in both experiments. Quaternion conjugation gives $k$ for the negative mark and $-k$ for the positive mark. This measures a spatial component in a common calibrated frame.

The integer schedule needs no primitive rescaling. At a boundary after $s$ calls it stores an integer quaternion $v$ with even coordinate sum and squared norm $196\,6^s$, representing $v/(14(\sqrt6)^s)$. The twelve native legs preserve this lattice, as is checked on the basis $(1,-1,0,0),(0,1,-1,0),(0,0,1,-1),(0,0,1,1)$. A norm-six multiplication sends every integer quaternion into the lattice since the sum of coordinates is congruent to the squared norm modulo two. The two marked sequences can be run by a 32-rule bilateral table. Use a separate prime $p_j\ge17$ at each of the 17 states on either sequence. For a step $v\mapsto Lv\bar R/d$, encode $p_jv$ and use numerator $p_{j+1}L(p_jv)\bar R$ and divisor $p_jd$. The specified rule is integral. A different guard prime divides none of the numerator norm factors, which come from its output tag, the current tag, $196\,6^s$ and the rotor norms $16$ or $6$. Thus it cannot divide all numerator coordinates. The terminal tags have no outgoing rules. The initial tag selects the marked input.

A single calibrated positive endpoint call and its inverse suffice as relative actions at the two marks. Its negative forward counterpart is the positive call followed by left multiplication by $-i$. The negative inverse first multiplies by $i$ and then uses the positive inverse. The common two-gate words $(11,273)$ and $(195,385)$ implement $-i$ and are acute at the four required placements, with reversed inverse words for $i$. An acute one-gate replacement is impossible because left multiplication by $-i$ has zero overlap with its input. The mark selects the correction.

**Equal clock times with prescribed frame actions.** Suppose all fixed legs use the same $-K\log c$ with $K>0$ for acute overlap $c$, and the base relative-call times have the same sum for both marks. Let $U$ be the 24 Hurwitz units and $\chi\colon U\to\mathbb Z/3$ the quotient by the eight coordinate units, taking $(1+i+j+k)/2$ to $1$. For the negative first restoration and second mount inputs, the 64 literal gates include 36 acute choices each. Exactly 24 have equal left and right residues and $13$-adic valuation zero in $c$. The other 12 have unequal residues and valuation one. At any state $Fv$ reached by a native word, its overlap under $G$ equals the overlap of $v$ under $F^{-1}GF$. This conjugation preserves the palette and both residues. Thus a word of zero overlap valuation has equal left and right residues. The required first restoration has pair $(0,1)$ and the second mount has $(2,1)$. Each must contribute at least one factor of $13$ regardless of its word length. Every other acute negative edge has denominator dividing $196\,6^s$, and hence contributes nonnegative valuation.

The exact 64-gate check at the positive circuit boundaries gives valuation zero on every acute edge. By conjugation this also holds on their full native orbits. Therefore arbitrary-length replacements of the prescribed block actions and closed native padding leave the negative-to-positive overlap-product ratio with valuation at least two. Equal total times would require ratio one. The same obstruction applies if each block uses a common word for both marks and is required only to match the prescribed projective boundary states. At the two positive inputs the only rotor pairs fixing the projective ray have both rotors in $\{1,-1\}$. Their quotient residues are zero, so matching the positive projective state forces the specified difference of residues. [Exact integer and overlap replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-signed-endpoint-register.py)

### Equal clocks with independently chosen restoration words {#ou-zero-pis-four-call-equal-clock-witness}

Keep the rational preparation above, and use the intermediate odd direction $j$ in the two telescoping pairs. In chronological order the odd axes are $-i,j,j,i$ with directions $-,+,-,+$. The even axes in the two pairs are $(-i+j-k)/\sqrt3$ and $(i+j+k)/\sqrt3$. The combined analytic action is $e^{2si}$, with terminal actions $\pm i$ at $s=\pm\pi/4$.

In each row use the entrance word, the mounted relative call and the restoration word, in that order. The restoration action is the full bilateral inverse of the entrance action. All addresses in the table are in execution order.

| Stage | Entrance | Restoration | Negative to positive overlap-product ratio |
| --- | --- | --- | --- |
| 1 | $(7,455)$ | $(2145,39)$ | $5/147$ |
| 2 | $(6)$ | $(154,3003,105)$ | $1$ |
| 3 | $(10010,2145,2310)$ | $(30030)$ | $147/5$ |
| 4 | $(1,30030)$ | $(13,2310)$ | $1$ |

The multiplication of the two unit rotor factors checks the inverse action in each row, up to simultaneous negation of both factors. The sixteen literal overlaps are strictly between zero and one on both marks. Their common product is $25/(2^8 7^{14})$. For the same fixed-leg clock $-K\log c$ with $K>0$, the total fixed times therefore agree. The first three stage ratios already multiply to one.

The same prepared experiment can use just the calibrated positive endpoint call and its inverse for both marks. The negative inverse is the positive inverse preceded by left multiplication by $i$, since $U_-^{-1}=U_+^{-1}i$. On the negative branch insert the words $(42,286)$, $(15015,5)$, $(10010,30)$ and $(15015,5)$ in chronological order of stages. Insert each word before the positive inverse in stages 1 and 3, and after the positive forward call in stages 2 and 4. In the mounted frame the former words multiply by $i$ on the left and the latter by $-i$. This reproduces the negative endpoint actions by $A_-=(-i)A_+$. In each stage the two new acute overlaps have product $1/4$. On the positive branch, immediately after the entrance word and before the call, insert the inverse pairs $(7,4290)$, $(143,210)$, $(1001,30)$ and $(1,30030)$. Each pair returns to its input and has two overlaps $1/2$. Both branches have the same fixed product $25/(2^{16}7^{14})$ and use the same calibrated relative action in each stage. The marks are inputs to this controlled experiment.

At the shared time after stage 3 the unit spinors are orthogonal. In a common frame use the rational unit body vector $(-15i+24j+40k)/49$. The spatial readings are $(2i-j+2k)/3$ and its negative, respectively. The fourth stage closes the two spatial endpoints at the same time with antipodal spinors. The equal-clock construction therefore includes a matched intervening time at which the spatial frames differ by a half-turn. [Exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-four-call-clock-lattice.py)

If the restoration is required to use the literal reversed inverse of the entrance word, the four intermediate directions $j,-j,k,-k$ in this telescoping construction all fail the equality test for this preparation. At each stage use a root gate $H$ with acute overlaps on the two incoming and two outgoing states. The negative-to-positive product ratio for the corresponding step and its reversal is
$$
R(H)=\frac{c_{-,\mathrm{in}}(H)c_{-,\mathrm{out}}(H)}
           {c_{+,\mathrm{in}}(H)c_{+,\mathrm{out}}(H)}.
$$
After a prefix $F$, the actual next gate $G$ has these same four overlaps with $H=F^{-1}GF$, and the prefix updates to $FH$. Thus the root-admissible ratios apply at every word length. The replay gives integer linear combinations of prime valuations that are nonnegative on every generator ratio. A total ratio of one requires every used generator to have valuation combination zero. For $j$ and $-k$ apply a second nonnegative combination on that reduced palette. In all four cases the final palette for the second call is empty and its required left mount differs from the identity. This proves the obstruction with arbitrary word lengths and free right rotors under literal reversal. [Valuation tests](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-four-call-clock-lattice.py)

### Four coordinate pulses from one registered signed source {#ou-zero-pis-registered-spectral-axis-drive}

Fix a registered spectral magnitude $\gamma>0$. Suppose the data channel supplies $\exp(\sigma\gamma\tau i/2)$ with a calibrated phase and fixed coordinate steering. The sign $\sigma$ enters through the source. Write $D_a(z)=\exp(\sigma z a)$ for a pulse on coordinate axis $a$. Its exposure is $2|z|/\gamma$. For $B=\arctan\sqrt2$, the chronological order is right to left in

$$
D_j(-\pi/8)D_k(B)D_j(-3\pi/8)D_i(\pi/4)
=\frac{-\sigma+i+(1-\sigma)j+(1+\sigma)k}{\sqrt6}
=U_\sigma .
$$

The identity $kj=-jk$ moves the second $j$ pulse past $k$ in the sine term. The sum of the two $j$ angles is $-\pi/2$ and their difference is $\pi/4$. Using $\cos B=1/\sqrt3$ and $\sin B=\sqrt{2/3}$, the first three factors have product $(-\sigma j+i+\sigma k)/\sqrt3$. The last factor is $(1+\sigma i)/\sqrt2$. The inverse reverses the execution order and negates the pulse angles. Both directions use exposure $2(3\pi/4+B)/\gamma$ for either sign. [Exact matrix replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-registered-spectral-axis-drive.py)

All pulses can use positive durations of a single $i$-axis generator. The unit $(1+i+j+k)/2$ cyclically conjugates $i,j,k$, and conjugation by $j$ reverses $i$. Choosing a fixed conjugation for the oriented axis implements each pulse by the base exposure between a control and its inverse. When these controls have calibrated durations independent of the incoming data, the control durations agree across the two marks at every call. With a native overlap clock the steering contributes its own overlap costs.

Four pulses are necessary in the model whose product contains only pure signed coordinate pulses. If at most two coordinate axes occur, conjugation by the remaining axis sends $\sigma$ to $-\sigma$ and preserves the scalar coefficient. The scalar coefficient of $U_\sigma$ is odd and nonzero. A word of three pulses must therefore use all three axes. Its even scalar coefficient is the product of the three cosines, which must vanish. On each axis the even vector coefficient is the cosine for that axis times the two other sines, up to sign. A vanishing cosine forces one even vector component to vanish. All three even vector components of $U_\sigma$ equal $1/\sqrt6$.

Use the [equal-clock schedule](#ou-zero-pis-four-call-equal-clock-witness) with its original sixteen outer gates and successive calls $U_\sigma^{-1},U_\sigma,U_\sigma^{-1},U_\sigma$. Its outer overlap product is $25/(2^8 7^{14})$ in each branch. The shared exposure and the cumulative outer clocks agree at the end of stage 3, where the same rational body probe gives opposite results. At the end of stage 4 the clocks agree again, the spatial frames coincide and the spinors are antipodal. The signed phase and calibrated steering are apparatus premises. The imported RH gives real signed ordinates for the spectral register. A physical coupling from the S-arc to that register remains to be derived.

### Five coordinate pulses suffice for the native steering clocks {#ou-zero-pis-registered-native-steering-obstruction}

Keep the outer entrance and restoration words of the [equal-clock schedule](#ou-zero-pis-four-call-equal-clock-witness). Implement each oriented coordinate pulse by a common native entrance word, the calibrated $i$-axis call or its inverse, and a common native restoration with the full inverse frame action. Each word must be acute on both marks. The two words can be chosen independently and may have arbitrary length. Every four-pulse product with endpoints $U_\sigma$ has unequal fourth-stage clock increments, even with native words around the $i$-axis pulse. Five pulses per stage suffice to recover both shared clock readings.

**Classification of the four pulses.** At least three axes must occur, and adjacent equal axes would combine to yield three pulses. Denote the repeated axis by $A$ and the other two by $B,C$. In the separated repeat $A,B,A$ let the angles be $x,y,z$. Its even scalar, odd $A$, odd $B$, and even $C$ coefficients are

$$
p=\cos y\cos(x+z),\quad a=\cos y\sin(x+z),\quad
b=\sin y\cos(x-z),\quad c=\varepsilon\sin y\sin(x-z),
\qquad AB=\varepsilon C .
$$

The last distinct pulse $D_C(w)$ may multiply this triple on either side. In both orders the even scalar is $p\cos w$, the even $C$ coefficient is $c\cos w$, the odd scalar is $-c\sin w$ and the odd $C$ coefficient is $p\sin w$. Matching $U_\sigma$ forces $p=0$, $\tan w=1$ and $C=i$, the unique vanishing odd vector coordinate. The target odd $B$ coefficient is $\varepsilon$ times the even $C$ coefficient. Thus $b=\varepsilon c$. Left multiplication by $D_C(w)$ would then give even $A$ coefficient $-\varepsilon b\sin w=-c\cos w$, contradicting equality of the even vector coefficients. Right multiplication gives $a=-\varepsilon c$ and hence $x+z=\pi/2\bmod\pi$ and $x-z=\pi/4\bmod\pi$. In particular the cosines of $x,z$ are nonzero. Putting $t=\tan z$ gives $\tan x=t+2$, $t(t+2)=1$ and $\tan y=-(t+1)$, so $t=-1\pm\sqrt2$.

In the remaining arrangement $A,B,C,A$ with angles $x,y,z,w$, the middle product has even scalar $p=\cos y\cos z$, even $A$ coefficient $a=\pm\sin y\sin z$, and odd coefficients $b=\sin y\cos z$ and $c=\cos y\sin z$ on $B,C$. The outer pulses give even scalar $p\cos(x+w)$, even $A$ coefficient $a\cos(x+w)$, and odd $A$ coefficient $p\sin(x+w)$. The target forces $p=0$ and then $A=i$. The odd $B,C$ coefficients are $b\cos(x-w)$ and $c\cos(x-w)$. Both must be nonzero, forcing $\cos y\cos z\ne0$, a contradiction. This covers all four-pulse arrangements. The two choices of $t$ for each order $j,k,j,i$ and $k,j,k,i$ give four sets of tangents. The central sign from the choices of angle representatives is common to both marks. It does not affect overlaps.

The pulse tangents in stage 4, in time order, are $1,-1-\sqrt2,\sqrt2,1-\sqrt2$ on axes $i,j,k,j$. With positive common normalization factors removed, all the intermediate marked states have coordinates in $\mathbb Z[\sqrt2]$. For each entrance leg compute the two root overlaps by taking dot products of the two incoming states with their images under one of the 64 gates. For each restoration leg use the two outgoing states in the unmounted frame and reverse the restoration word. An orthogonal gate and its inverse have the same overlap on the respective ends of the same edge, so the reverse word has the same overlap product. If a word has already accumulated action $F$, conjugating its next gate by $F^{-1}$ brings both overlap calculations to the initial states for that word. This preserves the 64-gate palette.

For an acute root gate let $R=c_-/c_+$ and $V_p(R)=v_p(|\operatorname{Norm}_{\mathbb Q(\sqrt2)/\mathbb Q}R|)$. The functional

$$
-V_{23}+V_{31}+V_{73}-V_{89}+V_{113}+V_{601}+V_{743}-V_{6079}+V_{9319}
$$

is additive on products and applies to both sets of tangents in the $j,k,j,i$ order. For the exchanged order the replay uses

$$
V_{23}-V_{31}+V_{97}-V_{113}+V_{223}-V_{263}-V_{601}+V_{4663}+V_{5233}+V_{6079}+V_{7417}.
$$

Over all gates acute on both marks, each certificate gives the same minima on the eight entrance and reversed restoration legs in chronological pulse order, $(0,0,0,1,1,0,0,0)$. The second and third pulses require nonempty steering on both sides, since each changes the coordinate line of the base call. The total functional is positive, and an overlap-product ratio of one has value zero. The fixed outer words have ratio one in stage 4, and each pulse has the same spectral exposure on both marks. Equal clocks at the end of stage 3 therefore preclude equal clocks at the end of stage 4 for every minimal four-pulse product with these outer frames. [Exact steering replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-registered-clock-native-steering.py)

For the original [pulse sequence](#ou-zero-pis-registered-spectral-axis-drive), impose the stricter rule that every restoration is the literal reverse inverse of its entrance and that $i$ calls run directly. The first three stages already cannot have equal accumulated clocks. For each root gate use the product of its entrance and corresponding outgoing ratio. The replay checks a norm-valuation functional that is nonnegative at all nine nontrivial steering positions and has minimum $2$ at the $k$ pulse of stage 1. That pulse requires a nonempty entrance.

**Five-pulse construction.** Use the original pulse sequence in each forward call and its inverse in each inverse call. In each stage split one coordinate pulse of angle $z$ into successive pulses of angles $\arctan t$ and $z-\arctan t$ on the same axis. Use the gate addresses below for the steering entrances around the four non-$i$ pulses in execution order. Their restorations are the literal inverse gates. The $i$ pulses run directly.

| Stage | Pulse to split | Steering entrance addresses | Interval for $t$ |
| --- | --- | --- | --- |
| 1 | $k$ | $(42,21,33,91)$ | $(-15/16,-7/8)$ |
| 2 | $k$ | $(6006,3003,39,6006)$ | $(7/16,1/2)$ |
| 3 | first $j$ | $(66,78,429,66)$ | $(0,1/16)$ |
| 4 | $k$ | $(858,3003,2730,11)$ | $(7/16,1/2)$ |

At the split location the unmounted midpoint on sign $\sigma$ is proportional by a positive factor to $(1+\sigma t A)q_\sigma$ for its incoming state $q_\sigma$ and axis $A$. Hence all numerators of overlap and of one minus overlap at these midpoints are quadratic polynomials in $t$ over $\mathbb Q(\sqrt2)$. The replay checks their three Bernstein coefficients on each closed interval, including positivity of the two end values and the mixed coefficient obtained by polarizing at the interval endpoints. All four modified midpoint gates remain strictly acute throughout each interval on both marks. The clock product ratio minus one has opposite signs at the endpoints. After multiplying by its positive denominator the numerator is a polynomial of degree at most four, so one can choose the smallest real root in each open interval. Each bracket is between zero and the original pulse tangent, with pulse angles chosen in $(-\pi/2,\pi/2)$. The two pieces have the original sign at the chosen root. This retains the original total spectral exposure. [Exact interval and overlap replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pis-registered-clock-native-steering.py)

The inner overlap products now agree across marks in each stage. The outer products still have ratio one cumulatively through stage 3 and through stage 4. Since splitting preserves each mounted operator, the same rational body probe gives opposite results at the common third-stage time. At the common final time the frames coincide and the spinors are antipodal. Under the fixed outer schedule, five is the least uniform cap on coordinate pulses per stage for this steering model. The construction uses calibrated real angles and the registered signed clock.

Only stages 3 and 4 need a split if the clocks need to agree at the two prescribed observations. Use uncut steering addresses $(1,3,42)$ and $(13,21,91)$ for stages 1 and 2, from the independent native-clock reconstruction. In stage 3 split the first $j$ pulse, use $(13,13,3,462)$, and take the root in $(0,1/16)$ of the ratio including the first two stages. The same strictly acute interval check and opposite endpoint signs apply. Use the stage-4 row above. This schedule uses 18 spectral pulses and 44 native gates and retains the total spectral exposure of the four-pulse endpoint products.

The relative rotation at the common third-stage time is a half-turn about the body axis $n=(40i-15j+24k)/49$. Quaternion multiplication gives $\bar q_-q_+=n$ for the two unit spinors. Thus for a unit body probe $v$ the distance between readings is $2\sqrt{1-(n\cdot v)^2}$. The two readings agree precisely on the axis and are opposite on its perpendicular plane. At the common final time all body probes agree because the relative spinor is central.

The third-stage pair lies in one native bilateral orbit. Their integer representatives after removing a common factor are $(2,5,3,16)$ and $(-11,8,10,-3)$, both of squared norm $294$. From the first state, the native word $(3,5)$ reaches the second, and the word $(3,10010)$, also started at the first state, closes there. Both words have overlaps $(2/3,2/3)$ and therefore duration $2K\log(3/2)$. One acute gate cannot reach the orthogonal spinor because its overlap with the initial spinor would be zero. This gives a two-gate equal-time realization of the native orbit relation, with the half-turn still observable to probes perpendicular to $n$ in a fixed frame.

## Choosing a common normal under an absolute phase cap {#ou-balanced-raw-echo-anchor}

Two calibrated unit normals $X_2,X_3$ have angle $\delta$. An apparatus sets both arm clocks by the same fourth normal $W$. Use unit calibrated gain and raw lags $-\log(W\cdot X_i)$ on the two arms, with the same hidden signed ordinate $\Gamma$. Each arm must fit absolute phase cap $0<\lambda\le\pi$ throughout $|\Gamma|\le T$, so both overlaps must be at least $e^{-\lambda/T}$. The observed dark probability is $\sin^2(\Gamma D/2)$ where $D$ is the absolute difference of the raw lags. Both input normals lie in a shrinking neighborhood of a fixed regular normal on the actual body. [Registered signed echo](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

Put $\alpha_T=\arccos(e^{-\lambda/T})$. The two arms admit a common anchor exactly when $\delta\le 2\alpha_T$. Among all unit anchors the largest relative lag is
$$
D_{\max}=\log \frac{\cos(\alpha_T-\delta)}{\cos\alpha_T}.
$$
The maximum chart height is $T_{\max}=\lambda/[-\log\cos(\delta/2)]\sim8\lambda/\delta^2$. At that height the feasible anchor is the midpoint of the two rays and gives zero contrast. At a feasible smaller height the maximizing normal is in their plane, at angle $\alpha_T-\delta/2$ from the bisector toward one input. For the nonempty retained zero law, the first positive ordinate is greater than $14$. Thus $\lambda\le\pi$ gives $\alpha_T<\pi/4$ for every admissible $T$. In the bisector and transverse coordinates $u,v$, the smaller absolute scalar coordinate of the two sign choices is $\bigl||u_0|\cos\beta-|v_0|\sin\beta\bigr|$ with $\beta=\alpha_T-\delta/2$. This is less than $1/\sqrt2$, because $u$ tends to the fixed regular start normal and $|v_0|\sin\beta\le\sin\alpha_T<1/\sqrt2$. At least one optimizing anchor therefore lies in the actual regular normal belt, also at fixed cutoff. [First enclosed ordinates](appendix-a-cayley-label-information.md)

Resolve $W$ into its bisector component $x$ and signed transverse component $y$, choosing $y\ge0$ by relabeling. The overlaps are $x\cos(\delta/2)\pm y\sin(\delta/2)$ and their minimum is at most $\cos(\delta/2)$. Where both are positive the ratio increases with $y/x$. At fixed ratio, the largest minimum occurs for $x^2+y^2=1$, since a perpendicular component reduces both overlaps by the same positive factor. Writing $x=\cos\beta$, $y=\sin\beta$, the constraint becomes $\cos(\beta+\delta/2)\ge e^{-\lambda/T}$. Equality gives $\beta=\alpha_T-\delta/2$ and the optimum. Orthogonal rotations of the complete mounted configuration preserve this selection. [Actual inverse Gauss chart](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

### Sharp finite-band and optimized dark rates

Retain the actual Poisson-weighted zeros furnished by the imported RH. Write $Z$ for their positive-ordinate full normalizer and $I(y)=\int_0^y(1-\cos u)\,du/u^2$. Since $TD_{\max}\le\lambda\le\pi$, the dark probability increases with the lag for every retained mark. The optimal anchor above therefore maximizes its average.

If $T\to\infty$ and $T\delta^2\to0$, then $D_{\max}\sim\sqrt{2\lambda/T}\,\delta$ and the optimal dark probability satisfies
$$
p_T\sim\frac{\lambda}{4\pi Z}\,\delta^2\log T.
$$
If $T\delta^2\to x$ with $0<x<8\lambda$, put $y=\sqrt{2\lambda x}-x/2$. Then $TD_{\max}\to y$ and
$$
\frac{p_T}{\delta^2\log T}\ \longrightarrow\ \frac{yI(y)}{4\pi Z x}.
$$
These follow by expanding $\log\cos$ at the two small angles and using the quadratic and finite-band Poisson laws. If $T\delta^2\to8\lambda$ along feasible values, the limiting normalized rate is zero, since $TD_{\max}\to0$. [Finite-band Poisson law](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

Allow the cutoff to depend on the geometric separation. The sharp equivalent is
$$
\sup_T p_T\ \sim\ \frac{\lambda}{2\pi Z}\,\delta^2\log(1/\delta).
$$
The upper bound uses $p_T\le D_{\max}^2 \mathbb E_T[\Gamma^2]/4$, $D_{\max}\le\delta\tan\alpha_T$ from the derivative of $\log\cos$, and $\log T\le2\log(1/\delta)+O(1)$ from feasibility. Bounded cutoffs contribute $O(\delta^2)$. For a matching choice use $T=\delta^{-2}/\log(1/\delta)$ in the first regime.

A sequence of cutoffs attains this leading constant precisely when $T\delta^2\to0$ and $\log T/\log(1/\delta)\to2$. Indeed at an interior positive limit $x$ the quadratic bound already loses a strict factor because $y^2/x=(\sqrt{2\lambda}-\sqrt{x}/2)^2<2\lambda$. The threshold limit gives zero. In the regime $T\delta^2\to0$, the first rate formula gives the stated logarithmic requirement and its sufficiency.

At the exact equal-Gram cut, the transverse calculation gives $\delta=d_0 L^3+O(L^4)$ with $d_0=(c^2/4)\sqrt{2K_t/(A-b)}$. The squared norm of the transverse tangent of unit $\nu$ component is the Schur complement $2K_t/(A-b)$ of the normal metric on $\operatorname{span}\{k,\nu\}$. This plane has metric eigenvalues $2,K_t$. The optimized dark probability at that cut is therefore asymptotic to $3\lambda d_0^2 L^6\log(1/L)/(2\pi Z)$. This rate accounts for separate exposure of the two raw lags. [Latitude and transverse separation at the equal-Gram cut](appendix-g-calibrated-path-noise.md#ou-actual-balanced-latitude-equal-gram)

The waist anchor on the common meridian also supports prior compensation when a reversible coordinate record is available. For its positive overlap $p_i=W\cdot X_i$ and the calibrated reference $p_3$, compile the signed lag $-\log(p_i/p_3)$ before applying the marked drive. The reversible ratio calculation takes the exact quotient and gives zero on the reference. Its nonzero lag has magnitude $D=\Theta(L^3)$ at the equal-Gram cut. At $T=\lambda/D$ one bounded relative echo then gives $p_T\sim D\log(1/D) I(\lambda)/(4\pi Z)$. The available bandwidth in this implementation is set by the compiled lag. [Reversible ratio and signed phase](appendix-g-calibrated-path-noise.md#ou-actual-balanced-rational-lag-transfer)

### Worst-case calibration error in the two input normals

Suppose each actual normal can lie anywhere within angle $\eta$ of its calibrated normal, independently. Denote their calibrated separation by $\delta$. Assume the angles are small enough that these neighborhoods and the selected anchors lie in the regular belt. Feasibility for both arms and all allowed inputs requires $\alpha_T\ge\delta/2+\eta$. For $0\le2\eta<\delta$, define $a=\alpha_T-\eta$. The maximum guaranteed absolute lag is
$$
D_{\rm rob}=\left[\log\frac{\cos(|a-\delta|+\eta)}{\cos(a-\eta)}\right]_+ .
$$
When $2\eta\ge\delta$, the uncertainty sets intersect and the guaranteed lag is zero.

For the proof let $\theta$ be the larger nominal angle from the anchor to the two calibrated normals. The cap gives $\theta\le a$, and the smaller nominal angle is at least $|\theta-\delta|$ by the triangle inequality. The two true angles vary independently in their intervals of radius $\eta$. Their closest possible clock values are obtained by decreasing the larger nominal angle and increasing the smaller one until the intervals touch or the endpoints are reached. Where this gives a positive gap, its upper bound $\log\cos(|\theta-\delta|+\eta)-\log\cos(\theta-\eta)$ increases with $\theta$. Below $\delta$ its derivative is the sum of two nonnegative tangents, and above $\delta$ it is their positive difference since $\delta>2\eta$. Take $\theta=a$ and anchor on the great circle of the two nominal normals to attain the smallest possible near angle $|a-\delta|$. This attains the bound, including the zero-gap regime.

In the range $T\delta^2\to0$ with $\eta/\delta\to q<1/2$, the optimal rate above is multiplied by $(1-2q)^2$ to leading order. Indeed $a\gg\delta$ and $D_{\rm rob}\sim(\delta-2\eta)\sqrt{2\lambda/T}$, so the truncated zero moment gives this factor.

### Choosing a band when one mark is used for several comparisons

One comparison exposes both raw arm lags with the absolute cap above. In a bright/dark block, make $m$ such comparisons on the same hidden mark and add their relative phases before reading the signal. Choose its retained cutoff $T$ and $1\le m\le R$ before the independent mark draw. Different geometric anchors can be used in the block. Their net absolute lag $d$ is bounded by $mD_{\max}(T,\delta)$, and using the maximizing anchor in all slots attains that endpoint. The charged cost unit is one two-arm comparison.

When $R\delta\to0$, the maximal dark probability per charged slot has the sharp equivalent
$$
\mathcal R\sim \frac{\lambda}{2\pi Z}\,R\delta^2\log\frac1{R\delta}.
$$
For a fixed choice of $m$, put $u=m\delta$. The maximizing anchor repeated on a cutoff sequence attains the leading rate for that $m$ precisely when $Tu^2\to0$ and $\log T/\log(1/u)\to2$. One working choice at $m=R$ is $T=u^{-2}/\log(1/u)$.

For the upper bound write $p_T(d)=\mathbb E_T\sin^2(\Gamma d/2)$ and use $d\le u\tan\alpha_T$. Bounded cutoffs give $O(u^2)$. If $T\to\infty$ and $Tu^2$ is bounded, then the truncated moment gives $p_T(d)\le(\lambda/(4\pi Z)+o(1))u^2\log T$, with $\log T\le2\log(1/u)+O(1)$. If $Tu^2=v\to\infty$, the full Poisson bound $p_T(d)=O(d[1+\log(1/d)])$ and $d=O(u^2/\sqrt v)$ give $p_T(d)=o(u^2\log(1/u))$. At a finite positive limit of $Tu^2$, pass to a further limit $y=Td$. The normalized finite-band coefficient of $p_T(d)/(u^2\log T)$ is $yI(y)/(4\pi Z v)$, with $y^2\le2\lambda v$. This is strictly below $\lambda/(4\pi Z)$, by $I(y)<y/2$ for $y>0$ and the zero coefficient at $y=0$.

For the lower bound in a block take the repeated maximizing anchor with $T=u^{-2}/\log(1/u)$. Then $T\delta^2\to0$ and $Td\to0$, and its truncated second moment gives $p_T(d)\sim(\lambda/(2\pi Z))u^2\log(1/u)$. Dividing by $m$ gives the fixed-$m$ rate. The bounds apply along every sequence of admissible $m$. The scalar $m\log(1/(m\delta))$ is increasing over $1\le m\le R$ for small $R\delta$, yielding the sharp rate at $R$. [Poisson tails and reuse](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

At fixed missed-detection tolerance $\epsilon\in(0,1)$ and zero false detection, the minimum worst-case number of comparisons in this protocol is asymptotic to
$$
\frac{2\pi Z\log(1/\epsilon)}
 {\lambda R\delta^2\log(1/(R\delta))}.
$$
Repeat the optimal block size and stop on the first dark. For the lower bound, condition on the protocol's private randomness and follow its all-bright history. The block dark probabilities are uniformly $o(1)$ because $mD_{\max}=O(R\delta)$ for every nonempty retained spectrum and the full Poisson bound applies. The logarithm of the reciprocal missed-detection probability is at most $(1+o(1))\mathcal R$ times the total announced comparisons. This also applies if the cutoff, block size and anchors depend on previous recorded outcomes.

When $R\delta$ stays bounded below, the comparison cost for fixed error is $\Theta(\delta^{-1})$. For the upper bound choose a fixed cutoff above the first positive height and a fixed small anchor tilt toward the calibrated direction of the difference of normals. The tilt can be chosen to fit the absolute cap and the actual normal belt. This yields a lag of order $\delta$, so order $\delta^{-1}$ repetitions keep a fixed positive dark probability on the first ordinate. For the lower bound, $p_T(d)\le C m\delta\,\tan\alpha_T\,\mathbb E_T|\Gamma|$. The factor $\tan\alpha_T\,\mathbb E_T|\Gamma|$ is bounded uniformly in $T$ since the truncated first moment grows at most as $1+\log^2 T$ and $\tan\alpha_T=O(T^{-1/2})$. Total dark probability is therefore bounded by a constant times $\delta$ times the total number of slots.

The same cost orders give a lower bound for coherent controls on a calibrated relative-phase slot interface. In this interface the reference slot is identity and a tested slot inserts a phase with generator norm at most $D_{\max}$. Intermediate controls can use quantum memory and do not separately access the mark. The first two derivatives of the block isometry in $\Gamma$ are bounded in norm by $mD_{\max}$ and $m^2D_{\max}^2$. The channel derivative bounds follow by differentiating the isometry and its adjoint. The symmetric mark average cancels the first derivative at zero. Thus its diamond distance from the reference is at most a constant times $\mathbb E_T\min\{1,(m\Gamma D_{\max})^2\}$. The same three cutoff ranges bound this by $O(u^2\log(1/u))$ for small $u=m\delta$, and the first-moment argument gives $O(u)$ uniformly. Replacing whole marked blocks one at a time and conditioning on earlier records gives the lower bounds at fixed testing error. The bright/dark construction attains their orders.

For the equal-Gram cut $\delta\asymp L^3$. A reuse budget $R\asymp L^{-s}$ with fixed $0\le s<3$ gives order $L^{-(6-s)}/\log(1/L)$ comparisons. The order becomes $L^{-3}$ when $R\gtrsim L^{-3}$.

### The cutoff that optimizes the second term

For $u=m\delta\to0$ put $B=\log(1/u)$ and $x=Tu^2$. Set $a=1/\sqrt{2\lambda}$, $b=\lambda/18$, and $h=-\log(2\pi)-1$. Let $x_*$ solve
$$
B\left(\frac{a\sqrt{x_*}}m+2b x_*\right)=1,\qquad
\Phi_m=\log x_*-2B\left(\frac{a\sqrt{x_*}}m+b x_*\right).
$$
For fixed $m$ or varying integer $m$ with $m\delta\to0$, the optimized block dark probability is
$$
\sup_{T,W}p_T(mD)
=\frac{\lambda u^2}{4\pi Z}\,[2B+h+\Phi_m+o(1)].
$$
Using the maximizing anchor, a cutoff reaches this expansion to additive $o(u^2)$ precisely when $Tu^2/x_*\to1$. If $m=o(\sqrt B)$ this means $T\sim2\lambda/(\delta^2B^2)$. If $m/\sqrt B\to\infty$ it means $T\sim9/(\lambda B u^2)$. The equation for $x_*$ covers the transition.

The counting law gives $\mathbb E_T\Gamma^2=T(\log T+h)/(2\pi Z)+O(\log^2 T)$, $\mathbb E_T\Gamma^4\sim T^3\log T/(6\pi Z)$, and $\mathbb E_T\Gamma^6=O(T^5\log T)$. In the fourth moment the relative error of its leading term is $O(1/\log T)$. The second-moment formula follows from $\sum_{0<\gamma\le T}\gamma^2/(1/4+\gamma^2)=N(T)-Z_T/4$, where $Z_T$ is the retained normalizer. The higher moments follow by partial summation of the zero count.

In the leading-optimal region $x\to0$, $\log T/B\to2$, all retained accumulated phases tend uniformly to zero and the dark probability increases with the lag. Use the exact $D_{\max}$ in the expansion of $\sin^2(m\Gamma D_{\max}/2)$ to obtain
$$
\frac{4\pi Z\,p_T}{\lambda u^2}
=(\log T+h)\left[1-a\frac{\sqrt x}m-bx
+O\!\left((\sqrt x/m+x)^2+T^{-1}+x/\log T\right)\right]+o(1).
$$
The $\sqrt x/m$ loss comes from the $\delta^2$ term of $\log\cos(\alpha_T-\delta)-\log\cos\alpha_T$. The $x$ loss comes from the fourth zero moment. The choice $x=x_*$ first gives a value $2B-O(\log B)$. Any sequence competitive with it must satisfy the leading-optimal conditions proved above. The last expansion then forces $|\log x|=O(\log B)$ and $B(\sqrt x/m+x)=O(\log B)$. Thus its remainder is $o(1)$ and the variable term is $\log x-2B(a\sqrt x/m+bx)$. This function is strictly concave in $\log x$ and has its maximum at $x_*$. For $r=x/x_*$, the loss from the maximum is a convex combination of $2(\sqrt r-1)-\log r$ and $r-1-\log r$. Both vanish only at one and are bounded away from zero outside each neighborhood of one, proving the cutoff assertion.

For the slot rate with $m\le R$ and $R\delta\to0$, the same expansion is optimized at $m=R$ up to $o(R\delta^2)$. The maximized variable term $\Phi_m$ increases with $m$, since both penalty coefficients $B/m$ and $B$ decrease. Writing $t=m/R$ and $Y=2\log(1/(R\delta))+h+\Phi_R$, the normalized rate at $m$ is therefore at most $t(Y+2\log(1/t))+o(1)$ in units of $\lambda R\delta^2/(4\pi Z)$. This is at most $Y+o(1)$ because $Y$ tends to infinity. The repeated block at $R$ attains it. Each block probability is uniformly $O((R\delta)^2\log(1/(R\delta)))$. Replacing block probability by its all-bright logarithmic loss therefore changes the normalized rate by $o(1)$. The total budget at missed-detection tolerance $\epsilon$ is $4\pi Z\log(1/\epsilon)/[\lambda R\delta^2(Y+o(1))]$.

### Fixed-error costs in the saturated reuse regime

Suppose $R\delta\to a\in(0,\infty]$. For $u>0$ let
$$
H(u)=\sup_{\substack{T\text{ a positive zero height}\\0\le d\le u\tan\alpha_T}}
             -\log[1-p_T(d)] .
$$
Here $-\log0=+\infty$. For $h=\log(1/\epsilon)$ define
$$
C(a,h)=\inf\left\{\sum_j u_j:\ 0<u_j\le a,\
                     \sum_j H(u_j)\ge h,\ \text{finite list}\right\}.
$$
For the bright/dark protocol with fresh independent marks, zero false detection and miss probability at most $\epsilon$, the minimum worst-case budget obeys $\delta N\to C(a,h)$. The optimization uses the all-bright logarithmic loss, so it retains the effect of a block with finite or even unit dark probability.

The retained distribution is constant between consecutive distinct positive zero heights, while the cap tightens as $T$ increases. Thus choosing the left endpoint of each such interval gives every needed cutoff. At a fixed $T$ and $m\delta\to u>0$, the interval of available absolute lags tends to $[0,u\tan\alpha_T]$ by the exact anchor formula. The planar anchors between the bisector and the maximizing tilt realize the interval. The sign chosen to fit the belt at the endpoint also fits throughout: the two scalar contributions have opposite signs, and each is individually bounded by $1/\sqrt2$. This proves the upper bound by implementing any finite list in the definition of $C$. A tiny extra block makes the hazard constraint strict when needed, so rounding to integer slots and shrinking a block at the reuse limit do not change the limiting cost.

For the lower bound, fix the private randomness and follow the all-bright sequence of choices. Its miss probability is the product of the successive all-bright probabilities. A randomized protocol with a worst-case slot budget can approach its average miss probability along a deterministic choice with the same budget. With bounded normalized total cost $\sum_j m_j\delta$, blocks with $u=m_j\delta$ very small contribute arbitrarily little hazard by the uniform $O(u^2\log(1/u))$ bound. Blocks above a large cutoff contribute arbitrarily little by $p_T\le C u(1+\log^2 T)/\sqrt T$, using $\tan\alpha_T\,\mathbb E_T|\Gamma|$. Both bounds also control the logarithmic loss since the discarded block probabilities tend uniformly to zero. The remaining blocks have bounded count and use a finite set of heights. Along a subsequence their costs and effective lags converge to allowed ones in the definition of $C$, with the hazard continuous also at unit dark probability in the extended sense. An extra first-ordinate block with cost tending to zero supplies any missing hazard as the discarded bounds go to zero. This gives the matching lower bound.

**Computing the fixed-error cost with certified truncation.** Let $Q_a(U)$ be the infimum miss probability at total cost at most $U$, with each block of cost at most $a$. Write $b_T=\tan\alpha_T$. For a cutoff ceiling $M\ge e^4$ and a cost step $\Delta>0$, put
$$
\beta_M=(225+1/4)\sqrt{\lambda/M}\,[\log M+(\log M)^2/2],
\qquad A_M=b_{\gamma_1}^2 M^2/4.
$$
Let $r_k$ be the least single-block bright probability over the positive zero heights $T\le M$ and lags $0\le d\le k\Delta b_T$. Compute $D_0=1$ and
$$
D_j=\min\left(D_{j-1},\ \min_{\substack{1\le k\le j\\k\Delta\le a}} r_k D_{j-k}\right).
$$
With $j=\lfloor U/\Delta\rfloor$, the two-sided bound is $D_j-U(\beta_M+2A_M\Delta)\le Q_a(U)\le D_j$. Sampling $d/(k\Delta b_T)$ at multiples of $1/n$ and evaluating the bright probabilities from enclosed zeros gives a finite calculation. The lag grid adds at most $2A_M U^2/n$ to the error bound. If each evaluated probability has a certified upper bound within $\eta$ of its value, the numerical evaluation adds at most $j\eta$. Use these upper bounds in the recurrence, capping each at one.

For the spectral bound, take $s=1/2+T$, $T\ge14$. The real-axis resolvent of $\xi$ gives $N(T)\le T\xi'(s)/\xi(s)$, where $N$ counts positive ordinates with multiplicity. Indeed each positive zero of height $\gamma\le T$ contributes $2T/(T^2+\gamma^2)\ge1/T$ to the logarithmic derivative. In the gamma and zeta factors of $\xi$, use $\psi(s/2)\le\log(s/2)$ by Jensen's inequality for a gamma variable, and $\zeta'(s)/\zeta(s)\le0$ from the Euler product. The two rational terms sum to less than one, so $\xi'(s)/\xi(s)\le1+\tfrac12\log T\le\log T$. There are no positive zeros below $14$. Partial summation gives $\sum_{\gamma\le T}\gamma^{-1}\le \log T+(\log T)^2/2$. The retained normalizer is at least $(225+1/4)^{-1}$ since $\gamma_1<15$. With $b_T/2\le\sqrt{\lambda/T}$ and $\sin^2 x\le |x|$, it follows that $p_T(d)\le u\beta_M$ for $T>M$ and $d\le u b_T$. Here $(\log T+(\log T)^2/2)/\sqrt T$ decreases on $[e^4,\infty)$. [Normalized real-axis resolvent](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum)

For $T\le M$, reducing a block cost from $u$ to $v$ clips its lag to $v b_T$ and loses at most $A_M(u^2-v^2)$ in dark probability, by integrating $|p_T'(d)|\le d\,\mathbb E_T[\Gamma^2]/2$ for $d\ge0$. Rounding down costs therefore loses at most $2A_M\Delta u$ per block, including blocks rounded to zero. The difference of two products of probabilities in $[0,1]$ is bounded by the sum of the individual differences. This proves the bound irrespective of the original block count. The same derivative estimate proves the lag-grid bound. For a target $\epsilon=e^{-h}$, a budget $U$ with an upper miss bound at most $\epsilon$ certifies $C(a,h)\le U$. A lower miss bound above $\epsilon$ certifies $C(a,h)\ge U$. Every $U>C(a,h)$ has $Q_a(U)<\epsilon$ by adding a positive first-ordinate block to a feasible list of cost below $U$. If $U<C(a,h)$ and $Q_a(U)\le\epsilon$, an arbitrarily small first-ordinate block could instead augment lists with miss approaching $Q_a(U)$, contradicting the definition of $C$. The strict inequalities on both sides give approximations to any required precision by increasing $M,n$, decreasing $\Delta,\eta$, and testing budgets on either side.

The finite certificate can use a much smaller rounding bound. Write $\mu_2(T)=\mathbb E_T[\Gamma^2]$, set $\widehat A_M=\frac14\max_{T\le M} b_T^2\mu_2(T)$ over positive zero heights, and take $V=\min(a,U)$. We have $\widehat A_M\le A_M$ and $\widehat A_M\le\lambda(225+1/4)\log M$, because $\mu_2(T)\le N(T)/Z_T$ and $b_T^2\le4\lambda/T$. A certified lower bound $\underline Z_M$ on $Z_M$ of at least $(225+1/4)^{-1}$ also gives the improved $\widehat\beta_M=\sqrt{\lambda/M}[\log M+(\log M)^2/2]/\underline Z_M$.

For a lag-grid cell, $|p_T''|\le\mu_2(T)/2$. Linear interpolation at its endpoints has error at most $\mu_2(T)(k\Delta b_T)^2/(16n^2)$. This follows by comparing the deviation from the interpolation line to the parabola of second derivative $\mu_2(T)/2$ in absolute value with the same zero endpoint values. Summing uses $\sum(k\Delta)^2\le UV$. If every grid-node probability is enclosed from above within $\eta\in[0,1]$, the product increase over at most $j$ blocks is at most $1-(1-\eta)^j$. Indeed, overestimating a factor $q$ by $\min(1,q+\eta)$ gives the largest possible product difference. In maximizing that difference one can restrict each $q$ to $[0,1-\eta]$, where the difference is affine in each factor separately. A vertex with any zero coordinate gives increase at most $\eta$, while the all-$(1-\eta)$ vertex gives $1-(1-\eta)^j$.

Thus if $\widetilde D_j$ denotes the recurrence using certified grid values from above, the enclosure is
$$
\max(0,\widetilde D_j-E)\le Q_a(U)\le\widetilde D_j,\quad
E=U\widehat\beta_M+2U\widehat A_M\Delta+\frac{\widehat A_M UV}{4n^2}+1-(1-\eta)^j.
$$
This reduces the dependence of rounding error on the spectral ceiling from quadratic to logarithmic and the lag-grid contribution from inverse-linear to inverse-quadratic in its resolution. The proof applies to every finite list of blocks.

Keeping more zero heights can improve the saturated-regime cost. For fixed $a>0$, as $h\downarrow0$ one has
$$
C(a,h)\sim\sqrt{\frac{4\pi Z h}{\lambda\log(1/h)}} .
$$
Indeed $H(u)\sim \lambda u^2\log(1/u)/(2\pi Z)$ at small $u$, by the three-cutoff-range argument with $d\le u\tan\alpha_T$ and the choice $T=u^{-2}/\log(1/u)$. At small total cost $U$ one block is exactly optimal in the limiting experiment. For each small $u>0$ an optimizing cutoff exists, since the large-cutoff bound excludes the tail. Every such cutoff has $Tu^2\to0$ as $u\to0$. On $u\le v\le2u$ the retained phases at this cutoff are therefore uniformly small, and $\sin^2 t/t$ increases in that phase range. The ratio $p_T(v\tan\alpha_T)/v$ increases there, as does $-\log(1-p_T)/p_T$. Thus $H(v)/v\ge H(u)/u$. Chaining intervals gives monotonicity on the whole small-cost range. For $U\le a$, the sum of hazards over a split of $U$ is at most $H(U)$. Inversion gives the formula. With a fixed finite set of cutoffs the optimized hazard is uniformly $O(u^2)$ and the cost has order $\sqrt h$.

The optimal band and the next term of the cost have explicit constants. At fixed $a>0$ and $h\downarrow0$, every optimal single-block cutoff $T_h$ satisfies
$$
T_h\sim\frac{9}{2\pi Z h},\qquad
C(a,h)^2=\frac{4\pi Z h}{\lambda\,[\log(1/h)+\log(9/(4\pi^2 Z))-2+o(1)]}.
$$
To see this, set $x=Tu^2$, $B=\log(1/u)$, and $K=\lambda/(4\pi Z)$. Any optimizing cutoff satisfies $x\to0$ and $\log T/B\to2$ by the leading-optimality argument. Its lag is $u\tan\alpha_T$ since all retained phases are small. The second and fourth moments give
$$
\frac{p_T(u\tan\alpha_T)}{Ku^2}
=(2B+\log x-\log(2\pi)-1)
\left[1-\frac{\lambda x}{18}+O\!\left(x^2+T^{-1}+x/\log T\right)\right]+o(1).
$$
Here $\tan^2\alpha_T=e^{2\lambda/T}-1$. The trial cutoff $x_*=9/(\lambda B)$ gives $2B-O(\log B)$, so an optimizer must have $|\log x|+Bx=O(\log B)$. The variable term is then $\log x-\lambda Bx/9+o(1)$. It loses $x/x_*-1-\log(x/x_*)$ from its maximum, forcing $x/x_*\to1$. A trial cutoff between consecutive zero heights may be moved to the lower height, which keeps the same law and weakly expands the available lag. Near $u=0$, replacing the dark probability by its negative log bright probability changes the expansion by $o(u^2)$.

Write $t=u^2$ and $J=\log(1/t)$. At the optimum the loss is $H(u)=Kt[J-\log J+\log(9/(\pi\lambda))-2+o(1)]$. The single-block optimum has $H(C(a,h))=h$. Continuity here follows from the uniform large-cutoff bound on bounded cost intervals. The leading equivalent gives $J=\log(1/h)+\log\log(1/h)+\log K+o(1)$. Substitution cancels the two iterated logarithms in the cost denominator. Finally $T_h\sim18/(\lambda Jt)$ gives the band formula.

The first ordinate gives the least cost of a perfect block. That cost is $u_\pi=\pi/(\gamma_1\tan\alpha_{\gamma_1})$: any perfect block has to make the first ordinate dark, requires lag at least $\pi/\gamma_1$, and has $\alpha_T\le\alpha_{\gamma_1}$. Therefore $C(a,h)\to u_\pi$ as $h\to\infty$ if $a\ge u_\pi$. A cost bounded below $u_\pi$ has bounded aggregate hazard by the same small-block and large-cutoff estimates. If $a<u_\pi$, the high-confidence cost instead satisfies $C(a,h)\sim h/\sup_{0<u\le a} H(u)/u$. The denominator is finite and positive by the compact cutoff bounds and the exclusion of a perfect block. Repeating a block arbitrarily close to its optimum gives the upper bound.

For $a\ge u_\pi$, sufficiently high confidence is attained optimally by a single first-ordinate block already at finite $h$. For $T\ge\gamma_2$ and cost $u\le u_\pi$, the first ordinate alone contributes at least its full-spectrum weight times $\cos^2((\pi/2)\tan\alpha_{\gamma_2}/\tan\alpha_{\gamma_1})>0$ to the bright probability. Hence all such higher-cutoff hazards are at most $M_2u$ for some finite $M_2$, using the uniform first-moment rate bound. By contrast, at the first ordinate the hazard is $F(u)=-2\log\cos(\gamma_1 u\tan\alpha_{\gamma_1}/2)$ for $u<u_\pi$. If the total cost is $U<u_\pi$ and a portion $v$ uses the first-ordinate cutoff, convexity bounds its summed hazard by $F(v)$. The remaining hazard is at most $M_2(U-v)$. Convexity on $0\le v\le U$ gives the upper envelope $\max\{F(U),M_2 U\}$. Consequently for $h>M_2u_\pi$ the exact limiting cost is
$$
C(a,h)=\frac{2\arccos(e^{-h/2})}{\gamma_1\tan\alpha_{\gamma_1}} .
$$

### Terminal and two-radius readouts at their own chart limits

For the midpoint radial cut with the common terminal reference, both lags are $(A/8)L^2+O(L^3)$, while their absolute difference is $d_c L^3+O(L^4)$, with $d_c=|c|(A+b)(A-b)^2/(8Ab)$. The largest cutoff is $T\sim8\lambda/(A L^2)$. At this cutoff the dark probability is asymptotic to $2\lambda d_c^2 L^4\log(1/L)/(\pi A Z)$.

For the two-radius clock reset at the first cut, put $f=c^2(A+b)^2/(32A)$ and $g=(A/b)^2 f$. The individual lags have leading terms $fL^4,gL^4$. Its greatest admissible cutoff is $T\sim\lambda/(gL^4)$, so $TD\to\lambda(1-f/g)$ and the dark probability is asymptotic to $(g-f)I(\lambda(1-f/g))L^4\log(1/L)/(\pi Z)$. Increasing the cutoff up to the chart limit is optimal for each fixed test, since adding heights increases the mean of its monotone dark response under the conditionally normalized spectrum. Both tests reach the same order under the absolute cap. [Start-anchored clocks](appendix-g-calibrated-path-noise.md#ou-actual-balanced-latitude-equal-gram)

The same two cuts also give a different experiment that uses increments of the original reset clocks. On the route whose cuts fall in its first leg, the increment is exactly $\log[(1-r_-^2/2)/(1-r_+^2/2)]$, with leading term $jL^3$, where $j=|c|(A+b)/8$. On the other route its last leg starts at the join of smaller radius. Its increment has leading term $2gL^4$, because the two elapsed lengths after that join are $\sqrt A(r_\pm-r_{\min})/b+O(L^3)$ and $r_\pm-r_{\min}$ are respectively one and three quarters of $|r_2-r_3|$. Thus if the apparatus directly drives the two increments, their absolute cap permits $T\sim\lambda/(jL^3)$, and their dark probability is asymptotic to $3jI(\lambda)L^3\log(1/L)/(4\pi Z)$. The availability of those increments as programmed lags is the instrument input here.

## The information available to the sign pointer {#ou-zero-pis-cayley-sign-interface}

Let $\rho_+$ and $\rho_-$ be the states of all accessible registers immediately before the sign is recorded. A fixed channel can write an exact orthogonal sign record precisely when the two supports are orthogonal. For necessity, pull the positive-sign effect back through the channel to $0\le E\le I$. Perfect recording gives $\operatorname{tr}((I-E)\rho_+)=\operatorname{tr}(E\rho_-)=0$. Positivity makes $I-E$ vanish on the positive support and $E$ vanish on the negative support, which lie in different eigenspaces of the self-adjoint $E$. For sufficiency let $Q_-$ be the negative support projection and $Q_+=I-Q_-$. The unitary $Q_+\otimes I+Q_-\otimes X$ writes the corresponding bit into an initialized pointer. Its use requires access to the indicated projectors.

The printed modulus at a critical-line zero is the same for both signs. For a richer input, grant the full conjugate Cayley states at real part $1/2$,
$$
c_\sigma=\frac{(1/2+i\sigma\gamma,\ -1/2+i\sigma\gamma)}{\sqrt{2(\gamma^2+1/4)}}.
$$
Their overlap modulus is $|4\gamma^2-1|/(4\gamma^2+1)$. It remains positive at every finite copy count if $\gamma\ne1/2$. The exact channel criterion therefore precludes an exact orthogonal pointer from these copies alone. A separately readable sign register does provide orthogonal support, even when the Cayley factors overlap. The zero-spectrum calculations here use the book's imported critical-line declaration. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Why can reuse of a conjugate sign make equal readings diverge? {#ou-waist-pointer-reused-cayley-sign}

`MODEL / ARGUED` Take the equal-length rational one-turn and two-turn routes with common endpoints. Start the pointer at $(m+j)/\sqrt2$, where $m$ is the unit meridional direction and $j$ the initial unit angular pointer. Use the common meridional axis and the normalized sum and difference of the terminal unit angular pointers as detector axes $1,2,3$. Their angular dot product is $47959/48841$, giving coordinates $v_\pm=(1,a,\pm b)/\sqrt2$, with $a=220/221$ and $b=21/221$. The coordinate squares are the probabilities of three labelled outcomes. The controls act in sequence on the same pointer, with one measurement at the end. [Rational routes and meridional shares](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Fix a positive ordinate $\gamma$. At $\rho=1/2+i\gamma$ the unit Cayley phase is $(\rho-1)/\rho=C+iS$, with $C=(\gamma^2-1/4)/(\gamma^2+1/4)$ and $S=\gamma/(\gamma^2+1/4)$. A call rotates in a chosen oriented coordinate plane with cosine $C$ and sine $\sigma S$, where the hidden conjugate sign $\sigma$ is fair. Averaging one sign cancels the cross terms in the squares and mixes the two plane coordinates with diagonal entries $C^2$ and off-diagonal entries $S^2$. Even at a fixed common height, refreshing the signs independently allows the steps to be averaged in succession. The readings on the two routes continue to agree. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)

For a reused sign, rotate in plane $(1,2)$ and then plane $(2,3)$. The second coordinate is $(C^2 a+\sigma S(C\mp b))/\sqrt2$. On averaging its square, the difference in the second outcome is $-2bCS^2$. The first outcome agrees and the third offsets the second, so the total variation is $2b|C|S^2$. This is the maximum over the 36 ordered pairs of oriented planes. Two turns in the same plane reduce to one symmetric rotation. For distinct planes, after averaging, only the input product of the two unshared coordinates can contribute to the difference. The three possible absolute product differences are $0,b,ab$, with maximum $b$. [Exact two-rotation calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343858045)

`NUM` The first positive ordinate gives $0.0009464750<2b|C|S^2<0.0009464754$. With a common absolute error radius on each of the three probabilities on each route, the readings stay separate for radii below $b|C|S^2$. At equality, the midpoint of the two probability vectors is a shared report. Here the difference comes from cross terms retained by one intact pointer. A related shared-variable model generates clicks on separate copies. [First-ordinate enclosure](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Height reuse across copies](appendix-g-waist-spin-calibration.md#ou-waist-correlated-height-reuse-clicks)

## The copy scale for an approximate Cayley sign reading {#ou-zero-pis-cayley-copy-scale}

Use the full complex Cayley carrier at a common absolute ordinate $\gamma$, with equal sign priors and $n$ copies conditioned on that one draw. Draw $\gamma$ from the positive ordinates through $T$ with analytic multiplicity. If the magnitude is retained, the optimal sign contrast at $n/T^2\to \tau\in(0,\infty)$ tends to
$$
L(\tau)=\int_0^1 \sqrt{1-e^{-\tau/x^2}}\,dx.
$$
Here contrast means total variation for the optimal sign measurement, and equal-prior success is one half plus half the contrast. When the magnitude is erased the optimal contrast tends to a different function $U(\tau)$ described below. Both contrasts tend to zero for $n=o(T^2)$ and to one for $n/T^2\to\infty$.

The two pure Cayley states can be written in a fixed orthonormal basis as $(|0\rangle+\sigma |1\rangle/(2\gamma))/\sqrt{1+1/(4\gamma^2)}$. Their overlap modulus is $s_\gamma=|4\gamma^2-1|/(4\gamma^2+1)$. With a retained magnitude the conditional optimal contrast is $\sqrt{1-s_\gamma^{2n}}$. Since $\log s_\gamma=-1/(2\gamma^2)+O(\gamma^{-6})$ at large $\gamma$, this converges uniformly to $\sqrt{1-e^{-\tau/x^2}}$ on every $x=\gamma/T\in[\delta,1]$. The zero-count asymptotic gives $N(xT)/N(T)\to x$ for $x>0$. The discarded $x<\delta$ have limiting mass $\delta$, so letting $\delta$ decrease gives the integral.

For a single copy, erasing the magnitude leaves the optimal contrast unchanged. The even and odd excitation components each span one fixed ray and the corresponding coherence has the same sign for every $\gamma$. For two copies and $t=1/(2\gamma)$, the even vector is $(1,t^2)/(1+t^2)$ and the odd amplitude is $\sqrt2\,t/(1+t^2)$. Thus the erased contrast is
$$
2\sqrt2\,\sqrt{\bigl(\mathbb E[t/(1+t^2)^2]\bigr)^2+
                   \bigl(\mathbb E[t^3/(1+t^2)^2]\bigr)^2},
$$
and the retained contrast is $2\sqrt2\,\mathbb E[t\sqrt{1+t^4}/(1+t^2)^2]$. Equality holds exactly when the magnitude is almost surely constant, by the equality condition for the Euclidean norm of the mean of vectors with direction $(1,t^2)$.

For every fixed $n\ge2$ and a magnitude law supported on $\gamma>1/2$, erasure is strictly costly unless the magnitude is constant. For two parameters $t,s\in(0,1)$ let $E_n(w)=((1+w)^n+(1-w)^n)/2$ and $O_n(w)=((1+w)^n-(1-w)^n)/2$. The normalized even and odd excitation inner products are $E_n(ts)/\sqrt{E_n(t^2)E_n(s^2)}$ and $O_n(ts)/\sqrt{O_n(t^2)O_n(s^2)}$. Their ratio, odd divided by even, exceeds one for $t\ne s$. Indeed the logarithm of $O_n(w)/E_n(w)=\tanh(n\,\operatorname{arctanh}w)$ is strictly concave in $\log w$. Its derivative in $\log w$ is $n\sinh(2u)/\sinh(2nu)$ for $u=\operatorname{arctanh}w>0$, strictly decreasing because $x\coth x$ strictly increases. Equality in the trace-norm triangle inequality for erasure would require a common contraction carrying normalized even components to their odd partners, which would preserve these inner products. This argument applies to atoms and to continuous laws.

For arbitrary positive magnitudes, the same criterion gives all equality cases. Write $H(x)=\log(O_n(e^x)/E_n(e^x))$. Reflecting the binomial coefficients gives $H(-x)=H(x)$ for even $n$ and $H(-x)=-H(x)$ for odd $n$. At $x=0$ the derivative vanishes for $n\ge2$. The even case is strictly concave on the entire line, so equality requires a constant magnitude. In the odd case strict concavity on the negative line and strict convexity on the positive line exclude equality for two different points on either side. For a pair $-v,w$ with $0<v<w$, set $m=(w-v)/2$. Then $\tfrac12(H(w)-H(v))=\tfrac12\int_v^w H'(x)\,dx$ is larger than $\int_0^m H'(x)\,dx=H(m)$ by strict increase of $H'$ on the positive line. The reflected inequality handles $v>w$. Hence a nonconstant equality law for odd $n\ge3$ has support in $\{t,t^{-1}\}$ in the $t$ parameter. Conversely the two normalized Gram matrices agree at a reciprocal pair. An isometry between the spans of the two pairs attains the trace-norm bound. In terms of magnitudes, this allows a two-point support with product $1/4$.

For the erased magnitude, identify the normalized symmetric $n$-copy state with a sequence indexed by excitation number $k$ in $\ell^2(\mathbb N_0)$. For $z=\sqrt n/(2\gamma)$ its $k$-th coefficient is
$$
\binom nk^{1/2}(\sigma z/\sqrt n)^k(1+z^2/n)^{-n/2}\quad(0\le k\le n).
$$
On compact ranges of $z$, these vectors converge in norm uniformly to coherent vectors $|\sigma z\rangle=e^{-z^2/2}\sum_{k\ge0}(\sigma z)^k|k\rangle/\sqrt{k!}$. Indeed every fixed coefficient converges uniformly. The squared tails have uniform bound $z^2/K$ beyond excitation $K$ by the mean of the corresponding binomial or Poisson distribution. Vector convergence implies trace-norm convergence of the projectors. For $x\ge\delta$, $z$ converges uniformly to $\sqrt{\tau}/(2x)$ and the empirical law of $x$ converges to uniform measure. Integrate first on $[\delta,1]$, using the finite-dimensional truncations, and then let $\delta\downarrow0$. This proves trace-norm convergence of the two erased-magnitude states to
$$
\rho_\sigma^\tau=\int_0^1 |\sigma \sqrt{\tau}/(2x)\rangle\langle \sigma \sqrt{\tau}/(2x)|\,dx.
$$
If $P_e,P_o$ project onto even and odd excitation numbers, then $\rho_-^\tau$ is the parity conjugate of $\rho_+^\tau$. Thus $U(\tau)=\tfrac12\|\rho_+^\tau-\rho_-^\tau\|_1=2\|P_e\rho_+^\tau P_o\|_1$. Cutting off $x<\delta$ and then truncating the excitation number gives a finite matrix approximation, with trace-norm errors tending to zero by the same tail bounds.

Writing $a=\sqrt{\tau}/2$, the even–odd matrix entries take the explicit form
$$
\langle 2i|\rho_+^\tau|2j+1\rangle
=\frac{a\,\Gamma(i+j,a^2)}{2\sqrt{(2i)!(2j+1)!}}\qquad(i,j\ge0).
$$
Here $\Gamma$ is the upper incomplete gamma integral. This follows by substituting $z=a/x$ after multiplying the two coherent coefficients.

In fact $0<U(\tau)<L(\tau)<1$ for finite positive $\tau$. Positivity follows from the strictly positive matrix element between excitations zero and one. The labelled contrast is below one by its integrand. To prove the strict middle inequality, write the even–odd block as the integral of the rank-one matrices formed by the even and odd components of $|z\rangle$, $z=\sqrt{\tau}/(2x)$. Equality in the trace-norm triangle inequality would give a common contraction, from the trace-norm polar duality, carrying each normalized even component to its normalized odd component for almost every $z$. It would preserve all their pairwise inner products, since it preserves the norm of each such vector. The even and odd inner products, for two values $z,w>0$, are respectively
$$
\frac{\cosh(zw)}{\sqrt{\cosh(z^2)\cosh(w^2)}},\qquad
\frac{\sinh(zw)}{\sqrt{\sinh(z^2)\sinh(w^2)}}.
$$
The second is strictly larger when $z\ne w$. Indeed $s\mapsto\log\tanh(e^s)$ is strictly concave, with derivative $2e^s/\sinh(2e^s)$ strictly decreasing. Its midpoint inequality gives the claimed ratio. Therefore no such contraction exists.

Both $U(\tau)$ and $L(\tau)$ have the small-$\tau$ leading term $\sqrt{\tau}\log(1/\sqrt{\tau})+O(\sqrt{\tau})$. For $L$, split its integral at $x=\sqrt{\tau}$ and expand its integrand above that point as $\sqrt{\tau}/x+O(\tau^{3/2}/x^3)$. For $U$, the $0,1$ matrix element gives the lower bound $2\int_0^1 z e^{-z^2}\,dx$, with $z=\sqrt{\tau}/(2x)$, whose expansion yields the same leading term. The upper bound is $L$. For $n=o(T^2)$ the bound by the retained-magnitude contrast tends to zero by the first integral argument. For $n/T^2\to\infty$, measure each copy in the fixed $(|0\rangle\pm|1\rangle)/\sqrt2$ basis. Its signed mean has magnitude $4\gamma/(4\gamma^2+1)\gg 1/T$ on $\delta T\le\gamma\le T$. The majority error there tends to zero by Hoeffding. Letting $\delta\downarrow0$ proves convergence to perfect approximate recovery in both access regimes.

The loss $L(\tau)-U(\tau)$ has a strictly positive term of order $\sqrt{\tau}$. Write $e(z)=P_e|z\rangle$, $o(z)=P_o|z\rangle$, and use $e_\perp,o_\perp$ for their projections off $|0\rangle,|1\rangle$, respectively. Set
$$
D=\int_0^\infty |e_\perp(z)\rangle\langle o_\perp(z)|\,\frac{dz}{z^2}.
$$
As $a=\sqrt{\tau}/2\downarrow0$, the even–odd block divided by $a$ equals $\log(1/a)|0\rangle\langle1|+K+o(1)$ in trace norm, where
$$
K=\int_0^\infty \left(|e(z)\rangle\langle o(z)|
       -z\,\mathbf 1_{z<1}|0\rangle\langle1|\right)\frac{dz}{z^2}.
$$
Near zero the subtracted numerator is $O(z^3)$ in trace norm by its excitation expansion. At infinity the rank-one norm is at most $1/2$. The trace norm of $t|0\rangle\langle1|+K$ is $t+\operatorname{Re}\langle0|K|1\rangle+\|D\|_1+o(1)$ as $t\to\infty$. To see this, use left and right unitaries of the form $\exp(V/t)$ with bounded skew-adjoint $V$ to cancel the off-diagonal column and row of $K$ relative to the first coordinates. The remaining diagonal blocks have trace norm $|t+\langle0|K|1\rangle|+\|D\|_1$. The discarded terms have trace norm $O(1/t)$.

It follows that
$$
\lim_{\tau\downarrow0}\frac{L(\tau)-U(\tau)}{\sqrt{\tau}}
=\int_0^\infty
\bigl(\|e(z)\|\|o(z)\|-e_0(z)o_1(z)\bigr)\frac{dz}{z^2}-\|D\|_1>0.
$$
For strict positivity, bound $\|D\|_1$ by the integral of $\|e_\perp(z)\|\|o_\perp(z)\|$. The residual integrand is strictly positive by Cauchy–Schwarz on the two vectors of component norms, since the first-coordinate fractions $1/\sqrt{\cosh(z^2)}$ and $z/\sqrt{\sinh(z^2)}$ differ for every $z>0$.

For the uniform common-magnitude limit $X\sim\operatorname{Unif}(0,1)$, there are constants $c>0$ and $\delta=2^{-21}$ such that the contrast loss from erasing $X$ satisfies
$$
L(\tau)-U(\tau)\ge c\,e^{-(1-\delta)\tau}
$$
for all sufficiently large $\tau$. The labelled deficiency is $O(e^{-\tau}/\tau)$. The receiver and the coherent-state limit are the same as above.

Write $a=\sqrt{\tau}/2$ and $d\mu(z)=a\,dz/z^2$ on $z\ge a$. On $L^2(\mu)$ let $A,E$ have kernels $e^{-(z-w)^2/2}$ and $e^{-(z+w)^2/2}$, respectively. Define synthesis operators $S_j f=\sqrt2\int P_j|z\rangle f(z)\,d\mu(z)$ for the even and odd projections $P_j$. They are Hilbert–Schmidt because their vector-valued kernels have finite squared norm integral. The positive trace-class operators $S_e^*S_e=A+E$ and $S_o^*S_o=A-E$ are their Gram operators. Also $U(\tau)=\|S_e S_o^*\|_1$. Their polar decompositions give
$$
U(\tau)=\|(A+E)^{1/2}(A-E)^{1/2}\|_1 .
$$
Also $\operatorname{tr}A=1$. For a unit label vector $f$, write $\alpha=\langle f,Af\rangle$ and $\beta=\langle f,Ef\rangle$. Insert the projection onto $f$ and its complement between the square roots. The rank-one term has trace norm $\sqrt{\alpha^2-\beta^2}$. Hilbert–Schmidt Cauchy–Schwarz and the arithmetic–geometric mean bound the other term by $1-\alpha$. Thus
$$
1-U(\tau)\ge \alpha-\sqrt{\alpha^2-\beta^2}\ge \frac{\beta^2}{2\alpha}
$$
when $\alpha>0$.

Use $z=a(1+\eta u)$, $0\le u\le1$, for a fixed $0<\eta<1$. There $d\mu=\eta(1+\eta u)^{-2}\,du$. Put $f(z)=N(1+\eta u)^2 P_k(2u-1)$ on this interval and zero elsewhere, where $P_k$ is the Legendre polynomial and $N$ makes $f$ a unit vector. Since $\int_0^1P_k(2u-1)^2du=1/(2k+1)$, $N^2\asymp(2k+1)/\eta$. The weights cancel in both quadratic forms. If $R_k(u)=u^k(1-u)^k$, Rodrigues' formula and integration by parts in both variables put $k$ derivatives per variable on the kernel and the factor $R_k(u)R_k(v)/(k!)^2$ in the integrand. The boundary terms vanish.

For $A$, the differentiated kernel is bounded in absolute value by $(\eta a)^{2k}(2k-1)!!$, by the Fourier transform of a standard Gaussian. For $E$ the differentiated kernel equals $(\eta a)^{2k}\operatorname{He}_{2k}(t)e^{-t^2/2}$, with $t=a(2+\eta(u+v))$. The roots of the monic probabilists' Hermite polynomial $\operatorname{He}_{2k}$ have absolute value at most $2\sqrt{2k}$. This follows from the row-sum norm bound on the symmetric tridiagonal matrix with off-diagonals $\sqrt1,\ldots,\sqrt{2k-1}$. When $k\le a^2/8$, every factor $t-\text{root}$ is at least $a$. This bounds the differentiated kernel for $E$ below by $(\eta a)^{2k}a^{2k}e^{-2(1+\eta)^2 a^2}$. Using the beta integral $\int_0^1R_k=(k!)^2/(2k+1)!$, we obtain
$$
\frac{\beta^2}{2\alpha}\gg
 \eta(2k+1)\left(\frac{k!}{(2k+1)!}\right)^2
 \frac{(\eta^2 a^6)^k}{(2k-1)!!}e^{-4(1+\eta)^2a^2}
 \gg\frac{\eta}{k}
 \left(\frac{\eta^2 a^6}{18k^3}\right)^k e^{-4(1+\eta)^2a^2}.
$$
Here the second bound uses $(2k+1)!/k!\le(3k)^{k+1}$ and $(2k-1)!!\le(2k)^k$.

Take $\kappa=2^{-16}$, $\eta=\kappa/32$, and $k=\lfloor\kappa a^2\rfloor$. The power base is at least $32/9>2$. The extra exponent cost $8\eta+4\eta^2$ is at most $5\kappa/16$, while $k\log2\ge\kappa a^2/2-\log2$. Absorbing the polynomial factor yields $1-U(\tau)\gg e^{-(4-\kappa/8)a^2}$. Finally $1-L(\tau)\le\int_a^\infty e^{-4z^2}a\,dz/z^2\le e^{-4a^2}/(8a^2)$. Subtracting this smaller deficiency and using $\tau=4a^2$ gives the claimed exponent. The sharp exponential rate remains open.

The same loss lower bound transfers to growing budgets in the finite Cayley ensemble. Let $\lambda=1-2^{-21}$. For any fixed $c_0<1/\lambda$, there are $c>0$ and $\tau_0$ such that for all sufficiently large $T$ and all integers $n$ with $\tau_0\le\tau=n/T^2\le c_0\log T$, the loss between the labelled and erased finite-copy contrasts is at least $c e^{-\lambda\tau}$.

For a finite positive magnitude measure $\nu$, write $\Delta(\nu)=L_\nu-U_\nu$ using unnormalized contrasts. Both quantities scale linearly with the mass. In the even–odd block, $L_\nu$ is the integral of twice the individual trace norms, and $U_\nu$ is twice the trace norm of the integral. The triangle inequality gives $\Delta(\nu_1+\nu_2)\ge\Delta(\nu_1)+\Delta(\nu_2)$, with both terms on the right nonnegative. Restrict to the magnitudes $x=\gamma/T$ in the fixed interval $I=[(1+\eta)^{-1},1]$, with the $\eta$ from the exponential estimate.

On $I$ compare the empirical subprobability measure to the smooth measure with density
$$
g_T(x)=\frac{T}{2\pi N(T)}\log\!\left(\frac{Tx}{2\pi}\right).
$$
The Riemann–von Mangoldt formula and its $O(\log T)$ remainder give discrepancy $O(1/T)$ on every subinterval of $I$, including endpoints with analytic multiplicity. The density is bounded above and below by positive absolute constants for large $T$. Under $x=(1+\eta u)^{-1}$ the smooth measure has density $w_T(u)\asymp\eta$. For the preceding Gram argument with this subprobability measure, $\operatorname{tr} A$ is its mass $m$, so the projection bound is $m-U_\nu\ge\beta^2/(2\alpha)$. Use $f=N P_k(2u-1)/w_T(u)$ in place of the uniform-law vector. Normalization yields $N^2\asymp\eta(2k+1)$, and the weights cancel exactly. All the same derivative bounds hold. The labelled deficiency $m-L_\nu$ is $O(e^{-\tau}/\tau)$ by the upper density bound. Hence the smooth restricted coherent model has loss $\gg e^{-\lambda\tau}$ with a constant uniform in $T$.

The coherent projectors along $z=\sqrt{\tau}/(2x)$ have trace-norm variation $O(\sqrt\tau)$ on $I$. Indeed their trace distance is $2\sqrt{1-e^{-(z-w)^2}}\le2|z-w|$. Integration by parts with the interval discrepancy bounds the difference between the coherent erased contrasts of the empirical and smooth restricted laws by $O(\sqrt\tau/T)$. The labelled integrand is monotone and bounded by one, so its discrepancy cost is $O(1/T)$.

At each $x\in I$, the squared excitation amplitudes of the actual $n$-copy vector are binomial with parameter $p=z^2/(n+z^2)$. The coherent squared amplitudes are Poisson of mean $z^2$. The total variation distance is at most $np^2+|np-z^2|\le 2z^4/n$, by the binomial-to-Poisson bound and a Poisson coupling. The two amplitude vectors use the same coordinate signs. Their squared norm difference is bounded by twice the total variation distance, so the trace-norm difference of their projectors is $O(z^2/\sqrt n)=O(\sqrt\tau/T)$ uniformly on $I$. This transfers both contrasts to the actual finite-copy ensemble with the same error. Finally $\sqrt\tau/T=o(e^{-\lambda\tau})$ uniformly in the stated growing-budget range. The nonnegative-loss restriction inequality restores the full magnitude ensemble.

## Phase exposure required for an exact sign pointer {#ou-zero-pis-phase-oracle-budget}

Suppose the apparatus receives $x=\sigma\gamma$ only through calibrated phase queries with a known phase orientation and a stable reference. In a finite circuit, the query at stage $j$ is $e^{-ixG_j}$, where $G_j$ is Hermitian with $\|G_j\|\le t_j/2$. Between queries use any $x$-independent operations, including the known offset phases in the constructions below. A finite collection of classical feedback branches can be stored coherently and used to control the next generator. In that case $t_j$ bounds the stage over all branches. Write $\mathcal T=\sum_j t_j$.

Let the apparatus report a positive sign with probability $p_+(x)$. Require no positive report at any negative tested ordinate, and suppose $p_+(\gamma_1)\ge\vartheta>0$, where $\gamma_1$ is the first positive ordinate. Both a deterministic readout and a heralded exact readout with success at least $\vartheta$ at that first ordinate satisfy these conditions. Then
$$
 \mathcal T\ge
 \frac{\pi}{4(T+\gamma_1)}\bigl(2N_{\rm d}(T)\log2-\log(1/\vartheta)\bigr),
$$
where $N_{\rm d}(T)$ counts distinct positive ordinates through $T\ge\gamma_1$. In particular a deterministic exact sign circuit requires $\mathcal T=\Omega(\log T)$. A fixed finite budget fails on the full spectrum even when heralding is permitted with positive success at the first ordinate.

Indeed, dilate the fixed operations and write $V(z)$ for the analytic continuation. With positive-report effect $M$, the entire function $p_+(z)=\langle\psi,V(\bar z)^*M V(z)\psi\rangle$ satisfies $|p_+(z)|\le e^{\mathcal T|\operatorname{Im}z|}$. Each continued query has norm at most $e^{t_j|\operatorname{Im}z|/2}$. Every negative tested ordinate is a zero of even order at least two, since this function is nonnegative on the real line and is nonzero at $\gamma_1$. Apply Jensen on a disk centered at $\gamma_1$ of radius $2(T+\gamma_1)$. Each such zero contributes at least $\log2$ per order. Using the mean $2/\pi$ of $|\sin\theta|$ and the lower bound at the center gives the inequality. The count of simple critical-line zeros gives $N_{\rm d}(T)\gg T\log T$. [Simple-zero density, Theorem 1.1](https://arxiv.org/pdf/1002.4127)

There is a stronger criterion for one coherent superposition of delays. Use a pure delay register with probability law $\mu$ supported on $[-A,A]$, and apply the phase $e^{ixt}$ at delay $t$. The two signs are exactly distinguishable on a finite magnitude list if and only if
$$
K(\gamma+\gamma')=0\quad\text{for all listed }\gamma,\gamma',
\qquad K(z)=\int e^{izt}\,d\mu(t).
$$
The overlap of a positive-sign state and a negative-sign state equals this transform at a pair sum. Their spans must be orthogonal for one binary measurement to be exact, and orthogonality also suffices. Let $S_T$ be the set of distinct pair sums. Jensen at radii $2T$ and $2eT$ gives $A\ge\pi |S_T|/(2eT)$, since $K(0)=1$, $K$ vanishes at both signs of each sum and $|K(z)|\le e^{A|\operatorname{Im}z|}$.

For an upper bound convolve the symmetric two-point delay laws on $\{\pm\pi/(2s)\}$ for $s\in S_T$. Their transform is a product of cosines with a zero at every required sum. The resulting finite coherent register has half-width $(\pi/2)\sum_{s\in S_T}1/s=O(T\log^2 T)$. To bound the sum, count ordered pairs with maximum ordinate in each dyadic interval and use the zero count $O(u\log u)$ through its upper endpoint $u$. If the pair sums of unordered pairs are all distinct, the lower bound has the same order $T\log^2 T$. This last sharp order uses the explicitly stated additive hypothesis. [Earlier positive filters for prescribed zero frequencies](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-window-zero-budget)

### A deterministic adaptive construction

The same finite sign list admits a deterministic protocol with at most $2m-1$ phase queries and budget
$$
 \mathcal T\le 2\pi\sum_{j=1}^m\gamma_j^{-1}.
$$
It retains the original two signed candidate lists and repeats the following test while both are nonempty. Let $+\gamma_i$ and $-\gamma_j$ be the largest remaining magnitude at each sign. Query for time $\pi/(\gamma_i+\gamma_j)$ from a fresh Ramsey state. The two tested parameters give orthogonal output states. Measure in their basis, then discard the tested candidate belonging to the other outcome. The true parameter is never discarded, since following either of the tested values it has zero probability of producing the outcome that would discard it. An empty list therefore determines the sign with certainty.

After $r$ eliminations, at least one of the signs has lost at most $\lfloor r/2\rfloor$ candidates. Its largest remaining magnitude is at least $\gamma_{m-\lfloor r/2\rfloor}$. Thus the maximum query time across all branches at this stage is at most $\pi/\gamma_{m-\lfloor r/2\rfloor}$. Add these bounds over $0\le r\le2m-2$, padding a finished branch with zero exposure, to obtain the displayed budget. On the zero catalogue, partial summation gives $O(\log^2 T)$ for this construction.

The upper order is sharp among strategies that choose one remaining candidate from each sign, make the minimal-duration orthogonal Ramsey test, and delete just the candidate contradicted by the result until one list is empty. Follow a branch that always deletes the candidate of greater magnitude, choosing a fixed tie rule. Until the two least-magnitude candidates are compared with each other, both survive. Each lies in the closed interval between the two tested inputs. For the minimal duration, an input strictly inside that interval gives both outcomes positive probability. At an endpoint the sole possible outcome keeps that endpoint. Thus the prescribed branch is possible for each of the two least-magnitude inputs up to their comparison. At that comparison take the surviving endpoint as the true input. From then on it stays in the tested intervals and is never chosen for deletion. This realizes the entire prescribed branch with positive probability for that input. Every test that deletes magnitude $d$ costs at least $\pi/(2d)$, and the list that empties loses every magnitude. The worst-branch exposure is at least $(\pi/2)\sum_j\gamma_j^{-1}=\Omega(\log^2T)$ on the zero catalogue.

### Sharp logarithmic cost for heralding

For a prescribed finite list $0<\gamma_1<\cdots<\gamma_m\le T$, let $\vartheta_*(\mathcal T)$ be the supremum of the minimum success probability over both signs and all listed magnitudes, among exact heralded circuits with phase budget at most $\mathcal T$. The circuit may output a failure flag. For $0<\mathcal T\le \pi m/(2T)$, set
$$
B=2\sum_{j=1}^{m}\log\frac{\pi m}{\mathcal T(\gamma_j+\gamma_1)}.
$$
Then
$$
 B-2m\ \le\ \log\frac1{\vartheta_*(\mathcal T)}\ \le\ B+\log 2.
$$
The inequalities concern arbitrary finite adaptive circuits of the stated oracle type.

For the lower bound on the logarithmic cost, center Jensen at $\gamma_1$ and use radius $R=\pi m/\mathcal T$. Each negative input is a double zero of $p_+$, at distance $\gamma_j+\gamma_1$ from the center. Since $R\ge2T$, Jensen and the same growth bound give
$$
\log\frac1{p_+(\gamma_1)}
\ge 2\sum_j\log\frac{R}{\gamma_j+\gamma_1}-\frac{2\mathcal T R}{\pi}=B-2m.
$$
The minimum success over the list is bounded by the success at that input.

To attain the other inequality, choose a tentative sign $\epsilon$ by a fair independent coin. At step $j$ perform a Ramsey test of $x+\epsilon\gamma_j$ with delay $t=\mathcal T/m$ from a fresh qubit. Its designated outcome has probability $\sin^2(t(x+\epsilon\gamma_j)/2)$. The known offset uses an $x$-independent phase. Report $\epsilon$ only if every step gives its designated outcome. A wrong sign forces one probability to vanish. For a correct sign, the sum of magnitudes lies in $[\gamma_1+\gamma_j,2T]$, so all arguments remain in the monotonic half-quadrant. The worst success is attained at $\gamma_1$ and equals $\frac12\prod_j\sin^2(\mathcal T(\gamma_1+\gamma_j)/(2m))$. The chord bound $\sin u\ge2u/\pi$ for $0\le u\le\pi/2$ yields the upper bound on the logarithmic cost.

For the zero catalogue through $T$, $m\asymp T\log T$, and $\sum_j\log(T/(\gamma_j+\gamma_1))=O(m)$ by partial summation of the zero count. In the regime $\mathcal T=o(\log T)$ this gives the leading logarithmic price $2m\log(m/(T\mathcal T))+O(m)$ for exact heralding.

### The sharp deterministic phase budget {#ou-zero-pis-sharp-deterministic-phase-budget}

With the same calibrated phase reference and known fixed controls, exact deterministic sign readout through height $T$ has minimum exposure $\Theta(\log T)$. The lower bound is the Jensen bound above. For the upper bound we construct a bounded trigonometric polynomial with exact values on both signed parts of the catalogue, then synthesize its measurement with equal-duration qubit queries. [Imported critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Write $\Xi(x)=\xi(1/2+ix)$. Its standard positive cosine representation implies $|\Xi(x)|\le\Xi(0)$ for real $x$. To see the positivity with this variable convention, let $\psi(y)=\sum_{n\ge1} e^{-\pi n^2y}$ and $f(u)=e^{u/2}\psi(e^{2u})$. Splitting the Mellin integral for the completed zeta at one and using the Jacobi theta transformation gives
$$\Xi(x)=\frac12-2(x^2+1/4)\int_0^\infty f(u)\cos(xu)\,du.$$
The same transformation gives $f(-u)=f(u)+\sinh(u/2)$, hence $f'(0)=-1/4$. Two integrations by parts rewrite the display as $2\int_0^\infty(f''-f/4)\cos(xu)\,du$. Each summand of $f''-f/4$ is $e^{u/2-r}(4r^2-6r)$ with $r=\pi n^2e^{2u}\ge\pi$ for $u\ge0$, and is positive. By the imported critical-line theorem, the zeros of $\Xi$ are the signed ordinates $\pm\gamma$. Pairing these zeros in the Hadamard product of the even, order-one function $\Xi$ gives
$$ \frac{\Xi(x)}{\Xi(0)}=\prod_{\gamma>0}(1-x^2/\gamma^2), $$
where each ordinate occurs with analytic multiplicity. The convergence of $\sum\gamma^{-2}$ follows from the usual zero count. In the paired factorization the exponential prefactor is constant by evenness and is removed by division at zero.

Take $U=T$, $\delta=\pi/(2U)$ and $s_\gamma=\sin^2(\delta\gamma)$ for $0<\gamma\le U$. Choose the integer
$$ b=\max\{1,\lceil\sum_{\gamma>U} U^2/\gamma^2\rceil\}. $$
The zero count gives $b=O(U\log U)$ by summing the upper dyadic bands. Define
$$ q(s)=(1-s)^b\prod_{0<\gamma\le U}(1-s/s_\gamma). $$
Its degree $d$ is $O(T\log T)$, it has $q(0)=1$, and its roots are positive. More precisely, if $N(t)$ counts ordinates with multiplicity, then
$$ d= N(U)+\sum_{\gamma>U}U^2/\gamma^2+O(1)
     =2U^2\int_U^\infty N(t)t^{-3}\,dt+O(1)
     =\frac U\pi\log\frac{U}{2\pi}+O(\log U). $$
The second equality follows by integrating $2U^2t^{-3}$ from $\max(U,\gamma)$ and summing. The last uses the Riemann–von Mangoldt formula. We claim $|q(s)|\le1$ for all $0\le s\le1$.

For $s<1$ write $s=\sin^2\theta$, $\theta\in[0,\pi/2)$ and $x=\theta/\delta$. With $\phi=\delta\gamma$ the addition formula gives
$$1-\frac{\sin^2\theta}{\sin^2\phi}=
\left(1-\frac{\theta^2}{\phi^2}\right)
\frac{\operatorname{sinc}(\phi+\theta)\operatorname{sinc}(\phi-\theta)}{\operatorname{sinc}^2\phi}.$$
Here $\operatorname{sinc}(v)=\sin(v)/v$ continued by one at zero. The quotient on the right is in $[0,1]$ by concavity of $\log\operatorname{sinc}$ on $(-\pi,\pi)$. Its second derivative is $1/v^2-1/\sin^2v<0$ away from zero and has negative limiting value at zero. This bounds the absolute product over $\gamma\le U$ by the corresponding truncated $\Xi$ product. For the tail, put $y=(x/U)^2$. By convexity of $r\mapsto-\log(1-r y)$ on $[0,1]$,
$$ -\sum_{\gamma>U}\log(1-x^2/\gamma^2)
\le -b\log(1-y)\le -b\log(1-s). $$
The last inequality uses $\sin\theta\ge2\theta/\pi=x/U$. Thus the full positive tail of the $\Xi$ product is at least $(1-s)^b$. With the bound on $|\Xi(x)|$, this gives $|q(s)|\le1$. At $s=1$ the factor $(1-s)^b$ gives the result directly.

For $r>0$ define a real polynomial in $s$ by
$$ H_r(s)=\frac{1-(q(s)/q(-r))^2}{s+r},\qquad
P(s)=\frac1\pi\int_0^\infty r^{-1/2}H_r(s)\,dr. $$
The division is exact and $\deg H_r\le2d-1$. Each coefficient stays bounded as $r\downarrow0$ since $q(0)=1$ and the quotient extends by polynomial division. Each is $O(1/r)$ as $r\to\infty$, by writing the numerator as $(q(-r)^2-q(s)^2)/q(-r)^2$ and factoring the divided difference of $q^2$. Hence the coefficient integrals converge and $\deg P\le2d-1$. Since the roots of $q$ are positive, $q(-r)\ge1$. For $0<s\le1$ the integrand is bounded between zero and $r^{-1/2}/(s+r)$. The classical integral of the latter divided by $\pi$ is $s^{-1/2}$. At every root $s_\gamma$ of $q$ the upper bound is attained. For a finite computation of the coefficients, $P$ is the Hermite interpolant of $s^{-1/2}$ with twice each multiplicity in $q$. Indeed, $s^{-1/2}-P(s)$ is $q(s)^2$ times a smooth function near every positive root, by subtracting the two integrals. These $2d$ conditions uniquely determine $P$. It follows that
$$ p(\theta)=\frac{1+\sin\theta\,P(\sin^2\theta)}2 $$
is a real trigonometric polynomial of degree at most $4d-1$. It takes values in $[0,1]$ on the full circle and takes exact values $1$ at $\theta=\delta\gamma$ and $0$ at $\theta=-\delta\gamma$ for each tested ordinate.

For synthesis put $z=e^{i\theta}$. By scalar Fejér–Riesz, $p=|a(z)|^2$ and $1-p=|c(z)|^2$ for ordinary polynomials $a,c$ of degree at most $4d-1$. The column $v=(a,c)^t$ has unit norm on the circle. If its degree is $e>0$, the leading coefficient $v_e$ is orthogonal to the constant coefficient $v_0$ by the $e$-th Fourier coefficient of its squared norm. The projection $\Pi$ onto the leading coefficient line therefore makes $(I-\Pi+z^{-1}\Pi)v(z)$ a polynomial of degree at most $e-1$ still of unit norm on the circle. Iterate to a constant unit column. Reversing the factorization, each factor $I-\Pi+z\Pi$ is implemented, up to a common scalar phase, by $e^{-ix\delta(I/2-\Pi)}$. Each $I/2-\Pi$ is a conjugate of the same $Z/2$ by a known fixed control, so one physical phase generator suffices for all queries. Reading the first coordinate after at most $4d-1$ queries realizes $p$. The total exposure is at most $(4d-1)\delta=2\log(T/(2\pi))+O(\log T/T)$. An effective zero-count upper bound suffices to choose an integer damping exponent without a catalogue beyond $T$. The physical source of the calibrated phase access in the equal-time apparatus remains open.

### A leading upper coefficient of one {#ou-zero-pis-leading-sharp-phase-budget}

The damping exponent in the preceding construction can be reduced to $O(T)$. The leading zero density cancels between the sinc distortion and the omitted product tail. Consequently the same circuit construction has exposure at most $\log(T/(2\pi))+O(1)$. If the distinct positive ordinate count is asymptotic to the multiplicity-inclusive count, this leading coefficient is also necessary.

Put $U=T$, $s=\sin^2\theta<1$, $x=2U\theta/\pi$, $y=(x/U)^2$ and $S=-\log(1-s)$. With $g(v)=\log\operatorname{sinc}(v)$ on $(-\pi,\pi)$, define
$$
F(t)=\begin{cases}
 g(\pi t/(2U)+\theta)+g(\pi t/(2U)-\theta)-2g(\pi t/(2U)),&0\le t\le U,\\
 -\log(1-x^2/t^2),&t>U.
\end{cases}
$$
For $x$ outside the zeros, the logarithm of the undamped sine-product modulus is $\log|\Xi(x)/\Xi(0)|+\sum_{\gamma>0}F(\gamma)$. The desired product bound at zeros follows directly from its factors.

On $[0,U]$, $F$ is nonpositive and nonincreasing. Indeed the Euler sine product expands $g(v)$ as a power series in even powers with negative coefficients. In each term of $g(\phi+\theta)+g(\phi-\theta)-2g(\phi)$ only positive even powers of $\theta$ remain, with nonpositive coefficients in the nonnegative variable $\phi$. At $U$ this branch has value $\log(1-s)-\log(1-y)\in[-S,0]$. On $(U,\infty)$ the positive branch is decreasing with limit zero and obeys $F(t)\le (U/t)^2 S$ by the convexity estimate above. Its absolute derivative is $2x^2/[t(t^2-x^2)]$, in particular $O(x^2/t^3)$ on $[2U,\infty)$.

For constant density the integral vanishes. Indeed $\int_0^\infty\log|1-x^2/t^2|\,dt=0$, as follows by evaluating the continuous antiderivative $t\log|1-x^2/t^2|+x\log|(t+x)/(t-x)|$ at the endpoints. Also
$$\int_0^{\pi/2}\log|1-\sin^2\theta/\sin^2\phi|\,d\phi=0.$$
To verify the latter, split the integrand into $\log|\sin(\phi+\theta)|+\log|\sin(\phi-\theta)|-2\log\sin\phi$. The derivative of the integrated expression in $\theta$ vanishes by symmetry at the integration endpoints, and its value at zero is zero. Subtract the first integral from the second after the change $\phi=\pi t/(2U)$. The log-sinc identity yields $\int_0^\infty F(t)\,dt=0$.

Write $N(t)=(t/(2\pi))(\log(t/(2\pi))-1)+E(t)$ with $|E(t)|\le C_0\log(2+t)$. In the integral of $F$ against the smooth count, the constant part $\log(U/(2\pi))/(2\pi)$ of its density contributes zero. The remaining part has absolute value at most $US/\pi$. Below $U$ use $|F|\le S$ and integrate $|\log(t/U)|$. Above $U$ use $(U/t)^2 S$ and integrate $\log(t/U)$. The Stieltjes contribution of $E$ has absolute value at most $6C_0 S\log(3+2U)$ for $U\ge1$. In fact, the boundary terms at $U$ across the two branches cost at most $C_0 S\log(2+U)$ since the jump of $F$ is $S$. The variations below $U$ and from $U$ to $2U$ each cost at most $C_0 S\log(2+2U)$. Beyond $2U$ use $|F'|\le 8x^2/(3t^3)$, $x^2/U^2\le S$, and $\log(2+t)\le\log(2+2U)+\log(t/(2U))$. An ordinate exactly at $U$ is assigned to the first branch. Thus $b=\lceil U/\pi+6C_0\log(3+2U)\rceil$ suffices in $q$. The degree is $N(U)+b$ and the exposure is at most $(4d-1)\pi/(2U)=\log(U/(2\pi))+1+O(\log U/U)$ for this choice.

For the leading lower bound let $p_+(x)$ be the positive probability of any exact deterministic circuit with exposure $\mathcal T$. Its boundary values on the tested catalogue satisfy $p_+(\gamma_j)=1$ and $p_+(-\gamma_j)=0$ for every $j$. Between $-\gamma_1$ and $\gamma_1$ there is a real $c$ with $p_+'(c)=1/(2\gamma_1)$ by the mean-value theorem. Every tested input is an extremum of $p_+$ on the real line, hence a zero of its derivative. Both endpoints of each consecutive positive interval have probability one, and both endpoints of each consecutive negative interval have probability zero. Apply Rolle's theorem to $p_+$ itself on each such interval to get a derivative zero in its open interior. If $\gamma_j$ denotes the increasing distinct catalogue, this yields four derivative zeros within $\gamma_j+\gamma_1$ of $c$ for each $j\ge2$, counting new zeros from the two signs and the two preceding open intervals. The two first signed inputs supply two more. By Cauchy's estimate on radius $1/(1+\mathcal T)$, $|p_+'(z)|\le e(1+\mathcal T)e^{\mathcal T|\operatorname{Im}z|}$. Jensen at $c$ of radius $T+\gamma_1$ now gives
$$\frac{2\mathcal T(T+\gamma_1)}\pi+\log\bigl(2e\gamma_1(1+\mathcal T)\bigr)
\ \ge\ 4\int_0^T\frac{N_{\rm d}(u)}u\,du-O(\log^2 T).$$
Here the error absorbs the first pair and the difference between $\log(T/\gamma_j)$ and $\log((T+\gamma_1)/(\gamma_j+\gamma_1))$, since $\sum_{\gamma_j\le T}\gamma_j^{-1}=O(\log^2 T)$. If $N_{\rm d}(T)\sim T\log T/(2\pi)$, this gives $\mathcal T\ge(1-o(1))\log T$ for any sequence of circuits with $\mathcal T=O(\log T)$. Circuits with larger exposure already obey that asymptotic lower bound. Under this additional distinct-count hypothesis the minimum is asymptotic to $\log T$.

#### A single spatial phase-rate field realizes the six seam delays {#ou-zero-pis-native-spatial-phase}

At the actual horizontal seam, model each acute gate leg by its short round geodesic in $S^3$ at angular speed $v>0$. There is a positive real polynomial $F$ on the sphere, of degree at most $2302$, for which every such leg of overlap $c$ satisfies
$$
 \int_{\mathrm{leg}} F(q(s))\,ds = -K\log c,
$$
where $s$ is physical elapsed time. The same field works at every vertex of the literal gate orbit. It is invariant under the finite group of bilateral Hurwitz actions.

`CERT` The acute orbit has 144 vertices and 2304 undirected short arcs, with gate addresses giving the same pair of vertices counted once. Form the six wedge coordinates of the two endpoint vectors $v_0+t v_1$ and $w_0+t w_1$. Evaluate them at the auxiliary rational argument $t=1/2$, clear denominators, then divide by their integer gcd and fix their common sign. Every wedge is nonzero and the exact integer enumeration gives 1152 classes, each consisting of an arc and its antipode. If two supporting planes coincided at the actual transcendental $t$, all cross-multiplications of their polynomial wedge coordinates would vanish there and hence identically. Their sampled planes would then coincide. Antipodal arcs always have the same supporting plane, so the same classification holds at the actual seam.

`ARGUED` Write $\mathcal V$ for these supporting two-planes. For each $W\in\mathcal V$ put
$$
 P_W(q)=\prod_{V\in\mathcal V,\ V\ne W}\|\pi_{V^\perp}q\|^2 .
$$
The polynomial is nonnegative, even, and identically zero on every other supporting plane. On the two arcs supported by $W$, it vanishes only at finitely many points, since two different planes intersect the unit sphere in at most two common points. Its integral $I_W$ with respect to elapsed time on either arc is positive. Evenness gives the same integral on the antipode. The two arcs also share the same duration $T_W$ and overlap-clock cost $C_W=-K\log c_W$. Choose $0<F_0<\min_W C_W/T_W$, then set
$$
 F(q)=F_0+\sum_{W\in\mathcal V}\frac{C_W-F_0T_W}{I_W}P_W(q).
$$
The formula assigns the prescribed integral on each arc, in either orientation. Its degree is at most $2(1152-1)$. A bilateral Hurwitz action sends literal gates to literal gates by conjugation, so it permutes the planes and the arcs and preserves $T_W,C_W,I_W$. This proves the claimed invariance of $F$.

`MODEL` Couple the frequency-labelled probe amplitudes $z_\gamma$ to this static field by the equation $\dot z_\gamma=i\gamma F(q(s))z_\gamma$. Start every preparation in the same phase reference. The same equation applies across gate joins. It preserves the magnitude of every mode at any fixed Gaussian width and cutoff. On each leg the transfer is exactly $e^{i\gamma C_W}$, and on a word it is $e^{i\gamma\sum C_W}$. Thus a specified position-dependent phase interaction implements the logarithmic shift without detecting joins or measuring each word's total elapsed time. The finite same-endpoint return constructions give dense relative settings under this probe model. The polynomial is constructed from the fixed seam geometry. Its realization by an existing physical detector remains open.

A single fixed real-analytic field cannot realize the same calibrated law across an open interval of starting phases. Keep the literal gate of type $a_2(t)=t^2/(1+t^2)$ on that interval. Its short-arc integral against such a field is real analytic in $t$ on $(0,1)$: the endpoints and the short arc interpolation depend analytically on $t$, and the angles stay strictly between zero and $\pi/2$. Equality on an open subinterval would extend to the whole interval. As $t$ tends to zero, $-K\log a_2(t)$ diverges while the arc duration stays bounded by $\pi/(2v)$ and the field is bounded on the sphere. Thus the constructed analytic field is specific to its geometric calibration.

#### The fixed Hopf trajectory also suffices for a spatial phase rate {#ou-zero-pis-native-hopf-phase}

At the same fixed seam and speed $v$, let $H_i(q)=qi\bar q$ be the fixed Hopf projection. There is a single positive smooth $f:S^2\to\mathbb R$ such that $\int f(H_i(q(s)))\,ds=-K\log c$ on every acute literal gate leg of overlap $c$. In the phase model above the field can therefore be driven by the full Hopf trajectory.

`CERT` Write the unnormalized polynomial endpoint vectors as $P,Q$, both of squared norm $N=16(1+t^2)$. Put $n=\operatorname{Im}(Q\bar P)$ and $X=\operatorname{Im}(Pi\bar P)$. The affine plane of the projected circle has coefficients $(Nn,-n\cdot X)$. The same arc has nonconstant projection whenever $n$ and $X$ are nonparallel. At the auxiliary rational $t=1/2$, exact integer arithmetic verifies nonparallelism for all 2304 arcs. Their affine circle plane coefficients yield 480 normalized sample classes, each with exactly one overlap polynomial. A constant projection at the actual transcendental $t$ would force all components of $n\times X$ to vanish identically, contradicting the sample. Two coincident actual circles would force all the cross-products of their plane coefficients to vanish identically, so their sample circles would coincide. Hence each actual projected circle has only one overlap type. The sample class count is used for this implication.

`ARGUED` On the short round source arc, $q(s)=\exp(vs\,u)p$, with $u$ the unit axis along $n$. Therefore $H_i(q(s))=\exp(vs\,u)H_i(p)\exp(-vs\,u)$, a rotation along its circle with angular speed $2v$ about the circle axis. The projected arc subtends $2\arccos c<\pi$. On any one supporting circle the elapsed-time measure is $d\phi/(2v)$ in its central angle $\phi$, and the required mean rate for every arc on it is $(-K\log c)/(\arccos(c)/v)$.

Cut each circle at all of its arc endpoints and all intersections with other supporting circles. Each open segment covered by an arc has an interior point away from all other closed segments. Choose mutually disjoint small neighborhoods of these points on $S^2$. In each neighborhood take a smooth nonnegative function normalized to have segment integral one for the elapsed-time measure. Starting from a positive constant $f_0$ below every required mean rate, multiply the function on each segment by its duration times the difference between its required rate and $f_0$. The sum plus $f_0$ has the prescribed integral on every segment and hence on every gate arc. The same magnitude-preserving mode equation uses $f(H_i(q(s)))$ in place of the full-spinor field.

The fixed Hopf field need not have full bilateral Hurwitz symmetry. In fact, imposing that symmetry on its pullback would force a constant field. The pullback is already invariant under right rotations around $i$. Conjugating by a right Hurwitz action that sends $i$ to a distinct coordinate axis gives invariance under both continuous rotations, which generate the full transitive right unit-quaternion action. A constant cannot realize the required mean rates for two different overlap types, since $(-\log\cos\theta)/\theta$ is strictly increasing.

The fixed Hopf field can also be chosen polynomial. The list of arc integrals is a continuous linear map from $C(S^2)$ to a finite-dimensional real vector space. Polynomials in the three ambient coordinates are uniformly dense on $S^2$. Their images span the entire range of the integral map, since a subspace in finite dimension is closed. Choose finitely many polynomials whose images form a basis of that range. Uniformly approximate the positive smooth field by polynomials, then correct each integral error exactly using these basis polynomials. The correction coefficients tend to zero with the approximation error. For a sufficiently close approximation the corrected polynomial stays positive.

For a perturbed trajectory within distance $\epsilon$ of the calibrated one and a field error at most $\eta$ in supremum norm, a word of duration $T$ has clock error at most $T(\eta+L\epsilon)$, where $L$ is the Lipschitz constant of the field in the same metric. In a register with $|\gamma|\le H$, this gives projective distance at most $HT(\eta+L\epsilon)$ on the normalized Gaussian probe. This estimate uses the same time interval for both trajectories.

#### Two fixed Hopf components suffice for the seam phase rate {#ou-zero-pis-native-two-hopf-readings}

Use the fixed Hopf frame $H_i(q)=x i+yj+zk$, with constant round speed $v$. On the actual seam there is a positive polynomial $F(x,y)$, positive on the full measurement square $[-1,1]^2$, whose time integral on every acute literal gate leg is $-K\log c$. With the original single $i$-component $x$, a nonnegative position rate cannot achieve this. A specific pair of acute legs needs maximum absolute error at least $0.0584K$.

`ARGUED` The signed action $q\mapsto kq\bar j$ preserves the seam orbit, the acute arc set, and their clock targets. Its action on the Hopf vector is reflection across $z=0$, since $\bar j i j=-i$. Average the positive Hopf rate with its reflection. The resulting rate depends continuously on $x,y$ on the closed unit disk, including its boundary. Extend it positively to the square by radial projection onto the disk. The vector of all arc integrals is a continuous linear map of functions on the square. As polynomials are uniformly dense, their images span the entire finite-dimensional range of this map. Pick a finite polynomial basis of that range, approximate the positive extension uniformly by polynomials, and correct the resulting vector of integral errors using the fixed basis. The correction coefficients tend to zero with the approximation error. A sufficiently good corrected polynomial is positive on the square and has exactly the target integrals.

`CERT` To test the single $i$-component use the common start $P=(t-i)/\sqrt{D}$, where $D=1+t^2$ and $t$ is the actual seam parameter. The literal prefix with zero-based gate addresses $(0,23)$ reaches $P$ by two acute legs. Gates $17$ and $34$ then send $P$ to $(-i-tk)/\sqrt{D}$ and $(1-tj)/\sqrt{D}$, with overlaps $c_0=1/D$ and $c_1=t/D$. The normalized Hopf height falls along both arcs from $1$ to $x_*=(1-t^2)/D$. For the $j$-th arc, at arc angle $s$ from $P$ write $u=1-x=\lambda_j\sin^2s$, where $\lambda_j=(1-x_*)/(1-c_j^2)$. This follows by writing the short round arc as $P\cos s+\xi_j\sin s$ and using $1-x$ equal to twice the squared norm of its $j,k$ quaternion components. Its time measure in $u$ is $du/(2v\sqrt{u(\lambda_j-u)})$ on $0<u<1-x_*$.

The density ratio of arc 1 to arc 0 increases to
$$
 r=\sqrt{\frac{1+t^2+t^4}{t^4(2+t^2)}}<4 .
$$
The last bound follows from $9/20<t<1/2$. Thus every nonnegative height rate gives integrals $I_1\le rI_0$. The targets $C_j=-K\log c_j$ satisfy $C_1>4C_0$, since $c_1/c_0^4=t(1+t^2)^3<1$. Their maximum absolute error is at least $(C_1-rC_0)/(1+r)$, which lies in $(0.0584K,0.0585K)$ at the actual seam. This is the optimal error for these two arcs alone. Nonnegative smooth rates supported progressively closer to their common terminal height have ratios tending to $r$, and can be scaled so $I_0=C_0+(C_1-rC_0)/(1+r)$.

`MODEL` The two measurements can be supplied as binary analyzer trials. Affinely rescale each component into its analyzer probability, $p=(1+x)/2$ and $q=(1+y)/2$. A polynomial strictly positive on $[0,1]^2$ has positive coefficients when expressed in the tensor Bernstein basis of sufficiently large degree $n$ in each argument. Indeed, for a monomial the coefficient at indices $(a,b)$ is the product of the normalized falling factorials for the two exponents. As $n$ grows these coefficients approach the monomial at $(a/n,b/n)$ uniformly, so strict positivity gives the claim. Perform $n$ independent trials on each axis at the same replayed state, and output the coefficient indexed by their counts of positive results. Its expectation is exactly the calibrated rate. Its values lie in a finite positive interval $[m,M]$. With independent uniform elapsed-time samples on repeated trials of a word of duration $T$, $T$ times the sample mean is unbiased for its full clock. With $N$ time samples its standard deviation is at most $T(M-m)/(2\sqrt N)$. At a fixed height cutoff $H$, applying the corresponding calibrated phase command gives a root-mean-square vector error at most $HT(M-m)/(2\sqrt N)$, with amplitudes preserved in each trial. Averaging phase vectors instead of individual clock samples changes each normalized phasor by at most $\gamma^2 T^2(M-m)^2/(8N)$, since the clock error has mean zero. This realization assumes repeatable positions, the two fixed binary analyzers, and an independently controllable frequency-labelled phase command.

#### Equal-time phase settings from the original Taiji subarc loops {#ou-zero-pis-native-isochronous-phase}

Use the upper Taiji arm at colatitude $b=\pi/4$, with its shorter great-circle returns and a fixed speed $v$ on the round base. Each loop starts and ends at the same basepoint. Its geometric phase can be added or subtracted by reversing the traversal. Within this loop family with no idle time, the smallest common physical duration that can write every phase modulo $2\pi$ is
$$
  \frac{6L_*+L(\Phi^{-1}(\pi-6P))}{v},\qquad
  P=\frac{\pi}{2}(1-1/\sqrt2),\qquad L_*=L(\pi/2).
$$
Eight loop slots suffice at this duration. Seven slots cannot provide all phases at any common duration. An empty slot has zero length.

`ARGUED` The half-span $d\in[0,\pi/2]$ gives the geometric phase and length
$$
  \Phi(d)=\arctan(\cos b\,\tan d)-d\cos b,\qquad
  L(d)=2r\bigl(d\sin b+\arcsin(\sin b\,\sin d)\bigr),
$$
where the endpoint values are taken continuously. Both functions increase strictly. The phase as a function of length, $g=\Phi\circ L^{-1}$, is strictly convex. Its derivative is $\sin b\, (1-\cos d/\sqrt{1-\sin^2 b\,\sin^2 d})/(2r\cos b)$, an increasing function of $d$. At fixed length the maximum sum of unsigned phases is achieved by filling loops of length $L_*$ first, leaving at most one partial loop. Thus even for signed loops, phase $\pi$ modulo $2\pi$ requires at least length $L_{\rm opt}=6L_*+\ell_*$, with $\ell_*=L(\Phi^{-1}(\pi-6P))$, since $6P<\pi<7P$. [Taiji subarc phase and loop length](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-subarc-holonomy-excess-details)

At length $L_{\rm opt}$ start with six positive full loops, the positive partial loop of length $\ell_*$, and one empty slot. Transfer length from one positive loop to the empty slot, increasing the latter as a negative loop. If the initial length is $\ell$, at transfer $u\in[0,\ell]$ that pair contributes $g(\ell-u)-g(u)$ and has unchanged total length $\ell$. The old positive slot is empty at the end. Use it for the next transfer. The total phase decreases continuously from $\pi$ to $-\pi$ after all seven transfers. Every principal angle is therefore attained with the exact same length and at most eight slots.

To exclude seven slots, any common length must be at least $L_{\rm opt}$. Each loop then has length at least $\ell_*$. Its absolute phase is at least $p_*=\pi-6P$ and at most $P$. If the signs are mixed, the absolute summed phase is at most $6P-p_*$. If the signs agree, its principal absolute phase is at least $\min\{7p_*,2\pi-7P\}$. The bounds $1/7<P/\pi<4/27$ make this latter quantity strictly greater than $6P-p_*$. The gap rules out all-phase synthesis by seven slots.

`MODEL` Let $C$ be the seam clock obtained from its calibrated trajectory, or an estimate from the two Hopf analyzers. Draw a positive ordinate $\gamma\le H$ from the fixed truncated Gaussian law, including multiplicities, and retain its label for control. Program the loop phase to the principal angle of $\gamma C$. Send that loop word through the late arm and use the calibrated early reference and quadrature measurement of the Taiji loop model. Conditional on $\gamma$, the cosine and sine means are those of $e^{i\gamma C}$. Averaging over the same Gaussian law yields its complex delay mean at the same width and cutoff. All programmed words take the same physical time on the late arm. The phase control uses classical frequency labels and a common calibrated reference. For a coherent vector across different frequency labels, the corresponding conditional routing must preserve their coherence and return any routing degrees of freedom to a common terminal state.

#### Three timed readings of a single Hopf height recover the leg clock {#ou-zero-pis-native-height-signatures}

Use the same fixed Hopf height $x=i\cdot H_i(q)$ and the known constant round speed $v>0$ at the actual seam. Three observations within one leg suffice to determine its overlap type, uniformly over all six types and all acute gate addresses. In particular use three equally spaced times with spacing $\pi/(16v)$, beginning at the leg's start. Each height can have absolute error up to $10^{-4}$. The conclusion requires the sampling schedule to stay within the leg.

`ARGUED` On one such arc the projected vector rotates about a fixed axis with angular speed $2v$. Consequently the observed height has the form $a+B\cos(2v\tau)+D\sin(2v\tau)$, with constants specific to the geometric arc and a time origin at the middle sample. Put $b^2=B^2+D^2$ and $\delta=\pi/8$. For the three readings $x_-,x_0,x_+$, one has
$$
 a=\frac{x_-+x_+-2\cos\delta\,x_0}{2(1-\cos\delta)},\qquad
 b^2=(x_0-a)^2+\frac{(x_+-x_-)^2}{4\sin^2\delta}.
$$
Thus the data recover a centre and squared amplitude independently of starting phase. All six acute angles exceed $\pi/8$, so the stipulated observations fit in each leg.

`CERT` The same quantities can be computed directly from the endpoints. If $Y$ is the initial unit Hopf vector and $n$ is any nonzero vector along the directed circle axis, set $\lambda=n\cdot Y$, $N=n\cdot n$. Then $a=\lambda n_i/N$ and $b^2=(1-\lambda^2/N)(1-n_i^2/N)$. The rational certificate classifies the 2304 undirected short arcs using these formulas at the auxiliary parameter $103/227$, where it finds 48 classes, each with one overlap type. It then encloses the actual pairs of values for every arc in each class using the actual seam parameter. Distinct overlap types have $\ell^\infty$ separation greater than $0.0145$. This last check uses the actual parameter and does not require that a whole sample class consists of coincident actual values.

If all three height errors are bounded by $\epsilon$, the centre error is at most $A=\epsilon(1+\cos\delta)/(1-\cos\delta)$. The error in the two recovered components of amplitude has norm at most $E=\sqrt{(\epsilon+A)^2+\epsilon^2/\sin^2\delta}$. Since $b\le1$, the squared-amplitude error is at most $2E+E^2$. At $\epsilon=10^{-4}$, both feature errors are strictly smaller than $0.00725$. Nearest-type comparison therefore recovers the exact overlap type and hence its clock cost. If each reported height is the mean of $m$ independent binary analyzer shots, $m\ge 2\epsilon^{-2}\log(6J/\alpha)$ suffices for a word of $J$ legs to get all three heights per leg within $\epsilon$ with probability at least $1-\alpha$. This uses the same fixed leg schedule in repeated preparations and the calibrated true type table. No differentiation of noisy height data is required.

##### One triggered reading when the start time is known {#ou-zero-pis-native-height-trigger}

With an accurate start trigger use just the height at elapsed time $879/(2000v)$ after the start. This strategy identifies every overlap type even when the reported height has absolute error $0.0013$. Every acute leg is longer than this delay.

For a directed arc, let $Y$ be its starting unit Hopf vector and $\widehat n=n/\lVert n\rVert$ the oriented axis obtained from the imaginary part of $q_{\rm end}\overline{q_{\rm start}}$. The height at angular offset $\eta=2v\tau$ is
$$
 a+(x_{\rm start}-a)\cos\eta+(\widehat n\times Y)_i\sin\eta .
$$
At the auxiliary rational slope, group all 4608 directed arcs by $a,x_{\rm start}$, and the signed square of $(\widehat n\times Y)_i$. There are 92 classes, each with one overlap type. For each class the replay encloses the true height of every member at $\eta=879/1000$ and verifies cross-type separation greater than $0.0027$, so nearest-type comparison tolerates error $0.0013$. A trigger-time error of magnitude $\epsilon_t$ contributes at most $2v\epsilon_t$ to the same height tolerance, as long as the sample still falls within the leg.

##### Recovering the ordered overlap types from a fixed time grid {#ou-zero-pis-native-height-fixed-grid}

Observe a complete acute literal word at the actual seam, from its known start at constant calibrated speed $v$. Use angular time $s=v(t-t_0)$, and let $S$ be the total angular duration. The reported sample times form a grid from $0$ to $\widehat S$, with maximum gap $\Delta$ and angular timestamp error at most $\eta$. Each reported height has error at most $\epsilon$ at its actual sample time. Assume all the actual samples lie on the word. The true height is globally $2$-Lipschitz in $s$, since it is continuous at joins and has slope of magnitude at most $2$ on each leg. At any grid point in $[0,S]$ the difference between the recorded height and the height at its nominal time is at most $\epsilon+2\eta$. For interpolation up to a reported endpoint outside $[0,S]$, extend the true height constantly from the endpoint. If $s$ is the fraction $\lambda$ of the way through a grid interval, linear interpolation adds at most $4\lambda(1-\lambda)\Delta\le\Delta$ to that error.

Set $u=879/2000$, and let $\theta_k=\arccos(c_k)$ be the angular duration of overlap type $k$. The minimum $\theta_{\min}$ exceeds $0.4559$. Keep the decoded start time $s_r$ as the sum of the durations of the types decoded so far. If the reported remaining duration exceeds $1/5$, interpolate the height at $s_r+u$ and apply the calibrated one-height type table. Add the identified leg duration and continue. Stop when the reported remainder is at most $1/5$.

More generally, if the computed start is within $b$ of $s_r$ at every step, the algorithm works under
$$
 \epsilon+2\eta+\Delta+2b\le0.0013,\qquad
 |\widehat S-S|+b<0.016.
$$
The first inequality controls the height error at the intended trigger, including the error in the computed start. It also gives $b<u$. The second keeps the query within the recorded interval whenever an undecoded leg remains, since $\theta_{\min}-u>0.016$. At the end the reported remainder is less than $1/5$, and before the end it exceeds $1/5$ because every complete remaining leg lasts at least $\theta_{\min}$ in angular time. By induction the intended trigger is at delay $u$ on the correct leg. Its type is unique by the separation of the table. Each accepted type thus gives the exact next start as a sum of known angles. One can recompute that sum from the six decoded counts with sufficient precision for the same absolute $b$ at every step.

This recovers the entire ordered sequence of overlap types and the clock $-K\sum_k n_k\log c_k$, where $n_k$ counts occurrences. The height tolerance is uniform in the number of legs. The grid is chosen in advance and the interpolation queries are chosen after recording. The interval replay recovers all six one-leg types and checks words of lengths $0,8,32,128$ on the actual seam with $\Delta=1/2500$ and $\epsilon+2\eta=0.0008$.

##### A partial first leg with a calibrated terminal time {#ou-zero-pis-native-height-partial-first-leg}

Suppose the observation begins inside the first leg but ends at the known terminal time of the word. Decode backwards. Inverting a literal gate conjugates both Hurwitz factors and preserves the alphabet and overlap. Use the three-point height signatures on the reversed trace. With a uniform height error $0<\mu\le1/50000$, set $h=17\sqrt{\mu}$ in angular time and query the predicted reverse start plus $0,h,2h$. On a single leg the centre error is at most $\mu\cot^2h\le1/289$. Since $\sin(2h)\ge h$, the norm of the amplitude-vector error is at most
$$
 E=\sqrt{(\mu+1/289)^2+\mu/289},\qquad 2E+E^2<0.00725.
$$
The same six-type catalogue recovers the type at these offsets. Add its exact duration in reverse angular time. Every complete leg admits the three samples since $\theta_{\min}>2h$. If the observed part of the first leg lasts at least $2h$, its type is also recovered and the sum of decoded durations reaches or passes the first sample. This gives the ordered types and full overlap clock, including the first leg, without its start time.

The required observed length of a partial leg has order $\sqrt{\mu}$ in the worst case. Put $D=1+t^2$ at the actual seam. The routes from $p=(1+ti)/\sqrt D$ to $(1+tk)/\sqrt D$ and $(i+tk)/\sqrt D$ use literal addresses $0$ and $33$ with overlaps $c_0=1/D$ and $c_1=t/D$. In reverse they both end at $p$. At angular distance $s$ from that endpoint their heights are $1-2A_j\sin^2s$, where $A_j=t^2/[D(1-c_j^2)]$. This follows by projecting the short geodesic onto the $j,k$ plane, where its terminal point has zero projection. Their common terminal interval of length $\ell$ has height difference at most $2|A_0-A_1|\ell^2$. The midpoint report is compatible with both under error $\mu$ when $\ell\le\sqrt{\mu/|A_0-A_1|}$ and the interval lies on both legs. The full clocks differ by $K\log(1/t)$. The two traces can then continue along any common suffix from $p$ without changing the ambiguity.

##### From matched Hopf endpoints to the Gaussian comparison {#ou-zero-pis-native-height-gaussian-comparison}

The same trigger works at both starting phases with literal one-turn and two-turn Hopf matches. These are the roots of $2t^3+t^2+2t-1=0$ and $t^3+2t-1=0$ in $(1/3,1/2)$. Their two samples of the slope are isolated by rational bisection and evaluated with outward interval bounds. The six acute overlap formulas stay positive and distinct at each phase, and the acute edges retain their algebraic descriptions from the actual seam. The same one-height read separates different overlap types by more than $0.00013$ at either root. Thus with the appropriate starting phase calibrated and with height error at most $0.00006$, the trigger recovers the overlap clocks at both matching phases. For each of the fixed-Hopf endpoint matches, the recovered two-turn clock exceeds the one-turn clock by $K\log\rho$, using the turn classification above.

The required padding at those two phases lies outside the acute literal alphabet. Both cubics are irreducible over the rationals by the rational-root test. For a symbolic acute edge, the two Hopf endpoints have quadratic numerator vectors with the same denominator. If they agree at either cubic root, their numerator difference vanishes identically. The same edge would then preserve the Hopf endpoint at the actual horizontal seam. The Hopf arc certificate excludes that case: each projection there is nonconstant and its circular angle is strictly less than $\pi$. On the other hand, matching the one-turn route to the two-turn route in both elapsed time and overlap clock requires exactly one padding leg of angle $\arccos(1/\rho)$, by the strict cosine-product inequality above. That leg would have to preserve the terminal Hopf point. Thus the exact padding requires the independent fibre drive described in the turn classification.

Feed the two recovered clocks into fresh equal-time Taiji phase settings prepared at the common actuator basepoint. Use the same sampled ordinate $\gamma$ for the two routes. Assume a common relative reference phase within each comparison pair, possibly different from pair to pair. On each route independently choose the cosine or sine quadrature with equal probability, record a sign $X$, and encode it as $2X$ or $2iX$ respectively. Given the shared reference and the frequency, these encodings $Z_1,Z_2$ have means $e^{i(\gamma C_j+\beta)}$. Conditional independence of the two clicks then gives $\mathbb E[Z_2\bar Z_1\mid\gamma,\beta]=e^{i\gamma(C_2-C_1)}$. Their product has magnitude four. Sampling with the same normalized positive Gaussian weights and cutoff yields $M(C_2-C_1)$ as the mean, even if the reference changes between pairs. [Taiji phase settings](#ou-zero-pis-native-isochronous-phase)

For equal clocks the magnitude of this mean is 1. For the matched Hopf endpoints with $\tau=K\log\rho>0$, the RH-based Gaussian phase estimate gives $|M(\tau)|\to0$ as the inverse width $R\to\infty$, uniformly in $H\ge R$ at fixed positive $K$. At large enough $R$, $|M(\tau)|<1/4$. An additional numerical clock error $e$ changes each conditional phasor by at most $H|e|$. The empirical mean's real and imaginary parts have bounded ranges, so a threshold of $1/2$ on its modulus distinguishes those alternatives with $O(\log(1/\alpha))$ pairs at error probability $\alpha$. This comparison uses the original two turn phases, a known leg start time and calibrated speed, and phase control at a fixed Gaussian width and cutoff within each experiment. [Gaussian phase estimate](#ou-gaussian-phase-clock-resolution)

##### A sharp single-height rule using the registered total duration {#ou-zero-pis-native-turn-remaining-time}

Use the same matched paths of angular lengths $L=\alpha+\beta$ and $R=L+\alpha$. Normalize the lower speed to one and write $\lambda$ for the ratio of the upper speed to the lower speed. Suppose the common duration $T\in[R/\lambda,L]$ is known before the sample is scheduled. The sample time may depend on $T$. The sharp range in which one height can always distinguish the paths is
$$
 \frac RL\le\lambda<\Lambda,\qquad
 \Lambda=1+\frac{\alpha}{d_C}=4.4939888238511379\ldots .
$$
Here $d_C$ is the backward angular distance from the shallow one-turn endpoint to height $-C$ on its final rising branch. Thus $H(d_C)=-C$ for $H(s)=F(L-s)$. At $\Lambda$ a single common duration admits an equal-height shallow pair at every sample time. [The fixed-fraction comparison and its profiles](#ou-zero-pis-native-turn-single-height)

##### A uniform rule before the endpoint

Choose a remaining time $U$ satisfying
$$
 d_C<U<\min\{0.35,\alpha/(\lambda-1)\}.
$$
The replay gives $T\ge R/\Lambda>0.35$, so the time $T-U$ is admissible. The one-turn progress $x$ lies in $[L-\lambda U,L-U]$. This interval is contained in $[1.05,L-U]$. Both one-turn profiles have a single trough, so their maxima over the latter interval occur at its endpoints. The replay verifies
$$
 F(1.05),\ J(1.05),\ J(L-d_C)<F(L-0.35),
$$
where $J$ denotes the deep one-turn profile. For $J$ the bound applies on the entire interval $[1.05,L-d_C]$. The shallow profile $F$ rises to its endpoint throughout $[L-0.35,L]$. Consequently both one-turn heights are at most $F(L-U)<-C$. The two-turn progress is at least $R-\lambda U>L-U$. If it is still in its common prefix with $F$, its height is strictly above $F(L-U)$ by that final rise. If it is in its extra arc, its height is at least $-C$. This gives strict comparison for every admissible common duration. At $\lambda=22/5$, the rational choice $U=43/125$ gives a uniform height gap greater than $0.0042$.

##### Equal heights at every time for one common duration

Set $\lambda=\Lambda$ and $T=5/4$. The interval inequalities certified below show $R/\Lambda<T<L$, so this is an admissible duration. Write $U=T-t$. If $U\ge d_C$, the two progress intervals intersect inside $[0,L]$. Indeed, their common lower and upper bounds are $\max(t,R-\Lambda U)$ and $\min(\Lambda t,L-U)$. The first is at most the second because $\Lambda T\ge R$, $T\le L$, and $(\Lambda-1)U\ge\alpha$. Choose equal progress for both paths in their identical shallow prefix.

For $0<U<d_C$, the attainable remaining-angle interval for either path is exactly $[U,\Lambda U]$. This follows from
$$
 (R+\alpha)/\Lambda<T<\beta=L-\alpha
$$
and $(\Lambda-1)U<\alpha$, by applying the progress interval formula on the two sides of the sample. In backward angular distance the short path has height $H(s)$ on its final rising arc. The extra arc of the long path has height $G(s)$ in backward distance as well as in forward distance. Its endpoints are both zero and its unique trough of depth $C$ lies at $d=\alpha/2$. Let $b_B,b_C$ be the amplitudes of the two arcs and let $m_0=-H'(0)$.

The short height at remaining angle $U$ is $H(U)\ge-C$. If $\Lambda U\ge d$, the long range contains $G(d)=-C$. Otherwise $G$ is convex on $[0,d]$ and gives
$$
 G(\Lambda U)\le -C\Lambda U/d\le -2b_B U\le H(U).
$$
Conversely the long range contains $G(U)$. If $\Lambda U\ge d_C$, the short range contains $H(d_C)=-C\le G(U)$. Otherwise $H(s)$ has downward slope at least $m_0$ in magnitude for $0\le s\le d_C$, since the center of its sinusoid lies below $-C$. Thus
$$
 H(\Lambda U)\le-m_0\Lambda U\le-2b_C U\le G(U).
$$
The interval images in height therefore overlap in both cases. At the final endpoint both heights are zero. For each interior time, a point in the overlap is attained by choosing the two speeds before and after that sample from the exact progress intervals. The witness duration and all these choices remain admissible in wider speed bands. Hence any single time scheduled from $T$ admits a collision at or above $\Lambda$.

`CERT` The replay uses the exact harmonic catalogue of both cubic phases and checks the numerical bounds on slopes, endpoint heights and witness duration. [Finite speed with a full height trace](#ou-zero-pis-native-turn-speed-band)

## Finite two-height windows of the signed aligned graph {#ou-hopf-finite-joint-height-windows}

Consider the equal-elapsed Clifford–Hopf component with the certified 54 base states and 672 directed labels. Each aligned step pairs a long edge of angle $d$ with two short edges of angle $c$, where $d=2c$. Keep the actual labels, both signs and all parallel edges. At base $(x,z)$ the full relative round pair is determined by its signed left factor $g$. Its right factor is $x^{-1}gz$. The step acts by $g\mapsto UgV^{-1}$, with $U,V$ the positive-normalized left products of the two tracks.

Let $t$ be the real root of $t^3+2t=1$, one of the [native matched phases](#ou-zero-pis-native-height-gaussian-comparison), and set $K=\mathbb Q(t)$. For the audited component take the root with left factor $q_0/44$, where
$$
q_0=(32-4t-2t^2,\;11t-11t^2,\;1+4t+13t^2,\;-19-21t-16t^2).
$$
Write $\mathcal O_K$ for the ring of integers. The discriminant $-59$ is squarefree, so $\mathcal O_K=\mathbb Z[t]$. In the raw scaled-vertex formula the long-edge quaternion has squared norm $32^2$ and the short-edge quaternion has squared norm $T=512(2+t+t^2)$. Dividing the long factor by $32$ and the ordered short pair by $T$ therefore gives the positive normalizations. Since $(2+t+t^2)(1-t+t^2)=2$, all these unit quaternions and their inverses are in $\mathcal O_K[1/2]^4$. The seed has squared norm $44^2$, so every left factor is $q/44$ with $q\in\mathcal O_K[1/2]^4$ and $\operatorname{Nrd}(q)=44^2$. The replay checks the seed and the raw factor norms for each directed label.

**Two heights.** At the unramified degree-two place above $2$, use the split quaternion action on the lattice tree with standard vertex $o$. The moving A frame is the edge $E_x$ with one endpoint at $o$. Put $h=\operatorname{dist}(go,E_x)$. The checked frame rule gives $|h'-h|\le1$ on each edge. In the complex embedding let $Z=L_x^{-1}gL_z$ in the checked vertex gauges and let $r=\operatorname{dist}(o_{\mathbb H},Zo_{\mathbb H})$ in hyperbolic three-space. Put $N=\cosh r$ and $s=\lceil\log_2N\rceil$. The gauged long-edge displacement has hyperbolic cosine below $16$ and each short-edge displacement has hyperbolic cosine below $17/5$. The Taylor lower bounds for $\cosh(7/2)$ and $\cosh 2$ give displacements below $7/2$ and $2$, respectively. Thus $|r'-r|<15/2$. Since $(\log\cosh r)'=\tanh r$ and $\log 2>56/81>15/22$, we have $|s'-s|\le11$.

**Finite joint sublevels.** If $h\le A$ for an integer $A\ge0$, then the distance from $o$ to $go$ is at most $A+1$. At the degree-two place, write $m$ for the minimum entry valuation of the matrix of $q$. Its determinant has valuation $4$, so the lattice displacement is $4-2m$. Thus $m\ge\lceil(3-A)/2\rceil$. To recover the quaternion coordinates, take half the trace and half the off-diagonal difference to recover its first two coordinates. The remaining two follow from an integral two-by-two system of determinant one, after taking the complementary half differences and sums. The resulting coordinate valuations are all at least $m-1$. At the degree-one place, a primitive integral four-vector has sum of squares nonzero modulo $8$. If the minimum coordinate valuation of $q$ there is $m_1$, then $4-2m_1\le2$, so $m_1\ge1$. Consequently
$$
k=\max(0,\lfloor(A-1)/2\rfloor)\qquad\Longrightarrow\qquad 2^kq\in\mathcal O_K^4 .
$$

If $N\le B$ with $B\ge1$, the complex coordinate bound is $704\sqrt B$. Indeed the complex quaternion norm of $Z$ in Euclidean coordinates is $\sqrt N$, and gauge factors and inverses have determinant one and matrix operator norm less than $4$. For the latter bound, write $\tau=-t/2+i\sqrt{2+3t^2/4}$ and $S=\sqrt{1+\tau^2}$ with positive real part. The gauge has the form $(S+1+\tau u)/\sqrt{2S(S+1)}$ with $u$ an imaginary real unit quaternion. Its complex matrix norm is at most $(|S+1|+|\tau|)/\sqrt{2|S||S+1|}<4$, since $1\le |S|<2$, $|S+1|\ge1$ and $|\tau|<3/2$. Undoing both gauges and multiplying by $44$ gives the claimed bound. At the real embedding the fixed norm gives a coordinate bound of $44$.

For a coordinate written in the basis $1,t,t^2$, Lagrange interpolation at $t,\tau,\overline\tau$ bounds its three coefficients in absolute value by $3/2$ times the larger embedding bound. Indeed $0<t<1/2$, $|\tau|<3/2$, and the derivative of the cubic has absolute value at least $2$ at $t$ and at least $4$ at each complex root. The interpolation polynomials give the bounds $(9\cdot44/8+3S_0/8,\ 44/4+3S_0/4,\ 44/2+S_0/2)$ with $S_0=704\sqrt B$. Each integer coefficient of $2^kq$ therefore has magnitude at most $1056\,2^k\sqrt B$. Thus the common sublevel consists of finitely many actual states, contained in an explicitly enumerable integer box. This count retains signs and does not require every quaternion in the box to be reachable.

The other initial prefix has left numerator $(-10+15t-31t^2,\;64+3t+51t^2,\;26-39t-25t^2,\;-34-15t-13t^2)$ and positive denominator $88$. It uses the same 54-base label system. The replay checks its squared norm $88^2$. Both dyadic determinant valuations are now $6$, so the same argument uses $k=\max(0,\lfloor(A-3)/2\rfloor)$ and coefficient bound $2112\,2^k\sqrt B$. The following norm comparison holds separately on both initial components.

**Norm localization on finite windows.** For an integer $M\ge1$, use the actual induced window $W_{ij}$ defined by $i\le h<i+M$ and $j\le s<j+M$. Every such window is finite by the joint bound. Let $Q_M$ be the supremum of the norms of their compressions of the signed adjacency $H$, and let $Q_M^\infty$ be the limit of the same supremum restricted to $\max(i,j)\ge R$ as $R\to\infty$. With maximum labelled degree $28$, the following explicit comparison holds:
$$
0\le\|H\|-Q_M\le \frac{1708\pi^2}{(M+1)^2},\qquad
0\le\|H\|_{\rm ess}-Q_M^\infty\le \frac{1708\pi^2}{(M+1)^2}.
$$
To prove this, take the unit vector $v$ on $\mathbb Z$ given on $a=1,\ldots,M$ by $\sqrt{2/(M+1)}\sin(\pi a/(M+1))$, with zero values elsewhere. Its inner product with its translate by one is $\cos(\pi/(M+1))$, by the sine recurrence and the zero boundary values. The norm of the difference of translates by $\ell$ is at most $|\ell|\pi/(M+1)$. The window multipliers $v(h-i+1)v(s-j+1)$ have squares summing to one. On each edge the squared defect of the product is at most the sum of the two squared defects, since both inner products are in $[0,1]$. The defect is therefore bounded by $(1+11^2)\pi^2/(M+1)^2$. Expanding the quadratic form gives the localization error at most half the maximum labelled degree times this defect. This yields the first pair of bounds. For the essential norm, windows with arbitrarily large $\max(i,j)$ escape each finite vertex set. Conversely the union of the nonempty windows with $\max(i,j)<R$ is finite, because $h,s$ are nonnegative and their common sublevels are finite. Remove that union and use the same inequality on exterior vectors. Taking $R\to\infty$ proves the second pair.

This approximates the full and essential norms by suprema over finite actual windows. It leaves open the uniform bound on the norms of windows escaping to infinity, which is needed for the actual return-moment estimate.
