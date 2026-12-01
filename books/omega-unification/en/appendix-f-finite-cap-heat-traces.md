# F.4 Finite-Cap Corrections for Earlier Heat Traces

**Hand derivation (`ARGUED`).** For spectral measures with positive real weights, two balance readings fix the first heat trace $A=S(u_0)>0$ and the mean $m=S(u_0+h)/A\in(0,1)$ of $x=e^{-hy}$ under the normalized spectral weight $e^{-u_0y}/A$, with $h>0$. A mass cap $y\le Y$ gives $x\in[b,1]$, where $b=e^{-hY}$. Fix $0<p<r_0<u_0/h$ and put $a=r_0-p$ and $L=|\log b|$. Suppose the earlier calibration reading gives $\Delta_b=S(u_0-ph)/A-m^{-p}$ with $\Delta_b/b^a\to c>0$. Write the excess reading near the center as

$$
G_b(\xi)=S(u_0-h(r_0+\xi/L))/A-m^{-(r_0+\xi/L)}.
$$

Even for spectra whose central readings match exactly at each cap, with $G_b(0)\to\lambda\in(0,c)$, the first correction can have any limiting coefficient in $[0,(\lambda/a)\log(c/\lambda)]$. Uniformly on any fixed bounded interval of offsets,

$$
e^{-\xi}G_b(\xi)=G_b(0)-\xi K_b/L+O(L^{-2}).
$$

For the coefficient $K_b$, use the tangent remainder $D_q(x)=x^{-q}-m^{-q}+q m^{-q-1}(x-m)$ and put $z=\log(x/b)$ and $W=e^{-az}$. Since $E D_p=\Delta_b$, reweight the normalized spectrum by $D_p/\Delta_b$ and write $E_*$ for expectation under the new probability. With $C_b=\Delta_b/b^a$ and $\lambda_b=C_b E_*W$, the coefficient is $K_b=C_b E_*(Wz)$. As $x$ approaches zero, $D_q/D_p=x^{p-q}(1+O(x^p))$. On intervals away from zero, the second-order Taylor remainders bound the quotient uniformly and give a continuous extension at $m$. For $q=r_0+\xi/L$ this gives

$$
e^{-\xi}b^aD_q/D_p=W e^{-\xi z/L}+O(b^{\min(a,p)}).
$$

Since $Wz^2$ is bounded, expanding the exponential and integrating gives the stated correction with coefficient $K_b$ and $\lambda_b-G_b(0)=O(b^{\min(a,p)})$. Nonnegativity and concavity of $-W\log W$ give $0\le K_b\le(\lambda_b/a)\log(C_b/\lambda_b)$. If $\lambda=0$ or $\lambda=c$, then $K_b\to0$.

To approach the upper endpoint, place the heavy layer at $x=kb$ and fit the mean and calibration by choosing the companion node and both weights. As $b\to0$, the heavy layer carries a fraction tending to $1$ of the calibration remainder. The central excess tends to $ck^{-a}$ and $K_b$ tends to $ck^{-a}\log k$. These limits are uniform on bounded intervals of $k\ge1$. Varying $k$ continuously matches any prescribed sequence of central readings with interior limit $\lambda$. To approach the lower endpoint, mix the spectra with heavy layers at $b$ and a fixed $d\in(0,m)$, choosing the mixture to match the central reading exactly. Both coefficients tend to zero. Mixtures of the two endpoint constructions fill the limiting interval.

An additional reading $G_b(\eta)$ at a fixed $\eta\ne0$ estimates $K_b$ by $L(G_b(0)-e^{-\eta}G_b(\eta))/\eta$ and predicts the remaining normalized readings on any fixed bounded interval with error $O(L^{-2})$. For a finite integer example, take $(m,p,r_0,u_0/h)=(1/2,1,2,4)$, $b=2^{-64}$ and $\Delta_b=b$. For a heavy node $d$, use the companion $t=(m-d)/(1-d(2+b))$ and heavy thermal weight $(t-m)/(t-d)$. Compare the $d=2b$ spectrum with a mixture of the $d=b,1/4$ spectra that matches its central reading, then clear denominators in the raw weights with a common factor. The two spectra have positive integer multiplicities and match four readings exactly. At $\eta=\log 2$, rational root enclosures give slopes of approximately $0.344704$ and $0$.

**Measuring curvature with symmetric cutoffs (hand derivation, `ARGUED`).** Set $A=S(u_0)>0$ and push the thermal weight $e^{-u_0y}\,\mathrm d\rho/A$ to the probability $\mu_b$ in $x=e^{-hy}\in[b,1]$. Balancing at two scales fixes $A$ and $m=S(u_0+h)/A\in(0,1)$. Set $L=|\log b|$, $0<p<r_0<u_0/h$, and $a=r_0-p$. Express earlier readings using the tangent remainder $D_q(x)=x^{-q}-m^{-q}+q m^{-q-1}(x-m)$. Suppose $C_b=b^{-a}E D_p\to c>0$ and write $G_b(\xi)=E D_{r_0+\xi/L}$ and $F_b(\xi)=e^{-\xi}G_b(\xi)$. Push the positive measure $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to $z=\log(x/b)$. Its mass and first two moments are $\lambda_b,K_b,J_b$, and its exponential moment is $C_b$. Uniformly on bounded intervals of $\xi$,
$$
F_b(\xi)=G_b(0)-\frac{\xi K_b}{L}+\frac{\xi^2 J_b}{2L^2}+O(L^{-3}).
$$
The ratio $D_q/D_p=x^{p-q}(1+O(x^p))$ holds uniformly near zero. Away from zero the ratio is bounded, with the ratio of second derivatives giving its continuous value at $m$. Substitution in the integral incurs an error of $O(b^{\min(a,p)})$. The exponential moment bounds the third moment, allowing the quadratic expansion of $e^{-\xi z/L}$.

If $G_b(0)\to\lambda>0$ and $K_b\to k>0$, then $k\le(\lambda/a)\log(c/\lambda)$. Let $t>0$ be the unique solution of $(e^{at}-1)/t=(c-\lambda)/k$. Every subsequential second-moment limit $J$ lies in the sharp interval
$$
\frac{k^2}{\lambda}\le J\le kt .
$$
After normalization by $\lambda_b$, Jensen's inequality for the exponential gives the restriction on $k$, and the square $(z-K_b/\lambda_b)^2$ gives the second-moment floor by the same completion used above. The upper bound follows from the tangent at $t$ to the strictly convex function $f(z)=\int_0^a e^{sz}\,\mathrm ds$. Multiplying the tangent inequality by $z$ and integrating gives $C_b-\lambda_b\ge f(t)K_b+f'(t)(J_b-tK_b)$. If $\lambda=0$ or $k=0$, Cauchy–Schwarz and bounded higher moments give $J_b\to0$.

