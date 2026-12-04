# G.12.4 Waist Design Bounds and Transport Corrections

The finite-scale bounds and latitude dependence extend the equal-time design in the parent chapter. [Equal travel time along intrinsic geodesics](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

## Bounds and corrections for equal-time routes

[Equal-Time Waist Designs](appendix-a-waist-equal-time-designs.md)

### Which heights admit a common report after a prime-channel erasure? {#ou-waist-prime-erasure-height-windows}

`MODEL / ARGUED` Use the two reflected equal-time routes and read the doubled directions of their orthogonal terminal lines at labeled ports. The addresses are all squarefree products of $2,3,5,7,11,13$, including $1$. Only $2,5,6,11,14,15$ read the transported line. A known failure of prime $p$ erases all 32 addresses divisible by $p$. Errors at surviving addresses are bounded separately in shortest circular distance in doubled-angle turns. Each route fits its own height and mounting, both common to its surviving ports. The lower window is $[14,15]$ and the upper one is $[21,22]$, so the upper minus lower height $\Delta$ ranges over $[6,8]$. [Port model for the equal-time routes](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

Up to the relative mounting, the difference at address $n$ is $\Delta\log n/\pi+b_n/2\bmod1$, where $b_n$ indicates a transport port. If the largest gap between consecutive phases is $G$, its complement is the shortest covering arc. The relative mounting centers it at zero, and the short-arc midpoint of the two predictions at each port gives a common report at the least possible per-reading half-width, $(1-G)/4$ turns. Split $[6,8]$ where two phases coincide. Circular order is fixed within each interval, and each gap is affine there. Its endpoint values locate maxima and the first crossing of a prescribed threshold.

`NUM` At a half-width of $1/5$ turn, the largest gap first reaches $1/5$ at $\Delta=21\pi/(5\log(39/5))$, and only erasing $11$ attains it. The active gap from $35$ to $273$ is $\Delta\log(39/5)/\pi-4$. The pair $(15,15+\Delta)$ gives a common report at this threshold. To minimize the required half-width anywhere in the continuous windows, erase $5$. At $\Delta=7\pi/\log21$, the phases at $22$ and $462$ coincide and the largest gap is $7\log(91/22)/\log21-3$, giving a half-width of about $0.183885193$ turn.

`NUM` If the routes must use actual positive zero ordinates, classical RH gives $\rho=1/2+i\gamma$. The contour count for $\eta$ in the rectangle with real range $[1/4,3/4]$ and imaginary range $[0,22]$ gives two zeros with multiplicity. The multiplier $1-2^{1-s}$ is nonzero throughout the rectangle. The real-valued $\xi$ on the critical line has opposite signs at the two ends of each bracket $[14.134725139,14.134725145]$ and $[21.022039636,21.022039642]$. Thus each window contains exactly one ordinate, respectively the first and second positive ones. For this pair, erasing $13$ comes closest to a common report, still requiring a half-width in $(0.2157441,0.2157443)$ turns. At $1/5$ turn the continuous windows already admit a common report, while the actual zero pair distinguishes the routes after any one prime-channel erasure. These bounds concern labeled doubled-angle phases. Squaring the phases erases the sign that distinguishes the orthogonal routes. [Classical Riemann Hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Gap scan, contour count, and sign brackets](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363519176)

### High-window compatibility with one address missing {#ou-waist-high-window-one-address}

`MODEL / ARGUED` When a single address is missing, the closed-arc test drops just one point. Use the same 64 addresses, but write each as two three-bit words $h=(l,r)$ and assign its role by $b(h)=l\cdot r\bmod2$. The $b=1$ addresses read the transported line and the others read the reference. Each route draws one positive ordinate independently and uniformly with multiplicity from $T<\gamma\le2T$, then fits its own common mounting. Let $d$ be the difference in doubled terminal directions in turns, take the per-reading half-width to be $d/4+\eta$, and put $a=4\eta$. At address $n(h)$ the heights $\gamma,\gamma^{\prime}$ give relative phase $(\gamma^{\prime}-\gamma)\log n(h)/\pi+d\,b(h)\bmod1$. The two routes admit a common report exactly when the retained relative phases fit in a closed arc of length $d+a$. [Four-port closed-arc test and high-window limit](appendix-g-waist-spin-calibration.md#ou-waist-calibrated-unordered-products)

Classical RH places the nontrivial zeros on the critical line. For the six relative prime clocks, a nonzero integer frequency gives $x=\prod_i p_i^{2k_i}\ne1$. The fixed-frequency Landau formula makes the normalized single-height Fourier mean tend to zero, using conjugation for $x<1$. By independent sampling, the relative-phase Fourier mean is the squared modulus of the single-height mean, so the relative phases converge to six-dimensional Haar measure. The compatibility regions below are finite unions of regions cut out by linear inequalities and have boundaries of volume zero. Their volumes therefore give the limiting probabilities as the window rises at fixed $a,d$. [Classical Riemann Hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`NUM` The entries are the coefficients of $a^6$ in the limiting compatible fraction. The small same-sign column uses the $\pi/8$ outer-leg example, with $d=0.03464398951\ldots$ and $0<a<d/6$. The reflected right-angle column uses $d=1/2$ and $0<a<1/24$.

| Available readings | Small same-sign angle | Reflected right angle |
| --- | ---: | ---: |
| All 64 addresses | $463/3150$ | $6592/525$ |
| One address removed before drawing the heights, averaged uniformly over the missing address | $7215979/48384000$ | $106218733/8316000$ |
| One address chosen for removal after observing the relative phases | $18433894709/72648576000$ | $12869936309/567567000$ |

`ARGUED` Near the same-sign critical phase, divide offsets by $a$. The constraints $v\cdot(y-x)\le1$ for $b(x)=0$ and $b(y)=1$ define a six-dimensional polytope $P$. In each coordinate, disjoint parallel edges witness each of the role increments $0,+1,-1$, so the same local lift is valid after a single omission. If $h$ is missing, drop the constraints involving $h$ to obtain $P_h$. In the small-angle column, the middle entry averages the volumes of ten classes of omissions with their multiplicities. For example, removing the all-zero address gives $1237/8400$, while removing the all-one address gives $179/1200$. At a right angle the entry is the same for every fixed omission, since the 64 half-turn centers run through all the address types with multiplicity. An observer who chooses the omission after seeing the phases can use $U=\bigcup_h P_h$. Outside $P$, if two omissions work, the only violated constraint must join the two omitted addresses. Subtracting this overlap gives the small-angle adaptive volume. At a right angle either of two opposite orientations works at each center. Two rational triangulations evaluate the 459 terms for the intersection volume $\operatorname{vol}(U\cap(-U))=193/1260$. The adaptive coefficient is therefore $64[2\operatorname{vol}(U)-193/1260]$. [Exact volumes for one missing address](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360523842)

`ARGUED / NUM` With all addresses present, the approach to a right angle is described by $d=1/2-\lambda a$, with $0<a<1/24$, $\lambda\ge0$ and $(6+\lambda)a<1/4$. Hold these parameters fixed as the window rises. The compatible fraction tends to $a^6D(\lambda)$. At $\lambda=0$ all 64 centers contribute and $D(0)=6592/525$. A rational cross-section gives $D(1/4)=1140366836701/1341204480000$. Near a half-turn center, write the relative clock phases as $z/2+av$ and let $b^{\prime}(h)=b(h)+z\cdot h\bmod2$. The first arc orientation requires $v\cdot(y-x)\le1-\lambda[1-b(y)+b(x)]$ for all pairs with $b^{\prime}(x)=0$ and $b^{\prime}(y)=1$. The second interchanges the classes. Each nonzero center splits the addresses according to the parity of $z\cdot h$. In each of the 126 halves, two addresses of one role have the same coordinate sum as two of the other. Adding the corresponding inequalities gives $0\le2(1-2\lambda)$. Below $1/2$, the local inequalities are strict at the center and leave a neighborhood of positive volume. At $1/2$ the equal-sum witness forces equality, leaving only a cross-section of zero volume. For $\lambda\ge1/2$ only the origin contributes positive volume, so $D(\lambda)=463/3150$. [Rational witnesses near a right angle](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359386214) · [The crossover cross-section](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360523842)

### Spacetime Ricci curvature distinguishes the first legs {#ou-waist-spacetime-ricci-first-legs}

Compare the one- and two-join paths in the same [equal-time waist family](appendix-a-waist-equal-time-designs.md#ou-waist-developed-triple-handedness).

**Can changing the time direction superpose the two outgoing legs?** Take a second copy of the waist and use the product with the waist carrying the routes as initial spatial geometry for Einstein's equation. Start with zero extrinsic curvature and two purely magnetic gauge fields given by the respective frame connections, with positive kinetic coefficients. Allow a neutral scalar whose initial spatial value is constant and whose kinetic energy is nonnegative. Launch freely falling clocks along the future unit normal $n$ to the initial slice. The total momentum density vanishes, so $n$ is an eigenvector of the spacetime Ricci endomorphism. For every spatial unit vector $v$, contraction with at least one of the magnetic fields is nonzero. Hence $\operatorname{Ric}(n,n)+\operatorname{Ric}(v,v)>0$, placing the normal eigenvalue strictly below every spatial eigenvalue. The spacetime curvature thus identifies $n$. A local isometry must preserve this timelike line even when the choice of observer allows boosts. [Constraint-satisfying initial data and free-fall accelerations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356337949)

Use this normal to project all four slots of the curvature tensor onto $n^\perp$. The Gauss equation gives the intrinsic spatial curvature because the initial extrinsic curvature vanishes. At the double waist put $q=4+2\sqrt2$. The spatial Ricci eigenvalues are $2q$ in the two meridional directions and $q+q^2/2$ in the four angular directions. Let $P_m$ project onto the meridional eigenplane. The outgoing leg of the two-join route lies on the waist sphere, so its unit tangent satisfies $|P_m v_2|=0$. The one-join route starts with a leg $AK$ of length $\ell$ ending at meridional distance $d$ from the waist. This short geodesic stays on one side of the waist. Its distance from the waist is concave along the leg, giving $|P_m v_1|\ge d/\ell$. In this family $d/\ell$ tends to $1/(6+\sqrt{15})$. The limiting spatial Ricci readings for the two tangents consequently differ by $0.1691218\ldots$ in the slice identified by curvature. For timelike lifts moving at nonzero speed, project each four-velocity into this space and normalize to obtain the same reading. The distinction persists when the initial relative accelerations of free-fall rulers have been tuned to isotropy. [Spacetime normal, finite-arclength bound and boost tolerance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356292406)

### A shutter between the first corners and a modulation switch {#ou-waist-shutter-modulation-switch}

`MODEL / ARGUED` On the symmetric same-side waist routes take $0<\epsilon\le\pi/8$ and $\beta=\arctan((1+\sqrt2)\tan\epsilon)$. The one-turn and two-turn leg angles are $(\epsilon+\beta,\epsilon+\beta)$ and $(\epsilon,2\beta,\epsilon)$, both of total angular length $L=2(\epsilon+\beta)$. Travel at a common constant speed with no dwell at the corners. Normalize the duration to one and put the nominal shutter halfway between the first corners at $\epsilon/L$ and $1/2$. Its distance to either corner is $\delta_*=\beta/(2L)$. Each copy may move the shutter by at most $\delta$ using any strictly increasing clock that fixes the endpoints. [Full-trajectory retiming bounds on the same routes](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

Close the path before the shutter by its short geodesic, using $1$ as the reference in a common spin frame. For $\delta<\delta_*$, the one-turn prefix stays on the first leg and has identity spin. The two-turn prefix has entered the middle leg and its spin is $(1+ti)/\sqrt{1+t^2}$. If it has traversed middle-leg angle $v$, the ratio of the radial and scalar components of the two-leg spin product gives $t=\tan(\epsilon/2)\tan(v/2)$. Each two-turn copy therefore has

$$
t\ge t_*=\tan(\epsilon/2)\tan\bigl(L(\delta_*-\delta)/2\bigr)>0.
$$

At displacement $\delta_*$ the two-turn shutter can land on its first corner and the one-turn shutter can stay on its first leg. Both prefixes can then give the identity spin.

Make each record from two copies of the same route. They share a positive ordinate $\gamma$ with mass $m_\gamma/[\lambda_1(\gamma^2+1/4)]$, weighted by analytic multiplicity $m_\gamma$, where $\lambda_1$ is the first Li coefficient. The two conjugate halves have equal mass, so the positive side contributes half of the frozen sum $2\lambda_1$. Put $Z=200/(\gamma^2+1/4)$, $X=Z-\mathbb E Z$ and $V=\operatorname{Var}Z>0$. Independently of this preparation and of each other, draw a fair switch $B\in\{0,1\}$ and a fair sign $S\in\{-1,1\}$. On copy $\ell$ use address $2$ with probability $p_\ell+BSA X$ and address $0$ otherwise, with common gain $A>0$. The probabilities must be valid for either sign. First draw the full vector consisting of the ordinate, both baselines and both retimings, allowing dependence across copies. Conditional on this entire vector, $(B,S)$ remains uniform on its four settings. Conditional on these controls, the two copies draw their addresses and clicks independently of one another. Keep only $B$ and the click count $K$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Frozen sum identity for the first Li mass](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum)

At slope $t$ the squared overlaps for addresses $0,2$ are $1/(1+t^2)$ and $(1-t)^2/[4(1+t^2)]$. With click response $H(u)=8(1-u)(1+4u)/15$, call the two responses $a(t)$ and $a(t)+s(t)$. The allowed slopes are below $1/2$. On this range $s(t)$ stays positive and decreases strictly from $s(0)=4/5$. Each click has mean $a(t_\ell)+s(t_\ell)(p_\ell+BSA X)$ given the controls. Multiply the two means, average over $S$, and subtract the switch settings. The baseline double-click rate and the linear terms cancel, giving

$$
C=\Pr(K=2\mid B=1)-\Pr(K=2\mid B=0)
=A^2\mathbb E[s(t_1)s(t_2)X^2].
$$

The expected count is the same in both settings, so their three cell probabilities differ by $(C,-2C,C)$. The score $(2B-1)(1/2-\mathbf 1_{\{K=1\}})$ has range length one and expectation $C$. Thus for independently fitted retimings and baselines the total variation of the two $(B,K)$ laws is at least $A^2V[s(0)^2-s(t_*)^2]$. For $A=1/40$ the coefficient in the double-click contrast is $1/1600$. At $\delta_*$ the two routes can use identity prefixes and identical baselines, making the entire joint law agree. This gives the sharp shutter displacement threshold.

`NUM` At $\tan\epsilon=1/3$, $\delta=4/25$ and $A=1/40$, the attainable slope interval has endpoints about $0.00154266,0.05545826$. Enclosures for the first eight positive ordinates give a lower bound on the full-spectrum variance and a tagged total variation greater than $1.68\times10^{-8}$. [Ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) If the two reported joint laws themselves have total variation errors at most $\eta_1,\eta_2$, subtract $\eta_1+\eta_2$ from the guaranteed gap. This report error budget is separate from the shutter displacement budget.

`ARGUED / NUM` Erasing $B$ permits an exact collision. Use baseline $1/2$ on the one-turn route. On the two-turn route both copies share slope $l=1/500$ or $h=1/20$, with probability $w$ for the latter, independently of the ordinate. Write $\bar a=(1-w)a(l)+wa(h)$ and $\bar s=(1-w)s(l)+ws(h)$ for the baseline and increment of the mixed response. The fixed address baseline $p(w)=(2/5-\bar a)/\bar s\in(0.50,0.51)$ keeps the mean per click at $2/5$. After erasing the switch, the two-turn minus one-turn double-click rate is

$$
\begin{aligned}
D(w)={}&w(1-w)\bigl[a(h)-a(l)+(s(h)-s(l))p(w)\bigr]^2\\
&-\tfrac12 A^2 V\bigl[s(0)^2-(1-w)s(l)^2-ws(h)^2\bigr].
\end{aligned}
$$

The variance lower bound gives $D(0)<0$. Since $0<Z<1$, the upper bound $V\le1/4$ gives $D(1/2)>0$. Continuity gives an exact collision for the full Li law. Equal means and double-click rates fix all three count probabilities. A separate projection of the terminal spin onto the one-turn spin line still gives a share difference greater than $0.00163386$. [Shutter geometry, switch contrast and exact collision calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346185181)

### An enclosure for the best waist design {#ou-body-intrinsic-waist-global-enclosure}

`ARGUED` For the curvature-calibrated analyzer, the supremum of the leading Cayley coefficient over the fully multiplicative near-waist equal-time designs lies in $(0.02032502,0.02032510)$. The strict feasible lower bound uses the angular middle leg. Normalize the shorter outer normal length to one, and call the longer one $c\ge1$ and the middle one $b>0$. Put $x=\cos\theta$, $s=\sin\theta$ with $x,s\ge0$, and write $h=1/\sqrt2$, $R=h-1/2$, and $e=R/h$. Up to reflections and exchanging outer legs, the two meridian sign choices give the same three-leg length
$$
T=h\sqrt{x^2+e^2s^2}+Rb+ch\sqrt{s^2+e^2x^2},
$$
with displacement magnitudes
$$
(M,U)=
\begin{cases}
\bigl(h(x+cs),R\sqrt{b^2+(cx-s)^2}\bigr),\quad &\text{aligned},\\
\bigl(h|x-cs|,R\sqrt{b^2+(cx+s)^2}\bigr),\quad &\text{opposite}.
\end{cases}
$$
The maximal competing one-join length in the tangent limit is $M+U$ for $M\ge U$ and $\sqrt{2(M^2+U^2)}$ for $M\le U$. The lower end of its range is $\sqrt{M^2+U^2}$. These length conditions follow from the common-angle calculation above, and a strict bracket lifts to the intrinsic geodesic configurations.

The coefficient to enclose is $bc/[8(1+b^2+c^2)^{3/2}]$. Outside $1\le c\le2$ and $1/2\le b\le2$, maximizing analytically over the other length gives the upper bound $(2/5)/(12\sqrt3)$. Within this box the aligned case has $M>U$ because $x+cs\ge1$ and $U\le\sqrt8R<h$. Write $D=\sqrt{x^2+e^2s^2}+c\sqrt{s^2+e^2x^2}-x-cs$. The feasibility inequality has the equivalent upper cap
$$
b\le\frac{e(cx-s)^2}{2D}-\frac{D}{2e}.
$$
Indeed $D>0$ and squaring $D+eb\le e\sqrt{b^2+(cx-s)^2}$ gives the cap. Rationalizing the two differences in $D$ gives $D\ge e^2/2$. For fixed $c$, the coefficient increases in $b$ until $\sqrt{(1+c^2)/2}$, so the minimum of that value, the cap and the upper box edge is enough to bound this case.

Bisect the longest interval in the $c,s$ box for the aligned case and in the $c,s,b$ box for the opposite case. Discard cells above the length limit or below the target coefficient. Use exact dyadic interval arithmetic with outward square roots. In cells where the aligned cap controls, a centered estimate uses the first partial derivatives in $c,s$. The replay verifies the upper bound with 8,637 aligned cells and 5,131 opposite cells. The meridian middle leg already has a smaller bound.

For the lower witness take $c=8063/5000$, $b=98583/100000$, and $\tan(\theta/2)=201/1000$ with aligned signs. The replay verifies $M>U$ and $\sqrt{M^2+U^2}<T<M+U$ with outward bounds. Its coefficient exceeds $0.02032502$. Run `python3 books/omega-unification/replay/intrinsic-waist-design.py` from the repository root to reproduce the bounds.

### The unique maximizing waist shape {#ou-body-intrinsic-waist-maximizing-shape}

`ARGUED` Up to the reflections, exchange and scale used above, the unique maximizing limiting shape has aligned meridian signs and saturates $T=M+U$. Its normalized parameters satisfy
$$
\begin{aligned}
1.612565231464&<c_*<1.612565231467,\\
0.386359355248&<s_*<0.386359355251,\\
0.98579857042&<b_*<0.98579857045 .
\end{aligned}
$$
The optimal coefficient lies in $(0.02032509493820270,0.02032509493820285)$.

To localize the optimum, rerun the upper-bound search against the strict feasible lower bound $0.02032502$. In the aligned search keep the rectangle $[1.605,1.620]\times[0.380,0.394]$ in $(c,s)$. The replay excludes every aligned cell outside it and every opposite-sign cell. Inside the rectangle, the length cap $b_{\max}(c,s)$ lies strictly between $1/2$ and $\min(2,\sqrt{(1+c^2)/2})$. Hence the coefficient is still strictly increasing in $b$ when it reaches the cap. Write $F(c,s)$ for the coefficient evaluated there.

Outward interval differentiation on a $24\times24$ subdivision bounds the negative Hessian of $F$ below by $0.0056 I$. The replay takes the rational center $q=(1.612565231465483,0.386359355249521)$ and radius $r=2\times10^{-12}$. The ball lies inside the rectangle, and $2\|\nabla F(q)\|<0.0056r$. Strong concavity then gives $F(q+v)<F(q)$ for $\|v\|=r$, so the ball contains an interior stationary point. Strict concavity makes it the unique maximizer on the whole rectangle. The same curvature bound places it within $\|\nabla F(q)\|/0.0056$ of $q$ and bounds the increase in coefficient by $\|\nabla F(q)\|^2/(2\cdot0.0056)$.

At the cap, $M,U>0$ and $\sqrt{M^2+U^2}<M+U$. With all other parameters held fixed, a sufficiently small reduction of $b_*$ gives $\sqrt{M^2+U^2}<T<M+U$. The resulting strict designs lift to intrinsic equal-time geodesic comparisons and their coefficients approach the boundary value. Thus the stationary point gives the supremum for the intrinsic families as well as the unique maximizing shape of the closed limiting problem.

### The finite-scale length cap for the optimal tilt {#ou-body-intrinsic-waist-finite-cap}

`ARGUED` Fix the normalized tilt $c_*,s_*$ and use the exact tilted three-leg vertices above with normal angles $\epsilon,b\epsilon,c_*\epsilon$. For sufficiently small positive $\epsilon$, the local equal-length threshold is
$$
b_\epsilon=b_*-\nu\epsilon^2+O(\epsilon^4),\qquad
0.65338161<\nu<0.65338162 .
$$
Here $b_*$ is the tangent length cap from the unique maximizing shape. At $b=b_\epsilon$ a one-join route matches the three-leg length. Nearby lower values admit strict brackets, and nearby upper values give no matching intrinsic one-join route.

Write $c=c_*$, $s=s_*$, $x=\sqrt{1-s^2}$, $a=x$, $d=cs$, $A=s$, $D=cx$, and $k=\sqrt{b^2+(D-A)^2}$. The endpoint latitudes are $a\epsilon+O(\epsilon^3)$ and $-d\epsilon+O(\epsilon^3)$. Their imaginary unit directions subtend $k\epsilon+\ell_3\epsilon^3+O(\epsilon^5)$, where
$$
\ell_3=\frac{(D-A)(c^3xs^2-sx^2)/3-b^2(A^2+AD+D^2)/6}{k}.
$$
Indeed the two outer azimuths along their angular sections are $\arctan(s\tan\epsilon)$ and $\arctan(x\tan(c\epsilon))$. The cosine of their resulting angular displacement equals the cosine of the difference of these azimuths plus their cosine product times $\cos(b\epsilon)-1$. Expanding the endpoint latitudes $\arcsin(x\sin\epsilon)$ and $-\arcsin(s\sin(c\epsilon))$ gives the meridional length coefficient $m_3=-h(xs^2+s x^2c^3)/6$.

Since $M>U$, the two tangent maximizers have a whole angular leg and a meridian leg, in either order. The scaled corner of any candidate of comparable length stays bounded. Any sequence of corners approaching the tangent maximum must therefore approach one of these two maximizers. Near each maximizer, the implicit function theorem for the two right-join equations leaves a smooth curve of scaled corners. The free coordinate is the component perpendicular to the angular great circle of the endpoints. The derivative of the angular-law equation in the in-plane angular corner coordinate is nonzero because $k>0$. The meridional equation is independent because the two metrics have distinct meridional-to-angular ratios and $a+d>0$. Reflection across the section makes the length even in the free coordinate. At zero scale its length has a strictly negative second derivative there, since the length is increasing as the angular leg approaches $U$ and the angular leg has a strict quadratic maximum at $U$. Thus each local maximum stays in the section for small positive scale.

Consider the branch with final angular leg in the tangent limit. Use longitude zero for the left endpoint. Write the latitude of the corner as the final latitude plus $v\epsilon^3$ and its longitude as $w\epsilon^3$, to cubic order. The actual and normal latitude Christoffel symbols in the angular direction are $R\lambda/h+O(\lambda^3)$ and $\lambda+O(\lambda^3)$, respectively. The cubic corner corrections satisfy
$$
h^2(a+d)\left(-v-\frac{R}{h}\frac{dk^2}{2}\right)-R^2kw=0,
\qquad
(a+d)\left(-v-\frac{dk^2}{2}\right)-kw=0 .
$$
These follow by taking the two inner products of geodesic logarithms at the corner to order $\epsilon^4$. In particular $v=-Rdk^2/[2(h+R)]$ and $w=-h(a+d)dk/[2(h+R)]$. The first leg's cubic contribution is $m_3-hv$. The second contributes $R(\ell_3-w)-hd^2k/2$, using the expansion of the angular radius $h\cos\lambda-1/2$. Reversing the route exchanges the endpoint magnitudes $a$ and $d$. The cubic coefficient on branch $t\in\{a,d\}$ is therefore
$$
J_3(t)=m_3+R\ell_3-\frac{ht^2k}{2}
       +\frac{hRt k(k+a+d)}{2(h+R)}.
$$

For the three-leg route the middle leg is an exact waist geodesic, with zero cubic term. For an outer normal angular parameter $z$, the latitude and azimuth are $\arcsin(p\sin z)$ and $\arctan(q\tan z)$ with $p^2+q^2=1$. Expanding the speed in the actual metric gives the cubic length coefficient $p^2q^2(2R^2-Rh-h^2)/(6\sqrt{h^2p^2+R^2q^2})$. It is also the cubic coefficient of the intrinsic distance. In local latitude and longitude coordinates the metric has no linear term at the waist. The two paths agree to first order, and the cross term from a cubic change of path with fixed endpoints integrates to zero against the constant leading velocity. Summing the outer contributions gives
$$
T_3=\frac{x^2s^2(2R^2-Rh-h^2)}6
\left(\frac1{\sqrt{h^2x^2+R^2s^2}}+
\frac{c^3}{\sqrt{h^2s^2+R^2x^2}}\right).
$$

At $b=b_*$ the replay encloses $J_3(a)-T_3$ in $(-0.179629,-0.179627)$ and $J_3(d)-T_3$ in $(-0.045054,-0.045053)$. Both branches are shorter than the three-leg route, and the $d$ branch has the larger length. Reflection of latitude and signed longitude under $\epsilon\mapsto-\epsilon$ makes the scaled lengths even analytic functions. The length gap divided by $\epsilon$ has leading derivative $R(b_*/k-1)<0$ in $b$. The implicit function theorem now gives the displayed threshold with $\nu=(T_3-J_3(d))/[R(1-b_*/k)]$. An interior angular setting with smaller tangent length stays below the three-leg sum. Together with the smooth local maximum, this gives the stated bracketing and the exact match at the threshold. At a large RH zero the same result applies after Cayley calibration, since the positive scale still satisfies $\epsilon^2\sim1/[4(1+b_*^2+c_*^2)\gamma^2]$.

### The next Cayley term in the normal transport readout {#ou-body-intrinsic-waist-cayley-correction}

`ARGUED` For the angular-middle equal-time designs above, the maximum normal-sphere transverse readout at the Cayley overlap of a large positive RH ordinate satisfies
$$
\chi_{\max}(\gamma)=C_*\gamma^{-2}-B_*\gamma^{-4}+O(\gamma^{-6}),
\qquad
0.00291316702<B_*<0.00291316703 .
$$
The leading coefficient $C_*$ agrees with the curvature-calibrated leading coefficient. Here the measured transport is the exact spherical transport of the vertex normals. The vertices and travel times still arise from the intrinsic body geodesics. [Spherical transverse analyzer](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

Set $S=1+b_*^2+c_*^2$ and $P=1+b_*^4+c_*^4$. At $c_*,s_*$ the finite-scale length cap gives $b=b_*-\nu\epsilon^2+O(\epsilon^4)$, and the clock is
$$
-\log(\cos\epsilon\cos(b\epsilon)\cos(c_*\epsilon))
=\tfrac12 S\epsilon^2+(P/12-b_*\nu)\epsilon^4+O(\epsilon^6).
$$
The Cayley overlap gives clock $\gamma^{-2}/8-\gamma^{-4}/64+O(\gamma^{-6})$. The determinant of the four normals has absolute value $\sin\epsilon\sin(b\epsilon)\sin(c_*\epsilon)$, and the angular endpoint separation has sine $1/\sqrt{4\gamma^2+1}$. Dividing that determinant by twice this sine and substituting the clock gives
$$
C_*=\frac{b_*c_*}{8S^{3/2}},\qquad
B_*=C_*\left(\frac5{48}+\frac{P}{16S^2}
          +\frac{\nu(S-3b_*^2)}{4b_*S^2}\right).
$$
The last term accounts for the intrinsic equal-time constraint. Its contribution to $B_*$ lies in $(0.00026691279,0.00026691281)$ by the same interval replay.

To see why reoptimizing the shape leaves these two coefficients intact, normalize the three normal angles by their Euclidean norm. These ratios and the angular orientation belong to a compact set, allowing vanishing leg ratios at its boundary. The exact product clock sends the norm to zero uniformly, and the normalized readout converges uniformly to the leading coefficient. Any sequence of intrinsic matches with nonzero limiting coefficients has a tangent match after passing to a subsequence. Indeed the scaled corner stays bounded and the exact right-join and length equations reduce to their tangent equations. Thus the unique limiting optimum forces every maximizing sequence to approach $(c_*,s_*,b_*)$. Nearby, the same implicit functions give a smooth finite length cap at fixed $\gamma^{-2}$, with the same longer branch. The exact readout increases in $b$ up to the cap by continuity of its strict leading derivative. On the cap the scaled readout is a smooth perturbation of $F(c,s)$ with parameter $\gamma^{-2}$. Its critical point moves by $O(\gamma^{-2})$ by the invertible Hessian of $F$, and strict concavity persists locally. Because the first derivatives of $F$ vanish at $(c_*,s_*)$, this displacement changes the scaled readout only by $O(\gamma^{-4})$.

The one-join normal transport readout vanishes exactly. With additive error bounded by $\eta$ on each of two readings, deterministic separation therefore holds exactly when $\eta<\chi_{\max}(\gamma)/2$ for the maximizing pair. At equality the readings can coincide at their midpoint.

### Actual and normal transport separate at the next order {#ou-body-intrinsic-waist-actual-quartic}

`ARGUED` Use the exact finite-scale equal-time pair at the fixed tilt $c_*,s_*$ and the Cayley overlap of a large positive RH ordinate. At the waist vertex $B$, register the unit analyzer along the inverse-curvature axis of the limiting endpoint displacement. In the meridian and two angular coordinates this axis is
$$
u=\frac{(-x-c_*s_*,\ b_*,\ c_*x-s_*)}{\sqrt{1+b_*^2+c_*^2}},\qquad x=\sqrt{1-s_*^2}.
$$
Carry that axis and the oriented transverse frame from $B$ to $A$ along the intrinsic edge. Compare the two transported frames after returning along the same direct geodesic from $D$ to $A$. Their absolute antisymmetric readout difference satisfies
$$
\Delta_{\mathrm{body}}(\gamma)=C_*\gamma^{-2}-B_{\mathrm{body}}\gamma^{-4}+O(\gamma^{-6}),
\qquad 0.0013631012<B_{\mathrm{body}}<0.0013631017 .
$$
In this registration the one-join loop itself has a nonzero quartic readout with signed coefficient in $(0.0026087133,0.0026087136)$. The corresponding normal loop has zero transverse readout. The leading separation agrees in the two instruments, and at order $\gamma^{-4}$ the normal instrument has a larger loss by a coefficient in $(0.0015500653,0.0015500660)$.

For the calculation, represent an actual tangent by its meridian coordinate $m$ and its angular vector $v$ in the unit-sphere tangent at the registered angular direction $n$. Both components use physical orthonormal lengths. For an edge with angular endpoints $n_0,n_1$, the angular great circle gives a totally geodesic meridian section. The perpendicular angular direction is parallel along that section. Its two in-plane frame vectors have connection rotation angle $\phi=\int\sin\lambda\,dr$, where $r$ is signed angular arclength along the unit great circle. Let $p_0,p_1$ be the initial and final angular headings, consistently oriented with $r$, and $H$ be the ordinary spherical short-arc transfer. The actual edge sends
$$
(m,v)\longmapsto
\bigl(m\cos\phi-(v\cdot p_0)\sin\phi,\
      Hv+p_1[m\sin\phi+(v\cdot p_0)(\cos\phi-1)]\bigr).
$$
For example, with $\xi=n_0\times n_1$ the spherical transfer is $Hv=v+\xi\times v+\xi\times(\xi\times v)/(1+n_0\cdot n_1)$. These expressions identify all transfers in a common ambient angular space.

Write the endpoint latitudes as $\lambda_i=\epsilon l_i+\epsilon^3 j_i+O(\epsilon^5)$ and signed angular displacement as $k\epsilon+k_3\epsilon^3+O(\epsilon^5)$. Put $\bar l=(l_0+l_1)/2$ and $\bar j=(j_0+j_1)/2$. The coefficient of $\epsilon^2$ in $\phi$ is $k\bar l$ and the coefficient of $\epsilon^4$ is
$$
k\bar j+k_3\bar l+\frac{R}{12h}k^3\bar l
  +\frac{h}{6R}k(l_1-l_0)^2\bar l
  -\frac{k}{24}(l_0^3+l_0^2l_1+l_0l_1^2+l_1^3).
$$
To obtain it, parameterize the short geodesic affinely on $[0,1]$ with leading latitude $l(t)=l_0+(l_1-l_0)t$ and leading angular velocity $k$. The cubic corrections with zero endpoint values have second derivatives $-Rk^2l(t)/h$ in latitude and $2hk(l_1-l_0)l(t)/R$ in angular arclength, by the geodesic equation. Integrating $\sin\lambda\,dr$ gives the formula. It includes the edge from $A$ to the one-join corner, whose angular displacement starts at cubic order.

The replay inserts the cubic endpoint and corner expansions, including $b=b_*-\nu\epsilon^2+O(\epsilon^4)$, and composes the edge transfers through degree four. It reads the antisymmetric part in the registered waist frame and substitutes the Cayley clock expansion. Simultaneous reversal of latitude and both angular coordinates fixes the waist vertex and acts there as minus the identity. It conjugates the loops at opposite signs of $\epsilon$, so the registered matrices are even in $\epsilon$. This gives the stated remainder after clock substitution. Run `python3 books/omega-unification/replay/intrinsic-waist-holonomy.py` from the repository root to reproduce the interval bounds.

### Sharp loss under a common analyzer axis error {#ou-body-intrinsic-waist-analyzer-cone}

`ARGUED` On the same intrinsic equal-time pair, let $V(\gamma)$ be the antisymmetric rotation vector of the difference between the one-join and two-join loops in the waist frame. The calibrated signed gap is $u\cdot V(\gamma)>0$ for sufficiently large $\gamma$. Suppose both route readings use one common unit axis within an angle $\alpha\in[0,\pi/2]$ of $u$. The smallest possible absolute gap is exactly
$$
\max\bigl(0,(u\cdot V)\cos\alpha-\|V-(u\cdot V)u\|\sin\alpha\bigr).
$$
Indeed the adverse transverse component of the axis points opposite the transverse part of $V$. As the tilt varies from zero to $\alpha$, the signed gap varies continuously from $u\cdot V$ down to the displayed value before truncation. With additive error at most $\eta$ on each report, certain separation holds exactly when twice $\eta$ is smaller than this gap.

Write $a=x$, $d=c_*s_*$, $A=s_*$, $D=c_*x$, and $S=1+b_*^2+c_*^2$. In the meridian and two angular waist directions the vector term is
$$
V(\gamma)=\gamma^{-2}W+O(\gamma^{-4}),\qquad
W=-\frac{(b_*(D+A),\ aA+2dA-dD,\ 2b_*d)}{8S}.
$$
For the two-join loop the leading oriented area is half the sum of the crosses of the consecutive vertex positions $C,D$ and $D,A$, taking $B$ as origin. For the one-join loop the tangent corner is $(-hd,0,RA)$, and its triangle area is half the cross of the corner and endpoint displacements from $A$. Applying the waist curvature operator and the scale $\epsilon^2\sim\gamma^{-2}/(4S)$ to their difference gives $W$. Its projection onto $u$ is $C_*$, and the interval replay gives
$$
0.05718985109<P_\perp<0.05718985112,\qquad
P_\perp=\|W-C_*u\| .
$$

At the critical calibration scale $\alpha=\kappa\gamma^{-2}$ with fixed $\kappa\ge0$, the guaranteed gap is
$$
C_*\gamma^{-2}-(B_{\mathrm{body}}+\kappa P_\perp)\gamma^{-4}+O(\gamma^{-6}).
$$
Relative to the ideal normal readout, the actual readout retains its fourth-order advantage exactly when $\kappa<(B_*-B_{\mathrm{body}})/P_\perp$ at this order. The crossover is in $(0.02710385,0.02710387)$. This quantifies the resolution lost when the common linear readout axis is perturbed.

The [obstruction to tilted joins away from the waist](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-nonwaist-obstruction) also applies to families approaching the tip.

### How many pairs of settings reveal motion at a hidden height? {#ou-waist-indivisible-height-pairs}

`MODEL` Each pair of exposures shares one unreported height. The two clicks are independent given the height and both gate addresses. The marginal click rates are fixed for each direction, so a double-click probability gap equals a covariance gap. Divide each covariance by the corresponding covariance on the plateau route with certain address retention. The moving route then gives the target $\rho T_{ij}$, and the plateau route can give $\mathbb E(a_i b_j)$. Each height admits just one set of factors in $[0,1]$. Write $u=t^2/(1+t^2)$, $\mu=\mathbb E u$ and $\nu=\mathbb E u^2$. [Hidden heights and paired-click covariances](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

`ARGUED / NUM` Use the 380 equiprobable heights in $500<\gamma\le1000$ and set $\rho=1-500^{-3}$. Four preset direction pairs are necessary and sufficient with strictly matched clocks, and also with the earliest midpoint reading at each height within a timing budget of one quarter of the full duration. Any three distinct edges between start and midpoint directions form a forest. Assign a root factor of one in each tree and divide the target $T_{ij}$ by the parent factor to obtain each child factor. Since $1-13\mu\le T_{ij}\le1$ and the depth is at most three, rescaling all factors by $\sqrt\rho$ puts them in $[0,1]$. Both timing conventions satisfy $\rho\le(1-13\mu)^6$. The same factors at every height reproduce the three targets exactly.

Choose $1,i$ at both exposures to close a four-edge cycle. Its diagonal targets are $A=\rho(1-48\mu/7+136\nu/21)$ and its off-diagonal targets are $B=\rho(1-8\nu/3)$. If both off-diagonal means must be at least $1-D$, with $0\le D\le p_1$ for the two smallest height masses $p_1\le p_2$, the average of the two diagonal means is at least

$$
L(D)=1-\frac{D}{1+\sqrt{1-D/p_1}}-\frac{D}{1+\sqrt{1-D/p_2}}.
$$

`ARGUED` At a height with off-diagonal products $s_h,t_h$, the two diagonal products also multiply to $s_ht_h$, so their mean is at least $\sqrt{s_ht_h}$. The square root is concave in each deficit separately, so each total deficit $D$ can be concentrated on a single height. Placing both on the same height gives a diagonal mean of at least $1-D$. At separate heights the loss from a height of mass $p$ is $D/(1+\sqrt{1-D/p})$, which grows as $p$ decreases. Use the two smallest masses and split each product into two equal square-root factors to attain $L(D)$ on both diagonals. For equal masses, reduce one start factor and the opposite midpoint factor at each of these heights to $1-z$, using opposite choices at the two heights and factors of one elsewhere. With $z=8-\sqrt{64-380[7(1-A)+(1-B)]}$, both diagonals are $A'=1-2z/380$ and both off-diagonals are $B'=1-(2z-z^2)/380$. The reference covariances are $7/300$ and $-1/300$, respectively, giving the same raw double-click error $d=7(A'-A)/300=(B-B')/300$ in all four cells. Any improvement would require both off-diagonals above $B'$ and both diagonals below $A'$, whereas raising the off-diagonal means raises the diagonal lower bound. `NUM` The sharp errors with matched clocks and with the quarter-duration budget are about $7.60377827\times10^{-15}$ and $6.36086378\times10^{-16}$, respectively, and both are strictly positive. Weighting by $1+\tfrac12\cos(\gamma\log 2)$ still gives a four-cell bound controlled by the two smallest masses. The referenced calculations give the weighted errors and the timing budgets at which exact matching becomes possible. [Sharp bound for four equally weighted cells](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347204901) · [Four cells with unequal masses](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347427900) · [Timing thresholds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347609383)

`ARGUED` Matching all 144 cells brings in the eleventh smallest mass. Fix a table of positive masses $p_1\le\cdots\le p_N$ at $N\ge12$ indivisible heights, with sum $P_0\le1/2$ over the first eleven. As the arc shrinks with $\nu/\mu\le1/10$, the least redraw rate $1-\rho$ has order $\sqrt{\mu p_{11}}$. Let $P$ project onto the orthogonal complement of the all-ones vector. On this eleven-dimensional space the gate coefficients before retention satisfy $\sigma_{\min}(PTP)>\mu$. In the basis $e_i-e_{12}$ the two shifted determinants of the symmetric compression $PTP/\mu$ at spectral levels $\pm1$ have strictly negative Bernstein coefficients on $0\le\nu/\mu\le1/10$. At parameter zero both shifts have three negative eigenvalues. For retention $0<\rho\le1$, the moving route has compression $\rho PTP$ with smallest singular value $\rho\,\sigma_{\min}(PTP)>\rho\mu$. At $\rho=0$ the compression is zero and its smallest singular value is zero. Set $\epsilon=1-\rho$ and $\delta=\epsilon+8\nu/3$. A control cell for each direction bounds the means of the retention deficits $x_i=1-a_i$ and $y_j=1-b_j$ by $\delta$. The ten least massive heights contribute a matrix of rank at most ten. Each remaining height has mass at least $p_{11}$, so $\sum_{h>10}p_hx_i(h)y_j(h)\le\delta^2/p_{11}$. The remainder has operator norm at most $12\delta^2/p_{11}$ and must account for the eleventh singular direction. Thus $\delta\ge\sqrt{\rho\mu p_{11}/12}$. For the upper bound, use eleven low-mass heights to adjust eleven start directions separately, and use the remaining mass to complete the midpoint means. For sufficiently small $\mu$ this construction needs a redraw rate of at most $4\sqrt{39P_0\mu}$. [Rank bound and construction for unequal masses](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346761944)

`ARGUED` Now use the equiprobable zero ordinates in $H<\gamma\le2H$, with matched clocks and redraw rate $H^{-3}$. Allow separate calibration at each zero index, reset independently for every pair and keep both click bits. Then $N\asymp H\log H$ and $\mu\asymp H^{-4}$. Number the directions from zero and set $S=\{4,7,9,10\}$. Compare the sixteen cells in $S\times S$ and the eight controls $(i,5),(5,i)$ for $i\in S$. If $d$ is the largest raw probability gap in these cells, the controls bound each relevant mean deficit by $H^{-3}+400d$. The quadratic form on the four-direction eigenvector gives $4\rho s\le (288673920/115843)d+8N(H^{-3}+400d)^2$, where $s\asymp\mu$ is its gate-coefficient eigenvalue. Thus at least one cell has a raw probability gap of $\Omega(H^{-4})$. Estimating the rate for each setting controls both errors by $\alpha$. In the other direction, take an admissible plateau preparation with direction-independent retention. The four outcome probabilities each change by at most $(7/300)\,13\mu$ relative to the moving preparation, and each plateau probability exceeds $1/12$. Relative entropy is bounded by the $\chi^2$ divergence, so each paired record contributes at most $48(91\mu/300)^2$. Even with settings chosen from past observations this gives a lower bound of $\Omega(H^8\log(1/\alpha))$. Together the bounds give $\Theta(H^8\log(1/\alpha))$ paired samples for $0<\alpha\le1/4$. Here $H$ is the lower end of the sampled zero window. The same power in G.6 comes from integer initial-state height, a fixed frequency band and a click count. [Sample bound for hidden zero ordinates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346946748) · [Fixed-band experiment in G.6](appendix-a-rational-orthogonal-gates.md#sec-ou-rational-orthogonal-gates)

### What do triangle ports reveal when the two exposures have no order? {#ou-waist-unordered-triangle-ports}

`MODEL` Use the oriented doubled-angle readings of the orthogonal terminal lines. Classical RH puts the zero phases on the unit circle. Each fit selects one of the first two positive ordinates $\gamma_j$ and uses the same height, mounting and route word $w\in\{0,1\}^3$ for both exposures. The three transport ports $6,10,15$ choose their route bits independently. Read the phases in a common handed frame and divide by the exact labeled reference $A_4$ to cancel the mounting. Since $6\cdot10=4\cdot15$, the predictions in turns are

$$
P_j(w,s)=(\alpha_j,\beta_j,\alpha_j+\beta_j+s)+w/2\pmod 1,
\qquad
\alpha_j=\gamma_j\log(3/2)/\pi,\quad \beta_j=\gamma_j\log(5/2)/\pi,
$$

where $s=0,\delta$ adds the known shift $\delta$ only at port $15$ in the second exposure. The report keeps two triples with multiplicities and erases the port labels and exposure order. The three ports are the edges of the triangle on $2,3,5$. Switching a vertex flips its two incident bits. These flips generate all even changes, so parity distinguishes the two switching classes. The four-port comparison in G.12.1 keeps the outer port groups and specifies the XOR of the two control bits. [@thm-ou-ch03-imported-rh] · [Calibration of the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Four ports with retained groups](appendix-g-waist-spin-calibration.md#ou-waist-calibrated-unordered-products)

`ARGUED` Match the exposures of two predictions, then match the three phases within each pair of exposures. Minimize the largest shortest-circle distance over these matchings. Let $D(\delta)$ be the least such distance among the 64 opposite-parity pairs of height and word predictions. A common report at per-phase error $\varepsilon$ puts the predictions within $2\varepsilon$ of one another. Conversely, taking a short-arc midpoint for each matched pair gives a common report at $\varepsilon=D(\delta)/2$. Errors below this half-width determine parity, and equality already permits a collision.

`NUM` Put $C=5/2+\alpha_1-\beta_1$. At fixed $\delta$, connect phases whose circular distance is strictly below $C$. A candidate pair has distance below $C$ exactly when one exposure bijection gives two triple graphs that both satisfy Hall's condition for a perfect matching. Write $x$ for a difference of two unshifted readings reduced to $[0,1)$. An edge can change only at $x+m\delta=k\pm C$ with $m\in\{-1,0,1\}$ and $-2\le k\le2$. For the edges that vary with $\delta$, rational intervals order 46 boundary points, including 0 and 1. Testing all 64 opposite-parity pairs at every boundary point and at the midpoints of the 45 intervening open intervals gives $D(\delta)<C$ precisely outside $[C+1/2,\beta_2-2\alpha_1-3/2]$. Throughout this closed interval, at the first ordinate, cross-match the exposures of $110$ and $001$. In the port order $6,10,15$ for $110$, match its first exposure to $15,6,10$ of the second exposure of $001$, and its second exposure to $10,15,6$ of the first. Both matchings have maximum distance $C$, so their midpoints give a collision at the threshold. The shift $5/6$ lies in the interval and attains the optimal half-width $C/2\approx0.100840866$ turn. A shift of $1/3$ gives $(\beta_2-6)/2\approx0.065690274$ turn, below the single-exposure half-width $(\beta_2-\alpha_1-\beta_1)/2\approx0.092253301$. At a half-turn shift, $000$ and $001$ exchange the two exposures and coincide at zero error. [Two-level matching, rational intervals and collision construction](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7374654310)

### Delayed coherent readouts on two ports {#ou-waist-delayed-coherent-ports}

`MODEL / ARGUED` Align the ordered endpoints of a one-turn route on the waist sphere with angular lengths $(3\pi/8,3\pi/8)$ and a same-side two-turn route with lengths $(\pi/8,\pi/2,\pi/8)$. Both routes have total angular length $3\pi/4$. In the ultrastatic product spacetime, they depart together at the same constant subluminal speed and have equal coordinate and proper durations. Close them along the common short geodesic and take their positive spin half-angles $\alpha_1,\alpha_2$ in the common oriented spin plane. With $c=\sin(\pi/8)$, the ratios of spinor components give $\tan\alpha_1=(1-c)/(1+c)$ and $\tan\alpha_2=c$, both in the first quadrant. Write $\delta=\alpha_1-\alpha_2>0$. [Waist spin comparison](appendix-a-actual-normal-frame-dynamics.md#thm-ou-waist-spin-angle-order)

The two labelled ports share a frequency origin and the carrier $Z(t)=\frac18\sum_{0<\gamma\le46}e^{it\gamma/46}$, with equal weights per zero copy. The critical-line theorem [@thm-ou-ch03-imported-rh] supplies the real parts, and the enclosures and count specify the eight ordinates. Write $A(t)=|Z(t)|$. The cosine transform of the complete ordered difference law of $\gamma/46$, including coincident draws, gives $A(t)^2$. [Finite autocorrelation identity](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq) · [Eight ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [Count through height 46](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)

At lag $t\in[-1,1]$, port $j$ acquires at time $t+j-1$, with a known delay of one time unit between the ports. For $\sigma_1=1,\sigma_2=-1$, the ideal reading is

$$
Z(t)\exp\bigl(i[2\alpha_j t+\chi(t+j-1)+\phi_j+\sigma_j v(t)/2]\bigr).
$$

The second route assignment interchanges $\alpha_1,\alpha_2$. Each assignment may fit its own constant offsets $\phi_j$, real reference phase $\chi$ shared by the ports, and real differential phase $v$. Their Lipschitz bounds are $M=0.044$ and $L=0.02$, respectively, for $\chi$ and $v$. Each report $X_j(t)$ may independently take any value in a closed complex disk of radius $r$ about its ideal reading.

Put $\kappa=\delta-L/2$. Read port one at lags $1,-s$ and port two at $s,-1$, with $0\le s\le1$. Use the sign of the principal argument of $X_1(1)\overline{X_2(s)}\,\overline{X_1(-s)}X_2(-1)$. The carrier contributes the positive factor $A(1)^2A(s)^2$, and each port's constant offset cancels. The ideal spin term is $\pm2\delta(1+s)$. Differential drift contributes at most $L(1+s)$, and each of the two reference differences spans $s$ time units, giving at most $2Ms$ in total. The remaining half-angle margin is $\Theta(s)=\kappa(1+s)-Ms$.

A tangent from the origin to the error disk bounds the phase error of one report by $e_r(t)=\arcsin(r/A(t))$. The four errors contribute at most $2[e_r(1)+e_r(s)]$, and within the threshold below the total argument stays in $(-\pi,\pi)$. The two assignments necessarily give opposite signs when $e_r(1)+e_r(s)<\Theta(s)$. Solving the equality gives the threshold for this setting,

$$
r_s=\frac{ab\sin\Theta(s)}{\sqrt{a^2+b^2+2ab\cos\Theta(s)}},
\qquad a=A(1),\quad b=A(s).
$$

The sharp full-trace radius is $R=\max_{0\le s\le1}r_s$. The four readings above give the lower bound. To control the whole trace, write $D$ for the normalized frequency difference. It satisfies $|D|\le1$ and $\mathbb E D^2\le1/2$. From $A^2=\mathbb E\cos(tD)$ we get $A^2\ge3/4$ and $|A'/A|\le1/3$. Since $A(t)\sin(\kappa t)$ increases on $[0,1]$, the radius $r=A(1)\sin\kappa$ already gives $e_r(1)+e_r(s)\ge\kappa(1+s)\ge\Theta(s)$ at every $s$. Thus $e_R(1)\le\kappa$. As $A$ decreases with $|t|$, we also get $|e_R'|\le\tan(\kappa)/3<\kappa$.

For a common report at $R$, set $q=e_R(1)$ and $w=q-\kappa/2$, and center the acquisition time at $u=t+j-1-1/2$. In the two assignments use opposite reference phases $\pm[w+M\max(0,|u|-1/2)]$, differential phases $\mp Lt$, and constant offsets $\mp\kappa/2$. The half-difference of the resulting phases is $\sigma_j\kappa u+w+M\max(0,|u|-1/2)$. On the acquisition overlap $|u|\le1/2$, the absolute half-difference minus $e_R(t)$ is largest at an endpoint since $|e_R'|<\kappa$. The endpoints are controlled by $e_R(1)=q$ and $e_R(1)+e_R(0)\ge\kappa$. Outside the overlap, $R\ge r_s$ gives $\Theta(s)-q\le e_R(s)$ for the right port's lags $s\in[0,1]$, with the left side obtained by reflection. The clean complex readings are therefore at distance at most $2R$ at each point. Their pointwise arithmetic midpoint is a common report for the full trace.

`NUM` The eight actual ordinate intervals bound the maximum of the concave function $\Theta(s)-e_r(1)-e_r(s)$ over continuous $s$. They give $s_*\in(0.445,0.447)$ and $R\in(0.02201786,0.02201788)$. The setting $s=0.446$ already guarantees separation at $r=0.02201786$. The simultaneous pairing $s=0$ has threshold about $0.02197152$, and the endpoint pairing $s=1$ has threshold about $0.02194539$. If the ports can shift their carrier origins separately, multiplying the two swapped carriers by $e^{2i\delta t}$ and $e^{-2i\delta t}$ cancels the change in spin slopes. It preserves each port's own difference law and produces identical complex readings even at zero error. [Sharp construction and rational interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346490048)

### Two-time memory after a height cutoff {#ou-normal-clock-bandwidth-and-memory-rank}

`MODEL / ARGUED` Start with the scalar clock factor of the normal-path Gram. Use the coherent inverse-square preparation of §12.1 with real ordinates supplied by classical RH. Remove modes with $|\gamma|>T$ before normalizing. The weight of each signed mode is $m_\gamma/(2Z_T\gamma^2)$, where $\gamma>0$, $Z_T=\sum_{0<\gamma\le T}m_\gamma/\gamma^2$ and $Z=\lim Z_T$. Let $H$ be diagonal in the signed heights and put $x_s=e^{iqsH}x_0$, with $q>0$ the total spectral time. Compare the unnormalized complex readings $\langle Px_s,Px_t\rangle$ of a shared rank-$r$ orthogonal projector with the full Gram of this cutoff source. The loss $E(P)$ is the RMS residual over independent uniform tags $s,t\in[0,1]$, including the diagonal in the Gram readout. The detector can be calibrated for $q,T$ and uses the same projector at every tag. [Normal-path Gram](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram) · [Coherent inverse-square preparation](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

Set $B(q)=q\log(1/q)/(2Z)$. As $q\to0^+$ at fixed $R=qT$, count the ordinates with multiplicity and use partial summation. Write $D_R(d)=(2/\pi)\int_0^R(1-\cos(ud))u^{-2}du$. The full reading is $G(s,t)=1-B(q)D_R(|s-t|)/2+O(q)$. Subtracting $G(s,0)G(0,t)$ gives a residual Gram whose leading term is $B(q)C_R$, where

$$
C_R(s,t)=\frac{1}{\pi}\int_0^R\operatorname{Re}\!\left[F_u(s)\overline{F_u(t)}\right]du,
\qquad F_u(s)=\int_0^s e^{iuv}\,dv .
$$

If the first memory direction is free, removing the leading singular direction gives $QC_RQ$ in place of $C_R$, where $Q$ subtracts the time mean. The leading direction of the full kernel tends to the constant, and rotating to that direction affects the complementary block by $O(B(q)^2)$. In either case the remaining $r-1$ directions retain the largest eigenvalues of the corresponding kernel. With its eigenvalues $\mu_j$ in descending order, the minimum error is $B(q)(\sum_{j\ge r}\mu_j^2)^{1/2}+O(q)$. Exact whole-window preservation at finite height requires memory to contain all occupied signed modes, since exponentials with distinct frequencies are linearly independent on the tag interval. `NUM` At $R=1$, rational matrix inertia and Taylor remainder bounds enclose the limit of $\pi E_{\min}/B(q)$ as follows.

| Memory rank | Contains the initial state | Free choice |
| --- | --- | --- |
| 1 | $(0.326840,0.326843)$ | $(0.081963,0.081966)$ |
| 2 | $(0.001014,0.001017)$ | $(0.000452,0.000455)$ |

At the rational right join with equal legs, the consecutive normal overlaps are $a,a$ and the direct overlap is $a^2$, with $a=4745/4777$. Use constant angular speed of the normals and a common positive conversion to spectral time. Add the negative logarithms of the normal overlaps for completed legs and the current partial leg. Both routes agree on the initial and arrival clock readings. Halfway through each traversal, the folded route is at the join, while the direct route has overlap $\sqrt{(1+a^2)/2}$ with the initial normal. [Rational equal-leg right join](appendix-a-actual-normal-frame-dynamics.md#ou-normal-mark-persistence)

The difference of the accumulated clocks, as a fraction of the common terminal time, is

$$
d=\frac12-\frac{\log((1+a^2)/2)}{4\log a}\in(0.250839,0.250841).
$$

The unprojected squared midpoint chord has leading term $B(q)D_R(d)$. The full-spectrum leading term is $B(q)d$. At $R=1$ the cutoff source retains $7.96\%$ to $7.99\%$ of the leading squared chord (`NUM`). A memory plane containing the initial state and the midpoint difference vector preserves the entire available chord. That plane is chosen for a specified vector, while the eigenvalue tail measures optimal error over the whole window. Recovering the full leading squared chord as $q\to0$ is equivalent to $qT\to\infty$. [Derivation and interval computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318646798)

### When does two-dimensional memory retain the waist pointer difference? {#ou-waist-two-arm-memory-switch}

`MODEL / ARGUED` Start with the same pointer on the two waist-sphere routes of equal length and common endpoints. Read the terminal angles $\phi_i$ in a shared oriented frame. Restore the full-spectrum preparation, normalized by $Z$. In the common short readout window, assume shared time and phase origins and encode the angles coherently in the signed factors $e^{\pm i(\phi_i+q\gamma t)}$. Use one rank-two orthogonal projector $P$ for the unnormalized Gram of both arms, calibrated for the window and the chosen pair. Retain arm pairing and both ordered tags, and score the RMS defect with equal arm weights and independent uniform $s,t\in[0,1]$. Reading the complementary channel requires access to the identified $I-P$ output. [Equal-length waist-sphere routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Let $\Delta=\phi_2-\phi_1$ and $\lambda(q)=\sin^2(\Delta/2)/B(q)$. As $q\to0^+$ with bounded $\lambda(q)$, the first singular direction retains the constant shared by the arms. The leading residual Gram has two blocks. The common-arm block has the time-centered kernel $\min(s,t)$, with eigenfunctions $\sqrt2\cos(n\pi t)$ and eigenvalues $1/(n\pi)^2$ for $n\ge1$. The other block has eigenvalue $\lambda(q)$ on the time-constant arm difference. Both blocks carry the factor $B(q)$. The second memory direction retains the larger eigenvalue, so the minimum whole-window error is

$$
E_2=B(q)\sqrt{1/90+\lambda(q)^2-\max\{\lambda(q),1/\pi^2\}^2}+O(q).
$$

The full-spectrum cosine kernel is $1-B(q)|s-t|/2+O(q)$. Counting with multiplicity and splitting the sum at $1/q$ bounds the signed sine term, which is $o(q)$ after multiplication by $\sin\Delta=O(\sqrt{B(q)})$. The symmetric and antisymmetric arm combinations have cosine factors $1-B(q)\lambda(q)$ and $B(q)\lambda(q)$, respectively. Removing the top eigenvector changes the other blocks by $O(B(q)^2)$. Double centering in time turns $-|s-t|/2$ into the doubly centered $\min(s,t)$ kernel. On mean-zero functions it inverts the negative second derivative with Neumann boundary conditions, and the sum of its squared eigenvalues is $1/90$.

Write $m_i=\int_0^1 x_i(t)\,dt$ and $R_Q=\|Q(m_1-m_2)/2\|^2$, with $Q=P$ or $I-P$. If $\lambda(q)\to\lambda_0<1/\pi^2$, the second direction keeps the first time harmonic and $(R_P,R_{I-P})/B(q)\to(0,\lambda_0)$. Above the threshold it keeps the route difference, giving $(\lambda_0,0)$. At the threshold the leading terms tie, and the finite-window direction depends on higher-order terms. Repeating one route gives zero route contrast in both channels exactly. Since $R_Q$ is the quadratic form of the unit constant arm-difference function, an additional RMS report error on a channel bounds the absolute error it causes in $R_Q$.

Choose the leg angles $(b,5b,b)$ with $\sigma=+1$ and the one-turn mirror with the smaller pointer gap. Then $|\Delta|=b^2+O(b^4)$. With $b^4=B(q)/4$, $\lambda_0=1/16$. The complement carries the leading route contrast, and the leading RMS coefficient lies in $(0.06893,0.06894)$ (`NUM`). With $b^4=B(q)/2$, $\lambda_0=1/8$. The memory carries the leading route contrast and the leading RMS coefficient is $1/\sqrt{90}$. [Spherical rotation comparison](appendix-a-actual-normal-frame-dynamics.md#thm-ou-waist-spin-angle-order) · [Short-window derivation and interval computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338546297)

A synthetic two-tag example has an exact tie (`ARGUED / NUM`). Split total weights $1/5,4/5$ equally between signs in the pairs at $\pm1,\pm4$, use equal weights on $-\pi/2,\pi/2$ and set $\cos\Delta=3/5$. In the even and odd combinations of arm and time, the normalized Gram operator has eigenvalues $16/25,4/25,4/25,1/25$ for the common constant, constant arm difference, common time difference and arm-time difference, respectively. Two optimal planes have the same squared RMS defect $17/625$ yet retain route contrasts of $4/25$ and zero. The rank here is the dimension of the clock-state projection. With a fixed real memory line, pointers can have different real Gram ranks in the same discrete rotor orbit, or the same real Gram rank in different orbits. [Two exact real Gram and rotor examples](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits) · [Synthetic Gram calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338546297)

### The middle leg lies exactly on the waist {#ou-body-intrinsic-waist-middle-rigid}

`ARGUED` For a shrinking tilted family satisfying the two pairs of right joins above, both vertices of its angular middle leg have latitude zero at every sufficiently small scale. Here both leading outer legs have nonzero meridional components, and the middle angular length is nonzero at leading order. Full normal orthogonality then gives nonzero leading angular components for both outer legs as well.

Write the middle endpoint latitudes as $\lambda_B,\lambda_C$, their difference as $\Delta=\lambda_C-\lambda_B$, and their angular separation as $\beta$. The previous obstruction gives $\lambda_B,\lambda_C\to0$. The leading angular direction of the middle leg gives $\Delta=o(\beta)$. In each of the two metrics, the angular projection of the short geodesic follows the same angular great circle by reflection symmetry and conservation of angular momentum. Let $t$ run from zero to one along this circle at constant angular coordinate speed. The geodesic latitude graph satisfies
$$
\lambda_{tt}=\beta^2\frac{r_i r_i'}{a_i^2}
               +2\frac{r_i'}{r_i}\lambda_t^2.
$$
Put $L=|\lambda_B|+|\lambda_C|$ and $d_1=R/h$, $d_2=1$, which are the negatives of the derivatives at zero of $r_i r_i'/a_i^2$. The two endpoint derivatives of the graph obey
$$
\begin{aligned}
P_i^B&=\Delta+\beta^2d_i(\lambda_B/2+\Delta/6)+o(\beta^2L),\\
P_i^C&=\Delta-\beta^2d_i(\lambda_B/2+\Delta/3)+o(\beta^2L).
\end{aligned}
$$
For the remainder, the graph boundary problem depends analytically on $\beta^2,\lambda_B,\lambda_C$ near zero by shooting, since at zero the derivative of terminal latitude with respect to initial slope is one. It is odd under simultaneous reversal of both endpoint latitudes. At $\beta=0$ integration gives $\lambda_t$ proportional to $r_i(\lambda)^2$, and $r_i'/r_i=O(L)$ along this solution, giving $\Delta+O(L\Delta^2)$ at both endpoints. The linearization in the endpoint latitudes solves $\lambda_{tt}+\beta^2d_i\lambda=0$. Its endpoint derivatives give the displayed coefficients with remainder $O(\beta^4L)$. The nonlinear terms that also vanish at $\beta=0$ are $O(\beta^2 L^3)$ by oddness and analyticity. These bounds give the stated remainders even when the endpoint latitudes are much smaller than the angular scale.

At each join, divide the actual and normal geodesic inner products by their angular speed products and their respective squared angular radii. The common angular cosine cancels. The two remaining equations are $K_B P_1^B=P_2^B$ and $K_C P_1^C=P_2^C$. Each $K_j$ is the ratio of the squared meridional-to-angular metric factors times the ratio of the actual and normal outer latitude slopes per unit angular displacement at that join. The outer slopes have the same nonzero first-order ratio in the latitude and angular coordinates, so both $K_j$ tend to $h^2/R^2$. The reversal of the middle direction at $C$ contributes the same sign to both metrics.

If $L>0$ along a sequence of shrinking routes, the first equality and $K_B-1>0$ give $\Delta=O(\beta^2L)$. Divide the two equalities by $K_B-1$ and $K_C-1$ respectively, and subtract to remove $\Delta$. Both coefficients $(K_jd_1-1)/(K_j-1)$ tend to $(h/R+1)^{-1}>0$. The result forces $\lambda_B=o(L)$ and hence $\lambda_C=o(L)$, a contradiction. This proves exact waist registration of the middle leg. There the two normal outer residuals in the complement of the middle plane recover the tilted construction above.

### The sharp leading value at each regular latitude {#ou-body-intrinsic-regular-latitude-optimum}

`ARGUED` At a fixed nonzero regular latitude $\lambda_0$, the pure-leg upper bound above is sharp. Take a meridional middle leg and positive transverse angular lengths $X,Y$. In actual normal coordinates the Gauss differential squared at the base point has diagonal $(h^{-2},R_{\mathrm{eff}}^{-2},R_{\mathrm{eff}}^{-2})$. These scales are distinct throughout the regular band. The five-constraint construction for two actual and two normal right joins therefore has the same invertible Jacobian blocks as at the waist, with this local angular scale. It supplies the exact three-leg route with prescribed leading pure legs and full normal overlap product. The one-join corner construction also uses only the two different scales and the nonzero leading meridian displacement. Thus every strict tangent bracket for $M<(\sqrt X-\sqrt Y)^2$ lifts at this latitude.

For $e=R_{\mathrm{eff}}/h$, let $s_e$ be the unique root in $(0,1)$ of
$$
1-2s+(s-2)s^4+e^2(1+s)(1-s)^4=0.
$$
Differentiating the pure-leg coefficient on the limiting length cap gives this polynomial as its derivative sign. As in the waist meridian case, its derivative is strictly negative, and its values at zero and one have opposite signs. The sharp leading value is the coefficient at $s=s_e$ and $m=(1-s_e)^2$, approached by strict designs. It decreases strictly as $|\lambda_0|$ increases because the coefficient increases strictly with $e$ and $R_{\mathrm{eff}}=h-1/(2\cos\lambda_0)$ decreases. The limit as nonzero latitudes tend to zero is the meridian-middle waist value in $(0.00209484,0.00209486)$. At zero latitude the tilted branch is feasible and gives the larger value in $(0.02032509493820270,0.02032509493820285)$. These are limits of families approaching regular points.

## How do two reference arms identify scale and efficiency? {#ou-reference-click-scale-efficiency}

**Reference clicks with unknown efficiency (worked model, ARGUED).** Use [@thm-ou-ch03-imported-rh] for the critical-line input. Fix a known positive-ordinate catalogue through $T$ with at least two distinct heights, counting analytic multiplicity and normalizing the inverse-square weights by $C_T=\sum_{0<\gamma\le T}\gamma^{-2}$. Let $A>0$ be the common scale to be calibrated. The registered multiplier is $\sqrt{18}$, giving the unknown effective scale $u=\sqrt{18}A$ and put $r_u(\gamma)=\gamma^2/(\gamma^2+u^2)$, $m_j=\mathbb E[r_u^j]$. The first moment is the reference resolvent $C_T^{-1}\sum_{0<\gamma\le T}(\gamma^2+u^2)^{-1}$. For the full spectrum, the paired logarithmic derivative gives $m_1=\xi'(1/2+u)/(2u\xi(1/2+u)C_\infty)$, with $C_\infty=\xi''(1/2)/(2\xi(1/2))$. The second moment is $m_1+(u/2)m_1'(u)$. [Shared arithmetic clock](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

Draw one height per pair of arms. Given the height, generate two independent ideal clicks, each with probability $r_u(\gamma)$, and let each survive independently of both ideal clicks, the height, and the other survival event with the same unknown efficiency $0<\eta\le1$. Record the number $K$ of surviving clicks, including the zero count. Then $a=\mathbb E[K]/2=\eta m_1$ and $b=\Pr(K=2)=\eta^2m_2$. The ratio $R=b/a^2$ cancels the efficiency. Differentiating the kernel gives

$$
\frac{d\log R}{d\log u}=4\left(\frac{m_3}{m_2}-\frac{m_2}{m_1}\right)>0.
$$

Strictness follows from $m_2^2<m_1m_3$ by Cauchy–Schwarz at distinct positive heights. Thus exact population readings determine $u$, then $\eta=a/m_1$. The inverse can be sensitive when the heights are nearly equal.

For synthetic heights $1,2$ the inverse-square weights are $4/5,1/5$. At $u^2=1$, $\eta=1/2$, the full count law is $(261/500,99/250,41/500)$ and $R=205/196$. At $u^2=2$ the independent survival model has $R=10/9$ for every positive efficiency. Now allow correlated survival with common marginal $\eta$ and joint survival probability $\kappa$. At $u^2=2$, choose $\eta=7/10$, $\kappa=369/800$. The complete three-count law is again $(261/500,99/250,41/500)$. The scale ambiguity persists for actual positive-ordinate weights: starting with independent survival at $\eta=1/2$, increasing $u^2$ by $25\%$ permits suitable correlated losses that preserve all three count probabilities. Absolute scale calibration also requires known gain, since replacing $\gamma^2$ in the kernel by $g\gamma^2$ for unknown $g>0$ leaves only $A/\sqrt g$ identifiable. [Derivation, prime-power smoothing and exact count calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295938557)

## Can the routes still be told apart when their means agree? {#ou-waist-cubic-slip-reading-details}

`MODEL` Use the two waist routes in Appendix A with clocks in a static product spacetime, instantaneous turns and a wait on the shorter route. The endpoints, arrival event and total proper time agree. Parallel-transport the same initial pointer $e_1$ along both routes. Use the terminal bisector as the first axis of a common oriented frame. The pointer angles are $-J/2$ and $J/2$, so both labelled squared projections agree. [Waist routes and clock calibration](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

On the critical line supplied by classical RH [@thm-ou-ch03-imported-rh], take the first two distinct positive zero ordinates $\gamma_a<\gamma_b$ and their negatives. Give the pairs total masses $1/4$ and $3/4$, split equally between signs. Copy $\Gamma$ to $\Gamma'$ with probability $1/3$ and redraw independently otherwise. Set $W(t)=\sin(\pi t/\gamma_b)$ and $S=W(\Gamma)W(\Gamma')/(4\mathbb E[W(\Gamma)^2])$. The second pair lies at sine nodes, so $S$ takes $-1,0,1$ with probabilities $1/48,7/8,5/48$. Draw all three slots independently with probability $7/8$. With probability $1/8$ copy the first slot to the second and draw the third independently. [Calibration of the first two positive zero ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Prepare $H_{n,j}=S_j e^{in(\psi+\sigma\ell S_j+\delta_j)}$ in slot $j$, with $\ell=8\arctan(1/64)$ and $\sigma=-1$ for one turn and $\sigma=1$ for two. The harmonics $n=1,2$ share the phase origin $\psi$ and the slot slip $\delta_j$. Take $Y_j=\operatorname{Im}(H_{1,i}H_{1,k}\overline{H_{2,j}})$, where $i,k$ are the other slots. Record $Z=P(Y+e)$, where $P$ subtracts the mean across the slots. Both routes use the same error law, independent of the slot preparation and invariant under $(\delta,e)\mapsto(-\delta,-e)$, with $|\delta_j|\le\eta$ and $|e_j|\le\epsilon$. Slips and electronics errors may be correlated.

`ARGUED` The harmonic orders give $1+1-2=0$, cancelling $\psi$. The smallest slip budget $\eta_*$ at which the mean signed reports can agree lies in $(0.4727348667,0.4727348668)$ radians. At that budget matching the means forces the two slips $\pm(\eta_*,\eta_*,-\eta_*)$ with equal probability.

Set $x=(Z_1+Z_2)/2-Z_3$ and $y=(Z_1-Z_2)/2$. Calibrate on the two-turn route. Take the law of $(x,y)$ at the positive slip with zero electronics error, subtract the central reflection of its law at the negative slip with zero electronics error, and divide by $185/147456$ to obtain the signed measure $\kappa$. Set $u=\int x^2\,d\kappa$ and $v=\int y^2\,d\kappa$. Translating the coordinates changes the cubic $vx^3-3uxy^2$ by terms whose integral against $\kappa$ vanishes. The routes therefore have a fixed nonzero difference in population means of the cubic for any conditional electronics error law. At this slip budget, with $\epsilon=0.30$ and matched signed means, the total variation distance between the signed reports exceeds $1.459\times10^{-6}$. Recording $\{Z,-Z\}$ gives identical laws at every allowed error budget. [Derivation and numerical check of the slip cutoff and cubic reading](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328232600)

## Can three prime channels distinguish reversed label cycles? {#ou-three-prime-cycle-calibration}

`MODEL` For a waist example, use the first three positive zero ordinates $\gamma_i$. The critical-line result [@thm-ou-ch03-imported-rh] gives the unit clock phase $e^{\mathrm{i}g\gamma_i\log p}$ at prime $p$ and gain $g$. On each of two legs use the one-turn reference, switching to the two-turn route only at prime $2$ for $\gamma_2$. In the oriented angular plane that route adds the argument of $(47959+9240\mathrm{i})/48841$ to the pointer angle. [Matching waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Ordinate intervals](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

At each prime, keep the setting labels of the two unordered throat pairs on orthogonal angular lines. In the doubled angle $2\phi$, the relative offset of the two analyzer settings is $\beta$, with $e^{\mathrm{i}\beta}=(-7-24\mathrm{i})/25$ and hence $\sin(2\beta)=336/625$. The pair sums recover $e^{4\mathrm{i}\phi}$ for the pointer angle $\phi$. Use registered frames and transfer the full pointer at the join. Within each leg, divide the recovered phases at two primes to cancel its common mounting origin. Multiply the two ratios from the same trial. Give $(1,2),(2,3),(3,1)$ equal probabilities and compare with the reversed cycle. Both leg marginals are uniform, and at equal gain both preparations have the same glued phase law. `CERT` With gains $1,5/4$, each pair from $\{2,3,7\}$ separates all nine ordered states by chords greater than $0.15$. At $2,3$, using the one-turn route throughout would reduce the minimum chord to about $0.000350225$. An identified channel lost on both legs still leaves a usable pair. Errors up to $10^{-4}$ in each raw reading and drift up to $10^{-4}$ in the second gain still permit nearest-phase decoding against the fixed nominal catalogue. [Throat inversion and separation certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363871630)

## Four channels without a detector origin {#ou-waist-four-origin-free-chords}

`MODEL / ARGUED` Take the one- and two-turn waist routes with the same endpoints, length and constant speed. A memory window along the internal bisector of the two transported terminal pointers gives the same projection shares on both routes. In each of four simultaneous channels, let $H_j$ be either of the first two positive ordinates of classical $\zeta$ and set $u_j=\lambda_jH_j$, with $1/24\leq\lambda_j\leq1/22$. Draw signs $S_j\in\{-1,1\}$ with joint probability $(1+\eta\prod_j S_j)/16$, where $0\leq\eta\leq1$. Use $T=S$ on the two-turn route and flip the first sign to obtain $T$ on the one-turn route. The instrument reads $Y_j=\beta+e^{i\psi}q(u_j)e^{iT_j u_j}+e_j$, with a common complex offset $\beta$, a common phase $\psi$, and $|e_j|\leq\epsilon$. Here $q(u)=M(1/2+iu)/M(1/2)$, using $M$ from the Mellin reconstruction. If the ordinates, gains, offset, phase and errors have a common joint law on both routes and are independent of $S$, every proper subset of the readings has the same joint law on both routes. [Waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Certificate for the first two ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Mellin reconstruction](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

Keep only the six chord lengths. Subtracting readings cancels the offset, the common rotation preserves the ideal lengths, and each length changes by at most $2\epsilon$ under the errors. At $\epsilon=0.18$, equal-sign chords are shorter than $0.73$ and opposite-sign chords are longer. With $k$ negative signs, exactly $k(4-k)$ chords exceed the threshold. An odd count gives a negative sign product, with probability $(1-\eta)/2$ on the two-turn route and $(1+\eta)/2$ on the one-turn route.

Let $a=\gamma_1/24$ and $b=\gamma_2/22$ for the first two positive ordinates in increasing order, and put $v(u)=q(u)e^{iu}$. The longest ideal same-sign chord is $D=|v(b)-v(a)|$, attained with four positive signs at phases $(a,b,b,b)$. The shortest ideal opposite-sign chord is $d=2q(a)\sin a$, attained with signs $(-,+,+,+)$ and all phases equal to $a$. These bounds give a separating threshold for every $\epsilon<(d-D)/4$. If calibration may vary between shots, records of opposite sign product first coincide at $\epsilon=(d-D)/4\approx0.186174$. In each extremal shot, three points coincide. Moving the singleton and the triple apart in the first shot and closer in the second by this amount per point makes all six chord lengths agree. [Chord bounds, contact construction and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331348465)

## A folded clock with drifting references {#ou-folded-clock-drifting-references}

`MODEL / ARGUED / CERT` On the [equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport), assume ideal geodesic joins, a static product metric, equal constant subluminal speeds and parallel transport of a common pointer. Register the terminal tangent plane along the bisector of the two distinct transported pointers. Squared components then agree. Stipulate a signed detector that maps the opposite transverse components to the preparations $Re^{\pm ia}$. The imported critical-line theorem [@thm-ou-ch03-imported-rh] gives the nontrivial zeros as $1/2+i\gamma$. Use the first two positive ordinates from [@ex-ou-first-two-ordinates-prime-certificate] and set $a=\gamma_1/24$, $b=\gamma_2/22$. With the symmetric theta-tail integral $M(z)=\int_1^\infty\sum_{n\ge1}e^{-\pi n^2t}(t^{z/2}+t^{(1-z)/2})\,dt/t$, set $Q(t)=M(1/2+it)/M(1/2)$, $R=Q(a)$, $u=R\cos(2a)$, $v=R\sin(2a)$ and $k=Q(b)\sin b$. The reflection of $M$ follows from [Mellin reconstruction](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction).

Draw a fair common oscillator phase $\pm a$ after the references have been fixed. Multiply each preparation by this same unit complex phase factor. The first preparation then occupies $(R,0)$ or $(u,v)$ and the second $(R,0)$ or $(u,-v)$, with the real-axis point occurring at opposite clock signs. Use three simultaneous reference channels $A=(r,s)$, $B=(j,k+h)$, $C=(l,-k+w)$, with each drift coordinate at most $\eta=1/20$ in absolute value. Each report sorts all six squared Euclidean chords of the four points. The two separate exact report laws agree precisely when $s=0$, $h+w=0$ and $j=l$. The common reference chords cancel in the sorted-list $\ell^1$ distance.

For matched clock signs, measure the mean of the two list distances after allowing each report to move independently within the nonnegative sorted cone by an $\ell^1$ radius $\epsilon$. In this calibration the worst-case mean is $2(E-\epsilon)_+$, with $E=2v(k-\eta)-(R-u)\eta$ for reflection-preserving drift and $E=2v(k-\eta)-(3R-u)\eta$ for arbitrary shared drift. The ordinate boxes and $1-4t^2/121\le Q(t)\le1$ give $1.32<E<1.40$ and $1.22<E<1.302$, respectively. At the sharp radius both phase pairs can report their midpoints. An individual sign can lose separation sooner under asymmetric drift.

For a rational analogue, take $(R,u,v,k)=(1,5/13,12/13,4/5)$ with $A=0$, $B=(1/20,k)$, $C=(-1/20,-k)$. The anchor centroid vanishes and all three chord sums equal $407/50$. Nevertheless the two separate exact report laws have Wasserstein-1 distance $1/13$ with sorted-list $\ell^1$ cost. Independent trials are needed to estimate those laws. The detector, oscillator and Mellin transfer are additional instrument assumptions for this geometry. [Derivation and exact rational check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336413437)

## Noisy readings on equal-time routes {#ou-route-noise-readouts}

Two routes that arrive together can still carry different pointers or accumulate different lengths. The instruments below bound the difference between additive noise laws, quantize a length reading, add a clock to sorted scores, and give two clicks a common random threshold. For probability laws $P,Q$, the total variation distance is $\operatorname{TV}(P,Q)=\sup_E|P(E)-Q(E)|$.

### When can closed noise intervals produce the same report law? {#ou-route-closed-noise-overlap}

`MODEL / ARGUED` Use the two clock-matched paths $\Gamma_1,\Gamma_2$ on the actual boundary and the registered $e_1$ at each endpoint. At the section $f(u_0)/f(0)=181/199$, the transport angle satisfies $\sin J=6840/32761$ and $\cos J=32039/32761$. The connection and clock calibration still apply in the regular band $f>f(0)/\sqrt2$ with azimuthal span below $\pi$. Make two round trips, each returning along reversed $\Gamma_2$. Use $\Gamma_1$ on the first $j$ outward legs and $\Gamma_2$ on the rest, for $j=0,1,2$. Then finish along $\Gamma_2$. All branches agree on endpoints and both clock readings $(5T,5\tau)$. Erase the lap count and read the squared projection of the pointer onto the orthogonal complement of the reference line. The three readings are $0,a,b$, with $a=\sin^2J$, $b=\sin^2(2J)$ and $3a<b<4a$. The control always uses $j=0$. The angle here comes from the actual connection. The same rational rotation coordinates also occur in the exact examples where real Gram rank and arithmetic rotor orbits are incomparable at fixed memory. [Actual boundary and clock calibration](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration) · [Two exact counterexamples](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

Let $p>0$ be the total probability of a nonzero reading and $r\in(0,1)$ the conditional probability of the short step $a$. Each instrument adds noise independent of the lap count and any ordinate used to choose it, and reports the real sum. Both noise laws have support in $[-\epsilon,\epsilon]$ and their total variation is at most $\kappa$. Translate the noise axis to $[0,D]$, where $D=2\epsilon$. Write $K=r\delta_a+(1-r)\delta_b$. The experimental report law is $[(1-p)\delta_0+pK]*\nu$, while the control reports its noise law directly. When $D<b$, the long-step mass $p(1-r)$ already lies outside the control support. When $D\ge b$, a common report law forces $\nu$ to be supported on $[0,W]$, where $W=D-b$. The exact budget for a common law is

$$
\frac{p}{V(W)},\qquad
V(W)=\sum_{\substack{i,j\ge0\\ia+jb\le W}}
\binom{i+j}{i}r^i(1-r)^j.
$$

$V(W)$ counts the expected visits of the $K$-walk from zero before it first exceeds $W$, including the initial position and any visit exactly at $W$. Let $V_W(x)$ be the corresponding expectation from $x$, extended by zero above $W$. On $[0,W]$ it exceeds its one-step expectation by $1$. Testing the noise and report laws against $V_W/V(W)\in[0,1]$ gives the lower bound $p/V(W)$. The normalized occupation law starting at zero attains it when the convolution report itself is used as the control noise.

Even below the budget for equality, a minimum report distance is attained with both noises supported on $\{ia+jb\le D:i,j\ge0\}$ for nonnegative integers $i,j$. For fixed $\nu$, let $d$ be the positive-part mass of $\nu$ minus the incoming measure $(\nu*K)|_{[0,D]}$, and $e$ the mass of $\nu*K$ outside the interval. The optimal control gives distance $\max(pe,pd-\kappa)$. The outside mass and the triangle inequality give the two lower bounds, and moving up to $\kappa$ mass attains their maximum. Decompose $\nu$ into finite path occupations starting at the positive part and accepting each arrival with the probability that produces the common incoming mass. Translate each path to start at zero. This moves the positive part to zero with mass $d$ and can only reduce the exit mass. Both noise laws can therefore be chosen on the finite set, for any real ratio $b/a$. [Finite support reduction and closed endpoint calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330851420)

With three equally likely lap counts, $p=2/3$ and $r=1/2$. For $b+3a\le D<2b$, the walk from zero can visit only $0,a,2a,3a$ with total weight $15/8$, so the budget is $16/45$. At $D=2b$ the closed interval admits a second long step landing exactly at $2b$ in the report. The normalized occupation weights on $0,a,2a,3a,b$ are $(8,4,2,1,4)/19$. The budget falls to $16/57$, and the common report places mass $4/57$ exactly at $2b$.

`NUM` Actual positive zeros can supply the three-way preparation. Set $H=2^{64}$, $L=2^{42}$ and use the weight $1-|\gamma-H-L|/L$ on $(H,H+15L/8]$, counting multiplicity. Set $\theta=\gamma(\log 2+z/L)+\phi$ and give bin $j$ target weight $|1+e^{i(\theta-2\pi j/3)}+e^{2i(\theta-2\pi j/3)}|^2/9$. Process ordinates in increasing order, add each one's target weights to the cumulative targets, and assign its full multiplicity-weighted mass to the bin with the largest remaining deficit, breaking ties by least $j$. Frozen classical RH supplies the critical line. The signed sharp-cutoff estimate of C.1 bounds the two harmonics, and an explicit zero count controls normalization and assignment errors. At $D=2b$ and $\kappa=0.282$, every setting with $|z-2\pi|\le3/2$ admits a common law for any common phase origin $\phi$. At $z=\phi=0$, the report distance exceeds $0.00081$. For $D<2b$ the distance exceeds $0.034$ in both settings. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Signed Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Error bounds and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330851420)

### How much does the length midpoint bit retain? {#ou-waist-noisy-length-midpoint}

`MODEL / ARGUED` Take the rational waist routes with matched clocks and their larger mirror gap $J=2\arctan(21/220)$. Call the one-turn and two-turn routes the first and second, respectively. Before traversing either route, make one or two laps, each following the second route and then the reverse of the first. Register a detector line so that the first route after two laps arrives with its pointer on that line. Read whether the smaller squared projection onto the line and its orthogonal complement exceeds $1/64$. If padding adds angle $\eta$ to the one-lap preparation, the two pairs of arrival offsets are $(-J+\eta,\eta)$ and $(0,J)$. For $|\eta|\le1/64$, the low shares are at most $(1/64)^2$ and the high shares exceed $(3/16-1/64)^2$. The two preparations give bits $(1,0)$ and $(0,1)$ even after errors of up to $1/80$ in the shares. Use retraced arcs to pad the length. Conditional on the lap count, both routes have the same true total length, with a gap $g>0$ between the two preparations. Adjustable speeds and rest in static product spacetime allow both preparations to share coordinate and proper times. [Rational routes and common continuation](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Preparation and threshold bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

Both routes use the same lap law. If the probability of two laps is $p_2$, the second route's probability of reporting one minus the first's is $\Delta=2p_2-1$. With conditional length laws $K_1,K_2$, the marginal length law is $(1-p_2)K_1+p_2K_2$ for either route. Keeping the projection bit gives signed differences $M=p_2K_2-(1-p_2)K_1$ on bit one and $-M$ on bit zero. With $\nu=(K_1+K_2)/2$ and $s=d(K_2-K_1)/d(K_2+K_1)$, the joint distance is $|M|(\mathbb R)=\int|\Delta+s|\,d\nu$.

Now specialize to deterministic true lengths $\ell_1,\ell_2=\ell_1+g$ and add independent uniform noise on $[-\sigma,\sigma]$, with $\sigma>0$, and write $\kappa=\min(1,g/(2\sigma))$. The exclusive parts of the two noise intervals have total $\nu$-mass $\kappa$ and $|s|=1$. On the overlap $s=0$. The total variation with full length and the projection bit is therefore $\kappa+(1-\kappa)|\Delta|$. If the length is reduced to a bit indicating whether it exceeds the midpoint of the two true lengths, reflection about that midpoint interchanges the two translated uniform laws. The short and long preparations report one with probabilities $(1-\kappa)/2$ and $(1+\kappa)/2$. Then $s$ takes values $\pm\kappa$ in equal $\nu$-mass, and the distance is $\max(\kappa,|\Delta|)$. For $\kappa=1/4096$ and $|\Delta|=1/8192$, the two distances are $12287/33554432$ and $1/4096$. Reflection symmetry matters. With two-point laws $K_1=(16/25,9/25)$ and $K_2=(24/25,1/25)$, the joint distance is $8/25$ at $\Delta=0$ and drops to $1/5$ at $\Delta=-1/5$. [Joint-law derivation and exact examples](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

`NUM` A strict crossing of balance comes from the window $(H,H+L]$ with $H=2^{96}$ and $L=2^{84}$. Draw actual positive ordinates uniformly with multiplicity. Given $\gamma$, choose two laps with probability $1/2+\sin(\gamma\log 2+z(\gamma-H)/L)/8$. Classical RH, the signed Landau estimate and the explicit zero count give $\Delta(z_*)=0$, $|z_*|<3.5\times10^{-14}$ and $0.00054<-\Delta'(z)<0.00103$ for $|z|\le1$. First differentiate the finite sine sum, then use partial summation to bound the weighted sum. Thus on $|z|\le1$, for $0<\kappa<1$, the full reading has a unique minimum at $z_*$, while the midpoint bit stays at its minimum wherever $|\Delta|\le\kappa$. At $\kappa=1/4096$, each of the two plateau edges in this calibration band lies between $0.237$ and $0.453$ detuning units from $z_*$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Signed Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Slope and plateau bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

### Why does an auxiliary clock produce a jump at the first common report? {#ou-waist-auxiliary-clock-tv-jump}

`MODEL / ARGUED` Use the short endpoint-matched waist routes with ideal joins and the same constant subluminal speed in static product spacetime. Parallel transport the same unit pointer, with meridional component $4/5$ and waist-tangent component of length $3/5$. Both routes arrive with squared shares $(16/25,9/25)$. Use the angular component of the one-turn pointer as the first axis and read the signed coordinate along the second axis of the waist tangent plane. The relative transport angle is nonzero and shorter than $\pi$, so the signed coordinates differ. A common affine calibration maps them to $r=1/[k(k+2)]$ and $s=(1+k)r$, where $k=\gamma_2/\gamma_1$ for the first two positive zero ordinates $\gamma_1,\gamma_2$. [Waist transport and leg-by-leg clocks](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Prime-power certificate for the two ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

On each trial draw $X$ from the uniform law on $[-1,1]$ with probability $160/253$, with mass $m=93/506$ at each endpoint. Put $h=10^{-4}$ and add $hX$ to the route's center to get $u$. At delay $2\pi u/\gamma_1$ the two zeros supply unit phases at frequencies $1,k$, and their product supplies frequency $1+k$. Sort the three scores $(1+\cos(2\pi f u))/2$ in increasing order to obtain $T(u)$. An auxiliary clock reports $C=X+W$, where on either route $W$ is independent of $X$ and uniform on $[-3/8,3/8]$. Keep the joint population law of the triple and the clock reading. There is no further clock error. Each route can apply a separate randomized error rule to the three scores conditional on $(X,C)$, subject to error at most $\varepsilon$ in every entry.

The identities $ks=1-kr$ and $(1+k)s=1+r$, together with cosine symmetry, give $T(r)=T(s)$. In increasing score order, the frequencies on the two windows are $(1+k,k,1)$ and $(1,k,1+k)$, so the middle scores satisfy $T_2(s+hx)=T_2(r-hx)$. Write $t=2\varepsilon/h$ and $t_0=[T_2(r-h)-T_2(r+h)]/h$. Two latent offsets can give a common report exactly when their clock values agree and the clean triples differ by at most $2\varepsilon$ entrywise. In that case the instrument can report the midpoint of the two triples. Conditioning each route's latent offsets on the common part of its reports gives a matching under these constraints. Conversely, each such matching yields the same mass of common reports. The minimum total variation is one minus the largest matchable mass. At equal offsets the maximum normalized difference is $t_0$, attained by the middle score at the endpoints. Thus the distance is zero for $t\ge t_0$.

For $t<t_0$, the two $X=1$ atoms cannot be matched at a common clock reading. In the upper clock band $5/8\le C\le11/8$ the slice of the joint measure is an endpoint mass $m$ and a continuous part of density $q=80/253$ on $[C-3/8,1]$, both multiplied by $4/3$ per unit of clock reading. If the continuous interval has length $\ell$, at least $(m-q\ell)_+$ of the atom is unmatched. The lower clock band supplies the reflected deficit. Together they give

$$
\frac83\int_0^{3/4}(m-q\ell)_+\,d\ell=\frac{2883}{20240}.
$$

This lower bound is also the left-hand limit at the cutoff. `NUM` The middle score is strictly decreasing and convex on the first window. As $t$ rises toward $t_0$, take $\delta>0$ such that $[T_2(r-h)-T_2(r+h(1-\delta))]/h=t$. The positive target atom can only be matched to offsets $X\le1-\delta$. Trim the continuous part with $|X|>1-\delta$ on both routes. The endpoint atoms can then trade places in both directions with the remaining same-sign offsets within each clock slice. Convexity and the interval bounds on the other two entries keep these exchanges within the error budget. Pair the remaining continuous mass at equal offsets. Replacing $\ell$ by $(\ell-\delta)_+$ in the deficit integral gives a lower bound, and this construction loses at most another $2q\delta$. Letting $\delta\downarrow0$ gives the limit. The certificate encloses $t_0$ in $(9.0966,9.0967)$. At $\varepsilon=0.00045$, corresponding to $t=9$, it gives $\delta\in(0.02124,0.02126)$ and an infimum of report distances in $(0.1528,0.1664)$. [Matching argument and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336019865)

### What does a shared threshold retain after the gate label is erased? {#ou-waist-shared-threshold-catalogue}

`MODEL / ARGUED` Use the equal-time routes calibrated by primes $p\ge5$ and their terminal pointers $u,v$, with $e=|\sin E_p|$. For each pair of trials use the same uniformly sampled native bilateral gate from the $64$ gates and the same independent uniform threshold $U\in[0,1]$. Erase the gate label and keep the two click bits. Each instrument clicks if $U\le F_r$, where $F_r(u)=(r\cdot u)^2$ and the eight equiprobable rows $r$ are the zero vector, the three coordinate axes and $(1,\pm1,\pm1)/2$. Each route clicks with probability $1/4$. For a given row the bits differ exactly when the threshold lies between the readings, so the disagreement rate is $D=\sum_r\ell_r/8$, where $\ell_r=|F_r(u)-F_r(v)|$. [Prime routes and the eight-row peak bound](appendix-a-actual-normal-frame-dynamics.md#thm-ou-eight-waist-readout-peak)

Over common mountings, $D$ has minimum $\sqrt2e/8$ and maximum $3e/8$. Put $M=(uu^{\mathsf T}-vv^{\mathsf T})/e$, which has eigenvalues $1,0,-1$. The sum of the eight absolute row outputs divided by $e$ equals the sum of the absolute diagonal entries of $M$ plus $\max(2\|b\|_\infty,\|b\|_1)$, where $b$ lists the three independent off-diagonal entries. With $\|M\|_F^2=2$ this gives the lower bound, attained at $M_{12}=M_{13}=1/\sqrt2$ with the other independent entries zero. For the upper bound, the $128$ sign choices on seven nonzero rows give sums of signed row projectors with spectral width at most $3$. The finite rational certificate checks the $14$ distinct centered characteristic polynomials. The choice $M=hh^{\mathsf T}-e_3e_3^{\mathsf T}$ with $h=(1,1,0)/\sqrt2$ attains the bound. Identical pointers always agree, and the single-pair four-cell laws for identical and distinct pointers are exactly $D$ apart in total variation. After $n$ independent pairs their distance is at most $nD$, and waiting for the first disagreement has miss probability $(1-D)^n$. Since $e\sim4/p^2$, the required number of independent pairs is $\Theta(p^2)$ for any fixed positive error probability below $1/2$. [Sharp shared-threshold bounds and rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321128389)

Fix the phase origin and change the second threshold to $(U\pm\gamma_j\log 2/(2\pi))\bmod 1$. Draw $j$ uniformly from the first $N$ actual positive zeta ordinates counted with multiplicity, with an independent fair sign. Both draws are independent of the gate and $U$. Let $d_j$ be the distance from $\gamma_j\log 2/(2\pi)$ to the nearest integer. From the cross-route disagreement rate for $(u,v)$ subtract the average of the same-route rates for $(u,u),(v,v)$. For $e<1/2$ the calibrated contrast is

$$
C_N=\frac1{8N}\sum_{r,j}(\ell_r-d_j)_+.
$$

Averaging the two signs makes the contrast in each row the inner product of the difference of the click indicators and its translate on the circle. The click intervals start at the same point, so the indicator difference is supported on one interval of length $\ell_r$. Since $\ell_r\le e<1/2$ and $d_j\le1/2$, its overlap with its translate is $(\ell_r-d_j)_+$. The eight-row peak bound and its two-by-two block give the minimum of $\max_r\ell_r$ over common mountings as $e/\sqrt5$. The diagonal choice $M=\operatorname{diag}(1,-1,0)$ attains the maximum $e$. Hence every mounting has $C_N>0$ exactly when $\min_j d_j<e/\sqrt5$, and some mounting has $C_N>0$ exactly when $\min_j d_j<e$. The strict inequalities express zero overlap length at contact. [Calibration derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321348743)

`NUM` For the first $256$ ordinates, a 112-bit Arb interval calculation encloses the minimum distance in $0.003882146685294\pm4.64\times10^{-16}$, attained at index $172$. The value $e_p$ decreases strictly with $p$. Each prime from $5$ through $19$ has positive calibrated contrast at every mounting. At $23,29,31$ it depends on the mounting, and from $37$ on it vanishes at every mounting. These visibility cutoffs refer to the calibrated disagreement rate. [Interval certificate for the finite catalogue](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321348743)

## A signed pole projection separates eight equal-clock routes {#ou-waist-signed-latitude-readout}

`MODEL / ARGUED` Fix ordered endpoints $A,E$ with $-1<A\cdot E<1$, total angular length $L$, and the closed-loop transport angle $\phi\in(-\pi,\pi)$ measured after returning from $E$ to $A$ along the minor great-circle arc. Take the right-hand direction about $A$ as positive. Consider three open-route legs $(a,b,c)\in(0,\pi/2)^3$ and two signed right turns $\epsilon,\eta\in\{-1,1\}$. This is a signed version of the [four-branch waist inversion](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport). Put $B=b/2$, $U=(L-b)/2$, $d=-\epsilon\eta$, $D=(a+dc)/2$, and $J=(a-dc)/2$. In the starting frame with radial direction $i$ and first tangent $j$, write $Z(x)=\cos(x/2)+k\sin(x/2)$. The positive-scalar lift of open transport is $Z(a)(\cos B-\epsilon j\sin B)Z(dc)$. Factoring out the direct minor-arc rotation gives its scalar and radial components $w,s$ from the endpoint and closed-loop data.

$$
\begin{aligned}
w&=\cos B\cos D=\sqrt{(1+A\cdot E)/2}\,\cos(\phi/2),\\
s&=\epsilon\sin B\sin J=\sqrt{(1+A\cdot E)/2}\,\sin(\phi/2).
\end{aligned}
$$

Put $\kappa=\cos(L/2)$. Opposite turns give $D=U$ and hence $\cos(b-L/2)=2w-\kappa$. The outer legs are $U\pm J$, with $\sin J=s/(\epsilon\sin B)$. Same-sign turns give $J=U$ and hence $\cos(b-L/2)=\kappa+2|s|$. Both turns have sign $\operatorname{sgn}s$ and the outer legs are $U\pm D$, with $\cos D=w/\cos B$. Keep only positive acute solutions and count ordered routes. For each admissible solution, a unique rotation fixing $A$ aligns the raw endpoint with $E$.

Replay the angular vertices at a common regular latitude $u$. Use the metric $du^2+f(u)^2g_{S^2}$ with $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$ and $|u|<\pi/(4\sqrt2)$. Set $\lambda=-f'(u)$ and start with the oriented unit meridian. Identify this direction isometrically with the angular radius at each point. Along a great-circle leg of angular length $\ell$, the unit meridian $m$ and angular tangent $T$ satisfy $\nabla m=f'T$, $\nabla T=-f'm$ per unit angular length, and the great-circle pole is parallel. The parallel vector turns by $\lambda\ell$ in the moving frame, which itself turns by $\ell$. Thus the identified open transport $P_\lambda$ rotates by $(1+\lambda)\ell$ about each leg's pole. Carry the vector continuously through the turns. Put $K=(A\times E)/\lVert A\times E\rVert$. Read the final meridian projection $R=E\cdot P_\lambda A$ and the signed projection $S=(P_0K)\cdot P_\lambda A$ onto the pole carried by the open waist transport. The same signed loop data give a common analyzer $P_0K$.

Pulling each extra leg rotation back to the start gives the lift $Z(dc\lambda)[\cos(\lambda B)-\epsilon j\sin(\lambda B)]Z(a\lambda)$ of $P_0^{-1}P_\lambda$. If $v_0,v_i$ are its scalar and radial components, then $R=2(v_0^2+v_i^2)-1$, with $v_0=\cos(\lambda B)\cos(\lambda D)$ and $v_i=-\epsilon\sin(\lambda B)\sin(\lambda J)$. At a fixed middle angle, exchanging the same-sign outer legs or reversing the first sign of the opposite-turn branch therefore preserves $R$.

`NUM` Take $L=120^\circ$, $A\cdot E=73/625$, and $\phi=2\arctan(5/18)$, so $(w,s)=(18/25,1/5)$. The two middle-angle equations have right-hand sides $47/50$ and $9/10$. The four roots are approximately $34.158067^\circ,40.051556^\circ,79.948444^\circ,85.841933^\circ$, each with two admissible ordered routes. At $\lambda=1/2$, interval arithmetic gives a minimum meridian gap above $0.000114$ between middle angles and a minimum signed gap above $0.001166$ between the eight routes. With an exact route catalogue, latitude and analyzer, a deterministic scalar error strictly below half the respective minimum gap permits unique identification. At half the gap the closest pair can report the same midpoint.

`ARGUED / NUM` Keep $L$ and set $A\cdot E=23/625$, $\phi=0$. Positive legs require opposite turns and $a=c=U$. The roots $b,L-b$ exchange $B,U$, so $R=2\cos^2(\lambda B)\cos^2(\lambda U)-1$ is identical on all four routes at every regular latitude. At $\lambda=1/2$, their four signed projections lie in separate intervals, one per route.

$$
(-4073814,-4073813),\quad (-2752307,-2752306),\quad
(2752306,2752307),\quad (4073813,4073814)
$$

The interval endpoints are in units of $10^{-8}$. All four waist loops have zero transport angle, and the signed latitude projections distinguish the four routes. [Signed inversion, transport products and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324894376)

In the ultrastatic model $-dt^2+g_B$, set light speed to one and use ideal instantaneous turns without pauses. In each latitude the routes have equal length. At a common constant subluminal speed $0<v<1$, their proper times are all $f(u)L\sqrt{1-v^2}/v$, with $L$ in radians. Encoding this clock with the same critical-line ordinates from [@thm-ou-ch03-imported-rh] gives identical $e^{i\gamma\tau}$ on all routes at each zero.

## The least prime-power shell for two consecutive waist turns {#ou-prime-power-waist-turns}

`ARGUED` Fix an odd prime $p$ and the registered Cartesian frame of the actual waist sphere. Its induced metric is the round metric of radius $(\sqrt2-1)/2$, and reflection makes this sphere totally geodesic in the body. Consider successive shortest legs of angles strictly between zero and $\pi/2$. Among the shells of directions with coordinate denominators dividing $p^k$, the least $k$ admitting two consecutive right turns is exactly two. [Round waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

To see the lower bound, put $N=p^2$ and write three consecutive directions as $A/p,B/p,C/p$ with $|A|^2=|B|^2=|C|^2=N$ and integer vectors. Set $U=A\cdot B$ and $V=B\cdot C$. The two tangent projections at the joint are proportional to $A-UB/N$ and $C-VB/N$. A right turn means $N(A\cdot C)=UV$. The acute nonzero leg conditions give $0<U,V<N$. Thus $U=pu$ and $V=pv$ with $1\le u,v<p$. By computing the squared volume after perpendicular projection off $B$,
$$
\det[A,B,C]^2=p^2(p^2-u^2)(p^2-v^2).
$$
The determinant has $p$-adic valuation exactly one. If $B$ were nonzero modulo $p$, it would be isotropic over $\mathbb F_p$, with the isotropic residues of $A,C$ perpendicular to it. Any isotropic vector in $B^\perp$ is a multiple of $B$. An independent such vector would span a two-dimensional totally isotropic space contained in its one-dimensional orthogonal complement. Subtracting suitable multiples of the column $B$ from $A,C$ would therefore make both columns divisible by $p$, a contradiction. Hence $B$ is a signed coordinate axis multiplied by $p$. Conversely, at an axis a right turn is exactly perpendicularity of the projected integer coordinate pairs. Two consecutive right turns on this shell would give consecutive signed coordinate-axis directions, with dot product in $\{-1,0,1\}$. Such a leg cannot be acute and nonzero. This also excludes smaller denominators dividing $p$.

For existence on the next shell, write $p=a^2+b^2+d^2+e^2$ by the four-square theorem, assigning terms so both pairs $(a,b)$ and $(d,e)$ have a nonzero entry. Conjugation of $i$ by $(a+bi+dj+ek)/\sqrt p$ gives a rational direction $C$ whose first coordinate is $(2(a^2+b^2)-p)/p$. After an overall sign choose $c=C\cdot B\in(0,1)$ for $B=(1,0,0)$. The numerator of $c$ is nonzero modulo $p$. Let $A$ have first coordinate $c$ and take its other two coordinates from those of $C$ by a quarter turn. Set
$$
D=cC+B\times C.
$$
Then $D$ is a unit direction and $B\cdot A=B\cdot C=C\cdot D=c$. The turn at $B$ is right by the transverse quarter turn. At $C$ the two tangent projections are proportional to $B-cC$ and $B\times C$, which are perpendicular. Thus $A\to B\to C\to D$ gives two right turns, with all three angles $\arccos c$ and identical physical leg times at a common constant speed. The first coordinate of $D$ is $c^2$, so its reduced denominator is exactly $p^2$. The four coordinates sets are on the same arithmetic shell after clearing to denominator $p^2$.

For $p=5$, take $A=(3,-4,0)/5$, $B=(1,0,0)$, $C=(3,0,4)/5$ and $D=(9,-20,12)/25$. The dot and right-turn relations are exact integer equalities after clearing denominators.

### A denominator obstruction to matching a one-turn route {#ou-prime-power-waist-clock-obstruction}

The equal-angle two-turn route admits a real, equal-length, equal-endpoint one-turn comparison only for one choice of the relative turn signs. For a rational one-turn comparison its common adjacent cosine $c$ must have a reduced denominator with at least two distinct odd prime divisors, each congruent to $1$ or $3$ modulo $8$. In particular the equal-angle construction above has no all-rational one-turn match, even allowing an unrestricted denominator for the one-turn joint.

To prove this, write $A=cB\pm(B\times C)$ and $D=cC\pm(B\times C)$. Their endpoint cosine is $H=c^3\pm(1-c^2)$. A one-turn comparison with acute angles $P,Q$ must satisfy $P+Q=3\arccos c$ and $\cos P\cos Q=H$. Thus $c>1/2$ and, with $K=4c^3-3c$, one must have $H\le(1+K)/2$. The plus sign is impossible because $(1+K)/2-H=(c-1)(2c^2+4c+1)/2<0$. In the minus case, $H>0$ implies $c>3/4$. Conversely, when $H=c^3+c^2-1>0$ the real comparison exists. The upper bound is strict by $(1+K)/2-H=(1-c)(3-2c^2)/2>0$. If the total angle is at most $\pi/2$, the infimum of the product over acute legs with that total is $K$, and $H-K=(1-c)(3c-1)(c+1)>0$. For total angle above $\pi/2$ the infimum is zero. A spherical right triangle with the resulting leg angles can be mounted between the same endpoints.

If both leg cosines are rational, their squared sum and difference give two rational squares:
$$
\begin{aligned}
(\cos P+\cos Q)^2&=[(1+c)(2c-1)]^2[1-2(1-c)^2],\\
(\cos P-\cos Q)^2&=[(1-c)(2c+1)]^2[3-2c^2].
\end{aligned}
$$
Indeed $\cos(P-Q)=2H-K$. Write $c=u/D$ in lowest terms. There must be integer squares $m^2=D^2-2(D-u)^2$ and $n^2=3D^2-2u^2$. An even $D$ gives $m^2\equiv2\pmod 4$, impossible. For odd $D$, $m,n$ are odd and positive, and $r=(n+m)/2$ and $s=(n-m)/2$ give $rs=D(D-u)$. Put $x=1-c\in(0,1/4)$. Then $m/D=\sqrt{1-2x^2}\ge1-2x^2$ and $n/D=\sqrt{1+4x-2x^2}>1+x$, so $D<r<2D$ and $0<s<D$. For an odd prime divisor $p$ of $D$, the congruence $m^2\equiv-2u^2\pmod p$ implies the stated residue condition. Moreover $p$ cannot divide both $r,s$, which would force $p\mid m$. If $D=p^k$, all $k$ factors of $p$ must divide one of $r,s$, contradicting their strict ranges.

The same two square equations constrain composite denominators. Put $h=D-u$. Then $r,s$ are coprime. A common odd prime would divide both $m,n$ and hence $Dh$, although $m^2=D^2-2h^2$ is nonzero modulo any such prime by $\gcd(D,h)=1$. They cannot both be even since $m,n$ are odd and $r+s=n$. With $m<D$, $n<D+2h$ one has $0<r-D<h$, and $rs=Dh$ gives $0<s<h$. Therefore $D$ factors as the coprime product $\gcd(D,r)\gcd(D,s)$, with both factors strictly between one and $h$. Each divides $r-D$ or $s$, respectively. In particular $h^2>D$ and every full prime-power divisor of $D$ is smaller than $h<D/4$. This also excludes $D=3p^k$ for primes $p\ne3$.

For a rational $c$ in the real admissible interval the exact all-rational criterion is that $1-c^2$ be a sum of two rational squares and both displayed square factors be rational squares. Necessity of the carrier condition follows by taking the rational orthogonal reflection that moves the middle vertex to $e_1$. Conversely choose $C=(c,y,z)$ from the carrier condition and construct the three-leg route with the minus sign. The two other squares give rational acute leg cosines $a=\cos P$, $b=\cos Q$. A rational one-turn joint is
$$
X=\frac{(a-Hb)A+(b-Ha)D+(H-K)(A\times D)}{1-H^2}.
$$
The first two terms give the desired endpoint dot products. The Gram determinant is $(1-a^2)(1-b^2)=(H-K)^2$, so the perpendicular component makes $X$ unit. With $1-c=2t/(1+2t^2)$ the simultaneous square test becomes $y^2=4t^4+16t^3-4t^2+8t+1$. The remaining carrier requirement is that $t(2t^2-t+1)$ be a sum of two rational squares. For $t=A'/B'>0$ in lowest terms this means that $A'$, $B'$, and $2A'^2-A'B'+B'^2$ are each sums of two integer squares, since the three factors have no shared odd prime. In particular $A'\not\equiv2B'\pmod7$. Otherwise the identity $4(2A'^2-A'B'+B'^2)=(2B'-A')^2+7A'^2$ would force an odd valuation at seven.

The exact integer replay checks the two-turn construction and the single-shell classification for seven primes.

~~~sh
python3 books/omega-unification/replay/prime-power-waist-turns.py
~~~

## Can equal-time routes transport the same time axis? {#ou-observer-axis-double-waist-split}

Use [The common frame for the two short-arc routes](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-short-leg-clock) to compare the split ratios and the fourth-order error.

**Can a different observer carry the same time axis along both routes?** `MODEL / ARGUED` On the two central great circles of the evolving double waist, construct two tracks of initial total length $L$ and hold the local speed at $v$. One track runs horizontally and then vertically for $L/2$ each. The other splits its horizontal leg in the ratio $\alpha:1-\alpha$ before and after the vertical leg. Both have the same length, and their clocks show the same proper time at a common arrival event. Let $P,Q$ be their spacetime parallel transports from the initial to the final tangent plane. For a future unit time direction $V$ to give the same final vector on both routes requires $Q^{-1}PV=V$. In the plane spanned by time and the two angular directions, represent a time axis by a positive definite symmetric two-by-two matrix of determinant one. The spin matrix $G$ of relative transport acts by $V\mapsto GVG^{\mathsf T}$. Its half-trace $H=\operatorname{tr}(G)/2$ provides a test. For $|H|<1$ there is a unique future unit time axis in this plane that works. For $|H|>1$ every timelike input distinguishes the transports. At the boundary the identity fixes every time axis, while a nonidentity parabolic transformation fixes only a null direction.

In the specified double-waist field let $z=L/v$. The central spatial scale $A$ has an initial second time derivative $u=A''(0)$ that varies linearly with the matter coupling. At the unique coupling $\lambda_0$ where it vanishes, $W_0=A^{(4)}(0)>0$. For any fixed admissible coupling and split $\alpha=1/2$, all sufficiently short tracks give $H>1$. Retuning the coupling at each size produces an open interval of width proportional to $z^6$ in which exactly one in-plane time axis agrees. Other spatial directions still detect a rotation. The interval is displaced from $\lambda_0$ by a term of second order. If a positive zero ordinate $\gamma$ sets $L=2r\arctan(1/(2\gamma))$ with fixed waist radius $r$, the required coupling resolution scales as $\gamma^{-6}$.

Repeat the experiment at $\alpha=1/4$. Allow each split its own observer and use the same matter coupling for both. Let $\ell_\alpha$ be the infimum, over future unit inputs, of the relative rapidity between the two transported outputs. It vanishes for elliptic and parabolic transport and equals $2\operatorname{arcosh}|H|$ for hyperbolic transport. The centers of the agreement intervals for these two splits separate at second order. Over a compact interval of admissible couplings containing the exceptional coupling in its interior and sharing a smooth local development, the sharp lower bound is $\inf_\lambda\max(\ell_{1/2},\ell_{1/4})=13\sqrt2\,v W_0 z^4/5120+o(z^4)$. At least one experiment therefore distinguishes one right turn from two even when the observer velocities can be chosen independently. [Lorentz matrices, fixed time axes and the sharp two-split bound](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368884908)

One experiment uses just a single pair of polygonal routes. Keep half the arclength horizontal and half vertical, and split the horizontal part equally between the start and end of the two-turn route. Draw a size $X$ and scale the drawing to $z=hX$ with a common time scale $h$. Hold the coupling fixed across a batch, allowing each size its most favorable timelike input. Write $s$ for the largest size and $m_j=\mathbb E X^j$. The preparation from positive zero ordinates, counted with multiplicity, uses $X=a^2/(a^2+\gamma^2)$ with $a=15/2$ and weights proportional to size. Average the least relative rapidity at each size, then tune the coupling for the entire batch. The minimum is

$$
\frac{5\sqrt2}{192}vW_0(s^2m_2-m_4)h^4+O(h^6).
$$

`ARGUED` Setting $u=-5W_0h^2 k/24$ leaves $\mathbb E[X^2|X^2-k|]$ in the fourth-order term, with a remainder uniform for $0\le X\le s$. A median of the squared sizes after reweighting by $X^2$ minimizes this average. If the largest size carries more than half the reweighted mass, its square is the unique median, and each smaller positive size still contributes. `CERT` For the full law and the positive three-mode preparation that matches its first five moments, the largest sizes carry about $0.810309$ and $0.831793$ of the reweighted mass, respectively, both strictly above one half. The three-mode maximum is smaller. After optimizing separately, the difference in mean rapidities is $(C+O(h^2))vW_0h^4$, with $C=(5\sqrt2/192)m_2(s_{\mathrm{full}}^2-s_{\mathrm{three}}^2)\approx2.02949\times10^{-7}$. The clocks agree on both routes while their transported directions give a measurement of the preparation. [Uniform remainder, weighted majorities, and coefficient replay](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7369447395)
