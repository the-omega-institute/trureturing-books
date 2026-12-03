# Error bounds for three Bell readings of equal-time routes

Can three noisy Bell probabilities distinguish the one- and two-join routes at the waist? Use the [chronological orthogonal settings and adjacent drift cap](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift). For each route, the mount is fixed within repetitions of a setting, and the first and third mounts have no direct drift constraint. The two routes may choose their mounts independently. Write $h=1$ or $h=k\in(0,1)$ for the normalized principal angle coefficient. For a line $[n_i]$ at setting $e_i$, set
$$
 x_i=h^2(1-(n_i\cdot e_i)^2),\qquad p_i=B(x_i),\qquad
 B(x)=\sin^2(z\sqrt x),\qquad 0<z\le\pi/2.
$$
The projective distance $d([a],[b])=\arccos|a\cdot b|$ between consecutive lines is at most $\delta\in[0,\pi/2]$.

## Testing a probability box {#ou-waist-bell-box}

`MODEL / ARGUED` Intersect each reported probability interval with $[0,B(h^2)]$. An empty intersection excludes this route. Apply $B^{-1}(p)=(\arcsin\sqrt p/z)^2$ to the two endpoints of every remaining interval, obtaining $[\ell_i,u_i]$. Define
$$
 G(t)=\cos^2\!\min(\pi/2,\arcsin\sqrt t+\delta),\qquad
 F(t)=\cos^2((\arcsin\sqrt t-\delta)_+).
$$
The record is feasible for the route of magnitude $h$ exactly when
$$
 \max\!\left(\ell_2,h^2\sum_{i=1,3}G(u_i/h^2)\right)
 \ \le\
 \min\!\left(u_2,h^2\sum_{i=1,3}F(\ell_i/h^2)\right).
$$

For the middle mount $n$, let $\lambda_i=\arccos|n\cdot e_i|$, $i=1,3$. The admissible endpoint distances to $e_i$ form the interval $[\arcsin(\sqrt{\ell_i}/h),\arcsin(\sqrt{u_i}/h)]$. The projective triangle inequality requires $\lambda_i$ to lie within $\delta$ of that interval. The condition is sufficient. Choose a representative of the line facing $e_i$ and move along its great circle with $e_i$ to the nearest allowed distance, extending the arc when the allowed distance is larger. At distance zero any great circle through $e_i$ works. This is equivalent to $(n\cdot e_i)^2\in[G(u_i/h^2),F(\ell_i/h^2)]$. The two squared coordinates can be chosen independently subject to $(n\cdot e_1)^2+(n\cdot e_3)^2=x_2/h^2$. Their sum fills the sum of the two intervals. With $x_2\in[0,h^2]$, the remaining squared coordinate is $1-x_2/h^2$, so taking square roots constructs a middle mount. The two great-circle moves construct the endpoint mounts. Closed intervals include every equality case.

## Sharp uniform error allowance {#ou-waist-bell-gap}

Let $D$ be the maximum-norm distance between the two compact record sets, meaning the minimum of $\max_i|p_i-q_i|$ over one record from each route. For a proposed separation $s\ge0$, try high-route endpoint probabilities $p_1,p_3\in[0,\min(B(1),B(k^2)+s)]$. Put $A=\sum_{i=1,3}G(B^{-1}(p_i))$ and discard $A>1$. For each remaining pair compute
$$
 V_s=B\!\left(k^2\min\left(1,\sum_{i=1,3} F\!\left(B^{-1}((p_i-s)_+)/k^2\right)\right)\right).
$$
Then $D\le s$ exactly when some endpoint pair in this compact domain satisfies $B(A)-V_s\le s$.

Indeed $B(A)$ is the smallest high-route middle probability for the fixed endpoints. The low-route endpoint intervals are $[p_i-s,p_i+s]\cap[0,B(k^2)]$, so $V_s$ is their largest attainable middle probability. To see they have a nonempty middle interval with lower end at most $B(A)$, let $b_i=\min(p_i+s,B(k^2))$. If $p_i\le B(k^2)$, then $B^{-1}(b_i)/k^2\ge B^{-1}(p_i)$, and monotonicity gives $G(B^{-1}(b_i)/k^2)\le G(B^{-1}(p_i))$. In the remaining case $b_i=B(k^2)$ and $G(1)=0$. The low-route lower sum is thus at most $A\le1$ before scaling by $k^2$, and the box criterion applies. The pair $B(A),\min(B(A),V_s)$ attains the distance between the two middle intervals. This calculation keeps the Bell transformation throughout.