The lower endpoint uses the single point $z=k/\lambda$, with any remaining calibration weight on a level with $z\to\infty$. The upper endpoint puts tilted masses $\lambda-k/t,k/t$ at $0,t$, respectively. A finite spectrum places thermal weights $w,1-w-w\alpha,w\alpha$ at $d=be^z$, $m$, and $1$, with $\alpha=(m-d)/(1-m)$ and $w=b^a C_b/(D_p(d)+\alpha D_p(1))$. A fixed $d\in(0,m)$ gives the limit $z\to\infty$. Mixtures preserve balance and calibration and reach both endpoints and the values between them. At a strict interior point $0<k<(\lambda/a)\log(c/\lambda)$, four nearby limiting readings from such mixtures enclose the target center and slope. Mixing in a vanishing weight of these spectra matches the center and one-sided reading exactly at each sufficiently large mass cap, preserving the second-order limit.

For fixed $\eta\ne0$, the symmetric difference $L^2(F_b(\eta)+F_b(-\eta)-2G_b(0))/\eta^2$ gives $J_b+O(L^{-1})$. The antisymmetric difference gives $K_b+O(L^{-2})$. Together they permit prediction on bounded cutoff offsets with error $O(L^{-3})$. For example, take $b=2^{-64}$, $p=1$, $r_0=2$, $u_0=4h$, and $m=(1-1/64)^{64}$. Write $r=1+1/64$ and set $C_b=(1+r^{128})/2$. Mix the contacts at the left nodes $(r/2)^{64},(1-2/64)^{64}$ for one spectrum and $2^{-64},(r^2/2)^{64}$ for the other. Equal readings at the center and at $\eta=\log 2$ determine the weights by intersection of two line segments in the plane of those readings. Every node is a rational $64$th power, so the readings are rational and a common denominator yields positive integer multiplicities. The resulting spectra agree at five cutoffs and give symmetric curvature estimates of about $0.979$ and $1.973$.

**Third differences at nearby cutoffs (hand derivation, `ARGUED`).** Use the probability measure $\mu_b$ normalized at the first scale and the coordinate $x=e^{-hy}\in[b,1]$, with fixed mean $m\in(0,1)$. Set $L=|\log b|$, $0<p<r_0<u_0/h$, $a=r_0-p$, and let $D_q=x^{-q}-m^{-q}+qm^{-q-1}(x-m)$ be the tangent remainder. Suppose the earlier reading satisfies $C_b=b^{-a}\int D_p\,\mathrm d\mu_b\to c>0$. Push $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to the coordinate $z=\log(x/b)$ and call the resulting measure $\nu_b$. Write its moments of degrees zero through three as $\lambda_b,K_b,J_b,H_b$. The rescaled reading $F_b(\xi)=e^{-\xi}\int D_{r_0+\xi/L}\,\mathrm d\mu_b$ satisfies

$$
F_b(\xi)=\lambda_b-\frac{\xi K_b}{L}+\frac{\xi^2 J_b}{2L^2}
          -\frac{\xi^3 H_b}{6L^3}+O(L^{-4}).
$$

The error is uniform over spectra on bounded intervals of $\xi$. Near zero, $D_q/D_p=x^{p-q}(1+O(x^p))$. Away from zero the ratio is bounded and extends continuously at $m$. Substitution gives $F_b(\xi)=\int e^{-\xi z/L}\,\mathrm d\nu_b+O(b^{\min(a,p)})$. The exponential moment $\int e^{az}\,\mathrm d\nu_b=C_b$ uniformly bounds the fourth moment, which controls the Taylor remainder.

Suppose $(\lambda_b,K_b,J_b)\to(\lambda,k,J)$ and $k>0$. Integrating $z(z-J/k)^2\ge0$ gives $\liminf H_b\ge J^2/k$. The limiting lower bound is attained by placing weights $\lambda-k^2/J,k^2/J$ at $z=0,J/k$, respectively. The first weight is nonnegative by $J\lambda\ge k^2$. This law has exponential moment $\lambda+kf(J/k)$, where $f(v)=\int_0^a e^{sv}\,\mathrm ds$. Multiply the tangent inequality for $f$ at $J/k$ by $z$ and integrate to see that this exponential moment is at most $c$. To approximate the two points with finite spectra, pair each node $be^z$ with $1$ to preserve the mean and put the remaining probability at $m$. Assign the unused calibration to a fixed node $d\in(0,m)$ in the original coordinate. Its shifted coordinate tends to infinity and its contribution to each fixed-order moment tends to zero.

The readings at $-\eta,0,\eta$ give the central value and the antisymmetric first and symmetric second differences. Together with the two balanced readings and earlier calibration, these make six heat traces. A reading at $2\eta$ measures the cubic coefficient. For fixed $\eta>0$,

$$
-\frac{L^3}{\eta^3}\bigl(F_b(2\eta)-3F_b(\eta)+3F_b(0)-F_b(-\eta)\bigr)
   =H_b+O(L^{-1}).
$$

For example, take $b=2^{-64}$, $p=1$, $r_0=2$, $u_0=4h$, and $\eta=\log 2$. Set $m=(1-1/N)^N$ and $C_b=(3s^N+s^{3N})/4$ with $N=64$ and $s=1+1/N$. Calibrate the left nodes $(s^j/2)^N$ for $j=0,1,2,3$ and $(1-2/N)^N$ individually as above. In the space of three nearby readings, the segment from the contacts with $j=1,3$ intersects the triangle from the contacts with $j=0,2$ and the fixed node. Solving for the mixing weights over the rationals and clearing the raw denominators with a common factor gives positive integer spectra with six exactly equal readings. The third-difference estimates are $5.773$ and $7.172$. Cubic interpolation from the four nearby readings has error $O(L^{-4})$ on bounded offset intervals.

**Six readings and sharp bounds on the cubic heat-trace coefficient (hand derivation, `ARGUED`).** As the mass cap recedes, write $\mu_b$ for the normalized thermal probability on $x\in[b,1]$. Take $m\in(0,1)$ and $0<p<r_0<u_0/h$, and set $a=r_0-p$, $L=|\log b|$, and $z=\log(x/b)$. Let $D_q(x)=x^{-q}-m^{-q}+qm^{-q-1}(x-m)$ and suppose the earlier reading gives $C_b=b^{-a}\int D_p\,\mathrm d\mu_b\to c>0$. Push $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to the $z$ coordinate and call the resulting measure $\nu_b$. Its exponential moment is $C_b$. If its moments of degrees zero through two tend to $(\lambda,k,J)$ with $k>0$, the third moment $H_b=\int z^3\,\mathrm d\nu_b$ has limiting lower bound $J^2/k$, by integrating $z(z-J/k)^2\ge0$.

