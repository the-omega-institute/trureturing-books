# G.1 Endpoints and Hopf Observations of Isotropic Arc Pairs

After traversing a pair of arcs on the unit three-sphere, an observer can record the endpoint spinor or its projection onto the Hopf sphere for a fixed axis. This section studies how leg length and pair count affect recovery of the turn distribution from each record. The clock experiments use the characteristic function $F$, cusp coefficient $A$ and four-center law of the [Poisson preparation and its short-delay expansion](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp).

## Orthogonal Turns and Continued Paths {#ou-isotropic-continuations}

Is there an observer-independent preparation in which one orthogonal hop and a two-hop right turn have the same entire endpoint distribution? In the round spinor sphere $S^3\subset\mathbb R^4$, choose the one-hop endpoint uniformly on the unit sphere perpendicular to the start $x$. For the two-hop route draw the intermediate point $u$ in the same way, then draw $v$ uniformly on the unit circle perpendicular to both $x$ and $u$. The incoming and outgoing tangents at $u$ are $-x$ and $v$, hence the turn is orthogonal. Its endpoint $v$ is perpendicular to $x$ and its distribution is invariant under every rotation fixing $x$. The unique rotation-invariant probability on that perpendicular sphere is uniform. Thus every endpoint observable has the same law on the two routes, including a fixed-frame Hopf readout. If a fresh hop from $u$ is instead drawn on its whole perpendicular sphere, $x\cdot v$ is uniform on $[-1,1]$. Requiring the turn itself to be orthogonal is essential to the equality in this experiment.

**Three orthogonal continuations with one input axis (model calculation).** Take a direct route and a route with a right turn whose endpoints are separated by an acute angle. In the static spacetime model with adjustable speeds, match the endpoints, coordinate elapsed time, and proper time. Left-translate their common endpoint to the unit spinor and write $[n]$ for the unoriented incoming tangent line. On each copy of a history, use the same unknown basis in $n^\perp$ to set a relative azimuth, then continue along the resulting direction $e$ for a quarter of a great circle. For a fixed oriented Hopf input axis $i$, the three-component report is $h=e i\bar e=2(e\cdot i)e-i$. Every direction perpendicular to $i$ reports $-i$. For an acute separation $\beta$ between two settings, choose a common first direction $k$ and write $i=tk+su$, with $u\perp k$, $t,s>0$, and $t\cot\beta/s=3/5$. With $j$ a unit vector perpendicular to $k,u$, put $f_\pm=(3u\pm4j)/5$. The routes can have distinct continuation planes $\operatorname{span}(k,f_\pm)$. Their second directions $\cos\beta\,k-\sin\beta\,f_\pm$ both report $-i$. With $\beta=\pi/2$, taking $k=i$ also gives the common report $(i,-i)$ on distinct planes.

Use three relative line angles $0,\pi/3,2\pi/3$. Their mean is $M=-(i\cdot n)n$ and their centered second moment is $S=(1-\|M\|^2)(I-P_n)/2$, where $P_n=nn^{\mathsf T}$. As the continuation direction moves around its circle, the component of $h$ in $n^\perp$ rotates through twice its azimuth. It follows that $P_n=MM^{\mathsf T}-2S+(1-\|M\|^2)I$, even when the entire continuation circle reports $-i$. Three settings are necessary for a uniform guarantee with preset relative angles. The recovered class identifies opposite incoming directions and prior histories with the same incoming line and clock reports. Measuring spatial length would distinguish the direct and bent routes immediately.

With RMS chord error across the three reports, the closest reports from lines $[n],[m]$ with unknown azimuths have squared distance between $1-d$ and $2(1-d^2)$, where $d=|n\cdot m|$. Equally spaced samples separate the constant term and the two double-angle coefficients orthogonally. The projection between the two planes has singular values $1,d$, so aligning the common axis and the remaining axes maximizes the harmonic cross term. Two lines perpendicular to $i$ attain the lower bound. Taking one line along $i$ attains the upper bound. For the first configuration with $d=3/5$, two orthogonal settings give identical reports, while the three equally spaced settings give distance $\sqrt{2/5}$. Closed error balls of radius strictly below $1/\sqrt{10}$ guarantee separation. This experiment uses a common calibrated axis and three reproducible relative azimuths.

The equality is sensitive to how the next step is specified. Keep the rule that every new quarter arc must meet the preceding one at a right angle, and compare histories with the same final point $v$. After $x\to v$, the next point $w$ must be perpendicular to $x,v$, so $(x\cdot w)^2=0$. After $x\to u\to v$, draw $w$ on the circle perpendicular to $u,v$. Its plane contains $x$, and the mean of $(x\cdot w)^2$ is $1/2$. For histories carrying the same $v$, the line through the previous point is exactly the additional information needed for every continuation of this rule. The line and $v$ determine the next circle and all subsequent transitions. Conversely, the support of the next endpoint identifies that circle's plane and thereby the previous line inside $v^\perp$. The round metric and the uniform, direction-dependent sampling rule are the model inputs.

**Reading the same quarter arc with a fixed input axis (hand derivation).** Fix a common endpoint, both clocks and an oriented frame. Move the endpoint to $1$ by a common left translation. Given the unoriented incoming line $[n]$, draw a unit direction $e$ uniformly from its perpendicular circle and continue to the pure imaginary spinor $e$. Keep the input axis $i$ fixed and record all three coordinates of the rotated vector $h=ei\bar e=2(e\cdot i)e-i$. For $h\ne-i$ the direction line is $[e]=[h+i]$. Every equatorial direction $e\cdot i=0$ gives $-i$. A different sampling circle meets the equator at two points, so the probability mass at $-i$ comes entirely from $[n]=[i]$. Redistribute this mass uniformly along the equator and recover each remaining line as $[h+i]$ to obtain the full direction law.

To recover the law of incoming lines in a mixed preparation, lift each line to two equally weighted antipodes. Averaging a degree-$\ell$ spherical harmonic about $n$ gives its value at $n$ times $P_\ell(0)$ on the perpendicular circle, with $P_\ell(1)=1$. Every even factor $P_{2k}(0)=(-1)^k\binom{2k}{k}/4^k$ is nonzero, so the even harmonic moments determine the incoming line law. The full continuation endpoint and the three-coordinate readout with a fixed input axis thus induce the same equivalence relation. Take $i\to1$ as the direct route and $i\to j\to1$ and $i\to k\to1$ as the two broken routes. Set the radius and light speed to $1$ and the coordinate duration to $8$. For length $L$, wait for $8-m$ and then travel at constant speed for $m=(L^2+1)/2$. Each route has proper duration $7$. The axial laws of the broken routes agree. On either broken route $h$ is uniform on a great circle, $h_j=0$ or $h_k=0$, since doubling a uniform direction angle gives a uniform angle on the output circle. The single population reading $\mathbb E(h_j^2-h_k^2)$ in the calibrated frame gives $0,-1/2,1/2$.

Suppose $n$ further turns go unrecorded. Can the last endpoint still reveal which history preceded them? Write $V_0=v$ for the common endpoint, $x$ for the original start, and set $Z_n=(x\cdot V_n)^2$. The plane of the next sampling circle is perpendicular to the two most recent endpoints. Projecting $x$ onto it leaves squared length $1-Z_{n-1}-Z_n$. A uniform direction on the circle reads half this value in conditional expectation. The two-hop mean minus the one-hop mean therefore obeys $\delta_0=0$, $\delta_1=1/2$, and $\delta_{n+1}=-(\delta_n+\delta_{n-1})/2$. Clearing the denominator gives integers $k_n=2^n\delta_n$ with $k_{n+1}=-k_n-2k_{n-1}$. Every term from $k_1=1$ onward is odd. Each fixed $n\ge1$ thus leaves a visible difference, even though the two histories initially gave the same endpoint law. Apply a common word of bilateral hexagram gates to the original and final spinors and independently choose a uniform coordinate Hopf axis. Let $q=(q_0,q_1,q_2,q_3)$ be the relative unit quaternion of the transformed spinors, so $q_0^2=Z_n$. On axis $j$, the two pure Hopf readout states have fidelity $q_0^2+q_j^2$ and a singlet click has probability $(1-q_0^2-q_j^2)/2$. Averaging over the three axes and using $\sum_{j=1}^3q_j^2=1-q_0^2$ gives $(1-Z_n)/3$, retaining the difference in means. [Derivation and exact checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271791164)

The endpoint equality persists for arbitrarily short orthogonal turns. Choose a first leg of angular length $a$ from $x$ to $u$ with a uniform initial direction. At $u$ take a second leg of length $b$ with a direction uniform on the circle orthogonal to the incoming tangent. For $0<a,b\le\pi/2$, the final point $v$ obeys $x\cdot v=\cos a\cos b=\cos c$. Its rotation-invariant law about $x$ is exactly that of a single uniform leg of length $c$. This comparison requires isotropic preparations of the direct and broken routes.

Pair the two routes in a single preparation and start the direct arc along the initial direction $n$ of the first leg. The direct endpoint then calibrates a projection axis. In relative quaternion coordinates at the start, let $m$ be the unit direction selected at the turn. The vector part of the broken endpoint is $\sin a\cos b\,n+\sin b\,m$, with $m\perp n$. Record the common real part $U$ and the length $V$ of the broken endpoint's vector part projected onto the unoriented axis $[n]$. This gives $(U,V)=\cos b\,(\cos a,\sin a)$. The inverse is $a=\operatorname{atan2}(V,U)$ and $b=\arccos\sqrt{U^2+V^2}$ for $b<\pi/2$. For example, take the leg cosines in order to be $12/13,3/5$. Swapping the legs keeps $U=36/65$ and changes $V$ from $15/65$ to $48/65$. A common rotation preserves both readings. Conversely, one rotation aligns the orthonormal pair formed by the direct direction and the transverse unit vector of the broken endpoint. The two scalars therefore classify the paired endpoints under common rotations at fixed clock readings. With independent endpoint rotations, $U$ alone suffices to align the endpoints. At $b=\pi/2$ the relative endpoints are $n,m$, so even the full pair leaves the first leg angle free.