With absolute error at most $\varepsilon$ in each probability, all records can be identified exactly when $2\varepsilon<D$. The triangle inequality gives sufficiency and a midpoint of a minimizing pair gives ambiguity at equality. If the two route-specific allowances are $a_1,a_2\ge0$, the same argument gives the condition $a_1+a_2<D$, using the point on the segment with distances in the ratio $a_1:a_2$ when their sum is positive.

### The actual waist routes at thirty degrees

For $0\le\delta\le\pi/4$, the minimum possible largest normalized squared response and maximum possible smallest one are respectively
$$
 L=\frac{\cos^2\delta}{3/2+\sqrt2\sin\delta},\qquad
 U=\frac{\cos^2\delta}{3/2-\sqrt2\sin\delta}.
$$
For the first assertion apply the box test with all three upper bounds equal to the trial value. The least value solves $L=2G(L)$ and attains all three coordinates at $L$. For the second use the lower bounds instead. The largest value solves $U=2F(U)$ and attains all coordinates at $U$. The solutions follow by taking the nonnegative square root in each equation and expanding the cosine. At $\delta=\pi/4$ the second root is $1$. Thus
$$
 [B(L)-B(k^2)]_+\le D\le |B(L)-B(k^2U)|.
$$
The lower bound uses the largest high-route reading and the low-route ceiling. The upper bound uses the two constant records.

At $\delta=\pi/6,\ z=\pi/3$, $L=3/(6+2\sqrt2)$ and $U=3/(6-2\sqrt2)$. For the [actual waist coefficients](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-principal-angle), this gives $0.0398<D/2<0.0461$. To reproduce the enclosure, use the limiting length equation $x+\sqrt{51/50-x^2}=6/5$, so $x=(6/5-\sqrt{3/5})/2$. Divide both squared angle coefficients by the same squared angular curvature and set $q=2((\sqrt2-1)/2)^2$. Then
$$
 k^2=\frac{1/100+101q/10000}{x^2(101/100-x^2+q/100)}.
$$
Bounding $\sqrt2$ between $1.41421356237,1.41421356238$ and $\sqrt{3/5}$ between $0.77459666924,0.77459666925$ by squaring gives $0.4987<k<0.4988$. Bound $\pi$ between $3.14159265358,3.14159265360$ by the alternating arctangent series in Machin's identity. For $B(x)=(1-\cos(2\pi\sqrt x/3))/2$, the cosine sums through terms of degrees $16$ and $18$ give lower and upper bounds for $B$, respectively. Their arguments are at most $2\pi/3$ and the tails alternate with decreasing magnitude. In the lower bound use $k=0.4988$, and in the positive upper bound use $k=0.4987$. These rational comparisons certify the stated endpoints.

## Transferring the test to finite packets {#ou-waist-bell-finite}

Use the [native prime-sign calibration](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-mount-drift), with independent fresh draws per call, actual common gain $m>0$, and fixed packet length $N$. At the chosen finite waist scale use actual angles $0<\theta_2<\theta_1$ and set $k=\theta_2/\theta_1$, $z=Nm\theta_1/4$, with $0<z\le\pi/2$. These choices incorporate the finite angles and the integer packet length into the reference probabilities.

Write $v$ for a randomly conjugated unit route axis and $\mu=\mathbb E v=(m/2)e_i\times n_i$. The generator $L_v(X)=-i[\sigma(v)/2,X]$, with $\sigma(v)$ the Pauli matrix in direction $v$, obeys $\|L_v-L_\mu\|_\diamond\le|v-\mu|$. For angle $\theta_j$, apply Duhamel's formula to $e^{\theta_j L_v}-e^{\theta_j L_\mu}$. In the integrand, replace $e^{(\theta_j-t)L_v}$ by its difference from $e^{(\theta_j-t)L_\mu}$ after taking expectations, since $\mathbb E(L_v-L_\mu)=0$. A second application of the formula bounds this difference in norm by $(\theta_j-t)|v-\mu|$, as the unitary channels have norm one. Integration gives one-call error at most $\theta_j^2(1-|\mu|^2)/2$ in diamond norm. Telescoping $N$ calls and bounding the Bell probability difference by half the trace norm of the difference of the output states gives the uniform probability allowance
$$
 b_j=\min(1,N\theta_j^2/4).