Put $u=k/\lambda$ and $v=J/\lambda-u^2$. If $v=0$, the limiting measure concentrates at $u$ and $H_b\to\lambda u^3$. If $v>0$, consider the two-point measures with $0<d\le u$ and
$$
s=u-d,\quad t=u+v/d,\qquad
w_s=\frac{\lambda v}{d^2+v},\quad w_t=\frac{\lambda d^2}{d^2+v}.
$$
These measures share their moments of degrees zero through two. As $d$ decreases, their exponential moment increases from its minimum at $d=u$ to infinity. Strict monotonicity follows from the positive third divided difference of the exponential at the two interlaced pairs, since the difference of the two measures annihilates every quadratic. The unique $d$ solving $w_se^{as}+w_te^{at}=c$ gives the limiting upper bound $w_ss^3+w_tt^3$.

Interpolate $e^{az}$ and its first derivative at $s,t$ by a cubic $P$. Its leading coefficient is a positive third divided difference, and the remainder is a positive fourth divided difference times $(z-s)^2(z-t)^2$. Integrating $P\le e^{az}$ gives the upper bound, with equality for the two-point law. Finite spectra can approach both contacts. For each fixed $z$, balance weights at $be^z$ and $1$ to preserve the mean, put the remaining probability at $m$, and set the total weight of the pair by calibration to $C_b$. Mix the resulting spectra in proportion to the exponential moments contributed by the two contacts. For the lower bound use contacts $0,J/k$, with unused calibration assigned at a fixed $x\in(0,m)$ whose contribution to each $z$ moment tends to zero.

Let $F_b(\xi)=e^{-\xi}\int D_{r_0+\xi/L}\,\mathrm d\mu_b$. For bounded $\xi$, its difference from $\int e^{-\xi z/L}\,\mathrm d\nu_b$ is $O(b^{\min(a,p)})$. This follows from $D_q/D_p=x^{p-q}(1+O(x^p))$ at small $x$ and boundedness of the ratio away from zero. The exponential moment controls the fourth moment and hence the remainder of the cubic expansion. Readings at offsets $-\eta,0,\eta$ estimate the coefficients of degrees zero through two. A reading at $2\eta$ gives the cubic estimate
$$
-\frac{L^3}{\eta^3}\bigl(F_b(2\eta)-3F_b(\eta)+3F_b(0)-F_b(-\eta)\bigr)
=H_b+O(L^{-1}) .
$$

For example, take $p=1,r_0=2,u_0=4h$, $b=2^{-N}$, $\eta=\log 2$, and set $r=1+1/N$, $m=(1-1/N)^N$, and $C_b=(2r^N+r^{4N})/3$. The limiting triple $(\lambda,k,J)=(1,2,6)$ has sharp cubic bounds $18$ and $22$. Calibrate the contacts $x=(r^j/2)^N$ for $j=0,1,3,4$ and $x=(1-2/N)^N$ individually as above. The alternating signed minors of the matrix of three nearby readings and a row of ones split the five spectra into two towers with equal readings. Clearing the raw weight denominators with one common factor gives positive integer multiplicities. At $N=64$ the two balance readings, the earlier calibration and the three nearby readings agree exactly. The seventh reading gives cubic estimates $17.188$ and $20.862$, respectively.

**Growth of the heat trace as the mass cap recedes.** For positive real spectral weights fixed across cutoffs, write $S(u)=\int e^{-uy}\,\mathrm d\rho(y)$. Two balance readings give the common values $A=S(u_0)>0$ and $m=S(u_0+h)/A$. Weight the measure by $e^{-u_0 y}/A$ and set $x=e^{-hy}$, so that $m$ is the mean of $x$. A finite reading at a smaller inverse cutoff gives $R=S(u_0-ph)/A=E[x^{-p}]$. Take $0<p<r<u_0/h$, $0<m<1$, and $\Delta=R-m^{-p}>0$. A cap $y\le Y$ gives the lower endpoint $b=e^{-hY}$. Let $U_b$ be the largest target reading $S(u_0-rh)/A$ under these constraints. With the three calibration readings held fixed, as $b$ tends to zero,

$$
\begin{aligned}
b^{r-p}U_b={}&\Delta+(p+1)m^{-p}\Delta b^p+m^{-r}b^{r-p}\\
&+O\bigl(b^{2p}+b^{p+1}+b^r\bigr).
\end{aligned}
$$

The first correction has power $\min(p,r-p)$. For $r<2p$ it comes from the lighter level's contribution. For $r>2p$ it comes from the change in the heavier level's weight. At $r=2p$ the two coefficients add.

The expansion follows from the two-level spectrum that attains the upper bound. For sufficiently small $b$, choose a two-point probability on $\{b,t\}$ with mean $m$ and mean inverse power $R$. Strict convexity makes the chord of $x^{-p}$ from $b$ to $t$ strictly increasing at $m$ as $t$ increases. Its value crosses $R$ between $t=m$ and $t=1$, giving a unique $m<t<1$. Let $H$ be a linear combination of $1,x,x^{-p}$ that agrees with $x^{-r}$ at $b,t$ and matches its slope at $t$. The coefficient of the inverse power is the ratio of the two tangent errors at $b$, whose denominator is positive by strict convexity. Divide the second derivative of the error $x^{-r}-H$ by $(x^{-p})''$. The result is the strictly decreasing function $r(r+1)x^{p-r}/[p(p+1)]$ minus a constant. Rolle's theorem gives at most three zeros of the error, counted with multiplicity. Thus the only zeros are simple at $b$ and double at $t$. The error is positive near $x=0$, so it is nonpositive on $[b,1]$. The expectation of $H$ is fixed by $m,R$, and the two-level law attains the bound.

Write $w$ for the tilted heat weight at $b$. The two moment conditions give

$$
\frac{w}{b^p}=\frac{R-t^{-p}}{1-b^pt^{-p}},\qquad t-m=w(t-b).
$$