Write $r=\cos b$ and compare reports in Euclidean norm. Their squared separation is $(r-r')^2+4rr'\sin^2((a-a')/2)$. The two orthogonal local forward gains are $\cos b$ for the first leg and $\sin b$ for the second. The first tends to zero near a right-angle second leg, and the second tends to zero near a short second leg. Fix $a\in[A_0,A_1]$ and $b\in[B_0,B_1]$, with $0<A_0<A_1\le\pi/2$ and $0\le B_0<B_1<\pi/2$. Allow the report to lie in a Euclidean disk of radius $\eta$ about the true reading. The smallest worst-case absolute errors for the two angles are

$$
\min\!\left\{\frac{A_1-A_0}{2},\,\arcsin\!\min\{1,\eta/\cos B_1\}\right\},
\qquad
\frac{\arccos\!\max\{\cos B_1,\cos B_0-2\eta\}-B_0}{2}.
$$

Two preparations can share a report exactly when their readings lie within $2\eta$ of each other. Estimate each angle by the midpoint of the interval spanned by its compatible values. The first extreme occurs with $b=B_1$ in both preparations. The second occurs at a common first leg with the second leg varied from $b=B_0$, since $\sin b$ increases throughout the band. The case $B_0=0$ includes a zero-length second leg by continuity, giving a worst-case error of $\sqrt{\eta}+O(\eta^{3/2})$ for the second leg. If the instrument also records the discarded transverse length $\sin b$, the local forward gain for $b$ is exactly one. The two routes here share terminal clock readings. Intermediate timing, transport, and fixed-axis Hopf readings require separate matching.

A positive zero ordinate can calibrate the second leg through $b=\arctan(2\gamma)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $\rho=1/2+i\gamma$, so the Cayley ratio $(\rho-1)/\rho$ lies on the unit circle, with half its argument equal to $\pi/2-b$. On a known finite positive height band $[G_0,G_1]$, the first leg's local forward gain is at least $1/\sqrt{1+4G_1^2}$. Clipping the second angle to its calibration band gives an inverse gain to the ordinate of at most $(1+4G_1^2)/2$. Using the ordinate to set a preparation angle is an instrument assumption.

The cosine product also gives a finite-precision test. Suppose each rotation control must have rational sine and cosine. Taking leg cosines $140/221$ and $187/205$ gives direct cosine $308/533$, with the three sines $171/221,84/205,435/533$. Equal positive acute legs face an arithmetic obstruction. Put $r=\cos a=\cos b$. A rational direct sine would make both $s=\sqrt{1-r^2}$ and $t=\sin c/\sin a=\sqrt{1+r^2}$ rational. The right triangle with legs $t-s,t+s$ has area $r^2$. Scaling by $1/r$ would give a rational right triangle of area one, contrary to Fermat's right-triangle theorem. The restriction here is on the rotation controls. [Exactly matched rational angles](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273451801)

For two leg cosines equal to $3/5$, the ideal direct cosine is $9/25$. If a rational unit rotation has cosine $C$ of reduced denominator $H$, its error is at least $8/(25H)$. The control $C=5/13$ attains equality. Writing the reduced tangent half-angle as $p/q$ makes $25H|C-9/25|$ equal to $|16q^2-34p^2|$ divided by one or two according to parity. This integer gives a computable gap at every finite height. [Integer bound and infinitely many attaining controls](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273524814)

In the round-sphere model, fix the start $x$, the endpoint $v$, and a common frame. Prepare the original route afresh in each trial, then make one orthogonal continuation of the same known angular length $0<d<\pi/2$ to $w$. Set $k=x\cdot v=\cos c$, $s=\sin c$, and $p=(x-kv)/s$. The continuation displacement $Z=w-\cos d\,v$ has mean zero. If $n$ is the unit tangent from $v$ toward the preceding point, then $Z/\sin d$ is uniform on the unit circle in $v^\perp$ perpendicular to $n$. The second moment in either circle coordinate is $1/2$. Repeated preparations thus sample a population covariance $C=\sigma(I-nn^{\mathsf T})$, with $I$ acting on $v^\perp$ and $\sigma=\sin^2d/2$.

The direct route has $n=p$. For a right turn with first leg angle $a$, the projection of $x$ onto the continuation plane has length $\sin a$, so $r^2=1-(p\cdot n)^2=\sin^2a/s^2$. The mean square of the unnormalized displacement readout $Y=x\cdot Z$ is $\sigma\sin^2a$. At $a=b=d=\epsilon$ it is asymptotic to $\epsilon^4/2$. The mean of $(p\cdot Z)^2$ is then $\sin^2\epsilon/[2(1+\cos^2\epsilon)]\sim\epsilon^2/4$. If the same equal-clock arrival history can be reproduced, full positions also permit a trial-by-trial test without population averaging (`MODEL / ARGUED`). Both copies use angle $d$. Require the true unit directions $E_1,E_2$ to have line angle at least $\alpha\in(0,\pi/2]$ and satisfy $|E_j\cdot n|\le b_0=\sin\beta$ for the route's incoming line $[n]$. Let the two candidate incoming lines meet at acute angle $\theta$, and put $A=\sin(\alpha/2)$, $h=\theta/2$, $\phi=\arcsin\min(1,b_0/A)$. With ambient Euclidean error allowed on each signed position, the sharp common-report radius is $\sin d\,A\sin\max(0,h-\phi)$. One continuation can agree exactly along the intersection of the two direction planes. For two, remove each direction's component along that intersection and concatenate the remainders. The two-column Gram matrix has largest eigenvalue at most $1+\cos\alpha$, so the concatenated norm is at least $\sqrt2 A$, while the concatenated components along the route's incoming line have norm at most $\sqrt2 b_0$. The two ideal subspaces have minimum angle $\theta$, so the actual concatenated vectors are separated by at least $\max(0,\theta-2\phi)$. Thus the larger direction chord is at least $2A\sin\max(0,h-\phi)$. On either side rotate its transverse axis toward the common bisector by $\min(h,\phi)$, and choose the two directions with common intersection coordinate $\cos(\alpha/2)$ and coordinates $\pm A$ along the tilted axis. This attains the distance in both slots. The Euclidean midpoints of the paired positions attain the common-report radius. If $b_0\ge A\sin h$, the true positions can already agree. The position inverse by orthogonal projection has gain $1/\sin d$.

For a fixed broken route with $0<a,b<c<\pi/2$, the right angle gives $k=(x\cdot u)(u\cdot v)$, so $kv+s(p-Cp/\sigma)=(x\cdot u)u$. Normalizing the left side recovers the corner $u$ (hand derivation). The numerator has fixed $v$ component $k$, so even with a noisy reading of $Cp$, the chord error in the recovered corner is at most $s/(k\sigma)$ times the vector error.

Now randomize the broken route between the same endpoints, requiring first leg angles $a\ge a_0$ with $0<a_0<c$. The population variance along $p$ exceeds that of the direct route by at least $\sigma\sin^2a_0/s^2$. Fix the first leg at $a_0$ and mix two opposite transverse azimuths with equal weights. The cross terms of the covariance difference cancel, leaving a positive axial entry and an equally large negative transverse entry. The lower bound is thus the minimum spectral norm gap of the full covariance. For distinguishing these two route classes, the variance in one direction achieves the same worst-case separation.

Opening the shutter only after every second continuation can hide this history even on very short arcs. Alternate leg angles $d,e$, with $0<d<\pi/4$. Let $g,h$ be the broken-minus-direct differences in the mean squared radial projections of the position and incoming tangent. They start at $(0,-\sin^2a)$. The new direction is uniform in the plane perpendicular to both, so the difference for its squared projection is $r=-(g+h)/2$. After a turn of length $d$ the two differences are $g\cos^2d+r\sin^2d$ and $g\sin^2d+r\cos^2d$. Choosing $\tan^2e=2\sin^2d$ returns $g$ to zero after the pair and multiplies $h$ by $\cos(2d)/4$. The single-singlet click rates agree at every even step, while the intermediate steps retain a difference. [Two-step recurrence and the unique angle](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272061996)

Keeping the intermediate and final positions from the same realized trajectory lets the cross term recover the incoming line at second order. This is a calculation within the round-sphere model. Fix the common continuation point $v$ and a calibrated frame, and let $P=tt^{\mathsf T}$ be the projector onto the line of the incoming unit tangent $t\in v^\perp$. Let $X_1,X_2$ be the projections of the two continuation points onto $v^\perp$, and set $s=\sin d$ and $c_e=\cos e$. Then $X_1=sE$ and $X_2=sc_eE+\sin e\,J$, where $E$ is uniform on the unit circle in $t^\perp\cap v^\perp$. Given $E$, the direction $J$ is uniform on the unit circle in $E^\perp\cap v^\perp$. A uniform circle has second moment equal to half its plane projector, and $\mathbb E(J\mid E)=0$. The intermediate second moment therefore has coefficient $-s^2/2$ on $P$, while the final second moment has coefficient zero at the blind setting $\tan^2e=2s^2$.

For each trajectory form $Z=w_1X_1+w_2X_2$ with $w_1^2+w_2^2=1$, and record $M_w=\mathbb E(ZZ^{\mathsf T})$. At the blind setting the cross term $\mathbb E(X_1X_2^{\mathsf T})=(s^2c_e/2)(I-P)$ gives a coefficient of $-s^2(w_1^2+2c_e w_1w_2)/2$ on $P$ in $M_w$. Its absolute value is the forward gain in Frobenius norm for every pair of distinct incoming lines. The eigenvalues of the two-by-two symmetric matrix in the weights give the maximum gain and the weight ratio that attains it.

$$
G=\frac{s^2}{4}\bigl(1+\sqrt{1+4c_e^2}\bigr),
\qquad
\frac{w_2}{w_1}=\frac{2c_e}{1+\sqrt{1+4c_e^2}}.
$$

This gain exceeds $s^2/2$ and stays below $1$. The optimal readout is still a contraction, and inversion has gain $1/G$. If samples from the two times are paired independently, the cross term vanishes and the maximum gain returns to $s^2/2$. For example, $\sin^2d=1/6$ gives $\cos^2e=3/4$, and keeping the pairing raises the maximum gain from $1/12$ to $1/8$. Exact readout recovers the unoriented incoming line in the common calibrated frame. Histories with the same incoming line have the same paired readout even when their incoming directions are opposite.

**An unknown orientation for the second shutter (hand derivation, `ARGUED`).** Keep both signed projections from the same trajectory and fix the calibrated frame of the first shutter. If the second shutter has a fixed unknown rotation $R\in SO(3)$, the cross moment is $C_t=\mathbb E[X_1(RX_2)^{\mathsf T}]=k(I-P_t)R^{\mathsf T}$, where $P_t=tt^{\mathsf T}$ and $k=s^2c_e/2>0$. The left Gram matrix $C_tC_t^{\mathsf T}=k^2(I-P_t)$ determines the unoriented incoming line. If both shutter frames can be rotated independently, the cross moments for all incoming lines lie in a single two-sided orbit.

Let $\theta$ be the smaller angle between two incoming lines. Each candidate can have its own fixed second frame, so the readout distance is $\min_{S\in SO(3)}\|C_t-C_uS\|_{\rm F}$. The two perpendicular planes admit orthonormal frames with one common axis and inner product $\cos\theta$ between the other two axes. Aligning the right coordinates of these frames maximizes the cross-moment inner product at $k^2(1+\cos\theta)$. The readout distance is $2k\sin(\theta/2)$, while $\|P_t-P_u\|_{\rm F}=\sqrt2\sin\theta$. The sharp forward gains range from $k/\sqrt2$ to $k$, with the lower endpoint approached in the limit. The forward map contracts and the worst inverse gain is $\sqrt2/k$.

If the cross-moment report $Y$ has Frobenius error at most $\eta<k/\sqrt2$, use the smallest eigenline of $YY^{\mathsf T}$. Let $\alpha$ be the angle to the true line and choose a left basis in their plane along the estimated line and its perpendicular. The two corresponding true rows are parallel, with lengths $k\sin\alpha,k\cos\alpha$. The reported rows are orthogonal, with lengths $a\le b$. Cauchy's inequality bounds the sum of the two squared row errors below by $k^2+a^2+b^2-2k\sqrt{a^2\sin^2\alpha+b^2\cos^2\alpha}$. Using $a\le b$ and completing the square gives $\eta^2\ge k^2\min(\sin^2\alpha,1/2)$. The error is thus at most $\arcsin(\eta/k)$. Two true lines separated by twice that angle can share a midpoint report after right alignment, so the bound is attained. At the closed-ball threshold $\eta=k/\sqrt2$, the report $Y=k\,\operatorname{diag}(1,1/2,1/2)$ fits every line in the last two coordinates. Take $R=I$ and observe that the matrix difference has eigenvalues $\pm k/2$ in that plane. Every estimated line is perpendicular to at least one candidate, so the worst angular error jumps to $\pi/2$.

The [critical-line statement of classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) supplies labels for these angles. For a nontrivial zero $\rho$ with positive ordinate $\gamma\ge 2$, set $d=\arg((\rho-1)/\rho)=2\arctan(1/(2\gamma))$ and choose $e$ by the blind-setting condition. Then $s^2=16\gamma^2/(4\gamma^2+1)^2$, so the optimal inverse gain for the raw position second moment grows on the order of $\gamma^2$. Higher zero labels correspond to shorter continuations and call for more precise moment measurements.

After the first pair of continuations, the entire second-moment matrix is blind. Fix the common starting point $v$, take a unit vector $t$ along the incoming line, and write $X$ for the projection of the final endpoint onto $v^\perp$. The first direction $E$ is uniform on the unit circle perpendicular to $t$ in $v^\perp$. Position and tangent rotate together on the first leg and continue to span $\operatorname{span}(v,E)$. The second direction $J$ is therefore uniform on the unit circle perpendicular to $E$ in $v^\perp$. This gives $X=A E+B J$, with $A=\sin d\cos e$ and $B=\sin e$. Set $P_t=tt^{\mathsf T}$. The two circle averages give
$$
\mathbb E[XX^{\mathsf T}]
=\frac{2A^2+B^2}{4}I_{v^\perp}+\frac{B^2-2A^2}{4}P_t .
$$
With one continuation, the Frobenius norm of the difference of the matrices is exactly $\sin^2d/2$ times that of the incoming projectors. With two continuations at the blind angle above, $B^2=2A^2$ and this gain drops to zero.

`ARGUED` For a mixture of incoming lines, the blind setting can erase a difference in the entire final position law. Choose a unit analyzer $n\in v^\perp$ and take the two line densities $1\pm P_2(n\cdot t)$ relative to uniform area, where $P_2(z)=(3z^2-1)/2$. The latitude average multiplies this degree-two component by $P_2$ at its latitude. The two successive latitudes are $0$ and $A/\sqrt{A^2+B^2}=1/\sqrt3$, so both preparations have a uniform final direction $X/\|X\|$.

Read the unit tangent $U$ at the final endpoint $V$ and form the projector $Q=VV^{\mathsf T}+UU^{\mathsf T}$. The last arc rotates within its plane, so $Qv=\cos^2d\,v+\cos d\sin d\,E$. This vector recovers $E$ without a midway shutter. An operator norm error at most $\eta$ in $Q$ gives a Euclidean error at most $\eta/(\cos d\sin d)$ in the recovered vector. For the two preparations above, the population means of $P_2(n\cdot E)$ are $-1/10$ and $1/10$. The full plane law recovers any unoriented incoming line law because the first circle average has a nonzero multiplier $P_{2m}(0)=(-1)^m4^{-m}\binom{2m}{m}$ on each even spherical-harmonic degree.

A fourth-degree reading recovers the incoming line (`ARGUED`). Put $r_*^2=A^2+B^2$ and $P_4(z)=(35z^4-30z^2+3)/8$. On the unit probe sphere in $v^\perp$ record $F_t(n)=3r_*^4\mathbb E[P_4(n\cdot X/r_*)]$. Averaging on the two circles contributes factors $P_4(A/r_*)$ and $P_4(0)$ in turn, since the second and fourth cosine moments on a circle are $1/2$ and $3/8$. At the blind angle this gives $F_t(n)=K\,3P_4(n\cdot t)$, with $K=-7r_*^4/48$. In $L^2$ for normalized area, the two unit kernels $3P_4(n\cdot t)$ and $3P_4(n\cdot s)$ have inner product $P_4(t\cdot s)$. The same latitude average followed by polar integration gives this identity. The exact forward gain between distinct incoming lines is therefore
$$
\frac{\|F_t-F_s\|_2}{\|P_t-P_s\|_{\rm F}}
=|K|\sqrt{\frac{5+35(t\cdot s)^2}{8}}.
$$

Perpendicular lines attain the minimum gain $|K|\sqrt{5/8}$, and the limit of coinciding lines gives the supremum $|K|\sqrt5$. The worst secant gain of the inverse is the reciprocal of the minimum forward gain. Uniqueness is at the level of the incoming line, since $t$ and $-t$ give the same reading. In the [static spacetime model with adjustable speeds](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport), two paths can share an arrival event and proper time (`MODEL`). After isotropic continuation from that shared endpoint, the fourth-degree readings still distinguish different incoming lines when compared in the same probe frame. Write an actual nontrivial zero as $\rho=1/2+i\gamma$ by [@thm-ou-ch03-imported-rh]. If its Cayley angle $d=2\arctan(1/(2\gamma))$ sets the first leg, the forward gain for the raw fourth-degree projection scales as $\gamma^{-4}$. Reading the normalized direction $X/r_*$ removes the factor $r_*^4$.

**Mixing two shutter times (hand calculation, ARGUED).** With an unknown incoming line distribution, the second endpoint alone loses the entire degree-two component. Choose one continuation endpoint independently on each run and report just its normalized unoriented axis in $v^\perp$. The projection radius, shutter time and pairing can all be discarded. Let the known probability $p$ of using the first endpoint be independent of the trajectory. The clock reports the shared start of the continuations, or the time after both legs under a common speed schedule. The first axis is $[E]$. The second is $[kE+\sqrt{1-k^2}J]$, where the blind angle gives $k=A/r_*=1/\sqrt3$.

Write $K_z$ for the uniform average on the latitude of inner product $z$. The early reading gives $K_0\mu$ for an incoming axis law $\mu$, and the mixed report gives $(pI+(1-p)K_k)K_0\mu$. The two multiplier factors on an even harmonic are $P_{2j}(0)=(-1)^j\binom{2j}{j}/4^j$ and $p+(1-p)P_{2j}(k)$. In degrees $2,4,6$, the values of $P_\ell(k)$ are $0,-7/18,2/9$. From degree eight onward, the Legendre angle integral is bounded in modulus by the circle average of $(1+2\cos^2\phi)^4/81$, which is $227/648<7/18$. Thus the smallest value in positive even degree is $-7/18$. For $p>7/25$ every multiplier is nonzero. Recovering each harmonic moment determines any probability law of unoriented incoming lines. If the entire frame can rotate together, the corresponding rotation orbit is determined. At $p=7/25$, the densities $1\pm P_4(n\cdot t)/4$ give the same report for any fixed unit axis $n$.

In $L^2$ for normalized area, mixing retains at least $(25p-7)/18$ of the difference between two early readouts and at most its full norm. With equal shutter probabilities, the degree-four component attains the lower bound $11/36$. When the incoming density is limited to even degrees through $2N$, report error can be amplified by at most $36\,4^N/(11\binom{2N}{N})$. For short arcs, the normalized direction must first be resolved. A projected position error of at most $\eta<\sin d$ gives unit-vector error at most $2\eta/\sin d$. Two clock-matched routes with different fixed incoming lines can be distinguished by one degree-two mean along the direct route's incoming axis. If both legs of the broken route have cosine $3/5$, the squared overlap of the incoming directions is $9/34$. Equal shutter probabilities give a broken-minus-direct Legendre mean difference of $75/272$. [Legendre angle integral](https://dlmf.nist.gov/18.10.E5)

Two independently prepared readout pairs on the same realized trajectory can distinguish the routes at the end of the first pair of continuations. For each readout choose an independent uniform coordinate Hopf axis and test the original and final readout qubits for a singlet. With $a=b=d=\varepsilon$, for sufficiently small positive $\varepsilon$ the broken-minus-direct difference in the probability that both tests click is $3\varepsilon^8/16+O(\varepsilon^{10})$. This coefficient depends on how the new direction is selected. For example, use body axes $i,j$ for the broken preparation and $j$ for the direct one, rotating each entire prepared frame uniformly to match the initial endpoint laws. Let one of the eight fair right trigrams of §38.18 conjugate the incoming body axis, selecting the next direction from the four signed perpendicular coordinates. This selector preserves the second-moment recursion above and changes the joint click contrast to $-\varepsilon^8/6+O(\varepsilon^{10})$. The two devices give the same single-click probability at every even step. Two copies from the same trajectory retain a distinction between the direction selectors. [Quaternion calculation for all 64 ordered right-trigram pairs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272171155)

Where does isotropy enter when both routes use the same law for the initial direction? Take two legs of equal angular length $0<a\leq\pi/2$ on the round unit rotor sphere. The endpoint lies at polar angle $c$ from the start, with $\cos c=\cos^2a$. For a direct arc of angle $c$, the radial direction from the start to the endpoint is its initial tangent $n$. On the broken route, a uniformly chosen orthogonal outgoing tangent gives a radial direction $y$ uniform on the circle $n\cdot y=t$, where $t=\cos a/\sqrt{1+\cos^2a}$. Averaging over this circle multiplies a spherical harmonic of degree $\ell$ by the Legendre polynomial $P_\ell(t)$. For every positive degree, $|P_\ell(t)|<1$. Equality of the endpoint laws therefore forces every positive-degree harmonic to have zero mean, which characterizes the uniform area measure. **Paired axes and polar angle.** `MODEL` Each trial retains both unoriented radial axes in a common frame and their shared polar angle $c$. `ARGUED` Their angle under common frame alignment is $\beta=\arccos|n\cdot y|$. The quantity $\beta-\pi/4=\arctan(\tan^2(a/2))$ is half the excess of the equal-leg spherical right triangle and vanishes quadratically for short legs. Combine the readings as $P(a)=(\cos c,\sin c\cos\beta,\sin c\sin\beta)=(\cos^2a,\sin a\cos a,\sin a)$. Expanding the inner product gives $\|P(a)-P(a')\|_2^2=4\sin^2((a-a')/2)(1+\cos a\cos a')$. The forward chordal gain ranges from $1$, attained with a leg angle of $\pi/2$, to a supremum of $\sqrt2$ in the short-leg limit. `MODEL` The instrument may return any $z\in\mathbb R^3$ with $\|z-P(a)\|_2\le\varepsilon$. `ARGUED` The true readings for any two compatible leg angles are at most $2\varepsilon$ apart. The lower secant gain of $1$ therefore bounds their angular diameter by $2E$, where $E=\min(\pi/4,\arcsin(\min(1,\varepsilon)))$. On the closed angle range $[0,\pi/2]$, the midpoint of the smallest and largest compatible angles has worst-case angular error at most $E$ and chordal error at most $2\sin(E/2)$. The true readings for $\pi/2$ and $\pi/2-2E$ can share their Euclidean midpoint, at distance $\sin E\le\varepsilon$ from each. Any estimate for that report incurs angular error at least $E$ for one of the two true angles, with the zero leg understood as a limit. When the legs may have unequal lengths, a second leg of $\pi/2$ fixes the three coordinates at $(0,0,1)$ and erases the first leg. [Derivation of the secant identity and sharp inverse bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7336568468)

**Total-variation inversion of an unoriented shutter (model calculation, ARGUED).** The equality criterion above admits a quantitative form even when the initial direction law has point masses. Let the shutter retain only the unoriented line $[n]$, let $\lambda$ be uniform probability on the real projective plane, and let $K_t$ be the latitude-circle transition above. The direct and broken routes give axis laws $\mu,K_t\mu$. Use the total variation norm of finite signed measures without the factor of one half, and compare at a known common angle and frame.

Prepare the normalized direction from one broken route as the initial direction for a second, independently drawing a new outgoing direction. After two rounds, the signed radial reading is $r=q+(1-q)\cos\phi$, where $q=t^2\in[0,1/2)$ and $\phi$ is uniform around the circle. Its density $k_q(r)=1/[\pi\sqrt{(1-q)^2-(r-q)^2}]$ is supported on $2q-1<r<1$ and vanishes outside. The azimuth about the initial axis stays uniform, and uniform area gives a uniform distribution of $|r|$ on $[0,1]$. Thus the folded reading $s=|r|$ has density $g_q(s)=k_q(s)+k_q(-s)$ relative to uniform area. Where both terms are positive, the density is at least $2/\pi$. Where only the positive branch remains, $s>1-2q$ and the radicand $(1-s)(1+s-2q)$ is at most $2s(1-s)\le1/2$. Thus the two-round output from every initial axis contains a common uniform component of weight at least $\alpha=\sqrt2/\pi$. Taking $q=1/4$ and approaching $s=1/2$ from above shows that this uniform constant is optimal.

On zero-mass signed measures, one transition is contractive and two transitions have norm at most $1-\alpha$ because they share this uniform component. The route residual $D_t=I-K_t$ therefore satisfies

$$
\frac{\alpha}{2}\|\sigma\|_{\mathrm{TV}}\le\|D_t\sigma\|_{\mathrm{TV}}\le2\|\sigma\|_{\mathrm{TV}}.
$$

The lower bound follows from $(I+K_t)D_t=I-K_t^2$, and the upper bound from the triangle inequality. A residual report $R=D_t\mu$ gives the inverse $\mu=\lambda+\sum_{j\ge0}K_t^jR$, since the even iterates decay as powers of $1-\alpha$. A zero-mass error $e$ in the residual produces an inversion error of at most $\sqrt2\pi\|e\|_{\mathrm{TV}}$. The difference of two distinct initial point masses at $t=0$ attains the upper forward residual gain of $2$, since the two projective great-circle laws are mutually singular. Common frame rotations commute with the transition, so both gain bounds still hold for the distance between rotation orbits of the two axis laws, defined by taking the infimum over common-frame alignments. With only the broken-route reading, inversion loses uniqueness at $t=1/\sqrt3$, where the degree-two harmonic multiplier is zero. For a point-mass input, any two distinct calibration angles also give mutually singular latitude laws, so the fixed-angle bound requires separate control of the calibration. Each repetition here requires fresh uniform circle sampling. Starting from a point mass, any fixed number of randomly chosen hexagram gates gives an atomic law, whose total variation distance from continuous uniform probability is $2$.

What can the difference between the two routes recover about their initial direction law if each shutter records only the unoriented endpoint axis $[y]$? Use a common calibrated frame for both shutters. Set $F(y)=(f(y)+f(-y))/2$, where $f$ is a square-integrable initial direction density with respect to normalized area. Measure errors in the root-mean-square norm for uniform probability on the space of unoriented axes. The direct readout is $F$, and the broken-route readout is $K_tF$, where $K_t$ averages over the latitude circle above. Both kernels are equivariant under a common rotation, which changes the frame of both records together.

`ARGUED` Write $D_t=I-K_t$. On mean-zero even functions, the residual obeys

$$
\frac58\|\delta F\|_2\le \|D_t\delta F\|_2\le\frac32\|\delta F\|_2 .
$$

In the root-mean-square norm, the one-step readout is an isometry. The two-step readout retains at most half of a perturbation and can erase it entirely, as it does for a degree-two component when $t=1/\sqrt3$. The residual recovers $F$ with an inverse gain at most $8/5$ in this norm, also for distances minimized over a shared rotation. The gain can be larger for transport measured with the axis distance $d([n],[m])=\arccos|n\cdot m|$ (ARGUED). At the equator $t=0$, add half of $P_4(s)+P_2(s)/24$ to the uniform density, where $s=|n\cdot z|$, $z$ is a fixed unit axis, and $P_j$ denotes a Legendre polynomial. The radial distance is $|\arccos s-\arccos s'|$ and is attained along a common meridian. Integrating the absolute cumulative mass and setting $v=\sqrt{1-s^2}$ gives the transport norm $N(e)=\frac18\int_0^1 v^2|4+4e-7v^2|\,dv$ for $P_4+eP_2$. The equatorial residual multipliers in degrees four and two are $5/8$ and $3/2$, respectively, so the inverse gain on this example is $8N(1/24)/(5N(1/10))\approx1.61023$. The uniform reference is rotation invariant, so the example also holds on the shared-rotation quotient. [Derivation of the mixed-degree transport example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7335013104)

Unoriented axes retain the even spherical harmonics. Put $s=t^2\in[0,1/2]$. Expand $P_2(\sqrt{s})$ in the Bernstein basis on the whole interval and $P_4,P_6,P_8$ on each half. Their coefficients lie in $[-1/2,1/4]$, $[-31/64,3/8]$, $[-5/16,95/256]$ and $[-805/2048,1465/4096]$, respectively. For degrees ten and above, the absolute value of the integrand in the Legendre angular integral is bounded by $[(1+\cos^2\phi)/2]^5$, whose average is $3069/8192<3/8$. Thus every positive even degree has residual multiplier $1-P_\ell(t)$ in $[5/8,3/2]$. At $t=0$, harmonics of degrees four and two attain the two bounds, respectively. [Legendre angular integral](https://dlmf.nist.gov/18.10.E5)

An oriented initial density $1+y_3/4$ and the uniform density yield the same unoriented records. Independent unknown frames can also obscure the even part. At $t=0$, take $h(y)=y_1^2-y_2^2$. The broken route multiplies $h$ by $-1/2$, and a quarter turn around the third axis reverses the sign of $h$. The registered density $1+h/4$ and the density $1+3h/4$ with only the broken-route shutter turned by a quarter turn both produce the residual $3h/8$. Stable recovery of the even part from the residual therefore requires a shared frame or a known relative rotation.

Take the unit vector parts of the eight body-diagonal trigram gates in §38.18 of *Quantum Geometry* as equally likely initial directions. Coordinate sign changes and permutations still make all moments of degrees one through three agree between the two endpoint directions. The fourth-degree reading $S(y)=y_1^4+y_2^4+y_3^4$ detects the turn. The direct route always gives $S=1/3$, while the mean on the broken route exceeds it by $(1-t^2)(1+7t^2)/6$. As the arcs shrink, this gap for normalized directions tends to $3/8$. Applied to the three vector coordinates $z=\sin c\,y$ of the endpoint itself, the same reading gives a gap of $\sin^4a(1+8\cos^2a)/6$, with leading term $3a^4/2$. These two measurements retain different error scales even when the routes are adjusted to have equal coordinate and proper times on the ultrastatic unit sphere. [Spherical averaging, the fourth moment, and matched clocks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7276012146)

**A planar readout of paired endpoints (MODEL / ARGUED).** The individual endpoints can both be uniform under different joint preparations. Fix $0<c<\pi/2$ and ordered leg angles $a,b$ with $\cos a\cos b=\cos c$. The direct and broken routes share the initial direction $n$, and the second leg leaves in direction $m\perp n$. In rotor coordinates relative to the start, the imaginary parts of the endpoints are $\sin c\,n$ and $\sin c\,y$, where $\sin c\,y=\sin a\cos b\,n+\sin b\,m$. The additive logarithmic clock reads $-K\log\cos c$ on both routes, with $K>0$. Let $\theta=\arccos(n\cdot y)$. Under a common $SO(3)$ action on both endpoints, the dot product classifies the pair, as does the normalized difference length $R=\sqrt2\sin(\theta/2)\in[0,1]$. Recover the ordered legs from $\sin b=\sin c\sin\theta$ and $\tan a=\tan c\cos\theta$. The Cayley phase of a known positive Riemann zero with ordinate greater than $1/2$ can calibrate $c$. [@thm-ou-ch03-imported-rh] When the instrument reports both full, signed unit endpoints before projection, its allowed latitude band also sets the inverse error. Write $h=\cos c$ and $r=\sin c$. Choose a closed band containing $c$, and require each reported polar angle to lie in that interval $I$, and measure error by the larger of the two Euclidean chords. If the broken route's initial direction $n$ can differ from the direct route's by at most $\beta$, the angle between the true endpoint directions can range over $[0,\pi]\cap[\theta-\beta,\theta+\beta]$. Two preparations whose intrinsic angles differ by $\Delta$ must therefore have endpoint angles differing by at least $g=\max(0,\Delta-2\beta)$. A report shared by both preparations must incur a directional error of at least $g/4$ in one of the four comparisons. Take the nearest allowed endpoint angles, align their bisectors, and report their midpoint angle. Setting both reported polar angles to the maximizer below attains the lower bound. The least chord error permitting a shared report is $\sqrt{2-2\max_{u\in I}(h\cos u+r\sin u\cos(g/4))}$. For the fixed latitude $I=\{c\}$ it equals $2r\sin(g/8)$. Even exact reports can thus leave an ambiguity of up to $2\beta$, capped by the full range $\pi/2$ of intrinsic angles. The planar readout below uses a shared initial direction. [Sharp constructions with launch tolerance and a reporting band](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7336043111)

**Launch tolerance (hand derivation).** Let the direct arc start along the oriented unit direction $d$, the broken route along $n$, and suppose $\angle(d,n)\le\beta\le\pi/2$. The full endpoints and common clock still give the radial angle $\phi=\angle(d,y)$, while the leg reconstruction uses $\theta=\angle(n,y)$. The spherical triangle inequality gives $|\phi-\theta|\le\beta$. Placing $d,n,y$ on the same great circle realizes every $\phi$ in $[0,\pi]\cap[\theta-\beta,\theta+\beta]$. A positive launch tolerance thus lets distinct leg lengths share an exact report.

Each endpoint may be reported as any point in $\mathbb R^4$, with error measured in the Euclidean chord norm per endpoint. For two intrinsic angles separated by $\Delta$, the intervals of possible readings are a distance $g=\max(0,\Delta-2\beta)$ apart. The pair angle can change only through shifts in the two endpoint directions, so at least one direction must move by $g/2$, with chord distance at least $2\sin c\sin(g/4)$. Give the closest pair angles a common bisector to attain this bound at both endpoints. The Euclidean midpoints give the sharp shared-report radius $\sin c\sin(g/4)$. With closed error balls of radius $\eta$ per endpoint, the largest separation between compatible intrinsic angles is $\min\{\pi/2,2\beta+4\arcsin(\min\{1,\eta/\sin c\})\}$. Taking the midpoint of the extreme compatible angles limits the worst reconstruction error to half this separation, and two preparations with a common report force at least that much error for any estimator. The angle range includes the zero-leg limits. The random planar readout below continues to use $d=n$.

Project both imaginary parts orthogonally onto a fixed plane, then record only the length of their projected difference divided by $\sqrt2\sin c$. Given the legs, rotate the whole pair together by one Haar-uniform rotation. The direction of the difference is uniform on the sphere, and the absolute value $U$ of its normal coordinate is uniform on $[0,1]$. Thus the report is $Y=R\sqrt{1-U^2}$, with $U$ independent of $R$. In a fixed frame a difference along the plane normal reports zero for any $R$. Redrawing the two frames independently yields the same product of uniform marginals for every $R$.

Write $\mu$ for the law of $R$ and $A\mu$ for the law of $Y$. Use Wasserstein distance $W_1$ with absolute difference as the ground distance on both sides. Coupling both inputs with the same $U$ gives $W_1(A\mu,A\nu)\le(\pi/4)W_1(\mu,\nu)$, since $\mathbb E\sqrt{1-U^2}=\pi/4$. Point masses attain the bound. Reading one axis in the plane multiplies the report by the absolute cosine of an independent uniform azimuth, giving a further sharp contraction of $2/\pi$ and a net gain of $1/2$. With $\delta=W_1(A\mu,A\nu)$, the inverse obeys
$$
W_1(\mu,\nu)\le 8\delta^{2/3}.
$$
Extend a $1$-Lipschitz test function constantly beyond the endpoints and average it twice over boxes of width $d$. The resulting $f$ has uniform approximation error at most $d$, with $|f'|\le1$ and $|f''|\le2/d$. Use the report test $g(s)=\frac2\pi\int_0^{\pi/2}[f(s\sin u)+s\sin u\,f'(s\sin u)]\,du$. Conditional on $R>0$, the squared report has density $1/(2R\sqrt{R^2-x})$ at $0<x<R^2$. The two square-root kernels convolve to the constant $\pi$, giving $\mathbb E(g(Y)\mid R)=f(R)$, including at $R=0$ by evaluation. To bound $g'$, split the term containing $f''$ at distance $d$ from the square-root singularity. Integrate directly near the singularity and integrate the monotone weight by parts farther away to obtain $\operatorname{Lip}(g)\le6/\sqrt d$. The input distance is therefore at most $2d+6\delta/\sqrt d$. Taking $d=\delta^{2/3}$, and letting $d$ tend to zero when $\delta=0$, gives the bound and uniqueness for the exact report law.

The exponent $2/3$ is sharp. Divide $[1/4,3/4]$ into periods of length $d=1/(2N)$ and take the two densities $2\pm s_d$ on this interval, zero outside, where $s_d$ takes values $+1,-1,-1,+1$ on the four equal parts of each period. The input CDF difference has one positive and one negative triangle per period, giving $W_1=d/8$. Its primitive vanishes at every period boundary and is bounded by $d^2/8$. Integrating the conditional survival probability $\sqrt{1-y^2/R^2}$ for $R>y$ and integrating by parts gives an $O(d^{3/2})$ contribution near the square-root singularity. Away from it, integration by parts with that primitive gives the same order. This rules out any larger uniform inverse exponent. If each raw endpoint has Euclidean error at most $\varepsilon$, the report law moves by at most $2\varepsilon/(\sqrt2\sin c)$ in $W_1$. The readout uses matched pairs, a calibrated scale, and a uniform difference direction conditional on the legs.

Within the isotropic preparation, is a right turn the unique turning angle that gives the entire one-arc endpoint law? Fix nondegenerate leg angles $a,b$. At $u$ let $e$ be the unit tangent toward the start $x$, let $f$ be the unit outgoing tangent, and put $Z=e\cdot f$. The radial endpoint reading is

$$
x\cdot v=\cos a\cos b+\sin a\sin b\,Z .
$$

For a preparation invariant under rotations fixing $x$, the endpoint therefore has the law of a uniform direct arc of angle $c=\arccos(\cos a\cos b)$ exactly when $Z=0$ almost surely. Necessity uses only the constant radial reading of the direct arc. Sufficiency also uses isotropy to fix the angular distribution on that sphere. Matching the mean alone requires only $\mathbb E Z=0$. Taking $Z=\pm3/5$ with equal probabilities matches the orthogonal mean but gives radial variance $9\sin^2 a\sin^2 b/25$. This uniqueness concerns the turning angle for the specified leg lengths and common preparation symmetry.

Inferring $Z$ from a radial reading with absolute error at most $\eta$ gives an error at most $\eta/(\sin a\sin b)$, and the factor is attained in the interior of the allowed reading interval. When both legs have small angle $\epsilon$, resolving the turning cosine to fixed accuracy requires radial errors on the scale of $\epsilon^2$. The amplification comes from inverting a forward readout whose sensitivity to the turn decreases with the arc lengths.

`ARGUED` Can a single Hopf axis still identify the distribution of turning angles? Fix the start and axis $n$. Put $X=1-(x\cdot v)^2$, with $X=X_0=1-\cos^2 c$ on the direct arc. With $q=\bar x v$, measure $Y=(1-n\cdot(qn\bar q))/2$. Write $q=(x\cdot v)+\sqrt X\,U$. Quaternion multiplication gives $Y=X(1-(U\cdot n)^2)$. Under isotropic preparation, $U$ is uniform on the unit two-sphere at each positive value of $X$. The factor $S$ in parentheses is independent of $X$, with tail probability $\Pr(S>s)=\sqrt{1-s}$ for $0\le s\le1$. Each moment is multiplied by the positive number $\mathbb E S^j$, so the full law of $Y$ determines the law of $X$. If $a+b<\pi/2$, the positive radial coordinate follows from $X$, and both readouts determine the same turning-angle distribution. As $t$ varies along $q=\exp(tn)$, the individual Hopf direction stays fixed while $X=\sin^2t$ varies.

Compare the distributions in the first Wasserstein distance with absolute difference as the ground cost. Let $d=\mathbb E|X-X_0|$ and let $\epsilon$ be the distance between the readout laws of $XS$ and $X_0S$. Using the same random factor $S$ for both preparations gives $\epsilon\le2d/3$, with equality for two fixed radial values. For the inverse estimate, use two test functions with slopes bounded in absolute value by one. The difference of means for $y$ bounds $|\mathbb E(X-X_0)|$ by $3\epsilon/2$. For $(y-X_0)_+$, the direct arc gives mean zero. On the broken route and conditional on $X>X_0$, the mean is $2(X-X_0)^{3/2}/(3\sqrt X)$. Since $X\le1$, Jensen's inequality gives $\mathbb E[(X-X_0)_+]\le(3\epsilon/2)^{2/3}$ and hence

$$
d\le 2(3\epsilon/2)^{2/3}+3\epsilon/2 .
$$

Take $X=X_0\pm h$ with equal probabilities and choose $h>0$ small enough that both values lie in the radial interval allowed by the same two leg lengths. The difference of the two tails changes from negative to positive at $y_*=3X_0(X_0+h)/(3X_0+4h)$. The means agree, so the distance is twice the integral of the tail difference above $y_*$. This gives $\epsilon=4h^{3/2}/(3\sqrt{3X_0+4h})$. For $X_0=1/4$ and $h=1/16$, the radial distance is $1/16$ and the Hopf readout distance is $1/48$. Letting $h$ tend to zero gives the optimal inverse exponent $2/3$ around the fixed direct arc.

When the clock selects the angle, keeping the zero height can change which preparations are distinguishable. Use [@thm-ou-ch03-imported-rh] for the critical-line input and choose one of the first two positive zero heights $\gamma_1,\gamma_2$ with equal probability, independently of the preparation. Use $t\gamma_i$ as the continuation angle. Set the reference component along the incoming tangent to zero. Its longitudinal component $l$ and the two components in the perpendicular plane then lie on a unit two-sphere. Compare the preparation densities $1\pm\epsilon(3l^2-1)/2$ relative to uniform area, with $0<\epsilon\le1$. They give different weight to the longitudinal direction. Put $w_i=\cos^2(t\gamma_i)$ and let $u$ be the inner product of the continued endpoint with the reference. On the latitude at fixed $u$, the mean of $l^2$ over azimuth is $w_i u^2+(1-w_i)(1-u^2)/2$. Thus $u$ has density $1\pm\epsilon(3w_i-1)(3u^2-1)/4$ relative to uniform probability on $[-1,1]$.

Choose $t\approx0.05512084$, the unique delay in $(0.05,0.06)$ for which $(w_1+w_2)/2=1/3$. When the height is erased, $u$ is uniform in both preparations. Prepare any number of readout pairs at the same realized height and endpoint. Each independent singlet test uses a uniformly chosen coordinate Hopf axis and clicks with conditional probability $(1-u^2)/3$. The entire count distribution therefore agrees. With the height recorded, the single-click probability at the first height differs between the plus and minus preparations by $-2\epsilon(3w_1-1)/45\approx-0.02306\epsilon$. [Interval calculation and derivation for the two heights](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272810541)

## Comparing Parallel Transport at Two Bearings {#ou-right-route-variance}

When the two octant routes reach their common endpoint, every axis gives the same position reading. What can a shutter see along the way? The direct great-circle arc runs from $e_1$ to $e_3$, and the broken route passes through $e_2$. Travel at constant speed on each route and let $t$ be the fraction of its own travel time that has elapsed. At equal physical speeds the broken route takes twice as long. Fractional sampling compares positions at equal fractions of those two durations. Each shutter records the signed projection of the position onto one fixed unit axis.

**Hand derivation (ARGUED).** Suppose both routes use the same calibrated axis $n$. At any two shutter times the two position differences have a common unit normal. An observer on that axis sees identical readings. Now take $t=1/4,1/2,3/4$ and form a matrix $M$ whose rows are the direct positions minus the broken positions. Write $c=\cos(\pi/8)$, $s=\sin(\pi/8)$ and $q=1/\sqrt2$. Its rows are $(c-q,-q,s)$, $(q,-1,q)$ and $(s,-q,c-q)$. Its determinant is approximately $-0.066455$, so every common axis distinguishes the routes in at least one reading. The least possible maximum discrepancy over unit axes is $1/\max_{v\in\{-1,1\}^3}\|M^{-1}v\|_2$, since the convex function $\|M^{-1}v\|_2$ attains its maximum on the cube at a vertex. With independent absolute errors on each reading, the closest records can meet at their midpoint. The sharp error radius for guaranteed separation is therefore half this discrepancy, approximately $0.05551085$, with a strict inequality.

On the unit sphere let a right triangle have legs $0<a,b\le\pi/2$. Each route runs at constant speed. With one common signed axis and a shared travel fraction, any four distinct interior shutters distinguish the routes in at least one reading. The three fractions $1/8,3/8,5/8$ can give identical readings for some triangle shapes and axes. With four fixed shutters and shrinking legs, the tolerance for relative shifts of the normalized shutter times is of order $ab$. [Four-shutter rank and timing estimate](appendix-a-native-gate-calibration-and-clocks.md#ou-clock-four-shutter-rank)

Return to the octant paths from $e_1$ to $e_3$, directly or through $e_2$. If each route hypothesis may fit its own unknown unit axis, any three shutter times admit identical records. Form the three-row matrices $D$ from the $(e_1,e_3)$ components of the direct positions and $B$ from the broken positions. We seek $Du=Bv$, where the planar projection of the direct detector satisfies $\|u\|_2\le1$ and the broken detector has $\|v\|_2=1$. If $B$ is singular, use $u=0$ and a unit null vector of $B$. Otherwise $T=B^{-1}D$ satisfies $\|T\|_2\ge1$ because each row of both $D$ and $B$ has norm one. Scale a direction of maximal gain until $\|Tu\|_2=1$. Four shutters at $t=3/8,1/2,5/8,3/4$ do distinguish the routes. For these times the kernel of $[D,-B]$ is a line, and every nonzero vector $(u,v)$ on it has $\|u\|_2/\|v\|_2\approx1.361151>1$. The two compact sets of admissible records are disjoint and hence have positive distance. [Reading matrices and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290617266)

The preceding comparison registers the routes by travel fraction. If the clock can be fitted, even one common detector axis can give identical continuous records. Take $n=(a,0,c)$ with $a>0>c$ and $a^2+c^2=1$. The direct signal is $D(t)=a\cos(\pi t/2)+c\sin(\pi t/2)$. The broken signal $B(t)$ is $a\cos(\pi t)$ on the first half and $c\sin(\pi(t-1/2))$ on the second. Both decrease strictly from $a$ to $c$, so the unique increasing clock $\phi=D^{-1}\circ B$ matches the signals everywhere. Its relative rate tends to zero at both ends. Suppose the fitted clock $\psi$ is absolutely continuous, fixes both endpoints and satisfies $\psi'\ge m>0$ almost everywhere. The least possible maximum discrepancy is $m^2\max(c^2/a,a^2/|c|)/8+O(m^4)$ as $m\downarrow0$. Start at the minimum rate until the clock meets $\phi$, follow $\phi$ through the middle, then finish at the minimum rate. For sufficiently small $m$ this attains the bounds imposed by the two endpoints. The quadratic coefficient is $2/15$ for $(a,c)=(4/5,-3/5)$. [Continuous clock fitting and the rate bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290750049)

`ARGUED` If the detector axis is drawn uniformly by area on the unit sphere, how often can a fitted clock hide the broken path completely? For leg lengths $0<a,b\le\pi/2$, the probability that a strictly increasing, endpoint-preserving direct clock matches the entire signed trace is $(\pi-a-b)/(2\pi)$. For example, $a=b=\pi/4$ gives an exact match on one quarter of the axes. Put the corner at the north pole and its two legs in the $xz$ and $yz$ planes. The signs of the two endpoint derivatives on each leg determine the axes along which the broken trace increases strictly. The direct trace also increases on those axes, so its inverse supplies the matching clock. The increasing axes have solid angles $\pi/2-b$ above $z=0$ and $\pi/2-a$ below it. The decreasing axes contribute the same area. Matching an interior extremum would require equal extremal heights on the two routes, which confines the corresponding axes to quadratic curves of area zero. Now retain two orthonormal position channels simultaneously and fit a common clock for both. Put $m=\min(a,b)$. The infimum over observed planes and strictly increasing clocks of the largest Euclidean discrepancy between the two planar traces lies between $m^2/(6\pi^3)$ and $1-\cos m$. The two leg midpoints and the corner suffice for the lower bound. The upper bound uses a nondecreasing clock that pauses along the shorter leg, then approximates it uniformly by strictly increasing clocks. This gives an infimum. [Single-axis area and two-axis discrepancy under clock fitting](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296902042) For full spatial positions, even a freely adjusted clock leaves a maximum separation at least as large as the spherical altitude from the corner. At constant speed on equal legs, the RMS discrepancy along the endpoint chord is cubic in the leg length. [Full-path spatial distance and RMS discrepancies](appendix-a-native-gate-calibration-and-clocks.md#ou-clock-full-right-arc-error)

`MODEL / ARGUED` If a native gate selects the detector plane, can a single sample at the corner suffice? Fix $M=(0,0,1)$, $A=(\sin a,0,\cos a)$ and $B=(0,\sin b,\cos b)$, with $0<a,b\le\pi/2$. Start with the identity spinor $1$ and apply a six-sign bilateral gate to obtain $q$, and use the detector plane perpendicular to $qi\bar q$ on both routes. Record both signed position coordinates when the broken route reaches $M$. All $64$ addresses give a strictly positive discrepancy even if the direct route may use any time. Each missing direction is a coordinate axis. A unit point with the same projection as $M$ must be $M$ or its reflection in the detector plane. The only possibilities are $M$ and $-M$, both outside the great-circle plane spanned by $A,B$. Compactness of the closed arc gives a positive minimum distance. When the missing direction is vertical, the minimum is exactly $\sin a\sin b/\sin d$, where $d=\arccos(\cos a\cos b)$. For example, when $a=\epsilon,b=2\epsilon$, losing $x$, $y$ or $z$ gives leading errors $\epsilon^2/2$, $2\epsilon^2$ or $2\epsilon/\sqrt5$, respectively. [Native mountings, corner distances and bounded clocks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297761416)

`ARGUED` What if the two shutters open only at the leg midpoints? Take equal legs $a=b=\alpha$ and put $d(x)=2\arcsin(\sin x/\sqrt2)$. The broken-route shutters fire at fractions $1/4,3/4$. Some observation plane lets two direct-arc positions match both projected readings: reflect the great circle through the two midpoints onto the endpoint great circle and project onto the reflection plane. Symmetry centers the matching pair on the direct arc. The fraction of direct travel time between those positions is $g=d(\alpha/2)/d(\alpha)$. Require an absolutely continuous clock with $1/K\le v^\prime\le K$ almost everywhere. Its average slope between the two samples must be $2g$, and on each outside interval it must be $2(1-g)$. Piecewise constant speeds attain the exact threshold $K=\max\{2g,1/[2(1-g)]\}$. In the octant $\alpha=\pi/2$ gives $g=2/3$ and $K=3/2$. For short equal legs the threshold is $1+\alpha^2/16+O(\alpha^4)$. If the shutters also record the corner, both midpoints and the corner lie strictly on the same side of the direct great-circle plane. A match would place each point in that plane or its reflection, so all three would have to lie in the single reflected plane. The corner and the two midpoints are linearly independent. The observation plane and the three ordered direct-arc positions range over a compact set, and the maximum discrepancy varies continuously. Its minimum is therefore positive. [Exact midpoint clock rate and three-sample observation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297545061)

Can the same endpoint and clock reading hide a difference in transport? On the unit two-sphere start at $e_1$ and take an arc of angle $a$ toward $e_2$, then turn toward $e_3$ through angle $b$, with $0<a,b\le\pi/2$. The broken route and the shortest arc have the same endpoint $v=(\cos a\cos b,\sin a\cos b,\sin b)$. Include the endpoint normal in the transported frame and use the two rotations $D,B$ as quaternion preparations for the [conditional gate variances](ch03-s04-poisson-preparations-and-clock-readouts.md). Their relative rotation $D^{-1}B$ is the positive rotation about $e_1$ through the spherical excess $\phi$, with $\tan(\phi/2)=\tan(a/2)\tan(b/2)$. For acute legs the [logarithmic clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport) gives equal readings on the two routes.

`ARGUED` In the frame above, write $c=\cos a$, $k=\cos b$, $p=\sin a$, $q=\sin b$, and $A=1+ck$. The squared-entry tables agree in column one. In row one the two transverse differences have magnitude $p^2q^2$. The magnitudes of the other two off-diagonal differences are $p^2q^2(1-k^2/A^2)$ and $p^2q^2 k^2/A^2$, using $D_{23}=D_{32}=-pkq/A$, $B_{23}=-pq$ and $B_{32}=0$. Equal row norms give the remaining diagonal differences. Thus their maximum entry gap is $h=p^2q^2$. The corresponding entries of $D,B$ have the same sign whenever both are nonzero. Even row and column sign changes cannot increase their Frobenius inner product, so the minimum squared distance over those signs is
$$
8\sin^2(\phi/2)=\frac{4h}{(1+c)(1+k)A}.
$$
The resulting bounds $h/2\le \operatorname{dist}^2\le4h$ are sharp as both legs shrink and at the octant, respectively. For example, $c=k=3/5$ gives $h=256/625$ and $\operatorname{dist}^2=8/17$. When the input and output frames can be adjusted separately, one scale can be hidden entirely. Any three distinct sufficiently high critical-line heights separate the routes. Selecting heights in each high octave whose normalized scales tend to $1/2,5/6,1$ gives a fourth-order lower bound uniform over frames. [Common-frame criterion and bound](appendix-a-arc-body-transport.md#ou-transport-remounted-heights)

Now rotate both routes about $e_1$ while holding the instrument axes fixed. By the bilateral sign classification, the nine variances agree precisely if $B=LDE$ for even diagonal sign matrices $L,E$. Equality in column one requires $Lv=E_{11}v$. When $v_1>0$, a nonidentity $L$ can occur only if one transverse component vanishes. Its axis is that missing coordinate axis, which $D$ fixes, so $D$ commutes with $L$. The relative rotation would have angle zero or $\pi$, which excludes equality. When $v_1=0$ and both transverse entries are nonzero, the additional $L$ is the half-turn about $e_1$. Conjugation by $D$ makes it the half-turn about $v$, and $E$ must be the half-turn about one of the two transverse coordinate axes. On their plane this product is a rotation through twice the endpoint bearing $\beta$ modulo $\pi$. Hence the variances agree exactly when $2\beta=\phi\bmod\pi$, with $\beta$ measured from $e_2$ toward $e_3$. A transverse coordinate endpoint makes $D$ a signed permutation and gives no such equality for $\phi>0$, consistent with this condition.

Repeat the $(1,2)$ variance reading at a second bearing offset $\pi/4$. The two preparations have transverse first rows of equal length $r=\sqrt{1-v_1^2}$ with relative angle $\phi$. Their squared-entry contrast at one bearing is a sine in twice that bearing, with amplitude $r^2\sin\phi$. At compatible gate depth $d\ge2$, taking the second contrast in quadrature gives Euclidean contrast $r^2\sin\phi/(4\cdot2^d)$. More generally the worst-bearing maximum of the two absolute contrasts at offset $\delta$ is that amplitude divided by $4\cdot2^d$, times $\sin(\operatorname{dist}(2\delta,\pi\mathbb Z)/2)$. The minimum occurs midway between the nearest zeros of the two contrast functions. The offset $\pi/4$ therefore gives the optimal uniform closed-error threshold $\eta<r^2\sin\phi/(8\sqrt2\,2^d)$ for these two scalar readings. Applying the comparison to actual zero words uses the stated [six-prime word distribution](ch03-s04-poisson-preparations-and-clock-readouts.md). Applying it to a general minimal circular arc requires a calibrated map from the route to its transport preparation.

**Measuring spherical excess with gate readings.** Take a spherical right triangle with legs $0<a,b\le\pi/2$. Parallel transport the same initial unit tangent vector to the common endpoint, once along the direct arc and once along the broken route. The two transported vectors in the oriented tangent plane there make an angle $E$ satisfying $\tan(E/2)=\tan(a/2)\tan(b/2)$. Prepare the direct tangent and its oriented unit perpendicular as $u=(2,-6,-5,-4)/9$ and $v=(5,6,-2,-4)/9$ in one common frame. Apply six-sign native gates $H_s,H_t$ separately and read the cross-route inner product. If only $0\le E\le\xi<\arctan(1/6)$ is known, this reading still separates equal and unequal addresses. The sharp gap between the possible values is $(\cos\xi-6\sin\xi)/27$.

Across the 4032 distinct-address pairs the first collision angle is $\arctan(1/6)$, attained by ten pairs. For an arbitrary index family the supremum of the readout slopes determines the lower threshold. [Slope formula and attaining gate pairs](appendix-a-native-gate-calibration-and-clocks.md#thm-ou-ch03-angular-collision-threshold)

Prepare the perpendicular as $-v$ on a second measurement, keeping the same address pair, and denote the readings by $D_+,D_-$. Equal addresses give $\cos E$ in both cases. For every unequal pair and $0\le E\le\pi/2$, at least one reading differs from $\cos E$ by at least $5/162$. Without a geometric calibration of $\cos E$, the difference between the readings still detects unequal addresses at $E>0$, with a gap that shrinks with the angle. Alternatively, start with the coordinate tangent pair and sample its native orbit of ordered line pairs uniformly. Reverse the perpendicular at the same frame and address pair, and take the octant as a reference. Suppose the signal and reference use the same joint distribution of frame and ordered address pair and the same detector gain. If the reference mean is positive, the ratio of the mean squared differences gives $M=\sin^2 E$. [Blind angle, two preparations and reference ratio](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293636363)

To retain the orientation of the excess, use the same gate pair, frame and perpendicular sign convention at the signal and at the octant reference. Encode clicks as $\pm1$. Assume their conditional mean is an offset plus a gain times the true inner product, in $[-1,1]$. Each geometry shares its offset across the two signs, and both geometries share a gain that may vary between blocks. In each block let $U$ be half the difference of the two signed signal outcomes. Repeat the reference pair independently to obtain two half-differences $V,V^{\prime}$. With conditionally independent clicks, their conditional means are $L\sin E,L,L$, respectively. The population moments $C=\mathbb E[UV]$ and $W=\mathbb E[VV^{\prime}]>0$ give $C/W=\sin E$ from six binary observations per block. In the fixed-time-ratio inverse below, the direct arc scales as $\sqrt{|C/W|}$ for small arcs. If the two moment estimates each have absolute error at most $\epsilon<W$, the sine error is at most $\epsilon(1+|\sin E|)/(W-\epsilon)$. [Shared gate pair, cross moment and error bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293779380)

Travel both routes on the same sphere at one unknown constant speed, without stops. If the shorter direct arc has angular length $d$, the ratio of the broken and direct travel times is $r=(a+b)/d$. For compatible noiseless readings from this model, this dimensionless ratio and $M$ determine the unordered legs. Put $E=\arcsin\sqrt M$. For $0<E<\pi/2$, the value $z=d/2$ is the unique solution of $\cos(rz)/\cos z=\cos(E/2)-\sin(E/2)$ on $0<z<\pi/(2r)$, since the left side decreases strictly from one to zero. Set $p=\tan(E/2)$ and $q=(1-p)\tan(rz)$. The two roots of $X^2-qX+p=0$ are the half-angle tangents of the legs. For measured inputs, check that both roots are real and lie in $(0,1]$. The endpoint $M=1$ gives the octant $a=b=d=\pi/2$. Small arcs are sensitive to measurement error. At fixed $1<r<\sqrt2$, the inverse has the asymptotic form $d\sim 2M^{1/4}/\sqrt{r^2-1}$ near the origin. At $r=5/4$ the coefficient is $8/3$. [Constant-speed inversion, feasible range and error scale](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293728424)

To determine which leg comes first, measure position along the path. Mark the start $A$ and finish $B$ on the unit sphere and use the same detector to take the time average of $(A-B)\cdot X(t)$ on each route. Its mean on the direct arc is zero, so subtracting that reading also removes a common additive offset. Put $x=\tan(a/2)$ and $y=\tan(b/2)$. On a short arc of length $\ell$ from $U$ to $V$, the integral of the position vector over angular arclength is $\tan(\ell/2)(U+V)$. Integrating the two legs, projecting onto $A-B$ and dividing by $a+b$ gives the broken-route mean $-4xy(x-y)/[(a+b)(1+x^2)(1+y^2)]$. A positive mean puts the shorter leg first, a negative mean puts the longer leg first, and equal legs give zero. For example, half-angle tangents $1/2,1/3$ in that order give $-2/[25(a+b)]$. Reversing the order reverses the sign. [Directed position integral and spherical quadrature](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295046733)

`ARGUED` A single position reading on each route can also distinguish them. Traverse each route at constant speed and open both shutters at the same fraction $0<u<1$ of their respective travel times. Write $X(u)$ for the direct position, $Y(u)$ for the broken-route position, and $N$ for the unit normal to the great-circle plane of the endpoints directed toward the corner. For $0<a,b\le\pi/2$, the displacement $D=Y(u)-X(u)$ lies within $45^\circ$ of $N$, so $N\cdot D\ge\|D\|/\sqrt2$. Tilting the detector axis by $\theta<\pi/4$ from $N$ still gives a broken-minus-direct reading of at least $\|D\|\cos(\theta+\pi/4)$. The octant shows where the boundary comes from. At the corner of $i\to j\to k$, one has $Y=j$, $X=(i+k)/\sqrt2$ and $N=j$. Tipping the axis by $\pi/4$ toward $X$ gives equal readings. If each reading has additive error at most $\eta$, the ordering survives whenever the lower bound exceeds $2\eta$. The difference tends to zero near the common endpoints. [Spherical cone bound and the equality case](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296187202)

**Recovering the squared entries from retained gate words.** In the 64-gate experiment, retain a word only when both its left and right cyclic shifts are zero. At depth $d\ge2$ the ideal retention probability is $p_d^2\ge1/16$, with $p_d=[1+2(-1/2)^d]/3$, because the two shift walks are independent. Each retained word acts on the prepared rotation matrix by even row and column signs. If $X_{ij}$ is the rank-two memory share at entry $(i,j)$, then $X_{ij}=(1+\sigma_{ij}M_{ij})/2$ with $\sigma_{ij}\in\{-1,1\}$. Thus $(X_{ij}-1/2)^2=M_{ij}^2/4$ on every retained record. One can use the same fixed probes at each depth. At the two bearings separated by $\pi/4$, the worst-bearing maximum gap of these two fixed-center readings is $r^2\sin\phi/(4\sqrt2)$. In a single bearing the worst over bearing of the largest of the nine gaps is $v_1\sin^2\phi/4$.

`ARGUED` To obtain the single-bearing minimum, put $u=v_1$, $x=2\beta-\phi$, $A=(1+u)/2$ and $C=(1-u)/2$. Write $Q_\phi$ for the plane rotation through $\phi$ and let $J(\theta)$ be the reflection through angle $\theta/2$ measured from $e_2$. The transverse blocks of $D,B$ are $AI-CJ(2\beta)$ and $AQ_\phi-CJ(x)$. The larger absolute difference of the two squared off-diagonal entries is at least
$$
u\sin^2\phi+2C\sin\phi\bigl(A|\sin x|-C\sin x\cos(x+\phi)\bigr).
$$
For $u>0$ and $\sin x\ne0$ this exceeds $u\sin^2\phi$. For $u=0$, the absolute $(1,2)$ gap is $\sin\phi\,|\sin x|$. At $x=0$ modulo $\pi$ the first row and column gaps vanish, and the transverse gaps all have absolute value $u\sin^2\phi$. This proves the minimum and gives its minimizing bearings.

For the actual-zero word law, write $\Delta$ for its total variation distance from the independent uniform word law and $p=p_d^2$. The retained mass is at least $p-\Delta$. When it is positive the fixed-center identity holds exactly. The ordinary conditional variance under a shared retained word law is $(1-m_{ij}^2)M_{ij}^2/4$, where $m_{ij}$ is the retained mean of $\sigma_{ij}$. The ideal mean of this sign is zero. Conditional total variation is at most $\Delta/p$: for a retained event $F$, test the difference of the two laws against its indicator minus the actual conditional probability of $F$ times the retention indicator. This function has oscillation at most one. Consequently $|m_{ij}|\le\min(1,2\Delta/p)$. The six-prime word estimate gives positive retention and vanishing variance attenuation when $2^d=o(\log T)$. The statistic uses the stated fixed frame and the retained gate labels. The geometric comparison still uses the prescribed round-sphere transport.

## Which transport readings survive a common continuation? {#ou-common-arc-continuation}

Two frames can have identical squared entries when their routes meet, then give different readings after the same additional arc. If the frames share their first column, the squared readings agree after every common loop exactly when the frames coincide or differ by a half-turn about the common final axis. [Tangent-frame derivation and readout experiments for a common continuation](appendix-a-arc-body-transport.md#ou-round-frame-common-continuation)

## Arbitrary tangent holonomy at one fixed route length {#ou-s3-fixed-loop-holonomy}

`ARGUED` Fix a basepoint $x$ in round $S^3$ and a triangle with two equal legs of angular length $0<a<\pi/2$ meeting at a right angle at $x$. Its third leg has length $c=\arccos(\cos^2 a)$, and its spherical excess is $\phi=2\arctan(\tan^2(a/2))$. Allow every orientation of this template at $x$ and free changes of orientation between loops. For any unit tangent vector $n$ at $x$, the intersection of $S^3$ with the ambient hyperplane perpendicular to $n$ is a totally geodesic two-sphere containing $x$. Along this section the constant ambient vector $n$ is parallel. The oriented triangle rotates the tangent plane of the section through the excess $\phi$ by spherical parallel transport. Thus the three-dimensional tangent holonomy can be any rotation of fixed angle $\phi$, with freely chosen axis.

Exactly $\lceil\pi/\phi\rceil$ loops suffice to realize every proper tangent rotation with the same number of loops. To see this, take two loop axes $u,v$. The scalar part of the product of their positive-scalar unit lifts is $\cos^2(\phi/2)-(u\cdot v)\sin^2(\phi/2)$, which ranges from $\cos\phi$ to one. Since $\phi<\pi/2$, two loops give every principal angle from zero to $2\phi$. Rotating both axes together gives every direction of the resulting axis. For $k\geq3$, to reach an angle $\alpha$ at most $\min(k\phi,\pi)$, use the preceding $k-1$ loops to produce angle $|\alpha-\phi|$. Align its axis with the last axis when $\alpha\geq\phi$, and oppose it otherwise. This proves by induction that the attainable angles are exactly $[0,\min(k\phi,\pi)]$ for every $k\geq2$. The upper bound follows from the triangle inequality for angular distance, which also gives the lower bound on the number of loops needed for a half-turn.

For the rational calibration $\cos a=3/5$, the holonomy has cosine $15/17$ and sine $8/17$. Here $\phi<\pi/6$ because $\tan(\phi/2)=1/4<\tan(\pi/12)$. The imaginary part of $(15+8i)^7$ is $-116593352$, so $7\phi>\pi$ while $6\phi<\pi$. Seven loops are sufficient and necessary for this fixed template.

`MODEL` On a static product with spatial radius $R$, traverse all legs using a common positive subluminal speed. The spatial length for $k$ loops is $kR(2a+c)$, and the elapsed time and proper time are the same for every attainable rotation. Identical speed profiles on corresponding legs also give matching times. A separately prescribed additive logarithmic clock with leg reading $-K\log\cos a$ assigns each loop $-4K\log\cos a$, since $\cos c=\cos^2a$. This comparison gives different tangent transports at one common clock reading. In the AXIOM-Ω endpoint-map construction described above, each of these closed routes gives the identity. Applying the zero-$\pi$ S-arc speed law to these paths would require a specified longitudinal calibration.

### Fixed-length realizations with every join right {#ou-s3-all-right-loop-holonomy}

`ARGUED` To impose right angles at the other vertices and at the joins between loops, use the short-arc rectangle with quaternion vertices $1,b,bd,d$, where $b=\exp(ia)$, $d=\exp(j\ell)$ and $0<a,\ell<\pi/2$. This is the [tensor-product rectangle](ch03-s04-s02-four-leg-orthogonal-routes.md) with adjacent overlaps alternating between $p=\cos a$ and $q=\cos\ell$. Both opposite overlaps are $pq$. The inner product of the two incident geodesic tangents at any vertex is zero because the opposite overlap equals the product of its two adjacent overlaps.

In left-trivialized tangent coordinates, transport along a short geodesic with body increment $h$ is conjugation by $h^{-1/2}$, taking the short square root. Indeed, for the unit-speed arc with body generator $u$, parallel transport of an imaginary tangent coordinate $W$ obeys $W'=-u\times W$, so its lift rotates by half the negative arc angle. Put $A=b^{1/2}$ and $B=d^{1/2}$. The four increments are $b,d,d^{-1}b^{-1}d,d^{-1}$. Their lifts compose to
$$
L=B^{-1}ABA^{-1},
\qquad
\Re L=1-2\sin^2(a/2)\sin^2(\ell/2).
$$
Thus the tangent holonomy has principal angle $\phi=4\arcsin(\sin(a/2)\sin(\ell/2))$. For its unit axis $n$, the component along the departure direction $u=i$ has square
$$
\lambda^2=(n\cdot u)^2=
\frac{\cos^2(a/2)\sin^2(\ell/2)}
 {1-\sin^2(a/2)\sin^2(\ell/2)}
 <\frac12.
$$
This follows by taking the $i$ component of $B^{-1}ABA^{-1}$ and dividing its square by $1-(\Re L)^2$.

Use two blocks of $m=\lceil\pi/(2\phi)\rceil$ identical copies per block. Orient both templates so that their departures lie on the same unoriented line. Every arrival is perpendicular to that line, giving a right angle at every join, including closure. Fix the first block. Reorienting the second by rotations that fix $u$ makes the axes' dot product range over $[2\lambda^2-1,1]$. Reorienting it by half-turns about axes perpendicular to $u$ reverses the parallel component and gives the range $[-1,1-2\lambda^2]$. Together these cover $[-1,1]$. The two block rotations have the common angle $m\phi\in[\pi/2,\pi)$. Their quaternion scalar ranges from $\cos(m\phi)$ to one, so the resulting principal angles fill $[0,\pi]$. A common rotation of both blocks places the resulting axis in any direction. The count $2m$ exceeds the angular-distance lower bound $\lceil\pi/\phi\rceil$ by at most one.

For the exact example $p=q=3/5$, the lift is $(23,-4,-4,8)/25$ and $\cos\phi=433/625$. Since $1/2<433/625<1/\sqrt2$, one has $\pi/4<\phi<\pi/3$. Four rectangles are sufficient and necessary for this template. Each realization has total spatial length $4mR(a+\ell)$ at spatial radius $R$. The same subluminal speed on corresponding legs therefore gives the same elapsed time and proper time in the static product model. The orthogonality holds at all corners of the spatial route.

### Tangent holonomy on the native integer square {#ou-s3-native-tangent-square}

`ARGUED` The [native integer square](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-integer-square-observers) gives an exact acute instance. Its spinors are $e^{iv}e^{ju}$ with initial angles $u=v=\theta=\arctan(y/x)$, where $x=n+1$, $y=n$ and $M=x^2+y^2$. Left multiplication by $e^{-i\theta}$ and right multiplication by $e^{-j\theta}$ carry its four endpoints to the rectangle above, with $\cos a=\cos\ell=1-1/M$. The two orders of the native swap words therefore give opposite orientations of a loop whose tangent holonomy angle has magnitude $4\arcsin(1/(2M))$. Its endpoint-additive logarithmic clock cost is $-4K\log(1-1/M)$. The ratio of angle to clock cost is strictly less than $1/(2K)$ and converges to that value as $M$ grows. For $z=1/M$, this follows by comparing the derivatives of $\arcsin(z/2)$ and $-\tfrac12\log(1-z)$, since $\sqrt{1-z^2/4}>1-z$.

Repeating one orientation $\lfloor t/[-4K\log(1-1/M)]\rfloor$ times makes the accumulated signed tangent angle tend to $t/(2K)$ in magnitude at the prescribed log time $t>0$. At fixed physical time and fixed positive spatial speed the number of loops grows only as $\sqrt M$, so the accumulated tangent angle tends to zero. These statements use the short endpoint arc of each native word. The Hopf integral on the same square is the separate connection reading $2a\sin a$.

There is a precise restriction on realizing the continuous reorientation by native actions. Write $q_0=e^{i\theta}e^{j\theta}$. If a bilateral Hurwitz action $q\mapsto lq r^{-1}$ fixes $q_0$, then $l=q_0 r q_0^{-1}$. Put $C=\cos(2\theta)$ and $S=\sin(2\theta)$, both positive. The adjoint action of $q_0$ has columns $(C,S^2,-CS)$, $(0,C,S)$ and $(S,-CS,C^2)$. None is a signed coordinate axis. For a body diagonal with coordinates $\pm1$, the first image coordinate has absolute value $C+S$ or $|C-S|$. The first exceeds one and the second is below one, so it cannot be another body diagonal. Nonreal Hurwitz units have exactly these two possible axis types, and conjugation preserves their real parts. Therefore only the real pair of units remains, giving the identity action. At this base preparation the native actions fixing the base cannot reorient the square.

### Exact reachability at a fixed logarithmic time {#ou-s3-all-right-exact-clock}

`ARGUED` Keep the freedom to orient the all-right rectangles and assign each leg of angle $a$ the logarithmic reading $-K\log\cos a$, with $K>0$. At total time $t>0$, the finite routes with every join right realize exactly the principal angles strictly below $t/(2K)$ if $t\leq2\pi K$. For $t>2\pi K$ they realize all proper tangent rotations. The strict boundary at $t=2\pi K$ excludes a half-turn.

For one rectangle with adjacent overlaps $p,q$, set $z=\sqrt{(1-p)(1-q)}$. One has $pq\leq(1-z)^2$ by arithmetic–geometric mean. Its log time $L=-2K\log(pq)$ therefore obeys $L\geq-4K\log(1-z)$. The holonomy angle $4\arcsin(z/2)$ is strictly below $-2\log(1-z)$ as in the native square calculation. The rotation-distance triangle inequality proves the strict angular budget for every nonempty finite concatenation.

For attainability take $n=2m$ equal-sided rectangles with common adjacent overlap $p_n=\exp[-t/(4Kn)]$. Their total time is exactly $t$. The one-loop angle is $\phi_n=4\arcsin[(1-p_n)/2]$ and $n\phi_n\to t/(2K)$. When $t\leq2\pi K$, the two $m$-copy blocks have angle $m\phi_n<\pi/2$. The shared departure-line construction makes their relative axis dot product arbitrary. Their product then gives every angle up to $n\phi_n$. By increasing $n$, this gives every angle below the strict boundary at finite length.

For $t>2\pi K$ choose a number strictly between $\pi/2$ and $\min(\pi,t/(4K))$. The same departure line allows either sign of a fixed axis because the range of relative axis dot products contains $-1$. In each block use the same signed count, with the parity of $m$, whose effective angle approaches the chosen number as $n$ grows. Such counts are available because their spacing in angle is $2\phi_n$, which tends to zero, and the available maximum $m\phi_n$ tends to $t/(4K)$. For large finite $n$ the two effective angles lie strictly between $\pi/2$ and $\pi$. The quaternion scalar range contains $[0,1]$, so the two blocks give every principal angle from zero to $\pi$. Each arrival stays perpendicular to the shared departure line, including at closure.

For comparison at fixed spatial length in the same model, let $s<2\pi$ be the total angular perimeter of a nonempty route. Balancing the two adjacent angles maximizes the holonomy of one rectangle and gives $H(s)=4\arcsin(\sin^2(s/8))$. Since $H'(s)=\sin(s/8)/\sqrt{1+\sin^2(s/8)}$ is increasing and $H(0)=0$, $H$ is superadditive when the sum is below $2\pi$. The angular-distance bound gives at most $H(s)$ over all such concatenations, attained by a single equal-sided rectangle. At fixed perimeter with every leg shrinking, the angle tends to zero because each rectangle's angle is bounded by a constant times the product of its two leg angles. These optimizations use the prescribed freely reoriented templates and their two respective clocks.

### Exact native clock comparisons and repeated tangent transport {#ou-s3-native-rational-tangent}

`ARGUED` Choose acute lifts of native endpoint preparations $q_j=Q_j/\sqrt{N}$ so the rational quaternions $Q_j$ have common squared norm $N$. For the $j$th short arc set $r_j=\overline{Q_{j-1}}Q_j/N$. Its positive overlap is $p_j=\Re r_j$. The parallel transport lift along the leg is $(1+\overline{r_j})/\sqrt{2(1+p_j)}$. Thus the rational quaternion
$$
P=(1+\overline{r_m})\cdots(1+\overline{r_1})
$$
gives the tangent action $v\mapsto Pv\overline P/|P|^2$ exactly. All positive normalization factors cancel. With fixed $K>0$, two routes have equal leg-additive log readings exactly when their rational products of overlaps agree. Comparing endpoint transport and clock therefore uses only rational computations in the stated common frames.

For the integer square the cosine of its principal holonomy angle is $1-2/M^2+1/(2M^4)$. Here $M\geq5$, so twice this cosine lies strictly between one and two. If $\phi_M/\pi$ were rational, $2\cos\phi_M$ would be a rational sum of roots of unity and hence an integer. This excludes rational multiples of $\pi$. Its powers are therefore dense in the circle of rotations about the square's own tangent axis. At each common positive repeat count the forward and reverse routes have the same log time, while their tangent rotations differ. Equality would require an even positive power of the one-loop holonomy to be the identity.

The density concerns unbounded repeat counts. On a fixed finite native orbit, all positive acute endpoint arc costs have a positive minimum. With bounded log time, removing identity steps leaves finitely many routes and hence finitely many tangent transports. The projective endpoint alone can coincide for all repetitions, while the ordered transport can take infinitely many values as the available log time grows.

### Native right loops with Haar limits at exact clock times {#ou-s3-native-haar-holonomy}

`CERT` A pair of native endpoint loops rounds out the fixed-base comparison. In coordinates divided by $20$, take common base $(16,8,8,4)$ and common last vertex $(8,16,-8,-4)$. The first loop visits $(18,-6,-2,-6)$ and $(6,6,2,-18)$ between them. The second visits $(10,2,10,-14)$ and $(14,-2,-10,-10)$. Each loop then returns to the base. Starting there, the four signed endpoint arcs of the first loop are implemented by address pairs $(91,4290),(14,2002),(7,330),(15,1155)$ in traversal order. The second uses $(1,6006),(22,330),(2,5005),(15,1155)$. The clock and transport use one short arc per full address pair. Multiplying the Hurwitz factors verifies the signed endpoints. The four overlaps are $1/2,11/25,1/2,11/25$, and both opposite overlaps are $11/50$, so each corner is right. The loops have the same last vertex, and either departure has dot product $11/50$ with that vertex. Thus arbitrary concatenations preserve a right angle at every join, including closure. Every loop has log time $L=2K\log(50/11)$ and the same physical length.

`ARGUED` The rational endpoint formula above gives tangent lifts $(43,-13,-19,11)/50$ and $(43,-25,-1,5)/50$. For either rotation twice the principal-angle cosine is $599/625$. It is a rational noninteger, so the two angles are irrational multiples of $\pi$. Their axes are nonparallel. The closure of the group generated by the rotations contains both axis circles. The two corresponding generators and their Lie bracket span the three-dimensional rotation Lie algebra, so the closure is all of $SO(3)$.

At the exact clock time $nL$, choose independently between the two loops with probability one half on each trial. The resulting tangent rotations converge weakly to Haar probability as $n$ grows. For each nontrivial irreducible unitary representation $\rho$ of $SO(3)$, the one-step Fourier matrix is the average of the two represented rotations. If it had a unit-modulus eigenvalue, equality in the triangle inequality would make the two unitaries act by the same scalar on that eigenvector. Its line would be invariant under both generators and their dense group. This is impossible for a nontrivial irreducible representation of $SO(3)$, which has no nontrivial one-dimensional characters. All eigenvalues of the matrix therefore have modulus below one, so its powers vanish. Peter–Weyl approximation gives the weak convergence. In particular, at each sufficiently large common count the finite set of attainable rotations meets every member of any fixed finite open cover. The physical lengths also agree across every fixed count.

Select these loops arithmetically using the [six-prime gate law](ch03-s04-poisson-preparations-and-clock-readouts.md). Use the first sign of each of the $n$ sampled hexagrams to select one loop, then execute its fixed address pairs. The total variation error of the resulting rotation law relative to the ideal $n$-step rotation law is at most the original word error $O((2^n+1)/\log T)$, since this selection is a deterministic function of the word. The same weak Haar limit follows when $n\to\infty$ and $2^n=o(\log T)$. The log clock is exactly $nL$ for every selected route, independently of the word-law error.

### Two-step mixing and the covering radius of equal-clock native loops {#ou-s3-native-holonomy-mixing}

`ARGUED` How close can exactly $n$ loops bring the tangent frame to a prescribed rotation? Use the two native loops of the preceding section, and call their tangent rotations at the common base $g,h$. Each loop follows its four Omega Math address pairs, with one short geodesic between the endpoints of each full pair. Every concatenation of $n$ loops has $4n$ legs and right angles at all joins. All these routes have the same spatial length and the same exact log time $nL$, where $L=2K\log(50/11)$. The preceding weak Haar limit treats fixed target neighborhoods. For targets whose radius shrinks with $n$, consider how two successive choices change the rotation axis. [Addresses and tangent lifts of the two loops](#ou-s3-native-haar-holonomy)

Give $G=SO(3)$ its Haar probability $m$. Write $U_s f(x)=f(xs)$, set $P=(U_g+U_h)/2$, and use $\|\cdot\|_0$ for the operator norm on the mean-zero space $L^2_0(G,m)$. Use the same letters for rotations and their chosen unit quaternion lifts. Put $a=g^{-1}h$ and $b=g^{-1}ag$. Conjugating the lift of $g$ and multiplying in Hamilton's convention gives

$$
\begin{aligned}
a &= (43,13,19,-11)(43,-25,-1,5)/2500 \\
  &= (562,-108,246,51)/625, \\
b &= (43,13,19,-11)\,a\,(43,-13,-19,11)/2500 \\
  &= (14050,2571,4428,4530)/15625.
\end{aligned}
$$

The vector parts give axis directions $A=(-36,82,17)$ and $B=(857,1476,1510)$. The one-step average factors as $P=U_g(I+U_a)/2$. For example, $f(x)=\langle xA,A\rangle$ is nonzero. The Haar average of $xA$ vanishes, so $f$ has mean zero. Since $aA=A$, we have $U_af=f$ and hence $\|Pf\|_2=\|f\|_2$. An average of two unitaries is a contraction, so $\|P\|_0=1$.

Both lifts have trace $2\Re a=1124/625$. A finite-order lift has trace equal to a sum of two roots of unity, which must be an integer if rational. Thus both rotations have infinite order, and the closure of the powers of each contains its entire axis circle. The cosine between the axes is $662/1187$, so the two axis vectors and their cross product span three dimensions. The corresponding infinitesimal rotations and their Lie bracket span $\mathfrak{so}(3)$. Hence $a,b$ generate a dense subgroup of $G$.

Let $\mu=(\delta_g+\delta_h)/2$ and $\eta=\mu^{*2}$, and let $\check\eta$ be the law of the inverse. The two-step products include $g^2,gh,hg,h^2$. Since $(g^2)^{-1}(gh)=a$ and $(g^2)^{-1}(hg)=b$, the symmetric probability $\nu=\check\eta*\eta$ has $a,b$ and their inverses in its support. Its support therefore generates a dense subgroup. Each support element has a rational unit quaternion lift, so conjugation has rational matrix entries in the imaginary basis $i,j,k$. These are the adjoint matrices in the corresponding basis of $\mathfrak{so}(3)$.

::: remark
The spectral gap theorem of Benoist and de Saxcé applies to connected compact simple Lie groups. Here the measure $\nu$ is symmetric, its support generates a dense subgroup, and the adjoint matrices of its support elements have algebraic entries in a common basis. Theorem 1.2 gives the almost Diophantine property from algebraicity and density. The symmetric case of Theorem 1.1 then gives a spectral gap, so the averaging operator has spectral radius strictly below one on $L^2_0$. Literature result, not formalized in this book. Y. Benoist and N. de Saxcé, *A spectral gap theorem in simple Lie groups*, *Inventiones Mathematicae* **205** (2016), 337–361, Theorems 1.1–1.2. [10.1007/s00222-015-0636-2](https://doi.org/10.1007/s00222-015-0636-2)
:::

The averaging operator of $\nu$ is the positive self-adjoint operator $(P^2)^*P^2$, so its norm is its spectral radius. Thus $q=\|P^2\|_0<1$ and $\|P^n\|_0\le s_n=q^{\lfloor n/2\rfloor}$. The same $q$ works in every nontrivial irreducible representation. Also $q>0$. Take a continuous function equal to one on the finite two-step support with Haar mean less than one. After subtracting its mean and applying $P^2$, the value at the identity is still positive. The inverses enter only in comparing the transports along two forward paths.

Measure the approximation error by the bi-invariant rotation-angle distance $d([u],[w])=2\arccos|\langle u,w\rangle|$ for unit quaternion lifts $u,w$. Write $B(x,r)$ for the open ball. A ball of radius $r$ lifts to two antipodal caps of angular radius $r/2$ on the unit three-sphere. The radial factor $\sin^2 t$ of spherical volume gives

$$
\begin{aligned}
V(r)=m(B(x,r))&=\frac{4}{\pi}\int_0^{r/2}\sin^2 t\,dt\\
&=\frac{r-\sin r}{\pi}\sim\frac{r^3}{6\pi}.
\end{aligned}
$$

The equalities hold for $0\le r\le\pi$, with the asymptotic taken as $r\downarrow0$. Given a target radius $0<R\le\pi$, take $r=R/2$ and $v=V(r)$. Start uniformly in $B(e,r)$ with Haar density $k=\mathbf{1}_{B(e,r)}/v$. After $n$ independent fair loop choices the density $p=(P^n)^*k$ satisfies $\|p-1\|_2\le s_n\sqrt{1/v-1}$. To bound the mass in $B(x,r)$, pair $p-1$ with $\mathbf{1}_{B(x,r)}-v$, whose norm is $\sqrt{v(1-v)}$. The resulting ball probability is at least $v-s_n(1-v)$. Perturbing the start moved the final rotation by less than $r$. The triangle inequality therefore gives the following bound for the unperturbed product to enter the target ball $B(x,R)$.

$$
\mu^{*n}(B(x,R))\ge\Delta_n(R),\qquad
\Delta_n(R)=v-s_n(1-v).
$$

`MODEL` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Draw one positive ordinate $0<\gamma\le T$ of a nontrivial zero, weighting each occurrence equally with analytic multiplicity. Use this same $\gamma$ throughout the word. At step $0\le j<n$ of the six-prime gate word use its first bit. With $x_2=\gamma\log 2/(2\pi)\bmod 1$, a reading $\cos(2\pi 2^j x_2)\ge0$ selects $g$, and a negative reading selects $h$. Of the $64$ equiprobable hexagrams, $32$ select each loop, so an ideal word of independent hexagrams gives independent fair choices. If the loops are selected in order $s_1,\ldots,s_n$, their tangent rotation is $s_n\cdots s_1$. Reversing an ideal word preserves its law, so the ideal product law is $\mu^{*n}$. Denote the sampled product law by $\lambda_{n,T}$. Taking bits and composing are deterministic functions of the whole word. Total variation, defined by $d_{\mathrm{TV}}(\sigma,\tau)=\sup_E|\sigma(E)-\tau(E)|$, contracts under this map, giving $d_{\mathrm{TV}}(\lambda_{n,T},\mu^{*n})\le\varepsilon_{n,T}=C_{\mathrm{RH}}(2^n+1)/\log T$ in the range of the word law. [Six-prime gate-word law](ch03-s04-poisson-preparations-and-clock-readouts.md)

Each target ball thus has sampled probability at least $\Delta_n(R)-\varepsilon_{n,T}$. If $\Delta_n(R)>0$ and the height satisfies the inequality below, then for every target there is at least one eligible zero whose route enters its ball at exact time $nL$.

$$
\log T>\frac{C_{\mathrm{RH}}(2^n+1)}{\Delta_n(R)}.
$$

Write $S_n$ for all length-$n$ forward products and $S_{n,T}=\operatorname{supp}\lambda_{n,T}\subseteq S_n$. Define the covering radius by $\rho(S)=\sup_{x\in G}\min_{y\in S}d(x,y)$. The ball bound is positive whenever $v>(s_n+\varepsilon_{n,T})/(1+s_n)$. Using the cubic asymptotic for $V(r)$ at zero gives, for sufficiently small errors,

$$
\begin{aligned}
\rho(S_n)&=O(s_n^{1/3}),\\
\rho(S_{n,T})&=O((s_n+\varepsilon_{n,T})^{1/3}).
\end{aligned}
$$

The first bound gives an unconditional exponentially fine cover by all native words of length $n$. The Hausdorff distance between the two sets, compared at the same clock reading and spatial length, is at most $\rho(S_{n,T})$. At even depth $n$, put $\beta=-(\log q)/2$, so $s_n=e^{-\beta n}$. To balance this term against $2^n/\log T$, take the nearest even integer to $(\log\log T)/(\beta+\log 2)$. The resulting sampled covering radius is $O((\log T)^{-\beta/[3(\beta+\log 2)]})$. Numerical radii and heights require a certified upper bound on $q$ below one, a uniform $C_{\mathrm{RH}}$ and a height from which the word law holds.

At every finite $n$ each unsmoothed law has at most $2^n$ atoms. Their support has Haar measure zero, so their total variation distance from Haar is always one. The preceding weak convergence holds for the ideal words as $n\to\infty$, and for the sampled words if also $\varepsilon_{n,T}\to0$. At fixed smoothing radius $0<r\le\pi$, the density estimate above gives exponential $L^2$ convergence for the ideal law. After the same smoothing the sampled law is within $\varepsilon_{n,T}+(s_n/2)\sqrt{1/V(r)-1}$ of Haar in total variation.

The cover describes rotations of the tangent frame at the common base. The AXIOM-Ω endpoint maps satisfy $T_{yz}T_{xy}=T_{xz}$ and compose to the identity on every closed route. Using this cover to compare a physical zero-$\pi$ S-arc with routes having one or two right turns requires a map from each route to a native path and a justification of how the map calibrates position along the arc, transport and the clock reading.

### One- and Two-Choice Equivalence in a Common Frame {#ou-s3-common-frame-one-two-equivalence}

`ARGUED` Take the equal-clock loops with a common endpoint and transport rotations $g,h$. Use the convention that a choice word $w$ sends the common initial frame $X$ to $Xw$. Put $d=g^{-1}h$ and $e=g^{-1}dg$. The quaternion calculation above shows their infinite order and distinct axis lines. Their powers are dense in their respective axis circles, and the two circles generate a dense subgroup of $SO(3)$.

For a continuous readout $F$, the equality $F(Xg)=F(Xh)$ for every $X$ is equivalent to $F(Yd)=F(Y)$ for every $Y$. Let $u$ be a unit vector along the axis of $d$. Continuity extends right invariance to the full circle fixing $u$, so these readouts are precisely the continuous functions on $S^2$ pulled back by $Y\mapsto Yu$. Requiring all four two-letter readings to agree for every common $X$ lets us compare with $g^2$. This gives invariance of $F$ under the relative rotations $(g^2)^{-1}gh=d$ and $(g^2)^{-1}hg=e$. Continuity and density then force $F$ to be constant.

Write $P=(R_g+R_h)/2$ for fair right averaging and let $F_0=F-\int F$ and $q=\|P^2\|_{L^2_0}<1$. Draw independent fair two-letter words $w,w'$ with a common independent Haar frame $X$, and let $E_2$ be the root mean square of the readout difference. Each right translation preserves the Haar norm, so the Hilbert-space variance identity gives

$$
E_2^2/2=\|F_0\|_2^2-\|P^2F_0\|_2^2,\qquad
\|F_0\|_2\le\frac{E_2}{\sqrt{2(1-q^2)}}.
$$

A uniform estimate of this kind fails at one choice. Take $u$ as the third axis, fix a unit vector $v$, and for $k\ge1$ normalize the real part of $\bigl((Y^{\mathsf T}v)_1+i(Y^{\mathsf T}v)_2\bigr)^k$ to have $L^2$ norm $1$. Averaging over the axis circle kills both weights $\pm k$, so its distance from the one-choice invariant subspace is $1$. If $d$ has rotation angle $\alpha$, orthogonality of the two weights gives one-choice $L^2$ defect $|1-e^{ik\alpha}|$. Since the angle is irrational in units of a full turn, this defect tends to zero along a subsequence.

For each selection, draw one positive ordinate through height $T$ with equal weight per analytic multiplicity. Use the first bits of the six-prime gates to select the two-letter word. Its law $p$ has total variation at most $\Delta=O(5/\log T)$ from the fair law $p_0$. If $\Delta<1/4$, put $\kappa=1-4\Delta$, so every word has probability at least $\kappa/4$. For two independent selections at a common independent Haar frame, the actual root mean square defect $E_{2,T}$ satisfies $E_{2,T}\ge\kappa E_2$, since each word pair has at least $\kappa^2$ times its fair probability. Decomposing $p$ into its fair component of weight $\kappa$ and the remaining law gives a sharper estimate. The mixture variance is at least $\kappa$ times the fair variance, so

$$
\|F_0\|_2\le\frac{E_{2,T}}{\sqrt{2\kappa(1-q^2)}}.
$$

`ARGUED` For a readout that already passes the one-choice test, the axis geometry of the native loops gives the optimal constant for the two-choice test. Write $F(X)=f(Xu)$ and let $f_\ell$ be the degree-$\ell$ spherical harmonic part of $f$, with sphere area normalized to a probability measure. In a shared Haar frame, the four two-letter words give just two readouts. The words $g^2,gh$ give $F(Xg^2)$, and $hg,h^2$ give $F(Xg^2e)$. Let $r=\Pr(w\in\{g^2,gh\})$, the probability that the leftmost factor of the written product is $g$. Draw the two words independently of each other and of the common Haar frame. The root mean square readout difference $E_{2,r}$ satisfies

$$
E_{2,r}^2
=2r(1-r)\|F-R_eF\|_2^2
=4r(1-r)\sum_{\ell\ge1}(1-P_\ell(t))\|f_\ell\|_2^2,
\qquad t=u\cdot eu .
$$

Here $P_\ell$ is the Legendre polynomial normalized by $P_\ell(1)=1$. Conditional on $Xu=y$, the vector $Xeu$ is uniform on the latitude circle with dot product $t$ against $y$. This averaging commutes with rotations, so it acts by a scalar in each spherical harmonic degree. Evaluate it at $y$ on the zonal harmonic $z\mapsto P_\ell(y\cdot z)$ to find the scalar $P_\ell(t)$. Expanding $\|F-R_eF\|_2^2$ gives the formula.

Let $M(t)=\max_{\ell\in\{1,2,3,4,5,7,8\}}P_\ell(t)$. These seven polynomials give the maximum over all positive degrees on $[-1,1]$. Even moments in the integral representation bound the high degrees, and rational Bernstein coefficients compare the remaining polynomials. Each listed degree uniquely attains the maximum at some rational axis dot product. For $-1<t<1$ and $0<r<1$, the sharp bound is

$$
\left\|F-\int F\right\|_2\le
\frac{E_{2,r}}{\sqrt{4r(1-r)(1-M(t))}} .
$$

Any nonzero spherical harmonic of a maximizing degree attains equality. At $t=1$ every readout survives the comparison. At $t=-1$ the even degrees survive. The two relative axes of the native loops have cosine $662/1187$, and the angle of $e$ has cosine $2(562/625)^2-1$. This gives $t=13654421/18546875>1/3$. On $[1/3,1]$ we have $M(t)=t$, giving the sharp linear-readout bound for this loop pair. [Proof and rational replay for all axis angles](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7319589845)

If the readout retains only the unoriented axis $[Xu]\in\mathbb{RP}^2$, then $f$ is even. The sharp denominator uses $M_{\rm ev}(|t|)=\max_{\ell\in\{2,4,6,8,10,14\}}P_\ell(|t|)$ in place of $M(t)$. Each of these degrees is the unique maximizer at some rational dot product. Even moments of the integral and rational Bernstein coefficients cover the remaining even degrees. At $t=1/2$, the spherical readout gives a maximum of $1/2$, while the unoriented-axis readout gives $P_6(1/2)=331/1024$. At $|t|=1$ the two word classes give the same unoriented axis. [Sharp bound and replay for unoriented axes](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7320159459)

With the zero sampling above, we have $E_{2,r}=E_{2,T}$ and the marginal for the leftmost written factor satisfies $|r-1/2|\le\Delta$. For $\Delta<1/2$ the denominator can therefore be bounded below by $\sqrt{(1-4\Delta^2)(1-t)}$. On this space the sampling bias enters the squared difference only through the probability that the leftmost factors differ, so the relative loss is quadratic in the bias. The value of $t$ comes from the tangent transport of the equal-clock loops.

For approximate one-choice agreement, let $Q=P_uF$ be the average over right rotations fixing $u$ and put $\varepsilon_1=\|F-Q\|_2$. Let $E_2(F)$ denote the root-mean-square difference for two independent draws from the same two-step word law at a shared Haar frame. The word law is independent of the frame. Unitarity of right translation and independence of the two draws give every square-integrable readout $H$ the identity

$$
E_2(H)^2=2\left(\|H\|_2^2-\left\|\sum_w p_wR_wH\right\|_2^2\right),
$$

where $p_w$ is the mass of word $w$. Thus $E_2(Q)\le E_2(F)+\sqrt2\,\varepsilon_1$. The circle average is an orthogonal projection preserving the Haar mean. Applying the sharp bound to $Q$ gives, for $0<r<1$,

$$
\left\|F-\int F\right\|_2^2\le \varepsilon_1^2+
\frac{(E_2(F)+\sqrt2\,\varepsilon_1)^2}{4r(1-r)(1-t)}.
$$

The two factors within a word may be correlated. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places every nontrivial zero on the critical line. Sampling their ordinates gives the actual word law. If that law is within total variation $\Delta<1/2$ of the fair law, the denominator is at least $(1-4\Delta^2)(1-t)$. [Orthogonal projection and variance calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7278943619)

### Two Pairwise Comparisons Suffice at the Second Choice {#ou-s3-two-choice-minimal-comparisons}

`ARGUED` In the equal-clock right-multiplication model, each comparison fixes a pair of two-letter words and tests equality for every common initial frame $X$. Comparing $gg$ with $gh$ and $gg$ with $hg$ makes the continuous readout $F$ invariant under right multiplication by $d=g^{-1}h$ and $e=g^{-1}dg$, respectively. The two relative rotations generate a dense subgroup, so $F$ is constant. For a single pair whose relative rotation $r$ has unit axis $u_r$, the nonconstant readout $F(Y)=v^{\mathsf T}Yu_r$ passes the comparison for any fixed unit vector $v$. If the relative rotation is the identity, every readout passes. Thus two comparisons using three positive words are minimal.

Put $A=\|F-R_dF\|_2$, $B=\|F-R_eF\|_2$ and $F_0=F-\int F$. The algebraic support of the symmetric average $S=(R_d+R_{d^{-1}}+R_e+R_{e^{-1}})/4$ generates a dense subgroup, so the Benoist–de Saxcé theorem gives norm $\lambda<1$ on the mean-zero space. Its Dirichlet form is exactly $\langle(I-S)F,F\rangle=(A^2+B^2)/4$, giving

$$
\|F_0\|_2\le\frac{\sqrt{A^2+B^2}}{2\sqrt{1-\lambda}}.
$$

One can also use the fair two-step bound $q=\|P^2\|_{L^2_0}$ with $P=(R_g+R_h)/2$. Factoring out the common $R_{gg}$ leaves $I,R_d,R_e,R_eR_d$. Conditioning on whether $R_e$ is applied gives conditional variance $A^2/4$. With $m=(F+R_dF)/2$, the conditional means are $m,R_e m$, whose difference has norm at most $A+B$. Total variance therefore gives

$$
(1-q^2)\|F_0\|_2^2\le\frac{A^2+(A+B)^2}{4}.
$$

The available words can also determine which comparisons to make. Relative to $gg$, the four transports are $I,d,e,ed$. Orienting the six unordered word pairs gives the relative rotations
$$
d,\ e,\ ed,\ d^{-1}e,\ d^{-1}ed,\ d.
$$

The freeness certificates apply both to the rational loops and to the rounded loops constructed below. Since $h=gd$, the elements $g,d$ form a free basis. Expanding $e^j$ as $g^{-1}d^jg$ shows that alternating nonzero powers of $d,e$ remain reduced, so $d,e$ freely generate. Commuting nonidentity elements in a free group lie in a common cyclic subgroup, so their abelianized exponent vectors must be parallel. The only pair to check separately is $e,d^{-1}ed$, whose commutator is a nonempty reduced word. Thus the sole exceptional design is $\{gg\leftrightarrow gh,\ hg\leftrightarrow hh\}$, which uses $d$ twice and retains all the one-choice spherical-quotient readouts. Each of the other fourteen designs gives two infinite-order rotations with distinct axis lines, and forces a continuous readout to be constant. Both types of transport have algebraic matrix entries, a property preserved by taking words. Each successful design therefore has its own symmetric-average spectral gap. The minimum of the fourteen gaps gives a uniform estimate across the successful designs.

Using the zero locations in [@thm-ou-ch03-imported-rh], the first bits of the six-prime gates give the depth-two word law. Total variation distance less than $1/4$ from the fair law ensures that all four words occur, so comparisons can be specified in advance. For any fixed successful design, omit one word it uses and distribute the mass uniformly among the other three. The distance is then $1/4$ and the specified design cannot be executed. If the comparisons can be chosen after seeing the support, distance less than $1/2$ suffices. Two absent words would have fair mass $1/2$, so at least three words occur. Choose two comparisons sharing a word from any three-word subset to avoid the sole exceptional design. The $1/2$ threshold is sharp given only total variation. The uniform law on any two words attains that distance and supplies just one pair to compare. Each chosen word is realized by an ordinate through height $T$, and the comparisons use the same initial frame $X$. The quantitative norms still use Haar measure over initial frames.

### Exact Comparison Constants for Linear Orientation Readouts {#ou-s3-native-linear-sharp-comparisons}

`ARGUED` Take a linear readout $F(X)=a_0+\operatorname{tr}(M^{\mathsf T}X)$. Haar orthogonality of the rotation entries gives $\|F-a_0\|_2^2=\|M\|_{\mathrm F}^2/3$. The rational equal-clock loop pair before rounding is represented by $g=(43,-13,-19,11)/50$ and $h=(43,-25,-1,5)/50$. Write $R_rF(X)=F(Xr)$ and set $d=g^{-1}h$ and $e=g^{-1}dg$. The unit quaternion lifts of the relative rotations are

$$
\begin{aligned}
d&=(562,-108,246,51)/625,\\
e&=(14050,2571,4428,4530)/15625 .
\end{aligned}
$$

Let $u,v$ be the unit directions of the imaginary parts of these lifts. The two rotations have the same angle $\alpha$, with $\sin(\alpha/2)=\sqrt{74781}/625$. The right average $\Pi_u^R$ over rotations about $u$ retains the component of each row of $M$ along $u$. On the plane perpendicular to $u$, both singular values of $I-d$ equal $2\sin(\alpha/2)$. Thus

$$
\|F-\Pi_u^R F\|_2
=\frac{625}{2\sqrt{74781}}\|F-R_dF\|_2 .
$$

For $gg$ versus $gh$ and $gg$ versus $hg$, put $A=\|F-R_dF\|_2$ and $B=\|F-R_eF\|_2$, respectively. The quaternion coordinates give $m_0=u^{\mathsf T}v=662/1187$ and $c=\cos\alpha=241063/390625$. The symmetric translation average acts on the column index by

$$
S_1=cI+\frac{1-c}{2}(uu^{\mathsf T}+vv^{\mathsf T}).
$$

The matrix $uu^{\mathsf T}+vv^{\mathsf T}$ has eigenvalues $1+m_0,1-m_0$ along $u+v,u-v$ and zero in the perpendicular direction. The smallest eigenvalue of $4(I-S_1)$ is therefore $2(1-c)(1-m_0)=5292/15625$. The Dirichlet form for the sum of the two squared differences gives

$$
\|F-a_0\|_2\le\frac{125}{42\sqrt3}\sqrt{A^2+B^2}.
$$

Take $b=(u+v)/\|u+v\|$ and any unit vector $w$. The readout $F(X)=w^{\mathsf T}Xb$ attains equality. If the initial frames can be set externally, the equally weighted rule on the twelve Hurwitz rotations gives $A^2$ and $B^2$ exactly.

#### Extension to Spin Two

Suppose the rotations have common angle cosine $0<c<1$ and the absolute inner product of their axes is $m<1$. The symmetric translation average includes both directions, so choose the signs of the axes to give inner product $m$. In bisector coordinates write $u=(a,b,0)$ and $v=(a,-b,0)$, with $a^2=(1+m)/2$ and $b^2=(1-m)/2$. Put $k=1-c$ and $s^2=1-c^2$. The largest spin-one eigenvalue is $\lambda_1=c+ka^2$.

Spin two acts on real symmetric trace-free tensors. The coordinate-axis half-turns permute the two rotations and their inverses, so the symmetric translation average commutes with the half-turns. The diagonal plane and the three off-diagonal coordinates have distinct sign patterns under those turns, giving one two-dimensional block and three one-dimensional blocks. Use Rodrigues' formula in the action $Q\mapsto RQR^{\mathsf T}$. With $p=c+ka^2$ and $q=c+kb^2$, the three off-diagonal eigenvalues are

$$
c+2k^2a^2b^2,\qquad pc-s^2b^2,\qquad qc-s^2a^2.
$$

The first is at most $c+k^2/2<c+k/2\le\lambda_1$, and the other two are at most $c<\lambda_1$. The diagonal block is the entrywise square of any of the rotation matrices. It is symmetric and doubly stochastic. The weights joining the third coordinate to the first two are $s^2b^2,s^2a^2$, respectively, so its Laplacian form on a zero-sum vector $x$ is at least

$$
s^2b^2\big((x_1-x_3)^2+(x_2-x_3)^2\big)
=s^2b^2(\|x\|^2+3x_3^2).
$$

Since $s^2b^2=(1+c)(1-\lambda_1)>1-\lambda_1$, the diagonal block on the zero-sum space also has eigenvalues strictly below $\lambda_1$. For the specified rational loop pair, the same inequality therefore holds after subtracting the Haar mean of any readout of bandwidth at most two, with sharp constant $125/(42\sqrt3)$. The linear readout above still attains equality.

### An exact spectral certificate at finite bandwidth {#ou-s3-native-finite-spin-certificate}

`ARGUED` For this rational loop pair, the sharp two-comparison constant is $125/(42\sqrt3)$ at every $1\le L\le48$. A spin-one readout attains it. An exact integer elimination certificate places the largest eigenvalue of each spin from two through forty-eight strictly below $\lambda_1=14302/15625$. [Balanced matrices and the exact spectral certificate](appendix-a-rational-orthogonal-gates.md#ou-s3-native-spin-certificate-replay)

### A Finite Common-Frame Test for Band-Limited Readouts {#ou-s3-native-finite-common-frame}

`ARGUED` In the equal-clock right-multiplication model, suppose the real-valued readout $F$ is a linear combination of $SO(3)$ matrix coefficients of integer spins $0\le\ell\le L$, where $L$ is a nonnegative integer. Measuring $gg,gh,hg$ at each of $(L+1)(2L+1)^2$ predetermined common initial frames gives the exact Haar root-mean-square difference for both word pairs. All integrals and $L^2$ norms below use normalized Haar measure $\mu$.

The spin-$\ell$ representation acts on symmetric trace-free tensors of rank $\ell$, so its matrix coefficients are polynomials of degree at most $\ell$ in the rotation entries. Right multiplication by a fixed rotation substitutes linear combinations for those entries. The squared readout difference for each word pair is therefore a polynomial of degree at most $2L$ in the rotation entries.

Write $X=R_z(\phi)R_y(\theta)R_z(\psi)$ and set $t=\cos\theta$. For Haar measure, the outer angles are independently uniform on $[0,2\pi)$ and $t$ is uniform on $[-1,1]$, independent of both angles. Each rotation entry has Fourier frequencies of absolute value at most one in each angle, so any polynomial of degree at most $2L$ in the entries has frequencies bounded by $2L$ in each angle. Averaging each outer angle over $2L+1$ equally spaced points gives the exact continuous average. That average is even in $\theta$ because $R_y(-\theta)=R_z(\pi)R_y(\theta)R_z(-\pi)$ and the outer-angle integrals absorb both shifts. The averaged expression is thus a linear combination of $\cos(k\theta)$ for $0\le k\le 2L$, hence a polynomial in $t$ of degree at most $2L$.

Use the Gauss–Legendre rule for $dt/2$ with $L+1$ nodes. It is exact through degree $2L+1$, with positive weights summing to one. Set $\theta_j=\arccos t_j$ for each node $t_j$ and combine these angles with both outer-angle grids to obtain $(L+1)(2L+1)^2$ frames. Each frame receives the corresponding Gauss–Legendre weight divided by $(2L+1)^2$.

Put $A=\|F-R_dF\|_2$ and $B=\|F-R_eF\|_2$, where $d=g^{-1}h$ and $e=g^{-1}dg$. By right invariance of Haar measure, $A$ and $B$ are the Haar root-mean-square readout differences for $gg$ versus $gh$ and $gg$ versus $hg$, respectively. The quadrature integrates both squared differences exactly. If the absolute error in each raw reading is at most $\epsilon$, each difference has error at most $2\epsilon$. Let $\widehat A,\widehat B$ be the weighted root-mean-square differences computed from the measurements. The triangle inequality and the normalized weights give $A\le\widehat A+2\epsilon$ and $B\le\widehat B+2\epsilon$. With $\lambda<1$ the norm of the symmetric right-translation average $(R_d+R_{d^{-1}}+R_e+R_{e^{-1}})/4$ on the mean-zero space, the Dirichlet form estimate gives

$$
\left\|F-\int F\,d\mu\right\|_2
\le\frac{\sqrt{(\widehat A+2\epsilon)^2+(\widehat B+2\epsilon)^2}}
{2\sqrt{1-\lambda}}.
$$

If exact readings give zero for both differences at every frame, $F$ is constant. If the depth-two word law induced by zeros up to height $T$ has total variation distance $\Delta<1/4$ from the fair law, each of the three words has a representative ordinate. The same ordinates can be used at every common initial frame.

The real band-limited readout space has dimension

$$
d_L=\sum_{\ell=0}^L(2\ell+1)^2=\frac{(L+1)(4L^2+8L+3)}{3}.
$$

To recover the squared Haar norm of every band-limited readout from $N$ fixed frames, evaluation at the frames must be injective, so $N\ge d_L$. If the goal is only to rule out every nonconstant readout when both differences vanish everywhere on the list, the $2N$ scalar differences must give an injective map on the quotient by constant functions, so $2N\ge d_L-1$. Both bounds grow cubically with $L$.

For $L=1$, the Hurwitz unit quaternions modulo sign give twelve rotations whose equally weighted average is exact. The group contains the coordinate-axis half-turns and a rotation that cycles the three axes, so its only common fixed vector is zero. A matrix that commutes with all three half-turns is diagonal, and commuting with the cycle makes all three diagonal entries equal. The group average $\operatorname{avg}_X(Xe_j e_k^{\mathsf T}X^{\mathsf T})$ is therefore a scalar matrix, and its trace determines it as $(\delta_{jk}/3)I$. The first and second moments match Haar measure, which suffices to integrate the squared readouts and squared pair differences for $L=1$. The test uses externally set common initial frames. Preparing these frames by native loops at a prescribed base point requires a separate reachability argument.

### Rational Frames and Positive Rational Weights {#ou-s3-native-rational-common-frame}

`ARGUED` If common initial frames can be chosen freely from unit quaternions with rational coordinates, at most $d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$ frames with positive rational weights suffice to integrate both squared pair differences exactly. The same error bound then applies.

Let $V_{2L}$ be the space of restrictions to $SO(3)$ of polynomials of degree at most $2L$ in the rotation entries. A degree-$k$ monomial is a matrix coefficient of the $k$-fold tensor power of the spin-one representation, in which the largest spin is $k$. Symmetric trace-free tensors realize the matrix coefficients of every $\ell\le 2L$. Thus $V_{2L}$ is precisely the space with spin bandwidth $2L$, of real dimension $d_{2L}$. Choose a basis of monomials that includes the constant $1$. Let $\Phi(X)\in\mathbb R^{d_{2L}-1}$ list the remaining basis values at frame $X$, and put $b=\int\Phi\,d\mu$.

Every coordinate of $b$ is rational. Lifting to unit quaternions expresses the rotation entries as quadratic polynomials with rational coefficients. For normalized sphere measure $\sigma$ on $S^3$, any coordinate monomial with an odd exponent integrates to zero, and the even moments are

$$
\int_{S^3}q_0^{2a_0}\cdots q_3^{2a_3}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{\prod_{j=1}^{|a|}(2j+2)},
\qquad |a|=\sum_{i=0}^3a_i .
$$

Here $(-1)!!=1$ and the empty product is one. The formula divides the even moments of independent standard Gaussian coordinates by the corresponding moment of the radius, since the Gaussian direction is independent of the radius and uniform on $S^3$.

The convex hull of the evaluation vectors has nonempty interior in $\mathbb R^{d_{2L}-1}$ by linear independence of the basis functions, including the constant. If $b$ were on its boundary, a supporting hyperplane through $b$ would give a continuous function on $SO(3)$ of one sign and with zero Haar integral. Haar measure has full support, so the function would vanish everywhere, contradicting the same linear independence. Rational unit quaternions are dense in $S^3$ by stereographic projection. Place a small simplex around $b$ in the full convex hull and approximate its vertices by convex combinations of rational-frame evaluations, keeping $b$ in the interior of the simplex. Thus $b$ belongs to the convex hull of the rational-frame evaluations.

Carathéodory's theorem gives at most $d_{2L}$ evaluation vectors. A minimal subset whose convex hull still contains $b$ is affinely independent and has positive weights. The weights are the unique solution of linear equations with rational coefficients and right-hand side, so they are rational. One can enumerate rational unit quaternions and use rational linear feasibility to find a finite convex hull containing $b$. The argument guarantees termination.

See [exact cubature at one native clock time](#ou-s3-native-exact-prefix-cubature) for preparation from a common base.

### Calibrating Common Frames with Equal-Clock Native Prefixes {#ou-s3-native-prefix-calibration}

`ARGUED` Use the rational native loop pair or the fixed physical rounded loop pair. Suppose its positive words of exact depth $n$ have covering radius $\rho_n\le C e^{-\beta n/3}$ on $SO(3)$, where $C,\beta>0$ depend on the pair. From a fixed reference orientation, use an $n$-letter prefix to reach an approximate frame $X_i'$ for each target $X_i$. For each $i$, restart from the reference orientation and replay the same prefix for each of the controlled suffixes $gg,gh,hg$. The three readings share $X_i'$ before the suffix. Every complete route returns to the same spatial base point and uses $n+2$ equal-duration loops.

Let the real-valued readout $F$ belong to the space $V_L$ of spin at most $L$. Take frames $X_i$ and positive weights $p_i$ that integrate squares of $V_L$ readouts exactly, with $\sum_i p_i=1$. If the principal angle of the relative rotation between $X_i'$ and $X_i$ is at most $r$, write $X_i'=X_i\exp A_i$, where $A_i=\sum_{j=1}^3 a_{ij}E_j$, $\sum_j a_{ij}^2\le r^2$, and the $E_j$ generate rotations at unit angular speed about three orthogonal axes. Let $D_A$ be differentiation along $X\exp(tA)$. Each frame can use a different rotation axis. Expand $D_{A_i}^k$ with the coefficients fixed at that frame. The sum of squares of the ordered coefficient products is $(\sum_j a_{ij}^2)^k$. Cauchy–Schwarz and exact quadrature of the squared band-limited derivatives give, for $G\in V_L$,

$$
\sum_i p_i|D_{A_i}^k G(X_i)|^2
\le r^{2k}\!\sum_{j_1,\ldots,j_k=1}^3
\|D_{E_{j_1}}\cdots D_{E_{j_k}}G\|_2^2
\le [r^2 L(L+1)]^k\|G\|_2^2.
$$

For the final inequality, apply $\sum_j\|D_{E_j}H\|_2^2\le L(L+1)\|H\|_2^2$ to each fixed remaining derivative $H$ and iterate. The inequality follows from the eigenvalue $\ell(\ell+1)$ of the Casimir operator $-\sum_j D_{E_j}^2$ on spin $\ell$. Each spin component along $X_i\exp(tA_i)$ is given by a matrix exponential, so its Taylor series converges to the actual readout. Divide the norm bound for each order by its factorial and sum to obtain

$$
\left(\sum_i p_i|G(X_i')-G(X_i)|^2\right)^{1/2}
\le \kappa\|G\|_2,\qquad \kappa=e^{r\sqrt{L(L+1)}}-1.
$$

The two pair differences $G(X)=F(Xgg)-F(Xw)$, for $w\in\{gh,hg\}$, are band-limited and have Haar mean zero. Their weighted root-mean-square differences at the original frames equal their Haar norms. At the moved frames the corresponding bounds are

$$
\left|\left(\sum_i p_i|G(X_i')|^2\right)^{1/2}-\|G\|_2\right|
\le \kappa\|G\|_2.
$$

If the absolute error in each endpoint reading is at most $\epsilon$, the measured weighted root-mean-square differences $\widehat A,\widehat B$ are within $2\epsilon$ of their values at the actual frames. For $\kappa<1$, the Haar difference norms satisfy $A\le(\widehat A+2\epsilon)/(1-\kappa)$ and $B\le(\widehat B+2\epsilon)/(1-\kappa)$. With $\lambda<1$ the norm of the symmetric translation average for the two relative rotations on the mean-zero space, the Dirichlet form bound gives

$$
\left\|F-\int F\,d\mu\right\|_2
\le \frac{\sqrt{(\widehat A+2\epsilon)^2+(\widehat B+2\epsilon)^2}}
{2(1-\kappa)\sqrt{1-\lambda}},
$$

where $\mu$ is normalized Haar measure. Thus if both differences vanish with exact readings at every selected frame, $F$ is constant.

For $L\ge1$, a covering radius at most $r=\log(3/2)/\sqrt{L(L+1)}$ gives $\kappa\le1/2$. With directly selectable prefixes an integer depth $n=(3/\beta)\log L+O(1)$ suffices. If prefixes are selected by the first bit of each hexagram of a zero ordinate through height $T$, the finite-height support has covering radius at most

$$
C\left(e^{-\beta n}+\frac{C_{\mathrm{RH}}(2^n+1)}{\log T}\right)^{1/3}.
$$

Take each term in parentheses to be at most $(r/C)^3/2$. A sufficiently large additive constant in the depth already specified bounds the first term. Then $2^n=O(L^{3\log 2/\beta})$, so taking $\log T$ to be at least a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ bounds the second. Each target frame may use its own representative ordinate. Replay its prefix for each controlled suffix.

One can also select an ordinate for each complete route. Fix a target ball, let $p$ be the probability that a fair prefix hits it, and let $\Delta_{n+2,T}$ be the total variation distance between the whole-word law through height $T$ and the fair law at depth $n+2$. If every prefix that hits the ball were missing at least one specified suffix, choose one missing extension for each such prefix. These extensions together have fair probability $p/4$ and finite-height probability zero. Thus $p>4\Delta_{n+2,T}$ ensures there is a prefix in the ball for which all three specified extensions belong to the support.

The fair hit probability is at least the Haar volume of a ball of radius $r/2$ minus $O(e^{-\beta n})$. To see this, start uniformly in the ball of radius $r/2$ around the reference orientation, apply the same prefix, and bound the probability of reaching the ball of radius $r/2$ around the target. The $L^2$ contraction controls the smoothed density, and the product of the $L^2$ norms of the target indicator and the initial ball density is at most one. The starting perturbation is at most $r/2$, so a smoothed hit in the smaller target ball implies an unperturbed hit in the target ball. Ball volume is of order $r^3$, and $\Delta_{n+2,T}\le C_{\mathrm{RH}}(2^{n+2}+1)/\log T$. Increasing the additive constant in the depth and the multiplicative constant in the height bound makes $p>4\Delta_{n+2,T}$ with the same height exponent.

### Exact Cubature at One Native Clock Time {#ou-s3-native-exact-prefix-cubature}

`ARGUED` If the frames reached by length-$n$ prefixes cover the rotation group densely enough, positive weights on at most $d_{2L}$ frames integrate every reading in $V_{2L}$ exactly. Rational rotation entries give rational weights. For the rational loop pair used in two-step mixing at $L=1$, certificates on four spins give the sufficient depth $354$. With [@thm-ou-ch03-imported-rh] as the critical-line input, total variation error below $1/136$ suffices for the common depth-$354$ prefix sampled from actual zeros. The three prescribed suffixes are then applied to this prefix. For the fixed physical rounded loops, the covering argument gives positive weights in the field of the rotation entries. The [construction by quadratic conjugation and concatenation](#ou-s3-rounded-positive-rational-cubature) gives positive rational weights at common length $N=2n$ on at most $1+2(d_{2L}-1)$ words. [Covering radius, moment bound and finite-spin certificate](appendix-a-native-gate-calibration-and-clocks.md#ou-app-exact-native-prefix-cubature)

### Exact Cubature from Native Frames at the Bandwidth Scale {#ou-s3-native-bandwidth-cubature}

`ARGUED` Let $V_M$ be the real space of spin at most $M$ on $SO(3)$, with principal-angle distance and normalized Haar measure $\mu$. If a finite set of frames has covering radius $\delta\le c/(M+1)$ for a sufficiently small absolute constant $c>0$, one can select at most $d_M=\sum_{\ell=0}^{M}(2\ell+1)^2$ of its frames and assign them positive weights that integrate $V_M$ exactly.

Choose an even smooth function $\varphi$ supported in $[-2,2]$ and equal to one on $[-1,1]$. Set $J=2M+1$, write $\chi_\ell$ for the spin-$\ell$ character, and define

$$
K_J(R)=\sum_{\ell\ge0}(2\ell+1)\varphi((2\ell+1)/J)\chi_\ell(R).
$$

By character orthogonality, convolution with $K_J$ is the identity on $V_M$. For principal angle $\theta$ and $t=\theta/2$, write $K_J=S_J(t)/\sin t$, where $S_J(t)$ sums $k\varphi(k/J)\sin(kt)$ over positive odd $k$. Extending the sum to signed odd integers gives an exponential sum for $2iS_J(t)$. Its $j$th derivative has coefficients $(ik)^j k\varphi(k/J)$. Taking $N$ finite differences with step size two gives coefficients of size $O(J^{1+j-N})$, with at most $O(J)$ nonzero terms. Summation by parts supplies the factor $|1-e^{2it}|^{-N}$, which is $O(t^{-N})$ for $0<t\le\pi/2$. Combining this with the bound before taking differences gives

$$
|S_J^{(j)}(t)|\le C_{N,j}J^{2+j}(1+Jt)^{-N}.
$$

For $t\ge J^{-1}$, the quotient rule gives $|K'_J(\theta)|\le C_N J^4(1+J\theta)^{-N}$. For $t\le J^{-1}$, differentiating $\chi_\ell=\sum_{k=-\ell}^{\ell}e^{ik\theta}$ directly and summing over the retained spins gives the same bound. The angle is a $1$-Lipschitz function, so this also bounds the group gradient. The Haar angle density is $(1-\cos\theta)/\pi$. For any $z$, when $N>3$ and $\delta\le J^{-1}$,

$$
\int\sup_{d(x,y)\le\delta}|\nabla K_J(z^{-1}y)|\,d\mu(x)\le C J.
$$

Here $1+Jd(z,x)\le2(1+Jd(z,y))$, and the radial integral is bounded using $J^4\int_0^\pi\theta^2(1+J\theta)^{-N}\,d\theta=O(J)$.

Partition the rotation group into Voronoi cells $U_i$ of the frames $x_i$, breaking ties by a fixed order. For $F\in V_M$, reproduce $F$ by convolution, integrate along a shortest arc from $x\in U_i$ to $x_i$, and exchange the order of integration. This bounds the error by

$$
E=\sum_i\int_{U_i}|F(x_i)-F(x)|\,d\mu(x)
\le C J\delta\,\|F\|_1.
$$

If $F$ has zero Haar mean and all $F(x_i)\ge0$, then $Q=\sum_i\mu(U_i)F(x_i)\le E$ and $\|F\|_1\le E+Q\le2E$. For $2CJ\delta<1$, this forces $F=0$. Applying the same argument to $-F$ shows that each nonzero mean-zero function takes both signs on the frames. If the Haar moment vector lay on the boundary or outside the convex hull of the evaluation vectors with the constant coordinate omitted, a separating hyperplane through that vector would give a function violating the sign condition. The moment vector therefore lies in the interior of the convex hull. Carathéodory's theorem gives at most $d_M$ nodes. A smallest subset whose convex hull contains the moment vector gives affinely independent nodes and strictly positive weights. If the rotation entries are rational or lie in a real algebraic number field, the weights can be solved for in the same field because the Haar moments are rational.

Positive exact cubature also requires a covering radius of $O(1/M)$. For sufficiently large $M$, take $K=\lfloor(M-1)/4\rfloor$ and $Q=K_{2K+1}$, which has spin at most $2K$. Character orthogonality and the plateau of the cutoff give $\int Q^2\,d\mu\gtrsim K^3$. The same summation by parts for the kernel itself yields $|Q(\theta)|\le C_N K^3(1+K\theta)^{-N}$. By the angle density bound and $1-\cos\theta\le\theta^2/2$,

$$
\int(1-\cos\theta)Q^2\,d\mu
\le C_N K^6 \int_0^\pi \theta^4(1+K\theta)^{-2N}\,d\theta
=O(K),\qquad N>5/2 .
$$

If the frames missed a ball of radius $r=A/K<\pi$ around $x$, then $F(R)=(\cos d(x,R)-\cos r)Q(x^{-1}R)^2$ would be nonpositive at every quadrature node. Since $\cos d(x,R)=(\operatorname{tr}(x^{-1}R)-1)/2$, the bandwidth is at most $4K+1\le M$. The moment ratio $\int(1-\cos\theta)Q^2\,d\mu/\int Q^2\,d\mu$ is $O(K^{-2})$, and $1-\cos r\ge2r^2/\pi^2$. A sufficiently large absolute constant $A$ therefore makes the Haar integral of $F$ positive, contradicting positive exact cubature. Increasing the absolute constant covers smaller $M$.

Taking $M=2L$ gives the exact Haar root-mean-square values of the two pair differences at bandwidth $L$. Let $\beta>0$ be the exponential contraction rate for fair prefixes of the chosen equal-clock loop pair. Reachable prefixes at depth $n=(3/\beta)\log L+O(1)$ give the required coverage. When using zero-selected prefixes, taking $\log T$ to be at least a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ makes the fair prefix hit probability exceed $4\Delta_{n+2,T}$ in each target ball, where $\Delta_{n+2,T}$ is the total variation distance between the depth-$n+2$ word law through height $T$ and the fair law. Coverage therefore holds using prefixes for which all three specified extensions have representative ordinates. The selected frames are reached at the same prefix length, and all three extensions use the same prefix at each frame.

### Exact cubature with positive rational weights for the fixed rounded loops {#ou-s3-rounded-positive-rational-cubature}

The two $m=2$ loops in [Rounded loops and their clocks](#ou-s3-rounded-gyroscope-words) give the same proper time and coordinate time at any fixed word length. `ARGUED` For each integer $L\ge1$, at most $1+2(d_{2L}-1)$ forward words of a common length $2n$ suffice to integrate the bandwidth-$2L$ space $V_{2L}$ exactly with positive rational weights. Here $n=O(\log(L+1))$ and $d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$.

The entries of the rotations $g,h$ lie in the totally real degree-eight field $F'=\mathbb Q(\sqrt3,\sqrt{14},\sqrt{1+s^2})$. Each real embedding preserves both the rotation matrix relations and freeness, so the two-step spectral gap applies separately in each embedding. At a common depth $n$, every embedded word set has covering radius below the bandwidth-scale threshold $c/L$. The Haar moment vector is then interior to the convex hull of the evaluation vectors in each embedding. [Two-step spectral gap](#ou-s3-native-holonomy-mixing) · [Exact cubature at the bandwidth scale](#ou-s3-native-bandwidth-cubature)

Choose a basis of monomials in rotation entries that includes $1$, and write the cubature equations as $Ap=b$ with rational Haar moments $b$. In each real embedding, the affine system has a strictly positive solution. Assign a small common positive weight to every column and use the remaining weight to represent the adjusted target. Choose a solution and a basis of the homogeneous kernel over $F'$. The diagonal image of $F'$ is dense in $\mathbb R^8$, so the affine parameters can approximate the eight real positive solutions simultaneously. This yields a solution $p$ over $F'$ with every conjugate strictly positive in every coordinate.

For this fixed pair, composing round-corner and geodesic transports gives $\operatorname{tr}g=\operatorname{tr}h=g_0+g_1\sqrt{42}$ and $\operatorname{tr}(g^{-1}h)=c_0+c_1\sqrt{42}$ with rational coefficients. Both loop traces exceed $1$ in every embedding, and $c_1>0$. Choose each unit quaternion lift with positive scalar part. Both scalar parts exceed $1/\sqrt2$, so the relative lift has positive scalar part as well. The three traces therefore determine the Gram matrix of the two axis vectors. Pairs with the same Gram matrix are related by a single rotation. Thus the sign of $\sqrt{42}$ divides the eight embeddings into two classes of simultaneous conjugacy. [Rational bounds and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7280110423)

Let $J=\operatorname{Gal}(F'/\mathbb Q(\sqrt{42}))$. Simultaneous conjugation preserves $V_{2L}$ and Haar integration. Hence $Ap=b$ implies $\sigma^{-1}(A)p=b$ for every $\sigma\in J$. Applying $\sigma$ gives $A\sigma(p)=b$. Averaging these solutions yields a solution $q$ over $\mathbb Q(\sqrt{42})$, with both $q$ and its sign conjugate $\tau q$ strictly positive in every coordinate.

Regard $q$ as a probability on forward words. The weights $(q*(\tau q)+(\tau q)*q)/2$ are positive and fixed by the sign change, hence rational. Each convolution contains the exact factor $q$, whose Fourier matrix vanishes at every spin $1\le\ell\le2L$. The concatenated words integrate $V_{2L}$ exactly at their common depth $2n$.

Omit the constant coordinate and center the evaluations at the Haar moments. Within each conjugacy class, the evaluation block in every embedding is a fixed real linear transform of its representative block. The eight blocks together thus have rank at most $2(d_{2L}-1)$. Changing from the embeddings to a rational basis of $F'$ is invertible, so the rational matrix has the same rank. Eliminate weights along rational affine dependencies to reach the stated support bound while preserving exact moments and normalization.

### Random Prefix Calibration at One Clock Time {#ou-s3-native-random-prefix-calibration}

`ARGUED` For the rational native loop pair or the fixed physical rounded loop pair, execute prefixes of exact depth $n$ from the same reference orientation. Let $V_L$ be the real space of spin at most $L$, with $d_L=\dim V_L=\sum_{\ell=0}^L(2\ell+1)^2$. Let $P$ be the fair prefix averaging operator, with $\|P^n\|_{L^2_0}\le s_n=O(e^{-\beta n})$. All function norms use normalized Haar measure.

For any $G\in V_L$, the square $G^2$ belongs to $V_{2L}$. Applying $P^n$ to the centered square and evaluating it at the reference frame gives the bias of the fair-prefix squared reading relative to its squared Haar norm. Point evaluation has norm $\sqrt{d_{2L}-1}$ on mean-zero $V_{2L}$, and $\|G^2\|_2\le\sqrt{d_L}\|G\|_2^2$. Draw one positive zero ordinate through height $T$ with equal weight per analytic multiplicity, and use the first bit of each hexagram for the whole prefix. Its bit-word law is at total variation distance $\Delta_{n,T}\le C_{\mathrm{RH}}(2^n+1)/\log T$ from fair. Since $0\le G^2\le d_L\|G\|_2^2$, this adds at most $\Delta_{n,T}d_L\|G\|_2^2$ to the bias.

In a real Haar-orthonormal basis, write the basis values at a frame as the column vector $v$, and let $\Sigma=\mathbb E(vv^{\mathsf T})$. The bias estimates control every quadratic form, so

$$
\|\Sigma-I\|_{\mathrm{op}}\le
s_n\sqrt{(d_{2L}-1)d_L}+\Delta_{n,T}d_L .
$$

Set $\Delta_{n,T}=0$ for the fair law. For $L\ge1$, choosing $n=(3/\beta)\log L+O(1)$ makes the first term at most $1/8$. For zero sampling, taking $\log T$ at least a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ makes the second term at most $1/8$ as well. Thus $(3/4)I\preceq\Sigma\preceq(5/4)I$.

Draw $m$ independent prefixes. Under the fair law, use fresh fair bits for each prefix. Under the arithmetic law, draw one ordinate independently with replacement for each prefix. At every frame $\|v\|^2=d_L$, because the sum of squared orthonormal basis values is translation invariant and has Haar average $d_L$. Thus $0\preceq vv^{\mathsf T}\preceq d_L I$. Apply matrix Chernoff to the sum at relative upper and lower thresholds $1/5$ and $1/3$, respectively. For the empirical Gram matrix $\widehat\Sigma=m^{-1}\sum_{i=1}^m v_i v_i^{\mathsf T}$, this gives

$$
\Pr\left(\widehat\Sigma\notin[\tfrac12 I,\tfrac32 I]\right)
\le d_L e^{-m/(24d_L)}+d_L e^{-m/(100d_L)} .
$$

The matrix interval uses the positive semidefinite order. Hence $m\ge100d_L\log(2d_L/\varepsilon)$ makes the interval hold with probability at least $1-\varepsilon$, for $0<\varepsilon<1$. [Tropp, Corollary 5.2](https://arxiv.org/abs/1004.4389)

Replay each selected prefix three times from the same reference orientation with controlled suffixes $gg,gh,hg$. On the same successful event, the empirical root-mean-square differences control the Haar norms of both pair differences. If the absolute error of each endpoint reading is at most $\eta$ and the measured RMS differences are $\widehat A,\widehat B$, the true norms are at most $\sqrt2(\widehat A+2\eta)$ and $\sqrt2(\widehat B+2\eta)$, respectively. Substituting these estimates into the two-comparison Dirichlet form bound gives the band-limited readout stability estimate.

To select each complete route by ordinate, use a catalogue of the depth-$n+2$ word support through height $T$ with a representative ordinate for each word. Let $U$ be the set of prefixes whose three chosen extensions are all in the catalogue, and write $\delta=\Delta_{n+2,T}$. For each prefix in $U^c$, choose one absent extension. These extensions together have fair probability $\mu_n(U^c)/4$ and arithmetic probability zero, so the fair prefix law satisfies $\mu_n(U^c)\le4\delta$. The arithmetic prefix marginal $p_n$ is within $\delta$ of fair, giving a rejection probability $p_n(U^c)\le5\delta$. For $\delta<1/5$, draw independently and retain only prefixes in $U$. The retained marginal is within $6\delta$ of fair because conditioning changes the marginal by exactly the rejection probability in total variation. Replace the prefix total variation error in the Gram bound by $6\delta$. The same order of height suffices. The three complete routes have a common prefix and can use separate ordinates from the catalogue.

### Deterministic Equal-Weight Calibration at One Clock Time {#ou-s3-native-deterministic-calibration}

`ARGUED` Let $d=d_L$ be the dimension of the real readout space of spin at most $L$, and take $0<\varepsilon<1$. For either the rational native loop pair or the fixed algebraic rounded pair, one can select $O(d/\varepsilon^2)$ distinct prefixes at one depth whose equal-weight average approximates the squared Haar norm of every band-limited readout within relative error $\varepsilon$. Positive words for these two pairs are free, so the selected prefixes also reach distinct frames.

Normalize the Gram matrix of the fixed-depth prefixes, then repeatedly partition the frames into two parts. The evaluation vectors have equal norm, so the trace recovers the normalization for the equal-weight average. When using zeros to select routes, the selection can be made among prefixes that admit all three prescribed suffixes. [Deterministic partitioning and the finite-height condition](appendix-a-rational-orthogonal-gates.md#ou-s3-native-deterministic-calibration-proof)

### How many preparations does exact equal-weight calibration require? {#ou-s3-native-exact-equal-weight-cost}

`ARGUED` At bandwidth $L\ge2$, an exact mean squared difference for every readout in a single same-clock comparison determines the Haar moments of $V_{2L}$. For the rational and fixed rounded pairs considered here, the sum of the two mean squared differences also determines all moments of $V_{2L}$. At bandwidth one, nine externally specified equal-weight frames reproduce both comparison energies and retain a nonzero first moment.

Put $B=2L$ and count all $N$ equal-weight prefixes with repetition. Binomial moments give $\log N\ge B\log B-O(B)$ for the rational loops and $\log N\ge\tfrac{1}{8} B\log B-O_{K,D}(B)$ for the fixed $m=2$ rounded loops. Rational prefixes of one word length also satisfy stronger divisibility conditions at $2$ and $3$. [Binomial moments and preparation counts](appendix-a-rational-orthogonal-gates.md#ou-s3-native-padic-binomial) · [Fixed-depth congruences](appendix-a-rational-orthogonal-gates.md#ou-s3-native-fixed-depth-preparation-obstruction)

### Regularity and Approximate One-Choice Equivalence {#ou-s3-one-choice-regularity}

`ARGUED` For the rational loop pair, let $\alpha$ be the angle of the relative rotation $d=g^{-1}h$ and put $z=e^{i\alpha}$. Its quaternion lift has real component $a/625=562/625$. With $b=625^2$ and $j=b-a^2$, a choice of orientation gives $bz=2a^2-b+2a\sqrt{-j}$, an algebraic integer in an imaginary quadratic field. Since $2\cos\alpha=482126/390625$ is rational and nonintegral, $z$ has infinite order. A root of unity plus its inverse is an algebraic integer. For $k\ne0$, the field norm of the nonzero algebraic integer $b^{|k|}(z^{|k|}-1)$ equals the square of its complex modulus. Thus $|1-z^k|\ge b^{-|k|}$.

Write $F_k$ for the Fourier components of the readout $F$ under the right axis circle and let $\Pi F=F_0$ be its circle average. For $s>0$, assume $B_s^2=\sum_{k\ne0}|k|^{2s}\|F_k\|_2^2$ is finite and put $\eta=\|F-R_dF\|_2$. If $0<\eta<B_s b^{-2}$, use the cutoff $M=\lfloor\log(B_s/\eta)/(2\log b)\rfloor$. Orthogonality and the small-divisor bound give

$$
\begin{aligned}
\|F-\Pi F\|_2^2
&\le b^{2M}\eta^2+(M+1)^{-2s}B_s^2\\
&\le B_s\eta+B_s^2
 \left(\frac{2\log b}{\log(B_s/\eta)}\right)^{2s}.
\end{aligned}
$$

Dirichlet approximation gives infinitely many positive integers $k$ with $|1-z^k|\le2\pi/k$. Scale a unit-norm real readout with circle weights $\pm k$ by $k^{-s}$. It has $B_s=1$ and distance $k^{-s}$ from the axis-invariant subspace, with defect at most $2\pi k^{-(s+1)}$. Thus $s/(s+1)$ is an upper limit on any uniform power exponent in $\eta$ for this unit regularity class.

For the unit regularity budget $B_s\le1$, any irrational relative angle and a defect bound $\eta>0$, put $M_s(\eta)=\sup_{k\ge1}\min\{k^{-s},\eta/|1-z^k|\}$. The worst distance lies between $M_s(\eta)$ and $\sqrt2 M_s(\eta)$. A real readout supported on one pair of weights gives the lower bound. For the upper bound, multiply $M_s(\eta)^2(|k|^{2s}+|1-z^k|^2/\eta^2)\ge1$ by $\|F_k\|_2^2$ and sum, using both budgets. A lower bound $|1-z^k|\ge c k^{-\nu}$ with $c,\nu>0$ immediately yields upper exponent $s/(s+\nu)$.

### Computing the One-Choice Modulus from Convergents {#ou-s3-one-choice-convergents}

`ARGUED` Take the irrational principal angle $\alpha$ of the relative rotation, and put $x=\alpha/(2\pi)\in(0,1/2)$ and $z=e^{2\pi i x}$. For regularity exponent $s>0$, write $M_s(\eta)=\sup_{k\ge1}\min\{k^{-s},\eta/|1-z^k|\}$. Start the convergents at $p_0/q_0=0/1$, where $p_0$ is the nearest integer to $q_0x$ and $q_1\ge2$. Best approximation of the second kind gives $\|kx\|_{\mathbb R/\mathbb Z}\ge\|q_jx\|_{\mathbb R/\mathbb Z}$ whenever $q_j\le k<q_{j+1}$. The chord length $2\sin(\pi\|kx\|_{\mathbb R/\mathbb Z})$ increases with that distance, and $k^{-s}\le q_j^{-s}$. Hence

$$
M_s(\eta)=\sup_{j\ge0}\min\{q_j^{-s},\,\eta/|1-z^{q_j}|\}
 \asymp \sup_{j\ge0}\min\{q_j^{-s},\,\eta q_{j+1}\}.
$$

The comparison constants are independent of the rotation. Indeed, $\|q_jx\|_{\mathbb R/\mathbb Z}$ lies between $1/(q_j+q_{j+1})$ and $1/q_{j+1}$, and $4t\le 2\sin(\pi t)\le2\pi t$ for $0\le t\le1/2$.

For $0<\gamma<1$, the power bound $M_s(\eta)=O(\eta^\gamma)$ as $\eta\downarrow0$ holds exactly when $q_{j+1}=O(q_j^{s(1-\gamma)/\gamma})$. For necessity, test the term at the $j$th denominator with $\eta=q_j^{-s}|1-z^{q_j}|$. For sufficiency, use $\min(A,B)\le A^{1-\gamma}B^\gamma$ in the displayed comparison. At the endpoint $\gamma=s/(s+1)$, the condition becomes $q_{j+1}=O(q_j)$. By the recurrence $q_{j+1}=a_{j+1}q_j+q_{j-1}$, this holds exactly when the partial quotients $a_{j+1}$ are bounded.

### The Sharp Bandwidth Constant for One Comparison {#ou-s3-native-one-choice-sharp-bandwidth}

`ARGUED` For a readout of bandwidth $L\ge1$, the sharp one-comparison constant for the axis-circle average is $C_L=[2\min_{1\le k\le L}(1-T_k(c))]^{-1/2}$, where $c=241063/390625$ and $T_k$ is the Chebyshev polynomial. A minimizing frequency attains equality. [Frequency decomposition and integer recurrence](appendix-a-rational-orthogonal-gates.md#ou-s3-native-one-choice-sharp-bandwidth-proof).

### An Effective Power Bound for One-Choice Small Divisors {#ou-s3-one-choice-polynomial-small-divisor}

`ARGUED` For the rational loop pair let $z=e^{i\alpha}$ be the relative phase, with $0<\alpha<\pi$. The primitive polynomial of $z$ is $390625Z^2-482126Z+390625$. Both roots have modulus $1$, so its absolute logarithmic Weil height is $\log625$. For an integer $k\ge1$, take $m$ nearest to $k\alpha/(2\pi)$ and fix $\log z=i\alpha$ and $\log(-1)=i\pi$. The nonzero logarithmic form $\Lambda=k\log z-2m\log(-1)$ satisfies $|\Lambda|\le\pi$. With the Baker–Wüstholz normalization the modified heights of the two bases are $\log625$ and $\pi/2$, and the modified height of the integer coefficients is at most $\log(2k)$. Thus one can take

$$
\nu=18\cdot3!\cdot2^3\cdot64^4\log 8\cdot\log625\cdot\frac{\pi}{2},
\qquad
|1-z^k|\ge\frac{2}{\pi}|\Lambda|>\frac{2}{\pi}(2k)^{-\nu}.
$$

[Original theorem, pp. 19–22](https://gdz.sub.uni-goettingen.de/dms/resolveppn/?PPN=GDZPPN002210908) · [Frequency separation in Appendix C](appendix-c.md)

Substituting into the axis-circle modulus gives distance $O(B_s^{\nu/(s+\nu)}\eta^{s/(s+\nu)})$ from the spherical-quotient readouts at regularity budget $B_s$ and one-choice defect $\eta$. The exponent and constant are effective. The endpoint exponent $s/(s+1)$ still depends on whether the continued-fraction partial quotients of $\alpha/(2\pi)$ are bounded. The fixed algebraic rounded pair also has an infinite-order relative rotation with an algebraic eigenvalue of modulus $1$, so the same argument gives an effective power bound for that pair with its own constants. The small-divisor estimate is deterministic. Classical RH enters the separate sampling of route choices.

### Readouts with Both Left and Right One-Choice Equivalence {#ou-s3-bilateral-one-choice-quotient}

`ARGUED` For the equal-clock rotations $g,h$, require both $F(Xg)=F(Xh)$ and $F(gX)=F(hX)$ at every common frame $X$. These give right invariance under $d=g^{-1}h$ and left invariance under $gdg^{-1}$. Let $u$ be a unit axis vector of $d$, put $v=gu$, and write $H_u,H_v$ for the circles of rotations fixing the respective axes. The irrational relative angle then makes a continuous readout constant on each double coset $H_v X H_u$.

The double cosets are precisely the level sets of $z(X)=v^{\mathsf T}Xu$. The right circle fixes $Xu$, and the left circle moves it along a latitude relative to $v$. If $z(X)=z(X')$, choose $\ell\in H_v$ to send $Xu$ to $X'u$. Then $r=(\ell X)^{-1}X'$ lies in $H_u$. This includes the poles, where the latitude is a point. Thus continuous readouts with both one-choice equivalences factor exactly through $z$ on $[-1,1]$. Under a Haar frame, $z$ is uniform on this interval. Identifying the two scalar signs gives the coordinate $z^2$, with cumulative distribution function $\sqrt y$ on $[0,1]$.

Let $L=\Pi_v^L$ and $R=\Pi_u^R$ be the left and right circle-average projections. They commute, and $LR$ is the orthogonal projection onto the bilateral invariant subspace. Splitting $(I-LR)F$ into the orthogonal terms $(I-L)F$ and $L(I-R)F$ gives

$$
\|(I-LR)F\|_2^2\le
\|(I-L)F\|_2^2+\|(I-R)F\|_2^2.
$$

The relative angles agree, so each term on the right can use its own circle-regularity budget and the same small-divisor modulus.

## Distinguishing Equal-Clock Loop Words by Tangent Transport {#ou-s3-native-holonomy-free-words}

`ARGUED` The two equal-clock loops have Levi-Civita tangent transports with unit quaternion lifts $g=(43,-13,-19,11)/50$ and $h=(43,-25,-1,5)/50$. Both have log time $L=2K\log(50/11)$. They share a final leg that meets either initial leg at a right angle. Any concatenation of $n$ loops therefore keeps right joins and has total log time $nL$.

Take $i_5\in\mathbb Z_5$ with $i_5^2=-1$ and $i_5\equiv2\pmod 5$. Map the quaternion $(a,b,c,d)$ to

$$
\begin{pmatrix}
a+i_5b & c+i_5d\\
-c+i_5d & a-i_5b
\end{pmatrix}.
$$

The map respects multiplication, and projectivization removes the denominator $50$. Both numerator matrices have trace $86$ and determinant $2500$. Their eigenvalues have 5-adic valuations $0$ and $4$, giving the attracting and repelling directions. The inverse interchanges them.

`CERT` In the slope coordinate $[z:1]$, the four attracting balls $B_s$ are as follows. The ball of depth $k$ centered at $u$ consists of $z\equiv u\pmod{5^k}$.

| Letter $s$ | Center $u$ mod $125$ | Depth $k$ |
| --- | ---: | ---: |
| $g$ | $62$ | $3$ |
| $g^{-1}$ | $46$ | $2$ |
| $h$ | $38$ | $2$ |
| $h^{-1}$ | $112$ | $3$ |

Use $i_5\equiv2057\pmod{3125}$. For a matrix $\bigl(\begin{smallmatrix}A&B\\ C&D\end{smallmatrix}\bigr)$, check the fixed directions with $Cz^2+(D-A)z-B\equiv0\pmod{125}$. The valuation of $Cz+D$ distinguishes attracting from repelling. Use adjugates for the inverses. For each letter $s$, enumerate the residues $z$ modulo $3125$ in each source ball except that of its inverse, and also test $z=0$. With $v=v_5(Cz+D)$, the center $u$ and depth $k$ of the target ball satisfy

$$
Az+B-u(Cz+D)\equiv0\pmod{5^{k+v}}.
$$

For $g^{-1}$ on $B_{h^{-1}}$ and $h$ on $B_g$, $v=2$. In every other check, $v=0$. The four balls are disjoint and exclude $0$.

`ARGUED` Each letter sends the three balls other than its inverse ball, and also $0$, into its own ball. Applying a nonempty reduced word from the right moves $0$ into its first letter's ball, so the action is nontrivial. Equality of real rotations would make the relative quaternion scalar and hence trivial in $\operatorname{PGL}_2(\mathbb Q_5)$. Thus all $2^n$ positive words at log time $nL$ give distinct tangent frames. Each generator is $25^{-1}$ times a Hurwitz integer. For two distinct words of length $n$, both the sum and the difference of their lifts are nonzero Hurwitz integers scaled by $25^{-n}$. Their minimum nonzero norm is $1$, so the projective chord distance is at least $25^{-n}$. The principal rotation angle $\theta$ gives chord distance $2\sin(\theta/4)$, so the angular separation is at least $2\cdot25^{-n}$.

Read the first bit of each hexagram in the six-prime encoding, namely the bit for prime $2$. Use $0$ to select $g$ and $1$ to select $h$. Independent uniform gates give independent fair bits. Sample one positive zero ordinate through height $T$ with equal weight per analytic multiplicity and use it for the entire word. The resulting tangent-frame law differs from the fair-bit model by at most $O((2^n+1)/\log T)$ in total variation, by applying the [whole-word error bound](ch03-s04-poisson-preparations-and-clock-readouts.md) to this fixed readout. The observable in this comparison is Levi-Civita transport of the tangent frame on the round $S^3$.

### Equal proper times and gyroscope transport around rounded loops {#ou-s3-rounded-gyroscope-words}

`MODEL` The constant-speed comparison in *Quantum Geometry* §38.18.2 makes two clocks agree by matching spatial lengths and speeds. Use the two native rectangles in the static space-time $\mathbb R\times S^3_R$, with unit light speed and spatial radius $R$, and round every right corner by the same construction. The incoming cut point on the shared last edge becomes the new base. Both loops begin and end there with the same spatial tangent, so the gyroscope comparison uses a common boost.

At a vertex $p$ on the unit sphere, write $U,V$ for the perpendicular incoming and outgoing tangents. For a small cut angle $\delta>0$, set $s=\sin\delta$, $c=\cos\delta$, $A=cp-sU$ and $B=cp+sV$. In the great two-sphere through $p,U,V$, use the short small-circle arc from $A$ to $B$ with center parallel to $cp-sU+sV$. Both cut points have dot product $1/\sqrt{1+s^2}$ with the unit center and dot product $c^2$ with each other. The small circle has spherical radius $\rho$ and angular sweep $\phi$ with
$$
\tan\rho=s,\qquad \cos\phi=-s^2.
$$
In the oriented three-space $(p,U,V)$ the center's cross products with the cut points point along the required tangents. The fillet length is $R\sin\rho\,\phi$, and its geodesic curvature is $1/(Rs)$. The paths are $C^1$ and piecewise analytic.

If $\ell$ is the common dimensionless length before rounding, each new loop has length $\ell_\delta=R(\ell-8\delta+4\sin\rho\,\phi)$. Choose the common speed $v=\sin\rho$, so its Lorentz factor satisfies $\Gamma v=s$. At length $n$ all words have the same terminal point and velocity, coordinate time $n\ell_\delta/v$, and proper time $n\ell_\delta/s$. Proper acceleration is $s/R$ on the fillets and zero on the geodesic pieces, with possible jumps at the joins. A common rescaling of the proper clock matches the additive log-clock labels on this family. The [turn-duration bound](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-vector-acceleration) gives the fillet speeds allowed by a prescribed acceleration budget.

`ARGUED` Let $T$ denote the spatial unit tangent. Remove the canonical boost along $T$ from the space-time gyroscope to obtain the spatial rest vector $w$. The boosted spin has time component $\Gamma v(w\cdot T)$ and spatial component $w+(\Gamma-1)(w\cdot T)T$. Substitution into Fermi–Walker transport with constant $v$ gives the derivative per spatial arclength
$$
w'=(\Gamma-1)\big[T(w\cdot T')-T'(w\cdot T)\big].
$$
On the fillet the tangent turns through $\cos\rho\,\phi$ relative to spatial parallel transport. The spin turns in the opposite sense by $(\Gamma-1)\cos\rho\,\phi$. Relative to the terminal tangent frame the initial tangent arrives at angle $-\Gamma\cos\rho\,\phi=-\phi$. The normal to the great two-sphere stays fixed. The initial and final in-plane frames are $(T_A,V)$ and $(T_B,-U)$, where $T_A,T_B$ are the endpoint tangents. Thus the exact fillet map is
$$
\begin{aligned}
T_A&\longmapsto -s^2 T_B+c\sqrt{1+s^2}\,U,\\
V&\longmapsto c\sqrt{1+s^2}\,T_B+s^2U.
\end{aligned}
$$
On the trimmed geodesics, transport from unit endpoints $x$ to $y$ sends $w$ to $w-(w\cdot y)(x+y)/(1+x\cdot y)$. Use the same formula on the shared short arc to express the rounded rotations in the original base frame. For a comparison confined to an oriented plane, let $\eta$ be the difference in total signed tangent turn. At constant Lorentz excess $g=\Gamma-1$, suppose the two-route pointer difference is $\delta-g\eta$ modulo $2\pi$, with the same angular offset $\delta$ at both settings. Set $d$ equal to the shorter angular distance from $h\eta$ to zero. Of the readings at $g$ and $g+h$, at least one is at distance $d/2$ or more from coincidence. Over all offsets this bound is attained by placing zero at a midpoint of their shorter arc. When $h=2$ and $2\eta$ is an odd multiple of $\pi$, the readings are antipodal and the guarantee is $\pi/2$. Use settings with $g,g+h\ge0$ to realize them as Lorentz excesses. A fixed path pair retains its own $\delta$. [Frozen two-speed minimax](lean:D5/S3/Geometry/WrappedGyroscope/TwoSpeedSeparation.two_speed_minimax) · [Frozen antipodal case](lean:D5/S3/Geometry/WrappedGyroscope/TwoSpeedSeparation.odd_quarter_turn_antipodes). See also the [three-address example under a separately prescribed planar readout law](appendix-a-two-shape-tangent-clocks.md#ou-three-ordered-planar-pointers).

Take $t_m=35^m/(1+35^{2m})$, $s_m=2t_m/(1+t_m^2)$ and $c_m=(1-t_m^2)/(1+t_m^2)$. The exact matrices lie in $F(\sqrt{1+s_m^2})$, where $F=\mathbb Q(\sqrt3,\sqrt{14})$ comes from the edge overlaps $1/2,11/25$. The rational squareclasses with a square root in $F$ are $1,3,14,42$. The number $1+s_m^2$ excludes class $3$ modulo $5$ and excludes $14,42$ by its zero $7$-adic valuation. A rational root $d>0$ would make $(d-c_m,d+c_m,2)$ a rational right triangle of area $s_m^2$, which scales to area one, excluded by Fermat's right-triangle theorem. The new square root therefore generates a quadratic extension of $F$.

`CERT` The choice $m=2$ already suffices. It gives $s=3676533700/2251879892501$ and $c=2251876891251/2251879892501$. Work in $\mathbb Q_5(\sqrt3)$ with the roots of $14$ and $1+s^2$ reducing to $2$ and $1$ modulo $5$. For either rounded matrix $M$, use the projective quaternion chart with real part $43$. Its vector is $43(M_{32}-M_{23},M_{13}-M_{31},M_{21}-M_{12})/(1+\operatorname{tr}M)$. Applying the preceding fillet and geodesic formulas to the two loops gives residues $(43,612,606,11)$ and $(43,600,624,5)$ modulo $625$. These agree with the earlier unrounded numerators in the same chart. The twelve noninverse ball transitions and the four images of the outside seed require precision at most $5^4$, since the possible denominator valuations in those checks are $0$ and $2$. The original inclusions therefore hold with these rounded parameters in the local field. The number-field embedding then gives $2^n$ distinct real gyroscope rotations for every $n$ at the same terminal position and both clock readings. [The original four projective balls](#ou-s3-native-holonomy-free-words)

The shared last geodesic also allows the observation point to move into its interior. At each reading time both routes coincide on an open time interval about that point, so position and all its time derivatives agree there. Moving the base conjugates both gyroscope rotations by the same geodesic transfer, preserving word separation and the spectrum.

`ARGUED` For the rounded transports with $m=2$, the least common algebraic-integer denominator of the two rotation matrices is $D=5^4\cdot2251879892501^8$. Both matrices belong to $SO(3)$ under each embedding of their totally real degree-eight field. For two distinct $n$-letter route words, choose a nonzero entry difference $x$. Then $D^n x$ is an algebraic integer, and its other seven conjugate entry differences before scaling have magnitude at most $2$. Hence $1\leq|\operatorname{Norm}(D^n x)|\leq 2^7 D^{8n}|x|$. If the principal rotation distance is $\theta$, the difference of the two matrices has operator norm $2\sin(\theta/2)\leq\theta$. Thus $\theta\geq 2^{-7}D^{-8n}$. At this clock reading, nearest-rotation decoding identifies the route word uniquely whenever the angular error is uniformly less than $2^{-8}D^{-8n}$. For the denominator check, express the matrix entries over the square roots of $3$, $14$, and $a^2+b^2$, with $s=a/b$ in lowest terms. For each entry $x$, the product of $X-D\sigma(x)$ over the eight sign embeddings has integer coefficients. The norm of the first loop's $(1,1)$ entry has reduced denominator $D^8$, which forces the common integer multiplier.

Freeness makes the two relative rotations in the two-step comparison infinite order and noncommuting. Their rotation circles generate a dense subgroup of $SO(3)$. The relative matrices are algebraic, so the same symmetric spectral-gap argument gives $\|P^2\|_{L^2_0}<1$ for the fixed physical parameters. The small-ball estimate then applies at exact common proper times. The earlier total-variation bound transfers when a single ordinate's gate word chooses the loops. This construction realizes the equal-length constant-speed principle in a round static product. A specified planar S-arc needs a map relating its routes and transport to that product. [Two-step covering at fixed clock readings](#ou-s3-native-holonomy-mixing)

### One Fixed Analyzer Separates Rounded Loop Words {#ou-s3-rounded-single-analyzer}

`ARGUED` Take the two free rounded loops for $m=2$, whose rotation matrices are defined over the totally real field $F'=\mathbb Q(\sqrt3,\sqrt{14},\sqrt{1+s^2})$, where $s=\sin\delta$. In the same calibrated tangent frame, initialize the gyroscope along a unit vector $a$ and, on returning to the basepoint, measure $M(W)=a^{\mathsf T}Wa$ along that direction, where $W$ is the rounded transport rotation. By Rodrigues' formula, the symmetric part of a nonidentity rotation determines its principal angle and unoriented axis line, leaving the possibilities $W$ and $W^{-1}$. Freeness makes distinct positive words distinct rotations and excludes the inverse of a nonempty positive word from the positive words. It also excludes half-turns for nonempty positive words, so their symmetric parts have spectrum $(1,c,c)$ with $c>-1$. Negating such a matrix removes the eigenvalue $1$, so two positive-word symmetric parts cannot be negatives of one another.

Take $t=2^{1/7}$, $b=(1,t,t^3)^{\mathsf T}$, $A_t=1+t^2+t^6$ and $a=b/\sqrt{A_t}$. Over $F'$, the quadratic form of any nonzero symmetric matrix evaluated on $(1,X,X^3)^{\mathsf T}$ is a nonzero polynomial, with its six independent coefficients at degrees $0,1,2,3,4,6$. Since $X^7-2$ satisfies Eisenstein's criterion and $[F':\mathbb Q]=8$, the compositum $F'(t)$ has degree $56$, so $t$ has degree $7$ over $F'$. Applying this to the difference and the sum of the two symmetric parts shows that both $M(W)$ and the squared intensity $M(W)^2$ distinguish any two positive words.

For two distinct words of length $n$ and $k=1,2$, form the nonzero algebraic integer $D^{kn}[(b^{\mathsf T}Wb)^k-(b^{\mathsf T}W'b)^k]$, where $D=5^4\cdot2251879892501^8$. Under each embedding, $W,W'$ remain real orthogonal matrices, and every conjugate of $t$ has modulus $t$, so $\|\sigma(b)\|^2=A_t$. By Cauchy–Schwarz, each conjugate of the algebraic integer has modulus at most $2D^{kn}A_t^k$. Its norm is a nonzero integer, giving

$$
|M(W)^k-M(W')^k|\ge 2^{-55}D^{-56kn}A_t^{-56k}.
$$

At the same clock reading, nearest-reading decoding uniquely identifies the positive word if absolute error in the $k$th readout is strictly less than $2^{-56}D^{-56kn}A_t^{-56k}$. For squared intensity, this gives the threshold $2^{-56}D^{-112n}A_t^{-112}$.

`ARGUED` Fix a single Bernoulli measurement channel. Hold the unknown word fixed among the $N=2^n$ positive words of length $n$, and repeat it independently on each copy, with success probability $p_w$. If decoding has error at most $\epsilon\in(0,1/2)$ for every word, the copy distributions of any two words have total variation distance at least $1-2\epsilon$. Words with the same probability are indistinguishable. For distinct probabilities, sorting $\chi_w=\arcsin\sqrt{p_w}$ gives a pair at distance $d\le\pi/[2(N-1)]$. The Hellinger affinity for this pair on $m$ copies is $\cos^m d$, so their total variation distance is at most $\sqrt{1-\cos^{2m}d}$. For $N\ge3$, the bound $-\log\cos d\le d^2$ gives

$$
m\ge \frac{2(N-1)^2}{\pi^2}\log\frac{1}{4\epsilon(1-\epsilon)}.
$$

When the probabilities can be designed freely, space the angles $\chi_w$ uniformly in $[0,\pi/2]$ at spacing $h=\pi/[2(N-1)]$. In maximum-likelihood decoding, a candidate at distance $jh$ can match or exceed the true word's likelihood with probability at most $\cos^m(jh)\le e^{-mj^2h^2/2}$. This follows by applying Markov's inequality to the square root of the likelihood ratio on the support of the true distribution. Summing over competitors bounds the error for every word by $2e^{-mh^2/2}/(1-e^{-mh^2/2})$. Thus $m\ge (2/h^2)\log(1+2/\epsilon)$ suffices. With freely designed probabilities, the worst-case copy count at fixed error is $\Theta_\epsilon(4^n)$. The algebraic analyzer above has squared-intensity probability separation at least $\tau_n=2^{-55}A_t^{-112}D^{-112n}$, so nearest-probability decoding from the empirical mean succeeds with $m\ge 2\tau_n^{-2}\log(2/\epsilon)$.

Sample one positive zero ordinate through height $T$ with equal weight per analytic multiplicity. Use it to generate the six-prime word and select the route by the first bit of each hexagram. Every positive word has positive probability if the total variation distance of the bit law from the fair-bit law is strictly below $2^{-n}$. The whole-word bound makes $4^n=o(\log T)$ sufficient. The copy counts apply to repeated measurements of the same word after selection.

### Fixed Analyzers with Error Bounds at Every Word Length {#ou-s3-rounded-stable-axis}

`ARGUED` Take the two free rounded loops at $m=2$. Their rotation matrices lie in a totally real degree-eight field and have common algebraic-integer denominator $D=5^4\cdot2251879892501^8$. For distinct $n$-letter positive words, write $W,V$ for their rotations and set $Q_\pm=\operatorname{Sym}(W\pm V)$. Freeness rules out equal and inverse rotations, so $Q_-\ne0$. Multiplication by $2D^n$ makes the entries of $Q_-$ algebraic integers, and each entry before scaling has conjugates of magnitude at most $2$. Taking the field norm of a nonzero entry gives $\|Q_-\|_{\mathrm{op}}\ge 2^{-15}D^{-8n}$.

Rodrigues' formula gives $Q_+=cI+H$, where $c=\cos\theta_W+\cos\theta_V$ and $H$ is positive semidefinite with rank at most $2$ and trace $2-c$. Thus $c$ is an eigenvalue and the largest eigenvalue is at least $1+c/2$, giving $\|Q_+\|_{\mathrm{op}}\ge\max(|c|,1+c/2)\ge2/3$. Rotations about two orthogonal axes with both angle cosines equal to $-1/3$ attain this bound in $SO(3)$.

For any nonzero real symmetric matrix $Q$, a uniform axis $a$ on $S^2$ satisfies $\Pr(|a^{\mathsf T}Qa|\le\epsilon\|Q\|_{\mathrm{op}})\le C\sqrt{\epsilon}$, where $C=4\sqrt{6/\pi}$. Write $a$ as the normalized direction of a standard three-dimensional Gaussian $G$. Its radius and direction are independent, and $\Pr(\|G\|^2\le6)\ge1/2$. The intersection of the small quadratic form event with this radius event implies $|G^{\mathsf T}QG|\le6\epsilon\|Q\|_{\mathrm{op}}$. In an eigenbasis, fix the other two coordinates. The square of the Gaussian coordinate for an eigenvalue of largest magnitude must lie in an interval of length at most $12\epsilon$. The allowed coordinate values have total length at most $2\sqrt{12\epsilon}$. Bound their probability by the maximum standard Gaussian density times this length and divide by the probability of the radius event.

At depth $n$ there are at most $4^n$ quadratic forms. Put $c_0=1/(4C)$ and $\epsilon_n=c_0^2 2^{-4n}n^{-4}$. The total probability of the excluded events is at most $C c_0\sum_{n\ge1}n^{-2}<1/2$. Fix any axis outside those events, and write $M(W)=a^{\mathsf T}Wa$. At every positive depth the gaps satisfy

$$
\begin{aligned}
|M(W)-M(V)| &> 2^{-15}c_0^2D^{-8n}2^{-4n}n^{-4},\\
|M(W)^2-M(V)^2| &> \frac{2}{3}\,2^{-15}c_0^4D^{-8n}2^{-8n}n^{-8}.
\end{aligned}
$$

The second gap is the product of the readouts of $Q_-$ and $Q_+$. Both gaps strictly exceed their displayed bounds, so nearest-reading decoding identifies the word uniquely with absolute error up to and including half the corresponding right-hand side.

### Tangent-Frame Projection Laws at Exact Clock Times {#ou-s3-rounded-projected-law}

`ARGUED` For either equal-clock pair with a two-step spectral gap, let $P$ be its fair right-translation average and write $\|P^n\|_{L^2_0(SO(3))}\le s_n=q^{\lfloor n/2\rfloor}$ with $0<q<1$. Fix an initial unit direction $a$. Lifting a sphere function $f$ to $F(W)=f(Wa)$ is isometric, since a Haar rotation sends $a$ to a uniform direction on the sphere. Under this lift the sphere transition $Uf(x)=[f(gx)+f(hx)]/2$ becomes the left-translation average. Group inversion conjugates that average to $P^*$, so $\|U^n\|_{L^2_0(S^2)}\le s_n$.

Smooth the initial direction uniformly over the spherical cap centered at $a$ of angular radius $0<r\le1$, then use the same gate word. Rotations preserve distance, so the final directions are at angular distance at most $r$. The cap has uniform spherical probability $V_2(r)=(1-\cos r)/2$. The smoothed density evolves by $(U^*)^n$, so its terminal distribution is within $\tfrac12 s_n\sqrt{1/V_2(r)-1}=\tfrac12 s_n\cot(r/2)\le s_n/r$ of uniform in total variation.

For any unit analyzer $b$, the Haar signed projection $X=b^{\mathsf T}Wa$ is uniform on $[-1,1]$. The Haar squared intensity $Y=X^2$ has cumulative distribution function $\sqrt y$ for $0\le y\le1$. Both threshold events can be handled in the signed coordinate. Squared intensity uses the interval $[-\sqrt y,\sqrt y]$. The coupling changes the signed coordinate by at most $r$. Expanding or contracting an interval by $r$ changes its Haar probability by at most $r$, including when the contracted interval is empty. Thus both cumulative distribution functions have uniform error at most $r+s_n/r$. Taking $r=\sqrt{s_n}$ gives $2\sqrt{s_n}$ uniformly in the initial direction and the analyzer.

Sample a positive zero ordinate through height $T$ with equal weight per analytic multiplicity, use it for the whole six-prime gate word, and select the route by the first bit of each gate. Total variation cannot increase under deterministic readout, so the error in each distribution increases by at most $C_{\mathrm{RH}}(2^n+1)/\log T$. [Whole-word error bound](ch03-s04-poisson-preparations-and-clock-readouts.md) Let $\beta=-\tfrac12\log q$. Taking an integer depth $n=(\log\log T)/(\beta/2+\log 2)+O(1)$ gives uniform error $O((\log T)^{-\beta/(\beta+2\log 2)})$ for both cumulative distribution functions.

## Full Spinor Endpoints and Turn Moments {#ou-isotropic-full-endpoints}

`MODEL` How much information about a turn survives when the observer sees only the final position after many pairs of arcs? Start at a fixed spinor on the unit $S^3$. Reset the frame isotropically and independently before each of $N$ pairs. Choose equal legs with $\cos^2 a=s=\exp(-t/N)$, so their total logarithmic clock reading is $t>0$ in units $K=1$. Draw the turn cosine $Z$ independently with the same law in each pair, using the tangent toward the start of the pair as reference. Its endpoint has inner product $s+(1-s)Z$ with that start. Compare this with one isotropic direct leg of cosine $s$ per pair.

`ARGUED` The limiting endpoint distributions agree exactly when $\mathbb E Z=0$. To see what the observer loses, write $P_\ell(\cos u)=\sin((\ell+1)u)/[(\ell+1)\sin u]$. For two successive isotropic steps the average of this polynomial in the final radial coordinate is the product of the separate averages. Integrating the intermediate tangent coordinate uniformly from $-1$ to $1$ gives this identity. Since $P_\ell'(1)=\ell(\ell+2)/3$, the broken path's limiting average from the initial pole is $\exp[-\ell(\ell+2)(1-\mathbb E Z)t/3]$. These polynomials determine an isotropic law. The mean inner product with the starting spinor, the degree-one reading, distinguishes every nonzero mean turn cosine.

With mean turn cosine zero and $s\ge1/2$, the quadratic endpoint moment uniquely determines the turn variance $v$. This angle condition holds for all sufficiently large $N$ at fixed $t$. The single-pair multiplier $[4s^2-1+4v(1-s)^2]/3$ is then nonnegative and strictly increasing in $v$. At $s=1/4$ and $N=2$, variances $0$ and $2/3$ both give a final quadratic moment of $1/16$. Let $B_N,D_N$ be the broken and direct averages of $P_2(x)=(4x^2-1)/3$ at the endpoint. The single-pair difference is $4v(1-s)^2/3$. Taking the $N$th powers gives $N(B_N-D_N)\to(4v t^2/3)e^{-8t/3}$. Independent uniform second tangents give $v=1/3$. Exact right turns give $v=0$. The same limiting position law can therefore hide a difference measurable at order $1/N$.

`ARGUED` At finite $N$, can the full distribution of final positions recover the turn distribution inside one pair? Keep the same independent isotropic resets and known equal leg angle $0<a<\pi/2$. Put $X=\cos^2 a+\sin^2 a\,Z$. The recorded radial moments are $(\mathbb E P_\ell(X))^N$. For odd $N$ the real roots recover every polynomial moment of $X$. For even $N$ recovery for **every** turn law is possible exactly when $a\le\pi/4$. Above that threshold the allowed interval $[\cos(2a),1]$ contains two distinct opposite values $x,-x$. Point masses at these values give the same final law because $P_\ell(-x)=(-1)^\ell P_\ell(x)$. At $a=\pi/3$, for instance, the turn cosines $0$ and $-2/3$ give that ambiguity for every even $N$.

For the recovery argument below the threshold, including its boundary, put $u=\arccos X\le\pi/2$. Mix the uniform intervals $[-u,u]$ with weight $u/\sin u$ over the angle law, using unit mass at zero when $u=0$. The resulting even measure has Fourier coefficient $\mathbb E P_{k-1}(X)$ at each positive integer $k$. Two candidate laws with identical even-power data therefore give self-convolutions with identical nonconstant Fourier coefficients on the circle. Both self-convolutions are supported on $[-\pi,\pi]$. Before convolution, each interval mixture has bounded density near $\pm\pi/2$, so its convolution assigns $O(h^2)$ mass within distance $h$ of either endpoint $\pm\pi$. The only possible difference on the circle is a constant density, which this endpoint estimate forces to vanish. The two convolutions thus agree on the line. Their real Laplace transforms have unique positive square roots, giving the same interval mixture and hence all the same moments of $X$. This recovery uses exact endpoint distributions.

`MODEL` If the only available detector measures the mean inner product with the starting spinor, the number of pairs can be chosen to control the error. Let $\mu=\mathbb E Z$, $d=\sin^2 a$, and $0<a<\pi/4$. After $N$ independently reset pairs the reading is $M_N(\mu)=[1-d(1-\mu)]^N$. Its least slope over $[-1,1]$ is $L_N=Nd(1-2d)^{N-1}$. The sharp worst-case factor converting a small error in the mean inner product into an error in $\mu$ is $1/L_N$.

`ARGUED` The ratio $L_{N+1}/L_N=(1+1/N)(1-2d)$ gives the best integer choice $N=\lfloor 1/(2d)\rfloor$, with the preceding integer also optimal when $1/(2d)$ is an integer. As $a\to0$ this choice gives $L_N\to1/(2e)$. One pair alone has slope $d\to0$. Repeating on the scale $N\sim 1/(2a^2)$ therefore keeps the conversion of detector error bounded, at the stated cost in arc pairs. The first moment measures the mean turn cosine. A distribution supported equally on opposite nonzero turn cosines also has mean zero.

`ARGUED` Higher moments of the turn cosine cost more to resolve with an endpoint detector of fixed degree. Compare two fixed turn laws in the same reset experiment. Suppose their moments through degree $m-1$ agree, with $m\ge2$, common mean $\mu<1$ and nonzero difference $\Delta_m$ at degree $m$. Read $P_m$ of the final radial coordinate. Put $d=\sin^2 a$, $b=m(m+2)(1-\mu)/3$ and $c_m=2^m/(m+1)$. The one-pair difference is exactly $c_m d^m\Delta_m$, by the leading coefficient of $P_m$. Each one-pair mean is $1-bd+O(d^2)$. Over all positive integer pair counts, the largest absolute difference between final means is therefore asymptotic to $c_m|\Delta_m|d^{m-1}/(be)$ as $d\to0$. Taking $Nd\to1/b$ attains this value.

Indeed the difference of the $N$th powers equals the one-pair difference times $N\xi^{N-1}$, where $\xi$ lies between the two means. For $Nd\to t$ the rescaled factor $dN\xi^{N-1}$ tends to $t e^{-bt}$. It tends to zero if $Nd\to\infty$. For example, an exact right turn and an independent uniform second tangent have common mean zero and variance difference $1/3$. Even the best depth for the quadratic detector gives contrast asymptotic to $\sin^2 a/(6e)$. The detector's absolute precision must improve at this scale to resolve the variance from its final mean.

## Delays on a Shared Zeta-Zero Clock {#ou-isotropic-shared-phase}

`MODEL` A shared zeta-zero clock can register random bends that disappear from the limiting endpoint law. In the isotropic reset experiment choose $\cos^2 a=e^{-t/N}$, draw independent, identically distributed turn cosines with mean zero and variance $v>0$, and fix $t>0$. In units $K=1$ the two equal legs of each pair read $t/N$ together. For that same pair measure its actual endpoint cosine $X_j=e^{-t/N}+(1-e^{-t/N})Z_j$ and assign the direct arc between those endpoints the reading $-\log X_j$. This is defined for all sufficiently large $N$. The accumulated difference is $\delta_N=-\sum_j\log X_j-t$. Retain one independently sampled signed ordinate $\gamma$ from the four-center Poisson preparation across both records, and measure their mean phase deficit $L_N=\mathbb E(1-\cos(\gamma\delta_N))$.

`ARGUED` The full signed clock law has $1-\Re F(x)\sim(A/2)|x|\log(1/|x|)$ at zero, where $A$ is the [Poisson short-delay coefficient](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). The turn fluctuations obey $\sqrt N\,\delta_N\Rightarrow\mathcal N(0,t^2v)$. Consequently

$$
L_N\sim\frac{At}{4}\sqrt{\frac{2v}{\pi}}\,\frac{\log N}{\sqrt N}.
$$

Indeed the leading random term in $\delta_N$ is $-(t/N)\sum_j Z_j$, with a uniform $O(1/N)$ remainder. The rescaled differences have bounded second moments, so their absolute first moments converge to $t\sqrt{2v/\pi}$. Substitution into the cusp gives the displayed coefficient. If the apparatus restricts the sampled ordinate to a fixed finite set, then $NL_N\to t^2v\,\mathbb E(\gamma^2)/2$. Thus the zero sampling and the choice to read out each pair's direct arc both affect the measured decay rate.

## Fixed-Axis Hopf Observations {#ou-isotropic-fixed-hopf}

Which turns can the fixed-axis Hopf readout of §38.18 distinguish? Start at the unit spinor $1$ and prepare independent, identically distributed isotropic arc pairs with known leg angles $0<a,b\le\pi/2$. Measure the turn cosine $Z$ from the tangent pointing back toward the start of the pair. Its endpoint has real part $W=\cos a\cos b+\sin a\sin b\,Z$ in the frame of that start. Each trial records $q n\bar q$ after $N\ge1$ pairs, with $n$ a fixed unit imaginary axis. The endpoint law is invariant under rotations about $n$, so the polar reading $T=n\cdot(q n\bar q)$ carries the entire spherical distribution. Keeping the full oriented vector and calibrating the hemisphere also allows [single-trial inversion at known latitude](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-signed-score-interval).

`ARGUED` Let $L_\ell$ be the Legendre polynomial with $L_\ell(1)=1$ and $U_j$ the Chebyshev polynomial of the second kind. The mean action of one pair on degree-$\ell$ spherical harmonics commutes with rotations and hence is scalar. A spinor with real part $\cos u$ rotates by $2u$, giving trace $\sum_{m=-\ell}^{\ell}e^{2imu}=U_{2\ell}(\cos u)$ in that degree. Taking the normalized trace and composing independent pairs gives

$$
\mathbb E L_\ell(T)=\left(\frac{\mathbb E U_{2\ell}(W)}{2\ell+1}\right)^N .
$$

For odd $N$ the real root is unique. As $U_{2\ell}(W)$ has degree $\ell$ in $W^2$ with nonzero leading coefficient, the spherical endpoint law determines exactly the distribution of $|W|$. Recovery of every turn law holds precisely when $a+b\le\pi/2$, where $W\ge0$. Above that bound the allowed interval $[\cos(a+b),\cos(a-b)]$ contains two distinct opposite values. Two fixed turns can then give identical readings in distribution.

Even when $a=b=\pi/4$ gives $W=(1+Z)/2\ge0$, an even $N$ can confound two preparations. One always takes $W=0$. The other takes $0$ with probability $1/3$ and $\sqrt3/2$ with probability $2/3$. Write $k=2\ell+1$. Their single-pair scalars are $\sin(k\pi/2)/k$ and $[\sin(k\pi/2)+4\sin(k\pi/6)]/(3k)$. Checking odd $k$ modulo $12$ gives identical scalars when $3\nmid k$ and opposite signs when $3\mid k$. Thus the entire Hopf endpoint laws agree at every even $N$. The first-degree scalars are $-1/3$ and $1/3$, which distinguish the preparations at every odd count. This inference requires exact population distributions, a calibrated start and an independent directional reset between pairs.

A fixed-axis detector also allows recovery at even counts for sufficiently short legs. Put $d=\pi/4$ and $u=\arccos W$. If $a+b\le d$, the combined displacement $v$ of two arc pairs is at most $2d=\pi/2$. Raising each observed even power to the nonnegative power $2/N$ gives the Hopf harmonic moments for two pairs. They determine $|\cos v|=\cos v$ and hence the law of $v$. For $t>0$ put $\phi_t(u)=\sinh(tu)/(t\sin u)$, taking its continuous value at zero. Conditional on pair displacements $u,w>0$, the dot product of the two independent uniform axes is uniform on $[-1,1]$. Thus $v$ has density $\sin v/(2\sin u\sin w)$ on $[|u-w|,u+w]$. Integration gives $\mathbb E\phi_t(v)=(\mathbb E\phi_t(u))^2$, including zero displacements by continuity. Taking the positive square root and continuing analytically in $t$ to the integer frequencies $t=ik$ gives all the single-pair Chebyshev moments. This recovers the turn law through the boundary $a+b=d$.

`ARGUED` For equal legs $a=b$, recovery of every turn law at an even count holds precisely when $a\le\pi/8$. To see why ambiguity begins immediately beyond the boundary, choose $0<\delta<\min(2a-d,d/4)$. Put $S(u)=2\sin(4(d-u))\sin(d-u)$ on $0<u<d$, set it to zero beyond that interval and extend it oddly. Convolution with the uniform density on $[-\delta,\delta]$ gives a function $A$ strictly positive on $(0,d+\delta)$. On the positive half of its support, $S(u)=\cos(3(d-u))-\cos(5(d-u))$. Sine integration shows that the sine transform of $A$ vanishes at odd frequencies $k\equiv3,5\pmod8$ except at $k=3,5$.

Take a nonzero smooth function compactly supported in $(\delta/4,\delta/2)$ and form its odd extension $g$. Apply $(\partial_u^2+9)(\partial_u^2+25)$ to $[g(u+d)+g(u-d)]/2-\cos(d)g(u)$ and call the result $D$. Its sine transform contains the factor $(9-k^2)(25-k^2)(\cos(kd)-\cos d)$, which vanishes at all remaining odd frequencies and at the two exceptions. The function $D$ is nonzero and its support on the positive half-line lies compactly inside the region where $A>0$. For sufficiently small $\epsilon>0$ the functions $\sin u\,[A(u)\pm\epsilon D(u)]$ give distinct nonnegative densities on the positive half-line. They have a common normalizing constant because the perturbation vanishes at frequency $k=1$. In each odd frequency at least one of the two transforms vanishes. The normalized rotation traces of the two densities therefore have equal squares. Both densities fit inside the attainable interval $[0,2a]$ and give the same even-count Hopf endpoint law. For unequal legs $a+b\le d$ still suffices for recovery, while the lower end of the attainable displacement interval also depends on $|a-b|$.

Unequal legs can allow recovery of every turn law even at larger displacements. For example, $a=\pi/3,\ b=\pi/24$ give the displacement interval $[7\pi/24,3\pi/8]$. In general put $l=|a-b|$ and $h=a+b$ and suppose $\pi/4<l<h<\pi/2$. If $h-l\le\pi-2h$, the fixed-axis readout at an even count uniquely determines the turn law.

`ARGUED` Write $\mu$ for the law of the single-pair displacement $u$ and put $\nu(du)=\mu(du)/\sin u$. For odd $k$ the even-count data give $2(\int\sin(ku)\,\nu(du))^2$. The product-to-sum identity expresses this as the cosine moment at $k$ of one positive measure. This measure is the sum of the images of $\nu\otimes\nu$ under $|u-w|$ and $\pi-u-w$. They are supported on $[0,h-l]$ and $[\pi-2h,\pi-2l]$. Both intervals lie strictly below $\pi/2$, so the odd cosine moments determine the sum. Indeed $\cos((2j+1)x)$ is $\cos x$ times a degree-$j$ polynomial in $\cos^2x$ with nonzero leading coefficient. When the intervals are disjoint, restriction gives the second image directly. Even if they touch at one endpoint, each image carries half the total mass, fixing the allocation of any atom there. Reflecting the second image gives the real-line self-convolution $\nu*\nu$. The positive square root of its bilateral Laplace transform on the real axis determines $\nu$. Multiplication by $\sin u$ then recovers $\mu$.

**Three timed readings of a two-zero preparation (`MODEL / ARGUED / CERT`).** A squared projection along a fixed direction can also distinguish routes at selected points along an arc. Use [@thm-ou-ch03-imported-rh] for the critical-line input and take two certified positive zero ordinate intervals, centered at $21.022040$ and $14.134725$ with radius $10^{-6}$ each. Their Cayley angles $a=2\arctan(1/(2\gamma))$ give the two seams $a_1<a_2$. Choose either with equal probability and discard the height label at readout. Both routes start at $1$ and travel at unit speed to arclength $L=\arctan(1/8)$. The direct route follows $e^{jt}$. The broken route follows the same arc to $a$, turns at a right angle, and then follows $e^{k(t-a)}e^{ja}$. Use the same unit analyzer $n$ for both routes and all times, and read the population mean of $(n\cdot(qk\bar q))^2$. [Zero ordinate intervals in the appendix](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Let $D_t$ and $B_{a,t}$ be the unit Hopf vectors of the two routes. Between the seams only the earlier one contributes to the mean difference, which is $(n\cdot(D_t-B_{a_1,t}))(n\cdot(D_t+B_{a_1,t}))/2$. Choose $\tan t_1=1/19$, $\tan t_2=1/16$, and $\tan t_3=1/10$ in advance. The first two readings fall between the seams. At each time the zero directions lie in two planes, so only their four pairwise intersection lines can be blind at both times.

The third reading falls beyond both seams. Along unit directions on those four lines, in difference–difference, difference–sum, sum–difference, and sum–sum order, the direct-minus-broken mean difference multiplied by $10^9$ lies in $[-54031,-53928]$, $[-21582,-21580]$, $[-26637,-26636]$, and $[41176,41179]$, respectively. Thus for every fixed analyzer at least one reading distinguishes the routes. For any two times the two mean differences are traceless quadratic forms in three dimensions and have a common zero direction. Three times are therefore the minimum for this two-zero preparation. [Derivation of the common zero and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273582560)

### Choosing coordinates to recover the rotation of one spinor {#ou-adaptive-hopf-coordinate-recovery}

With a fresh copy of the same spinor at every setting, two calibrated gate instructions turn a signed Hopf reading into a coordinate of the rotation matrix. Five adaptively chosen coordinates determine the rotation matrix of an individual input and hence its spinor up to the overall sign $q\sim -q$. [Spinor readout with labeled gates, including coordinate selection, error bounds, and a four-reading counterexample](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-labeled-gate-spinor-readout)

### Aperture threshold for unoriented Hopf readouts {#ou-unoriented-hopf-layer}

`ARGUED` Fix two nonparallel unit imaginary axes $n,m$. The endpoint spinor lies on the known polar layer $q=\cos c+u\sin c$, where $0<c<\pi/2$ and $\lVert u\rVert=1$. The instrument reports the unoriented lines spanned by $qn\bar q$ and $qm\bar q$, with both axis labels retained. The readout is injective on the entire layer exactly when $c<\pi/4$.

If $q,r$ give the same reports, conjugation by $\bar q r$ preserves both input lines. A nonidentity spatial rotation with angle other than $\pi$ has only one real invariant line, so distinct endpoints can differ only by a half-turn. A half-turn fixes vectors on its axis and reverses vectors in the perpendicular plane. For nonorthogonal $n,m$, its axis must lie along $n\times m$. For orthogonal $n,m$, its axis can lie along $n$, $m$, or $n\times m$. The identity rotation has spinor lifts $\pm1$, and the fixed positive real part excludes $r=-q$.

For any allowed unit half-turn axis $w$, we have $r=\pm qw$. Since $\operatorname{Re}(qw)=-\sin c\,(u\cdot w)$, a choice of sign puts $r$ on the same layer exactly when $|u\cdot w|=\cot c$. There is no solution for $c<\pi/4$. At equality take $u=w$, and for $c>\pi/4$ take $u$ on a cone satisfying the equation. Both cases give distinct endpoints on the same layer with identical reports. For two equal orthogonal arc legs with $\cos c=\cos^2 a$, the first ambiguous leg angle is $a=\arccos(2^{-1/4})$.

A third labeled unoriented axis can remove all these ambiguities. For example, take $n=(1,0,0)$, $m=(1,1,0)/\sqrt2$, and third axis $(1,1,1)/\sqrt3$. The half-turn about the common normal to the first two axes sends the third axis to a different line. With three mutually orthogonal axes, a half-turn about any coordinate axis still preserves all three lines. [Half-turn classification and aperture derivation for unoriented readouts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285708663)

## Double-Gate Clock Equivalence and Hopf Transport {#ou-hopf-clock-equivalence}

With an unknown preparation phase, whether a known gate preserves the clock equivalence depends on where it acts. For a known seed whose three coordinates of $R_{q_*}i$ have nonzero, pairwise distinct absolute values, repeat all [four labelled settings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings) on the same unknown bilateral gate at $t_k=\phi+2\pi k/3$, $k=0,1,2$, with one common unknown offset $\phi$. The twelve readings recover the constant and the two first-harmonic coefficients relative to that offset. The two placements use the setup for [clock readouts on Poisson preparations](ch03-s04-poisson-preparations-and-clock-readouts.md).

[Double-gate clock equivalence and Hopf transport derivations](appendix-a-native-gate-calibration-and-clocks.md#ou-hopf-clock-equivalence-details)

## Timing Correlated Turns {#ou-isotropic-correlated-turns}

`ARGUED` Correlating turns from one pair to the next cannot cancel the **mean** excess of the direct-arc logarithmic clock if the average turn cosine is zero. Here $s=\cos^2 a>1/2$ with $a>0$, $k=(1-s)/s$, and $f(z)=-\log(1+kz)$. Choose a pair uniformly from the record and call its turn cosine $Z$. If $\mathbb E Z=0$ and $v=\mathbb E Z^2$, the mean clock excess per pair satisfies the sharp bounds

$$
\frac{v f(1)+f(-v)}{1+v}\ \le\ \frac{\mathbb E\delta_N}{N}\ \le\ \frac{v f(-1)+f(v)}{1+v}.
$$

The two bounds are attained by turn laws supported on $\{-v,1\}$ and $\{-1,v\}$, respectively, with the probabilities fixed by the zero mean. To obtain the lower bound, match a quadratic to $f$ and its derivative at $-v$ and to $f$ at $1$. The interpolation error has the sign of $f'''(z)(z+v)^2(z-1)$ with the third derivative evaluated at an intermediate point. It is nonnegative. Contact at $v$ and $-1$ gives the upper bound. Strict convexity of $f$ makes zero mean excess possible only if every pair turns exactly at a right angle almost surely. No independence between pairs is required here.

`MODEL` Correlations do change the spectral signal. Take sufficiently large even $N$ at fixed $t>0$ and put $s=e^{-t/N}$, and prescribe opposite turn cosines $+z,-z$ in each consecutive pair of pairs, with $0<z\le1$. Their order may be chosen by a fair coin. Then $\delta_N=-(N/2)\log(1-k^2z^2)\sim t^2z^2/(2N)$ on every record. The short-delay expansion for the same shared four-center clock gives mean phase deficit asymptotic to $(At^2z^2/4)(\log N)/N$. The preceding independent-turn experiment can have exactly the same single-turn distribution and a different rate of decay.

[Return to the constant-speed clock and parallel transport experiment.](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)