$$

Inflate each reported probability interval by $b_j$ before testing route $j$. Rejection excludes that finite-packet route. A unique surviving route identifies the preparation whenever the supplied intervals contain its true probabilities. The same allowed mounts index the reference and finite-packet sets, so the finite-packet distance is between $[D-b_1-b_2]_+$ and $D+b_1+b_2$. The midpoint equality argument pertains to the coherent sets and their adversarial errors.

At the RH-matched waist scales $\eta=\Theta(\gamma_\ast^{-1})$, the geometric coefficients give $\theta_j=O(\eta^2)$. With fresh zeros drawn through $T=\gamma_\ast^\alpha$, $\alpha>0$, the [critical-line and Landau calibration](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift) gives $m=\Theta(1/\log T)$. Taking $N$ nearest $4(\pi/3)/(m\theta_1)$ gives $b_j=O(\gamma_\ast^{-2}\log\gamma_\ast)$. For independent packet repetitions, if each setting has $M$ repetitions and $0<\beta<1$, its empirical probability differs from the true packet probability by at most $\sqrt{\log(6/\beta)/(2M)}$ on all three settings with probability at least $1-\beta$ by Hoeffding's inequality. Include this error and any calibrated measurement error in the reported intervals.

## Exact finite-packet probabilities and feasibility {#ou-waist-bell-exact-packets}

`MODEL / ARGUED` Native rotation averaging gives the finite-packet Bell loss as a polynomial and yields a necessary and sufficient test for three probability intervals directly. Retain the actual angles $\theta_j$, known common gain $0<m\le1$, and integer packet length $N\ge1$. For each route and setting, **the mount stays constant throughout every call of the whole packet and across its repetitions**. Mounts may change only between settings, with adjacent axis lines at projective distance at most $\delta$. The two routes choose their three mounts independently. Eliminating coordinate signs below relies on this constant mount within the whole packet.

### From native rotations to Bell loss

First use setting $e_1$ and write the unit axis as $n=(x,y,w)$ in a positively oriented native frame. After private random flips, the retained sign $s_1$ has mean $m$, and the other two signs are independent and fair, also independently of $s_1$. Draw afresh on every call, so
$$
 \Pr(s)=\frac{1+ms_1}{8},\qquad s=(s_1,s_2,s_3)\in\{-1,1\}^3.
$$
This product law results from the private randomization; it requires no independence of the original physical signs. The unit quaternion $(1+s_1i+s_2j+s_3k)/2$ has rotation matrix
$$
 R_s=\frac{ss^{\mathsf T}-I+[s]_\times}{2},\qquad
 [s]_\times a=s\times a,\qquad v=R_s n.
$$
Sum over the eight signs, using $s_\ell^2=1$ and the vanishing expectation of every monomial with an odd power of a fair sign. This gives
$$
 \mu=\mathbb Ev=\frac m2(0,-w,y),\qquad
 Q=\mathbb E[vv^{\mathsf T}]=\frac12
 \begin{pmatrix}
 1-x^2&mxw&-mxy\\
 mxw&1-y^2&0\\
 -mxy&0&1-w^2
 \end{pmatrix}.
$$
One call applies $U_v(\theta)=\exp(-i\theta\sigma(v)/2)$. Put $c=\cos\theta$ and $s_\theta=\sin\theta$. Rodrigues' formula gives the averaged channel's Bloch matrix $M=cI+(1-c)Q+s_\theta[\mu]_\times$, namely
$$
 M=\begin{pmatrix}
 d_1&\frac m2((1-c)xw-s_\theta y)&\frac m2(-(1-c)xy-s_\theta w)\\
 \frac m2((1-c)xw+s_\theta y)&d_2&0\\
 \frac m2(-(1-c)xy+s_\theta w)&0&d_3
 \end{pmatrix},\qquad
 d_\ell=\frac{1+c}{2}-\frac{1-c}{2}n_\ell^2.
