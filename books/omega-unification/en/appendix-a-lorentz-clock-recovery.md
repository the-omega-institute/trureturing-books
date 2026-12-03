# Lorentzian Clock Recovery from Meridian Paths

This page starts from the [direct and orthogonal broken paths in a meridian section](appendix-a-meridian-clock-tomography.md#ou-forward-clock-direct-broken-local) and develops Lorentzian recovery from finite clock comparisons.

## Which same-endpoint paths have equal time across a family of metrics? {#ou-forward-clock-lorentz-path-equivalence}

In the constant metric $g=\begin{pmatrix}1&3\\3&4\end{pmatrix}$, the two axial routes from $(0,0)$ to $(1,1)$ encounter the local clock rates $1$ and $2$ in opposite orders, each for one coordinate unit. Both accumulate proper time $3$. The straight route has proper time $\sqrt{11}$. The two axial orders agree for every constant metric of the same type. Measure right angles in the Euclidean coordinate plane. Split the horizontal leg of the horizontal-then-vertical route in half and move the second half after the vertical leg. The number of right turns changes from one to two. Each route still spends one coordinate unit on each axis and accumulates the same proper time.

`MODEL / ARGUED` Take two same-endpoint paths in an open chart of dimension $n\ge2$, nondecreasing in every coordinate, and parameterize them by $\tau=\sum_i s_i$. At zero width both paths are constant. At positive width the parameterized paths are Lipschitz, with normalized velocity $a_i=ds_i/d\tau$ almost everywhere in the simplex $\Delta=\{a_i\ge0,\ \sum_i a_i=1\}$. Push $d\tau$ forward by $a$ to obtain the finite measure $\mu$ giving the $\tau$ duration spent in each set of velocities. The paths have equal proper time for every constant Lorentzian metric in any nonempty, full-dimensional open coefficient patch if and only if their velocity measures agree. All coordinate axes are future timelike.

For a given metric, proper time integrates $F_{A,D}(a)=\sqrt{(A\cdot a)^2+2\sum_{i<j}D_{ij}a_ia_j}$ against $\mu$, where $A_i=\sqrt{g_{ii}}>0$ and $D_{ij}=g_{ij}-A_iA_j>0$. Equal measures therefore give equal integrals. Conversely, let $\sigma$ be the difference of the measures. Throughout the positive coefficient region, the radicand is locally uniformly bounded away from zero for $a\in\Delta$. Integrating the square-root series term by term gives a real analytic $\int F_{A,D}\,d\sigma$. Vanishing on the open patch implies vanishing throughout the connected positive coefficient region. With $A>0$ fixed, the expression extends analytically to a neighborhood of $D=0$. Differentiating in $D_{ij}$ at zero gives
$$
\int_\Delta \frac{a_i a_j}{A\cdot a}\,d\sigma(a)=0.
$$
Set $A=\mathbf 1-b$ and differentiate in $b$ at zero to make every polynomial moment of $a_i a_j\,d\sigma$ vanish. Polynomials are uniformly dense in the continuous functions on the compact simplex, so each weighted measure is zero. Since $\sum_{i<j}a_i a_j$ vanishes only at the vertices, $\sigma$ is supported at those vertices. The common endpoint displacements give $\int a_i\,d\sigma=0$, which is exactly the mass at vertex $e_i$. Hence $\sigma=0$.

When the paths use a known list of $m$ distinct velocities, let $B$ have these velocities as columns and let $w$ be the vector of their accumulated durations. The endpoint displacement gives $Bw=\Delta s$. Suppose the coordinate box between the endpoints fits in the chart and the equation has a strictly positive solution. Exact recovery of the velocity measure takes $k=m-\operatorname{rank}B$ clock readings. Each reading uses a constant metric from the open patch and gives the proper time or its difference from a known reference path. Its linear part in $w$ is $w\mapsto\sum_j w_j F_{A,D}(a^{(j)})$. The restrictions of these linear functionals to $\ker B$ span its dual. Otherwise a small perturbation along a nonzero direction in their common kernel would give distinct velocity measures that agree under every metric in the patch. A basis of $k$ readings recovers $w$. On a fixed basis of $\ker B$, the measurement determinant is analytic and nonzero somewhere in every connected open patch, so almost every $k$-tuple of metrics there works.

With fewer than $k$ readings, fix the functionals used at a strictly positive duration vector. A small perturbation in their common kernel preserves the endpoint and all readings, replaying the choices of a deterministic adaptive rule. For a jointly measurable randomized rule, start with a density on the positive duration region and fix the seed. Conditioning on each scalar reading reduces the dimension of the affine slice by at most one and preserves a density on almost every resulting slice. The final distribution still has positive dimension and gives zero probability to an exact guess. Averaging over seeds gives zero exact success for almost every positive duration vector. If at least two endpoint displacements are positive and the velocity list is unrestricted, arbitrarily many symmetric velocities can lie on a line segment around the mean velocity in the simplex. Equal durations give the prescribed displacement and the column rank stays two. There is therefore no uniform finite exact recovery budget for general velocity measures.

For paths of positive width, equality for all small smooth conformal perturbations of one constant metric $g_0$ holds precisely when the two paths coincide as functions of $\tau$. Use $g_\epsilon=(1+\epsilon f)^2g_0$, where $f$ is any smooth function of compact support in the open chart containing the paths and $\epsilon$ is sufficiently small. The coefficient of $\epsilon$ in proper time is $\int f(\gamma(\tau))F_0(a(\tau))\,d\tau$. Equality for all $f$ gives equal weighted position measures. The rate $F_0$ has a uniform positive lower bound on the normalized simplex, so the support of each measure is the path image. The coordinate sum $\tau$ identifies a unique point on the image at each time. Equal supports therefore give equal parameterized paths.

In a constant metric, permuting a list of velocity segments while keeping each segment's duration preserves the integral. When paths with one and two orthogonal turns are coordinatewise nondecreasing in the same chart, their velocity measures determine whether equal time persists under every small constant perturbation.

### Can reflected waypoints share both the round readouts and every local proper time? {#ou-lorentz-omega-reflected-waypoints}

Run two shortest signed arcs from $p$ through a unit quaternion $q$ to $r$ on the round $S^3$. Both leg angles are positive and acute, and the distance $d$ between the signed endpoints lies in $(0,\pi)$. `ARGUED` The raw Ω clock and round frame identify an intermediate point up to reflection across the hyperplane perpendicular to $r-p$. For either representative, parameterize the route at the same constant spatial speed $0<v<1$ in the static metric $g_0=-dt^2+g_{\rm round}$. Two ways through this reflection class have equal proper time for every small conformal change $(1+\epsilon f(x))^2g_0$ with smooth spatial $f$ exactly when their waypoints coincide or both lie on the direct shortest arc.

Set $H(x,y)=(1+\bar yx)/2$. Its squared norm is the Ω edge reading $(1+x\cdot y)/2$. In left-trivialized tangent coordinates the round connection along $x\exp(tZ)$ gives $\dot X+[Z,X]/2=0$, with $\bar xy=\exp Z$ and $\|Z\|<\pi$. The edge frame is conjugation by $\exp(-Z/2)$, the unit part of $H(x,y)$. Hence the additive negative-log Ω clock and round frame determine the ordered product $H(q,r)H(p,q)$ up to sign. Here its real part is positive, because it equals $(1+p\cdot r+p\cdot q+q\cdot r)/4$.

The part of the product that varies with $q$ is $(\bar r q+\bar q p)/4$. Translate on the left so that $p=1$. A vector $X$ in its kernel satisfies $\bar rX+\bar X=0$, so $X=-r\bar X=rX\bar r$. It commutes with $r$ and lies in the real plane spanned by $1$ and $r$. In that plane the kernel is the real line through $r-1$. The unit sphere therefore gives the two reflected possibilities $q_\pm=w\pm th$, where $h=(r-p)/\|r-p\|$, $w\perp h$, and $t\ge0$. Reflection swaps the endpoint overlaps, so the round arclength and the unperturbed proper time agree.

If the reflected waypoints are distinct and $w$ has a transverse component outside the endpoint plane, $\operatorname{span}(w,h)$ contains neither endpoint. Thus $q_+$ lies in neither arc plane of the route through $q_-$. If $w$ lies in the endpoint plane, the distinct waypoints are mirror images on one great circle. Either both lie between the endpoints and give the same constant-speed path, or their routes extend beyond opposite endpoints. Whenever the spatial routes are distinct in these cases, a nonnegative smooth $f$ can be positive near a point of one route and vanish on the other. The perturbation multiplies the proper-time element along each prescribed route by $1+\epsilon f$, so this choice separates the times.

For a rational example take $p=1$, $r=i$, and intermediate points $(2+i+2j)/3$ and $(1+2i+2j)/3$. Their leg overlaps occur in opposite orders, $2/3,1/3$ and $1/3,2/3$. The common product is $1/2-i/2-j/6-k/6$ with squared norm $5/9$. The first intermediate point lies in neither arc plane of the second route. This pair thus shares the two round readouts and the proper time of $g_0$, while a spatial conformal clock can distinguish the paths.

## How accurately do finite noisy clock readings recover the velocity distribution? {#ou-forward-clock-lorentz-velocity-stability}

`MODEL / ARGUED` A forward path has unit $\tau$ width and velocity distribution $\mu$ on the normalized $n$-axis simplex, with mean at its barycenter. The coordinate box between the endpoints lies in the open chart. Each query reads proper time in an allowed constant Lorentzian metric, or subtracts the known time of a same-endpoint reference path, with absolute error at most $\eta$. Put $p=n-1$ and use the Euclidean simplex distance in the Wasserstein distance $W_1$. For every fixed compact family of metrics and at most $T$ comparisons, the worst-case expected error is bounded below by a positive constant times
$$
\max\left\{(T+1)^{-1/p},\ \frac{1}{\log(1/\eta)}\right\}.
$$
The constant is independent of $T$ and $\eta$. The second term applies at small positive $\eta$ and is zero for exact readings. The lower bound allows any jointly measurable randomized adaptive choice of metrics. For one fixed compact family, comparisons chosen in advance attain this order.

### Lower bounds for the number and accuracy of readings

Near the barycenter of the simplex, take a regular grid symmetric about the barycenter, with $M\ge2(T+1)$ points and $M$ comparable to $T+1$. Separate the points by at least $4r$, where $r$ is comparable to $M^{-1/p}$. At each grid point place a triple spaced by $r$ in a fixed tangent direction. Assign each point mass $1/(3M)$, then add $\delta X_j(1,-2,1)$ on triple $j$, with $\delta=1/(6M)$ and $|X_j|\le1$. Both mass and first moments on each triple are preserved, so all these velocity measures are realized by piecewise linear paths with the same endpoints. Each clock reading is affine in $X$.

Give the independent coordinates $X_j$ the density $p_1(x)=(15/16)(1-x^2)^2$ on $[-1,1]$, extended by zero. The product density $p_X$ satisfies $\mathbb E\|\nabla\log p_X(X)\|^2=10M$. Conditional on the seed and past readings, each new affine reading restricts the prior to an affine slice. For a nonconstant reading the Jacobian factor is constant on the slice, so the conditional density is proportional to the restriction of $p_X$ to the new slice. A constant reading leaves the slice intact. Let $P$ project orthogonally onto the tangent space of the final slice, with rank at least $M-T$. For an estimate $\widehat X\in[-1,1]^M$ fixed by the transcript and seed, integrate the divergence of the compactly supported field $p_X(x)P(x-\widehat X)$ on the slice to obtain
$$
\mathbb E[\langle P(X-\widehat X),\nabla\log p_X(X)\rangle\mid\text{transcript, seed}]=-\operatorname{rank}P.
$$
Average over the transcript and seed and use Cauchy–Schwarz to get $\mathbb E\|X-\widehat X\|^2\ge(M-T)^2/(10M)$. Since each coordinate error is at most two, the expected sum of absolute errors is at least $(M-T)^2/(20M)$. For each grid center $c_j$, the function $\varphi_j(a)=\max(0,r-\|a-c_j\|)$ is positive at just the middle point among the grid triples. Its integral changes from baseline by $-2\delta r X_j$. Use the integral of each function against the estimated measure to obtain a clipped $\widehat X_j$. The supports are separated and any signed sum is $1$-Lipschitz. Wasserstein duality gives $W_1\ge2\delta r\|X-\widehat X\|_1$, yielding a lower bound of order $r$. With bounded noise an adversary can still return exact readings.

For the noise lower bound, take $m+1$ equally spaced points on a short segment of length $2b$ through the barycenter. Normalize binomial weights on even and odd indices to obtain two velocity laws. Their signed difference has weights $2^{1-m}(-1)^j\binom mj$ and vanishing moments through degree $m-1$. Both means are at the barycenter. The absolute cumulative weights sum to one, giving distance $W_1=2b/m$. For any fixed compact family of metrics, all square-root rates on this line are analytic and bounded in a common complex neighborhood. With $b$ sufficiently small, the Taylor remainder bounds the clock gap in every metric by $Cq^m$ for some $0<q<1$. Take $m$ comparable to $\log(1/\eta)$ so the gap is at most $2\eta$. A midpoint reply to each query gives the two laws the same adaptive transcript and yields the logarithmic lower bound.

### A family of metrics that attains both bounds

Fix $0<\epsilon\le1/4$. Use $z_i\in[b_0/2,b_0]$ for $i<n$ and $z_n=0$, with $b_0=1/16$. Put
$$
g_{ij}=1-(z_i+z_j)/2+\epsilon(1-\delta_{ij}),\qquad
R(a)=1+\epsilon(1-\|a\|^2).
$$
On the hyperplane of coordinate sum zero the form is $-\epsilon\|v\|^2$. The axes are timelike and have positive mutual pairings, giving Lorentzian signature and a common future time cone. The squared rate on the simplex is $R(a)-z\cdot a$. Write $u_i=a_i/R(a)$ for $i<n$ and $B=\sum_{i<n}u_i$. The equation
$$
\epsilon(B^2+\|u\|^2)R^2+(1-2\epsilon B)R-1=0
$$
has a unique positive solution, which recovers $a_i=Ru_i$ and $a_n=1-RB$. Its derivative in $R$ is at least $1-2\epsilon$, giving Lipschitz bounds for the map and its inverse on their domains. Push $\sqrt R\,d\mu$ forward to $\nu$. The clock reading is then $\int\sqrt{1-z\cdot u}\,d\nu(u)$.

Take $L$ equally spaced nodes per $z_i$ for $L^p$ readings. Choose an estimated measure consistent with the readings. Probability laws with the prescribed mean form a compact metric space, and the feasibility constraints have closed graph and compact sections, so the estimator admits a measurable selection. Let $H$ be the difference of the true and estimated transforms. Since $\sum_i u_i\le1$, it is analytic and uniformly bounded on the complex polydisc $|z_i|\le3/4$, and $|H|\le2\eta$ at the tensor nodes. The one-variable Lagrange interpolation operator from the nodes to $|z_i|\le b_0$ has norm at most $(8e)^{L-1}$, with Cauchy integral remainder $O(q_0^L)$ for $q_0=2b_0/(3/4-b_0)$. Write $D_i=1-I_i$ for the one-variable remainder operator. Expand $1-\prod_i(1-D_i)$ as a sum of products of remainder operators. Applying the Cauchy contour in each affected coordinate bounds a product of $j$ remainders by $O_p(q_0^{jL})$, giving total remainder $O_p(q_0^L)$. Tensor interpolation amplifies node noise by at most $(8e)^{p(L-1)}$. Take $L\le c_p\log(1/\eta)$ for a sufficiently small constant $c_p>0$. The interpolant and remainder together are $O_p(e^{-cL})$. At $\eta=0$ the interpolant vanishes.

Multivariate Cauchy estimates bound the moment errors for $\nu$ by $O_p((|\alpha|+1)^{3/2}b_0^{-|\alpha|}e^{-cL})$. This uses the absolute binomial coefficient of order $k$ for the square root, of order $k^{-3/2}$ for $k\ge1$, and a multinomial coefficient of at least one. Pull a $1$-Lipschitz test on the simplex back to the $u$ coordinates and divide by $\sqrt R$. After subtracting an initial constant from the test, the resulting function is bounded and Lipschitz and extends to the unit cube. Applying Jackson approximation in each coordinate gives a polynomial of degree at most $m$ in each variable with uniform error $O_p(1/m)$. Tensor interpolation at equally spaced nodes bounds the sum of absolute monomial coefficients of the polynomial by $C_p(4e)^{pm}$. With $m$ a small fixed multiple of $L$, the contribution from moment errors is exponentially small and the total error on the tests is $O_p(1/L)$. Take $L$ to be the integer part of the smaller of $T^{1/p}$ and $c_p\log(1/\eta)$. For a small budget a fixed law with the prescribed mean gives the constant error bound.

### Endpoint constraints at finite rational precision

The metric parameters and sampling nodes can all be rational. For a grid denominator $Q$, write $Qa_i$ as its integer part $k_i$ plus its fractional part $f_i$. Let $S_i=\sum_{j\le i}f_j$ and take $V$ uniform on $[0,1)$. Set
$$
b_i=\lfloor V+S_i\rfloor-\lfloor V+S_{i-1}\rfloor,\qquad S_0=0 .
$$
Each $b_i$ is zero or one, their sum is the integer $S_n$, and their expectations are $f_i$. The grid point $(k_i+b_i)/Q$ has conditional mean $a$ and each coordinate changes by at most $1/Q$. Applying this rounding to $\mu$ yields a grid measure with the same endpoints at $W_1$ distance at most $\sqrt n/Q$.

For a rational reading error bound $\eta$, rational tolerance $\rho>0$, and sufficiently large $Q$, this grid replacement changes each reading by at most $\rho$ because the rate kernels of the compact metric family are uniformly Lipschitz. At each grid point approximate the rate within $\rho$ by rational bisection. Given $J=L^p$ rational reports, solve for nonnegative grid weights with mass one, mean at the barycenter, and each approximate clock sum within $\eta+2\rho$ of its report. The rounded true law satisfies these rational linear constraints. At an extreme point the mass and mean rows have rank at most $n$ and at most one bound per report can be tight, so no more than $n+J$ weights are positive. The true and fitted clock values then differ at each node by at most $2\eta+3\rho$. With $\rho=2^{-cL}$ for a sufficiently large integer $c$, the same interpolation argument gives $O_p(1/L)$ error. Rational rounding preserves the endpoint, and rate approximation enters the tolerance for the finite readings.

### How many readings are needed when the path uses only a few velocities? {#ou-forward-clock-lorentz-sparse-velocity}

Take a unit-width two-axis chart where the normalized velocity $(t,1-t)$ has known mean $(1/2,1/2)$. `MODEL / ARGUED` If its velocity distribution has at most $s\ge2$ atoms of unknown locations and masses, exact recovery takes $2s-2$ clock readings. Use distance in the $t$ coordinate for $W_1$. Set $A=\sqrt{1-z}$, $B=1$, and $D=(A-B)^2/2$ so that the normalized rate is $f_z(t)=\sqrt{1-zt}$. Any $2s-2$ distinct choices in $z\in[1/32,1/16]$ suffice. At small absolute error $\eta$, these readings attain worst-case $W_1$ error of order $\eta^{1/(2s-1)}$.

Every nonzero linear combination of $1,t,f_{z_1},\ldots,f_{z_k}$ has at most $k+1$ zeros counted with multiplicity. For a combination that is nonaffine, differentiating twice leaves a combination of $(1-z_i t)^{-3/2}$. More generally, a nonzero combination of $k$ kernels $(1-z_i t)^{-\alpha}$ with $\alpha>0$ has at most $k-1$ zeros. Divide by the last kernel and differentiate. This removes the last term and gives a common positive factor $\alpha(1-z_k t)^{\alpha-1}$ times a combination of the kernels with exponent $-\alpha-1$ and nonzero factors $z_i-z_k$. Rolle's theorem gives the induction in $k$ and accounts for the two initial derivatives.

The difference of two sparse velocity laws has at most $2s$ support points. The mass, mean and clock functions evaluated there give full column rank, since otherwise a square submatrix from a prefix of the functions would admit a nonzero combination vanishing at every node. For the lower bound take a patch of $s$ ordered interior locations and positive masses. Solve the mass and mean equations for two masses, giving an open parameter space of dimension $2s-2$. Every fixed metric has a real analytic reading there. The [analytic level-set argument](#ou-forward-clock-lorentz-mixed-profile-count) bounds randomized adaptive recovery as well.

With noise, compare the true law and a sparse estimate consistent with the reading tolerances. Their difference has $m\le2s$ support points. Since mass and mean agree, a nonzero difference has at least three support points. Use the first $m$ measurement functions for interpolation and replace each value equation by the divided difference on the corresponding prefix of nodes. The matrices extend continuously to the compact set of ordered tuples that can include repeated nodes. At a singular tuple, a nonzero combination would have all the corresponding Hermite data zero, contradicting the zero bound counted with multiplicity. The inverses are therefore uniformly bounded. Smooth a $1$-Lipschitz test at scale $h$, with error $O(h)$ and derivatives of order $j$ bounded by $O(h^{1-j})$. Its interpolation coefficients are $O(h^{-(m-2)})$. On integration against the difference of laws, the constant and linear terms cancel and each clock gap is at most $2\eta$. With $h=\eta^{1/(2s-1)}$, Wasserstein duality gives the upper bound.

For the lower bound place $2s$ equally spaced points on a segment of length $2h$ about the barycenter and split the binomial weights by parity. Both distributions have exactly $s$ atoms and match moments through order $2s-2$. Rates from any fixed compact admissible metric family have uniformly bounded derivatives of order $2s-1$ on this neighborhood. Every clock gap is therefore $O(h^{2s-1})$, while the two velocity laws have $W_1$ distance $2h/(2s-1)$. With $h$ a small fixed multiple of $\eta^{1/(2s-1)}$, one midpoint reply function is admissible for both laws under every randomized adaptive protocol.

## Can three directional clock differences recover the meridian Lorentzian form? {#ou-forward-clock-lorentz-defect-inversion}

`MODEL / ARGUED` Suppose the rate at a point comes from a Lorentzian form of signature $(+,-)$ and both known coordinate axes are independent future timelike vectors. Let the axis rates be $A,B>0$ and write the mixed entry as $AB+D$. Reverse Cauchy–Schwarz gives $D>0$. At direction $(t,1-t)$ put $L(t)=At+B(1-t)$ and $x(t)=t(1-t)$. The direct proper-time rate is $F(t)=\sqrt{L(t)^2+2Dx(t)}$, and the directional defect measured by the direct and broken paths is $G(t)=F(t)-L(t)$.

Read $G(t)>0$ at any three distinct interior nodes and form $H(t)=x(t)/G(t)$. Squaring gives $L=DH-G/2$. For a three-node second difference $\ell$ that annihilates affine functions, $D=(\ell G)/(2\ell H)$. The denominator is nonzero because $G''=-D(2AB+D)/F^3<0$. Then any two nodes recover the affine function $L$ and hence the entries $A^2,B^2,AB+D$. Given two exact readings, varying $D$ and solving the two linear equations for nearby positive $A,B$ preserves both reports. These same reports also replay the choices of a deterministic adaptive two-query design.

Fix nodes $1/4,1/2,3/4$ and restrict $A,B\in[1/2,2]$ and $d\le D\le1$, with $0<d\le1/2$. For absolute error $\eta$ in the directional defect reports, the worst-case error in the metric coefficients has order $\min(1,\eta/d^2)$. At the three nodes, $G$ and $\lvert\ell G\rvert$ are comparable to $D$, so $\lvert\ell H\rvert$ is bounded below. For $\eta\le cd^2$ the error in $H$ is $O(\eta/D^2)$, and the quotient for $D$ has error $O(\eta/D)$. The formula $L=DH-G/2$ gives $O(\eta/D^2)$ error in $A,B$. At larger noise a fixed matrix attains the constant-order bound.

For the lower bound, start from $A=B=1,D=d$ and multiply all three parameters by $z\in[1,5/4]$. Then $G_z(t)=2dx(t)/(\sqrt{1+2dx(t)/z}+1)$ has $z$ derivative $O(d^2)$ uniformly in direction. Take $\lvert z-1\rvert$ to be a small fixed multiple of $\min(1,\eta/d^2)$. Both metrics can give identical directional reports, with diagonal entries separated by this order. The construction also gives the lower bound with extra readings and randomized adaptive directions.

## How many directions recover a higher-dimensional proper-time quadratic? {#ou-forward-clock-lorentz-minimal-directions}

`MODEL / ARGUED` Let the $n\ge2$ known coordinate vectors all be future timelike. Write $A_i=\sqrt{g_{ii}}$ and $D_{ij}=g_{ij}-A_iA_j$. For a direction $v=\sum_i a_i e_i$ with nonnegative weights, the defect $G(v)=\sqrt{g(v,v)}-\sum_i a_i A_i$ satisfies
$$
G(v)\sum_i a_i A_i-\sum_{i<j} a_i a_j D_{ij}=-G(v)^2/2.
$$
Exactly $n(n+1)/2$ directional readings suffice for recovery. Start with three ratios in the $(1,2)$ face to recover its two axis rates and mixed entry. For each remaining axis $j$, use two ratios in the $(1,j)$ face to recover $A_j,D_{1j}$. The two linear equations are independent because $H(t)/(1-t)$ is strictly increasing in $t$. With $y=t/(1-t)$, it equals $\bigl(\sqrt{(A_1y+A_j)^2+2D_{1j}y}+A_1y+A_j\bigr)/(2D_{1j})$. In every other coordinate face both axis rates are now known, so one reading recovers the mixed entry.

For a deterministic adaptive design, fix its actual reports and selected directions. Each report gives one linear constraint above. Fewer than $n(n+1)/2$ readings leave a nonzero kernel direction. A small perturbation in that direction stays in the open domain of Lorentzian forms with future timelike coordinate vectors. Each original report remains the unique nonnegative root of its quadratic equation. The same reports therefore replay the same sequence of directions.

When the coefficients are constant throughout the chart, exact recovery also takes precisely $N=n(n+1)/2$ finite route comparisons. Choose a positive width $h$ small enough for all straight and broken paths to fit in the chart. For the same displacement $ha$, the straight route accumulates proper time $h\sqrt{g(a,a)}$ and the axial route accumulates $h\sum_i a_i A_i$. The clock difference is exactly $hG(a)$, so the same directions can be scheduled in advance and read using finite paths.

Suppose the allowed constant coefficients contain a nonempty open subset of $\mathbb R^N$. Fewer than $N$ real readings are insufficient for exact recovery even if arbitrary forward same-endpoint routes are chosen adaptively at random. Parameterize a fixed route pair by $\tau=\sum_i s_i$. Each proper time integrates $\sqrt{(\sum_i a_iA_i)^2+2\sum_{i<j}a_i a_jD_{ij}}$ over a finite $\tau$ interval, where $a_i=ds_i/d\tau\ge0$ and $\sum_i a_i=1$. The root argument has a uniform positive lower bound on each compact parameter neighborhood. A local square-root series can therefore be integrated term by term, giving a real analytic reading. The [level-set argument below](#ou-forward-clock-lorentz-mixed-profile-count) applies to this $N$-dimensional parameter domain. For any jointly measurable protocol, fewer than $N$ readings give zero probability of exact success for almost every coefficient vector in the open set.

The same minimum-size design attains the two-dimensional noise rate. Suppose all $A_i\in[1/2,2]$, $D_{ij}\in[d,1]$, and the direction weights sum to one. The three anchor nodes estimate $A_1$ to error $O(\eta/d^2)$. For the two nodes on face $(1,j)$ set $P_i=G_i/t_i$ and $E_i=(G_i^2+2A_1t_iG_i)/(2t_i(1-t_i))$. Then $D_{1j}=E_i+A_jP_i$. At $t_1=1/4,t_2=3/4$, the difference $P_1-P_2$ is comparable to $D_{1j}$. Noise changes each $P_i$ by $O(\eta)$, and using the estimated $A_1$ gives an error of $O(\eta+D_{1j}|\widehat A_1-A_1|)$ in $E_i$. Subtract the two equations to estimate $A_j$ with error $O(\eta/d^2)$. Each remaining mixed entry uses the two estimated axis rates and one reading. The coefficient error has the same order with constants independent of dimension.

For the lower bound take $A_i=z$ and $D_{ij}=zd$ for $1\le z\le5/4$. The matrix $(z^2+zd)J-zdI$, where every entry of $J$ is one, has one positive and $n-1$ negative eigenvalues. For normalized weights put $Q=\sum_{i<j}a_i a_j\le1/2$. The defect is $2dQ/(\sqrt{1+2dQ/z}+1)$, with $z$ derivative uniformly $O(d^2)$, and the diagonal entries are $z^2$. This gives the same worst-case error $\min(1,\eta/d^2)$, including the constant-order regime.

For the constant-coefficient model, now take $d\le D_{ij}\le Cd$ for fixed $C>1$. Each finite comparison has $\tau$ width at most $H>0$ and absolute reading error at most $\eta$. Assume the chart fits the fixed-node routes at width $h\ge cH$ for some fixed $c>0$. Then the worst-case entrywise errors for the axis rates $A_i$ and the mixed excesses $D_{ij}$ have orders
$$
r=\min(1,\eta/(Hd^2)),\qquad dr.
$$
The same $N$ finite comparisons attain these rates. Divide the reports by $h$ and apply the previous inversion to estimate every axis rate to $O(r)$. At small noise, substitute in $D=(G^2+2GL)/(2x)$. Since $G=O(d)$, the axis-rate error contributes only $O(dr)$ to the mixed excess, while the defect error contributes $O(\eta/H)$. In the saturated regime a constant estimate within each parameter range attains the stated orders.

For the lower bounds use $A_i=z,D_{ij}=zd$ again. Any forward same-endpoint route comparison cancels the endpoint increment $z\,d\tau$. The remaining rate has $z$ derivative uniformly $O(d^2)$, so a change $\delta$ in $z$ changes each comparison by at most $O(Hd^2\delta)$. Choose $\delta$ to be a small fixed multiple of $r$ so both models are admissible and each comparison can return the midpoint of its true readings under both models. With a shared random seed the adaptive transcripts coincide, while the targets differ by $\delta$ and $d\delta$. Additional readings therefore leave the same lower bounds on worst-case expected error with bounded noise.

## How accurately can finite routes separate the common rate from the mixed term? {#ou-forward-clock-lorentz-slab-inversion}

`MODEL / ARGUED` Put $\tau=s+t$. Suppose both axis rates are $z(\tau)\in[1,5/4]$ and the mixed parameter is $D=dzw$, with known $0<d\le1/4$ and $w(\tau)\in[1,2]$. Assume that $z,w$ each have first derivative supremum and $\alpha$-Hölder seminorm at most $0<L\le1$, with $0<\alpha\le1$. A same-endpoint comparison has absolute error at most $\eta$. When $\eta/(d^2L)$ is sufficiently small and the required routes fit in the regular chart, the optimal errors for the point values $z,w$ have orders
$$
\begin{aligned}
R_z&=L^{1/(2+\alpha)}(\eta/d^2)^{(1+\alpha)/(2+\alpha)},\\
R_w&=L^{1/(2+\alpha)}(\eta/d)^{(1+\alpha)/(2+\alpha)}.
\end{aligned}
$$
The lower bounds allow randomized adaptive comparisons of arbitrary forward routes.

For direction $(t,1-t)$ write $x=t(1-t)$. The endpoint increment $z(\tau)\,d\tau$ cancels between same-endpoint routes. The remaining directional term vanishes on the coordinate axes. The difference between the centered direct segment and its broken route with $\tau$ width $h$ is the integral of $G_x=2dwx/(\sqrt{1+2dwx/z}+1)$ over that interval. Fix $0<x_1<x_2\le1/4$, and set $U_x=G_x/(dx)$, $u=U_{x_1}$ and $V=(U_{x_1}-U_{x_2})/d$. The integral formula below bounds $V$ away from zero. The derivatives of $u$ and $V$ in $z,w$ stay bounded as $d$ tends to zero.
$$
V=\int_{x_1}^{x_2}
\frac{2w^2\,dx}{z\sqrt{1+2dwx/z}\,(1+\sqrt{1+2dwx/z})^2}.
$$
Squaring gives $w=U_x+dxU_x^2/(2z)$ at either node. Subtract the equations to solve for $z$ and substitute back to obtain $w$.
$$
z=\frac{x_2(u-dV)^2-x_1u^2}{2V},
\qquad w=u+\frac{dx_1u^2}{2z}.
$$

First compare both directions at width $h_z=(\eta/(d^2L))^{1/(2+\alpha)}$. Divide each report by $h_zdx_i$ to estimate its averaged $U_{x_i}$, then divide their difference by $d$ to estimate averaged $V$. Symmetric averaging has bias $O(Lh_z^{1+\alpha})$ and the normalized noise is at most $O(\eta/(d^2h_z))$, giving error $O(R_z)$ in $z$. Measure $x_1$ once more at the shorter width $h_w=(\eta/(dL))^{1/(2+\alpha)}$ for an estimate of $u$ with error $O(R_w)$. The substitution for $w$ weights the error from $z$ by $O(d)$, leaving total error $O(R_w)$.

For the lower bounds, add a smooth bump of width $r$ and amplitude $cLr^{1+\alpha}$ to either $z$ or $w$, fixing the other. The derivatives of $G_x$ in the two parameters are uniformly bounded by $O(d^2)$ and $O(d)$ respectively. A forward route accumulates at most $2r$ of $\tau$ inside the support. Choose $r$ to be a small fixed multiple of $h_z$ or $h_w$. All same-endpoint comparisons can then return the baseline reports, and the perturbed point value changes by order $R_z$ or $R_w$.

## Do two comparisons suffice when the paths may turn repeatedly? {#ou-forward-clock-lorentz-two-comparisons}

`MODEL / ARGUED` With arbitrary forward same-endpoint routes in the same model, two comparisons attain $R_z,R_w$. Keep the ordinary direct-versus-broken comparison at direction $x_1$ and short width $h_w$. For the long width $h_z$ take total displacement $(h_z/2,h_z/2)$ and divide the $\tau$ interval into $m$ equal cells of length $\Delta=h_z/m$. In each cell the first path spends equal spans in the two complementary directions with $x=x_1$. The second spends only a central fraction $\theta=x_1/x_2$ in the two complementary directions with $x=x_2$. Use one coordinate axis in each outer span to complete the displacement. Both paths advance by $(\Delta/2,\Delta/2)$ in every cell.

With $\chi$ the indicator of each central span, the long comparison reads $d^2x_1\int V\,d\tau+dx_2\int(\theta-\chi)U_{x_2}\,d\tau$. On each cell the weight $\theta-\chi$ has zero mean and zero first moment. The Hölder derivative bound limits the second term to $O(L\Delta^{1+\alpha}/d)$ after normalization. Take $m=\lceil d^{-1/(1+\alpha)}\rceil$ to make this $O(Lh_z^{1+\alpha})$, the order of the averaging bias. Together with the observation error, the long comparison gives $V$ to error $O(R_z)$. Substituting the short comparison estimate of $u$ into the inverse gives the two optimal rates above.

A single deterministic exact comparison cannot distinguish all constant profiles. Restrict $z,w$ to a small circle in the parameter rectangle. The response of any fixed route pair is a continuous scalar function of the parameters. An injection would make the circle homeomorphic to a nondegenerate real interval. Removing an interior point disconnects the interval, while removing one point from the circle leaves it connected.

## How many switches does the binary route design need? {#ou-forward-clock-lorentz-gated-switching}

`MODEL / ARGUED` In the long comparison above keep the first route at $x_1$ and let the second alternate between $x_2$ and the coordinate axes. Let its indicator $\chi$ have total active time $\theta h$ and be constant on at most $M$ intervals. For $M\ge3$ and $h\le1$, the least worst-case extra error after normalization is of order $(L/d)(h/M)^{1+\alpha}$. Centering the active span of each cell gives the upper bound.

For the lower bound fix $z=1$ and start with the constant $U_{x_2}$ corresponding to $w=3/2$. Add a smooth bump in each constant interval, with the sign of $\theta-\chi$ and amplitude $cL\ell^{1+\alpha}$ for interval length $\ell$. Each bump is supported in the interior of its interval, so the sum retains the derivative Hölder bound up to a constant. Set $w=U_{x_2}+dx_2 U_{x_2}^2/2$. Small $c$ keeps $w$ within the original bounds. The constant cancels and the bump integrals contribute at least $c'L\sum\ell^{2+\alpha}$, which is at least $c'Lh^{2+\alpha}/M^{1+\alpha}$ by convexity. Thus this binary design needs order $d^{-1/(1+\alpha)}$ constant spans to keep the extra error within the $O(Lh^{1+\alpha})$ averaging budget.

## How many same-endpoint comparisons recover several mixed rates? {#ou-forward-clock-lorentz-mixed-profile-count}

`MODEL / ARGUED` Suppose $n$ axes share the rate $z(\tau)$, with $\tau$ the sum of the coordinates, and each coordinate face has a relative mixed profile $w_{ij}(\tau)$ so that $D_{ij}=dzw_{ij}$. Keep the same profile bounds and require pointwise Lorentzian matrices with axes in a common time cone. One long comparison and one short comparison per coordinate face suffice. Use the long comparison in a reference face and combine it with that face's short report to estimate $z$ to error $O(R_z)$. Every short report estimates its own $U_{x_1}$. Substitution gives error $O(R_w)$ for each $w_{ij}$. The total is $1+n(n-1)/2$ comparisons, with entrywise error constants independent of dimension.

For the lower bounds use the baseline $z=1$ and all $w_{ij}=3/2$. Perturbing $z$ preserves one positive and $n-1$ negative eigenvalues. Perturbing a single $w_{ij}$ gives a symmetric perturbation of operator norm at most $d/4$, below the baseline negative eigenvalues' magnitude $3d/2$. In any normalized direction $Q=\sum_{i<j}w_{ij}a_i a_j\le1$, so the residual sensitivity to $z$ is at most $O(d^2)$ and to one $w_{ij}$ at most $O(d)$. Using the corresponding widths for hidden local bumps gives the same pointwise error lower bounds.

The comparison count is also necessary for deterministic exact recovery. For constant profiles the parameters vary in an open region of dimension $1+n(n-1)/2$. The output of each fixed route pair is $C^1$ in these parameters. Fix the reports already observed and consider the next output on a feasible parameter submanifold. If its derivative is nonzero somewhere, retain a local level set through that point, reducing dimension by one. If its derivative vanishes throughout a connected neighborhood, its report is constant there and the full neighborhood survives. With fewer than $1+n(n-1)/2$ comparisons, a positive-dimensional family of distinct metrics can therefore return the same adaptive transcript.

Randomized route selection obeys the same exact count. A fixed route response is real analytic in the constant parameters because the root argument is uniformly positive on normalized directions and the integration interval is finite. Give the parameters a density and fix the algorithm's seed. A query constant on a connected feasible chart preserves its dimension. For a nonconstant query the critical set has measure zero. Using the query value as a local coordinate shows that almost every conditional distribution has a density on the level set of one lower dimension. Iterating leaves a nonatomic conditional distribution whenever fewer than the stated number of queries have been made. An estimate determined by that transcript has zero probability of an exact match. Integrating over the seed gives zero exact success probability for almost every constant profile.

## How do smoother clock rates reduce the number of route turns? {#ou-forward-clock-lorentz-higher-moments}

`MODEL / ARGUED` Keep the common-rate and relative mixed-rate model. Suppose the derivatives of both profiles through order $k$ and the $\alpha$-Hölder seminorm of the last derivative are bounded by $0<L\le1$, with $k\ge1$ and $0<\alpha\le1$. Put $\beta=k+\alpha$. At sufficiently small noise, two comparisons attain the optimal errors $L^{1/(\beta+1)}(\eta/d^2)^{\beta/(\beta+1)}$ and $L^{1/(\beta+1)}(\eta/d)^{\beta/(\beta+1)}$. The long comparison uses $O_k(d^{-1/\beta})$ straight segments.

On $[-1/2,1/2]$ seek a sign weight $S$ whose integral against a polynomial through degree $k$ retains only its center value. Also seek a binary function $\chi$ for each long-route cell such that the first $k+1$ moments of $\theta-\chi$ vanish. The same finite-dimensional moment construction yields both. The moments through order $k+1$ of functions $0\le f\le1$ form a compact convex set. A target in the first $k+1$ coordinates lies in the interior of the projection if it comes from a function uniformly separated from $0,1$. Small polynomial perturbations through degree $k$ vary those moments independently. Fix those coordinates and maximize the next moment. A supporting hyperplane at the endpoint has positive coefficient on the last coordinate. The maximizer is the indicator of the positive set of a monic polynomial of degree $k+1$, so it has at most $k+2$ constant spans.

For the local function $\chi$ the target comes from the constant $\theta=x_1/x_2$. For $S$, use the positive definite polynomial moment matrix to find a polynomial $P$ of degree at most $k$ with $\int P(t)t^j\,dt$ equal to one at $j=0$ and zero for the remaining $j\le k$. Take small $c_k>0$, realize the moments of $(1+c_kP)/2$ by a binary function, and double that function and subtract one. This gives $S$ with mass $c_k$ and the required vanishing moments.

Swap the two subpaths on negative spans of $S$ so the short comparison reads $dx_1\int S U_{x_1}$. For the long comparison, divide each sign span into $m=\lceil d^{-1/\beta}\rceil$ cells, use the moment-matched function $\chi$ on each cell, and swap the subpaths according to $S$. Complementary directions and axis legs give common endpoints in every cell. The long reading is $d^2x_1\int S V+dx_2\int S(\theta-\chi)U_{x_2}$. Taylor remainders give normalized bias $O_k(Lh^\beta)$, including an extra $O_k((L/d)(h/m)^\beta)$ term from switching. Taking widths $(\eta/(dL))^{1/(\beta+1)}$ and $(\eta/(d^2L))^{1/(\beta+1)}$ balances these errors with the respective normalized noise. Apply the same pointwise inverse.

The lower bounds for arbitrary routes use a local perturbation of width $r$ and height $cLr^\beta$. A forward route spends at most $2r$ of $\tau$ in its support. The comparison changes by at most $O(dLr^{\beta+1})$ or $O(d^2Lr^{\beta+1})$ for the respective parameter. For the normalized extra error of this binary design, put a perturbation of height $cL\ell^\beta$ within each constant span of length $\ell$. Convexity gives a leakage lower bound of order $(L/d)(h/M)^\beta$. Thus this design needs order $d^{-1/\beta}$ constant spans to keep the extra error within $O(Lh^\beta)$.

## How do the target moments determine the minimum set of switches? {#ou-forward-clock-lorentz-moment-switches}

`MODEL / ARGUED` If the target function stays strictly between $0$ and $1$, matching its moments through order $k$ needs at least $k+1$ switches. With fewer switches, choose a polynomial of degree at most $k$ whose roots are those switches and whose sign matches the difference between the gate and the target. Their product is positive almost everywhere, contrary to moment matching. With exactly $k+1$ switches and terminal value one, the gate uniquely maximizes the next moment, since the monic polynomial with those switch roots is positive on its active set. Terminal value zero gives the unique minimizer. The derivatives of the moments with respect to the ordered switches have signed columns $(1,r_i,\ldots,r_i^k)$. The Vandermonde determinant is nonzero, so the switch locations are locally real analytic functions of the target moments.

Rescale the interval to $[-1,1]$. Put $n=k+1$, choose terminal value one, and let the initial value be $e$. Write $\sigma_i=\pm1$ for the jump at $r_i$. Given moments $\mu_j$, integration by parts gives $s_m=\sum_i\sigma_i r_i^m=1-e(-1)^m-m\mu_{m-1}$ for $1\le m\le n$. Then
$$
\frac{\prod_{\sigma_i=1}(1-r_i z)}{\prod_{\sigma_i=-1}(1-r_i z)}
=\exp\left(-\sum_{m=1}^n\frac{s_m}{m}z^m\right)+O(z^{n+1}).
$$
Compute the numerator and denominator by Padé matching of order $[\lceil n/2\rceil/\lfloor n/2\rfloor]$, then take reciprocal roots. A missing leading coefficient supplies a switch at zero. Two candidates matching the same expansion have a cross-product difference of degree at most $n$ with a zero of order $n+1$, so their ratios coincide. The true numerator and denominator are coprime and one attains its degree bound, which fixes their normalized coefficients. For constant target $\theta$, the series on the right is the truncation of $(1-z)^{1-\theta}(1+z)^{\theta-e}$.

## Which orthogonal polynomials give the constant-duty switches? {#ou-forward-clock-lorentz-jacobi-gates}

`MODEL / ARGUED` On $[-1,1]$ fix duty $\theta\in(0,1)$ and terminal value one, and write $u=1-\theta$. Let $P,Q$ be the monic root polynomials of the positive and negative jumps. For $n=2m$, the Jacobi weight of $Q$ is $(1-x)^u(1+x)^{-u}$ and the weight of $P$ is its reciprocal. For $n=2m+1$ the weight of $Q$ is $(1-x)^u(1+x)^\theta$, and $P$ again uses its reciprocal. Their respective degrees are $\lceil n/2\rceil$ and $\lfloor n/2\rfloor$.

For even $n$, the ratio $P/Q$ approximates $((t-1)/(t+1))^u$ at infinity to error $O(t^{-2m-1})$. For odd $n$ it approximates $(t-1)^u(t+1)^\theta$ to the same order. With the cut along $[-1,1]$, the upper boundary imaginary parts are $\sin(\pi u)$ times the stated $Q$ weights. The reciprocal functions have imaginary parts $-\sin(\pi u)$ times the reciprocal weights. Cauchy's formula after subtraction of the polynomial part at infinity gives the corresponding Cauchy integrals. Multiplying by $Q$ and comparing negative powers yields $m$ zero moments for $Q$. Applying the same argument to the reciprocal gives the orthogonality for $P$. At half duty the switches are also the second-kind Chebyshev nodes $\cos(j\pi/(n+1))$, $1\le j\le n$. Under $x=\cos\phi$ the sign of this polynomial has no sine frequencies below $n+1$. This gives half of each lower moment. The gate can take its right-hand value at a switch.

## How sensitive are switch locations near the duty endpoints? {#ou-forward-clock-lorentz-gate-duty-conditioning}

`MODEL / ARGUED` Let $\varepsilon$ be the duty fraction or its complement, whichever tends to zero. The rare-span measure divided by $\varepsilon$ matches Lebesgue moments through order $n-1$, and every rare span shrinks. For $n=2m$, vanishing active duty gives Lobatto quadrature with both endpoints, while vanishing inactive duty gives the $m$-node Gauss rule. For $n=2m+1$ the limits are right and left Radau respectively, with $m+1$ nodes.

For any subsequential limit, form a nonnegative polynomial vanishing on the support. Use squared factors at interior nodes and nonnegative linear factors at the endpoints. If a span is lost or two nodes merge, its degree is at most $n-1$. Exactness would give zero for its positive integral. Thus every span contributes a distinct positive-weight node. Multiplying the interior node polynomial by the endpoint factors and testing lower moments gives the Jacobi orthogonality of the interior nodes. The lower moment equations then give unique weights by the Vandermonde matrix. Each rare-span length is asymptotic to $\varepsilon$ times its positive quadrature weight.

An interior rare span has two switches separated by $\Theta(\varepsilon)$. When there is such a pair the local derivative of the inverse from moments to switches has norm $\Theta(1/\varepsilon)$. Replace each pair of columns by one column and their difference divided by the spacing. The limit is a nonsingular confluent Vandermonde matrix, giving the upper bound. A unit difference vector for one colliding pair gives the lower bound. With all switches separated, the ordinary Vandermonde limit is nonsingular and the inverse derivative stays bounded.

## Can equal time slots match the higher moments exactly? {#ou-forward-clock-digital-moments}

`MODEL / ARGUED` For rational duty $\theta=a/b$, divide each normalized cell into $b^{k+1}$ equal slots. Index them in base $b$, group the indices by digit sum modulo $b$, and activate any $a$ groups. For a nontrivial $b$th root of unity $\omega$, the weighted exponential sum factors as
$$
\sum_j\omega^{s_b(j)}e^{jt}
  =\prod_{\ell=0}^k\left(\sum_{d=0}^{b-1}\omega^d e^{d b^\ell t}\right).
$$
Each factor vanishes at $t=0$. Derivatives through order $k$ therefore vanish, and the residue classes have equal index power sums. Integrating a polynomial over one slot gives a polynomial of the same degree in its index, so the slot construction preserves the required moments exactly. At $b=2,k=5$, it uses $64$ equal slots, activates half by binary digit parity, and matches moments through degree five.

The sign weight used for estimating at the center can also be built with rational slots. Divide $[-1/2,1/2]$ into $k+1$ equal consecutive intervals. Let column $i$ of the moment matrix contain the integrals of $1,t,\ldots,t^k$ over interval $i$. Its determinant is an integral of the Vandermonde determinant over ordered intervals, so it is positive. Rational interval weights therefore realize a nonzero mass and zero higher moments through degree $k$. Scale the weights to absolute value less than one, convert each weight $v$ to duty $(1+v)/2$, and use its digit-sum construction inside the interval. Doubling the resulting binary function and subtracting one gives the required sign weight.

For example, use $t_1=1/4,t_2=1/2$, giving $x_1/x_2=3/4$. Implement each slot with the common-endpoint subpaths above. The long and short comparisons retain their separately chosen widths, and all switch positions divided by their respective widths are rational. At fixed $k$ the long comparison still uses $O_k(d^{-1/(k+\alpha)})$ straight segments and attains the same point-estimation orders.

## How many equal slots does half duty need through degree five? {#ou-forward-clock-minimum-half-duty-slots}

`MODEL / ARGUED` For reduced duty $a/b$ on $N$ equal slots, matching moments through degree $k$ requires $b\mid\binom Nr$ for $1\le r\le k+1$. The slot integral of a monomial is a monic polynomial of the same degree in the index. Thus the moment condition is equivalent to matching index-polynomial sums in the same proportion. Testing $\binom{j}{r-1}$ and summing over consecutive indices yields the divisibility. If $p^e$ exactly divides $b$, then $v_p(N)\ge e+\lfloor\log_p(k+1)\rfloor$. Write $s=v_p(N)$. For $1\le r\le p^s$, the factor $\binom{N-1}{r-1}$ is a $p$-adic unit, so $v_p\binom Nr=s-v_p(r)$. First exclude $p^s\le k+1$ using $r=p^s$. Then take the largest power of $p$ in the range.

At half duty and $k=5$, the minimum is $48$ slots. The divisibility condition leaves $8,16,24,32,40$ below $48$. For each candidate the exact computation splits the indices into halves and represents a subset by its six integer power sums. Enumerate and sort all right-half sums, then check each left-half subset for the required complement. There are no matches at any of the five lengths. For $48$ slots use positive centered indices $1,3,\ldots,47$ and activate $\{1,3,9,11,13,19,31,33,37,39,41,43\}$ and their negative reflections. Symmetry cancels the odd moments. The selected positive-side sums of degrees zero, two, and four are $12,9212,12721772$, exactly half the full positive-side sums.

Replay the integer exclusions and witness from the repository root.

```sh
c++ -std=c++20 -O2 books/omega-unification/replay/half-duty-five-moment-certificate.cpp -o /tmp/half-duty-five-moment
/tmp/half-duty-five-moment
```

## Can smooth turns preserve the same-endpoint measurement rates? {#ou-forward-clock-lorentz-smooth-routes}

`MODEL / ARGUED` Parameterize by $\tau=s+t$ and put $a=ds/d\tau$, so the other velocity component is $1-a$. On a span of radius $r$ around a turn, join $a_-$ to $a_+$ using the integral $H$ of a smooth even kernel. Since $H(-x)=1-H(x)$, the $s$ displacement is still $r(a_-+a_+)$, and the $t$ displacement is preserved as well. The transition joins smoothly to the constant velocities. Both coordinates remain monotone within the rectangle defined by the span endpoints.

The endpoint increment $z(\tau)\,d\tau$ is unaffected. For $x=a(1-a)$ the directional residual is $G_x=z(\sqrt{1+2dwx/z}-1)$. Its derivative $dw/\sqrt{1+2dwx/z}$ is at most $2d$. A route with $J$ turns therefore changes its reading by at most $CdJr$. Choose disjoint smoothing spans so the total change for either pair is of the same order as the observation tolerance $\eta$. The two comparisons then attain the original error orders. The normalized velocity derivative of the smoothed path is $O(1/r)$ in each turn span.

The scalar binary gate also admits a smooth selector with the same linear moments. Let the gate have $k+1$ distinct switches $a_i$, with jump signs $\sigma_i$. Smooth with an even kernel of half-width $\delta$ and allow the centers to move to $r_i$. The contribution of switch $i$ to moment $j$ becomes $\sigma_i(1-\mathbb E(r_i+\delta Z)^{j+1})/(j+1)$, where $Z$ has the even kernel density. This formula is polynomial in the centers and even in the width. At $\delta=0$ its derivative in the centers is a signed Vandermonde matrix. The implicit function theorem moves each center of a fixed gate by $O(\delta^2)$ to keep moments through degree $k$ exact. These are the linear moments of the scalar selector.

## Can direction moments allow wider smooth turns? {#ou-forward-clock-lorentz-smooth-direction-moments}

`MODEL / ARGUED` For the long comparison, write the directional residual as $G_x=dwx+d^2H_x$, with $H_x$ uniformly bounded on the parameter range. To keep the smoothing effect at the second-order scale, match the moments of $x=a(1-a)$ through degree $k$ exactly between the two routes in each cell.

First choose an even binary gate. On the positive half, match only the even moments. The substitution $y=t^2$ gives the ordinary moment problem with positive measure $dy/(2\sqrt y)$ and $\lfloor k/2\rfloor+1$ interior switches. Use controls satisfying $a(-t)=1-a(t)$. Each coordinate advances by half the cell width and $x$ is even. Smooth the interior turns and bring both controls to $(1/2,1/2)$ at the cell ends with all higher derivatives zero there. The cells join smoothly, including when the sign weight swaps their two paths.

Let $\delta$ be the normalized turn half-width. The even moments of the direction contrast have a polynomial extension in the positive switch centers and $\delta$. At $\delta=0$ the center derivative columns are $2x_2\sigma_i(1,r_i^2,\ldots,r_i^{2\lfloor k/2\rfloor})$, where $\sigma_i$ is the right-minus-left jump. The implicit function theorem moves the centers by $O(\delta)$ to preserve the exact moments. The modified control differs from the original only on $O_k(\delta)$ times the cell length.

To compare the smooth and original designs, subtract the degree-$k$ Taylor polynomial of $w$ within each cell. Both direction contrasts kill its moments, so $dwx$ contributes only the local remainder. Integrate $d^2H_x$ over the modified part. For total width $h$ and maximum cell length $h/m$, the normalized change is $O_k\bigl(\delta[1+(L/d)(h/m)^\beta]\bigr)$. Taking $m=\lceil d^{-1/\beta}\rceil$ allows a relative turn width of order $Lh^\beta$ at the original accuracy.

## Do finite comparisons keep their accuracy with an unknown fixed axis ratio? {#ou-forward-clock-lorentz-fixed-axis-ratio}

`MODEL / ARGUED` Put $\tau=s+t$, $A=z(\tau)(1+\lambda)$, $B=z(\tau)(1-\lambda)$, and $D=dzw$, with unknown constant $|\lambda|\le\lambda_0<1$. Keep the previous range and smoothness assumptions on $z,w$. Use widths $h_z=(\eta/(d^2L))^{1/(\beta+1)}$ and $h_w=(\eta/(dL))^{1/(\beta+1)}$. Three long and two short comparisons attain the same optimal errors $R_z,R_w$ and estimate $\lambda$ to error $O(R_w)$.

At direction ratio $t$ write $q_t=1+\lambda(2t-1)$, $x_t=t(1-t)$ and $U_t=G_t/(dx_t)$. Within each cell compare a straight segment with a gated axis route whose gate $\chi$ has target duty $t$ and matches moments through degree $k$. Both reach the same cell endpoint. Applying the sign weight gives the integral of $G_t$ plus the integral of $(t-\chi)(A-B)$. At total width $h$ and maximum cell width $h/m$, the latter has order at most $Lh(h/m)^\beta$. Use $m=\lceil d^{-2/\beta}\rceil$ in long comparisons and $m=\lceil d^{-1/\beta}\rceil$ in short ones.

Take all three long readings at $t=1/4,1/2,3/4$ with the same width. Let $\ell$ be the second difference and $Q_i=1/U_i$. The identity $wQ_i=q_i+dx_iU_i/(2z)$ gives
$$
zw=\frac{\ell(xU)}{2\ell(Q)/d},\qquad
z=(zw)Q_2-\frac{d\,x_2U_2}{2}.
$$
Strict concavity of the direct-minus-broken defect bounds $\ell(Q)/d$ away from zero on the parameter range. The common sign weight preserves the leading cancellation. Write $U_i=w/q_i+dV_i$, with uniformly smooth $V_i$ even as $d$ tends to zero. For signed averages indicated by bars,
$$
\frac{1}{\overline U_i}
=\frac{q_i}{\overline w}
-d\frac{q_i^2\overline V_i}{\overline w(\overline w+dq_i\overline V_i)} .
$$
The second difference kills the first term exactly. Bias from the other averages is $O(Lh_z^\beta)$ after the difference is divided by $d$. Including gate error and observation noise gives $O(Lh_z^\beta+\eta/(d^2h_z))$ error in $z$.

The two short readings at the outer directions give $U_1,U_3$ to error $O(R_w)$. Solve $w-\lambda(2t_i-1)U_i=U_i+dx_iU_i^2/(2z)$ for $w,\lambda$. The coefficients of $\lambda$ have opposite signs and magnitudes bounded below. Error in $z$ enters with an $O(d)$ factor, leaving error $O(R_w+dR_z)=O(R_w)$ in both. The subclass $\lambda=0$ gives the same lower bounds for $z,w$.

## Which rates survive a changing axis ratio? {#ou-forward-clock-lorentz-variable-axis-ratio}

`MODEL / ARGUED` Let $\lambda=\lambda(\tau)$ with derivative and Hölder bounds $M\le L$. The same five comparisons attain the sharp mixed-rate error $R_w$. The common rate also retains its sharp error $R_z$ when $M^2h_z\lesssim dL$. Use a common centered weight matching moments through degree $k+1$ in the long comparisons.

Freeze $q_i^0=1+(2t_i-1)\lambda(\tau_0)$ at the target point, and put $f_i=2t_i-1$ and $y=\lambda-\lambda(\tau_0)$. Write $U_i=w/(q_i^0+f_i y)+dV_i$ with uniformly smooth $V_i$. Freezing $y$ at zero changes the first term's centered average by $O(Mh^\beta)$. Taking the reciprocal second difference therefore gives a common-rate error of order at most $(L+M/d)h^\beta+\eta/(d^2h)$. At its balancing width, this error times $d$ is $O(R_w)$, so the two short comparisons retain the original accuracy for $w$.

To improve the common-rate estimate, expand $w/(q_i^0+f_i y)$ as $w/q_i^0-f_iwy/(q_i^0)^2$ plus a remainder with two factors of $y$. Replacing $w,y$ by their degree-$k$ centered Taylor polynomials costs $O(M^2h^{\beta+1})$, since $|y|\lesssim Mh$. The substituted expression vanishes at the center and its derivative of order $k+2$ is $O(M^2)$. The weight matching through degree $k+1$ leaves an average remainder $O(M^2h^{\beta+1})$. With $a=\overline w$ and $b=\overline{wy}$, reciprocating the average gives $q_i^0/a+f_i b/a^2$ to the same order, because $b=O(Mh^\beta)$. Both terms are affine in $t_i$, so the second difference cancels them exactly.

After division by $d$, the reciprocal correction from $dV_i$ has the ordinary centered bias $O(Lh^\beta)$. The quadratic drift, gate error, and observation noise give total error $O(Lh^\beta+(M^2/d)h^{\beta+1}+\eta/(d^2h))$ in $z$. At $h_z$ the drift term is controlled by $M^2h_z\lesssim dL$. The fixed-axis subclass gives matching lower bounds for both rates in their respective regimes.

## Can the two axial orders directly measure the curl of the rates? {#ou-forward-clock-lorentz-axis-curl-budget}

`MODEL / ARGUED` In the variable-axis-ratio model the one-form curl is $K=B_s-A_t=-2(z\lambda)'(\tau)$. Center an axial square of side $h/2$ at the target. The report for the $s$-first route minus the $t$-first route is the integral of $K$ over the square. Division by its area gives a symmetric triangular average of width $h$, with observation error $O(\eta/h^2)$.

Use $1+\lfloor(k-1)/2\rfloor$ fixed width fractions $t_i h$ and weights $c_i$ with $\sum_i c_i=1$ and $\sum_i c_i t_i^{2j}=0$ for $1\le j\le\lfloor(k-1)/2\rfloor$. Symmetry cancels the odd moments. The curl has smoothness $\beta-1$, so at $h=(\eta/L)^{1/(\beta+1)}$ the error is $O(L^{2/(\beta+1)}\eta^{(\beta-1)/(\beta+1)})$ with constants independent of $d$.

For the lower bound fix $z,w$ and perturb $\lambda$ by a bump of width $r$, height $cLr^\beta$, and nonzero center derivative. The full proper-time rate has uniformly bounded sensitivity to $\lambda$. Each forward route spends at most $2r$ of $\tau$ in the support, so every same-endpoint comparison changes by at most $O(Lr^{\beta+1})$. Taking $r$ to be a small fixed multiple of the balancing width permits identical noisy reports under both models while their center curls differ by order $Lr^{\beta-1}$.

## Local axis-ratio calibration removes drift at the full allowed scale {#ou-forward-clock-lorentz-calibrated-axis-drift}

`MODEL / ARGUED` Keep the meridian slab class with derivative bounds $L$ for $\lambda(\tau),z,w$. Two batches totaling $O_k(1+d^{-1/(\beta+1)})$ route comparisons attain both sharp errors $R_z,R_w$ throughout the allowed drift class. The chart must contain the long window and the centered comparisons at its calibration nodes.

For the first batch use nodes spaced by order $h_w$ in the long window of width $h_z$. The direct estimator above obtains $\lambda,w$ at these nodes to error $O(R_w)$. Degree-$k$ local interpolation gives $\widetilde\lambda$ with uniform error $O(R_w)$ on the window. The fixed interpolation stencil has bounded amplification of nodal errors and Taylor remainder $O(Lh_w^\beta)$. This uses $O_k(1+h_z/h_w)$ nodes.

The second batch uses three directional weights $a_i=\ell_i q_i(\widetilde\lambda)^2$, with $\ell=(1,-2,1)$ and $q_i(\lambda)=1+f_i\lambda$. Write $U_i=w/q_i(\lambda)+dV_i$. For $e=\widetilde\lambda-\lambda$,
$$
\sum_i a_i\frac{w}{q_i(\lambda)}
  =we^2\sum_i\frac{\ell_i f_i^2}{q_i(\lambda)}.
$$
Both constant and linear terms disappear under the second difference. After division by $d$, axis-ratio calibration contributes at most $O(R_w^2/d)=O(R_z)$.

Implement each weighted integral as one real comparison. Within each span of the common sign kernel, divide the bounded weight $|a_i|$ by a fixed constant and use a binary selector matching its moments through degree $k$. Compare a straight path and its common-endpoint axial gate on the selected spans, and keep the paths identical on other spans. The sign is set by $\ell_i$ and the centering kernel. For total width $h_z$ and cell width at most $h_z/m$, the outer and axial selectors contribute normalized errors $O(L(h_z/m)^\beta)$ and $O((L/d)(h_z/m)^\beta)$. With $m=\lceil d^{-2/\beta}\rceil$, these terms and the reading noise contribute $O(R_z)$ after the final division by $d$.

This estimates the point value $H=\sum_i\ell_i q_i(\lambda)^2 V_i$. At $d=0$ it equals $-w^2\sum_i\ell_i x_i/q_i(\lambda)/(2z)$, and
$$
\sum_i\frac{\ell_i x_i}{q_i(\lambda)}
  =-\frac{1-\lambda^2}{8(1-\lambda^2/4)}.
$$
Thus the derivative of $H$ in $z$ stays away from zero for sufficiently small $d$. Substitute the first-batch point estimates of $w,\lambda$ and invert to recover $z$ to error $O(R_z)$. For $d$ bounded away from zero the direct estimator already has this order. The equal-axis subclass gives the lower bounds for both rates.

## Can many coordinate faces share one axis-ratio calibration? {#ou-forward-clock-lorentz-multiaxis-drift}

`MODEL / ARGUED` On an $n\ge2$ axis forward chart put $\tau=\sum_i s_i$, $A_i=zq_i$, $D_{ij}=dzw_{ij}$ and $\sum_i q_i/n=1$. Let $z,q_i,w_{ij}$ lie in fixed positive compact ranges with derivative bounds $L$. Assume the pointwise Gram matrix is Lorentzian and all axes are future timelike. Two batches totaling $O_k(n^2+1+d^{-1/(\beta+1)})$ comparisons recover $z$ to $O(R_z)$ and each $q_i,w_{ij}$ to $O(R_w)$. The entrywise error constants are independent of dimension.

On coordinate face $(i,j)$ the two-axis parameters are
$$
z_{ij}=\frac{z(q_i+q_j)}2,\qquad
\lambda_{ij}=\frac{q_i-q_j}{q_i+q_j},\qquad
w'_{ij}=\frac{2w_{ij}}{q_i+q_j}.
$$
They satisfy uniform positivity and smoothness bounds. Use the two-batch calibration only on face $(1,2)$ to estimate $z_{12}$ to $O(R_z)$. On every other face through axis one, the direct long and short comparisons estimate $\lambda_{1j},w'_{1j}$ to $O(R_w)$. On each remaining face take one short normalized defect report $U_{ij}$ in the middle direction. Preschedule the direct face comparisons together with the first calibration batch.

Put $r_1=1$ and $r_j=(1-\lambda_{1j})/(1+\lambda_{1j})$. Then $q_j=r_j/(\sum_i r_i/n)$ and $z=z_{12}(1+\lambda_{12})(\sum_i r_i/n)$. The denominators are bounded away from zero and averaging introduces no factor of $n$ in the errors. The faces through axis one recover $w_{1j}$ from $w'_{1j}$. On each remaining face use $w_{ij}=q_tU_{ij}+dx_tU_{ij}^2/(2z)$, where $q_t=tq_i+(1-t)q_j$. Error in $z$ is scaled by $d$, leaving error $O(R_w)$. When the model contains the earlier equal-axis interior subclass, the lower bounds for $z$ and each $w_{ij}$ also apply.

## How many short comparisons remain once the reference axis is calibrated? {#ou-forward-clock-lorentz-short-star}

`MODEL / ARGUED` The calibrated face $(1,2)$ estimates $A_1$ to error $O(R_z)$. On any other face through axis one, denote the two-axis parameters by $z_*,\lambda,w_*$. Since $z_*=A_1/(1+\lambda)$, take only two short readings $U_t$ at $t_1=1/4,t_3=3/4$ and solve
$$
w_*=U_t+C_t+\lambda((2t-1)U_t+C_t),
\qquad C_t=\frac{d\,t(1-t)U_t^2}{2A_1}.
$$
The second equation's coefficient of $\lambda$ minus the first is $(3U_1-U_3)/(2(1+\lambda))$. For $\lambda\ge0$, $U_3\le U_1$. For $\lambda<0$, $U_3/U_1\le(1-\lambda/2)/(1+\lambda/2)<3$, with a positive margin from the fixed axis-ratio bounds. The system therefore has a uniformly bounded inverse. Error in $A_1$ enters through $C_t$ with a factor $O(d)$, so both $\lambda$ and $w_*$ are recovered to $O(R_w)$.

Put $m=n(n-1)/2$. Beyond the calibrated face, the $2(n-2)$ short comparisons on its reference-axis faces and the $m-(n-1)$ short comparisons on the other faces total $m+n-3$. All of these comparisons can be scheduled with the reference face's first batch. The reference-axis estimate enters during the final solve.

## Equal clock readings and path-dependent transport

<a id="mirror-arc-axis-conformal-clock-holonomy"></a>

**When one and two coordinate right turns give the same clock reading, must they give the same parallel transport?** Use the two-dimensional clock model from Appendix A on an open rectangle. Set $g=\Omega^2g_0$ with $\Omega(x,y)>0$ of class $C^2$ and $g_0=dx^2+6\,dx\,dy+4\,dy^2$. Choose the time orientation in which both positive axes are future timelike. Right angles refer to the Euclidean coordinate plane. Along a staircase advancing in the positive coordinate directions, proper time integrates the one-form $\alpha=\Omega(dx+2\,dy)$. [Same-endpoint path model in Appendix A](https://github.com/the-omega-institute/trureturing-books/blob/023a465215e1815abf46a35d3f5521eab500bc8b/books/omega-unification/en/appendix-a-lorentz-clock-recovery.md?plain=1#L5-L7)

Give the paths a short common horizontal prefix. Next A follows the bottom and right edges of a subrectangle and B follows its left and top edges. A turns once and B twice. The A-minus-B clock difference is the counterclockwise boundary integral, equal to $\iint(2\Omega_x-\Omega_y)\,dx\,dy$. Equality for every such subrectangle implies $2\Omega_x=\Omega_y$ by continuity. Since each level of $s=x+2y$ intersects the rectangle in a connected segment when nonempty, this is equivalent to $\Omega=F(s)$. Conversely, if $G'=F$, all forward coordinate staircases between the same endpoints accumulate $G(s_{\rm end})-G(s_{\rm start})$.

Within this equal-clock family use $t=x+3y,\ z=\sqrt5\,y$, so $g_0=dt^2-dz^2$ and $s=t-z/\sqrt5$. Put $\sigma=\log F(s)$. In the orthonormal coframe $e^\sigma dt,e^\sigma dz$ let $J=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$. The torsion-free structure equations give the Levi–Civita connection matrix $J\omega$ with $\omega=\sigma_z\,dt+\sigma_t\,dz$. Parallel transport of vectors around the counterclockwise loop is $\exp(-J\oint\omega)$. Stokes' formula gives

$$
 d\omega=(\sigma_{tt}-\sigma_{zz})\,dt\wedge dz
 =\frac{4}{\sqrt5}(\log F)''(s)\,dx\wedge dy .
$$

For example, take $F(s)=\exp(\lambda s^2/2)$ and run both paths from $(0,0)$ to $(1,1)$ with a common horizontal half-unit prefix. The clocks agree exactly. The enclosed area is $1/2$, so the magnitude of the relative transport rapidity is $2|\lambda|/\sqrt5$. Demanding equal clocks and equal transports on every subrectangle is equivalent to $\Omega=\exp(A(x+2y)+B)$ with real constants $A,B$, since a real Lorentz boost has no nonzero period in rapidity. This gives testable invariants within the stated clock model and path family.

The same coframe fixes the spin lift. Choose Clifford generators $\gamma_0^2=1,\ \gamma_1^2=-1,\ \gamma_0\gamma_1=-\gamma_1\gamma_0$ and put $K=\gamma_1\gamma_0/2$. The commutators $[K,\gamma_0]=\gamma_1$ and $[K,\gamma_1]=\gamma_0$ implement the boost generator $J$. Spinor parallel transport obeys $d\psi=-K\omega\,\psi$. In the quadratic-exponent example, following A and reversing B therefore gives spin transport $\exp[-(\lambda/\sqrt5)\gamma_1\gamma_0]$.

<a id="mirror-arc-axis-four-scale-holonomy"></a>

**If clocks and transports agree at every translated window of four sizes, what happens at the next size?** Use the [equal-clock staircase model](#mirror-arc-axis-conformal-clock-holonomy). Write $\Omega=\exp(f(s))$ with $s=x+2y$ and $f$ twice continuously differentiable. Let $s_0=x_0+2y_0$ at the lower left corner of a rectangle of horizontal width $a$ and vertical height $b$. Define the signed rapidity $\eta$ by writing the counterclockwise vector transport as $\exp(J\eta)$. Integrating once in each coordinate gives

$$
 \eta=-\frac{2}{\sqrt5}
 \bigl[f(s_0+a+2b)-f(s_0+a)-f(s_0+2b)+f(s_0)\bigr].
$$

Choose $a=2b=h$. The bracket is the second forward difference $\Delta_h^2 f(s_0)$. In this rectangular coordinate model specify four instrument widths $h_L=H/2^L$ for $L=0,1,2,3$, with $H>0$. Let $T=H/8$ and set $f(s)=\varepsilon\cos(2\pi s/T)$ with $\varepsilon\ne0$. The first four widths are integer multiples of the period $T$. All four therefore return $\eta=0$ at every admissible translation. At $L=4$ one has $h=T/2$, giving $\Delta_h^2 f(s_0)=4\varepsilon\cos(2\pi s_0/T)$. At phase $s_0=0$ the rapidity magnitude is $8|\varepsilon|/\sqrt5$. All these paths still accumulate a clock reading fixed by the endpoints.

Suppose each position admits a sequence of widths $h$ tending to zero. Then $\Delta_h^2 f(s)/h^2\to f''(s)$. If the two staircase arms in each tested rectangle give equal vector parallel transport, their relative transport is the identity and $\Delta_h^2 f(s)=0$ on this sequence. Thus $f''(s)=0$ everywhere and $f$ is affine. More generally, in a common frame and orientation the fine-scale relative rapidities give $f''(s)=-(\sqrt5/2)\lim_{h\to0}\eta(s,h)/h^2$. These data determine $f$ up to an additive affine function. For a spherical child the readout is the Berry phase of a specified oriented geodesic triangle. Its integer vertices and parent Gram matrix give that reading at each level. [Spherical child and phase convention](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-gram-phase)