First these yield $w=O(b^p)$ and $t=m+O(b^p)$. Substitution then gives $t-m=m\Delta b^p+O(b^{2p}+b^{p+1})$. Expanding $t^{-p}$ at $m$ gives the first two terms of $w/b^p$. The lighter level contributes $b^{r-p}(1-w)t^{-r}=b^{r-p}(m^{-r}+O(b^p))$. If $R=m^{-p}$, equality in Jensen's inequality for the strictly convex inverse power forces a single level at $x=m$, giving $U_b=m^{-r}$ at every feasible cap.

For example, take $u_0=3h$, $p=1$, $r=2$, and fix $S(2h)=513$, $S(3h)=171$, and $S(4h)=171/2$. For $b=1/8$, a spectrum with multiplicities $18432,625$ at $x=1/8,3/5$ attains the sharp upper bound $S(h)=2679$. An independent reading above this value would rule out the combination of these calibration data, the mass cap, and the fixed-positive-weight model. With the same calibration and a receding cap, the sharp upper bound over positive real weights is asymptotic to $171e^{hY}$.

**Extrapolating to a smaller inverse cutoff with a third reading (hand derivation, ARGUED).** Fix the positive spectral weights and take $h>0$ and $0<p<r<u_0/h$. The two balance readings $S(u_0),S(u_0+h)$ fix the normalization $A=S(u_0)>0$ and the mean $m=S(u_0+h)/A$ of $x=e^{-hy}$ under the thermal weights. Fixing the finite reading $S(u_0-ph)$ fixes the negative-power moment $R=S(u_0-ph)/A$. The normalized prediction $S(u_0-rh)/A$ is the expectation of $f(x)=x^{-r}$. Write $g(x)=x^{-p}$ and let $T_{a,c}(k)$ be the expectation of $k$ under the two-point law at nodes $a,c$ with $a\le m\le c$ and $a<c$, using weights $(c-m)/(c-a)$ and $(m-a)/(c-a)$.

A cap $Y>0$ on the squared mass ratio gives $x\in[b,1]$ with $b=e^{-hY}$. Jensen's inequality and the endpoint chord give $b\le m\le1$ and $g(m)\le R\le T_{b,1}(g)$. Equality at the lower bound concentrates the thermal weight at $m$. Equality at the upper bound confines it to $b,1$, with weights fixed by the mean. Between those bounds, strict convexity makes $T_{b,t}(g)$ strictly increasing in $t$ and $T_{s,1}(g)$ strictly decreasing in $s$. The equations $T_{b,t}(g)=T_{s,1}(g)=R$ determine unique $t\in(m,1)$ and $s\in(b,m)$ and give feasible spectra. The normalized reading at the smaller inverse cutoff ranges over exactly

$$
[\,T_{s,1}(f),\ T_{b,t}(f)\,].
$$

Choose $H(x)=\alpha+\beta x+\gamma g(x)$ to match $f$ at $a,c$ and the slope of $f$ at $c$. Subtracting the tangent at $c$ gives a unique $\gamma$ because the tangent error of $g$ at $a$ is positive by strict convexity. For the error $E=f-H$,

$$
\frac{E''(x)}{g''(x)}=\frac{r(r+1)}{p(p+1)}x^{p-r}-\gamma .
$$

The right side is strictly decreasing and has at most one zero, which is simple if it exists. By Rolle's theorem with multiplicities, $E$ has at most three zeros. The interpolation conditions account for all three, so $a$ is a simple root and $c$ is double. Since $x^r E(x)\to1$ as $x\downarrow0$, the error changes from positive to negative only at $a$. Taking $(a,c)=(1,s)$ gives the lower bound and taking $(a,c)=(b,t)$ gives the upper bound. Both integrals use only the fixed $1,m,R$. Equality confines each spectrum to its two contact nodes, and mixtures of the extremizing spectra give all intermediate readings.

With the cap removed, if $0<m<1$ and $R>g(m)$, the node $s\in(0,m)$ still gives the same attained lower bound. Mix the mean-$m$ law on $\{a,1\}$ with the point at $m$, taking weight $\lambda_a=(R-g(m))/(T_{a,1}(g)-g(m))$ on the two-point law for sufficiently small $a>0$. The mean and negative-power moment stay exact. The heavy node $a$ contributes at least $(R-g(m))(1-m)a^{p-r}$ to the target, which diverges as $a\downarrow0$. Mixing spectra whose target moments reach at least $2^n$ with weights $2^{-n}$ for $n\ge1$ gives the same three finite readings and an infinite target. At $R=g(m)$ the spectrum always occupies just one level.

For example, take $u_0=4h$, $p=2$, $r=3$ and $b=1/4$. Put multiplicities $(40625,512)$ at nodes $(2/5,1)$ in one tower and $(65536,6561)$ at nodes $(1/4,2/3)$ in the other. Both give $(S(2h),S(4h),S(5h))=(7012,1552,928)$ and attain the sharp endpoints $16762$ and $20758$ at $h$, respectively. An observed $S(h)$ outside this interval would rule out the fixed-positive-weight model with these three readings and the stated mass cap. With the cap removed, the same three readings still force the lower bound $16762$ and permit arbitrarily large values.

   **Two readings with balance tolerances (hand derivation, `ARGUED`).** Let both positive real-weight spectra satisfy $0\le y\le Y$, with $0<Y<\infty$. Each reading $A_\pm=S_\pm(u_0)$ or $B_\pm=S_\pm(u_1)$ lies in its own strictly positive closed interval, and each difference between the two towers obeys a specified absolute tolerance. To test an earlier reading, take $0<v<u_0<u_1$ and set $h=u_1-u_0$, $b=e^{-hY}$ and $p=(u_0-v)/h$. In the coordinate $x=e^{-hy}$, multiply the spectral weights by $e^{-u_0y}$. The readings $A,B,S(v)$ are then the total heat weight, the first moment and the $x^{-p}$ moment. Add $bA_\pm\le B_\pm\le A_\pm$ to the reading constraints to obtain a compact polytope $P$. Each reading pair in it is realized by weight $A$ at the single node $B/A$.

   For fixed readings, convexity of $x^{-p}$ gives the lower bound $A(B/A)^{-p}$ and the endpoint chord gives the upper bound $(1+k)A-kB$, where $k=(b^{-p}-1)/(1-b)$. A single heat node attains the lower bound and a heat spectrum supported on $b,1$ attains the upper bound. The upper endpoint of $S_+(v)-S_-(v)$ is therefore

   $$
   \max_{P}\bigl[(1+k)A_+-kB_+-A_-(B_-/A_-)^{-p}\bigr].
   $$

   Exchange the towers and negate the result to get the lower endpoint. Mixing the two extremizing pairs of spectra realizes every intermediate value. To find the upper endpoint, fix the ratio $m=B_-/A_-$ at any maximizer. The objective becomes affine on the section $B_-=mA_-$ and attains its maximum at a vertex of that section. Every such vertex lies on a vertex or edge of $P$. In the relative interior of a face of dimension at least two, a point could move a short distance in both directions along the face while staying in the section. Thus the vertices and edges suffice for the sharp bound.

   Take $(v,u_0,u_1)=(1,2,3)$ and $b=1/4$. Give $(A_+,B_+,A_-,B_-)$ the respective windows $[3,12],[3,4],[2,8],[1,2]$ and the two tolerances $(1,2)$. Since $A_+\le A_-+1$, $B_+\ge3$ and $B_-\le2$, the objective is at most $11/2-(A_--5)^2/2$. It reaches $11/2$ only at $(6,3,5,2)$, in the relative interior of an edge. The plus tower has heat weights $4,2$ at $1/4,1$ and the minus tower has weight $5$ at $2/5$. Their earlier readings are $18$ and $25/2$. A measured signed gap above $11/2$ rules out these reading windows, tolerances and mass cap jointly under the positive-spectrum assumption.