$$
With a constant mount, independence of successive draws makes the averaged composite channel's Bloch matrix exactly $M^N$. Let $\Phi=(|00\rangle+|11\rangle)/\sqrt2$ and apply the channel to one half. The identity
$|\Phi\rangle\langle\Phi|=(I\otimes I+\sum_{\ell=1}^3\sigma_\ell\otimes\sigma_\ell^{\mathsf T})/4$
and Pauli trace orthogonality give return probability $(1+\operatorname{tr}M^N)/4$. Thus the exact Bell loss is
$$
 P_{N,\theta,m}(n)=\frac{3-\operatorname{tr}M^N}{4}.
$$

This probability depends only on $r=(r_1,r_2,r_3)=(x^2,y^2,w^2)$, but generally uses all three squared coordinates. For direct computation, put
$$
 \begin{aligned}
 b_2&=M_{12}M_{21}=\frac{m^2}{4}\bigl((1-c)^2r_1r_3-(1-c^2)r_2\bigr),\\
 b_3&=M_{13}M_{31}=\frac{m^2}{4}\bigl((1-c)^2r_1r_2-(1-c^2)r_3\bigr),\\
 a_1&=d_1+d_2+d_3,\\
 a_2&=d_1d_2+d_1d_3+d_2d_3-b_2-b_3,\\
 a_3&=d_1d_2d_3-d_3b_2-d_2b_3.
 \end{aligned}
$$
Expanding the arrowhead determinant gives $\det(\lambda I-M)=\lambda^3-a_1\lambda^2+a_2\lambda-a_3$. Define
$$
 \begin{aligned}
 S_0&=3,\qquad S_1=a_1,\qquad S_2=a_1^2-2a_2,\\
 S_n&=a_1S_{n-1}-a_2S_{n-2}+a_3S_{n-3}\quad(n\ge3),\\
 P_{N,\theta,m}(r)&=(3-S_N)/4.
 \end{aligned}
$$
Multiply the Cayley–Hamilton identity by $M^{n-3}$ and take traces to prove $S_n=\operatorname{tr}M^n$ and the polynomial dependence on $r$. No division by eigenvalue differences occurs, so repeated eigenvalues, zero coordinates and the boundary $m=0$ are included. If the mount changes within a packet, the averaged channel instead involves an ordered product of different matrices; the argument for powers of one matrix gives no sign elimination for that model.

### Two calls already require more than the longitudinal coordinate

At fixed $r_1$, compare a split transverse mass with all of it in one coordinate:
$$
 P_{2,\theta,m}(r_1,r_2,r_3)
 -P_{2,\theta,m}(r_1,r_2+r_3,0)
 =\frac{(1-c)^2r_2r_3}{8}.
$$
Indeed $S_2=d_1^2+d_2^2+d_3^2+2b_2+2b_3$. Here $b_2+b_3$ depends only on $r_1$ and $r_2+r_3$, while the difference of diagonal square sums is $-(1-c)^2r_2r_3/2$. At $\theta=\pi/2$, the axes $(0,1/\sqrt2,1/\sqrt2)$ and $(0,1,0)$ have the same longitudinal coordinate and losses $21/32+m^2/8$ and $5/8+m^2/8$, respectively, differing by $1/32$. This disproves the reduction that finite-packet loss depends only on $(n\cdot e_i)^2$, already at $N=2$.

### Polynomial feasibility for three independently mounted settings

For setting $i$, write $r_{i\ell}=(n_i\cdot e_\ell)^2$ and cyclically put its setting axis first:
$$
 P_{N,\theta,m}^{(i)}(r_{i1},r_{i2},r_{i3})
 =P_{N,\theta,m}(r_{ii},r_{i,i+1},r_{i,i+2}),
$$
with indices taken modulo $3$. Given raw probability intervals $[\alpha_i,\beta_i]\subseteq[0,1]$, route $j$ is exactly feasible if and only if there exist $r_{i\ell},t_{i\ell}$ satisfying these finitely many polynomial equations and inequalities:
$$
 \begin{aligned}
 &t_{i\ell}\ge0,\qquad r_{i\ell}=t_{i\ell}^2,\qquad
   \sum_{\ell=1}^3t_{i\ell}^2=1 &&(i=1,2,3),\\
 &\sum_{\ell=1}^3t_{i\ell}t_{i+1,\ell}\ge\cos\delta &&(i=1,2),\\
 &\alpha_i\le P_{N,\theta_j,m}^{(i)}(r_{i1},r_{i2},r_{i3})\le\beta_i &&(i=1,2,3).
 \end{aligned}
