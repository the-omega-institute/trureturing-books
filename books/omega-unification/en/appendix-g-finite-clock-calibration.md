# Calibrating a Clock from Splits and Angular Speed

[Additivity of the orthogonal clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## Calibration from finitely many splits {#ou-clock-discrete-splits}

`ARGUED` Fix $L>0$ and an integer $M\ge2$, and put $d=L/M$. Let $F_k$ be the clock readings on the grid $kd$, $0\le k\le M$, with $F_0=0$. If all splits with $i+j\le M$ have error at most $\varepsilon$, the sharp guarantee for the best uniform grid fit is $\varepsilon(1-2/(2M-1))$. The pairwise bound uses $\gcd(i,j)$ in units of $d$. Distinct positive indices have $i+j\le2M-1$, so the largest admissible bound is at $(M-1,M)$. It is attained by $F_0=0$, $F_k=\varepsilon$ for $0<k<M$ and $F_M=3\varepsilon$.

For tests using one unit leg, suppose $|F_{k+1}-F_k-F_1|\le\varepsilon$ for every $1\le k<M$, and write $e_k=F_{k+1}-F_k-F_1$. Then $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$. Choosing opposite extremal signs on the two blocks attains the bound for each pair, with $F_1=\varepsilon$ giving nondecreasing readings. The resulting worst possible best grid fit has error

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

The maximum in the larger index occurs at $j=M$. The remaining index lies on either side of $\sqrt{2M^2+M}-M$, subject to the grid bounds. For $\varepsilon>0$, the error divided by $\varepsilon M$ tends to $6-4\sqrt2$. [Sharp grid fits and interpolation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## Calibrating the additive clock with three fixed gate addresses {#ou-native-prescribed-orthogonal-legs}

§38.18 of *Geometric Intuition of Quantum Computing* assigns the address $30030$ to conjugation by $r=(1+i+j+k)/2$, $14$ to conjugation by $s=(1+i-j-k)/2$, and $910$ to conjugation by $sr=(1+i-j+k)/2$. The direct action therefore reaches the signed endpoint of the two-step action. `ARGUED` Every ordered pair $0<a,b<\pi/2$ occurs as the leg angles of an exact right corner for these addresses when the real unit preparation may vary.

To see the full range, write the preparation as $Q=w+X$ and use coordinates $(k,i,j)$ for $X$. Set $D_1=1-\cos a$, $D_2=1-\cos b$. The conjugation axes for the three overlaps in the initial frame are $(1,1,1)/\sqrt3$, $(1,-1,-1)/\sqrt3$, and $(1,1,-1)/\sqrt3$. The second one is the axis of $r^{-1}sr$. Each overlap deficit is $3/2$ times the squared distance of $X$ from its axis. Put $X=(\ell,(m+z)/\sqrt2,(m-z)/\sqrt2)$ and set $p=-\sqrt{2/3}\ell+m/\sqrt3$, $q=\sqrt{2/3}\ell+m/\sqrt3$. The first two deficits are $3(p^2+z^2)/2$ and $3(q^2+z^2)/2$. Write $N=\|X\|^2$ and $D_3$ for the direct deficit. Then
$$
N=\frac98(p^2+q^2)+\frac34pq+z^2,\qquad
D_3=\frac32\left[N-\left(\frac{\ell}{\sqrt3}+\sqrt{\frac23}z\right)^2\right].
$$
The right-angle condition is $E=D_1+D_2-D_3=D_1D_2$. At $z=0$ we have $E=-3pq/2$. Hold $p^2+z^2=2D_1/3$ and $q^2+z^2=2D_2/3$. Start with $p<0<q$ at $z=0$. Move $z$ down to $-\sqrt{2\min(D_1,D_2)/3}$, switch the smaller square root through zero, and return $z$ to zero. Keep the other square root on its initial branch, including in the equal-deficit case. Then $q-p\ge0$ throughout and $\ell z\le0$.

Initially $E=\sqrt{D_1D_2}>D_1D_2$. The initial norm $N=3(D_1+D_2)/4-\sqrt{D_1D_2}/2$ is at most $\max(D_1,D_2)<1$. In fact, on dividing by the maximum, the bound follows from $3(1+h^2)/4-h/2\le1$ for $h=\sqrt{\min(D_1,D_2)/\max(D_1,D_2)}\in[0,1]$. If the path continues inside the unit ball, its final value is $E=-\sqrt{D_1D_2}$. If it first reaches $N=1$, the norm formula gives $1\le D_1+D_2-2z^2$, so $z^2<1/2$ and $\ell^2\le1$. Since $\ell z\le0$, the direct squared axial component is at most $1/3$. Then $D_3\ge1$ and $E\le D_1+D_2-1<D_1D_2$. Continuity gives the required corner at $N<1$. Use $w=\sqrt{1-N}$ to complete the preparation.

Consequently, if one nonnegative scalar reading depends only on the arc angle across preparations and is exactly additive at every such corner, this fixed gate comparison supplies every pair of positive logarithmic lengths. Writing $x=-\log\cos a$ turns the relation into ordinary addition. The resulting scalar clock is $Kx$, where $K\ge0$. This follows because a nonnegative additive function on positive arguments is monotone and its rational multiples determine all real arguments. For zero-ordinate calibration, the imported critical-line theorem [@thm-ou-ch03-imported-rh] gives the nontrivial zeros as $1/2+i\gamma$. Take $a,b$ to be the Cayley angles of the corresponding zeros. The full-range rigidity uses the real preparation family just constructed. Proper time and frame transport retain their own observables.

## The constant-speed clock on a finite band {#ou-clock-constant-speed-band}

`ARGUED` At constant angular speed $v>0$, the elapsed time in logarithmic coordinate is $f(x)=\arccos(e^{-x})/v$. Its uniform composition defect on $x+y\le L$ is exactly $\varepsilon_L=2f(L/2)-f(L)$ by strict concavity. For this concave reading the pairwise fitting objective increases with the larger coordinate $y$, so its largest value uses $y=L$. The optimal slope is $K=f'(x_*)$, where $x_*$ uniquely solves $(L+x_*)f'(x_*)=f(x_*)+f(L)$. The residual takes opposite extremal values at $x_*$ and $L$.

Set $s=\sqrt2-1$. As $L\downarrow0$, the optimum satisfies $x_*/L\to s^2$, and its uniform error is

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

Substituting $x=tL$ and expanding $\arccos(e^{-x})$ gives the leading objective $(\sqrt t-t)/(1+t)$, whose maximum at $t=s^2$ stays nondegenerate. The first correction there is $s^2/12$. Since $\varepsilon_L\sim s\sqrt{2L}/v$, the ratio $E_L/\varepsilon_L$ tends to one half. [Attaining slope and asymptotic coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910) <a id="ou-waist-signed-batch-calibration-details"></a>In the [calibration against a labeled reference batch](appendix-g-waist-spin-calibration.md#ou-waist-signed-batch-calibration), a shared reference height also yields the threshold for clock wraparound.

## Gain and exposure laws of a circle shutter

The ideal shutter gives a distribution of exposure times that can then be compared with the phases in a finite prime-clock catalogue. Draw a phase by normalized arc length on a circle of circumference $1$. A full-travel shutter is a function $g$ into $[0,1]$ that attains both endpoints. A gain bound $L$ limits changes in its reading in terms of the shortest arc distance by $|g(s)-g(t)|\le L\,d(s,t)$.

::: {.theorem #thm-ou-circle-shutter-output-laws title="Minimum gain and attainable output laws of a circle shutter" lean="D5/S3/Observer/Conditioning/TriangleShutterRigidity.triangle_shutter_rigidity D5/S3/Observer/Conditioning/ShutterOutputMeasures.shutter_output_measures"}
Every full-travel shutter requires a gain bound of at least $2$. A bound of $2$ holds exactly for the functions $g(t)=2d(t,a)$ with some phase $a$. Each such triangular shutter has uniform output on $[0,1]$. More generally, let $L\ge0$ and let $\mu$ be a Borel probability carried by $[0,1]$. There exists a full-travel shutter with Lipschitz bound $L$ and output law $\mu$ exactly when $2|E|\le L\mu(E)$ for every Borel set $E\subseteq[0,1]$. Here $|E|$ is real Lebesgue measure.
:::

::: proof
Cut the phase circle at a zero reading and a unit reading. Each of the two arcs covers the full interval. On each arc, $L$ times the length of the preimage of $E$ is at least $|E|$. Taking $E=[0,1]$ gives $L\ge2$. At gain $2$ each arc must cover half the circle at constant slope. For the converse, the measure lower bound gives the generalized quantile of $\mu$ a Lipschitz bound of $L/2$. Apply the quantile to the uniform output of a triangular shutter to obtain $\mu$. An atom gives a flat segment of the quantile. The full proof is checked by the Lean kernel.
:::

For example, at $L>2$ a shutter may produce a uniform value with weight $2/L$ and spend the remaining weight at zero. The phases and empirical output law of a finite catalogue still depend on its calibration.

## Reference readings with an unknown noise law {#ou-orthogonal-unknown-noise-reference}

Zero-increment references extend the signed-arc comparison to an instrument with an unknown noise law. [Reference readings with a Gaussian instrument](appendix-a-two-shape-tangent-clocks.md#ou-orthogonal-variance-reference-clock)

`ARGUED` Keep the signed one-arc and two-orthogonal-leg preparations, with lengths $\ell_1,\ell_2>0$ and sign-disagreement probability $0<q\le1$. The one-arc signal $X_1$ has equal masses at $\pm\epsilon(\ell_1+\ell_2)$. The two-leg signal $X_2$ splits total mass $1-q$ on those points and total mass $q$ on $\pm\epsilon(\ell_1-\ell_2)$. Coincident atoms are added. Within each experiment the same unknown symmetric noise law $\nu$ with second moment at most $V>0$ supplies independent noise to $n$ signal readings and supplies $m$ independent zero-increment references. The two worst error probabilities each range over the allowed instrument laws. Write $R_{n,m}(\epsilon)$ for the smallest achievable maximum of those errors, allowing randomized tests.

For sufficiently small $\epsilon$ and positive $n,m$, constants $c,C>0$ depending on the fixed preparation and $V$ give
$$
\frac14e^{-C\epsilon^4\min(n,m)}
\le R_{n,m}(\epsilon)
\le \min\left(\frac12,\exp\left[-\frac{c\epsilon^4}{1/n+1/m}\right]\right).
$$

Set $t=1/\sqrt V$. For $Z$ drawn from $\nu$, the cosine mean $\phi_\nu(t)$ is at least $1-t^2\mathbb E Z^2/2\ge1/2$. Put $f_j=\mathbb E\cos(tX_j)$. The gap is $f_2-f_1=2q\ell_1\ell_2t^2\epsilon^2+O(\epsilon^4)$, and the signal cosine mean is $\phi_\nu(t)f_j$. Subtract $(f_1+f_2)/2$ times the reference cosine mean from the signal cosine mean, using sample means for both. The expectation on either hypothesis has the appropriate sign and absolute value at least $(f_2-f_1)/4$. Hoeffding's inequality for the independent bounded readings gives the upper bound.

For the lower bound, let $G$ be Gaussian with variance $V/2$ and let $p_j$ be the density of $G+X_j$. A common instrument law $G$ makes only the $n$ signal readings informative. Another pair of experiments uses instrument laws $G+X_2'$ and $G+X_1'$ respectively, with independent copies. Both are allowed at small $\epsilon$. The signal law is then the same convolution in both experiments. Only the $m$ reference readings are informative. To estimate the separation, let $g$ be the density of $G$, $\sigma^2=V/2$, and $W_j=X_j/\epsilon$ for $\epsilon>0$. An independent copy $W_j'$ gives
$$
\int (p_j/g-1)^2g
=\mathbb E\exp(\epsilon^2W_jW_j'/\sigma^2)-1
=O(\epsilon^4).
$$
The linear term vanishes by centering, and Jensen's inequality bounds $p_j/g$ below by $\exp(-\epsilon^2\mathbb E W_j^2/(2\sigma^2))$. Thus $D_{\mathrm{KL}}(p_1\Vert p_2)\le\int(p_1-p_2)^2/p_2=O(\epsilon^4)$. Additivity and the testing bound $\max(\text{two errors})\ge e^{-D_{\mathrm{KL}}}/4$ give the lower bound using the smaller informative batch.

If either batch is absent, these constructions make the observed laws equal for sufficiently small $\epsilon$, and the risk is $1/2$. Uniform consistency as $\epsilon\to0$ is equivalent to $\epsilon^4\min(n,m)\to\infty$. With the frozen RH input in [@thm-ou-ch03-imported-rh], the actual zero height $\gamma$ gives $\epsilon=2\arctan(1/(2\gamma))\asymp\gamma^{-1}$. For this preparation a fixed sufficiently small target error requires order $\gamma^4$ readings in each batch.

## Clock gaps, single gain and reconstruction thresholds on orthogonal detours

<a id="mirror-arc-orthogonal-octant-clock-matching"></a><a id="schedule-orthogonal-octant-clock-matching"></a>

**When can one orthogonal great-circle step and a detour of two orthogonal steps on $S^3$ finish with matching clocks?** `MODEL` Take the ultrastatic metric $ds^2=-dt^2+R^2d\Omega_3^2$ with unit light speed. In unit rotor coordinates put $p=1$, $q=i$ and $m=j$. Compare $p\to q$ with $p\to m\to q$ along minor great-circle arcs. Each leg joins orthogonal endpoints and has length $L=\pi R/2$. The two detour tangents at $m$ are also perpendicular. The common endpoints here are orthogonal to one another. The clocks leave the same event and arrive at $q$ at coordinate time $T$. Allow waiting and ideal speed changes, with forward travel along the guides and speed cap $0<w\le1$.

`ARGUED` Set $f(v)=v/(1+\sqrt{1-v^2})$, with $f(0)=0$. For a route of length $\ell$ and $T\ge\ell/w$, concavity gives the largest proper time $T\sqrt{1-(\ell/T)^2}$, attained at constant speed. The clock loss is $\int f(v)\,ds$, so the smallest proper time is $T-\ell f(w)$, attained at the cap with a wait for the remaining time. Varying the cruising speed continuously from the mean speed to the cap and filling the remaining time with a wait realizes every intermediate reading. Thus, provided the detour is feasible, $T\ge2L/w$, the clocks can match exactly when
$$
2 f(2L/T)\le f(w).
$$
The greatest possible direct-route loss must cover the least detour loss. With lightlike segments allowed and $w=1$, the threshold is $T\ge5L/2$. At equality the direct route requires a lightlike segment with zero proper time.

For a strictly timelike example take $T=10L/3$ and $w=12/13$. The detour cruises at $3/5$, while the direct route waits $9L/4$ and then travels at $12/13$. Both clocks read $8L/3$. Separately parallel transport a spatial unit vector for the round metric. Starting along $i$, it finishes along $-1$ on the direct leg and along $-j$ after traveling via $j$. These final pointers have Euclidean separation $\sqrt2$. A pointer starting along $k$ stays along $k$ on both paths. Thus a choice of measured direction decides whether the routes are distinguishable even with the same endpoint events and proper time.

<a id="mirror-arc-orthogonal-area-uniform-detour"></a>

**Can a single fixed area reading identify the two-arc detour when its midpoint direction is unknown?** `MODEL` Use the [clock-matched orthogonal routes](#mirror-arc-orthogonal-octant-clock-matching). On the round three-sphere of radius $R$, choose orthogonal unit directions $p,q$. The direct route runs from $Rp$ to $Rq$. The detour passes through $Rm$, where $m$ is any unit vector in $\operatorname{span}(p,q)^\perp$. Each leg follows the short great-circle arc, with waits allowed. Choose a unit two-form $B$ and use the Euclidean inner product on bivectors to record

$$
I_B(\Gamma)=\frac12\int_\Gamma\langle B,x\wedge dx\rangle .
$$

For the unit area form of an oriented plane this measures the signed area integral of the projection onto that plane. Both open paths use the same origin and endpoints, so the difference of their readings is independent of the origin. Waiting and orientation-preserving reparameterization preserve the reading.

`ARGUED` For orthogonal unit vectors $u,v$, set $x=R(u\cos\theta+v\sin\theta)$ and integrate from $0$ to $\pi/2$. This gives $\tfrac12\int x\wedge dx=(\pi R^2/4)u\wedge v$. Add the readings on the two detour legs and subtract from the direct reading to obtain

$$
\Delta_B(m)=\frac{\pi R^2}{4}\langle B,p\wedge q-(p-q)\wedge m\rangle .
$$

With $B=p\wedge q$ the gap is $\pi R^2/4$ for every $m$. This setting also maximizes the worst-case absolute gap. Write $a=\langle B,p\wedge q\rangle$ and represent the linear functional $m\mapsto\langle B,(p-q)\wedge m\rangle$ by $b\in\operatorname{span}(p,q)^\perp$. As $m$ ranges over its circle the functional covers $[-\|b\|,\|b\|]$. The normalized minimum absolute gap is $\max(0,|a|-\|b\|)\le1$, with equality only for $B=\pm p\wedge q$. Thus in the endpoint plane a single reading with absolute error at most $\epsilon$ always distinguishes the two routes for $\epsilon<\pi R^2/8$. At equality their error intervals first meet. Recording the projected path supplies an additional test for routes already matched by endpoints and clocks.

<a id="mirror-arc-area-midpoint-tolerance"></a>

**How far may the intermediate direction depart from orthogonality while the endpoint-plane area still separates the routes?** `MODEL` In the [signed area experiment in the endpoint plane](#mirror-arc-orthogonal-area-uniform-detour), keep the orthogonal unit vectors $p,q$ and allow a general unit waypoint direction $m$. Require $|\langle p,m\rangle|,|\langle q,m\rangle|\le d$, retaining the short great-circle arc on each leg. The tolerance $d$ is measured in dot products. Subtracting the detour reading from the direct reading gives the signed projected area of the closed route $Rp\to Rq\to Rm\to Rp$.

`ARGUED` If $m$ lies outside the endpoint plane, the three directions determine a spherical triangle with interior on the round sphere in $\operatorname{span}(p,q,m)$. Let $h$ be the unit direction of the component of $m$ perpendicular to the endpoint plane. Orient this three-space by $(p,q,h)$, so $\langle m,h\rangle>0$. The convex triangle bounded by the three short arcs consists of normalized nonnegative combinations of $p,q,m$ on that sphere. The order $p,q,m$ gives the outward orientation since $\det(p,q,m)>0$. Throughout the interior the outward unit normal $n=x/R$ has $\langle n,h\rangle>0$. Stokes' formula gives the signed projected area as $\int\langle n,h\rangle\,dA$ over the triangle, which is strictly positive.

For $0\le d<1/\sqrt2$, the inequality $|\langle p,m\rangle|^2+|\langle q,m\rangle|^2\le2d^2<1$ puts every admitted waypoint outside the endpoint plane. The short arcs depend continuously on their endpoints, and the admitted set is compact. The gap therefore has a strictly positive minimum depending on $d$. At $d=1/\sqrt2$, choose $m=(p+q)/\sqrt2$. The two short legs then divide the direct arc in half, giving zero gap. Thus $1/\sqrt2$ is the exact threshold for loss of worst-case distinguishability under this dot-product tolerance. The spatial curves coincide in the boundary example. A further measurement of dwell time would require a clock protocol at the midpoint.

<a id="mirror-detour-area-sharp-midpoint-gap"></a>

**How accurate must the area instrument be when both midpoint dot products have tolerance $d$?** `MODEL` In the [near-orthogonal midpoint experiment](#mirror-arc-area-midpoint-tolerance), take $0\le d<1/\sqrt2$ and write $a=\langle p,m\rangle,\ b=\langle q,m\rangle$. The minimum gap between the endpoint-plane area readings of the two routes is

$$
G(d)=R^2\left(\frac{\pi}{4}-\frac{d\arccos d}{\sqrt{1-d^2}}\right).
$$

`ARGUED` Use nonnegative weights $s=1-u-v,u,v$ and set $z=sp+uq+vm$. The map $Rz/\|z\|$ parameterizes the spherical triangle from the planar domain $D=\{u,v\ge0,\ u+v\le1\}$. Let $h$ point along the component of $m$ outside the endpoint plane and put $c=\sqrt{1-a^2-b^2}>0$. In the basis $(p,q,h)$ with $h$ unit, $\det(z,q-p,m-p)=c$. Radial projection gives the area element $R^2 c\,du\,dv/\|z\|^3$. Multiply by the component $vc/\|z\|$ of the outward unit normal along $h$ to obtain the signed projected area

$$
R^2(1-a^2-b^2)\int_D\frac{v\,du\,dv}{(s^2+u^2+v^2+2v(sa+ub))^2}.
$$

For $|a|,|b|\le d$ the prefactor is smallest at $1-2d^2$ after removing $R^2$, and the denominator in the integral is pointwise largest at $a=b=d$. Hence the minimum area occurs when both dot products equal $d$. For $d>0$, lowering either dot product strictly reduces the denominator throughout the interior.

At this worst midpoint the central angle of each leg is $\arccos d$. For a short arc from unit direction $x$ to $y$, its signed endpoint-plane reading is $R^2\theta\langle p\wedge q,x\wedge y\rangle/(2\sin\theta)$ with $\theta=\arccos\langle x,y\rangle$. The two bivector inner products both equal $d$. Subtracting the sum from the direct reading $\pi R^2/4$ gives $G(d)$. A single area reading with absolute error strictly below $G(d)/2$ therefore guarantees discrimination. At equality the error intervals for the direct route and a worst-case detour touch.

<a id="mirror-arc-area-phase-optimal-coupling"></a>

**If area is observed through a periodic phase, which coupling best distinguishes the routes?** `MODEL` Use the [area experiment with near-orthogonal waypoint directions](#mirror-detour-area-sharp-midpoint-gap). Take $0<d<1/\sqrt2$. Fix the area origin and phase reference and let the instrument return the unit complex number $\exp(i\kappa I(\Gamma))$ for route $\Gamma$, with adjustable $\kappa>0$. Here $I$ is the signed spatial area integral in the oriented endpoint plane. On every wait, including at the endpoints, $dx=0$, so the assumed area-only detector acquires no phase during that wait.

`ARGUED` Let $L=G(d)$ be the minimum area gap found above. Write $a,b$ for the waypoint dot products with the endpoint directions and $f(x)=\arccos(x)/\sqrt{1-x^2}$. The direct area minus the detour area is $R^2[\pi/4-(b f(a)+a f(b))/2]$. The function $f$ is positive and decreasing on $(-1,1)$. Substitution $x=\cos\theta$ gives $\theta/\sin\theta$, whose derivative has the sign of $\sin\theta-\theta\cos\theta>0$. Hence $b f(a)$ and $a f(b)$ are each bounded below by $-d f(-d)$ and both attain it at $a=b=-d$. Every point of $[-d,d]^2$ gives an admissible unit waypoint direction. By continuity the area gaps fill $[L,U]$ with $U=R^2[\pi/4+d f(-d)]$.

For gap $\Delta$ the phase chord has length $2|\sin(\kappa\Delta/2)|$. A positive worst-case chord requires the entire interval $[\kappa L,\kappa U]$ to lie between consecutive multiples $2k\pi,2(k+1)\pi$. For a fixed feasible $k\ge0$, the smallest angular distance to either multiple is the lesser of $\kappa L-2k\pi$ and $2(k+1)\pi-\kappa U$. Equalizing them gives its maximum $\pi[1-(2k+1)(U-L)/(U+L)]$. This decreases with $k$, so the global optimum is

$$
\begin{aligned}
\kappa_* &= \frac{2\pi}{L+U}, \\
\min_{\Delta\in[L,U]}|1-e^{i\kappa_*\Delta}| &= 2\sin\!\left(\frac{\pi L}{L+U}\right).
\end{aligned}
$$

With error measured by absolute distance in the complex plane, an error strictly below half this worst-case chord guarantees separation of the direct route and every admitted detour.

<a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a>

**On the [clock-matched orthogonal arcs](#mirror-arc-orthogonal-octant-clock-matching), can one transport agree perfectly while a phase readout distinguishes the azimuth?** `MODEL` Fix a left-invariant frame on $S^3=SU(2)$ and put $\omega=x^{-1}dx$. Transport a matrix pointer by $dU=-\omega U$. A separately calibrated scalar phase probe integrates the real one-form $\alpha_a=\langle a,\omega\rangle$ along a chosen frame direction $a$. Every route from $p=1$ to $q=i$ gives the same first transport $q^{-1}p=-i$, by direct differentiation of $x^{-1}p$.

`ARGUED` On a great circle $x=x_0\exp(un)$ one has $\omega=n\,du$. The direct leg has generator $i$, while the two legs via $m=j\cos\phi+k\sin\phi$ have generators $m$ and $-mi$. Each leg has parameter length $\pi/2$. Going forward along the detour and back along the direct leg gives the vector of component integrals

$$
V=\oint\omega=\frac{\pi}{2}\bigl[-i+(\cos\phi-\sin\phi)j+(\sin\phi+\cos\phi)k\bigr].
$$

The $i$ component is always $-\pi/2$. Read the scalar phases $e^{i\lambda V_j}$ and $e^{i\lambda V_k}$ in the $j,k$ directions. For $0<\lambda<\sqrt2$ both can be unwrapped using the principal arguments. The midpoint follows from $\cos\phi=(V_j+V_k)/\pi$ and $\sin\phi=(V_k-V_j)/\pi$.

The full connection satisfies $d\omega+\omega\wedge\omega=0$. For left-invariant vector fields $X,Y$ its scalar component has $d\alpha_a(X,Y)=-\langle a,[X,Y]\rangle$, using the bracket in the chosen frame. Selecting this frame and measuring the scalar connection is an independently specified operation. Its predicted phase and the final matrix transport are separately testable.

<a id="mirror-arc-octant-spin-connection-strength"></a>

**On the same [orthogonal arcs](#mirror-arc-orthogonal-projected-maurer-cartan-phase), how does a closed pointer reading change with the connection it follows?** `MODEL` Put $\omega=x^{-1}dx$ in a fixed left-invariant frame and take spin connection $A_t=t\omega$ for a calibrated real parameter $t$. Its curvature is $t(t-1)\omega\wedge\omega$. In the adjoint representation on tangent vectors, left-invariant fields obey $\nabla_XY=t[X,Y]$. Thus $t=1/2$ gives the Levi–Civita connection of the bi-invariant round metric.

`ARGUED` Compare $1\to i$ with $1\to j\to i$, calibrating the latter by the inverse direct transport. The three forward leg generators are $i,j,k$, each with arc parameter length $\pi/2$. Write $c=\cos(\pi t/2)$ and $s=\sin(\pi t/2)$. The spin loop and its half-trace are

$$
W_t=(c+si)(c-sk)(c-sj),\qquad \tfrac12\operatorname{tr}W_t=c^3+s^3.
$$

Rotating the intermediate direction about the $i$ axis conjugates the loop and preserves this trace. On $0\le t\le1$ the values at $t$ and $1-t$ agree. The unique minimum $1/\sqrt2$ occurs at $t=1/2$, giving a $\pi/2$ turn of the vector pointer.

The vector transport returns every pointer direction exactly when $|c^3+s^3|=1$. A pointer along the rotation axis returns for any $t$. Since $|c|^3+|s|^3\le1$ with equality only for $cs=0$, this occurs exactly at integer $t$. The spin loop is $W_t=+1$ for $t\equiv0,1\pmod4$ and $W_t=-1$ for $t\equiv2,3\pmod4$. At $t=4$, for example, the spin loop returns to $+1$ for every rotated octant, yet the curvature is nonzero. The shapes of the loops available to the measurement matter when inferring the geometry.

<a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a>

**When all [two-step orthogonal detours](#mirror-arc-orthogonal-octant-clock-matching) have matched clocks, can endpoint pointers tell how many intermediate directions were available?** `MODEL` Fix $p=1,q=i$ and take $m(\phi)=j\cos\phi+k\sin\phi$ on their common orthogonal circle. Among the twenty-four signed Hurwitz labels this circle contains exactly $\pm j,\pm k$. Compare a uniform choice of these four midpoints with a uniform choice on the circle. Choose the midpoint once per run and transport several spin pointers along that same detour, each initially polarized along $i$. Calibrate the endpoint by the inverse direct transport. The resulting Bloch vector is $-m(\phi)$, an equatorial pure state of azimuth $\phi+\pi$ in a basis with polar axis $i$.

`ARGUED` For $h$ such pointers the density matrix element indexed by bit strings $a,b$ contains a phase $e^{i(|a|-|b|)(\phi+\pi)}$, where $|a|$ counts the ones. Both preparations have vanishing Fourier harmonics of orders one through three. Every joint endpoint measurement therefore has identical outcome laws for $h\le3$. For $h=4$ the difference of the averaged states is

$$
\rho_{\rm native}-\rho_{\rm circle}
=\frac{|0000\rangle\langle1111|+|1111\rangle\langle0000|}{16}.
$$

Their trace distance is $1/16$. The optimal success probability for a single equal-prior decision is $17/32$, attained by resolving the symmetric and antisymmetric superpositions of these two strings. If the directions are redrawn independently for the pointers, both preparations yield tensor powers of the same one-pointer average at any copy count. The four-pointer threshold refers to the shared direction and fixed initial polarization specified here.

<a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a>

**How strongly can a joint spin preparation distinguish the four native detours from the continuous circle, given the same intermediate direction on both probes?** `MODEL` Keep the inverse direct transport for calibration as in the [fixed-polarization experiment](#mirror-arc-orthogonal-four-native-detour-azimuths). Relative transport makes a quarter turn of the Bloch sphere about an equatorial axis. Its azimuth $\theta$ differs by a fixed quarter turn from that of the midpoint. Choose the basis so $e^{4i\theta}=1$ at the four native axes. A spin lift is

$$
U_\theta=\frac{I-i(e^{-i\theta}|0\rangle\langle1|+e^{i\theta}|1\rangle\langle0|)}{\sqrt2}.
$$

Both probes undergo this transport in parallel with the same unknown midpoint. An external reference is allowed. An overall sign on the lift leaves each unitary conjugation unchanged.

`ARGUED` A single use on any input has conjugation harmonics of order at most two, so the two averages agree. With two uses only the positive and negative fourth harmonics contribute to their difference. Write $A=|00\rangle\langle11|$. Native minus circular averaging gives the channel difference $\Delta(X)=(AXA+A^\dagger X A^\dagger)/4$, with identities on the reference if present. In input blocks labeled by the two spins, the trace norm of the output difference is $\|X_{11,00}\|_1/2$. Input positivity bounds $\|X_{11,00}\|_1\le\sqrt{p_{11}p_{00}}\le1/2$, where $p_{aa}=\operatorname{tr}X_{aa,aa}$. Thus the greatest trace distance is $1/8$, giving optimal equal-prior success $9/16$. The probe input $(|00\rangle+|11\rangle)/\sqrt2$ attains it. This threshold concerns two parallel transports with a freely chosen input and a joint endpoint measurement.

<a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a>

**With controls between repeated transports of one pointer, how soon can discrete detour azimuths be distinguished?** `MODEL` Use the [spin operator of the orthogonal detours](#mirror-arc-orthogonal-two-entangled-detour-probes) with the same $\theta$ throughout a run. Compare a reference-aligned uniform grid of $2r$ azimuths with a uniform circle, for $r\ge1$. The four native directions have $r=2$. Each use applies the ordinary forward transport. Ancillas, intermediate measurements and controls conditioned on recorded outcomes are allowed, with no independent access to the unknown angle.

`ARGUED` Preserve intermediate measurements coherently in auxiliary registers until the end. After $k$ uses the amplitude has Fourier degree at most $k$ in the azimuth, and the output density matrix has degree at most $2k$. For $k<r$ the two averages agree on every accessible harmonic. At $k=r$ only orders $\pm2r$ distinguish the laws. They pair the two extreme amplitude histories that select the raising term at every use or the lowering term at every use. Factor their common amplitude $(-i)^r2^{-r/2}$ out of the resulting vectors and call the remaining vectors $u_+,u_-$. Their squared norms are bounded by the opposite initial polarization probabilities at the first use, since later operations are contractions. The difference of the averaged outputs is $2^{-r}(|u_+\rangle\langle u_-|+|u_-\rangle\langle u_+|)$, giving trace distance at most $2^{-r-1}$.

Start with $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ and flip the bit between successive uses. The extreme histories each have norm $1/\sqrt2$ after factoring and end in orthogonal states. This attains the bound, giving optimal equal-prior success $1/2+2^{-r-2}$. With the four Hurwitz midpoints, two transports and one intervening flip attain $9/16$, matching the parallel two-pointer experiment.

<a id="mirror-arc-shared-unknown-reference-two-detours"></a>

**If the four native azimuths are misaligned with the laboratory, can [repeated spin transport](#mirror-arc-orthogonal-repeated-turn-query-limit) still reveal the grid?** `MODEL` In each run the entire grid has a uniform offset $\theta_0$. Each route chooses uniformly among the four grid points. The two choices are independent of each other and of the shared offset $\theta_0$. The alternative assigns independent uniform continuous azimuths to the two routes. Repeated uses of one route apply its fixed transport. The sequence of routes to be queried is specified in advance. Either individual route has a uniform circular marginal under both preparations.

`ARGUED` For a harmonic $e^{i(k\theta_1+l\theta_2)}$, grid averaging requires each of $k,l$ to be a multiple of four, while averaging the common offset requires $k+l=0$. The first distinguishing modes are $(4,-4)$ and $(-4,4)$. With initially aligned pointers polarized along $i$, at least four copies on each route are needed. At exactly four each, the difference of the joint states is $(|1111,0000\rangle\langle0000,1111|+\text{its Hermitian conjugate})/256$, with trace distance $1/256$.

With freely chosen inputs and intermediate controls, each forward use adds at most two to the density-matrix degree for that route. At least two uses per route are necessary. With exactly two each, the distinguishing harmonic comes only from pairing the two amplitude histories that raise on every use of one route and lower on every use of the other. The common coefficient on the cross terms is $1/16$. The two vectors remaining after extracting the amplitude factors have norm product at most $1/2$, bounded by the polarization probabilities at the first use. The final trace distance is therefore at most $1/32$. Start one spin in $|+\rangle$ and use the first route twice, then the second twice. Flip the spin between the two uses within each route and carry it straight across the change of route. The extreme histories have equal norm and orthogonal outputs, attaining optimal equal-prior success $33/64$. The two routes supply a common angular frame without having to calibrate its origin.

<a id="schedule-arc-relative-detour-finite-order-trigram"></a>

**If two detours have identical speed histories, which rational midpoint alignments make their relative parallel transport return after finitely many repeats?** `MODEL` In the [round orthogonal-arc experiment](#schedule-orthogonal-octant-clock-matching), fix $p=1,q=i$ and choose unit intermediate points $m,n$ in $\operatorname{span}(j,k)$. Traverse each two-leg detour along its short great-circle arcs with the same speed schedule. Distance, laboratory time, proper time and every integrated speed-only reading agree. Denote spatial Levi–Civita transport via $m$ by $P_m$ and transport on the direct short arc by $D$, both from $T_pS^3$ to $T_qS^3$. Compare $P_n^{-1}P_m$ in the oriented basis $(i,j,k)$.

`ARGUED` The tangent to a great circle is transported along the arc, while constant vectors orthogonal to its plane stay fixed. Thus $D^{-1}P_m$ sends $i$ to $-m$, sends $m$ to $i$, and fixes their common perpendicular. This is a positive quarter turn about $a_m=m\times i$. Choose its spin lift $h_m=(1+a_m)/\sqrt2$. The scalar part of the relative lift $\bar h_n h_m$ is $(1+m\cdot n)/2$. If $m\cdot n$ is rational and the relative transport has finite order, $1+m\cdot n$ is the sum of a root of unity and its inverse. It is then a rational algebraic integer in $[0,2]$, hence one of $0,1,2$. Conversely, all three possibilities occur. For $m\cdot n=-1,0,1$ the vector transport has order $2,3,1$ respectively, and the chosen lift has order $4,6,1$. Every other rational dot product gives infinite order.

For $m=j,n=k$ the lift is $\bar h_k h_j=(1-j)(1-k)/2=(1+i-j-k)/2$, a trigram rotor of §38.18. Its conjugation action is the native bilateral gate with identical left and right factors. The vector frame returns after three repeats. The cube of this signed lift is $-1$ and its sixth power is $1$. The calculation uses the round spatial connection. Repeats use the same reference frame and loop orientation. [Native gates of §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="schedule-arc-one-clock-complete-range-threshold"></a>

**When does a single adjustable rate detector suffice to identify the detour at fixed duration and speed cap?** `MODEL` Keep the [orthogonal-arc routes](#schedule-orthogonal-octant-clock-matching) of lengths $L,2L$ and their common laboratory duration $T$. Let $0<w<1$ be the speed cap and $r=L/(Tw)\in(0,1/2]$. Fix one gain $0<\lambda\le1$ and measure the time average $A=\langle\sqrt{1-\lambda v^2}\rangle$. At $\lambda=1$ this gives the ratio of proper time to laboratory duration.

`ARGUED` Write $F(v)=1-\sqrt{1-\lambda v^2}$. This function is strictly convex on $[0,w]$ with $F(0)=0$. For a route with mean speed $b$, the full range of the loss $1-A$ is $[F(b),(b/w)F(w)]$. Constant speed attains the lower endpoint, while waiting and traveling at the cap attain the upper one. Mixing the two speed distributions preserves mean speed $b$. Hence the two sets of readings are disjoint exactly when $F(2rw)>rF(w)$. Put $u=1-\sqrt{1-\lambda w^2}$. Squaring with $1-ru>0$ and simplifying gives
$$
r>\frac{2}{5+3\sqrt{1-\lambda w^2}}.
$$
The strict inequality gives a positive gap $F(2rw)-rF(w)$ between the nearest readings. At equality the two closed intervals touch.

The threshold increases strictly with $\lambda$ and tends to $1/4$ as $\lambda\downarrow0$. Thus a single preselected gain can distinguish all admissible schedules exactly when $L/(Tw)>1/4$. For example, at $w=12/13,\ T=10L/3$ we have $r=13/40$, and the proper-time intervals meet at one endpoint. Every $0<\lambda<1$ gives disjoint intervals. This conclusion covers the entire class of speed schedules on the guides with the specified common spatial endpoints.

<a id="mirror-arc-clock-optimal-single-gain-gap"></a>

**Which gain gives a single rate detector the largest margin against readout error?** `MODEL` In the [one-detector experiment](#schedule-arc-one-clock-complete-range-threshold), put $r=L/(Tw)$ for single-arc length $L$, common duration $T$, and speed cap $0<w<1$. Assume $1/4<r\le1/2$ so some setting separates the complete classes of schedules. Read $T^{-1}\int_0^T\sqrt{1-\lambda v^2}\,dt$ and put $x=\lambda w^2$. The signed gap between the two loss intervals is
$$
G(x)=1-\sqrt{1-4r^2x}-r(1-\sqrt{1-x}).
$$

`ARGUED` The derivative has the sign of $4r\sqrt{1-x}-\sqrt{1-4r^2x}$. Both quantities being compared are nonnegative. Squaring leaves one possible turning point $x_0=(16r^2-1)/(12r^2)$, with $G$ increasing to its left and decreasing to its right in the admissible range. The gain maximizing the worst-case gap is therefore $\lambda_*=\min(1,x_0/w^2)$. For $x_0\le w^2$ the maximum simplifies to $1-r-(\sqrt3/2)\sqrt{1-4r^2}$. For $x_0>w^2$ the proper-time setting $\lambda_*=1$ gives the maximum $G(w^2)$.

At $w=12/13,\ T=10L/3$ the proper-time intervals touch. The optimum auxiliary setting is $\lambda_*=23/36$, giving the exact gap $(27-3\sqrt{77})/40$. Admissible routes attain both nearest readings. Absolute error strictly below half the gap allows reliable classification, while errors equal to half the gap permit identical observations for the two classes.

<a id="schedule-arc-finite-gain-speed-reconstruction-bound"></a>

**At fixed duration, how can one choose finitely many gains and convert their reading errors into an arc-length error?** `MODEL` Let $\mu$ be the laboratory speed distribution with $0\le v\le w<1$ and $w>0$. At rational settings $\lambda=jh,\ j=1,\ldots,N$, read the normalized loss $D(\lambda)=1-\int\sqrt{1-\lambda v^2}\,d\mu(v)$. The value $D(0)=0$ is known. Take $h>0$ and $Nh\le1$. Write $1-\sqrt{1-x}=\sum_{k\ge1}b_kx^k$, where $b_k>0$ and $\sum b_k=1$. Estimate $\int v^{2i}d\mu$ by the forward difference $\Delta_h^iD(0)/(i!\,b_i h^i)$ for $1\le i\le N$.

`ARGUED` Define $T_k(\cos\theta)=\cos(k\theta)$ and truncate the Chebyshev expansion of $|y|$ at
$$
P_N(y)=\frac2\pi+\frac4\pi\sum_{k=1}^N\frac{(-1)^{k+1}T_{2k}(y)}{4k^2-1}=\sum_{i=0}^N a_i y^{2i}.
$$
The coefficients are the cosine series of $|\cos\theta|$. Using $|T_{2k}|\le1$ and summing the telescoping tail gives $||y|-P_N(y)|\le 2/[\pi(2N+1)]$ for $|y|\le1$. Substitute the estimated moments into $w\int P_N(v/w)d\mu(v)$ to obtain a mean speed estimate $\widehat m$. If each measured loss has absolute error at most $\epsilon$, then
$$
|\widehat m-\textstyle\int v\,d\mu|\le
\frac{2w}{\pi(2N+1)}+
\sum_{i=1}^N \frac{|a_i|\,w^{1-2i}2^i}{i!b_i h^i}
\left[(ihw^2)^{i+1}+\epsilon\right].
$$
At nodes $jh$ with $j\le i$ the tail of the degree-$i$ Taylor polynomial for the loss is bounded by $(ihw^2)^{i+1}$. The difference coefficients have absolute sum $2^i$, annihilate powers below $i$, and send $\lambda^i$ to $i!h^i$.

At known duration $T$, the arc-length estimate $T\widehat m$ has absolute error bounded by $T$ times the displayed right-hand side. For lengths $L$ and $2L$, choose $N$, a sufficiently small rational $h$, and a readout tolerance $\epsilon$ in that order so the mean-speed error bound is below $L/(2T)$, equivalently the arc-length error bound is below $L/2$. The mean speed threshold $3L/(2T)$ then classifies the routes. Increasing $N$ reduces the first term. At fixed $N$, the difference truncation error tends to zero linearly in $h$, while high-order noise factors grow as $h^{-i}$. These parameters determine the required measurement precision.

<a id="mirror-arc-four-segment-orthogonal-tangent-report"></a>

A shared endpoint and matching clocks still leave a measurable question about the direction of arrival. Following the terminal tangent and its spin lift gives successive tests for a splice between the two routes.

**Can a single pointer at the common endpoint distinguish one orthogonal turn from two?** `MODEL / ARGUED` Give $S^3$ its unit round metric. Two sequences of native bilateral gates traverse four shortest great-circle arcs at the same constant speed. Divide all table entries by six. Adjacent integer vertices have dot product $24$, giving length $\arccos(2/3)$ and the same travel time on each leg. The three second-neighbor dot products are $(0,24,16)$ and $(16,16,24)$. An orthogonal tangent turn requires second-neighbor dot product $16$, giving one and two right angles respectively. [Native gates, seed and enumeration](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

| Tick | One orthogonal turn $A$ | Two orthogonal turns $B$ |
| --- | --- | --- |
| $0$ | $(-2,4,4,0)$ | $(-2,4,4,0)$ |
| $1$ | $(-4,0,4,-2)$ | $(-4,0,4,-2)$ |
| $2$ | $(-4,-4,2,0)$ | $(-4,2,0,-4)$ |
| $3$ | $(-4,-2,0,-4)$ | $(0,4,2,-4)$ |
| $4$ | $(-2,0,4,-4)$ | $(-2,0,4,-4)$ |

Initialize the same unit tangent $e_4=(0,0,0,1)$ and use Levi–Civita parallel transport for the round metric. A step from integer vertex $X$ to $Y$ updates the tangent by

$$
v'=v-\frac{\langle v,Y\rangle}{36+\langle X,Y\rangle}(X+Y).
$$

Within the great-circle plane this takes the departure tangent to the arrival tangent. The component perpendicular to that plane is constant along the arc. Both components have zero covariant derivative. Substitution gives terminal vectors $v_A=(-144,-47,76,148)/225$ and $v_B=(-394,168,257,454)/675$. The second coordinate of the common endpoint vanishes, so $e_2$ is a shared unit tangent probe in the same frame. A single terminal reading gives $-47/225$ or $56/225$. Their midpoint is $1/50$. A closed absolute error bound strictly below $103/450$ guarantees separation, and at equality the two report intervals touch. The endpoints and clock lengths agree on these routes. A carried direction with a specified transport law makes part of the intervening path observable at reunion. [Exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388424664)

<a id="mirror-arc-four-segment-spin-lift"></a>

**Which sign of the $720^\circ$ double cover is selected around the equal-time route pair?** `MODEL / ARGUED` For the [four-segment routes with one or two orthogonal turns](#mirror-arc-four-segment-orthogonal-tangent-report), identify the round sphere $S^3=SU(2)$ with unit quaternions and choose the left-translated frame at departure. Along a shortest great-circle arc write $g(t)=x\exp(tA)$ and express a tangent as $g(t)V(t)$, where $A,V(t)$ are imaginary quaternions. For the bi-invariant round metric, $\nabla_A B=[A,B]/2$ on left-invariant fields. Thus $V'=-[A,V]/2$ and $V(t)=\exp(-tA/2)V(0)\exp(tA/2)$. Each half-angle factor is lifted continuously from the identity, fixing its sign. [Bi-invariant metric and connection, §8.3](https://math.uchicago.edu/~dannyc/courses/riem_geo_2019/differential_geometry.pdf)

Write the vertices as $x=X/6,y=Y/6$ so that $\operatorname{Re}(\bar xy)=2/3$. In the left-translated frame a single arc acts by the rotor $h=(1+\bar yx)/\sqrt{2(1+2/3)}=(36+\bar YX)/(12\sqrt{30})$, where $36$ is a real quaternion. Later factors multiply on the left. Every numerator has squared norm $4320$, so four successive factors have a rational product. The two routes give

$$
h_A=(27,-13,-1,-1)/30,\qquad h_B=(29,-7,3,1)/30.
$$

Traversing $A$ and returning along $B$ gives $h_B^{-1}h_A=(145,-31,-15,-17)/150$, with real part $29/30$. Conjugation on the initial three-dimensional tangent space has rotation cosine $2(29/30)^2-1=391/450$ and trace $616/225$. A tangent rotation alone admits the two opposite lifts. Continuous lifting from the identity on the specified shortest arcs gives the positive real part here. The fixed-axis rotation in Quantum Geometry §30.8.3 closes in $SO(3)$. Here the vertex path closes in $S^3$ and its tangent transport is the nonidentity rotation just computed. Both constructions fix the sign by continuously lifting the path from the identity. Section 30.10.1 treats Berry transport of state rays on the Bloch sphere. Predicting an optical phase from this rotor would require a state, projection, connection and interferometric readout. [Quantum Geometry §30.8.3, pinned edition](https://github.com/the-omega-institute/trureturing-books/blob/4155d111b6f512e21b9d587591df4a063f35df11/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L387-L396) · [§30.10.1 in the same edition](https://github.com/the-omega-institute/trureturing-books/blob/4155d111b6f512e21b9d587591df4a063f35df11/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L31)

<a id="mirror-arc-five-segment-full-spin-orthogonal-equivalence"></a>

**Can one and two orthogonal turns agree when the observer keeps the clock, endpoint and full parallel transport?** `MODEL / ARGUED` Use the [seed, round metric and 64 native gates of the four-segment experiment](#mirror-arc-four-segment-spin-lift). Keep shortest great-circle arcs of signed adjacent overlap $2/3$, equal speed, and pairwise projectively distinct vertices on each route. Under these constraints five segments are first to give routes with the two different turn counts, a common signed endpoint and identical continuously lifted spin transport. Divide each table entry by six.

| Tick | One orthogonal turn | Two orthogonal turns |
| --- | --- | --- |
| $0$ | $(-2,4,4,0)$ | $(-2,4,4,0)$ |
| $1$ | $(-4,4,0,2)$ | $(-4,4,0,-2)$ |
| $2$ | $(-4,0,-2,4)$ | $(0,4,2,-4)$ |
| $3$ | $(0,2,-4,4)$ | $(-2,0,4,-4)$ |
| $4$ | $(-2,4,0,4)$ | $(-4,2,0,-4)$ |
| $5$ | $(-4,4,2,0)$ | $(-4,4,2,0)$ |

The second-neighbor integer dot products are $(0,16,24,0)$ and $(24,16,24,16)$. Each $16$ marks an orthogonal turn. The short-arc lifting formula gives exactly $(16,-1,-3,2)/\sqrt{270}$ for both transport rotors in the same left-translated frame. Every initial tangent therefore has the same transported value at reunion. Appending the same framed continuation also preserves equality of the products. An observer recording the fourth vertex coordinate at the first intermediate tick obtains $+1/3$ on the one-turn route and $-1/3$ on the two-turn route. Retaining that intermediate reading determines whether these routes remain observationally equivalent.

`CERT / NUM` Count geometric vertex sequences, deduplicating gate labels that give the same successor. Start at $H=1$ and update $H\leftarrow(36+\bar YX)H$ on every integer edge $X,Y$. At depth $d$ the common normalization is $4320^{d/2}$. Group by $(Y,H)$ for continuous spin transport or by $(Y,\min(H,-H))$ for tangent transport, taking the lexicographic minimum. At depths one through three the two exact turn counts share no signed endpoint. At depth four the $2600$ routes have $42$ common endpoints and zero common classes after requiring equal tangent transport. At depth five the $17264$ routes have $89$ common endpoints. Requiring equal continuous spin transport leaves $56$ common classes containing $64$ pairs, counting one route of each turn count per pair. These counts come from direct enumeration. The equivalence is specific to this finite gate set, seed, no-revisit condition and choice of connection. [Integer enumeration and five-segment witness](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388519906)

<a id="mirror-arc-six-segment-orthogonal-splice-equivalence"></a>

**How many segments are needed if other paths must join with the same departure and arrival velocities?** `MODEL / ARGUED` Use the [native gates and fixed overlap of the five-segment witness](#mirror-arc-five-segment-full-spin-orthogonal-equivalence). An observer can read the parallel-transported pointer and the route's instantaneous terminal velocity separately. With adjacent overlap $c=2/3$ and common speed, the initial unit tangent $t$ at $x$ determines the next vertex $cx+\sqrt{1-c^2}\,t$. At the endpoint $y$, the arriving unit tangent $u$ similarly determines the preceding vertex $cy-\sqrt{1-c^2}\,u$. To require equal velocities at both boundaries, add the first successor and penultimate vertex to the endpoint and lifted-rotor grouping key.

`CERT / NUM` At depth five, fixing the signed endpoint, lifted rotor and arrival direction leaves 24 common classes. Fixing the departure direction instead also leaves 24. Requiring both gives zero common classes. At depth six, $112592$ geometric routes form $111988$ classes under the first successor, penultimate vertex, endpoint and lifted rotor. Exactly 152 classes admit both one and two orthogonal turns, with one cross-count pair in each. Together with the exclusions through depth four, this makes six segments the first such depth. Divide all entries in the witness below by six. Ticks zero, one, five and six are shared.

| Tick | One orthogonal turn | Two orthogonal turns |
| --- | --- | --- |
| $0$ | $(-2,4,4,0)$ | $(-2,4,4,0)$ |
| $1$ | $(-4,4,0,-2)$ | $(-4,4,0,-2)$ |
| $2$ | $(0,4,2,-4)$ | $(-4,2,-4,0)$ |
| $3$ | $(2,0,4,-4)$ | $(-4,0,-2,-4)$ |
| $4$ | $(4,2,4,0)$ | $(-2,4,0,-4)$ |
| $5$ | $(0,4,4,-2)$ | $(0,4,4,-2)$ |
| $6$ | $(-4,2,4,0)$ | $(-4,2,4,0)$ |

Second-neighbor dot products are $(24,0,16,24,4)$ and $(0,24,16,0,16)$ in integer coordinates, with orthogonality at $16$. Both continuous lifts equal $(44,6,-2,-7)/45$. Prepend and append the same path segments to both routes, subject to the extended routes satisfying the chosen path constraints. The two junction angles agree in each comparison because the boundary velocities agree. The lifted products acquire the same left and right factors. The extended routes therefore still differ by exactly one right turn and have equal clock length and transport. At the second tick, however, the first coordinate reads $0$ or $-2/3$. This interior observable specifies the scope of the equivalence retained by the boundary data.

## Route identification after the Hopf phase is forgotten

<a id="mirror-arc-six-segment-hopf-phase-quotient"></a>

**At which tick should an observer look after discarding the continuous phase along a Hopf fibre?** `MODEL / ARGUED` Take the [152 shared-boundary pairs in the six-segment experiment](#mirror-arc-six-segment-orthogonal-splice-equivalence). The true route is promised to have exactly one or two orthogonal turns. The observer chooses a single sampled tick before acquisition. The interior encoder sees only the instantaneous state at that tick, and the decoder receives the boundary class at the end. A real four-amplitude probe reads $(v\cdot q)^2$. Now fix the right complex structure $\mathbf i$, identify $q$ with $q\exp(\mathbf i\varphi)$ and observe the Bloch vector $q\mathbf i\bar q$. Fidelity with a unit probe $v$ becomes $(v\cdot q)^2+(v\mathbf i\cdot q)^2$. This is the squared norm of projection onto the real plane $\operatorname{span}(v,v\mathbf i)$, hence invariant under the fibre phase. The two experiments specify different accessible measurements. The readings below are exact probabilities. [Quantum Geometry §38.18](https://github.com/the-omega-institute/trureturing-books/blob/4155d111b6f512e21b9d587591df4a063f35df11/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`CERT / NUM` For integer vertex $Q=6q$, the three imaginary coordinates of $B=Q\mathbf i\bar Q$ give the Bloch vector scaled by $36$. At tick two, 14 candidate pairs have identical $B$; at tick four, 20 pairs do. No phase-invariant probe applied at that tick can separate those candidates. The endpoints and ticks one and five are already common. At tick three every candidate pair has distinct $B$. Joining the two vectors in each shared boundary class gives 24 vertices and 34 distinct edges. The four vertices $(\pm4,\pm16,-32)$ with independent signs are pairwise adjacent. Any common encoder of the instantaneous tick-three Bloch ray with the boundary report available only at decoding therefore needs at least four symbols.

Four suffice with a single fixed Bloch probe. Take $v=Z/3$ with $Z=(0,2,-2,-1)$. Multiplying tick-three fidelity by $324$ gives the integer $g=(Z\cdot Q)^2+(Z\mathbf i\cdot Q)^2$. Assign a different symbol to each of the four sets

$$
\{0,68,116,160,208,260,320,324\},\quad
\{4,32,144,164,244,256\},\quad
\{36,52,64,272,292\},\quad
\{80,180,288\}.
$$

Each candidate pair falls in distinct sets, as checked on every shared boundary class. Other classes determine the turn count from the boundary report alone. One exact tick-three fidelity and two stored bits therefore suffice on this Hopf quotient. The earlier real-amplitude bit at tick two used information within the fibre. Applying it to a two-level system requires an experimentally accessible reference for that phase.

<a id="mirror-arc-six-segment-hopf-exceptional-fibres"></a>

**Which phase quotient makes a given route pair coincide at a specified tick?** `MODEL / ARGUED` In the [six-segment Hopf readout](#mirror-arc-six-segment-hopf-phase-quotient), let $I$ be any imaginary unit quaternion and write $h_I(q)=qI\bar q$. For unit vertices $x,y$, equality $h_I(x)=h_I(y)$ is equivalent to $\bar x y$ commuting with $I$. If $x\ne\pm y$, its imaginary part is nonzero, and the commutator of two imaginary quaternions is twice their cross product. Thus exactly one unoriented fibre axis erases this pair, the line $\mathbb R\,\operatorname{Im}(\bar x y)$. The gates and vertices stay fixed while the observation model changes which phase subgroup is inaccessible.

`CERT / NUM` Apply this test to each of the 152 shared-boundary pairs. At ticks two, three and four the paired vertices are always distinct and nonantipodal. For each pair of integer vertices $X,Y$, divide the three coordinates of $\operatorname{Im}(\bar X Y)$ by their greatest common divisor and choose the sign making the first nonzero coordinate positive. Ticks two, three and four give 27, 23 and 29 distinct exceptional axes respectively. The intersection of all three sets is empty. Thus for any known fixed fibre axis one can choose a single tick in advance that separates every candidate pair using the full Bloch vector and the boundary class at decoding.

There is also a guarantee with sampling times fixed independently of the fibre. For each individual candidate pair, its exceptional axes at any two of the three ticks are distinct. Consequently, for every fixed fibre axis and any two preselected ticks among the three, each pair gives different full Bloch vectors on at least one observation. Decoding with an unknown axis would still require identifying or calibrating the projection. Both statements use one common fibre axis for all routes.

<a id="mirror-arc-six-segment-uncalibrated-hopf-three-ticks"></a>

**How many ticks must be chosen before any readings if the fibre axis is fixed but uncalibrated?** `MODEL / ARGUED` In the [fixed-axis six-segment Hopf experiment](#mirror-arc-six-segment-hopf-exceptional-fibres), give the decoder full Bloch vectors in a common external frame and the original boundary class. The unknown axis is constant across ticks of one preparation. Guaranteed classification must rule out route $a$ with one possible axis $u$ and route $b$ with another possible axis $v$ producing the same record. Let $R_x$ denote conjugation by the unit quaternion $x$ on three-space. At tick $k$ a match requires $v=R_{b_k}^{-1}R_{a_k}u$. For any two ticks fixed before observing either value the relative rotation of the two right-hand maps has a fixed unit axis. Choosing it as $u$ and using the first equation to determine $v$ makes the two-tick reports identical. This applies separately to every one of the 152 candidate pairs.

For the three ticks $2,3,4$ set $C=\sum_k R_{a_k}^{\mathsf T}R_{b_k}$. Minimizing over unit axes $u,v$ gives the least root-mean-square distance between the two predicted vector tuples as $\sqrt{2-2\|C\|_2/3}$. The largest possible cross term is the largest singular value of $C$. Among the candidate classes the maximum $\|C\|_2$ is exactly $25/9$. For closed additive RMS Euclidean error balls, allowing reports to be arbitrary real three-vectors, guaranteed discrimination therefore has the sharp radius condition

$$
\sqrt{\tfrac13\sum_k\|\Delta B_k\|^2}<1/\sqrt{27}
$$

where the strict bound is on the allowed uniform error radius. Below half the separation, choose the nearer candidate prediction set. At equality the midpoint of a closest pair of predictions can be reported under both hypotheses.

`CERT / NUM` For integer vertex $Q$, take the three imaginary coordinate vectors $Q\mathbf i\bar Q,Q\mathbf j\bar Q,Q\mathbf k\bar Q$ as columns of $D(Q)=36R_{Q/6}$. Then $M=\sum_k D(6a_k)^{\mathsf T}D(6b_k)=1296C$ is integral. For every pair, the three diagonal entries, three principal minors of order two and determinant of the symmetric matrix $3600^2\mathbf1-MM^{\mathsf T}$ are all nonnegative. Its determinant vanishes in 48 pairs. Thus $\|M\|_2\le3600$ throughout, with equality attained, giving the stated sharp radius. This minimum applies when the schedule is fixed in advance. An exact full reading at the known initial vertex determines the fibre axis and can guide the choice of a subsequent tick.

<a id="mirror-arc-six-segment-adaptive-hopf-ticks"></a>

**Can an observer save one reading by using the first observation to decide when to look again?** `MODEL / ARGUED` In the [fixed but uncalibrated fibre experiment](#mirror-arc-six-segment-uncalibrated-hopf-three-ticks), observe tick $2$ and choose tick $3$ or $4$ from its report. The schedule must work for all $152$ ambiguous classes, with the boundary class supplied only at decoding. Assume full vector readings on the same trajectory that preserve the axis and subsequent transport. For a first unit direction $y$, route $a$ predicts $A_s y$ at tick $s$, with $A_s=R_{a_s}R_{a_2}^{\mathsf T}$. Write $B_s y$ for the prediction from route $b$. Let $g_s(y)$ be the smallest $\|A_s y-B_s y\|$ over the candidate pairs, and choose the tick with the larger $g_s(y)$. Each candidate can fit a single reading by choosing its own axis.

`CERT / NUM` Let $v$ be twice the imaginary part of a unit quaternion for the relative rotation $B_s^{\mathsf T}A_s$. The chord between predictions is $\|v\times y\|$. Ticks $3,4$ give $50,40$ distinct unoriented exceptional axes respectively, with no line in common. To evaluate $g_*=\min_{\|y\|=1}\max(g_3(y),g_4(y))$, take one vector $v,w$ from each set and minimize over all such choices. Let $\alpha$ be the smaller angle between their lines, allowing a right angle. The minimum of the larger weighted sine distance is attained along a shortest arc joining the lines, at $\|v\|\sin t=\|w\|\sin(\alpha-t)$. Indeed, the angular distances to the two unoriented lines sum to at least $\alpha$, with equality attainable along that arc. Thus

$$
g_*^2=\min_{v,w}\frac{\|v\|^2\|w\|^2-(v\cdot w)^2}{\|v\|^2+\|w\|^2+2|v\cdot w|}=\frac{2}{981}.
$$

The minimum over the $50\times40$ rational combinations is attained, for instance, at $v=(14,-20,-32)/27,\ w=(16,-22,-40)/27$.

Allow each reported vector a closed Euclidean error radius $\varepsilon$ from its true unit vector. The sharp condition for two readings is $\varepsilon<\sqrt{(1-\sqrt{1961/1962})/2}$, with threshold approximately $0.01128881$. For $\varepsilon<1$, the feasible true directions around a nonzero report form a spherical cap. Its largest half-angle $\delta=\arcsin\varepsilon$ occurs at reported length $\sqrt{1-\varepsilon^2}$. After taking both report directions, the second must lie within angular distance $2\delta$ of $A_s y$ on route $a$, and likewise on route $b$. A prediction angle greater than $4\delta$ excludes a shared report. Conversely, take the first report in a direction attaining $g_*$ and at that extremal length. Whichever tick a rule chooses, some boundary class then has prediction angle at most $2\arcsin(g_*/2)$. At the limiting radius, take the second report at the spherical midpoint of those predictions and at the same length. Each route can fit a true direction within both corresponding caps, giving exactly the same two reports.

## Interior readings and the capacity of a reset

<a id="mirror-arc-six-segment-three-letter-interior-clock"></a>

**If the boundary report becomes available only at reunion, how many symbols must the observer keep from a single interior look?** `MODEL / ARGUED` Use the [six-segment experiment with matching clocks, endpoints, boundary velocities and spin transport](#mirror-arc-six-segment-orthogonal-splice-equivalence), with exactly one or two orthogonal turns promised. The decoder receives the boundary report at the end. The fixed interior encoder sees only the fidelity $\kappa=|\langle p,q\rangle|^2$ with the departure seed $p$. Boundary classes containing just one turn count already determine the answer. Each of the remaining 152 classes contains one candidate of each count.

`CERT / NUM` At tick two put $f=81\kappa$. In integer coordinates $f=(P\cdot Q)^2/16$, where $P=6p,\ Q=6q$. Join the two readings from each shared boundary class by an undirected edge. After merging repeated edges the list is exactly

$$
(0,9),(0,36),(1,4),(1,16),(4,25),(4,49),(4,64),(9,36),(16,25),(16,49),(16,64).
$$

There are no loops, so a single reading suffices. The triangle on $0,9,36$ requires three distinct symbols. Conversely, assign one symbol each to $\{0,1,25,49,64\}$, $\{4,9,16\}$ and $\{36\}$. Every edge then has different symbols at its endpoints. The minimum fixed width is two bits and only three symbols are needed. For a continuous report near a candidate level, round to the nearest candidate level before storing its symbol. The closest pair $0,1$ shares a symbol, and the smallest separation between different symbols is $3$. The guarantee survives a closed absolute error $\varepsilon<1/54$ in $\kappa$. At equality, the routes on edge $(1,4)$ can both report $5/162$, proving sharpness for this probe. At the central third tick, 28 of the candidate pairs have identical uncompressed seed fidelity. Moving the sampling time changes what this same probe can distinguish.

<a id="mirror-arc-six-segment-ternary-reset-capacity"></a>

**How many route observations fit in one six-bit address carried into a new reset?** `MODEL / ARGUED` Use the [three-symbol seed-fidelity experiment](#mirror-arc-six-segment-three-letter-interior-clock). Prepare a fresh route after each reset and allow every combination of the candidates from each round. The interior encoder sees only the second-tick fidelities and may encode them jointly. The terminal decoder receives each round's boundary report and must recover every turn count. Free preparation across rounds is an input to this model. [The 64 gates and reset in Quantum Geometry §30.10](https://github.com/the-omega-institute/trureturing-books/blob/4155d111b6f512e21b9d587591df4a063f35df11/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

Exactly $3^m$ distinguishable codewords are needed for $m$ rounds. Encoding the three symbols as base-three digits attains this number. For the lower bound, restrict each coordinate to the triangle $\{0,9,36\}$, giving $3^m$ sequences. For any two distinct sequences, at each differing coordinate choose a single boundary class admitting both readings with opposite turn counts. At identical coordinates choose the same feasible route twice. The two sequences can then have identical boundary reports in every round and different target count vectors, so they need distinct codewords. An error-free six-bit address therefore holds exactly three rounds, since $27\le64<81$. With one erased bit at a position known to the decoder, encode the base-three index in five bits and append one parity bit. All three rounds remain recoverable.

If a bit can flip at an unknown position and must always be corrected, the triangle sequences require pairwise Hamming distance at least three. Nine six-bit words cannot have this property. Appending parity would give nine seven-bit words with minimum distance four. Their $\binom92$ pairs would have total distance at least $144$, whereas each bit separates at most $4\cdot5=20$ pairs, giving a total at most $140$. Even two rounds require nine words. One round can use $000000,111000,000111$ to correct any single flip. The six-bit capacities in the three transmission models are therefore three, three and one rounds, for this seed probe and guaranteed recovery.

## A denominator-five probe and its click counts

<a id="mirror-arc-six-segment-denominator-five-one-bit-probe"></a>

**Can a different rational observation axis compress a single interior measurement to one bit?** `MODEL / ARGUED` Use the [six-segment boundary decoder](#mirror-arc-six-segment-three-letter-interior-clock). Fix tick two and choose the unit axis $v=(3,0,0,4)/5$. Put $g=900|\langle v,q_2\rangle|^2$. On the 152 pairs requiring discrimination, its values are $16,36,100,144,256,400,484,784$. Record one on $\{36,100,144,484\}$ and zero on the other four. Every pair gives opposite bits, so the stored bit and terminal boundary report together identify the turn count. Classes with a single possible count already determine the answer. Exact readings outside the candidate table may be assigned either bit.

The cost of preparing an axis and the cost of archiving a reading can be calculated separately. The closest readings assigned different bits are $16$ and $36$, which do occur on a candidate pair. Rounding a noisy reading to the nearest candidate level before encoding guarantees success for closed absolute fidelity error below $1/90$. At equality the two candidates can both report $26/900$. Saving one memory bit thus comes with a tighter tolerance than the seed probe allows.

`CERT / NUM` In the fixed quaternion frame write a rational unit axis in lowest terms as $Z/d$, with $\sum_j Z_j^2=d^2$, identifying opposite axes. Denominators $d=1,2,3,4$ give $4,8,48,0$ axes respectively. For each axis and each tick $2,3,4$, build a graph joining the two $(Z\cdot Q)^2$ readings of every shared-boundary candidate pair. A loop or odd cycle rules out a fixed binary encoder. Enumerate coordinates from $-d$ through $d$, discard common factors and antipodal duplicates, and test each component for a two-coloring. Every graph at these smaller denominators fails. Ticks $0,1,5,6$ are shared within each pair. Thus $5$ is the smallest preparation denominator for a fixed rational axis, one fixed sampling tick and one archived bit encoding fidelity. The denominator measures complexity in the specified numerical frame.

<a id="mirror-arc-six-segment-finite-click-exact-cost"></a>

**If the instrument records individual clicks, how many independent preparations produce a usable second-tick bit?** `MODEL / ARGUED` Fix the [denominator-five probe and the shared-boundary experiment](#mirror-arc-six-segment-denominator-five-one-bit-probe). Draw the true route once from the two candidates of a boundary class with equal priors. Independently prepare $n$ identical copies of that route and apply the same binary projective measurement to each at tick two. Assume calibrated detection with no lost counts. Each copy gives a click with probability $g/900$ at one of the eight candidate integer levels. The observer may accumulate the click count $K$ during acquisition and archives only one bit. The decoder later receives the boundary class. Require equal-prior mean error at most $1\%$ separately in every class admitting both turn counts.

`CERT / NUM` For an actual boundary class with candidates $g=16,36$, even advance knowledge of the class and the full click record give minimum mean error

$$
R_n=\frac{1}{2\cdot900^n}\sum_{k=0}^n \binom nk
\min\{16^k884^{n-k},36^k864^{n-k}\}.
$$

Integer summation gives $0.01000140<R_{1176}<0.01000141$. A decoder can discard an extra click, so every smaller fixed sample size also falls short. With $n=1177$, use one encoder for all classes. Store one when $33\le K\le256$ or $578\le K\le854$ and zero otherwise. The decoder uses the two candidates' ideal bits in its class. For each $g$, sum $\binom{1177}{k}g^k(900-g)^{1177-k}/900^{1177}$ over the counts assigned the wrong bit and average within each candidate pair. Across the eleven distinct level pairs the maximum occurs at $(16,36)$ and lies in $(0.00996361,0.00996362)$. This proves both sufficiency and necessity of $1177$ preparations. The criterion averages within each equally likely pair. The conditional error at level $g=36$ alone, for example, is about $0.01165$. The sharp count applies to the specified axis, independent per-copy clicks and a fixed sample size.

<a id="mirror-arc-six-segment-each-route-click-cost"></a>

**How many preparations are needed to keep each individual route's error below $1\%$?** `MODEL / ARGUED` Use the [binary click protocol at tick two](#mirror-arc-six-segment-finite-click-exact-cost). The acquisition device may access the ordered clicks and delivers only one archived bit. The sample size is fixed, copies of the same route are independent and identically distributed, and the boundary class is available at decoding. A conditional error guarantee on each candidate covers every prior on that pair.

`CERT / NUM` Set $A_k=\binom nk16^k884^{n-k}$ and $B_k=\binom nk36^k864^{n-k}$. For the actual pair of levels $(16,36)$ take prior $\pi_{16}=B_{32}/(A_{32}+B_{32})$, $\pi_{36}=1-\pi_{16}$. Even given the ordered clicks and the class, sequences with equal counts have the same likelihood ratio. The minimum weighted error is

$$
\frac{\sum_{k=0}^n\min(B_{32}A_k,A_{32}B_k)}{(A_{32}+B_{32})900^n}.
$$

Exact integer summation at $n=1181$ puts this number in $(0.01002507,0.01002508)$. At least one conditional error thus exceeds $1\%$. Discarding extra preparations simulates any smaller sample size, ruling out all smaller sizes as well.

At $n=1182$, store one for total counts $K$ from $33$ through $257$ or $581$ through $857$. For $K=32$, store one only if the first click occurred on preparations $2$ through $10$. Store zero otherwise. Given a count of $32$, the click positions are uniform over the $\binom n{32}$ subsets. The conditional probability of storing one at the boundary is $\lambda=(\binom{n-1}{32}-\binom{n-10}{32})/\binom n{32}$. The rule uses the observed order and requires no auxiliary random source. For each $g$, sum the binomial masses over the two count windows and add $\lambda\Pr_g(K=32)$. Converting to the error for that level's ideal bit gives a maximum over the eight levels at $g=16$, strictly between $0.00999600$ and $0.00999602$. The sharp sample size for a per-route guarantee is therefore $1182$, five more preparations than for the equal-prior mean guarantee.

## Timing error and paired-zero port controls

<a id="mirror-arc-six-segment-timing-fidelity-frontier"></a>

**How much fidelity error is allowed if the probe samples a little before or after tick two?** `MODEL / ARGUED` For the [denominator-five probe](#mirror-arc-six-segment-denominator-five-one-bit-probe), allow the sample to move along either neighboring short arc by angular distance at most $\theta$. Add a further absolute error at most $\delta$ to the sampled fidelity. The observer may design a fixed binary encoder for these bounds and obtains the exact boundary report at decoding. Write $s=\tan\theta/\sqrt5$ for $\theta$ less than the one-leg angle $\arccos(2/3)$. When $0\le s<1/50$, guaranteed separation of all 152 pairs has the sharp condition

$$
\delta<\frac{(1-50s)(1-2s)}{90(1+5s^2)}.
$$

At constant angular speed, $s=1/50$ corresponds to about $5.3137\%$ of one leg's duration. At that timing error two routes in the same boundary class can give an identical report even at $\delta=0$.

`CERT / NUM` Write $Z=(3,0,0,4)$ for the integer numerator of the axis, $X$ for the integer vertex at tick two and $Y$ for either neighboring vertex. Set $A=|Z\cdot X|$ and $B=\operatorname{sgn}(Z\cdot X)(3Z\cdot Y-2Z\cdot X)$. Short-arc interpolation gives $900\kappa=(A+Br)^2/(1+5r^2)$ for $0\le r\le s$. For $A=4,6,10,12,16,20,22,28$, enumerating all candidates and both directions gives the respective minimum and maximum slopes $(-56,40),(-60,48),(-56,28),(-54,60),(-44,34),(-22,8),(-8,4),(-8,10)$. Every numerator $A+Br$ stays positive in the range under study. To find a level's envelope, check the endpoints and any critical point $r=B/(5A)$ inside the interval.

The upper extreme of $A=4$ and lower extreme of $A=6$ occur at $B=40,-60$ respectively and $r=s$. Their gap in $900\kappa$ is $20(1-50s)(1-2s)/(1+5s^2)$. At $s=1/50$ the smallest gap across any other opposite-bit levels is still $45312/835>20$, and envelopes only shrink at smaller timing errors. Disjoint regions for the two bits after adding the error guarantee a valid encoder. An actual shared-boundary pair attains slopes $40$ and $-60$ on its two forward legs from levels $4$ and $6$. With the same late sampling time, the two possible reports touch at equality. This proves necessity and also excludes a guarantee once the timing allowance includes first contact.

Here is a pair attaining both extremes, in integer coordinates scaled by six. Both routes use $(-2,4,4,0),(-4,0,4,2),(-4,4,0,2),(-4,2,4,0)$ at ticks $0,1,5,6$, respectively. The one-turn route has $(-2,-4,4,0),(0,-2,4,4),(-4,0,2,4)$ at ticks $2,3,4$. The two-turn route has $(-4,2,0,4),(0,4,-2,4),(-2,4,-4,0)$ at those ticks. Substitution on the forward edges from tick two gives $(A,B)=(6,-60)$ and $(4,40)$, respectively. The edge-lift products verify that the two routes share the boundary class.

<a id="mirror-arc-six-segment-prime-port-null-control"></a>

**Can paired zeros recover a turn count that the boundary report has erased?** `MODEL / ARGUED` Choose one [six-segment pair with common boundary data and opposite interior bits](#mirror-arc-six-segment-denominator-five-one-bit-probe), specifically the two routes in the [six-segment splice table](#mirror-arc-six-segment-orthogonal-splice-equivalence). Prepare the two routes with equal priors and sample reference zeros independently of the route. Let an unmarked port receive only their common endpoint, clock length, boundary velocities and lifted rotor $U$. For each $\gamma$, every fixed probabilistic readout of these data with the same reference phase gives the same conditional law. All trace readings $\operatorname{tr}(U^k)$, for example, coincide. Keeping the full zero index, pairing conjugates or smoothing the spectrum with positive weights preserves equality. Optimal route classification from this port has success $1/2$ at every height. This gives a null control that holds zero by zero.

For a positive control, use separate preparations of the known routes. At the coherently recombined sum port, tune the unmarked relative phase to zero, compensating any common transport and instrumental delay. The one- and two-turn routes in the table give $g=256,144$ respectively, so the encoder assigns $b=0,1$. For the instrument control, program the exact bit $b$ of the known route into the phase gate, applying a factor $(-1)^b$ to the reference arm. This tests the phase gate and the recombined port. Use base $2$ and visibility $1/2$ at the [paired-zero port](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-paired-zero-throat-phase-port). Averaging the conjugate references gives a click $D$ with conditional law

$$
\Pr(D=1\mid b,\gamma)=\tfrac12+\tfrac14(-1)^b x_\gamma,\qquad x_\gamma=\cos(\gamma\log 2).
$$

Choose a positive ordinate uniformly by occurrence from the first $N(Y)$, writing bars for finite means. A receiver given only the raw click has optimal success $1/2+|\bar x|/4$. Flipping the click at acquisition whenever $x_\gamma<0$, then delivering only the resulting bit, gives $1/2+\overline{|x|}/4$. Both rates assume an exact control bit. To test transmission from an interior measurement, read tick two on separate copies of the same selected route and prepare a fresh copy for coherent recombination. If the estimated bit has conditional flip probabilities $e_0,e_1$ and its error given the true bit is independent of both the zero and the port noise, the difference in click probabilities between the true routes acquires the factor $1-e_0-e_1$. For example, one projective shot on an independent copy clicks with probabilities $256/900,144/900$. Assigning bit zero to a click and one otherwise gives the factor $28/225$.

`CERT / NUM` With radius $3\cdot10^{-9}$ on each of Odlyzko's first hundred thousand positive ordinates, 128-bit interval arithmetic encloses the two rates in $[0.514604426,0.514604428]$ and $[0.655138571,0.655138574]$. With the book's [frozen classical RH and zero pairing](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), the fixed-base Landau formula gives $\sum_{0<\gamma\le Y}x_\gamma/Y\to-\log 2/(2\pi\sqrt2)$. Give each route one click opportunity per positive-zero occurrence, including multiplicity, choosing between the conjugate references with equal probability within each opportunity. Define $C_b(Y)=\sum_{0<\gamma\le Y}\Pr(D=1\mid b,\gamma)$. With the exact bit at the phase gate, $(C_0(Y)-C_1(Y))/Y$ tends to $-\log 2/(4\pi\sqrt2)$. With count normalization, the optimal raw-click success tends to $1/2$. The probabilities here come from the port model and the finite means from the zero table. [Source zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

## A common return and its trace clock

<a id="mirror-arc-eight-pulse-closed-orthogonal-word"></a>

**Can one and two orthogonal turns return to the same cell and concatenate in arbitrary order?** `MODEL / ARGUED` For the [six-segment witnesses with matching boundary velocities and continuous lifts](#mirror-arc-six-segment-orthogonal-splice-equivalence), write the common endpoint $E=(-4,2,4,0)$ and start $P=(-2,4,4,0)$ in integer coordinates scaled by six. Append the same return $E\to J\to P$ with $J=(-4,4,0,2)$. Require every return edge to retain the signed overlap $2/3$, equivalently integer dot product $24$. Native gates realize both return edges at that overlap. Since $E\cdot P=32$, the shortest return under the fixed-overlap constraint takes two segments. Neither original route contains the projective vertex of $J$ in its interior. Each eight-segment loop has no projective repetition except closing at its start.

Under cyclic counting, none of the new junctions at the original endpoint, return midpoint or original start has second-neighbor dot product $16$. The two loops $A,B$ therefore retain exactly one and two orthogonal turns. Their continuously lifted transport in the left-translated frame is the same unit quaternion

$$
H=(137,51,13,-31)/150 .
$$

To verify it, left-multiply by $36+\bar YX$ on each edge $X\to Y$ and divide by $4320^4$ after eight steps. Now concatenate $m$ loops, allowing revisits at resets across rounds. All $2^m$ ordered geometric words have the same signed start and endpoint $P/6$, the same $8m$ individual travel times, equal boundary velocities and the same transport $H^m$. Exactly $\binom mj$ words choose $j$ copies of $B$, giving $m+j$ right turns. Incoming and outgoing velocities at each junction are independent of the adjacent letters, and that junction is never a right turn. The repeated construction allows revisits between rounds and preserves the simplicity constraint within each loop.

The terminal frame can still distinguish the number of rounds in exact arithmetic. If $H^d=\pm1$ for some positive integer $d$, its complex eigenvalue $\lambda$ would be a root of unity. The rational algebraic integer $\lambda+\lambda^{-1}=2\operatorname{Re}H=137/75$ would then be an integer, which this fraction is not. Thus even the tangent transports differ between distinct round counts. The frame determines how many rounds elapsed. Recovering the chosen loop in each round requires an additional observation.

<a id="mirror-arc-eight-pulse-prime-denominator-clock"></a>

**Can a single terminal scalar insensitive to the spinor sign recover the number of resets?** `MODEL / ARGUED` For the [common eight-segment transport rotor](#mirror-arc-eight-pulse-closed-orthogonal-word), put $u_m=2\operatorname{Re}(H^m)$ and read the trace $T_m=u_m^2-1$ of the three-dimensional tangent rotation. The characteristic polynomial gives $u_0=2,\ u_1=137/75$ and $u_{m+1}=(137/75)u_m-u_{m-1}$. Set $C_m=75^mu_m$. Then $C_0=2,\ C_1=137$ and

$$
C_{m+1}=137C_m-75^2C_{m-1}.
$$

For $m\ge1$, $C_m$ is congruent to $137^m$ modulo both $3$ and $5$, hence coprime to $75$. The reduced denominator of $T_m=(C_m^2-75^{2m})/75^{2m}$ is exactly $75^{2m}$, including denominator one for $T_0=3$. When the exact reduced fraction is available, the denominator's $3$-adic valuation is $2m$ and its $5$-adic valuation is $4m$. One scalar determines depth. For $n>m$, put $T_n-T_m$ over the common denominator $75^{2n}$. Only the numerator coming from $T_n$ is nonzero modulo $3$ and $5$, so this difference also has reduced denominator exactly $75^{2n}$. All words at one depth give the same scalar.

`CERT / NUM` For an approximate real-valued sensor, distinguishing depths depends on gaps between the readings. Generate the fractions for $m=0,\ldots,63$ by the integer recurrence, sort exactly and compare the $63$ adjacent gaps. The unique closest depths are $15$ and $0$. The smallest gap is $3-T_{15}$, lying in $(0.00024450047,0.00024450049)$. Nearest-value decoding distinguishes all $64$ depths exactly when the closed absolute error is strictly below $(3-T_{15})/2\approx0.0001222502380$. At equality either depth can produce the midpoint. The divisibility information carried by a reduced fraction and the calibration precision required by an approximate real input are thus both explicit.

## Prime divisors of the common return

<a id="mirror-arc-eight-pulse-positive-spin-divisor"></a>

**How can a prime-product register recover the eight-pulse turn count and test the effect of positivity on its spectrum?** `MODEL / ARGUED` Attach an integer register to the [two eight-pulse loops with common transport](#mirror-arc-eight-pulse-closed-orthogonal-word). Multiply by $2$ on $A$ and by $3$ on $B$. If the register reads $N=2^a3^b$, there were $m=a+b$ rounds, $a+2b$ orthogonal turns and $\binom{a+b}{b}$ compatible words. Divisibility multiplicities recover the turn count. Different orders can have both the same register and the same terminal transport.

Include the empty word and put $X(s)=2^{-s}+3^{-s}$, $c=\operatorname{Re}H=137/150$ and $c_2=2c^2-1$. Each geometric word contributes $N^{-s}$. Summing by word length, the unweighted Dirichlet generating function, the one weighted by the normalized spin trace $\operatorname{Re}H^m$, and the one weighted by its square are respectively

$$
F_0=\frac1{1-X},\qquad F_1=\frac{1-cX}{1-2cX+X^2},\qquad
F_2=\tfrac12 F_0+\tfrac12\frac{1-c_2X}{1-2c_2X+X^2}.
$$

Let $\sigma$ be the unique real root of $X(\sigma)=1$. For $\operatorname{Re}s>\sigma$ all three series converge absolutely, since the spin weights have magnitude at most one and the total absolute contribution at depth $m$ is bounded by $X(\operatorname{Re}s)^m$. With $\alpha=\arccos c$, averaging the exponentials for $\cos(m\alpha)$ and applying the double-angle identity to its square gives the displayed formulas. At depth four the normalized trace is already $-6745889/63281250$. As $s\downarrow\sigma$ on the real axis, $F_1$ tends to $1/2$ and extends analytically across that point. This is a limit from the region of absolute convergence. Directly summing whole rounds at the boundary would use terms $\cos(m\alpha)$, which do not tend to zero.

Both the unweighted count and the nonnegative square have a simple pole at $\sigma$, with residues $1/g$ and $1/(2g)$ respectively, where $g=2^{-\sigma}\log2+3^{-\sigma}\log3$. Numerically $\sigma\approx0.7878849110$ and the residues are approximately $1.157715735$ and $0.578857867$. With the same geometric transport, selecting its signed trace or its nonnegative square can thus remove or retain the positive count's real pole. This tests positivity in the two-letter divisibility model. The classical zeta zero location is the book's separate frozen input.

### How many centers does a two-point clock require? {#sec-ou-appc-adaptive-prime-centers}

**Hand derivation (ARGUED).** Use the smoothed prime-power window $M$ with $e=1/10,\ d=1/25$. The elapsed shift $U$ lies in a known positive interval $I=[b-H,b]$, where $0<H<d/3$, and its unknown law has at most two atoms. At every chosen center $s$, the instrument returns the exact population mean $Y(s)=\mathbb E M(s-U)$ for the same law. This recovers a distribution of elapsed shifts. Assigning those shifts to individual paths requires a path preparation model.

Start at the leading edge of the window for the first prime. Write $s(t)=\log2-e-d+t$ and normalize the reading as $Q(t)=(1-\cos(2d))Y(s(t))/(\log(2)/\sqrt2)$. For all three settings below, only the prime 2 can enter the window, and every active term lies on its first taper. Thus $Q(t)=\mathbb E\sin^2((t-U)_+)$. At the first two settings $t_1=b+d/3$ and $t_2=b+2d/3$, the whole support is on that taper. Write $m=\mathbb E e^{2iU}$. Then $1-2Q(t_j)=\cos(2t_j)\Re m+\sin(2t_j)\Im m$. The determinant $\sin(2d/3)>0$, so these readings determine $m$.

Choose the third setting from the data. The short arc gives $|m|\ge\cos H>0$, so $e^{2it}=m/|m|$ has a unique solution $t$ in $I$. If $|m|=1$, the law is concentrated at $t$. Otherwise write the law as $p\delta_u+(1-p)\delta_v$ with $u<t<v$. Put $K=Q(t)$, $S=(1-|m|)/2$ and $L=S-K$. Only the left atom enters the window, giving $K=p\sin^2(t-u)$ and leaving $L=(1-p)\sin^2(v-t)$. The vanishing imaginary part of $e^{-2it}m$ gives $p\sin(2(t-u))=(1-p)\sin(2(v-t))$. Squaring yields $K(p-K)=L(1-p-L)$, hence

$$
p=L/S+K-L,\qquad u=t-\arcsin\sqrt{K/p},\qquad v=t+\arcsin\sqrt{L/(1-p)}.
$$

The short arc fixes both inverse-sine branches. With the first two readings held exact, the recovered weight $p$ has slope $2-1/S$ in $K$. For fixed $0<p<1$, the identity $S=p(1-p)\sin^2(v-u)\,2/(1+|m|)$ shows that $S$ decreases quadratically as the atoms approach each other, amplifying error in the third reading.

Why are three readings necessary in the worst case? Fix the first setting, with continuous single-atom response $f$. If two interior points give distinct values, any ordered pair $(u,v)$ near them admits a positive weight $p$ that keeps the first mean at the midpoint of those original values. If $f$ is constant, fix $p=1/2$ and vary the two atom positions. In either case a two-dimensional open set gives the same first reading, fixing the choice of second setting throughout. On a small circle inside this set, the difference in second readings at antipodal points is continuous and changes sign after a half turn. Two distinct atom pairs therefore agree on both readings.

Any finite list of centers fixed in advance also admits an exact counterexample. Inside $I$, exclude shifts at which a relevant prime power crosses a window breakpoint for one of the centers. Only finitely many shifts are excluded. On each remaining open interval every preset single-atom response is a linear combination of $1,\cos(2U),\sin(2U)$. Choose four points $a,a+h,a+2h,a+3h$ in one such interval with $0<h<d$, and put $A=1+2\cos(2h)$. Give the first and third points relative weights $(1,A)$ in one law and the second and fourth relative weights $(A,1)$ in the other. Both normalizations are $1+A$. The signed weights have generating polynomial $(1-z)(1-2\cos(2h)z+z^2)$, which vanishes at $1,e^{\pm2ih}$. Every preset reading therefore agrees. At the new center take $t=a+h/2$. For all four support points the upper edge is $\log2+t-U\le\log2+H<\log3$, so every larger prime power contributes zero. Only the first point satisfies $U<t$, and the two normalized readings are $\sin^2(h/2)/(1+A)$ and zero. [Preset-center counterexample and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7277658743) · [Adaptive inversion and the minimum number of readings](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7277659524)

**How does a spectral tail affect the gap estimate?** Use one law for all three readings. Let $\Delta$ be its support gap and let each branch have mass at least $p_0$, where $0<p_0\le1/2$. The first two readings give $S=(1-|m|)/2$, with $\sin^2\Delta=S(1-S)/[p(1-p)]$. Clip the estimate of $S$ to $[0,S_m]$, where $S_m=(1-\cos H)/2$, and call it $s$. Write $\widehat K$ for the third measured reading. When $s>0$, clip $1+2\widehat K-s-\widehat K/s$ to $[p_0,1-p_0]$ to get $q$. Clip $s(1-s)/[q(1-q)]$ to $[0,\sin^2H]$. Return gap zero when $s=0$.

Write $\sigma\ge|s-S|$, $k\ge|\widehat K-K|$ and $d_0=p_0(1-p_0)$. Clipping contracts distances and $0\le K\le S$, so $s|q-p|\le s(2k+\sigma)+k+\sigma$. Compare the numerators of the two squared sines, then compare their denominators using the Lipschitz constant $1-2p_0$ of $p(1-p)$ on the mass interval. The absolute error is at most

$$
B=\sigma/d_0+(1-2p_0)\{S_m(2k+\sigma)+k+\sigma\}/d_0^2 .
$$

When either $s$ or $S$ is zero, the other squared sine is bounded directly by $\sigma/d_0$. Since $|\sin^2a-\sin^2b|\ge\sin^2|a-b|$ for $0\le a,b\le H$, the gap error, including coincident support points, is at most $\arcsin\sqrt{\min(B,\sin^2H)}$.

For the taper in the chapter, let $\eta$ bound the normalized single-reading tail. The inverse of the first two linear measurements gives $E=2\eta/\sin(d/3)$ as a bound on complex-moment error. If $E<\cos H$, the error disk displaces the half-argument by at most $V=\tfrac12\arcsin(E/\cos H)$. Projection onto the support interval contracts this error, giving $k=\eta+\sin(2H)V$. The first-order radial error is at most $R\eta$, where $R=2[\sin(2H+4d/3)+\sin(2H+2d/3)]/\sin(2d/3)$. The quadratic norm remainder is at most $E^2/[2(\cos H-E)]$. Thus one can take $\sigma=[R\eta+E^2/(2(\cos H-E))]/2$. For $H=0.012$, $p_0=1/4$ and $A=0.01$, 192-bit interval arithmetic puts the error bound at $T=44\,398\,609\,235$ within $4\times10^{-25}$ of $7.365824537960434\times10^{-9}$. The exact critical-drift tolerance $[\sqrt2 A-2\arcsin(\sin A/\sqrt2)]/16$ lies within $4\times10^{-25}$ of $7.365824538107666\times10^{-9}$. [Uniform error derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278061574) · [Interval evaluation of the cutoff](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284878225)

## Rational frame averages and angular readings of the Riemann zeros

<a id="mirror-arc-octant-angular-clock-common-slope"></a>

**What happens to the mean slope and the oscillation after two pairs of poles have been hidden?** `ARGUED` For the [degree-eight weight cancelling two pairs](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-two-nulls), the linear baseline remains $X/\pi$. More generally, take any fixed even $2\pi$-periodic weight $w$ of mean one and bounded variation. Let $C_w(X)$ count the positive boundary clocks up to reduced denominator $X$, weighted by direction. Then

$$
C_w(X)=X/\pi+O\!\left((\|w\|_\infty+\operatorname{Var}(w))\sqrt X\log(2X)\right),\qquad X\ge2 .
$$

To track the angles, write the Pythagorean parameters as $m>n>0$ and set $\vartheta=\arg(m+in)\in(0,\pi/4)$. Both orders of the legs have weight $w(8\vartheta)$, since exchanging them negates the fourth angle modulo $2\pi$. For a prefix sector $0<\vartheta\le u\le\pi/4$, first count pairs of opposite parity with $m^2+n^2\le Y$. The two parity classes have combined density one half, giving $uY/4+O(\sqrt Y+1)$ uniformly in $u$. Tile each parity lattice by squares of side two. Only the $O(\sqrt Y+1)$ boundary squares along the two radii and the circular arc can affect the estimate. Apply Möbius inversion over the odd common divisors and multiply by two for the two leg orders. The number of primitive ordered readings in this parameter sector is $4uX/\pi^2+O(\sqrt X\log(2X))$, using $\prod_{p>2}(1-p^{-2})=8/\pi^2$. Angular partial summation of the uniform prefix estimate gives main coefficient $(4/\pi^2)\int_0^{\pi/4}w(8u)\,du=1/\pi$. Total variation controls the error, with the same prefix bound for one-sided endpoint limits.

For the degree-eight weight set $E_w(X)=C_w(X)-X/\pi$. The cumulative-count residue at the third pair has magnitude greater than $0.15217869067$. The [two-sided nonnegative Mellin argument](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-two-sided-first-zero-bound) gives

$$
\limsup_{X\to\infty}E_w(X)/X^{1/4}\ge0.15217869067,\qquad
\liminf_{X\to\infty}E_w(X)/X^{1/4}\le-0.15217869067 .
$$

The argument uses continuation along the real half-line $s>1/4$. The pole at $s=1$ has been subtracted and $s=1/4$ itself is regular. The positive-order angular Hecke numerators are entire, and the book's classical RH locates the nontrivial zeros of the denominator. At the same third zero the unweighted residue has magnitude between $0.06565043827$ and $0.06565043829$. The two counts have the same linear main term while this individual spectral component is amplified by a factor greater than $2.318$. Other frequencies also contribute to the full error.

<a id="ou-two-height-prime-intensity"></a>

**Which prime clock best distinguishes the two terminal pointers when its angular origin is unknown?** `MODEL` Both routes use the same analyzer rays in the common arrival frame. A unit ray $r$ reads the squared projection of a pointer, so a difference of pointer projectors $D$ gives the reading $r^TDr$. At each sampled height $\gamma_j$ take two groups of four rays. In each group the rays share a nonnegative axial coordinate and successive azimuths differ by $\pi/2$. Their squared transverse lengths are $u$ and $v$, chosen in $[0,1]$ before mounting. The first group starts at azimuth zero, the second at $\pi/4+\alpha+\gamma_j\log p$. One unknown offset $\alpha$ applies at every height. Keep the ray and height labels, square each contrast reading, and average with equal exposure for the two groups and four rays within each group. The height weights $h_j$ are nonnegative and sum to one. Under the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), $p^{\rho_j-1/2}=e^{i\gamma_j\log p}$ at a nontrivial zero.

`ARGUED` Write $c=32039/32761$ and $s=6840/32761$. The terminal pointers are $j$ and $cj-sk$. Their projector difference has transverse block $\left(\begin{smallmatrix}X&Y\\Y&-X\end{smallmatrix}\right)$ with $X=s^2$, $Y=cs$ and $X^2+Y^2=s^2$. Its squared Frobenius norm is $2s^2$. For a ray with squared transverse length $t$ and azimuth $\phi$, the reading is $t(X\cos2\phi+Y\sin2\phi)$. Squaring leaves a constant and a fourth harmonic. Put $\nu_p=\sum_j h_j e^{4i\gamma_j\log p}$. Varying $\alpha$ can align the fourth harmonic against the rotating group's constant term. After division by $2s^2$, the least mean square over all common offsets is
$$
G_{\rm pair}(u,v)=\frac{u^2s^2}{4}+\frac{v^2(1-|\nu_p|)}{8}.
$$
Both groups may be placed on the equator ($u=v=1$) to maximize separation for these two pointers. Even one height leaves the fixed group with a positive reading.

The design changes if the same instrument must detect every contrast of the form $D=\left(\begin{smallmatrix}0&a&b\\a&X&Y\\b&Y&-X\end{smallmatrix}\right)$. For $D\ne0$ normalize the mean square by $\|D\|_F^2$. Summing the four rays removes the cross terms between $(a,b)$ and $(X,Y)$. The axial gain is $[u(1-u)+v(1-v)]/2$. In the transverse block the fixed group observes one direction, and the worst common offset aligns its blind direction with the rotating group's least eigenvector. The resulting least gain in this block is $v^2(1-|\nu_p|)/8$. Consequently the best squared gain guaranteed for every such contrast and every offset is $(1-|\nu_p|)/8$, attained at $u=1/2$, $v=1$. [Four-ray sum and eigenvalue calculation](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7387943425)

`CERT` With equal exposure at the first two positive zero ordinates, $|\nu_p|=|\cos(2(\gamma_2-\gamma_1)\log p)|$. Among $2,3,5,7,11,13$, the largest uniform squared gain lies in $(0.11957734,0.11957735)$ at $p=11$, and the smallest in $(0.00094540,0.00094541)$ at $p=2$. At 192-bit precision Arb encloses the first two consecutive positive zero ordinates within $10^{-15}$ of $14.134725141734694$ and $21.022039638771555$, respectively. Substitution of these intervals in the cosine formula gives $|\nu_p|$ within $5.1\times10^{-7}$ of $0.992437,0.839200,0.984153,0.100483,0.043381,0.715325$, in the prime order above. For the two specified pointers, taking both groups on the equator at $p=11$ gives a worst-case root-mean-square separation $\sqrt{2s^2 G_{\rm pair}(1,1)}$ in $(0.10665415,0.10665417)$. Let $e_{jgr}$ be the error on the raw intensity at height $j$, group $g$ and ray $r$, with $\|e\|_h^2=\sum_{jgr}(h_j/8)e_{jgr}^2$. When both reports use the same physical mounting, weighted Euclidean errors of radius $0.0533$ per route leave their error balls disjoint. For a single report with a separately fitted mounting under each hypothesis, shift the second offset by $-\arctan(s/c)$. All rotating-ray readings then agree. The fixed-ray differences alternate between $s^2$ and $-s^2$ and carry half the exposure. The shortest distance between the two report classes is therefore $s^2/\sqrt2$. Their error balls first intersect at radius $s^2/(2\sqrt2)\approx0.01541178$ per fit. [Interval comparison](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7387943425) · [Fixed-route gain and error radius](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389115983)

<a id="mirror-arc-rational-angular-frame-averages"></a>

**How many positive-weight frame settings guarantee recovery of the unweighted clock count?** `MODEL` Keep the rational boundary points fixed and rotate the detector through physical angles $\delta_j$ so that it reads $w(4\alpha-4\delta_j)$. Allow an unknown common initial alignment. Require one nonnegative average to recover the constant one for every mean-one angular response of degree at most $d$, at every direction. Recovering the unweighted count point by point also restores the [spectral signal hidden by angular selection](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-two-nulls).

`ARGUED` Write $z_j=e^{4i\delta_j}$ for the distinct effective nodes and $b_j$ for their positive weights. The criterion is $\sum b_j=1$ and $\sum b_jz_j^k=0$ for $1\le k\le d$. A finite Fourier expansion proves sufficiency. For necessity use the nonnegative tests $1+\cos(k\theta+\beta)$ at arbitrary phase. Conjugation gives the negative moments. With unrestricted real rotation angles, $d+1$ settings are necessary and sufficient. The functions $1,z,\ldots,z^d$ have identity Gram matrix for the discrete measure, hence need at least $d+1$ nodes. A uniform regular polygon attains the bound.

If the physical frames must have rational coordinates, $\cos\delta_j,\sin\delta_j\in\mathbb Q$, the minima for degree three and degree eight increase to **seven and seventeen**, respectively. The fourth-angle nodes are essential here. The identities $\cos4\delta=1-8\cos^2\delta\sin^2\delta$ and $\sin4\delta=4\cos\delta\sin\delta(\cos^2\delta-\sin^2\delta)$ imply $z_j\equiv1\bmod8$ in the Gaussian rationals with odd denominators. A primitive Pythagorean denominator is odd and at least one coordinate numerator is even.

Suppose there are $d<n\le2d$ nodes. Their monic polynomial $P(z)=\prod_{j=1}^n(z-z_j)$ vanishes at all nodes, so the discrete average of $z^{-d}P(z)$ is zero. Every exponent is in $[-d,d]$, making this average exactly the coefficient of $z^d$ in $P$. Yet $P(z)\equiv(z-1)^n\bmod8$. As $n$ runs from $d+1$ to $2d$, the values of $\binom nd$ modulo eight are $4,2,4$ for $d=3$ and $1,5,5,7,7,3,3,6$ for $d=8$. None vanishes.

Both bounds are attained with positive rational weights. Put $e^{i\delta}=(64+im)/(64-im)$. For degree three take $m=0,7,15,22,31,40,51$. For degree eight take $m=0,3,6,9,12,15,18,21,25,28,32,36,40,44,48,53,58$. Solve the rational system with moment rows $1,\Re z,\Im z,\ldots,\Re z^d,\Im z^d$ and right side $(1,0,\ldots,0)^{\mathsf T}$. The smallest weights lie in $(.1284,.1285)$ and $(.0456,.0457)$, respectively, and the moment equalities can be checked with rational arithmetic. This control assumes the listed rational frames can be set independently. Realizing them with a specified gate library is a separate apparatus condition.

<a id="mirror-arc-rational-angular-all-degrees"></a>

**Do the seven and seventeen settings follow one counting rule?** `ARGUED` For every integer $d\ge1$, the [four-angle experiment with rational physical rotations](appendix-g-finite-clock-calibration.md#mirror-arc-rational-angular-frame-averages) requires exactly $2d+1$ frame settings to recover the mean of every response of degree at most $d$.

::: {.theorem #thm-ou-dyadic-central-elementary title="Nonvanishing of the middle elementary symmetric sum" lean="D5/S3/Analytic/Interpolation/DyadicCentralElementary.central_elementary_ne_zero"}
Let $R$ be a commutative integral domain of characteristic zero in which $2$ is a nonunit. For every nonnegative integer $d$ and every $u_1,\ldots,u_{2d}\in R$, put $z_j=1+4u_j$. Then
$$
\sum_{\substack{S\subseteq\{1,\ldots,2d\}\\ |S|=d}}\prod_{j\in S} z_j\ne0.
$$
The sum runs over subsets of indices, so the node values may repeat.
:::

::: proof
Let $V$ be the exponent of $2$ in $\binom{2d}{d}$. In the product expansion, the constant term is this binomial coefficient. Each monomial in $h\ge1$ perturbations has coefficient $4^h\binom{2d-h}{d-h}$, divisible by $2^{V+1}$. If the whole sum vanished, cancelling $2^V$ would make an odd integer a multiple of $2$ in $R$, forcing $2$ to be a unit. For the application, take the ring of Gaussian rationals of odd denominator. Here $2$ is a nonunit and the quadruple-angle nodes satisfy $z_j-1\in8R\subseteq4R$. This supplies the nonzero coefficient in the lower bound. The full proof is checked by the Lean kernel.
:::

Suppose at most $2d$ nodes suffice. Pad the list with copies of $1$ to form the monic polynomial $P(z)=\prod_{j=1}^{2d}(z-z_j)$. The padding affects only the polynomial. Every original measurement node is a root, so its original quadrature rule gives $\sum b_j z_j^{-d}P(z_j)=0$. The moment conditions from $-d$ to $d$ force the middle coefficient of $P$ to vanish. This coefficient is $(-1)^d e_d(z_1,\ldots,z_{2d})$, where $e_k$ is the elementary symmetric polynomial.

Set $t_j=z_j-1$. In the Gaussian rationals with odd denominators, $t_j\in8\mathbb Z_{(2)}[i]$. Choosing the remaining unit factors after selecting $h$ perturbations gives

$$
\frac{e_d(1+t_1,\ldots,1+t_{2d})}{\binom{2d}{d}}
=1+\sum_{h=1}^d \frac{(d)_h}{(2d)_h}\,e_h(t_1,\ldots,t_{2d}),
$$

where $(a)_h=a(a-1)\cdots(a-h+1)$. The denominator $(2d)_h$ has $\lceil h/2\rceil$ even factors. Removing a factor of two from each gives exactly the first $\lceil h/2\rceil$ factors of $(d)_h$. All other denominator factors are odd. The ratio thus has at most $2^{\lceil h/2\rceil}$ as its power-of-two denominator. Since $e_h(t)$ is divisible by $8^h$, each correction on the right is divisible by two. After division by the binomial coefficient and the sign, the middle coefficient is one modulo two and cannot vanish.

For the upper bound, place $2d+1$ equally spaced effective nodes on the unit circle. The real moment rows $1,\Re z,\Im z,\ldots,\Re z^d,\Im z^d$ form an invertible square matrix. Multiplying a nonzero trigonometric polynomial of degree $d$ by $z^d$ gives a polynomial of degree at most $2d$, which cannot vanish at all the nodes. The quadrature weights are all $1/(2d+1)$. The inverse matrix depends continuously on its nodes, so sufficiently small perturbations keep the weights positive. The rational physical rotations $(1+iu)/(1-iu)$ with $u\in\mathbb Q$ are dense on the circle, and so are their fourth powers. Each effective node can therefore be replaced by a sufficiently close fourth power of a rational frame. The matrix and right side are then rational, so the positive weights are rational too.

## Finite gate preparations and spherical clock fields

<a id="mirror-arc-hexagram-prime-lapse-calibration"></a>

**If all stationary clocks reached by the [64 hexagram gates of §38.18](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours) run at the same rate, which spatial variation can the experiment miss?** `MODEL` In the [spacetime with conformal clock freedom](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-light-conformal-clock-rates), take

$$
V(n)=1+\eta n_1n_2n_3,\qquad |\eta|\le1 .
$$

The bound $|n_1n_2n_3|\le1/(3\sqrt3)$ gives a positive rate. Starting from the signed rotor $q=1$, apply hexagram gates $q\mapsto lq\bar r$ and use $H(q)=qi\bar q/\|q\|^2$ as the position of the receiving clock. Two successive pulses along the same route give the received-to-emitted proper-period ratio $V(H(q))/V(e_1)$. [The six signed axes reachable by native gates](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours)

`ARGUED` Any number of hexagram gates produces a Hurwitz unit. Their conjugation actions are generated by cycling the coordinates and flipping an even number of signs. Starting at the identity therefore selects only the six signed coordinate axes, each with period ratio one. The lapse $V$ itself is invariant under the full tetrahedral rotation group. Every invariant spherical polynomial of degree at most two is constant. The even sign flips eliminate the linear and mixed quadratic terms, and cycling gives all three squares the same coefficient. Their sum is one on the sphere. Thus degree three is minimal for a hidden variation with this symmetry.

Now also allow left multiplication by the six [norm-five prime rotors of §30.6](appendix-a-complementary-calibration-design.md#mirror-arc-prime-throat-signed-octant-word), namely $1\pm2i,1\pm2j,1\pm2k$. Inserting arbitrarily many free native gates on either side of a single prime rotor $p$ gives an endpoint $h_1 p h_2$ for Hurwitz units $h_1,h_2$. Conjugation by $h_2$ first sends $i$ to a signed axis. The rotor $p$ turns it about a coordinate axis, leaving at least one component zero, a property preserved by $h_1$. These clocks still give ratio one.

Two prime rotors suffice. Left multiplication first by $1+2k$ and then by $1+2i$ gives $q=1+2i-4j+2k$, with Hopf position $(-15,-12,16)/25$. There the pulse-period ratio relative to $e_1$ is $1+(2880/15625)\eta$. For $\eta\ne0$ this detects the hidden variation, and the one-gate bound makes the two-gate word shortest. The gate count measures the cost of selecting the receiver site. Pulse timing begins after preparation.

<a id="mirror-arc-two-prime-gate-lapse-tomography"></a>

**For a general polynomial clock field on the sphere, which degrees can the [two-prime-gate pulse test](appendix-g-finite-clock-calibration.md#mirror-arc-hexagram-prime-lapse-calibration) recover?** `MODEL` Fix the transmitting clock at $e_1$ and use $V(e_1)$ as the unit, recording the positive period ratio $V(x)/V(e_1)$ at each site. Native gates are free and up to two norm-five rotors are available. Native conjugations permute the same six prime rotors, so moving native factors past the prime gates reduces the search to repeated axial turns from six signed axes. The numbers of reachable sites at depths zero, one and two are $6,30,150$. The complete two-step list consists of all signed permutations of the following triples, each divided by $25$:

$$
(25,0,0),\ (15,20,0),\ (7,24,0),\ (12,15,16),\ (9,12,20).
$$

For example, apply the first-axis turns $(y,z)\mapsto((-3y\mp4z)/5,(\pm4y-3z)/5)$ and their coordinate cycles successively to the six starting sites. The list includes shorter preparations.

`ARGUED` The highest total spherical polynomial degrees recovered uniquely at depths zero, one and two are **one, two and eight**, respectively. The differences at opposite axes recover linear terms at depth zero, while $xy$ vanishes on the axes. At depth one, sign changes within each coordinate plane isolate the mixed quadratic terms. The axes determine the combination of the pure squares and the constant on the sphere. The cubic $xyz$ still vanishes everywhere in the one-step list.

For two gates split the polynomial by parity in each coordinate. A component odd in $k$ coordinates is their product times a polynomial in $X=x^2,Y=y^2$ of degree at most $\lfloor(d-k)/2\rfloor$, since $z^2=1-X-Y$. All signs are sampled and the components can be recovered separately. For an integer rank certificate take the distinct nonnegative permutations of the five integer triples, sort lexicographically and keep rows with their first $k$ coordinates nonzero. Use columns $X^iY^{s-i}$ ordered by increasing $s$, then by increasing $i$. Evaluating on squared integer coordinates merely scales the columns. Working modulo the prime $65537$, scan the rows in order and retain a row whenever the rank increases. At $d=8$ the results are as follows, with coordinate permutations covering all parity types of each size.

| $k$ | Columns | Selected determinant modulo $65537$ |
| ---: | ---: | ---: |
| 0 | 15 | 28400 |
| 1 | 10 | 40747 |
| 2 | 10 | 51354 |
| 3 | 6 | 57365 |

At $d=9$ the entries for $k=0,2$ are unchanged. For $k=1$ the 15-column minor is $7240$. For the ten columns at $k=3$, retain the rank-increasing rows as above and drop column 8 in zero-based numbering. The order-nine minor is $14782$. Exactly one spherical polynomial direction is invisible. Put $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$. The null direction is spanned by

$$
xyz\,(9974016-56250000p+244140625q).
$$

The prefactor vanishes on the three coordinate-plane types. Substituting either remaining type makes the bracket vanish. This function is nonzero at generic points of the sphere, so the minors give the exact degree-nine nullity. Adding a sufficiently small nonzero multiple to a constant positive clock keeps every one of the 150 period ratios equal to one.

<a id="mirror-arc-prime-gate-exact-denominator-depth"></a>

**Given the receiving clock's rational direction, can one read off a shortest prime-rotor route from the six native axes?** `MODEL` Use the six norm-five rotations of the [two-gate sampling experiment](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-lapse-tomography) and permit native gates to choose any signed axis as the starting point for free. Native frame changes can be moved to the ends of the prime word by relabeling the axial gates. Fix the external frame and record the successive spatial rotations.

`ARGUED` The exactly reachable rational unit directions are those whose least common denominator is a power of five. If the denominator is $5^d$, the minimum number of prime gates is $d$. Every step has matrix denominator five, giving the lower bound. To construct a shortest route write $n=(A,B,C)/5^d$ with $d>0$ and at least one numerator prime to five. The squares modulo five are $0,1,4$ and their sum here is $5^{2d}$, so exactly one coordinate is divisible by five. Cycle the coordinates so that this is $A$. Then $B,C$ are units modulo $25$ and $B^2+C^2=0\bmod25$. Consequently $C/B$ is $7$ or $-7\bmod25$: the product $(v-7)(v+7)$ is divisible by $25$ and the two factors cannot both be divisible by five.

A first-axis turn gives numerators $(5A,-3B\mp4C,\pm4B-3C)$ over $5^{d+1}$. If $C/B=7\bmod25$, choose $(-3B+4C,-4B-3C)$, both divisible by $25$. The opposite root selects the opposite gate. Cancelling $25$ leaves denominator at most $5^{d-1}$, and reversing a single step shows the denominator is exactly $5^{d-1}$. The other gate about this axis leaves a transverse entry nonzero modulo five. A gate about either remaining axis mixes a multiple of five with a unit and again leaves a nonzero entry modulo five. These five choices all raise the denominator to $5^{d+1}$, giving a unique descending gate. Repeat to denominator one, then reverse and invert the recorded gates to obtain the route.

Of the six gates at each signed axis, two fix the site and four give different first-layer sites. Each deeper site has one descending and five ascending edges. If two ascending steps arrive at the same site, its unique descending gate identifies both the gate and the parent. Hence exactly $24\cdot5^{d-1}$ sites have minimum depth $d\ge1$, and $6\cdot5^d$ sites are reachable in at most $d$ steps. Uniqueness refers to the prime-rotation path in the fixed frame. Free native gates and multiple addresses implementing a rotation can still give different control records.

<a id="ou-norm-five-hopf-word-fibers"></a>

**Which complete prime-gate words can the same clock direction hide?** `MODEL` Fix the initial spinor $1$, the directed Hopf axis $i$ and an integer $n\ge1$. In the fixed frame, use reduced products $A=g_1\cdots g_n$ on the six gates $1\pm2i,1\pm2j,1\pm2k$, with no adjacent conjugate letters. The squared norm is $5^n$, and the observation is $H(A)=Ai\bar A/5^n$. In this product convention the rightmost letter acts first on the axis. Here the start is fixed at $i$; the preceding shortest-route model allows any of the six signed axes as a free starting choice.

`ARGUED` The $M=6\cdot5^{n-1}$ words of length exactly $n$ give exactly $5^n$ directions. Exactly $5^{n-1}$ directions each have two words, and the other $4\cdot5^{n-1}$ each have one. Remove the maximal trailing run on the $i$ axis to write $A=P(1\pm2i)^r$, allowing $r=0$. The run has one sign by reduction and fixes $i$. If $P$ has positive length $d$, its rightmost letter is nonaxial and first takes $i$ to least denominator five. Each subsequent step raises the denominator exponent by one: the unique descending gate at the current site reverses the preceding step, and reduction excludes that gate. Thus the measured direction has least denominator $5^d$, and reversing the unique descending route recovers $P$. The known total length supplies $r=n-d$, and the direction $i$ has $P$ empty. [Unique denominator descent](#mirror-arc-prime-gate-exact-denominator-depth)

At $d=n$ there are $4\cdot5^{n-1}$ prefixes, counting from the nonaxial rightmost letter, and each direction has one word. At $d<n$ each prefix has both signs of extension; unique descent distinguishes the directions of different prefixes. Including the empty prefix, there are exactly $1+\sum_{d=1}^{n-1}4\cdot5^{d-1}=5^{n-1}$ double fibers. This accounts for every collision. Under a uniform word law, one third of the words lie in double fibers, and the best success probability from the direction alone is $5^n/M=5/6$.

On every double fiber a single fixed $\Omega$-FRACTRAN integrality guard distinguishes the two words. Put $B(A)=1$ precisely when $A(1-2i)/5$ has four integer coordinates, and put $B(A)=0$ otherwise. For $A=(a,b,c,d)$, the four integer numerators tested are explicitly $(a+2b,\ b-2a,\ c-2d,\ d+2c)$.

If the last letter is $1+2i$, then $A(1-2i)=5g_1\cdots g_{n-1}$. More generally, modulo five the conjugate of the last letter is the unique one of the six letters annihilated by $A$ on the right. Reduced-word primitivity makes $A$ nonzero modulo five. The difference of two distinct letters has squared norm $8$ or $16$, so it is invertible modulo five. If $A$ annihilated both letters, it would annihilate their difference and would vanish, a contradiction. Thus $B(A)=1$ exactly when the last letter is $1+2i$. This one bit distinguishes the two tail signs on every double fiber, while the direction resolves singleton fibers; hence $(H(A),B(A))$ is injective on complete words at known $n$. The guard takes the exact integer quaternion $A$, retained separately in the control record, as input; Hopf direction alone cannot recover that input. This written deduction uses [reduced-word primitivity](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/en/ch14-adelic-closure-and-hurwitz-primes.md#L166) and the [integer quaternion guard semantics](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L171).

One additional fixed real scalar reading also suffices: retain $S(A)=\langle k,Aj\bar A/5^n\rangle$. For a pair with prefix $P$ and tail length $r>0$, write $(-3+4i)^r=c_r+i b_r$. The unnormalized conjugations are $(1\pm2i)^rj(1\mp2i)^r=c_rj\pm b_rk$, so the scalar readings differ by $S\bigl(P(1+2i)^r\bigr)-S\bigl(P(1-2i)^r\bigr) =\frac{2b_r\langle k,Pk\bar P\rangle}{5^n}$.

The integer $b_r$ is a nonzero multiple of four. Divisibility by four follows by expanding the power; nonvanishing can be checked modulo five: the evaluations $i=2,-2$ take $-3+4i$ to $0,4$, so its $r$th power has different values at the two evaluations. Every letter is $1$ modulo two, so the $k$-coordinate of $Pk\bar P$ is odd. The scalar separation on every double fiber is therefore at least $8/5^n$, and $(H(A),S(A))$ is also injective on complete words at known $n$.

All components of $H(A)$ have denominator dividing $5^n$, so componentwise error strictly below $1/(2\cdot5^n)$ allows exact grid rounding. For an unoriented line, choose either unit representative and round first; the grid then determines its sign. Since $A=(a,b,c,d)$ has $c,d$ even, $5^nH(A)_i=5^n-2(c^2+d^2)\equiv5^n\pmod8$, and $5^n$ is odd, exactly one of the two signs has this residue. Once the fiber is found, scalar error strictly below $4/5^n$ allows unique selection on every pair. These are sufficient error bounds valid uniformly at each depth. Depth zero has only the empty word, and the first collision already occurs at $n=1$: the words $1\pm2i$ both give direction $i$, their scalar readings are $\pm4/5$, and the two quotients are $1$ and $(-3-4i)/5$, respectively. Thus one bit is minimal; at this smallest depth, scalar error $4/5$ can make both words read zero, so the strict bound cannot be relaxed. As count checks, $n=2$ gives 30 words, 25 directions and 5 double fibers; $n=7$ gives 93750 words, 78125 directions, 15625 double fibers and 62500 singleton fibers.

The two real readings also determine the word when its length is unknown. The direction still recovers $P$ and its length $d$. Write the remaining tail as a signed exponent $t\in\mathbb Z$, with $t=0$ for the empty tail, and put $\lambda=(-3+4i)/5$. With $C=\langle k,Pj\bar P\rangle$ and $D=\langle k,Pk\bar P\rangle$, the scalar equals $5^{-d}\operatorname{Re}((C-iD)\lambda^t)$. Here $C$ is divisible by four and $D$ is odd, since $P$ has odd real coordinate and even imaginary coordinates. Two complex numbers of that form have equal modulus, so equal real parts make them equal or conjugate. The first case gives equal exponents, since $\lambda+\lambda^{-1}=-6/5$ rules out a root of unity by algebraic integrality. The second would give $(C-iD)\lambda^{t+u}=C+iD$. Modulo four in $\mathbb Z[i,1/5]$, $\lambda\equiv1$, whereas the two sides differ by $2iD\ne0$. Thus the scalar determines $t$ and the length $d+|t|$. With any common depth bound $N$, the scalar of each candidate lies in $4\mathbb Z/5^N$, so its error can be smaller than $2/5^N$ and still round to the exact scalar.

**What can the signed reading retain from a zero preparation?** `MODEL` Keep $n$ and $M$ fixed, and take $x>1$ and $0\le a\le1$. Draw one word at each positive ordinate $\gamma$ of a nontrivial Riemann $\zeta$ zero, with analytic multiplicity, and truncate at height $T$. Each singleton word has probability $1/M$. Within each double fiber, the two tail signs receive probabilities $(1\pm a\cos(\gamma\log x))/M$. Each pair has constant total probability $2/M$, and all probabilities sum to one, so the conditional probability of every direction is independent of both $\gamma$ and $x$. Let $Y_\gamma$ be the recovered tail sign $2B(A)-1$ on a double fiber, with value zero on a singleton. There are $M/6$ pairs, so $\mathbb E(Y_\gamma\mid\gamma)=\frac a3\cos(\gamma\log x),\qquad \mathbb E(Y_\gamma^2\mid\gamma)=\frac13$. `ARGUED` The book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives $x^\rho=\sqrt{x}\,e^{i\gamma\log x}$. At fixed $x$, divide the [sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) by $T\sqrt{x}$ and take real parts to obtain $T^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)\to-\Lambda(x)/(2\pi\sqrt{x})$. Here $\Lambda(x)=\log p$ when $x=p^m$ for a prime $p$ and an integer $m\ge1$, and is zero at other $x>1$. At resonance $J_T(0)=T$; away from resonance $J_T(\log(x/q))$ is bounded in $T$, and the estimate's remainder is $O_x(\log^2 T)=o(T)$. Hence

$$
\lim_{T\to\infty}\frac1T\sum_{0<\gamma\le T}
\mathbb E(Y_\gamma\mid\gamma)=-\frac{a\Lambda(x)}{6\pi\sqrt{x}}.
$$

If the word draws are independent conditional on the ordinates, the variance of $T^{-1}\sum Y_\gamma$ is at most $N(T)/(3T^2)=O(\log T/T)$, where $N(T)$ counts positive ordinates with multiplicity. The variance tends to zero, and convergence of the expectation to the displayed limit gives the same limit in mean square. In particular, the signed record yields $-a\log5/(6\pi\sqrt5)$ at $x=5$ and zero at $x=6$, with identical direction laws at the two settings. The word probabilities and angular coupling specify the `MODEL`; fiber decoding and the limit are written deductions, `ARGUED`. Executing this sampler with the [native 64-rule list](appendix-a-arc-body-transport.md#ou-short-waist-native-replay) remains a separate compilation claim; [clock matching on one arc and two orthogonal arcs](#mirror-arc-orthogonal-octant-clock-matching) retains its own geometric routes and timing assumptions.

<a id="mirror-arc-two-prime-gate-positive-cubature"></a>

**If the observer wants only the mean clock rate over the sphere, which degrees can the same two prime gates measure?** `MODEL` On the [150 clock sites reachable in two steps](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-lapse-tomography), sample uniformly within each signed-permutation class and assign fixed positive probabilities to the classes. The target is integration against normalized area on the unit sphere. Using the transmitter clock as unit makes the integrand the receiver period ratio.

`ARGUED` The highest exact integration degrees at depths zero, at most one and at most two are three, five and eleven respectively. Any proposed rule can be averaged over all signed coordinate permutations. The area measure has the same symmetry, so exactness is preserved. It suffices to test symmetric polynomials, since both readings then agree with readings on the symmetrized polynomial. With $X=x^2,Y=y^2,Z=z^2$ we have $X+Y+Z=1$. The two remaining generators are $p=XY+YZ+ZX,\ q=XYZ$, of spherical degrees four and six. The axes have $p=0$, giving exactness through degree three. One step adds the orbit of $(3,4,0)/5$ with $p=144/625$. Assign mass $125/144$ to this orbit and the remainder to the axes, giving mean $p=1/5$. Every one-step site has $q=0$ while its area average is $1/105$, proving optimality at degree five.

For two steps take the [five ordered coordinate types](#mirror-arc-two-prime-gate-lapse-tomography) as columns and take $1,p,q,p^2,pq$ as rows of a matrix $A$. Solve

$$
A w=(1,\ 1/5,\ 1/105,\ 1/21,\ 1/385)^{\mathsf T}.
$$

The right side follows from the rotationally symmetric Gaussian integral, giving $\mathbb E[X^aY^bZ^c]=(2a-1)!!(2b-1)!!(2c-1)!!/(2a+2b+2c+1)!!$ with $(-1)!!=1$. Reduction of the rational entries modulo $65537$ gives determinant $37004$. The five entries of the rational solution lie in $(.011,.012),(.248,.249),(.284,.285),(.054,.055),(.402,.403)$, respectively. The exact solution supplies the weights, with positive mass at every signed site. These rows exhaust the symmetric monomials through degree eleven.

Degree twelve would still force the same five masses. For $q^2$ their weighted mean exceeds its area average $1/5005$ by exactly $11681279/1221923828125$. Even signed weights on the individual sites must pass the same test after symmetrization. Thus two steps can integrate every clock polynomial through degree eleven. The [invisible degree-nine direction](#mirror-arc-two-prime-gate-lapse-tomography) contains a factor $xyz$ and has area average zero. Computing a mean and recovering the full field impose different measurement requirements.

<a id="mirror-arc-two-prime-gate-landau-residual"></a>

**What survives in a Riemann-zero-driven oscillation experiment when the prime-rotor preparations integrate every spherical polynomial through degree eleven?** `MODEL` Use the [positive 150-site two-gate rule](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-positive-cubature). Fix the axis $e_1$ and read $\cos(t\gamma\, n\cdot e_1)$ at each prepared site $n$ and positive ordinate $\gamma$. A conjugate zero pair gives the same real reading. Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [fixed-frequency Landau formula in appendix C](appendix-c.md), summing positive ordinates with analytic multiplicity. The experiment specifies the coupling between input frequency and angle.

`ARGUED` The single-row mean over uniform spherical area is $\sin(t\gamma)/(t\gamma)$ because $n\cdot e_1$ is uniform on $[-1,1]$. Near $t\gamma=0$ the discrete rule differs by at most $2|t\gamma|^{12}/12!$. It integrates the Taylor polynomial through degree eleven exactly, and the derivative bound applies to each remainder. At $t\gamma=50\pi$, however, all 150 sites read one and the area mean is zero. The first zero and the calibrated delay $50\pi/\gamma_1$ give a direct check.

For a comparison on the full zero spectrum take an integer $m\ge2$ and set $t=25\log m$. Write $b_k$ for the mass at $k=25|n\cdot e_1|$. Give each of the three absolute coordinate entries of orbit $s$ mass $w_s/3$ using the previous section's orbit weights and the integer numerators of the sites. The values of $k$ are $0,7,9,12,15,16,20,24,25$, with $b_0=128635798163/695280402432$. Let $A_m(T)$ sum the gate averages over $0<\gamma\le T$ and divide by $T$, and let $N(T)$ count the contributing zeros. Removing the preparations lying exactly on the equator gives

$$
\lim_{T\to\infty}\left(A_m(T)-b_0\frac{N(T)}{T}\right)
 =-\frac1{2\pi}\sum_{k>0} b_k\frac{\Lambda(m^k)}{m^{k/2}}.
$$

Apply the fixed-frequency formula at $m^k>1$ for each of the eight nonzero bins. For continuous spherical area the entire normalized reading tends to zero: partial summation from $N(T)=O(T\log(2+T))$ gives $\sum_{0<\gamma\le T}1/\gamma=O(\log^2(2+T))$. The discrete residual is strictly negative when $m$ is a prime power and zero when $m$ has two distinct prime factors. Taking $A_2(T)-A_6(T)$ cancels the common equatorial term and gives a limit in $(-0.001934025,-0.001934024)$. Continuous angular averaging gives a zero limit at both settings. The prime-power response here depends on coupling the fixed rational observation directions to the zero spectrum.

From the repository root, run `python3 books/omega-unification/replay/two-gate-clock-sampling.py` to reproduce the three experiments with the Python standard library. The program enumerates all 150 preparations and reports the degree-eight and degree-nine evaluation ranks, five rational orbit masses, and the fixed-frequency limits at $m=2$ and $m=6$ after subtracting the equatorial contribution.

<a id="mirror-arc-conformal-wave-propagation-and-cut"></a>

**Does composing propagation across an observer's intermediate slice count the conformal clock rate twice?** `MODEL` Add a wave probe to the three-dimensional spacetime $g=V^2\bar g$ of the [orthogonal light experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-light-conformal-clock-rates). Use a massless conformally coupled scalar with $P_g=\Box_g-R_g/8$, where $R_g$ is scalar curvature. The pulse response is the retarded fundamental solution with kernel normalized against spacetime volume at the source. The background is the globally hyperbolic spherical cylinder without boundary, and $V$ is smooth, positive and stationary. This equation specifies the coherent propagation dynamics. [Conformal scalar fields and retarded solutions](https://arxiv.org/abs/0806.0803)

`ARGUED` Write $f=\log V$ and initially take inner products and derivatives with $\bar g$. The three-dimensional transformation laws are $\Box_g\phi=V^{-2}(\bar\Box\phi+\langle df,d\phi\rangle)$ and $R_g=V^{-2}(\bar R-4\bar\Box f-2\langle df,df\rangle)$. Differentiating the product gives $P_g(V^{-1/2}\psi)=V^{-5/2}P_{\bar g}\psi$. The metrics have the same causal support and their volumes differ by $V^3$, giving the distributional identity for retarded kernels

$$
G_g(b,a)=V(b)^{-1/2}G_{\bar g}(b,a)V(a)^{-1/2}.
$$

For a reading at two fixed spatial sites, smear in time with a smooth source pulse and detector window having nonzero reference response. The stationary endpoint factors pass through the time integrals. If source strength, detector gain and coordinate-time windows are calibrated to this kernel convention, the amplitude ratio is $H=(V(a)V(b))^{-1/2}$. Send two successive pulses from $a$ to $b$. Stationarity gives equal coordinate-time separations at transmission and reception. Comparing the respective local-clock periods gives $r=V(b)/V(a)$. The two observables recover $V(a)=1/(H\sqrt r)$ and $V(b)=\sqrt r/H$. Absolute gain calibration supplies the common scale missing from the period ratio.

Composition on an intermediate slice uses the field and its normal derivative. For two smooth wave packets put $J^a=\phi\nabla^a\psi-\psi\nabla^a\phi$. Scaling each field by $V^{-1/2}$ and the inverse metric by $V^{-2}$ gives $J_g^a=V^{-3}J_{\bar g}^a$, since the two derivatives of the common factor cancel. The unit conormal scales by $V$ and the two-dimensional area element by $V^2$. Pointwise on the slice this gives

$$
J_g^a(n_g)_a\,d\Sigma_g=J_{\bar g}^a(n_{\bar g})_a\,d\Sigma_{\bar g}.
$$

Take a spacelike Cauchy slice after the source support and before the detector window. Let $\phi$ be the retarded source field and $\psi$ the advanced field of the adjoint detector source $h$. After the slice, $P_g\phi=0$ and $P_g\psi=h$. Integrate $\nabla_aJ^a=\phi P_g\psi-\psi P_g\phi$ over this future region. The advanced field vanishes after the detector window. With the future unit conormal the result is $\int_\Sigma J^a(n_g)_a\,d\Sigma_g=\int\phi h\,d{\rm vol}_g$, the full detector response. One can apply the identity first to smooth packets and then take the time-smeared fixed-site limit in the kernel convention. At a slice point $z$ the forward field in that convention acquires $V(a)^{-1/2}V(z)^{-1/2}$ and the backward field acquires $V(b)^{-1/2}V(z)^{-1/2}$ relative to the reference. The pointwise current identity therefore leaves the same external factor $(V(a)V(b))^{-1/2}$ on any common window. The window reading equals the full response exactly when the complement contributes zero net flux. The wave dynamics, source and measure specify the comparison between an end-to-end reading and one cut at an intermediate slice.

## Curvature tests with rational paths and complete transport

<a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a>

**Can all native spin loops certify continuum flatness for the [same connection family](#mirror-arc-octant-spin-connection-strength)?** `MODEL` Use the group $G$ of twenty-four signed Hurwitz rotors. Each step follows a minor great-circle arc from $x$ to any $y\ne-x$. With $h=x^{-1}y$ the edge transport is $h^{-t}$, taking the power along that arc. Use a calibrated reference distinguishing the spin returns $+1$ and $-1$.

`ARGUED` Every native loop returns to $+1$ exactly when

$$
t\equiv0\quad\text{or}\quad t\equiv1\pmod{12}.
$$

The octant loop first forces integer $t$ congruent to zero or one modulo four. Invert the transports and multiply them in path order, giving ordinary integer powers $h^t$ of the successive increments. If every loop is trivial, products along paths from the identity define a homomorphism. Left translation preserves the increments, so concatenation of translated paths gives the group law. For the excluded single increment $-1$, a path using $i^2$ gives the image $(-1)^t$ as well.

For $t\equiv0\pmod4$ the quaternion subgroup $Q_8$ maps to the identity. Then $h$ and $uhu^{-1}$ have the same image for each $u\in Q_8$, while $(uhu^{-1})^t=uh^tu^{-1}$. Thus $h^t$ commutes with $Q_8$ and lies in $\{\pm1\}$. Taking the order-six element $h=(1+i+j+k)/2$ gives $3\mid t$. For $t\equiv1\pmod4$ the homomorphism fixes $Q_8$. Now $h^t$ and $h$ induce the same conjugation on $Q_8$, so $h^{t-1}\in\{\pm1\}$ and $3\mid(t-1)$. Conversely every element order in $G$ divides twelve. The two displayed classes reproduce the transports at $t=0$ or $t=1$ on every native edge. Thus at $t=12$ all native spin loops close trivially even though the continuum connection has nonzero curvature.

<a id="mirror-arc-two-rational-triangles-exact-flatness"></a>

**Can one extra rational waypoint remove the [flatness aliases of the native loops](#mirror-arc-all-hurwitz-holonomy-alias-classes)?** `MODEL` Keep the specified family $A_t=t\omega$. First compare the spin transport along $1\to j\to i$ with the direct arc $1\to i$. Add the rational midpoint $m=(3+4j)/5=\exp(j\alpha)$ outside the native catalog, and compare $1\to m\to i$ to the same reference. Here $\cos\alpha=3/5$ and $\alpha/\pi$ is irrational. Otherwise $e^{i\alpha}$ would be a root of unity and its sum with its inverse, $2\cos\alpha=6/5$, would be a rational algebraic integer.

`ARGUED` An exact $+1$ on the first loop forces integer $t$ congruent to zero or one modulo four. The last leg of the second detour has length $\pi/2$ and generator $m^{-1}i=i\cos\alpha+k\sin\alpha$. For $t\equiv0\pmod4$ both the direct and last-leg transports are the identity, giving loop $\exp(-jt\alpha)$. For $t\equiv1\pmod4$ the inverse direct transport times the last-leg transport equals $m$, giving $\exp[-j(t-1)\alpha]$. Irrationality of $\alpha/\pi$ makes simultaneous exact $+1$ returns equivalent to $t=0$ or $t=1$. These are precisely the zero-curvature members of this family.

Finite precision gives a different inference. For convergent denominators $q$ of $6\alpha/\pi$ take $t=12q$. Every native path reading agrees with $t=0$, and the quaternion distance from the second loop to the identity can be at most $2\pi/q$, since $12q\alpha$ lies within $2\pi/q$ of a multiple of $2\pi$. The curvature coefficient $t(t-1)$ grows without bound along these denominators. The two rational triangles give exact identification. Turning instrumental tolerance into a curvature bound requires control of the parameter range or further measurements.

<a id="mirror-arc-rational-waypoint-random-spin-test"></a>

**If the observer draws a [test waypoint](#mirror-arc-two-rational-triangles-exact-flatness) at random, can finite precision detect every native-flat alias uniformly?** `MODEL` Assume all native spin returns are exactly trivial, so $t=12k$ or $t=1+12k$ with integer $k$. Relative to the direct route, the detour via $m=\exp(j\alpha)$ has loop $\exp(-12kj\alpha)$ in either class. Coherent comparison against its calibrated reference gives dark-port probability $p(\alpha)=[1-\cos(12k\alpha)]/2$.

`ARGUED` Uniform continuous sampling on $(0,\pi/6)$ gives a permanently dark port for $k=0$ and mean dark probability $1/2$ for every nonzero $k$, since the integral covers an integer number of cosine periods. For any fixed countably supported law, including one supported on rational-coordinate waypoints, arbitrarily large $k$ make the mean dark probability arbitrarily small. Retain finitely many waypoints with omitted mass less than $\delta$. Simultaneous approximation on their finite-dimensional torus makes all retained phases $12k\alpha$ approach multiples of $2\pi$ for arbitrarily large $k$. If they have an exact common period, its multiples suffice. The omitted points add at most $\delta$ to the mean.

With a known bound $|k|\le K$ for an integer $K\ge1$, finite rational calibration is possible. Take $M=K+1$ target angles $\alpha_r=(r+1/2)\pi/(6M)$ for $0\le r<M$, with equal weights. Summing roots of unity gives mean dark probability $1/2$ for every $1\le|k|\le K$. Replace each target by a rational-coordinate waypoint on the same arc within angular error $\varepsilon$. The mean probability changes by at most $6K\varepsilon$. Thus $\varepsilon\le1/(24K)$ guarantees dark probability at least $1/4$ for all these nonzero parameters.

<a id="mirror-arc-logarithmic-rational-waypoint-bank"></a>

**With $1\le|k|\le K$ known in the [random waypoint test](#mirror-arc-rational-waypoint-random-spin-test), how many fixed waypoints guarantee a mean dark probability of at least $1/4$?** `MODEL` Choose fixed angles $\alpha_l$ and nonnegative normalized weights. The readings are $p_k(\alpha_l)=[1-\cos(12k\alpha_l)]/2$ for an integer bound $K\ge1$.

`ARGUED` For $m$ waypoints divide each phase circle into six equal half-open intervals. The $K+1$ vectors $(12j\alpha_l\bmod 2\pi)_l$, $j=0,\ldots,K$, then occupy $6^m$ boxes. If $K+1>6^m$, two share a box. Their index difference gives some $1\le k\le K$ for which every phase has distance less than $\pi/3$ from zero. Every port probability for this $k$ is below $1/4$. Thus at least $\log_6(K+1)$ settings are needed.

Conversely take $m=\lceil32\log(2K)\rceil$ independent uniform angles in $(0,\pi/6)$ with equal weights. For each positive $k\le K$ the mean is $1/2$. Hoeffding's inequality bounds the probability of an empirical mean below $3/8$ by $e^{-m/32}$. The union bound for all $K$ positive indices gives failure probability at most $1/2$. Choose a successful sample and approximate each angle by a rational circle point within $1/(48K)$, changing the mean readings by at most $1/8$. The optimal order of the number of fixed rational settings is therefore $\log(K+1)$. Each certificate for rational circle points can be checked from the real parts of rational complex powers.

<a id="mirror-arc-three-rational-waypoints-thirty-six"></a>

**Can the [minimum number of fixed waypoints](#mirror-arc-logarithmic-rational-waypoint-bank) be determined exactly for $1\le |k|\le36$?** `CERT` Use the arguments of the three equally weighted rational circle points

$$
z_1=(35+12i)/37,\qquad z_2=(40+9i)/41,\qquad z_3=(285+68i)/293 .
$$

The mean dark-port probability is $p_k=(3-\sum_l\operatorname{Re}z_l^{12k})/6$. The certificate can be reproduced entirely in rational arithmetic. For each $z_l$ initialize $C_0=1$, $C_1=\operatorname{Re}z_l^{12}$ and iterate $C_{j+1}=2C_1C_j-C_{j-1}$ through index $36$. Combine the three entries at each index to obtain $p_j$. The unique minimum among positive indices occurs at $j=16$ and satisfies $255/1000<p_{16}<256/1000$, putting every tested index above $1/4$.

`ARGUED` For two waypoints, $37>6^2$ guarantees some positive index at which both readings fall below $1/4$. Thus this weighted-port experiment requires exactly three settings.

## Rate moments and finite separation at fixed observation time

<a id="mirror-arc-rational-clock-and-speed-square-match"></a>

**Can a route twice as long match both the proper time and the first clock response at weak gain?** `MODEL` Use the [spherical guides with common endpoint events](#mirror-arc-orthogonal-octant-clock-matching) with light speed one. Choose length units so that each orthogonal short arc has length $60$. Both schedules have laboratory duration $T=559$. The entries below give the laboratory time spent at each nonnegative speed. At the intermediate orthogonal vertex the detour continues along its second leg, allowing an ideal turn.

| Laboratory speed $v$ | $0$ | $13/85$ | $4/5$ | $15/17$ |
| --- | ---: | ---: | ---: | ---: |
| Direct, one arc | $484$ | $0$ | $75$ | $0$ |
| Detour, two arcs | $0$ | $510$ | $15$ | $34$ |

`ARGUED` The proper-time rates $\sqrt{1-v^2}$ in these columns are $1,84/85,3/5,8/17$. Weighting by laboratory duration gives proper time $529$ on both routes, while their travel distances $\int v\,dt$ are $60$ and $120$. They also share $\int v^2dt=48$. For the auxiliary reading $C(\lambda)=\int\sqrt{1-\lambda v^2}\,dt$ this gives the exact matches $C(0)=559,\ C'(0)=-24,\ C(1)=529$. The fourth speed moments $\int v^4dt$ for the direct and detour routes are $768/25$ and $664032/24565$, respectively. Since $C''(0)=-\int v^4dt/4$, their difference has a nonzero second-order term near zero. A common sufficiently small positive gain therefore separates these particular routes. All segments are strictly timelike and the table is verified by finite rational arithmetic.

<a id="mirror-arc-length-double-evades-finite-clock-gains"></a>

**Can a predetermined finite collection of rate readings always distinguish the lengths of one and two orthogonal arcs?** `MODEL` Use the [spherical orthogonal-arc experiment](#mirror-arc-orthogonal-octant-clock-matching) with common laboratory start and end times. The direct route has length $L$ and the detour has two legs of length $L$ each. Allow waits and piecewise constant forward speeds under the cap $0<w<1$. Choose finitely many distinct settings $0<\lambda_1,\ldots,\lambda_m\le1$, $m\ge1$. Each instrument integrates $C_\lambda=\int_0^T\sqrt{1-\lambda v(t)^2}\,dt$ over the route. The setting $\lambda=1$ measures proper time in this metric. The other settings define auxiliary speed-sensitive readings.

`ARGUED` For any such settings there exist a common duration $T$ and two speed schedules that match all the readings. Put $F_i(v)=1-\sqrt{1-\lambda_i v^2}$. These functions are linearly independent on $(0,w)$. Comparing the Taylor coefficients of $v^2,\ldots,v^{2m}$ gives a Vandermonde system with nonzero diagonal factors. Thus there are $m$ fixed speeds $r_j$ in $(0,w)$ making $M_{ij}=F_i(r_j)$ invertible. Take a small $\varepsilon>0$ below all the $r_j$ and solve $Mc=-F(\varepsilon)$. Every $c_j=O(\varepsilon^2)$. Form the signed distribution of laboratory time

$$
\sigma=\delta_\varepsilon-\delta_0+\sum_{j=1}^m c_j(\delta_{r_j}-\delta_0).
$$

It has total mass zero and $\int F_i\,d\sigma=0$ for every setting. Its positive and negative parts have the same mass $s$. Denote their unnormalized first speed moments by $P,N$, respectively. The full unit atom at $\varepsilon$ gives $P\ge\varepsilon$. All negative-part masses away from zero are $O(\varepsilon^2)$, so $N=O(\varepsilon^2)$. Take $\varepsilon$ small enough that $P>2N$.

Add the same atom $z\delta_{r_1}$ to each part with $z=(P-2N)/r_1$ and divide each by $s+z$. The two probability distributions still agree on every rate reading, and their mean speeds satisfy $\bar v_+=2\bar v_->0$. Set $T=L/\bar v_-$ and spend the indicated fraction of $T$ at each speed. This realizes the direct and detour schedules. A constant-speed segment can be split where the detour passes its intermediate vertex. The construction allows the laboratory duration to depend on the chosen instruments.

<a id="mirror-arc-fixed-duration-finite-separator"></a>

**If the duration is fixed before the instruments are chosen, can finitely many readings distinguish one arc from two?** `MODEL` Fix the [orthogonal-arc experiment](#mirror-arc-orthogonal-octant-clock-matching) with $L>0$, common laboratory duration $T$ and cap $0<w<1$, assuming $2L/T\le w$. Put $m=L/T$. Let $\mu$ be the probability distribution of laboratory time over nonnegative speeds, with waiting represented by speed zero. At $0<\lambda\le1$ the instrument returns the normalized reading $A_\mu(\lambda)=\int_0^w\sqrt{1-\lambda v^2}\,d\mu(v)$. The direct route requires mean speed $m$, while the two-leg detour requires $2m$.

`ARGUED` If two curves agree on a sequence of positive settings accumulating at zero, analyticity makes them identical near zero. Successive derivatives give all even speed moments because every positive-order Taylor coefficient of $\sqrt{1-x}$ is nonzero. The law of $v^2$ is supported on the compact interval $[0,w^2]$, where polynomials approximate continuous functions uniformly. Thus the two laws give the same integral of $\sqrt{x}$ and the same mean speed.

The classes of probability measures with means $m$ and $2m$ are each compact for weak convergence. For every pair from the two classes the preceding argument gives a rational setting $\lambda\in(0,1]$ with different readings. Each integrand is bounded and continuous, so the same setting distinguishes the pair throughout an open neighborhood. A finite subcover of the product supplies finitely many rational settings $\lambda_j$ that can be chosen in advance. The continuous function $\max_j|A_\mu(\lambda_j)-A_\nu(\lambda_j)|$ has a positive minimum $\delta$ on that compact product. Absolute errors strictly below $\delta/2$ per reading leave the two possible sets of readings disjoint.

Here $L/T$ is specified before the instruments. In the [experiment prescribing the instruments first](#mirror-arc-length-double-evades-finite-clock-gains), the duration may grow with that choice and the length difference per unit laboratory time may shrink. Compactness gives existence at fixed duration. The settings and noise margin depend on the experimental parameters.

## Scheduled snapshots, matched proper time and prime-clock hit rates

Start from the [clock-matched orthogonal routes](#mirror-arc-orthogonal-octant-clock-matching), vary the sampling intervals and then check a finite zero table.

<a id="mirror-orthogonal-snapshot-count-by-wait"></a>

**How many intermediate observations ensure that an orthogonal detour cannot hide its entire transit between snapshots?** `MODEL` Use the short great-circle guides of the [one-arc and two-arc experiment](#mirror-arc-orthogonal-octant-clock-matching). On the sphere of radius $R$ take orthonormal unit directions $p,q,m$. The direct guide runs from $Rp$ to $Rq$ and the detour goes through $Rm$. Allow every forward schedule of speed at most $w>0$ that satisfies $x(0)=Rp$ and $x(T)=Rq$. Waiting at any point, including either endpoint, may take zero or positive time and counts toward $T$. Assume $T\ge t_*=\pi R/w$. The fixed laboratory snapshot times are $0=t_0<t_1<\cdots<t_k<t_{k+1}=T$. Record the orthogonal projection onto $\operatorname{span}(p,q)$ at every one of those times. Let $H=\max_j(t_{j+1}-t_j)$. Each route chooses its own admissible schedule.

`ARGUED` The direct projection has radius $R$ throughout. Every interior point of either detour leg has projected radius strictly below $R$, and the common waypoint projects to zero. A pair of admissible schedules can therefore agree at all observations exactly when an observation gap can hide the entire detour. Indeed, agreement requires the detour to be at an endpoint at every observation. The interval from the last recorded start to the first recorded finish must last at least $t_*$. Conversely, a gap of length at least $t_*$ lets both routes complete their respective transits within that gap and wait at the endpoints for the remaining time. Thus $H<t_*$ is necessary and sufficient for every pair of routes to differ in at least one snapshot. Since $H\ge T/(k+1)$, uniform spacing attains the minimum number of intermediate snapshots,

$$
k_{\min}=\lfloor T/t_*\rfloor .
$$

A quantitative bound gives an instrument tolerance. Suppose $H<t_*$. At a time when the detour visits the waypoint, the nearest sampling time is at most $H/2$ away. The waypoint requires at least $t_*/2$ of travel time from either endpoint, so this observation is intermediate. By the speed cap the detour is at most $wH/(2R)<\pi/2$ radians of arc from the waypoint at that observation. Its projected radius is at most $R\sin(wH/(2R))$. Therefore the two projected positions in that snapshot are separated by at least $R[1-\sin(wH/(2R))]$. A per-snapshot Euclidean error strictly below half this quantity guarantees separation of the full records. This bound uses only the largest observation gap.

<a id="mirror-orthogonal-single-scheduled-position-sample"></a>

**If a single snapshot in the endpoint plane is allowed, when should it be taken to identify the detour?** `MODEL` In the [orthogonal-arc experiment](#mirror-arc-orthogonal-octant-clock-matching), use radius $R$. The direct route runs from $Rp$ to $Rq$, while the detour visits $Rm$ orthogonal to both endpoints. Both routes move forward on their short arcs, may wait, and have speed cap $w>0$. Require both routes to be at $Rp$ at laboratory time $0$ and at $Rq$ at $T$, allowing waiting at either endpoint within the run. Assume $wT/R\ge\pi$ so the detour is feasible. At the minimum duration $wT/R=\pi$ the detour moves at the cap throughout. Positive detour waits require a longer run. At a predetermined time $0\le t\le T$ record the two coordinates of the position in the endpoint plane. Each path uses its own admissible speed schedule.

`ARGUED` The direct projection lies on the quarter-circle of radius $R$. If the detour has traversed a total angle $\theta$, its projected radius is $R|\cos\theta|$. Its projection is on the $p$-axis during the first leg and on the $q$-axis during the second. Put $a=wt/R,\ b=w(T-t)/R$. The reachable interval for the traversed angle is precisely $[\max(0,\pi-b),\min(\pi,a)]$, since motion within the cap and waiting realize every value. Put $M=\min(\pi,\max(a,b))$, with $\pi/2\le M\le\pi$. The largest projected radius on the interval is $-R\cos M$. When $b\ge a$ the left endpoint attains it, and the direct route can still be at $Rp$ since the remaining time suffices to finish. When $a\ge b$ the right endpoint and $Rq$ give the symmetric construction. Thus the exact minimum Euclidean distance between the two sets of possible projections is

$$
D(t)=R(1+\cos M).
$$

For $\pi R/w\le T<2\pi R/w$ the unique optimal sampling time is $T/2$. A combined two-coordinate Euclidean error strictly below $R[1+\cos(wT/(2R))]/2$ permits discrimination. At equality the error disks for a closest pair touch. For $T\ge2\pi R/w$, every fixed sampling time admits a pair of schedules with identical projected positions at an endpoint. The amount of time available for waiting sets the limit of the single snapshot.

<a id="mirror-orthogonal-equal-proper-time-hidden-gap"></a>

**How long must an observation gap be to hide one and two orthogonal arcs when the clocks must also accumulate equal proper time?** `MODEL` Use the [clock-matched orthogonal arcs](#mirror-arc-orthogonal-octant-clock-matching) and their ultrastatic metric, with light speed one. The direct arc has length $L=\pi R/2$ and the detour length $2L$. Each follows a forward schedule with $0\le v\le w<1$ and $w>0$. Require positions $Rp,Rq$ at laboratory times $0,T$. Waiting at either endpoint or along the way may take zero or positive time and counts toward $T$. Choose $k$ intermediate observation times in advance and include fixed snapshots at $0,T$. Each snapshot records orthogonal projection onto the endpoint plane. Let $H$ be the longest gap.

`ARGUED` The direct projection stays on the circle of radius $R$. The detour reaches that projected radius exactly at its two endpoints. If all snapshots agree, the routes must complete their respective transits between the same pair of successive snapshots and remain stationary at the endpoints outside that gap. Those common stationary periods add equal proper time to the two clocks. Hiding the routes with equal total proper time is thus equivalent to matching their clocks within one gap.

Put $a=(1-\sqrt{1-w^2})/w$. In a gap of duration $h$ write $u=L/h$. At any mean speed $v_0\le w$, concavity of $\sqrt{1-v^2}$ and its chord between $0,w$ give the full interval $[1-av_0,\sqrt{1-v_0^2}]$ of proper time per unit laboratory time. Cruising at the cap with waits attains the lower endpoint, constant speed attains the upper one, and time sharing between those two schedules of the same mean realizes intermediate values. Hence matching is possible exactly when $2u\le w$ and $1-au\le\sqrt{1-4u^2}$. Using $w=2a/(1+a^2)$ gives the shortest sufficient gap

$$
H_*=\frac{L(4+a^2)}{2a}.
$$

Assume $T\ge H_*$, so that clock-matched pairs exist. Such a pair can agree at every snapshot exactly when $H\ge H_*$, including equality. Uniform sampling therefore attains the minimum $\lfloor T/H_*\rfloor$ intermediate snapshots needed to distinguish every clock-matched pair. For example, $w=12/13$ and $T=6L$ give $H_*=10L/3$. One snapshot at $3L$ distinguishes all clock-matched pairs. If only laboratory time is prescribed, the detour can finish in $2L/w=13L/6$, so both transits can be hidden in the first half.

<a id="mirror-arc-proper-time-prime-snapshot-probability"></a>

**For fixed routes with equal proper time, how often does one zero schedule a snapshot that reveals the detour?** `MODEL` Keep $T,L,w,H_*$ from the [clock-matched observation-gap experiment](#mirror-orthogonal-equal-proper-time-hidden-gap). Fix the speed schedules before sampling, allow endpoint waits, and read the projected positions exactly. Choose distinct primes $\ell_1,\ldots,\ell_k$. Sample one actual positive zero ordinate $0<\gamma\le X$ uniformly with analytic multiplicity. Take snapshots at $t_j=T\{\gamma\log\ell_j/(2\pi)\}$, where braces denote fractional part. The times can be sorted for acquisition.

`ARGUED` The direct route always has projected radius $R$. The times at which the detour has projected radius below $R$ form an interval of length $h$. This includes all travel on the two arcs and any intermediate waits. The total clock loss $T-\tau$ on the direct route is at most $aL$, where $a=(1-\sqrt{1-w^2})/w$. Concavity bounds the detour loss from below by $h-\sqrt{h^2-4L^2}$ for distance $2L$. Equal proper times therefore imply $h\ge H_*$. The bound is attained by cruising uniformly on the detour over that interval, traveling at the cap and waiting on the direct route, and resting at endpoints outside it.

Use [the book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Every nonzero integer vector gives a nonzero frequency $\lambda=\sum_j n_j\log\ell_j$ by unique factorization. Apply the [fixed-frequency Landau formula in Appendix C.1](appendix-c.md) at $x=\exp|\lambda|$ and normalize by critical-line location to bound the phase sum by $O_\lambda(X)$. Division by $N(X)\sim X\log X/(2\pi)$ gives a vanishing limit. By Weyl's criterion the $k$ fractional parts converge jointly in distribution to the uniform law on the unit cube. The interior transit interval has only two boundary points in each sampling coordinate. The limiting probability that at least one snapshot gives a radius below $R$ is exactly $1-(1-h/T)^k$. Its sharp lower bound over fixed clock-matched schedules is

$$
1-(1-H_*/T)^k .
$$

For $w=12/13,\ T=6L$, the two prime clocks $2,3$ give the lower bound $65/81$. This is a limiting zero-sampling frequency. Schedules chosen after seeing the sampling times are governed by the longest-gap criterion for fixed snapshots.

<a id="mirror-arc-finite-prime-catalogue-worst-start"></a>

**How many rows in an existing finite ordinate table detect the hardest-to-observe detour?** `MODEL` Use $w=12/13,\ T=6L$ from the [two-prime snapshot experiment](#mirror-arc-proper-time-prime-snapshot-probability). The shortest clock-matched transit interior occupies a fraction $b=5/9$ of the run. Optional endpoint waits realize any start $0\le s\le1-b$, and every longer interior contains an open interval of this length. Treat the film's 128 stored decimal ordinates as exact inputs and give each row equal weight. For row $g$ and prime $\ell$, put $u=\{g\log\ell/(2\pi)\}$. Count the row once if any of its selected phases lies in $(s,s+b)$. [Film ordinate data](https://github.com/the-omega-institute/trureturing-books/blob/04de747acc1348ccb08aad4183f7eea3c39d6960/books/omega-unification/films/two-quaternion-clocks/data/zeros.json)

`CERT` Over all starts, prime $2$ alone hits at least $71$ rows, prime $3$ alone hits at least $70$, and using both hits at least $101$. All three bounds are attained. For prime $3$ choose $s=0$, and for the two other experiments choose $s=887/2000$. The worst-case two-clock frequency on this finite table is $101/128$.

The integers can be reproduced by rational interval arithmetic. Enclose each $u$ outward on a $10^{-8}$ grid as $[l,r]$. In each row take the union of the open intervals $(r-b,l)$ for its selected primes. This is a set of starts guaranteed to hit. Count how many row sets cover each of $0,1-b$ and each interval endpoint between them, and take the minimum. Counts are constant between successive endpoints, and at an open-interval boundary the count is at most its value immediately to either side. At the given rational witness starts, count rows that could hit using the enlarged intervals $(l-b,r)$. The upper counts are also $71,70,101$.

To enclose a phase, use $\log\ell=2\operatorname{atanh}z$ for $z=(\ell-1)/(\ell+1)$. Sum the first $36$ series terms with remainder bounded by $2z^{73}/[73(1-z^2)]$. For $\pi=16\arctan(1/5)-4\arctan(1/239)$, take the first $18$ alternating terms for each arctangent and bracket the remainder by the next term. Both endpoints of each phase quotient have the same integer part. Subtract it and round outward onto the grid. This computation certifies the stored decimals. A finite-height certificate for actual zeros additionally requires certified ordinate enclosures and a zero count.

`ARGUED` For actual zeros, the two-prime large-height worst-start frequency is $1-(4/9)^2=65/81$. Joint equidistribution gives convergence uniformly in the start by bounding each shifted window union from above and below on a finite grid and letting the mesh shrink.

<a id="mirror-orthogonal-clock-matched-band-dwell"></a>

**If snapshots only resolve positions well inside the endpoint circle, how long must a clock-matched detour be visible?** `MODEL` In the [clock-matched orthogonal-arc experiment](#mirror-orthogonal-equal-proper-time-hidden-gap) put $D=2L=\pi R$ and take laboratory duration $T\ge H_*$. Require $x(0)=Rp$ and $x(T)=Rq$. Each endpoint hold is optional and may have zero duration. All waiting counts toward $T$. Select the central band extending a distance $R\eta$ on either side of the detour waypoint, with $0<\eta<\pi/2$. Its length is $d=2R\eta$. The projected radius in the band is at most $R\sin\eta$, while the direct guide has projected radius $R$. A per-snapshot position error strictly below $R(1-\sin\eta)/2$ separates every in-band reading from a direct reading.

`ARGUED` Let $h$ be the detour time in the band. Its minimum lies in $d/w\le h\le Td/D$. On this interval the remaining distance $D-d$ can be covered in the remaining time. At fixed $h$, concavity gives the largest possible detour proper time as

$$
P(h)=\sqrt{h^2-d^2}+\sqrt{(T-h)^2-(D-d)^2}.
$$

Cruise at $d/h$ in the band and at $(D-d)/(T-h)$ on both exterior legs to attain this value with zero detour waiting time. The direct route may choose its own waits. The direct route has minimum proper time $Q=T-aL$, with $a=(1-\sqrt{1-w^2})/w$. The detour maximum is at most $\sqrt{T^2-D^2}$, strictly below the direct maximum. Since the direct route can attain every intermediate proper time, a match at this $h$ exists exactly when $P(h)\ge Q$. As $h$ increases from $d/w$ to $Td/D$, the in-band speed falls and the exterior speed rises to the same overall mean. Differentiating $P$ gives strict increase up to the upper endpoint, where the derivative vanishes. Thus the minimum is $d/w$ if $P(d/w)\ge Q$. Otherwise it is the unique root of $P(h)=Q$ on this interval.

For example, take $w=12/13,\ T=6L,\ \eta=\pi/4$. The two distances are both $L$ and $Q=16L/3$. Write $h=3L+x$. The squares of the two radicals in $P(h)=Q$ differ by $12Lx$. Using their sum and difference to eliminate them gives the smaller root

$$
h_{\min}=L\left(3-\frac83\sqrt{\frac8{17}}\right).
$$

It strictly exceeds the speed-cap bound $13L/12$. The extra dwell time is enforced by the equality of the two proper times.

## Shared triggers and finite shutter error

<a id="mirror-arc-two-prime-shared-trigger"></a>

**How much does sharing a shutter trigger help two prime clocks recognize the orthogonal detour?** `MODEL` In the [two-prime observation of a clock-matched detour](#mirror-arc-proper-time-prime-snapshot-probability), let $b$ be the minimum fraction of laboratory time spent in the interior and $s\in[0,1-b]$ its start. Both clocks for one zero receive the same unknown displacement $\delta\in[-e,e]$. Each new zero may receive a different displacement. Time is measured in runs, and readings outside the run are clipped to its endpoints. Count a row if, for every allowed displacement $\delta$, at least one of its two shifted snapshot times lies in $(s,s+b)$. Assume $0\le2e\le\min(b,1-b)$. Sampling the positive ordinates of nontrivial zeta zeros in increasing order with analytic multiplicity gives a uniform limiting distribution of the two phases on the unit square. Take the limiting frequency at each preset $s$, then minimize over $s$.

`ARGUED` With independently selectable timing errors, at least one phase must fall in $(s+e,s+b-e)$. The hit frequency is $P=1-(1-b+2e)^2$. A shared trigger admits another way to succeed. Put one phase at $s+x$ and the other at $s+b+y$, where $x,y\in[-e,e]$. In these edge bands, the first shutter succeeds for $\delta>-x$ and the second for $\delta<-y$, up to boundary sets of area zero. Together they cover the full range of displacements exactly when $y<x$. Two shutters near the same edge can both be shifted out. Since $2e\le1-b$, at most one edge band loses positive length to the boundary of the observation domain. For either fixed ordering of the clocks the extra area is $2e^2$ when both bands are intact. Truncating a band removes the most area at $s=0$ or $1-b$. At $s=0$ the surviving area is $\int_0^e(x+e)\,dx=3e^2/2$. Reflection gives the other endpoint. Interchanging the clocks doubles the extra area. Hence the worst limiting frequency with a shared trigger is $P+3e^2$.

For $b=5/9$ and $e=1/20$, the two worst limiting frequencies are $5699/8100$ and $23039/32400$. Their difference is $3/400$. With the same clocks, routes and timing tolerances, a shared trigger raises the worst-start limiting fraction of zero rows that guarantee a revealing snapshot by 0.75 percentage points.

<a id="mirror-arc-first-128-zero-shutter-jitter"></a>

**How many of the first 128 zeros still reveal the detour with shutter timing error?** `MODEL` The two routes share their endpoints and elapsed proper time. In the comparison with speed cap $12/13$ and duration $T=6L$, measure laboratory time in units of $T$. The detour spends at least $b=5/9$ of the run between its endpoints. A shortest such interval $(s,s+b)$ is attainable, with $0\le s\le4/9$. Fix the route and its start before sampling the positive zero ordinates $\gamma_n$, $1\le n\le128$. Each ordinate schedules two snapshots at nominal times $u_{n,p}=\{\gamma_n\log(p)/(2\pi)\}$ for $p=2,3$. Count the row once if either shutter catches the interior of the detour. Each shutter on each row may fire early or late by up to $\eta T$, independently, with readings outside the run clipped to its endpoints. A snapshot measures the exact radius of the position projected onto the plane of the two endpoints. On the sphere of radius $R$ the direct route has projected radius $R$ throughout. Every interior point on the detour, including any intermediate wait, has strictly smaller projected radius. A longer open transit contains a length-$b$ open window, and enlarging a window preserves every hit. In the [clock-matched shortest detour](#mirror-arc-proper-time-prime-snapshot-probability), distributing the remaining time between optional endpoint waits realizes any allowed start $s$, including a zero wait at either end. Thus shortest windows give the sharp worst case over all allowed routes. A guaranteed row survives every allowed choice of timing errors.

| Maximum timing error $\eta$ | Minimum guaranteed rows with both clocks | An attaining start $s$ |
| --- | --- | --- |
| $0$ | $101$ | $4/9$ |
| $1/1000$ | $101$ | $4/9$ |
| $1/100$ | $101$ | $217/500$ |
| $1/20$ | $95$ | $0$ |

`ARGUED` To reproduce the counts, call `acb.zeta_zeros(1, 129)` in python-flint 0.8.0 with 128-bit working precision. The enclosures of successive ordinates are strictly separated. Ordinates 128 and 129 lie in $(283.21,283.22)$ and $(284.83,284.84)$ respectively, so height 284 cuts the sample between them. For each phase $u$, certify the integer part before reducing modulo one, then certify the unique integer $k=\lfloor10^{10}u\rfloor$ and use $[l,r]=[k,k+1]/10^{10}$. This encloses the actual ordinates and their phases. [FLINT routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

A shutter succeeds for all errors exactly when $u\in(s+\eta,s+b-\eta)$. Its true set of successful starts therefore contains $(r-b+\eta,l-\eta)$ and lies inside $(l-b+\eta,r-\eta)$. Take the union for the two clocks within each row, once for the inner intervals and once for the outer intervals, and count the rows covering each start. Independence of the allowed error choices makes this union exact for a row with known phases. The inner count is constant between endpoints and can only drop at an open endpoint. Its minimum is attained among $0,4/9$ and all inner endpoints in that domain, using strict inequalities throughout. At each rational start in the table the outer count equals that lower bound. With zero error, using only prime $2$ or only prime $3$ gives minima of $71$ and $70$, respectively. These integers quantify the resolving power of the specified finite sample. Identifying its shutters with physical detectors would require a separate observational test.

## Shutter tolerance for the first 128 zeros

<a id="mirror-arc-zero-index-at-shutter-threshold"></a>

**How accurate must the shutters be to guarantee at least 100 detour detections in the first 128 zeros?** `MODEL` Use the [two prime-clock shutters](#mirror-arc-proper-time-prime-snapshot-probability) with time measured in runs. Write $b=5/9$ and $u_{n,p}=\{\gamma_n\log p/(2\pi)\}$ for $p=2,3$. Timing errors of size up to $e$ are allowed independently at each shutter on each row. A hit requires a reading in the open transit interval. The better shutter on row $n$ has signed clearance

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

Write $m_{(k)}(s)$ for the $k$-th largest value. Every start retains at least $k$ rows under all allowed errors exactly when $e<e_k$, where $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$. A shutter that reaches the boundary can miss the interior, which explains the strict inequality.

`CERT` For the first 128 actual zeros both limiting rows occur at $s=0$. The threshold for retaining 101 rows is $e_{101}=b-u_{108,2}$, about $2.313516\%$ of a run. For 100 rows it is $e_{100}=b-u_{25,3}$, about $2.732009\%$. At the latter threshold the prime-three shutter for zero 25 can fire just as the detour ends. Its prime-two shutter is already outside the window.

`ARGUED` Each $m_n$ and each order statistic is piecewise one of the lines $u_i-s$ and $s+b-u_j$, where $i,j$ span the 256 phases. A minimum occurs at a domain endpoint or at a crossing $s=(u_i+u_j-b)/2$ in the domain. Lines with the same slope have no isolated crossing.

`CERT` Enclose the positive zeros with 128-bit interval arithmetic, certify $h_i=\lfloor10^{10}u_i\rfloor$ separately for each phase, and use $(h_i+1/2)/10^{10}$ as its midpoint. In units of $1/(36\cdot10^{10})$, each phase and each candidate start has midpoint error at most 18. The order statistic at a candidate has error at most 36 because minimum, maximum and order statistics are all 1-Lipschitz under uniform perturbations. Keep every candidate within 18 units of the domain. For both $k=101$ and $k=100$, all candidate midpoint readings other than that at the fixed start zero exceed its reading by at least $37354544$ units. The two midpoint readings at zero are $8328656522$ and $9835232690$ units respectively. Both are separated from their neighboring ranks by over $32000000$ units. Comparing the two shutters and the two boundaries on each limiting row yields the zero indices and right-boundary formulas above. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)