**Sharp later-trace bounds from any earlier inverse cutoff (hand derivation, `ARGUED`).** Fix the positive spectral weights. Suppose two towers balance at $u_0,u_0+h$ and share a finite reading at any earlier inverse cutoff $v=u_0-ph>0$, where $h,p>0$. Divide the thermal weights at $u_0$ by the common reading $A=S(u_0)>0$ to obtain a probability measure in the coordinate $x=e^{-hy}$. The balance readings fix $m=E[x]$, and the earlier reading fixes $R=E[x^{-p}]$. At any later inverse cutoff $u_0+qh$, with $q>1$, the normalized reading is $E[x^q]$.

A cap $Y>0$ on the squared mass ratio gives $x\in[b,1]$, where $b=e^{-hY}$. For $a\le m\le c$ with $a<c$, let $T_{a,c}(k)$ be the mean of $k$ under the two-point law on $a,c$ with mean $m$ and weights $(c-m)/(c-a)$ and $(m-a)/(c-a)$. Put $g(x)=x^{-p}$ and $f(x)=x^q$. Jensen's inequality and the endpoint chord give the conditions $b\le m\le1$ and $g(m)\le R\le T_{b,1}(g)$. Equality at the lower bound concentrates the spectrum at $x=m$. Equality at the upper bound confines it to $b,1$. If $R$ lies strictly between the bounds, strict monotonicity of the chord slopes gives unique $s\in(b,m)$ and $t\in(m,1)$ such that $T_{b,t}(g)=T_{s,1}(g)=R$. This also shows that the conditions suffice. The exact range of the normalized later reading is then

$$
[\,T_{b,t}(f),\ T_{s,1}(f)\,].
$$

To verify both bounds, write $D_c k(x)=k(x)-k(c)-k'(c)(x-c)$. Since $f''(x)/g''(x)=q(q-1)x^{p+q}/[p(p+1)]$ strictly increases, the derivative ratio $(f'(x)-f'(c))/(g'(x)-g'(c))$ strictly increases as well. It is the weighted average of the curvature ratio over the segment with endpoints $x,c$, with weight $g''$. For fixed $c$, increasing $x$ removes smaller values on the left or adds larger values on the right. Averaging once more with weight $|g'(z)-g'(c)|$ gives the same monotonicity for $K_c(x)=D_c f(x)/D_c g(x)$. The function

$$
H_{a,c}(x)=f(c)+f'(c)(x-c)+K_c(a)D_c g(x)
$$

is a linear combination of $1,x,g(x)$, so the readings fix its integral. For $x\ne c$, the error is $D_c g(x)(K_c(x)-K_c(a))$ and has the sign of $x-a$. Taking $(a,c)=(b,t)$ gives the lower bound, and taking $(a,c)=(1,s)$ gives the upper bound. Equality confines the thermal weights to the two contacts, with weights fixed by the mean. Mixing the two spectra attains every reading between the bounds.

Without a mass cap and with $0<m<1$, every finite $R\ge g(m)$ is feasible, since $T_{a,1}(g)$ increases from $g(m)$ to infinity as $a$ decreases from $m$ to zero. When $R>g(m)$, the two-point law on $s,1$ still attains the upper bound. The infimum is $f(m)$ and strict Jensen inequality excludes equality. As $a\downarrow0$, mix in the law on $a,1$ with weight $(R-g(m))/(T_{a,1}(g)-g(m))$ and put the remaining thermal weight at $m$. The mean and negative-power moment stay exact while the mixing weight tends to zero, so the later reading tends to $f(m)$. When $R=g(m)$, the spectrum has a single level. When $m=1$, all the weight is at the massless level and $R=1$.

For a finite-cap example, take $u_0=3h$, $v=h$, and $b=1/4$. Put integer multiplicities $8192,2187$ at $x=1/4,2/3$ or $8125,256$ at $x=2/5,1$. Both spectra read $3506,776,464$ at $h,3h,4h$, respectively, and attain the sharp endpoints $296$ and $1696/5$ at $5h$. The two balance readings and the same cap alone allow the normalized interval $[3364/9409,193/388]$. The earlier reading narrows it to $[37/97,212/485]$. With the three readings and the cap specified, an observed heat trace at $5h$ outside the sharp bounds excludes this fixed positive-weight model.

**Five-probe calibration example (hand derivation, `ARGUED`).** By the critical-line theorem [@thm-ou-ch03-imported-rh], the full positive-zero heat trace is $Z(s)=\sum_{\gamma>0}m_\gamma e^{-s\gamma^2}$, where $m_\gamma$ is the analytic multiplicity. Write $\psi=\Gamma\prime/\Gamma$ for the digamma function. At each known ratio $r=2^j$, the detector measures $g r^p e^{-br+cj^2}Z(re^{-t})$. Choose five distinct $j\in[0,5]$ before measuring, using the error budget. The probes share $g>0$, $p,b\in\mathbb R$, and $|c|\le C$. Each log reading has a deterministic error of at most $\eta$. Estimate $u=\log 2/(t+\psi(1/2)-2\log(2\pi))$ on a fixed, sufficiently hot interval $0<u\le U$, with absolute error as the loss.