$$
The parameters $\theta_j,m,\delta$ are fixed and known, so their cosine values are coefficients. There is no additional first-to-third constraint or equality between the two routes' unknown mounts.

For necessity use
$|n_i\cdot n_{i+1}|\le\sum_\ell|n_{i\ell}||n_{i+1,\ell}|$:
setting $t_{i\ell}=|n_{i\ell}|$ preserves the exact probabilities, and the drift cap gives the second line. Conversely, a feasible solution gives unit axes $n_i=\sum_\ell t_{i\ell}e_\ell$ with adjacent dot products at least $\cos\delta$, hence the required projective drift and all three probabilities. Both adjacent constraints are realized simultaneously by taking all coordinates nonnegative. At $\delta=0$, equality in Cauchy–Schwarz forces all three $t_i$ to coincide; at $\delta=\pi/2$, the three mounts are unrestricted.

### Exact distance and sharp noise threshold for compact record sets

Let $\mathcal T_\delta$ be the set of $t$ defined by the normalization, nonnegativity and adjacent drift constraints above, and write $t_i^2$ for coordinatewise squaring. The finite-packet record sets are
$$
 \mathcal K_{j,N}=\left\{\bigl(P_{N,\theta_j,m}^{(i)}(t_i^2)\bigr)_{i=1}^3:
 t\in\mathcal T_\delta\right\},\qquad
 D_N=\min_{p\in\mathcal K_{1,N},\,q\in\mathcal K_{2,N}}\max_i|p_i-q_i|.
$$
The set $\mathcal T_\delta$ is nonempty, closed and bounded, and the probabilities are polynomial continuous maps. Thus both record sets are compact and the minimum is attained. For any $s\ge0$, $D_N\le s$ exactly when two independent copies $t,u\in\mathcal T_\delta$ satisfy
$$
 -s\le P_{N,\theta_1,m}^{(i)}(t_i^2)
       -P_{N,\theta_2,m}^{(i)}(u_i^2)\le s\qquad(i=1,2,3).
$$
This expresses the exact distance through polynomial feasibility. With adversarial absolute error at most $\varepsilon$ per probability, every allowed record is identifiable if and only if $2\varepsilon<D_N$. With route-specific allowances $a_1,a_2\ge0$, the condition is $a_1+a_2<D_N$. The triangle inequality proves sufficiency. Conversely, take a minimizing pair $p,q$. If $a_1+a_2>0$ and $a_1+a_2\ge D_N$, the point $(a_2p+a_1q)/(a_1+a_2)$ is an allowed report for both routes, including at equality. If both the error sum and $D_N$ vanish, the compact sets already share a record.

The formulas provide basic checks: $N=1$ gives $P_{1,\theta,m}=(1-c)/2=\sin^2(\theta/2)$ independently of mount and gain; $\theta=0$ gives $M=I$ and zero loss; at $m=0$, the diagonal matrix gives loss $(3-\sum_\ell d_\ell^N)/4$. Using the same allowed mounts as the preceding reference sets, their uniform probability bound still gives
$$
 [D-b_1-b_2]_+\le D_N\le D+b_1+b_2.
$$
Consequently, along any parameter sequence with $Nm\theta_1/4\to z\in(0,\pi/2]$, $\theta_2/\theta_1\to k\in(0,1)$ and $N\theta_1^2\to0$, the finite-packet record sets converge uniformly to the coherent record sets and $D_N\to D$. This follows from the uniform bound and uniform continuity of the reference probabilities in $z,k$. The frozen classical RH enters here solely as input to the preceding high-zero gain estimate; exact finite-packet computation is conditional on the actual known finite gain $m$. This mathematical criterion supplies no numerical $D_N$ for a realized calibration.

## Separation at the critical drift cap {#ou-waist-bell-critical}

