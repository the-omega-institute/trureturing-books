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