Fix $C>0$ and let $\eta$ tend to zero. A contrast that cancels $1,j,2^j,j^2$ first sees the term $u^3j^3/3$. The five alternating contacts of the best uniform fit of $j^3/3$ by those four functions give limiting probe ratios of approximately $(1,1.788,6.547,20.705,32)$. The leading worst-case error radius is about $4.97\%$ smaller than for the best dyadic array $(1,2,8,16,32)$.

The calibration cap can also vary with the budget. Write $D/2$ for the sharp radius with a sufficiently large cap and $C_{\rm crit}(D)$ for the smallest cap that yields that radius. Set $C=C_{\rm crit}(D)-0.1D^3$. The sharp radius becomes $D/2-0.1D^2+O(D^3)$, and the five-contact design loses optimality. The rightmost ratio can stay at $32$, and at least one interior probe must move. [Derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266026497)

## Clustered readings of a three-level thermal spectrum {#sec-ou-appf-clustered-three-level-thermal-readings}

Take three equally spaced synthetic squared heights. At the reference cutoff, let $p_i$ be the normalized weight and $a_i$ the signed channel contrast of level $i$. After removing the common heat factor, the trace and signed fraction are $P(x)=\sum_{i=1}^3p_i x^{i-1}$ and $R(x)=\sum_{i=1}^3p_i a_i x^{i-1}/P(x)$, where $x$ is the relative heat weight of adjacent levels. When the detector reports only $|R(x)|$, the spacing of the cutoffs affects how well the middle contrast can be recovered.

**MODEL.** Suppose a synthetic thermal spectrum reports only magnitudes. Closely spaced cutoffs can miss a change in the middle contrast even when each pair mass is at least $1/4$. Set $t=(1-x)/(1+x)$, $u=1/32$, $g=1/512$, and $\ell=1023/8192$. Take $D_\pm=1\pm ut+(2u\pm2u^2)t^2$ and $R_\pm=g+\ell t[1-(2\mp1)ut]/D_\pm$. Expanding $P_\pm=(1+x)^2D_\pm/4$ and $B_\pm=P_\pm R_\pm$ in $x$ gives admissible masses and signed differences. **ARGUED.** The fractions stay positive on $0\le t\le1/4$, and $R_+-R_-=4\ell u^2(1+2u)t^4/(D_+D_-)$. The first reading at $t=0$ is $g$ for both preparations. If the next four probes are at $t=j/65536$ for $j=1,\ldots,4$, the five magnitude gaps are below $2^{-66}$. The pointwise midpoints fit both preparations at error $2^{-50}$ per reading, even though their middle contrast magnitudes differ by $244497/29491072$. At $t=1/4$ the gap is $5797/2885544576>2\cdot2^{-50}$, so a reading there separates the pair. **CERT.** [Exact rational check at the stated probes and weights](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7269243724)

**Clustered readings with a weight floor (synthetic example).** Set $t=(1-x)/(1+x)$ and $d=1/128$. Choose any start $u\in[0,1/4]$, put $r=t-u$, and take $D=1+dr^2$ and $N=(r-1-dr^2)/4$. Set $\widetilde D=D-dr/8$ and $\widetilde N=N-dr(r-1)/32$. For a denominator $C(t)=c_0+c_1t+c_2t^2$, the three weights are $(c_0+c_1+c_2,\,2c_0-2c_2,\,c_0-c_1+c_2)/(4c_0)$. Applying the same linear transformation to the numerator coefficients with the same denominator $4c_0$ gives the three products $p_i a_i$. Substitution for both pairs gives $p_i>1/4$ and $|a_i|<1$. The displayed polynomials give $N\widetilde D-\widetilde N D=d^2(t-u)^4/32$. Both denominators exceed $1/2$ on $u\le t\le u+1/16$, so the signed fractions differ by at most $2^{-33}$. With magnitude-only detection and no heat-trace reading, any five cutoffs in this interval can give the same reported magnitudes at absolute error at most $2^{-30}$ per reading. At $u=0$ the middle contrasts are $-1/4$ and $-1/4+1/4064$. In a calibrated frame, suppose the instrument encodes the squared projection onto the memory window $\operatorname{span}(e_1)$ minus $1/2$ as $a_2$. A tilt with $\sin^2\theta=1/4+1/4064$ followed by an azimuthal turn with $\cos^2\phi=1016/1017$ lowers the memory share to $1/4$ and preserves the axial reading $\cos\theta$. [Derivation and exact check of fourth-order contact](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270948267)

**Choosing the times for two heat-trace readings (derivation within the model, `ARGUED`).** With a signed difference of two heat traces, the target phase reading can guide the choice of sample times. Fix a right-closed ordinate window $(A,A+T]$, use its right endpoint as the phase origin, and put $s=A+T-\gamma$. By classical RH ([@thm-ou-ch03-imported-rh]), the difference of the real parts at frequencies $\lambda$ and $2\lambda$ has kernel $g(s)=\cos(\lambda s)-\cos(2\lambda s)$. Take $0<\lambda T\le\pi/6$ and allow any nonnegative spectral measure $\nu$ on $[0,T)$ with total weight at most $M$. At relative cutoff $s_i$, record $y_i=\int K(s-s_i)\,\mathrm d\nu(s)$, where $K(x)=e^{-ax}-e^{-bx}$ for $x\ge0$ and $K(x)=0$ for $x<0$, with $0<a<b$. Both traces use the same admitted levels in the right-closed window. Their age $s-s_i$ plays the role of the squared mass ratio in the heat kernel of §5.1. The target is $\int g\,\mathrm d\nu$.

Put $L=(\partial_s+a)(\partial_s+b)$ and $p=Lg$. In the short window $g''\ge\lambda^2$, so $p>0$. With $n$ fixed samples, the smallest worst-case absolute error is
$$
\frac{M}{16n^2}\left(\int_0^T\sqrt{p(s)}\,\mathrm ds\right)^2+O(Mn^{-3}).
$$
Choose $0=s_0<\cdots<s_n=T$ so that $\sqrt p$ has the same integral in each cell, and sample the first $n$ nodes. The leading coefficient for equal time spacing is $MT^2\max p/16$. Since $p'(0)>0$, spacing by equal integrals strictly reduces the coefficient. For $a=1,b=2,T=M=1,\lambda=1/2$, the two coefficients are about $0.112136$ and $0.175046$.