At the coherent critical cap the two ideal records coincide. In the finite model they separate to first order. Take a sequence with $\theta_1\to0$, $m\to0$ through positive gains, $k=\theta_2/\theta_1\to k_0\in(1/\sqrt5,1/2)$, $z=Nm\theta_1/4\to\pi/3$, and $\epsilon=N\theta_1^2\to0$. At each scale take the [current coherent critical cap](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift) $\delta=\delta_3(k)$. Write $D_N$ for the maximum-norm distance of the finite record sets. The limit of $D_N/\epsilon$ is positive and is given below.

For setting $e_i$ let $u=1-n_i^2$, $\mu=(m/2)e_i\times n$, $\phi=N\theta|\mu|$, and $\chi=n_a^2n_b^2/u$, where $a,b$ are the other coordinates. Put $\chi=0$ when $u=0$. Set $A=[\mu]_\times$ and $C=\mathbb E(vv^{\mathsf T})-I$ for the native randomized route axis $v$. Rodrigues' formula and the matrix logarithm series give $\log M=\theta A+\theta^2(C-A^2)/2+O(\theta^3)$, uniformly in the mount and gain. In $M^N$ isolate the skew exponent $N\theta A$. Its exponential has operator norm one, and a Duhamel expansion in the remaining exponent has second-order remainder $O((N\theta^2)^2)$. Indeed conjugating along the skew evolution gives a time-dependent generator whose norm is bounded by the norm of the remaining exponent, and the terms of order at least two are bounded by the exponential series. Cyclicity of the trace reduces the first-order term to $N\theta^2\operatorname{tr}(e^{N\theta A}(C-A^2))/2$. The trace of $C-A^2$ is $-2+2|\mu|^2$. Its quadratic form on the axis $\mu/|\mu|$ is $-1/2-\chi$, by the native second moment. Applying Rodrigues' formula again, the skew part has zero trace against this symmetric matrix. Thus the finite Bell loss minus the coherent loss is
$$
 \frac{N\theta^2}{8}\left[2(1-|\mu|^2)\cos\phi
          +(1-\cos\phi)(1/2+\chi)\right]
 +O\!\left(N\theta^3+(N\theta^2)^2\right).
$$
For a blind mount $\phi=0$ and the same formula follows directly from the trace. Since $0\le\chi\le u/4$, it also follows by continuity.

For the coherent collision at the current $k$, put $\beta=\arccos(k/\sqrt2)$ and $s=\sin(\beta-\delta)=k\sin(\pi/4+\delta)$. The common squared-response record is $(s^2,k^2,s^2)$. Write $g=G'(s^2)$ and $f=F'(s^2/k^2)$ at this cap. These slopes satisfy $f<g<0$, since $f=-1/\cos(2\delta)$, $g=-\sin(2\beta)/\sin(2(\beta-\delta))$, and $\sin(2(\beta-\delta))-\sin(2\beta)\cos(2\delta)=-\cos(2\beta)\sin(2\delta)>0$. Let $S_H,S_L$ be the sum of the two endpoint responses for the higher and lower route, respectively, minus $2s^2$. The convex lower and concave upper bounds in the box test give $x_{H,2}-k^2\ge gS_H$ and $x_{L,2}-k^2\le\min(0,fS_L)\le gS_L$. At a collision the endpoint sums agree, and the two bounds force that common sum to be zero. In detail, $gS_H\le0$ implies $S_H\ge0$, and $gS_H\le fS_H$ implies $S_H\le0$. Strict convexity of $G$ near $s^2$ then forces both endpoints to equal $s^2$.

The critical record also fixes the squared mount coordinates. At the middle setting the higher route has squares $(k^2/2,1-k^2,k^2/2)$, and the lower route has $(1/2,0,1/2)$, from equality in the endpoint constraints. For an endpoint, its mount and the middle mount saturate the drift inequality. Orient both representatives toward the setting axis. Their axial components are strictly positive, so equality in the absolute inner-product bound requires parallel transverse components with the same direction. The transverse quadratic ratio $\chi$ is therefore $s^2(1-k^2)(k^2/2)/(1-k^2/2)^2$ or $0$ at an endpoint, and $k^2/4$ or $1/4$ at the middle, for the higher or lower route respectively.

In the rest of the formula evaluate $k,s,z,g$ at their limits. Put $a_e=B'(s^2)$ and $a_m=B'(k^2)$, and define
$$
 P(x,\chi)=\left[2\cos(2z\sqrt{x})+(1-\cos(2z\sqrt{x}))(1/2+\chi)\right]/8 .