On each cell, interpolate the endpoint values of $g$ by the two exponential modes to obtain $S_g$. Since $g(0)=0$, matching the values one node at a time gives $S_g=\sum_i c_i K(\cdot-s_i)$. The error $e=S_g-g$ has zero boundary values and satisfies $Le=-p$. On a cell of width $h$ with left endpoint $l$, substituting $p(l)(s-l)(l+h-s)/2$ into that equation leaves an $O(h)$ residual. The substitution $u=e^{-(a+b)s/2}w$ turns $Lu$ into a positive factor times $w''-(b-a)^2w/4$. Comparison with zero boundary values gives $e\ge0$, with both its midpoint value and its maximum equal to $p(l)h^2/8+O(h^3)$. The estimator $\sum_i c_i y_i-M\max e/2$ thus has worst-case error at most $M\max e/2$. Absolute errors bounded by $\eta$ in each reading add at most $\eta\sum_i|c_i|$. This gain tends to $\int_0^T p(s)\,\mathrm ds/(b-a)$ as the mesh is refined, by integrating $LS_g=0$ on each cell and including the derivative jumps at the nodes.

For the lower bound, let $w_0,w_1$ be the endpoint basis weights at a cell midpoint. Both are nonnegative, and $W=w_0+w_1=1+O(h^2)\ge1$ because $L1=ab$. Put weight $M/W$ at the midpoint and the rest at zero delay. A second spectrum has weights $Mw_0/W,Mw_1/W$ at the endpoints. Each sampling kernel obeys the same interpolation, and zero delay contributes nothing, so the two spectra give identical data and their targets differ by $Me(\text{midpoint})/W$. If a cell ends at $T$, approach that boundary from within the cell. Applying the witness on short subintervals of the largest gap shows that an $O(n^{-2})$ error requires the maximum cell width to be $O(n^{-1})$. The largest cell integral of $\sqrt p$ is at least the total integral divided by the cell count, so the two spectra give the matching leading lower bound. Omitting the sample at zero delay adds at most one cell and leaves the leading coefficient intact. Sharpness is for comparison spectra with positive real weights. The same estimator bounds the error for actual zero multiplicities under the stated budget.

## Optimal error for three heat-trace readings and the light spectrum {#sec-ou-appf-late-heat-inverse}

Use the central nineteen-vertex arc, $r=400$, the closed window of $\pm1/512$ for each clock angle about the $35$th positive zero, and the sharp-threshold two-loop equations of [§5.2](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s02). Fix the phases and the original arcs or an admissible edge-preserving lumped-mass mesh with $h\le0.01$. Let $\mathcal E(v,w,u)$ be the infimum of the maximum absolute difference in the three readings over all admissible finite spectra and perturbative gauge crossings. The normalized squared masses of the eighteen prescribed light left modes are $y_j$, with heat trace $B(u)=\sum_{j=1}^{18}e^{-uy_j}$. The following derivation uses rigorous interval calculations for $v\in[1/2,2]$, $w\in[12,13.60]$, and $u\ge37000$. [Interval certificate and replay](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

If both early errors are at most $0.063$, every right mode has capped exposure at most $19/4$. To prove this, bound the contribution of $e^{-wy}-e^{-0.9(w-v)}e^{-vy}$ mode by mode in terms of exposure. If a copy exceeds $19/4$, remove one of highest exposure and bound its contribution by $1$. Total exposure is bounded above by $47.80191$, or by $46.624$ when every copy has exposure at most $9$. The remaining budget bounds the other right modes. Comparing to the light left spectrum and the full graph's mode count then forces an error above $0.063$ in at least one early reading, by interval calculation. [Conditional exposure budget](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7252682102) · [Two checks of the modewise bound](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

Thus every right spectrum passing the early test has squared masses at least $y_c=e^{-9.5}$ and satisfies $S_R(v)<626$. For $y<0.9$, the late heat weight per unit of exposure increases across the allowed exposure range. The right trace is therefore bounded above by $L(u)=(46.624/(19/4))e^{-uy_c}+626e^{-0.9(u-2)}$, with the second term coming from the decay of the $y\ge0.9$ contribution between early and late times. The light left masses give $L(u)<0.47 B(u)$, so $\mathcal E(v,w,u)\ge\min\{0.063,B(u)-L(u)\}>0$. The rank-$198$ witness matches the two early readings exactly and its other $180$ left modes have squared mass above $1$, giving $\mathcal E(v,w,u)\le B(u)+180e^{-u}$. For $u\ge600000$, the interval bounds give $B(u)<0.063$ and yield

$$
\lvert\mathcal E(v,w,u)-B(u)\rvert<9.816e^{-uy_c},
\qquad \max_j y_j<0.000067<y_c .
$$

Take any fixed step $h_0>0$ and $Nh_0\ge600000$. Each light left mode contributes a geometric sequence with ratio $e^{-h_0y_j}$. After subtracting these sequences, the estimate on the remaining coefficients gives a power series analytic for $\lvert z\rvert<e^{h_0y_c}$. The generating function of the sampled sequence thus has a meromorphic continuation to that disk,

$$
\sum_{n=N}^{\infty}\mathcal E(v,w,nh_0)z^n
=\sum_{j=1}^{18}\frac{(ze^{-h_0y_j})^N}{1-ze^{-h_0y_j}}+A(z),
$$

where $A$ is analytic. Every pole $z_y=e^{h_0y}$ in the disk is simple with residue $-m_y z_y$, giving the squared mass $y=(\log z_y)/h_0$ and multiplicity $m_y$. This uses the finite Prony generating function's partial-fraction identity on its common convergence disk. The analytic remainder and pole recovery follow from the displayed formula. [Frozen finite Prony identity](https://github.com/the-omega-institute/trureturing/blob/4f1cd7be6e27dd56107965e3ead82857aed129a2/D5/S3/Analytic/GoldenTomography/FinitePronyGeneratingFunction.lean#L50) · [Pole argument and numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

With the two early sampling times $v,w$ fixed, two values of the optimal error, $\mathcal E(v,w,T)$ and $\mathcal E(v,w,T+d)$, constrain the two clock angles because the two lowest spectral bands decay at different rates. On the original arcs, each band contains one doublet. Write its energy as $E_j$ and its normalized squared mass as $E_j/400^2$. The cyclic permutation of the three coordinates decomposes the nineteen-vertex matrix. These two bands obey character equations in sectors $1,2$, respectively. Compare the equations by averaging the angle derivatives along the segment between two angle pairs. On the full angle box the averaged Jacobian has determinant greater than $0.02093$. Multiplying the entrywise bounds on its inverse by the corresponding bounds on the energy derivatives gives

$$
\begin{pmatrix}|\Delta a|\\|\Delta b|\end{pmatrix}
\le
\begin{pmatrix}51.526&56.637\\47.588&57.308\end{pmatrix}
\begin{pmatrix}|\Delta E_1|\\|\Delta E_2|\end{pmatrix}.
$$

The two energies therefore determine both angles on the original arcs. An edge-preserving lumped-mass mesh still has two modes counted with multiplicity in each band, and the pair can split. With mesh step at most $H$, the min–max comparison bounds the energy shift from the original arcs by $-D_jH^2\le E_{j,h}-E_j\le U_jH^2$ for uniform positive coefficients $D_j,U_j$. Thus the geometric error budget in each band for comparing two unknown meshes is $(D_j+U_j)H^2$. [Original arc matrix and clock inputs](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-quaternion-spectral-polynomial.py) · [Sector decomposition and derivative bounds](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253351893) · [Mesh energy comparison](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7250276136)

For squared masses $y_-,y_+$ in one band at distance at most $b$, write their mean heat weight as $Z(u)=(e^{-uy_-}+e^{-uy_+})/2$ and their effective mass as $m(u)=-\frac{\log Z(u)}{u}$. The second derivative $(\log Z)''$ for these real functions is the heat-weighted variance, bounded by $b^2/4$. Since $\log Z(0)=0$, integration gives $0\le-m'(u)\le b^2/8$. Using $m(T)$ for the pair at time $T+d$ therefore changes their combined trace by at most $2e^{-(T+d)L}(T+d)db^2/8$, where $L$ is the band's lower mass-squared bound. At time $T$ the representation is exact. [Second-order chain rule in OMEGA Mathematics](https://github.com/the-omega-institute/trureturing-books/blob/d5d55f422772b691e93dcd19c2c60b91f40a8653/books/omega-math/en/ch07-second-order-jet-calculus.md?plain=1#L64-L68)

Set $x_j=e^{-dm_j(T)}$ and $p=T/d$. Divide the two optimal-error readings by $2$. The lowest two bands contribute the representative sums $\sum_j x_j^p$ and $\sum_j x_j^{p+1}$ to the respective normalized readings, with an additional within-band drift error at the second time. When comparing two compatible spectra, the coefficients of each node difference in these expressions are $p$ times the segment average of $x^{p-1}$ and $p+1$ times the segment average of $x^p$. After removing $p,p+1$, the second coefficient divided by the first is a positively weighted mean node within the band. The bands are disjoint, so eliminating the other band leaves a coefficient controlled from below by the gap and the lower node bound in the band of interest. The error budget includes the fourteen remaining light modes, the bound $9.816e^{-uy_c}$ above, the within-band drift at the second time, and the reading precision. These estimates bound the differences of the two effective masses. The geometric error and the displayed matrix then give the angular bound.

For $H=0.01$, the choices $T=10000000$, $d=600000$, and absolute error $10^{-67}$ per reading give an angle-pair diameter below $3.923\times10^{-6}$ radians by interval calculation. For the original arcs, $T=20000000$, $d=1700000$, and absolute error $10^{-140}$ per reading give a diameter below $1.248\times10^{-18}$ radians. In both cases, the diameter is taken over all pairs of compatible fits, with the distance between their clock angles measured by $\max(|\Delta a|,|\Delta b|)$. Exact identification from finite readings and the optimal constant for mesh error require separate arguments. [Full error propagation and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253441351)

## Thermal weight below a cut {#sec-ou-appf-thermal-weight-below-cut}

Three heat-trace readings can also constrain the thermal weight below a cut. Use the analytic multiplicities of the positive zero ordinates $\gamma$ as spectral weights for energies $E_0+a\gamma^2$, with $a>0$. At the reference inverse temperature $\beta$, the normalized thermal weights give the dimensionless energy $Y=\beta a\gamma^2$. Use the high-temperature limits of its mean and central moments of orders two, three, four, and six as the calibration $(1/2,1/2,1,15/4,755/8)$. The comparison spectra allow $Y\ge0$ and fixed positive real spectral weights, with all three heat traces finite. [Zero counting and thermal weights in §3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Write $K=S(\beta-h)S(\beta+h)/S(\beta)^2$ for the heat product and $s=h/\beta$ for the relative offset. Both examples below use the same free minimizing law at the original calibration. In the coordinate $X=Y-1/2$, its three nodes $X_i$ are the roots of $x^3-\lambda x^2+(2\lambda-15/2)x+\lambda/2-1=0$, where $\lambda=\sqrt{87/2}$. The moments of orders zero, one, and two determine the thermal weights $w_i$. The energy levels are $Y_i=X_i+1/2$.

**Worked example of a mismatched heat baseline (hand derivation, `ARGUED`).** Take $s=7/8$ and a synthetic spectrum consisting of $Y_i$. Dilating the levels by $d=1001/1000$ at fixed thermal weights multiplies the mean by $d$ and the central moment of order $k$ by $d^k$. The free minimization at the new moments is equivalent to minimizing at offset $sd$ with the original moments. The same three nodes and weights attain that minimum. On the dilated spectrum the spectral and free minima coincide, about $0.0032060665$ above the original free minimum. The shift is $\sum_{i,j}w_iw_j\bigl(e^{sd(Y_i-Y_j)}-e^{s(Y_i-Y_j)}\bigr)$. Subtracting the original free minimum produces this excess even though all three free nodes lie on the spectrum. To read spectral gaps from a heat excess, use the same reported moments in both minimizations. [Matched calibration and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264608463)

**Worked example of thermal weight below a cut (hand derivation, `ARGUED`).** Take $h=\beta/2$. The lowest level carries weight $b_*\approx0.834398$ and accounts for all the mass below $Y=1/2$.

Optimize over positive real spectral weights on $Y\ge0$ at fixed mean $1/2$, fixed central moments $(1/2,1,15/4,755/8)$ of orders two, three, four and six, and fixed trace product $K$. The spectral heights and the three individual trace values may vary. As the excess $\Delta=K-K_{\min}$ tends to zero, the infimum and supremum of $P(Y<1/2)$ are $b_*+\ell_-\Delta+O(\Delta^2)$ and $b_*+\ell_+\Delta+O(\Delta^2)$, with slopes approximately $-13178.942401$ and $1511.057463$. For example, adding thermal weight $10^{-8}$ at the cut and recalibrating the other three levels gives an excess of about $6.807\times10^{-13}$. The change in weight below the cut divided by this excess is about $-13178.94$. An added level approaching the cut from below approaches the upper slope. In the high-temperature limit, the full zero spectrum has an excess of about $6.1216\times10^{-4}$ above the minimum calibrated to its own moments. The small-excess expansion applies to comparison spectra close to the calibrated minimum. [Derivation and interval checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263557450)