$$
For each endpoint and the middle let $d=(P(x,\chi_H)-k^2 P(x,\chi_L))/B'(x)$, using respectively $x=s^2$ and $x=k^2$. Denote the two resulting values by $d_e,d_m$. Both are positive, since $\cos(2z\sqrt{x})>0$ and $1/2+\chi$ belongs to $[1/2,3/4]$.

A pair of finite records at the coherent collision mounts gives separation $O(\epsilon)$. Take minimizing finite record pairs. Compactness, continuity of the cap in $k$, and the uniform expansion force their coherent records to converge to the unique coherent collision, with the squared mounts just computed. The expansion gives an $O(\epsilon)$ difference between the finite and coherent probabilities for each mount. Since the minimizing finite records differ by $O(\epsilon)$, the two coherent probability records also differ by $O(\epsilon)$. The divided differences of $B$ converge to the positive limit derivatives, so the corresponding coherent responses differ by $O(\epsilon)$. Set $q=(S_L-S_H)/\epsilon$ and $v=(x_{L,2}-x_{H,2})/\epsilon$ with the *current* $s$ and $k$. Both $q$ and $v$ are bounded by the coherent response difference estimate. The supporting lines imply $v\le g(k)q$ at every scale. The average endpoint difference and the middle difference give, along any convergent subsequence of the normalized differences, the lower bounds $a_e(d_e-q/2)$ and $a_m(d_m-gq)$ for the limiting normalized maximum absolute error. Eliminating $q$ gives a lower bound $a_ea_m(d_m-2gd_e)/(a_e-2a_mg)$.

For attainment let $q_*=(a_e d_e-a_m d_m)/(a_e/2-a_mg)$. Keep the lower route at its current coherent collision mount. Give the higher route two coherent endpoint responses $s(k)^2-\epsilon q_*/2$ and take its middle response to be twice $G(s(k)^2-\epsilon q_*/2)$ at the current cap. Put $\rho=\arcsin\sqrt{s(k)^2-\epsilon q_*/2}$. Take the two endpoint-axis components of the middle mount equal to $\cos(\rho+\delta)$. Its remaining component has square $1-2G(s(k)^2-\epsilon q_*/2)>0$ for small $\epsilon$. In each plane spanned by the middle mount and the corresponding setting axis, move toward that axis from angle $\rho+\delta$ to $\rho$. The two adjacent dot products are then both $\cos\delta$, and the endpoint responses are the required values. Taylor expansion at the current collision and the finite loss formula show that the normalized differences of all three readings tend to the same positive number. Consequently
$$
 \lim\frac{D_N}{N\theta_1^2}
 =\frac{a_ea_m(d_m-2gd_e)}{a_e-2a_mg}.
$$
At the actual limiting waist ratio the [rational interval computation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391388314) bounds this limit strictly between $0.11917151$ and $0.11917152$. At the high-zero scales the preceding gain and angle estimates give $D_N=\Theta(\gamma_\ast^{-2}\log\gamma_\ast)$ at the cap retuned to the finite angle ratio.

## The finite collision cap {#ou-waist-bell-finite-cap}

Keep the limits of the preceding section and write $\delta_c=\delta_3(k)$ at the current angle ratio. Let $\delta_N$ be the smallest adjacent drift cap for which the two finite-packet record sets intersect. With the coefficients of the critical calculation evaluated at the limit, set
$$
 c_H=-2\sin(2\beta),\qquad c_L=2k_0^2,\qquad
 h=g c_L/f-c_H>0,\qquad
 \lambda_*=\frac{d_m-2gd_e}{h}.
$$
Then $\delta_N=\delta_c+\lambda_*\epsilon+o(\epsilon)$, with $\epsilon=N\theta_1^2$. For any fixed $\lambda$, at the cap $\delta=\delta_c+\lambda\epsilon$ the sharp limiting gap is
$$
 \lim\frac{D_N}{\epsilon}=
 \frac{a_ea_m}{a_e-2a_mg}\bigl(d_m-2gd_e-\lambda h\bigr)_+.
$$
The actual limiting waist ratio gives $\lambda_*\simeq0.23853535$ when angles are in radians. [Derivation at the waist](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391388314)

To obtain the lower bound, center both supporting lines at the current coherent collision $(s(k)^2,k^2,s(k)^2)$ and use the functions at the displaced cap. The intercept shifts in the higher lower bound and the lower upper bound are $c_H\lambda\epsilon+o(\epsilon)$ and $c_L\lambda\epsilon+o(\epsilon)$. These are the derivatives of $2G(s^2)$ and $2k^2F(s^2/k^2)$ with respect to $\delta$, with the arguments fixed. A feasible pair at distance $O(\epsilon)$ is constructed below. Thus every minimizing pair approaches the unique coherent collision. The slope changes are $O(\epsilon)$ and multiply endpoint sums tending to zero. The displaced supporting lines consequently give
$$
 v\le g(k)q+h\lambda+o(1),\qquad
 q=(S_L-S_H)/\epsilon,\qquad v=(x_{L,2}-x_{H,2})/\epsilon .
$$
Indeed $\min(0,fS_L+c_L\lambda\epsilon)\le
g(S_L+c_L\lambda\epsilon/f)$, using the current slopes and then taking their limits in the intercept terms. As before, the finite probability differences and the uniform expansion bound the normalized response differences. The affine lower bounds are $a_e(d_e-q/2)$ and $a_m(d_m-gq-h\lambda)$. Eliminating $q$ and using nonnegativity gives the claimed lower bound.

Keep the lower middle mount with squared coordinates $(1/2,0,1/2)$ and take the lower endpoint mounts at angle $\pi/4+\delta$ from their respective setting axes, in the planes through the middle mount. They attain the cap and give the shared endpoint response $x_L=k^2\sin^2(\pi/4+\delta)=s(k)^2-c_L\lambda\epsilon/(2f)+o(\epsilon)$. Give the higher route endpoint response $x_L-\epsilon q_\lambda/2$ at both ends and its smallest middle response, obtained by the two great-circle moves in the preceding section using the displaced cap. With
$$
 q_\lambda=\frac{a_e d_e-a_m(d_m-\lambda h)}{a_e/2-a_mg},
$$
the three normalized probability differences converge to the intersection of the affine lower bounds. This proves the matching upper bound for $\lambda\le\lambda_*$. It also supplies an $O(\epsilon)$ comparison pair at every fixed $\lambda$.

For $\lambda>\lambda_*$, the lower mount just constructed has an exact match. Parametrize symmetric higher mounts by endpoint and middle coherent responses $(x,y)$. Use middle squares $(y/2,1-y,y/2)$ and give both endpoints angle $\arcsin\sqrt{x}$ in the planes through the middle mount. These coordinates are smooth near the critical higher mount. Its two distinct finite probabilities form a map $(B(x),B(y))+R(x,y)$ with $\|R\|_{C^1}=O(\epsilon)$ there. In the logarithm expansion the skew term $N\theta_1 A$ and its first derivatives are bounded by the bounded calibration $Nm\theta_1$. The remaining logarithm multiplied by $N$ is $O(\epsilon)$ in $C^1$, so smoothness of the matrix exponential gives this estimate. The endpoint probabilities agree because the trace formula is symmetric in the two transverse squares.

For the fixed lower probability pair $p_L$, solve the match by applying $(B^{-1},B^{-1})$ to $p_L-R(x,y)$. The derivatives of $B$ are bounded away from zero in this neighborhood, so the resulting map is a contraction on a sufficiently large $O(\epsilon)$ ball about $(x_L,k^2)$. Its fixed point has $x=x_L-\epsilon d_e+o(\epsilon)$ and $y=k^2-\epsilon d_m+o(\epsilon)$. In this neighborhood the angle from the middle mount to either endpoint setting axis exceeds the corresponding endpoint angle, so the drift cap is equivalent to $y\ge2G(x)$ at the displaced cap. The slack at the fixed point is
$$
 y-2G(x)=h(\lambda-\lambda_*)\epsilon+o(\epsilon)>0 .
$$
Thus all three probabilities match at an allowed pair of mounts. Compactness makes the first collision cap attained, and monotonicity of the mount sets with respect to $\delta$ squeezes it between any two fixed offsets on opposite sides of $\lambda_*$. At the nominal offset $\lambda=\lambda_*$ the normalized gap tends to zero.
