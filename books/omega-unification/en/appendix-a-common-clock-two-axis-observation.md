# Observer Invariance for Common-Clock Tangent Returns

## Two rotations with one set of scalar clocks

At a registered waist point let $N_0$ be the unit normal and let $(e_0,e_1,e_2)$ be an oriented orthonormal tangent frame, with meridian $e_0$. Use the totally geodesic waist surface tangent to $(e_1,e_2)$ and the meridian surface tangent to $(e_0,e_2)$. Their normal images lie in great two-spheres. They give orthogonal return axes in the same tangent frame. [Closed controls away from the waist](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls)

In each surface traverse the inverse Gauss image of the normal triangle $N_0,V_+,V_-,N_0$, where
$$
V_\pm=(127N_0+16(v\pm e_2))/129,\qquad
\cos\rho=127/129.
$$
Here $v=e_1$ on the waist and $v=e_0$ on the meridian surface. The normal sides are acute and stay in the radius-$\rho$ cap about $N_0$. The body reflection reversing $e_2$ fixes the base and swaps the two other vertices. Give the first and last side equal durations and use a time-symmetric progress schedule on every side. Then reflection maps each loop $P_j$ to its actual reverse at the same time parameter. It preserves speeds and the normal overlaps with the fixed base reference and with the corresponding reset normal. The two orientations therefore agree pointwise in coordinate, proper, fixed-reference and reset clocks.

Use the same four slots for the neutral setting $P_1P_1^{-1}P_2P_2^{-1}$ and the active settings $P_1P_1P_2P_2^{-1}$ and $P_1P_1^{-1}P_2P_2$. All settings return at the same base with the same four clock histories. The signed transport of either triangle is a rotation by its normal spherical area $E$ about the parallel normal to the surface, by Gauss–Bonnet and the Gauss map area formula. The right angle at $N_0$ gives $\tan(E/2)=\sin^2\rho/(1+\cos\rho)^2=1/128$. The active signed Spin lifts are $(16383+256u_j)/16385$ for the two chosen perpendicular unit imaginary axes $u_j$, taking the signs continuously from the trivial loop.

For the physical reflection, the regular chart is $X(s,\omega)=(1/2+b\sin(s/b))e_0+R(s)\omega$ with $b=1/\sqrt2$, $R(s)=b\cos(s/b)-1/2$, and $N(s,\omega)=\sin(s/b)e_0+\cos(s/b)\omega$. An ambient reflection $M$ fixing $e_0$ sends both $X(s,\omega)$ and $N(s,\omega)$ to the corresponding expressions with $M\omega$. This proves equivariance of the inverse Gauss paths at each time. Side durations can be taken large enough for subunit speeds in the common static product spacetime. The proper-time rate $\sqrt{1-|\dot X|^2}$ agrees pointwise.

The two physical curvature integrals can be computed directly. On the waist, $K_t\,dA=d\Omega$ since its intrinsic radius is $R(0)$, where $d\Omega$ is the unit normal sphere area. On the meridian surface parametrized by $s$ and angular great-circle arclength $t$, the metric is $ds^2+R(s)^2dt^2$. Thus $K_m\,dA=-R''(s)\,ds\,dt=b^{-1}\cos(s/b)\,ds\,dt$. This is also the normal spherical area density in latitude $s/b$ and azimuth $t$. The holonomies of the two triangles therefore both have magnitude $E$ in the common frame. The first loop has spin half-angle $E/2$, and its square has spin angle $E$ in the unit quaternion. The lift follows the continuous branch from shrinking the triangle to zero.

With light speed one, the coordinate and proper clocks are $t$ and $\int_0^t\sqrt{1-|\dot X|^2}\,du$. In side $j$ the fixed-reference and reset clocks are $-\log(N_0\cdot N(t))$ and $\sum_{k<j}-\log(N_k\cdot N_{k+1})-\log(N_j\cdot N(t))$, where $N_k$ are the side-start normals. Reflection fixes $N_0$ and carries each start normal to its corresponding start normal. It preserves these dots throughout the side.

Use the single quaternion gauge $Y=\bar N V$ for a physical tangent vector $V$ at normal $N$. The oriented edge $A\to B$ has continuous lift $(1+\bar B A)/\sqrt{2+2A\cdot B}$ in this gauge. Multiplying the three unnormalized factors in reverse written temporal order gives positive scalar parts with vector-to-scalar ratios $-i/128$ and $k/128$ at the common base $N_0=i$. Hence the signed axes of the displayed traversals are $u_1=-i$ and $u_2=k$ in one registered Spin frame. Normalization and squaring give the stated rational lifts. Both rotations have a non-dyadic rational entry of magnitude $2\cdot 16383\cdot256/16385^2$, which requires an extension of the fixed Hurwitz-alphabet coefficient ring.

The rational normal endpoints also compile into twelve ordered bilateral Ω-FRACTRAN transitions per setting. For an edge $A\to B$ use factors $1+B\bar A$ and $1+\bar A B$ with denominator $2(1+A\cdot B)$. Clear the factors to integers, then use the alternating prime guards of the fixed-word normal-arc compiler. With the initial register scaled by the product of the twelve divisors, only phase $i$ is integral at step $i$. The replay verifies all 36 transitions and the three final halts. The program selects inverse-Gauss arcs and the signed Spin lifts describe the resulting physical tangent transport.

## Exact and approximate equality of observations

Let $s_1,s_2$ be the two active tangent rotations and $G$ the group they generate. Each lift has the two eigenvalues $\cos E\pm i\sin E$ in $\mathbb Q(i)$, distinct from its roots of unity. The axial circle closures and their Lie bracket therefore give dense generation in $\mathrm{SU}(2)$. For a continuous common observation, equality of the neutral and both active readouts for every input direction makes the observation invariant on the whole unit tangent sphere. On each fixed-norm sphere it is therefore constant. With only one irrational axial control, the invariant is its axial component at fixed norm.

Write $d$ for chord distance and $|g|$ for word length in the two rotations and their inverses. Over all real $L$-Lipschitz observations with $|f(s_jx)-f(x)|\le\varepsilon$ at every input, the largest oscillation is exactly
$$
\max_{x,y}\inf_{g\in G}\{\varepsilon |g|+L\,d(gx,y)\}.
$$
Telescoping the generator differences proves the upper bound. For the lower bound fix $x$ and take the infimum as a function of $y$. The infimum is $L$-Lipschitz. Substitution of $g=s_jh$ changes the word length by at most one, so the same function meets the discrepancy bound and vanishes at $x$. For either extreme over $x,y$ the compact sphere and the uniform Lipschitz bounds give attainment.

The scale of this oscillation for the two algebraic controls is $\Theta(\varepsilon\log(L/\varepsilon))$ as $\varepsilon/L\to0$. For the lower bound, there are at most $2\cdot3^n-1$ reduced words of length at most $n$. On the unit sphere the chord caps of radius $3^{-n/2}$ about all those images of $x$ occupy at most half the normalized area. Choose $y$ outside them and take $n=\lfloor\log_3(L/\varepsilon)\rfloor$. Then every word costs at least $\min((n+1)\varepsilon,L3^{-n/2})$, of logarithmic order in this regime.

The algebraic lifts give an $L^2$ gap for the symmetric walk by Bourgain–Gamburd. Its projection to the sphere has the same gap bound. Use a lazy walk with mean-zero norm $\lambda<1$. For chord caps of radius $r$ at $x,y$, each of measure $\mu=r^2/4$, their $n$-step correlation is at least $\mu^2-\lambda^n\mu$. With $n=O(\log(1/r))$ this is positive. Some word sends a point within $r$ of $x$ to within $r$ of $y$, so it sends $x$ within $2r$ of $y$. Taking $r=\varepsilon/L$ gives the upper order. [Bourgain–Gamburd spectral gap](https://arxiv.org/abs/1108.6264)

For discrepancy measured instead by $\|f\circ s_j-f\|_p$ on the normalized sphere, the sharp oscillation for every fixed finite $1\le p<\infty$ is $\Theta_p(L^{2/(p+2)}\varepsilon^{p/(p+2)})$. The lazy gap implies $\|f-\int f\|_p\le C_p\varepsilon$. For $1<p<\infty$ this follows by interpolating the exponential mean-zero $L^2$ bound with the bound of two for $P^n-\Pi$ on $L^1,L^\infty$ and summing the resolvent series on $(I-P)f$. At $p=1$, the gap applied to indicators bounds the crossing mass below by a fixed multiple of the measure of the smaller side. Integrating level sets above and below a median gives the same estimate. If $A=\|f-\int f\|_\infty$, then on a chord cap of radius $A/(2L)$ the deviation is at least $A/2$. Its area gives the upper oscillation bound. The $L$-Lipschitz tent $L(r-d(x,x_0))_+$ on a cap of radius $r$ has oscillation $Lr$ and each translated discrepancy at most $2Lr(r^2/4)^{1/p}$. This attains the stated order.

For a rational shape parameter $r>0$, the vertices $[(1-2r^2)N_0+2r(v\pm e_2)]/(1+2r^2)$ give active angle $\theta=4\arctan(2r^2)$ and physical loop length $O(r)$. The sharp logarithmic order above is for each fixed nonzero $r$. For varying $r$, the linear observation $a\langle w,x\rangle$ gives $D_r(\varepsilon,L)\ge 2\min(L,\varepsilon/[2\sin(\theta/2)])$. Any two directions are connected by at most four arbitrary rotations about the two perpendicular axes. Rounding each target angle to the nearest multiple of $\theta$ uses at most $\lceil2\pi/\theta\rceil$ generator steps and introduces chord error at most $\theta/2$. Hence $D_r(\varepsilon,L)\le\min(2L,4\lceil 2\pi/\theta\rceil\varepsilon+2L\theta)$. For $\varepsilon\ge L\theta^2$, the sharp joint order is therefore $\min(L,\varepsilon/\theta)$ with constants uniform for small $r$.

The same joint order holds for $\varepsilon/L\ge\theta^A$ for any fixed $A>0$. In fact, with $c=\log 5/\log(3/2)$, a uniform fine-error upper bound is
$$
D_r(\varepsilon,L)\ \le\ C\min\!\left\{L,\frac{\varepsilon}{\theta}
\left[1+\frac{\log_+(L\theta/\varepsilon)}{\log(1/\theta)}\right]^c\right\}.
$$
Three Euler rotations about the two perpendicular Spin axes, rounded to multiples of $\theta$, give an initial net of operator-norm error $O(\theta)$ and word length $O(\theta^{-1})$. At error scale $\eta$, the logarithm of a target residual is $O(\eta)$. In imaginary quaternions it is the bracket of two vectors of norm $O(\sqrt\eta)$. Their exponentials' group commutator approximates the residual with error $O(\eta^{3/2})$. Substituting word approximations of error $\eta$ preserves this order because $VW-WV=[V-I,W-I]$. Each refinement multiplies word length by at most five and changes the error bound to $K\eta^{3/2}$ for a fixed $K$. Iteration from the initial error $O(\theta)$ gives word length at most $C\theta^{-1}[1+\log_+(1/\rho)/\log(1/\theta)]^c$ at target accuracy $\rho$. Apply the exact oscillation formula with $\rho=\varepsilon/(L\theta)$, using the diameter bound when this ratio is large.

## Finer word covering with the original two controls

Let $\varphi=(1+\sqrt5)/2$. For every $c>\log 2/\log\varphi$ there are $C_c,\theta_c>0$, uniform in $0<\theta\le\theta_c$, such that the original equal-angle controls satisfy
$$
D_r(\varepsilon,L)\le C_c\min\!\left\{L,\frac{\varepsilon}{\theta}
\left[1+\frac{\log_+(L\theta/\varepsilon)}{\log(1/\theta)}\right]^c\right\}
\qquad(\varepsilon,L>0).
$$
The sharp uniform order when $\varepsilon/L$ is smaller than every fixed power of $\theta$ remains open.

Take angular distance on $\mathrm{SU}(2)$, and put $T=\log(1/\theta)$. The Euler net and the commutator refinement above give precision $e^{-t}$ at length $O(1/\theta)$ for $0\le t\le KT$, for every fixed $K$. Choose an Elkasapy word of length $\ell$ and exact conjugate cancellation order $n\ge2$ with $\log\ell/\log n<c$. Its displacement on two conjugates of spin angle $\psi$ with relative axis angle $b$ is $\psi^n(F(b)+O(\psi))$, uniformly in $b$. Indeed its logarithm has a homogeneous leading term of degree $n$, with a uniform Taylor remainder on the compact axis space. Invariance under simultaneous conjugation gives the continuous norm $F$. At aligned axes the word is the identity by its zero abelianization, and exact conjugate order gives $\max F>0$. [Kuperberg, §4 and Appendix 8](https://arxiv.org/abs/2306.13158)

For every $t\ge T$ construct a word with displacement in $[e^{-t},2e^{-t}]$. Fix $A$ large enough that $(3/2)e^{-A}<\max F$. In the base range $T\le t\le nT+A$, round $B e^{-t/n}$ upward to a multiple of the generator spin angle $\theta/2$ and take that power of the first generator. With $B$ a sufficiently large fixed constant, the resulting $\psi$ is between $B e^{-t/n}$ and $(B+\tfrac12 e^{A/n})e^{-t/n}$. The desired leading coefficient $(3/2)e^{-t}/\psi^n$ ranges in a compact subinterval of $(0,\max F)$. Use a conjugator realizing it, and then round that conjugator with the coarse Euler net. The Taylor and rounding errors are uniformly $o(\psi^n)$ as $\theta\to0$, so the actual displacement lies in the required interval. This costs $O(1/\theta)$. For $t>nT+A$ use the preceding word at $t'=(t-A)/n$ as the common input and repeat the conjugation. Now the desired coefficient lies in $[(3/2)2^{-n}e^{-A},(3/2)e^{-A}]$. The length $S(t)$ obeys $S(t)\le\ell S(t')+O(1/\theta)$. Each step divides $t+A/(n-1)$ by $n$ until it reaches the base interval. Consequently $S(t)=O(\theta^{-1}(t/T)^c)$ with the constant uniform in $\theta$.

For an arbitrary target, first approximate it to precision $e^{-u}$ for $u=(1-\beta)t$. Its residual is a product of two conjugates of the word at scale $u$. For two unit quaternions of the same spin angle $\psi$, the scalar part of their product ranges over $[\cos(2\psi),1]$ as their axes vary. Simultaneous conjugation sets the residual axis, and $\psi\ge e^{-u}$. Replacing the two conjugators by words of precision $e^{-v}$ changes the product by $O(e^{-u-v})$. This follows by conjugating the word minus the identity and bounding its norm by $O(e^{-u})$. Take $v=\beta t+B_0$ with $B_0$ fixed and large enough. The length satisfies
$$
W(t)\le W((1-\beta)t)+4W(\beta t+B_0)+2S((1-\beta)t).
$$
Choose $\beta>0$ small enough that $(1-\beta)^c+4\beta^c<1$. For $t>KT$, take $K$ large and the angle cutoff small enough that both arguments lie in $[T,t)$ and $(1-\beta)^c+4(\beta+B_0/t)^c$ stays strictly below one uniformly. The base net and this strict bound then give $W(t)=O(\theta^{-1}(t/T)^c)$ for $t\ge T$ by induction on recursion depth. In the oscillation formula take target precision $\varepsilon/(L\theta)$ when that ratio is small, and use the diameter bound otherwise.

## Four calibrated rational controls

A menu with two angles on each perpendicular axis gives a uniform upper bound of logarithmic order in the accuracy. Begin with the rational normal frame $N_0,v,e_2$ used for the reflected triangle. Write its two other vertices as
$$
V_\pm=\frac{(1-x^2-y^2)N_0+2xv\pm 2ye_2}{1+x^2+y^2}.
$$
If $E$ is the oriented area of the normal triangle, the determinant formula gives $\tan(E/2)=2xy/(1+x^2-y^2)$ in the positive orientation. For any sufficiently small positive rational $t=\tan(E/2)$, take $m=\lfloor t^{-1/2}\rfloor$, $Z=2m+t(1-m^2)$, $x=2(1-tm)/Z$, and $y=t(1+m^2)/Z$. These are rational and satisfy the conic equation by substitution. Both are positive and of order $\sqrt t$, so the arcs stay acute in the regular inverse-Gauss cap. Reversal realizes negative $t$. The reflected clock identities persist, the length is $O(\sqrt{|t|})$, and the double traversal has lift $(1+u_jt)/(1-u_jt)$ in its oriented axis $u_j$.

Let $Q_j=\cos E_*+u_j\sin E_*$ be the fixed rational lifts above and $\alpha=E_*/(2\pi)$. For consecutive convergents $p_k/q_k,p_{k+1}/q_{k+1}$ of $\alpha$, realize $Q_j^{q_k},Q_j^{q_{k+1}}$ for each axis. The powers have rational coefficients and approach the identity with signed phase $2\pi(q_i\alpha-p_i)$. Their half-angle tangents are rational and give the required triangles. Use all four loop types in both passes of their slots, reversing the second pass in each unselected slot. Neutral reverses all four. The reflected traversal gives the same four clock histories throughout this 24-arc menu. The ordered bilateral phase-guard construction applies to its rational endpoints.

The larger of the two unsigned rotation angles $\theta_k$ satisfies $\theta_k\asymp1/q_{k+1}$, by the consecutive-error bounds $1/(q_k+q_{k+1})<|q_k\alpha-p_k|<1/q_{k+1}$. The determinant identity $p_{k+1}q_k-p_kq_{k+1}=\pm1$ expresses each fixed $Q_j$ as an exact word of length $|p_k|+|p_{k+1}|=O(\theta_k^{-1})$ in the corresponding two shrinking lifts. For instance, $1/402$ and $7/2815$ give $2815-7\cdot402=1$. If the discrepancy per calibrated control is at most $\varepsilon$, the discrepancy of each fixed control is at most $C\varepsilon/\theta_k$. The fixed-pair spectral-gap estimate therefore gives
$$
D(\varepsilon,L)\le C'\min\!\left\{L,\frac{\varepsilon}{\theta_k}\left[1+\log_+(L\theta_k/\varepsilon)\right]\right\}.
$$
The constant is uniform for all sufficiently large $k$ in this four-control family.

## Sharp mean-power bounds for sufficiently small steps

Let $D_p(\theta,\varepsilon,L)$ be the maximal oscillation under the two perpendicular controls of angle $\theta$, with each discrepancy bounded by $\varepsilon$ in $L^p$ and the observation chord-Lipschitz with constant $L$. Put $\eta=\varepsilon/(L\theta)$ and define
$$
F_p(\eta)=
\begin{cases}
\eta^{2p/(p+3)},&1\le p<3,\\
\eta[\log(1/\eta)]^{2/3},&p=3,\\
\eta,&3<p<\infty.
\end{cases}
$$
For small positive $\eta,\theta$, the two-sided bound is
$$
c_p L F_p(\eta)\le D_p(\theta,\varepsilon,L)
\le C_p L\bigl(F_p(\eta)+\theta\bigr).
$$
In particular, the order is sharp uniformly on $\theta\le C_0 F_p(\eta)$ for each fixed $C_0$.

Use the rotation vector fields $X_1,X_2$ about the two axes. In coordinates $(y,z)$ near the first axis point, $X_1=-z\partial_y+y\partial_z$ and $X_2=-x\partial_z$ with $x=\sqrt{1-y^2-z^2}$. The radius $\rho=(z^4+y^2)^{1/4}$ has sublevel area $O(r^3)$ at radius $r$, satisfies $|X_i\rho|\le C$, and has ordinary spherical gradient bounded by $C/\rho$. For $1\le p<3$, a bump of height $A$, constant on $\rho\le r/2$ and decreasing linearly to zero at $\rho=r$, has Lipschitz bound $CA/r^2$ and derivative norms at most $C_p A r^{3/p-1}$. Take $r=\eta^{p/(p+3)}$ and $A=c_pLr^2$. For $p=3$, take $r=\sqrt\eta$, $M=\log(R/r)$ with fixed small $R$, and clip $(A/M)\log(R/\rho)$ to $[0,A]$. Its Lipschitz bound is $CA/(Mr^2)$. Each dyadic shell contributes $O(1)$ to the integral of $\rho^{-3}$, so the derivative norms are at most $CA/M^{2/3}$. Take $A=cL\eta M^{2/3}$. For $p>3$, a linear coordinate of amplitude $cL\eta$ suffices. Each construction meets the finite discrepancy budget by integrating the derivative over the rotation and using area invariance.

For the continuum upper bound, write $H_p(f)=\|X_1f\|_p+\|X_2f\|_p$. Near the equator, the fields control $\partial_z$ and $z\partial_\phi$ in height and longitude coordinates. For a region with compact closure in one such chart, denote its combined directional perimeter by $P$, and the length of its longitude projection by $m$. Slicing in $z$ gives $2m\le P$. The area of the region in $|z|\le r$ is at most $2rm$. Outside that strip, a nonempty horizontal slice incurs weighted perimeter at least $2r$, giving area at most $mP/(2r)$. Take $r=\sqrt P$ to get the $2/3$ isoperimetric exponent. The fields span the tangent plane uniformly on the polar patches, which gives the same exponent by the planar perimeter inequality there. Coarea and a partition of unity give $\|g\|_{3/2}\le C(H_1(g)+\|g\|_1)$. For $g\ge0$ with positive set of area at most one half, remove the second term by averaging $g$ over all rotations. Each rotation has an Euler decomposition of bounded total angle about the two axes, so $\|g-\int g\|_1\le C H_1(g)$. On the zero set, this controls $\|g\|_1/2$.

Take either positive or negative part $g$ about a median of $f$, and define $a_j=\inf\{a\ge0:\mu(g>a)\le 2^{-j}\}$, where $\mu$ is normalized sphere area. These levels increase with $j$ and $a_1=0$. Apply the $L^{3/2}$ estimate to $g-a_j$ clipped to $[0,a_{j+1}-a_j]$. When $a_{j+1}>a_j$, the derivative is supported on the layer $E_j=\{a_j<g<a_{j+1}\}$, of measure at most $2^{-j}$, and its plateau has measure at least $2^{-j-1}$. Hölder gives
$$
a_{j+1}-a_j\le C\,2^{j(1/p-1/3)}H_p(g;E_j).
$$
For $p<3$, this gives $a_j\le C_p H_p(f)2^{j(1/p-1/3)}$. For $p=3$, disjoint layers give $a_j\le Cj^{2/3}H_3(f)$. A chord cap of radius proportional to $A/L$ at $A=\max g$ has $g\ge A/2$, so $A\le C H_3(f)[1+\log_+(L/A)]^{2/3}$. This gives the stated critical upper order when $H_3(f)\le CL\eta$. For $p>3$ the layer weights are summable, giving $\max g\le C_p H_p(f)$.

For $p<3$, take $\delta=cA/L$. At a maximum one of the two fields has speed at least $1/\sqrt2$. Its height and azimuth coordinates provide a uniform flow box, and a transverse segment of length comparable to $\delta$ has $g\ge3A/4$ by the Lipschitz bound. Follow its fibers for time $r=\sqrt\delta$. If at least half of the fibers reach $g\le A/4$, Hölder along those fibers gives $H_p(f)^p\ge c_p\delta A^p r^{1-p}$. Otherwise $g\ge A/4$ on area at least $c\delta r$, and the quantile bound gives $H_p(f)\ge c_p A(\delta r)^{1/p-1/3}$. Both give $H_p(f)\ge c_p A(A/L)^{(3-p)/(2p)}$, proving the upper order when $H_p(f)\le CL\eta$.

To transfer the continuum estimate to finite steps, average $f$ against the normalized central kernel on $\mathrm{SO}(3)$ proportional to $[\sin(M\alpha/2)/\sin(\alpha/2)]^6$, where $\alpha\in[0,\pi]$ is the rotation angle. Haar angular density is proportional to $\sin^2(\alpha/2)$. Bounding the ratio by $C\min(M,\alpha^{-1})$ and below by $cM$ on $\alpha\le1/M$ gives normalization of order $M^3$ and first angular moment $O(M^{-1})$. The average $f_M$ is $L$-Lipschitz, stays within $O(L/M)$ of $f$, and retains the same discrepancy budget by centrality. On each rotation orbit it is a trigonometric polynomial of degree at most $3(M-1)$. To see this, transfer the orbit rotation onto the averaging kernel. The kernel is a polynomial in $\cos\alpha$ of degree $3(M-1)$ by the squared-sine ratio identity, and $\cos\alpha(RR_i(-t))=(\operatorname{tr}(RR_i(-t))-1)/2$ has degree at most one in $t$.

Choose $M$ comparable to $\theta^{-1}$ with $3(M-1)\theta\le1$. Let $k$ be the integrable inverse Fourier transform of a smooth cutoff of $i\xi/(\exp(i\xi)-1)$ equal to that multiplier for $|\xi|\le1$ and supported in $(-\pi,\pi)$. On each orbit frequency $n$, taking $\xi=n\theta$ shows that
$$
X_i f_M(x)=\theta^{-1}\int_{\mathbb R} k(t)
 \bigl[f_M(R_i(\theta(t+1))x)-f_M(R_i(\theta t)x)\bigr]\,dt,
\qquad \int_{\mathbb R} k(t)e^{i\xi t}\,dt
 =\frac{i\xi}{e^{i\xi}-1}\quad(|\xi|\le 1).
$$
Minkowski and invariance of sphere area give $H_p(f_M)\le C\varepsilon/\theta$. Applying the continuum estimates to $f_M$ and adding the smoothing error proves the finite-step bound.

## Sharp $L^1$ observation bounds across all shrinking scales

Let $\lambda=\varepsilon/L$ and $\eta=\lambda/\theta$, with positive $L,\varepsilon$. For sufficiently small $\theta,\eta$, the largest oscillation of an $L$-Lipschitz observation with $L^1$ discrepancies at most $\varepsilon$ under the original two controls satisfies
$$
D_1(\theta,\varepsilon,L)\asymp L\max\{\lambda^{1/3},\sqrt{\eta}\}.
$$
The constants are uniform in both parameters. More generally, for each fixed $1\le p<\infty$, set $a=\|f-\int f\|_\infty/L$ and assume the discrepancies in $L^p$ are at most $\varepsilon$. Then
$$
a\min(a,\theta)^{2/p}\le C_p\lambda\,\theta^{-1+1/p}.
$$

Use the original word covering estimate with any fixed exponent it supplies, such as $c=\log 5/\log(3/2)$ from the elementary commutator net. Approximating each Haar rotation to accuracy $\eta$ and integrating its difference gives
$$
\|f-\textstyle\int f\|_p/L\le C(\lambda/\theta)B,\qquad
B=\left[1+\frac{\log_+(\theta/\lambda)}{\log(1/\theta)}\right]^c.
$$
Choose $x_0$ attaining the largest absolute deviation and choose a sign so that the positive part $g$ of the signed centered observation attains $La$ there. The function $g$ has the same Lipschitz and discrepancy budgets and obeys the same global norm bound. Take the chord cap $E_0$ of radius $r=c_0\min(a,\theta)$ about $x_0$, with small fixed $c_0$. Its normalized restricted norm $G_0=\|\mathbf 1_{E_0}g\|_p/L$ is comparable to $a r^{2/p}$.

The exact Spin commutator supplies rotations at arbitrarily small scales with controlled word lengths. Choose an original axis $v$ with $|v\cdot x_0|\le1/\sqrt2$, and write $u$ for the other axis. Let $Q_1$ lift the rotation about $v$ or its inverse, and let $P$ lift the rotation about $u$. All initial lifts have positive scalar part. Define $Q_{j+1}=PQ_jP^{-1}Q_j^{-1}$ and let $\delta_j$ be its unsigned rotation angle. If $Q_j=w_j+z_j$ and $R=\operatorname{Ad}P$ on the imaginary parts, quaternion multiplication gives
$$
|Q_{j+1}-1|=2\sin(\theta/2)|(z_j)_\perp|,\qquad
|u\cdot z_{j+1}|=|\sin\theta|\,|(z_j)_\perp|^2 ,
$$
where $\perp$ means perpendicular to $u$. Also $|z_{j+1}|=|Q_{j+1}-1|\sqrt{1-|Q_{j+1}-1|^2/4}$. The chord distances to identity contract from $O(\theta)$, and the axes of every $Q_j$ have $u$ component $O(\theta)$ uniformly in $j$. Since the first axis is perpendicular to $u$, these identities inductively give
$$
c_1\theta\delta_j\le\delta_{j+1}\le C_1\theta\delta_j,\qquad
\delta_1=\theta,\qquad |Q_j|_{\rm word}\le3\cdot2^{j-1}.
$$

Choose the sign of the first rotation so its orbit reaches the maximum of $|u\cdot x|$ for some time in $[0,\pi]$. That maximum is at least $1/\sqrt2$. Keep the $\theta$-spaced centers in a short fixed interval just after that time, where $|u\cdot x|\ge1/2$. There are at least $c/\theta$ such centers. All $\theta$-spaced centers from the start through this interval are separated by at least $\sigma\theta$ for a fixed $\sigma>0$. This follows from the circle chord formula and the lower bound on speed about $v$.

At stage $j\ge2$ shift each preceding center by the rotation $Q_j$ through times $0,\ldots,\lfloor\kappa\delta_{j-1}/\delta_j\rfloor$, where $\kappa$ is a small positive constant. There are between $c/\theta$ and $C/\theta$ shifts. The cumulative displacement after the first stage is at most $\kappa\sum_{j\ge1}\delta_j=O(\theta)$, so the centers stay in $|u\cdot x|\ge1/3$. The axis bound therefore gives a uniform lower speed about $Q_j$ there. Within one family the same circle formula separates the centers by at least $\sigma\delta_j$, after fixing a small enough $\sigma$. Across families the previous separation $\sigma\delta_{j-1}$ loses at most $2\kappa\delta_{j-1}$ and remains at least $\sigma\delta_j$ for $\kappa\le\sigma/4$ and small $\theta$. The estimates give an invariant for the entire family at every stage. All centers lie in $|u\cdot x|\ge1/3$, and all pairs of distinct centers have distance at least $\sigma\delta_j$, including those whose parents belong to different earlier families. Fix $\theta$ small enough that $C_1\theta\le1/2$ and $c_0\le\sigma/8$. Use stages through the last $K$ with $\delta_K\ge4r/\sigma$. Then $K\ge1$ and all translated unions used in a stage, including the intermediate ones in the telescoping argument, are disjoint. The stopping rule and the lower contraction bound give $r>(\sigma/4)\theta(c_1\theta)^K$, hence $\log(1/r)\le C(K+1)\log(1/\theta)$.

For any word $W$ of length $\ell$ and a set $F$ with disjoint shifts $F,WF,\ldots,W^nF$, telescoping on those shifts gives, for $1\le m\le n$,
$$
\|\mathbf1_F(g\circ W^m-g)\|_p^p
\le m^{p-1}\sum_{i=0}^{m-1}\int_{W^iF}|g\circ W-g|^p
\le m^{p-1}(\ell\varepsilon)^p.
$$
Thus a shifted copy can lose at most $n^{1-1/p}\ell\varepsilon$ of its restricted norm. Apply this first to the starting cap and then at every stage to the entire preceding union of caps. Put $d=\lambda\theta^{-1+1/p}$, and let $G_j$ be the restricted norm divided by $L$ on the union at stage $j$. Since every stage has order $\theta^{-1}$ shifts and the word lengths grow at most as $2^j$, we have
$$
G_j\ge(c_2/\theta)^{1/p}(G_{j-1}-C_p2^j d).
$$
If $G_0$ exceeds a sufficiently large constant times $d$, this implies $G_j\ge q^jG_0$ with $q=(c_2/\theta)^{1/p}/2\ge4$. Indeed the gain in each previous step leaves the next loss at most half the inherited norm.

Put $x=G_0/d$ in this case. The lower estimate $G_0\ge c_p r^{1+2/p}$ and the stopping bound give $B\le C_p(K+1)^c(1+\log x)^c$ by splitting $\theta/\lambda=(\theta^{1/p}/G_0)x$. Also $q^K\ge c_p\theta^{-1/p}(K+1)^c$, since $q\theta^{1/p}$ is constant and $q^{K-1}$ grows geometrically. Compare $G_K\ge q^KG_0$ with the global norm bound $G_K\le C d\theta^{-1/p} B$. It follows that $x\le C_p(1+\log x)^c$, which bounds $x$ uniformly. This gives the claimed inequality for $a$ in both cases.

Every rotation in a finite set of stages is a signed word in the original doubled returns. Concatenate their primitive type blocks to realize them and neutrality on one clock, with one active block at a time. A letter uses a same-sign pair when active and opposite signs when inactive. The compared menus hence retain all four pointwise clock histories.

When $p=1$ and $\lambda\le\theta^3$, the inequality gives $a\le C\lambda^{1/3}$, including when $a>\theta$ because then $a\le C\lambda/\theta^2$. At $\lambda\ge\theta^3$, the preceding continuum transfer gives $D_1\le C L(\sqrt\eta+\theta)\le2C L\sqrt\eta$. For matching lower bounds, a chord tent of height $Lr$ has difference under either rotation bounded by $L\min(r,\theta)$ and supported on area $O(r^2)$. Use $r$ a small multiple of $\lambda^{1/3}$ in the first regime and of $\sqrt\eta$ in the second. The same sharp order holds under the paired six-prime retained-zero preparation, whose density is uniformly bounded above and below at sufficiently large $T$ under the RH input [@thm-ou-ch03-imported-rh]. The maximum of two antipodal tents gives an even witness and cancels the leading odd prime correction.

## Sharp mean-power bounds at very fine errors

For fixed $1<p<\infty$, put $S=\log(1/\theta)$ and $\lambda=\varepsilon/L$. There is $A_p>0$ such that, uniformly for sufficiently small $\theta$ and $0<\lambda\le\exp[-A_p S\log(S+2)]$,
$$
D_p(\theta,\varepsilon,L)\asymp_p L\lambda^{p/(p+2)}.
$$
This is the same cap scale that gives the general lower bound. The upper bound uses a variable number of disjoint shifts at each stage of the preceding proof.

The exact Spin recurrence has one more identity. If $Q_j=w_j+z_j$ and $R=\operatorname{Ad}P$, then
$$
z_{j+1}\cdot z_j=w_j(Rz_j-z_j)\cdot z_j
=-w_j(1-\cos\theta)|(z_j)_\perp|^2.
$$
Dividing by $|z_j||z_{j+1}|$ and using the commutator norm formula bounds the absolute dot product of adjacent unit axes by $C\theta$. At a maximum point $x_0$, at least one of any two such axes has speed bounded below by an absolute constant. Start with the mobile original axis at index $j_1=1$. At each next stage select one of the next two indices with this speed lower bound. Thus $j_i\le2i-1$, the word length is at most $C4^i$, and $\Delta_i=\delta_{j_i}$ satisfies $c\theta^2\Delta_i\le\Delta_{i+1}\le C\theta\Delta_i$.

Use $r=c_0a$ for the initial cap, where $a=\|f-\int f\|_\infty/L$. The preceding cap estimate gives $a<\theta$ throughout the stated fine range for small enough $\theta$. At stage $i$ allow any number $n_i+1$ of shifts from zero through $n_i\le N_\theta=\lfloor b_*/\theta\rfloor$, with fixed small $b_*>0$. The cumulative displacement from $x_0$ is at most $N_\theta\sum_i\Delta_i\le 2b_*$. The selected axes therefore retain their speed lower bound at all used centers. Within each family of shifts, circle geometry separates centers by at least $\sigma\Delta_i$. Across distinct parents the previous separation $\sigma\Delta_{i-1}$ loses at most $2N_\theta\Delta_i$. Choose $b_*$ small enough that at least half the previous separation remains, which exceeds $\sigma\Delta_i$. Stop at the last $K$ with $\Delta_K\ge4r/\sigma$. The intermediate shifted unions used in each telescoping estimate are disjoint. The lower bound on successive angle ratios and the stopping rule give $\log(1/r)\le C(K+1)S$.

Let $G_i$ be the restricted $L^p$ norm divided by $L$ on the stage-$i$ union, for the nonnegative signed deviation used above. Put $h_i=G_i/\lambda$ and take
$$
n_i=\min\left\{N_\theta,\
\left\lfloor\left(\frac{h_{i-1}}{C_0 4^i}\right)^{p/(p-1)}\right\rfloor\right\}.
$$
For large enough fixed $C_0$, the disjoint-shift loss $n_i^{1-1/p}\ell_i\varepsilon$ is at most half the preceding norm, so $h_i\ge \tfrac12(n_i+1)^{1/p}h_{i-1}$. Suppose $h_0$ exceeds a sufficiently large constant. Before the first stage with $n_i=N_\theta$, write $b=p/(p-1)$ and use $\log h_i\ge b\log h_{i-1}-C_p(i+1)$. The series $\sum_{i\ge1}(i+1)b^{-i}$ converges, so $\log h_i\ge c_p b^i$ before that stage. The constant in the assumption on $h_0$ also makes all those multipliers at least eight. Therefore the first stage with $n_i=N_\theta$ occurs by $I_\theta=O_p(\log(S+2))$ whenever $K\ge I_\theta$. Once reached, the same choice persists. Its multiplier is at least eight while $C_04^i$ grows by four at each step.

The preceding cap bound gives $a\le C_p(\lambda\theta^{-1+1/p})^{p/(p+2)}$. The fine-error hypothesis with large enough $A_p$ and the stopping bound therefore give $K\ge2(I_\theta+\lceil 2p\rceil+2)$. On each of at least $K/2+\lceil 2p\rceil$ stages the multiplier is $\tfrac12(N_\theta+1)^{1/p}\ge\theta^{-1/(2p)}$ and at least eight. Reserve $\lceil 2p\rceil$ stages to supply $\theta^{-1}$ and use the remaining geometric growth to dominate $(K+1)^c$, where $c$ is the fixed word-covering exponent. Thus $G_K\ge c_p\theta^{-1}(K+1)^cG_0$. In the global estimate $G_K\le C(\lambda/\theta)B$, split $\theta/\lambda=(\theta/G_0)h_0$. From $G_0\gtrsim_p r^{1+2/p}$ and the stopping estimate, $B\lesssim_p(K+1)^c(1+\log h_0)^c$. It follows that $h_0\lesssim_p(1+\log h_0)^c$, hence $h_0$ is bounded. Since $G_0\asymp_p a^{1+2/p}$, this proves the upper bound. A chord tent of radius a small constant times $\lambda^{p/(p+2)}$ gives the lower bound, by height times cap area in its discrepancy power. The uniformly bounded retained-zero density transfers the result under the RH input, with a fixed slack in $A_p$.

### The loss at intermediate fine precision

The independent sshx audit gives a finer estimate before the very-fine range. Set $\alpha=p/(p+2)$, $H=\log(1/\lambda)$ and $b=p/(p-1)$. For each $0<\kappa<(\alpha/2)\log b$ and $0<\lambda\le\theta^3$,
$$
D_p/L\lesssim_{p,\kappa}\lambda^\alpha
     \exp\!\bigl[C_{p,\kappa}S\exp(-\kappa H/S)\bigr].
$$
It suffices to consider $3S\le H\le A_p S\log(S+2)$ by the preceding sharp bound. In this range the Haar estimate gives $\log h_i\le2S$ for every stage. Once the number of copies reaches its maximum, each step increases $h_i$ by at least $\theta^{-1/(2p)}$ and $h_i\ge1$ under the large-$h_0$ hypothesis. Thus at most $\lceil4p\rceil$ saturated stages can occur. Applying the unsaturated recurrence to the first $\max(0,K-\lceil4p\rceil-1)$ stages gives $\log h_0\le C_p+C_p S b^{-K}$. The stopping inequality in its explicit form is $\log(1/r)\le S+2K(S+\log(1/c_1))+C$, from $j_{K+1}\le2K+1$ and $\delta_{j+1}\ge c_1\theta\delta_j$. The preceding cap estimate also gives $\log(1/r)\ge\alpha H-(p-1)S/(p+2)-C_p$. These bounds imply $b^{-K}\lesssim_{p,\kappa}\exp(-\kappa H/S)$. Using $a\lesssim_p(\lambda h_0)^\alpha$ proves the claim. As $H/S\to\infty$, the multiplicative loss relative to the pure cap scale is at most $\theta^{-o(1)}$. Fixed upper and lower density bounds transfer the estimate with altered constants.

## Periodic observations at intermediate error scales

The two original controls admit observations whose oscillation exceeds both the continuum and the isolated-cap lower scales. For example, when $p=2$ and $\lambda=\varepsilon/L\asymp\theta^3$, the following construction gives $D_2\gtrsim L\theta^{10/7}$. The respective powers for the preceding isolated-cap and continuum lower bounds are $3/2$ and $8/5$.

### Pulses at the rotation spacing

Near $e_1$ use height and longitude about $e_2$,
$$
(x,y,z)=\bigl(\sqrt{1-y^2}\cos\phi,\ y,\ \sqrt{1-y^2}\sin\phi\bigr).
$$
The normalized area is $dy\,d\phi/(4\pi)$. Rotation about $e_2$ fixes $y$ and translates $\phi$ by $\pm\theta$. The unit-speed field $X_1$ for rotation about $e_1$ satisfies $X_1y=-z$ and $X_1\phi=xy/(1-y^2)$.

Write $T(t)=(1-|t|)_+$ and $H_\phi(\phi)=T(\operatorname{dist}(\phi,\theta\mathbb Z)/a)$. For $\theta\le R\ll1$, $R^3\le a\le R^2$ and $a\le\theta/8$, take
$$
f(y,\phi)=c_0 L a\,T(y/R^2)T(\phi/R)H_\phi(\phi).
$$
Extend $f$ by zero outside the chart. Its oscillation is $c_0La$. The smallest cutoff scale is $a$, and the chart and geodesic-to-chord comparisons bound its Lipschitz constant by $C c_0L$. Fix $c_0$ small enough for the budget $L$. The support area is at most $C aR^3/\theta$ by counting the pulse intervals in $|\phi|\le R$. Rotation about $e_2$ preserves $H_\phi$ exactly and changes its envelope by at most $\theta/R$. The difference support has the same area bound, using $|\phi|\le R+\theta$.

For the first control, on the derivative support $|X_1y|\lesssim R$ and $|X_1\phi|\lesssim R^2$. The derivative bound is
$$
|X_1f|\lesssim La(R/R^2+R^2/R+R^2/a)\lesssim La/R.
$$
Integration along the area-preserving flow gives $\|f\circ s_1-f\|_p\le\theta\|X_1 f\|_p$. Thus both discrepancies are at most $C_p L\theta^{1-1/p}a^{1+1/p}R^{3/p-1}$. For $R\ge16\theta$, the second discrepancy has this order on the witness itself. Take $|y|\le R^2/2$ and pulse intervals of radius $a/2$ in $R/4\le\phi\le R/2-\theta$ before the positive step. The envelope changes there by exactly $\theta/R$, and the remaining factors are at least one half.

For $1<p<3$, take $R=\sqrt a$. If $\lambda\asymp\theta^s$ with $3(p+1)/(2p)<s<2+4/p$, choose $a$ to be a sufficiently small constant times $(\lambda\theta^{-1+1/p})^{2p/(p+5)}$. Then $\theta^2\ll a\ll\theta$ and both discrepancy budgets hold. The exponent $2p(s-1+1/p)/(p+5)$ is strictly below both $ps/(p+2)$ and $2p(s-1)/(p+3)$ in this interval. For $p=3$, the same choice improves the critical continuum lower scale at fixed $2<s<10/3$, even with its logarithmic factor. For $p>3$, taking $R=a^{1/3}$ instead gives discrepancy at most $C_pL\theta^{1-1/p}a^{(2p+6)/(3p)}$.

### Pulses in both height and longitude

For $\theta^3\le a\le\theta^2/8$, also multiply $f$ by $H_y(y)=T(\operatorname{dist}(y,\theta^2\mathbb Z)/a)$. Take $\theta\le R\le a^{1/3}$. The Lipschitz and amplitude conclusions persist, and the support area is now at most $C a^2R^3/\theta^3$ by counting both pulse families. Rotation about $e_2$ still changes only the longitude envelope.

Let $(y',\phi')$ be the coordinates after rotation about $e_1$. On the union of the support and its rotated pullback, the short trajectory stays in $|y|\lesssim R^2$, $|\phi|\lesssim R$. This follows by starting at whichever endpoint is in support and applying the plane rotation in $(y,z)$. Hence $|\phi'-\phi|\lesssim\theta R^2\le a\theta/R$, and $\phi$ is within $Ca$ of some $k\theta$ since a longitude pulse is active at one endpoint. The identity $y'-y=(\cos\theta-1)y-\sin\theta\,z$, with $z=\phi+O(R^3)$, gives
$$
|y'-y+k\theta^2|
\lesssim\theta a+\theta R^3+\theta^2R^2+\theta^3R
\lesssim a\theta/R.
$$
Periodicity of $H_y$ cancels the integer multiple of $\theta^2$. Both pulse changes are therefore $O(\theta/R)$. The envelope changes obey the same bound since $|y'-y|\lesssim\theta R$. Thus both discrepancy norms are at most $C_p L\theta^{1-3/p}a^{1+2/p}R^{3/p-1}$, by integrating over the support unions.

For $3<p<6$ use $R=a^{1/3}$ and $a\asymp\theta^t$ with $\max(2,9/(9-p))<t<3$. At $\lambda\asymp\theta^s$ with $s=1-3/p+(2p+9)t/(3p)$, a constant adjustment of $a$ ensures the budgets. Then $D_p\gtrsim L\theta^t$, and $t<ps/(p+2)$ and $t<s-1$. For instance, at $p=4$, $t=5/2$ this gives oscillation at least of order $L\theta^{5/2}$ at $\lambda\asymp\theta^{91/24}$.

The witnesses use the two tangent returns with all four pointwise clock histories held equal. Their bounds extend to the paired six-prime retained-zero preparation, since the RH input gives uniformly bounded positive density for large $T$. Taking the maximum with the antipodal copy yields even witnesses with the same orders and cancels the leading odd density correction in the absolute paired power.

### A cap estimate away from the rank-defect plane

Suppose the maximum absolute deviation from the sphere mean occurs at $x_0$ with $|(e_1\times e_2)\cdot x_0|\ge\kappa>0$ fixed, and let $a=\|f-\int f\|_\infty/L$. The disjoint-shift estimate improves here to
$$
a\min(a,\theta)^{2/p}
\le C_{\kappa,p}\lambda\theta^{-(p-1)^2/p^2} B,
$$
where $B$ is the global word-covering factor. In particular, at $p=2$ and $\lambda\asymp\theta^3$, this gives $a\lesssim_\kappa\theta^{11/8}$.

The map $(s,t)\mapsto R_2(t)R_1(s)x_0$ is bi-Lipschitz on a sufficiently small fixed rectangle at zero. Its derivative at zero has area determinant at least $\kappa$ in absolute value. Projecting to the tangent plane at $x_0$ keeps that derivative at zero and makes its variation uniformly small on the rectangle. Integration along parameter segments gives a uniform lower separation bound. In the resulting grid take $n_1\asymp\theta^{-(p-1)/p}$ steps about the first axis and $n_2\asymp\theta^{-1}$ about the second. The centers are separated by at least $c_\kappa\theta$, so all intermediate shifted unions of caps of radius $r=c'_\kappa\min(a,\theta)$ are disjoint. Write $G_0\asymp_{\kappa,p} ar^{2/p}$ for the initial restricted norm divided by $L$.

If $G_0$ exceeds a sufficiently large constant times $\lambda\theta^{-(p-1)^2/p^2}$, the first per-copy loss $\lambda n_1^{1-1/p}$ leaves at least half its inherited norm. The first union then has norm at least a fixed multiple of $\theta^{-(p-1)/p^2}G_0$, which also exceeds twice the second per-copy loss $\lambda n_2^{1-1/p}$. Thus the final union amplifies by a factor of order $n_1^{1/p}n_2^{1/p}$. Dividing the global norm bound $C(\lambda/\theta)B$ by this factor gives the claimed estimate. The lower-$G_0$ case satisfies it directly since $B\ge1$.

## A global upper bound at cubic error for $p=2$

For the original two perpendicular tangent controls, suppose $\lambda=\varepsilon/L\asymp\theta^3$. Then
$$
D_2(\theta,\varepsilon,L)\lesssim L\theta^{15/11}.
$$
The constants are uniform for small $\theta$ with fixed comparison constants in the budget. Along with the periodic witness, this bounds the oscillation between orders $L\theta^{10/7}$ and $L\theta^{15/11}$.

Let $a=\|f-\int f\|_\infty/L$. Choose a point $x_0$ attaining this deviation and let $g$ be the positive part of the signed centered observation, where the sign gives $g(x_0)=La$. The word-covering bound gives $\|g\|_2/L\lesssim\lambda/\theta$, since its logarithmic factor is bounded at these budgets. The preceding cap bound gives $a=O(\theta^{5/4})=o(\theta)$. If the absolute coordinate of $x_0$ perpendicular to the two axes is at least $1/4$, the bound from the regular patch gives $a=O(\theta^{11/8})$. We treat the other points using the radius about one of the axes.

Among the two axes, take $u$ to have the larger absolute coordinate at $x_0$, and call the other $v$. Rotate first about $v$ in a sign for which the absolute normal coordinate of $x(s)=R_v(s)x_0$ grows at $s=0$. For $0\le s\le\tau$ with fixed small $\tau>0$, the $u$ coordinate stays bounded away from zero, and the normal coordinate $z(s)$ has fixed sign with $|z(s)|\asymp |z(0)|+s$. This follows from the derivative of the normal coordinate, which is the signed $u$ coordinate. The $v$ coordinate $w$ stays fixed.

Take the starting chord cap of radius $r=c_0a$ with $c_0$ small. Its restricted norm divided by $L$ is $G_0\asymp a^2$. Set $M=G_0/\lambda$ and $n=\lfloor c_1\min(M^2,\theta^{-1})\rfloor$, with $c_1$ small. To rule out $a\ge K\theta^{15/11}$, assume this inequality for a fixed large $K$. Then $n$ tends to infinity, and $R=n\theta\le\tau$. The first $n+1$ shifted caps are disjoint since their centers have separation at least $c\theta$. The disjoint-shift bound gives normalized loss at most $\sqrt n\,\lambda\le G_0/2$ on each cap before any thinning.

In the latter half of the first orbit segment, put $Z=|z(0)|+R$ and $\sigma=(w^2+Z^2)^{1/2}$. The radius $\rho(s)=(w^2+z(s)^2)^{1/2}$ about $u$ is comparable to $\sigma$, monotone there, and has derivative of absolute value at least $c Z/\sigma$. Retain one in every $k=\lceil C_2\max(1,r\sigma/(\theta Z))\rceil$ centers in this half. Large fixed $C_2$ ensures that their radial spacing is at least $4r$. There are order $n/k$ retained caps because $k=o(n)$ under the assumed lower bound on $a$, as shown below. Their union $F$ has restricted normalized norm $G_1\gtrsim G_0\sqrt{n/k}\gtrsim\lambda n/\sqrt k$.

For the second propagation use a word of $m=\lceil C_3\max(1,r/(\theta\sigma))\rceil$ original steps about $u$, repeated up to $n_2=\lfloor\tau/(m\theta)\rfloor$ times. Within the shifts of any retained center the chord separation is at least $4r$ because its speed is comparable to $\sigma$. Across different centers the radius about $u$ stays fixed under every shift. That radius is a $1$-Lipschitz function of position, so radial spacing again ensures separation at least $4r$. Thus the whole intermediate shifted unions are disjoint.

The product of strides satisfies
$$
k m\lesssim 1+\frac{a}{\theta R},\qquad
\frac{\theta n^2}{km}\gtrsim\min\!\left(\theta n^2,\frac{\theta^3n^3}{a}\right).
$$
For the first bound multiply $1+O(a\sigma/(\theta Z))$ and $1+O(a/(\theta\sigma))$, using $R\le Z\le\sigma\lesssim1$ and $a=o(\theta)$. When $n\asymp a^4/\theta^6$, the two terms in the minimum have orders $a^8/\theta^{11}$ and $a^{11}/\theta^{15}$. The first grows uniformly under $a\ge K\theta^{15/11}$, and the second is bounded below by $K^{11}$ times a fixed constant. In the capped case $n\asymp1/\theta$, the terms have orders $1/\theta$ and $1/a$. The same stride bounds give $k=o(n)$ and $m\theta=o(1)$. In the uncapped case the pertinent bounds are $k/n\lesssim 1/n+\theta^{10}/a^7$ and $m\theta\lesssim\theta+\theta^5/a^3$. In the capped case both limits follow from $a=o(\theta)$.

Since the $m$-step word costs at most $m\varepsilon$ in discrepancy, the second disjoint propagation has normalized loss per union at most $\lambda m\sqrt{n_2}\lesssim\lambda\sqrt{m/\theta}$. For sufficiently large $K$, the stride bound makes this at most $G_1/2$. The last union then gives
$$
\|g\|_2/L\gtrsim G_1\sqrt{n_2}
\gtrsim(\lambda/\theta)\sqrt{\theta n^2/(km)},
$$
contradicting the global norm bound. Hence $a=O(\theta^{15/11})$, which gives the oscillation estimate. The same proof applies to the paired six-prime retained-zero preparation with RH as input, because its bounded positive density makes both discrepancy budgets comparable to their sphere-area values.

### Extension to every fixed finite $p>1$

Let $J=p^2+2p+3$ and let $B=[1+\log_+(\theta/\lambda)/\log(1/\theta)]^c$ be the original covering factor. For small enough $\theta$ and $0<\lambda\le c_p\theta^{2+1/p}$, the same orbit argument gives
$$
\frac{D_p}{L}\lesssim_p
\max\left\{
\lambda^{p/(p+2)}\theta^{-(p-1)^2/[p(p+2)]}B^{(p-1)/(p+2)},
\bigl(\lambda^p\theta^{-(p-1)}\bigr)^{(p+1)/J}B^{p(p-1)/J}
\right\}.
$$
Both terms improve the preceding all-scale cap exponent at every fixed polynomial budget strictly below $\theta^{2+1/p}$.

The preceding cap estimate ensures $a<\theta$ for small $c_p$. Use $G_0\asymp a^{1+2/p}$ and choose $n=\lfloor c_1\min((G_0/\lambda)^{p/(p-1)},\theta^{-1})\rfloor$. This keeps the first loss $\lambda n^{1-1/p}$ below $G_0/2$. Near the rank-defect plane use the same strides $k,m$, so $km\lesssim1+a/(\theta^2n)$. On the fixed regular patch use $k=m=1$ and the regular two-angle rectangle. In both cases define
$$
X=\frac{\theta^{p-1}n^p}{km}
\gtrsim\min\!\left(\theta^{p-1}n^p,\frac{\theta^{p+1}n^{p+1}}{a}\right).
$$
For large $X$, the inequalities $k/n\le(n\theta)^{p-1}/X$ and $m\theta\le(n\theta)^p/X$ give enough first centers and allow the full second interval of length $n_2\asymp1/(m\theta)$. The first retained norm is at least $c\lambda n/k^{1/p}$. The second per-copy loss is at most $C\lambda m^{1/p}\theta^{-1+1/p}$, with ratio to the retained norm at most $C X^{-1/p}$. Thus the final union has normalized norm at least $c(\lambda/\theta)X^{1/p}$. If $X$ exceeds a sufficiently large multiple of $B^p$, this contradicts the global Haar bound.

In the uncapped case, substitute $n\asymp a^{(p+2)/(p-1)}\lambda^{-p/(p-1)}$. If $a$ exceeds a large fixed multiple of both displayed upper terms, each term in the lower bound for $X$ exceeds the required multiple of $B^p$. In the capped case, $X\gtrsim\theta^{-1}$. Above the very fine threshold $\exp[-A_pS\log(S+2)]$ with $S=\log(1/\theta)$, we have $B^p=O((\log(S+2))^{cp})=o(\theta^{-1})$. Below that threshold the sharp cap estimate from the adaptive propagation proof implies the new bound directly. This covers the full stated range.

### Three propagations near an original axis

At the cubic $p=2$ budget, suppose the point attaining the maximum absolute deviation lies within chord distance $C_*\theta^{5/36}$ of one of the original axis points or its antipode, with $C_*$ fixed. Then the normalized deviation is $a\lesssim_{C_*}\theta^{25/18}$.

Assume $a\ge K\theta^{25/18}$ with $K$ a large fixed constant. The global $15/11$ bound ensures that the first length $n$ is uncapped, so $n\asymp a^4/\theta^6$ and $R=n\theta=O(\theta^{5/11})$. The subsequence of the first orbit gives $G_1\gtrsim\lambda n/\sqrt k$. For the second orbit use the same stride $m$, and now take
$$
j_2=\left\lfloor c_2\min\left\{\frac{n^2}{km^2},\frac{R}{m\theta\sigma}\right\}\right\rfloor.
$$
Small fixed $c_2$ keeps the loss per copy below $G_1/2$. Its angular extent is at most $c_2R/\sigma\le c_2$. All shifted unions are therefore disjoint. A second shift moves any center by at most $C\sigma m\theta j_2\le CR$. The first shift moves the center by at most $R$, and the cap radius satisfies $r/R=O(\theta^5/a^3)=o(1)$. Thus the whole resulting union $F_2$ lies within chord distance $C_*'R$ of $x_0$ for a fixed radius constant $C_*'$. Its normalized norm is at least $c\lambda n\sqrt{j_2/k}$.

The two quantities determining whether this norm can survive a third propagation are
$$
X_a=\frac{\theta n^3}{k^2m^2},\qquad
X_b=\frac{\theta n^2}{km\sigma}.
$$
The earlier product estimate gives $X_a\gtrsim\min\{a^{12}/\theta^{17},a^{18}/\theta^{25}\}$. For $X_b$ put $d=a/\theta$. The same stride estimates with their radius factors give $km\sigma\lesssim \sigma+d+d\sigma^2/R+d^2\sigma/R$. The last term is absorbed by $\sigma$ since $d^2/R\asymp\theta^3/a^2=o(1)$. Write $x_0=(u\cdot x_0)u+w v+z_0 N$ for the unit normal $N$ to the axis plane. Both projections $w,z_0$ vanish at $\pm u$, giving $|w|+|z_0|\le2d(x_0,\{\pm u\})$. The near-axis hypothesis and the bound on $R$ therefore give $\sigma\lesssim_{C_*}\theta^{5/36}$. Thus
$$
X_b\gtrsim\min\left\{\frac{a^8}{\theta^{11}\sigma},\
                       \frac{a^7}{\theta^{10}},\
                       \frac{a^{11}}{\theta^{15}\sigma^2}\right\}.
$$
Both $X_a$ and $X_b$ exceed any prescribed constant by taking $K$ sufficiently large and $\theta$ small. In particular the two expressions before the floor defining $j_2$ tend to infinity, since $\theta n=R=o(1)$. The first thinning likewise has $k/n\lesssim 1/n+\theta^{10}/a^7=o(1)$.

For the third orbit return to axis $v$. Use a word of length $m_3=\lceil C_3 R/\theta\rceil$ for a fixed $C_3$ larger than the radius constant for $F_2$. The orbit of the enclosing cap center has speed bounded below, so the circle chord formula separates every pair of distinct shifted centers by at least $c m_3\theta$ in a fixed small angular interval. Taking $C_3$ larger than four times the radius constant divided by $c$ makes the enclosing caps disjoint. Every intermediate shifted union lies in its respective cap. There are $j_3\asymp 1/R$ such shifts, with normalized loss per shift at most $C\lambda m_3\sqrt{j_3}\lesssim\lambda\sqrt{n/\theta}$. By the bound on $j_2$, the ratio of $G_2$ to $\lambda\sqrt{n/\theta}$ is at least $c\sqrt{\min(X_a,X_b)}$. Taking $K$ large, the third propagation retains at least half the norm per copy. It gives global norm at least $c(\lambda/\theta)\sqrt{\min(X_a,X_b)}$, exceeding the Haar bound. This proves the near-axis estimate. The displayed one-period witness reaches its maximum at an axis point.

The $11/8$ bound also holds uniformly at maxima with $|z_0|\ge c_*\theta^{3/8}$ for fixed $c_*>0$. For $|z_0|<1/4$ retain $Z$ in the two-orbit stride bound to get $km\lesssim1+a/(\theta Z)$. Under $a\ge K\theta^{11/8}$ the first length is uncapped, and $\theta n^2/(km)\gtrsim\min(a^8/\theta^{11},a^7Z/\theta^{10})$. The two terms are bounded below by fixed multiples of $K^8$ and $c_*K^7$, respectively. The same two-orbit contradiction applies. Together with the near-axis estimate, this confines maxima with deviations much larger than $L\theta^{11/8}$ to a shrinking band about the rank-defect plane outside the specified axis neighborhoods.

### A sufficient Green function estimate for the sharp exponent

In the $p=2$ case let $U_jf=f\circ s_j$ on normalized sphere area and use the lazy operator $P=I/2+(U_1+U_1^*+U_2+U_2^*)/8$. For a chord cap $C$ of radius $\rho$, set $h_C=\mathbf1_C-\mu(C)$. At each fixed rational shape its centered Green quantity is $G_\theta(C)=\langle h_C,(I-P)^{-1}h_C\rangle$, using the fixed-pair spectral gap for the inverse on mean-zero functions. The sshx audit reduces the upper bound at cubic error to the uniform sufficient estimate $G_\theta(C)\lesssim\rho^{5/2}/\theta$ for all cap centers at $\rho=\theta^{10/7}$. Indeed a cap at a maximizer of the appropriately signed centered $f$ satisfies $\langle f,h_C\rangle\ge(\max f-L\rho)\rho^2/4$. Spectral Cauchy–Schwarz and $\langle f,(I-P)f\rangle\le\varepsilon^2/4$ give $\max f\le L\rho+C\varepsilon\,\theta^{-1/2}\rho^{-3/4}$ if the Green estimate holds. At the chosen radius both terms are $O(L\theta^{10/7})$. The periodic witness with amplitude proportional to $L\rho$ has cap pairing of order $L\rho^3$ at the first axis and energy $O(L^2\theta\rho^{7/2})$. It therefore gives the matching Green lower order there. The uniform Green upper estimate remains open.

## Early covariance and a spectral window for cap Green functions

For the original two equal-angle perpendicular controls, let $P$ be the lazy operator above. Write $C_\rho(y)$ for a chord cap, $\mu$ for normalized sphere area and $h_C=\mathbf1_C-\mu(C)$. At sufficiently small $\theta$ and $\theta^2\le\rho\le a\theta$ for a fixed small $a>0$, put $N=\lfloor b\rho/\theta^2\rfloor$ for a small absolute $b>0$. Then
$$
\sup_{y\in S^2}\sum_{n=0}^N\langle h_{C_\rho(y)},P^n h_{C_\rho(y)}\rangle
  \asymp \frac{\rho^{5/2}}{\theta}.
$$
The lower bound is attained in order at either original axis point.

### Short returns and a signed bridge

For an initial point $x$, choose an original axis $v$ with $|v\times x|\ge1/\sqrt2$ and project onto the unit direction of $v\times x$. Condition on identity and axis choices and on the signs about the other axis. If there are $m$ steps about $v$, their signs are independent fair bits. At $n\le c/\theta$, every prefix and suffix is within $O(n\theta)$ of the identity. Flipping one $v$ sign from negative to positive changes the final projection by $2\sin\theta\,w\cdot S(v\times x')$, where $w$ is the projection direction, $x'$ the position before the flip and $S$ the subsequent rotation product. For small $c$ this exceeds $c_1\theta$. Thus the sign strings landing in any cap of diameter $2\rho<c_1\theta$ form an antichain. Sperner's inequality gives conditional probability $O((m+1)^{-1/2})$. Averaging over $m\sim\operatorname{Bin}(n,1/4)$ gives $P^n(x,C)\lesssim(n+1)^{-1/2}$, uniformly in $x$ and $C$. Multiply by $\mu(C)=\rho^2/4$ and sum to $N$ to obtain the covariance upper bound.

For the lower bound, start at the other original axis point $u$. Let $S_i$ count the signed steps about $v$ and write $Y_i=R_v(-\theta S_i)X_i$ for the compensated position. Its only moves are the $u$-steps. Conditional on all types and all $v$ signs, these moves have independent fair signs and axes $a_i=R_v(-\theta S_i)u$. The two signed rotations average to $I-(1-\cos\theta)\Pi_{a_i}^\perp$. Thus for the conditional squared distance $D_i=\mathbb E|Y_i-u|^2$,
$$
D_i\le(1+C\theta^2)D_{i-1}+C\theta^4 S_i^2,
$$
by splitting $Y_{i-1}$ at $u$, using $|\Pi_{a_i}^\perp u|\le\theta|S_i|$ and applying Young's inequality. Given $S_n=0$ and all types, the $M$ mobile signs form a zero-sum bridge. For $M\ge2$, distinct signs have pair correlation $-1/(M-1)$, so any partial count has second moment at most $n$. For $M=0$ the count vanishes. The recurrence gives $\mathbb E[|X_n-u|^2\mid S_n=0]\lesssim\theta^4n^2$ for $n\le N$. The characteristic function $(3/4+\cos(t)/4)^n$ gives $\Pr(S_n=0)\gtrsim(n+1)^{-1/2}$ by integration near zero. Markov's inequality with $b$ sufficiently small gives return within $\rho/2$ of $u$ with at least half this probability. Rotations preserve chord distance. Coupling with the same steps then gives return into $C_\rho(u)$ from every point in $C_{\rho/2}(u)$. Integration yields a lower covariance of order $\rho^2(n+1)^{-1/2}$ since the centering term $\rho^4/16$ is smaller uniformly here.

The uniform pointwise return upper bound extends to $n\le c'\theta^{-2}$. If $O_i$ is the step matrix and $M_i=O_i\cdots O_1$, the martingale increments $(O_i-\mathbb E O_i)M_{i-1}$ have size $O(\theta)$, and the total drift has size $O(n\theta^2)$. Maximal Azuma–Hoeffding in the matrix entries bounds the probability of a prefix outside a fixed small neighborhood of the identity by $C\exp[-c''/(n\theta^2)]$. For two comparable sign strings whose prefixes all stay in that neighborhood, replace the differing signs in temporal order. The prefix at each replacement comes from the larger string and the suffix from the smaller string. Both bounds needed in the one-flip formula hold, so the good strings in the cap form an antichain. Split the independent steps into two blocks of lengths $m=\lfloor n/2\rfloor$ and $n-m$. When the first block is good, condition on the second, which pulls the target back to a cap of the same radius. When the second block is good, condition on the first, which fixes its initial point. The good-word bound applies in both cases. For two bad blocks retain the bad condition on the first and use the unrestricted cap bound for the second. Thus for $F(n)=\sup_{x,y}P^n(x,C_\rho(y))$ and $n\ge2$,
$$
F(n)\le C(n+1)^{-1/2}+p_{\rm bad}(m)F(n-m).
$$
For small $c'$ and $n\le c'\theta^{-2}$ the martingale bound gives $p_{\rm bad}(m)\le1/4$. Since $(n+1)/(n-m+1)\le2$, induction gives the same return upper bound throughout that range.

At an initial point $x$ with $|(u\times v)\cdot x|\ge\kappa>0$, one can apply the sign counting in both axes. For fixed $\kappa$, $\rho\le a_\kappa\theta$ and $n\le c_\kappa\theta^{-2}/\log(1/\theta)$, the cap probability is at most $C_\kappa/(n+1)$. Condition on the step types and partition each sign lattice into symmetric chains. The partition follows by induction on the number of signs. For a chain $A_j,\ldots,A_{m-j}$, append $A_{m-j}\cup\{e\}$ and put the remaining copies containing the new coordinate $e$ in a second chain. Every chain meets the middle rank exactly once.

Consider two good words in a product of these chains, with prefix deviations at most $\delta\le\kappa/12$. Let $d_u,d_v$ be the signed changes in their positive counts about each axis. All changes within each axis have the same sign. Replacing the letters in temporal order makes the endpoint difference proportional to $d_u u\times x+d_v v\times x$, with an error of norm at most $3\delta(|d_u|+|d_v|)$ after dividing by $2\sin\theta$. The determinant of the two tangent columns has magnitude at least $\kappa$ and the largest singular value is at most $\sqrt2$. Hence the main vector has norm at least $\kappa(|d_u|+|d_v|)/2$. For small $a_\kappa$, at most one good word in each product of chains can land in the cap. Averaging the product of the two middle-binomial bounds gives $O(1/(n+1))$, using a binomial lower-tail bound for the number of steps about each axis. The bad-word probability is of the same order or smaller on the stated horizon. Consequently at $\rho=\theta^{10/7}$ a cap centered a fixed distance from the rank-defect plane contributes only $O_\kappa(\rho^2\log(N+2))$ over the first $N+1$ times.

### Bounding the outer harmonic and time ranges

All rotations preserve spherical harmonic degree $\ell$, and $0\preceq P\preceq I$. For $\ell\le1/\theta$, all axial frequencies satisfy $|m\theta|\le1$. The exact Dirichlet form therefore bounds $I-P$ below by $c\theta^2(-X_u^2-X_v^2)$. The spherical Laplacian and the normal-axis frequency bound $|m|\le\ell$ give $-X_u^2-X_v^2\succeq \ell I$ on this degree. The addition formula gives $\|\Pi_\ell h_C\|_2^2\le(2\ell+1)\mu(C)^2$. Summing the inverse bound over $1\le\ell\le\lfloor1/\theta\rfloor$ yields $O(\rho^4\theta^{-3})$ for the entire low-degree covariance sum.

For every $\ell\ge1$, approximate every Haar rotation to angle $1/(4\ell)$ by a word of length at most $T_\ell=C\theta^{-1}[1+\log(2\ell)/\log(1/\theta)]^{c_0}$ using the original covering estimate. Angular error on degree $\ell$ costs at most $\ell$ times that error in operator norm. The Haar average on this degree is zero, so telescoping gives $\|g\|_2\le\|g\|_2/4+T_\ell\max_j\|g-g\circ s_j\|_2$. The inverse gap on degree $\ell$ is therefore $O(T_\ell^2)$.

For $J\ge6$ the cap indicator has squared harmonic tail $O(\rho/J)$. To see this, average with the positive central trigonometric kernel above of degree $3(M-1)\le J$ and first angular moment $O(1/M)$, with $M$ comparable to $J$. The restriction of this average to degree $\ell$ is a scalar by rotation invariance. The output has orbit frequencies at most $3(M-1)$, so testing the highest frequency $\ell$ shows that higher degrees are annihilated. The symmetric difference of the cap and its image under rotation angle $\alpha$ has area $O(\rho\alpha)$ by the chord annulus bound. Jensen gives squared averaging error $O(\rho/M)$. Using the inverse gap on dyadic degree ranges gives the full-time tail bound
$$
\sum_{n\ge0}\langle\Pi_{>J}h_C,P^n\Pi_{>J}h_C\rangle
 \lesssim \theta^{-2}\frac{\rho}{J}
       [1+\log(2J)/\log(1/\theta)]^{2c_0}.
$$

Now take $\rho=\theta^{10/7}$ and $J=\lceil\theta^{-22/7}\rceil$. The target is $\theta^{18/7}$. The low degrees contribute a smaller order and the degrees above $J$ contribute at most the target. For intermediate degrees the inverse gap bound is $O(\theta^{-2})$, so times $n\ge T_*=\lceil C_*\theta^{-2}\log(1/\theta)\rceil$ contribute at most $C\mu(C)\theta^{-2}e^{-c\theta^2 T_*}$, below the target for large $C_*$. Spectral gaps of $I-P$ at least $(N+1)^{-1}$ contribute in times $n>N$ at most $(N+1)\langle h_C,P^Nh_C\rangle=O(\rho^{5/2}/\theta)$. The remaining equivalent estimate concerns the degrees $\lfloor1/\theta\rfloor<\ell\le J$, times $N<n<T_*$ and gaps below $(N+1)^{-1}$. The covariances on these spectral ranges are nonnegative. This reduction uses the original discrete rotations. Its eventual consequence for observations transfers to the retained-zero density, which the RH input bounds above and below.

## The sharp intermediate $L^2$ scale

The two original equal-angle perpendicular controls have the sharp oscillation order
$$
D_2(\theta,\varepsilon,L)\asymp L(\lambda\theta^{-1/2})^{4/7},
\qquad \lambda=\varepsilon/L,
$$
for all sufficiently small $\theta$ and $C_*\theta^4[\log(1/\theta)]^{7/2}\le\lambda\le c_*\theta^{9/4}$, with fixed large $C_*$ and small $c_*$. At cubic error this is $L\theta^{10/7}$. The proof bounds the full cap Green function of the original discrete walk by $C\rho^{5/2}/\theta$ for $\theta^2[\log(1/\theta)]^2\le\rho\le a\theta$, with small absolute $a>0$.

### Exchanging independent blocks of steps

Write $A_e x=e\times x$ for the skew matrix of a unit axis $e$. For each lazy step $O_i$, write $O_i=I+\theta B_i+E_i$, where $B_i$ is $0$ or one of $\pm A_u,\pm A_v$ according to its signed axis. The $B_i$ are independent and centered and $\|E_i\|\lesssim\theta^2$. Let $M_i=O_i\cdots O_1$. The conditional mean drift of $M_i-I$ has size $O(i\theta^2)$, and the martingale increments have squared sum in expectation $O(i\theta^2)$. In the Frobenius norm this gives $\mathbb E\|M_i-I\|^2\lesssim i\theta^2+i^2\theta^4$. Expanding the product difference gives
$$
M_q-I-\theta\sum_{i\le q}B_i
 =\theta\sum_{i\le q}B_i(M_{i-1}-I)+\sum_{i\le q}E_iM_{i-1}.
$$
The first sum is a martingale, so the second-moment bound for $M_i-I$ controls its squared norm in expectation. The second sum has norm $O(q\theta^2)$. Together the remainder divided by $s=\theta\sqrt q$ tends to zero in $L^2$ as $q\theta^2\to0$.

When also $q\to\infty$, the two axial coefficients of $q^{-1/2}\sum B_i$ converge to a centered Gaussian with covariance $I/4$. Thus $M_q-I$ has probability bounded below of lying within $\eta s$ of $sA_u$, and likewise of $sA_v$, for any fixed small $\eta>0$. For uniformity, first take the leading Gaussian probabilities in balls of radius $\eta/2$ about the two indicated centers. At all sufficiently large $q$ each has a fixed positive lower bound. Subtract the Markov bound on the rescaled remainder exceeding $\eta/2$, which tends uniformly to zero. An independent pair of $q$-step words is active if its two products $A,B$ meet these two respective conditions in some order. This event has probability bounded below uniformly. Condition on the unordered pair of actual words. Its order is a fair bit on the active event. Order bits of disjoint active pairs are conditionally independent. Inactive orders can be fixed. With $A$ close to $I+sA_u$ and $B$ close to $I+sA_v$, choose the positive bit to give product $AB$. The exact difference is
$$
AB-BA=[A-I,B-I]=s^2 A_{u\times v}+O(\eta s^2).
$$

### Three families of signs

Set $q=\lceil B_0\rho/\theta^2\rceil$, with large fixed $B_0$. For $n$ steps use successive segments of approximately $n/3$ steps for original signs, pairs of $q$-step words and pairs of $Q$-step words, where
$$
L_n=\lceil\sqrt{1+n/q}\rceil,\qquad Q=\lceil DqL_n\rceil
$$
for fixed large $D$. Use the block pairs when $n/q$ exceeds a sufficiently large absolute constant, so that $Q\le n/24$. Otherwise the preceding single-family estimate suffices. Up to $n\le c_0\theta^{-2}$, both block scales tend to infinity and $Q\theta^2\lesssim q\theta^2+\sqrt{q\theta^2}=o(1)$. The probabilities of active pairs at both lengths are therefore bounded below. Condition on unordered pairs, inactive orders and unused steps. In the first segment condition on all types and the signs about one axis. The remaining original signs and the two order-bit families are independent and fair. The counts $m_0,m_1,m_2$ of the three families depend on disjoint segments. Their binomial trial counts have respective orders $n,n/q,n/Q$, each with success probability bounded below. At a fixed length every activation trial uses the same rule and the same unconditional word distribution, which gives the binomial law before conditioning.

Call a word good when all its prefix matrices are within fixed small $\delta$ of $I$. For $|(u\times v)\cdot x|<1/2$, choose $u$ as the original axis with larger absolute coordinate at the starting point $x$, and keep $v$-signs in the first segment. Decompose each bit lattice into symmetric chains as above. Split each short exchange chain into consecutive pieces of at most $L_n$ vertices. For $m_1$ short bits this leaves at most $\binom{m_1}{\lfloor m_1/2\rfloor}+2^{m_1}/L_n\lesssim 2^{m_1}/\sqrt{m_1+1}$ chains, since $m_1\le n/q$.

Compare two good words in any product of three chains. Each family's changes all have the same sign within that family. Let $d_0,d_1,d_2$ count the signed changes, so $|d_1|\le L_n$. Group each pair into one step and write $A_i,B_i$ for the grouped matrices of the two words. The product difference telescopes as $\sum_i A_N\cdots A_{i+1}(B_i-A_i)B_{i-1}\cdots B_1$. The suffix is within $2\delta$ of $I$ and the prefix within $\delta$. Because both are rotations, each summand differs from $B_i-A_i$ by at most $3\delta\|B_i-A_i\|$ in operator norm. This applies to original signs and both lengths of exchange blocks. With $w=u\times v$, the endpoint difference is
$$
(2\sin\theta)d_0(v\times x)+\theta^2(qd_1+Qd_2)(w\times x)+E,
\quad
|E|\lesssim(\eta+\delta)\bigl(\theta|d_0|+\theta^2q|d_1|+\theta^2Q|d_2|\bigr).
$$
If $d_2\ne0$, then $Q|d_2|\ge DqL_n\ge Dq|d_1|$. In all cases $|qd_1+Qd_2|\gtrsim q|d_1|+Q|d_2|$. The two tangent directions have determinant $x\cdot(v\times w)=u\cdot x$. Since the relabeling gives $|u\cdot x|^2\ge (1-|w\cdot x|^2)/2\ge3/8$, the lower bound holds throughout this region. For small fixed $\eta,\delta$ the main term dominates the error, and distinct words have separation greater than $2\rho$ since $\rho\le a\theta$ and $q\theta^2\ge B_0\rho$. Each product of chains therefore contributes at most one good word landing in the cap.

The conditional probability among good words is at most $C[(m_0+1)(m_1+1)(m_2+1)]^{-1/2}$. Average over the binomial counts and use $Q\asymp\sqrt{nq}$ to obtain $C(n+1)^{-1/2}(1+n/q)^{-3/4}$. At regular points, where $|w\cdot x|\ge1/2$, the two-original-sign argument gives $C/(n+1)$ among good words. Thus the uniform good-word bound is $C b(n)$, where
$$
b(n)=(n+1)^{-1}+(n+1)^{-1/2}(1+n/q)^{-3/4}.
$$
Use the same two-half recurrence as above for the supremum $F(n)$ of unrestricted cap probabilities. One good half costs $O(b(n))$ by conditioning on the other half. Two bad halves cost at most $p_{\rm bad}(\lfloor n/2\rfloor)F(\lceil n/2\rceil)$. Choose $c_0$ so this bad probability is at most $1/4$ for $n\le T=\lfloor c_0\theta^{-2}\rfloor$. Since $b(\lceil n/2\rceil)\le 2^{5/4}b(n)$, induction gives $F(n)\lesssim b(n)$ up to $T$.

### The full Green estimate

The covariance is at most $\mu(C)F(n)$. Summing through $T$ gives $O(\mu(C)\sqrt q)$. The first term in $b(n)$ contributes $O(\log(T+2))$, absorbed by $\sqrt q$ since $\rho\ge\theta^2[\log(1/\theta)]^2$. The second term contributes $O(\sqrt q)$ up to $q$ and is summable beyond $q$ by its $n^{-5/4}$ decay. Also $\theta^{-2}b(T)\lesssim 1+q^{3/4}T^{-1/4}\lesssim\sqrt q$.

The preceding word-net estimate bounds the degreewise inverse gap by $C\theta^{-2}$ through $J=\lceil\theta^{-5}\rceil$. On each spectral value $p$ of $P$ in those degrees, the tail weight $p^{T+1}/(1-p)$ is bounded by $C\theta^{-2}p^T$. The covariance after $T$ in those degrees is thus at most $C\theta^{-2}\langle h_C,P^Th_C\rangle\lesssim\mu(C)\sqrt q$. The higher-degree contribution over all times is $O(\theta^{-2}\rho/J)=O(\rho\theta^3)$ by the cap tail estimate, and this is bounded by $C\rho^{5/2}/\theta$ in the stated radius range. Since $\mu(C)=\rho^2/4$ and $\sqrt q\asymp\sqrt\rho/\theta$, the full Green estimate follows. The short-time lower bound above gives the same order at an original axis point.

For centered signed $f$ with maximum $M$, place the cap at the maximum point. The cap pairing and the Dirichlet form give $M\le L\rho+C\varepsilon\theta^{-1/2}\rho^{-3/4}$ by spectral Cauchy–Schwarz. Set $\rho=(\lambda\theta^{-1/2})^{4/7}$, which fits the stated radius range under the budget conditions. The single-period witness with amplitude parameter a small fixed multiple of $\rho$ attains the matching lower bound. These estimates apply to the actual common-clock returns and transfer to the paired six-prime retained-zero preparation with RH as input, by the bounded positive density comparison.

## Logarithmic enhancement near the normal axis

Let $S=\log(1/\theta)$ and fix $0<\delta<1$. For sufficiently small $\theta$, large fixed $C_\delta$ and small fixed $c>0$, the actual two-control observation has the sharp order
$$
D_2/L\asymp_\delta
\max\{(\lambda\theta^{-1/2})^{4/7},\ \lambda^{1/2}S^{1/4}\}
\quad\text{if}\quad
C_\delta\theta^{6-2\delta}S^{-1/2}\le\lambda\le c\theta^{9/4}.
$$
The change of order is at $\lambda=\theta^4 S^{7/2}$. In particular the logarithmic enhancement over a single cap occurs at every fixed polynomial budget $\lambda\asymp\theta^s$ with $4<s<6$.

To extend the Green estimate to a cap with $\theta^{3-\delta}\le\rho\le a_0\theta$, choose $q=\max\{q_*,\lceil B_0\rho/\theta^2\rceil\}$, where $q_*$ is a fixed large integer. The leading Gaussian approximation gives the uniform activation probabilities for every block length at least $q_*$. The scaled matrix remainder still tends to zero uniformly for both block lengths. The return bound $b(n)$ then sums to $O(S+\sqrt q)$ through $T$, and $\theta^{-2}b(T)=O(\sqrt q)$. Use degree cutoff $\lceil\theta^{-6}\rceil$. The complete higher-degree tail is $O(\rho\theta^4)\lesssim\rho^2$, while the lower-degree late time sum is handled by the degreewise inverse gap and the return bound at $T$. This gives
$$
G_\theta(C)\lesssim \rho^2(S+\sqrt\rho/\theta).
$$

### A logarithmic envelope on the rotation lattice

Use the chart $(x,y,z)=(x,y,\sqrt{1-x^2-y^2})$ near the unit normal to the control axes. Sphere area is comparable to planar area there. Set $r=\sqrt{x^2+y^2}$, $R=\theta^{1-\delta/4}$ and $M=\log(R/(4\theta))\asymp_\delta S$. For $\theta^{3-\delta}\le A\le a_1\theta$ with small $a_1>0$, set
$$
E(r)=\min\{1,\max(0,\log(R/r)/M)\},\qquad
H(t)=(1-\operatorname{dist}(t,\theta\mathbb Z)/A)_+.
$$
At $r=0$ set $E=1$. The observation $f=c_1 L A E(r)H(x)H(y)$ extends by zero from the chart. Its oscillation is $c_1 L A$. The pulse derivatives are at most $1/A$, and the envelope gradient is at most $1/(4\theta M)$. Chart and chord-distance comparison give the Lipschitz budget $L$ when $c_1$ is small.

Write $F$ for its nonzero set. The squares of the period lattice in a disk give $\mu(F\cap\{r\le t\})\lesssim (A^2/\theta^2)(t+\theta)^2$. The paired difference is supported on $F\cup s_j^{-1}F$. At either endpoint the radius changes by at most $O(\theta)$, so the factors $r+\theta$ for the two endpoints are comparable. Rotation invariance therefore lets us bound weighted integrals on the union by fixed multiples of the same weighted integrals on $F$.

The envelope changes at most $C\theta/((r+\theta)M)$ by its radial derivative, using the plateau derivative bound when $r=O(\theta)$. Rotation about the first axis fixes $x$ and replaces $y$ by $\cos\theta\,y-\sin\theta\,z$. The shift differs from $-\theta$ by at most $C\theta(r+\theta)^2$, using $1-z=O(r^2)$. Rotation about the second axis gives the same estimate with $x$ and the other sign. Periodicity bounds the changed pulse by $C\theta(r+\theta)^2/A$. On the union the absolute paired difference is therefore bounded by
$$
CL\left[\frac{A\theta}{(r+\theta)M}+\theta(r+\theta)^2\right].
$$
The disk count on dyadic annuli gives $\int_F(r+\theta)^{-2}\,d\mu\lesssim (A^2/\theta^2)(1+\log(R/\theta))$. The other weighted integral is $\int_F(r+\theta)^4\,d\mu\lesssim(A^2/\theta^2)R^6$. Thus each squared discrepancy is at most $C_\delta L^2(A^4/S+A^2R^6)\lesssim_\delta L^2 A^4/S$, since $R^3/A\le\theta^{\delta/4}$.

For a cap centered at the normal axis, take $A$ a fixed large multiple of $\rho$ and $a_0$ small enough that the construction applies. The witness divided by its amplitude is bounded below on the cap, and its mean is $o(1)$ by the support area bound. Its pairing with $h_C$ is at least $c\rho^2$ and its energy is at most $C_\delta\rho^2/S$. The Green inequality gives $G_\theta(C)\gtrsim_\delta\rho^2 S$. The short return lower bound at an original axis supplies the other term $\rho^{5/2}/\theta$ when $\rho\ge\theta^2$. Thus the upper bound for the supremum of the cap Green form is sharp on the extended radius range.

### The two observation scales

The cap inequality gives
$$
M_f\le L\rho+C\varepsilon\left[\frac{\sqrt S}{\rho}
                                     +\theta^{-1/2}\rho^{-3/4}\right],
$$
where $M_f$ is the maximum of a suitable signed centered observation. Choose $\rho$ comparable to the maximum of the two amplitude scales in the claimed rate. The budget conditions ensure its eligibility. If the first scale dominates, the radius is at least $\theta^2 S^2$ and the single-period witness attains the bound. If the second dominates, choose $A$ as a small fixed multiple of $\lambda^{1/2}S^{1/4}$ and use the normal-axis witness. Its amplitude and discrepancy bounds match the required rate. The associated retained-zero preparation with RH as input changes only fixed constants through its bounded positive density.

## The fine transition at the cubic word scale

Uniformly for small $\theta$ and $0<\lambda\le c\theta^{9/4}$, the sharp order for the two original controls is
$$
D_2/L\asymp
\max\left\{(\lambda\theta^{-1/2})^{4/7},\
\sqrt{\lambda}\,[1+\log_+(\sqrt{\lambda}/\theta^3)]^{1/4}\right\}.
$$
At $\lambda$ of order $\theta^6$ or smaller this gives the isolated-cap order $\sqrt{\lambda}$.

Write $w=u\times v$. In the regular region $|w\cdot x|\ge1/2$, keep the original $u$ and $v$ signs in separate thirds of a word. In the final third use successive disjoint blocks of a fixed number of steps. Put $U=R_u(\theta),V=R_v(\theta)$ and $W=[V,[V,U]]$, with $[g,h]=ghg^{-1}h^{-1}$. Its two written words $W$ and $W^{-1}$ have the same length, and their products differ by
$$
W^{-1}-W=2\theta^3A_u+O(\theta^4),
$$
since $[A_v,[A_v,A_u]]=-A_u$. A block is active when it takes one of these two lists. Its orientation among them is an independent fair bit after conditioning on the active flags and all inactive data. Both lists have exactly the same probability because each specified signed step has probability $1/8$. The three bit counts each have order $n$ in expectation with binomial lower-tail bounds.

Use products of symmetric chains, splitting the fine chains into pieces of at most $\lceil\sqrt{n+1}\rceil$ vertices. This keeps at most a constant times the original chain-count order. If at least one of the two original sign counts changes, its leading displacement combined with the other coarse term is at least $c\theta$ by the tangent determinant. The fine chain shifts by at most $O(\theta^3\sqrt{n+1})=O(\theta^2)$ for $n\le c_0\theta^{-2}$. The splicing error is bounded by a small constant times the sum of the three displacement scales. Thus successful good words in one product of chains have the same two coarse positions for a cap radius $\rho\le a_0\theta$. With the coarse positions fixed, the fine endpoint difference is bounded below by $c\theta^3$ times the difference of their fine ranks. At most $C(1+\rho/\theta^3)$ fine positions fit in the cap.

In the regular region, the joint probability that the word is good and its endpoint enters the cap is at most $C(1+\rho/\theta^3)(n+1)^{-3/2}$. The original two-axis estimate still gives $C/(n+1)$. Near the rank-defect plane keep the two-scale exchange bound with $q=\max(q_*,\lceil B_0\rho/\theta^2\rceil)$. The same two-half induction works for the sum
$$
b(n)=\min\{(n+1)^{-1},(1+\rho/\theta^3)(n+1)^{-3/2}\}
    +(n+1)^{-1/2}(1+n/q)^{-3/4},
$$
since $b(\lceil n/2\rceil)\le 2^{3/2}b(n)$. Summing to $T\asymp\theta^{-2}$ gives $O(1+\log(1+\rho/\theta^3)+\sqrt q)$.

While $\log(1/\rho)\le C_0\log(1/\theta)\log(2+\log(1/\theta))$, choose the harmonic cutoff $J=\lceil(\rho\theta^3)^{-1}\rceil$. The higher-degree contribution is $O(\rho^2\theta)$ times a fixed power of $1+\log(2J)/\log(1/\theta)$, hence $O(\rho^2)$. Below the cutoff the time tail is bounded by the inverse gap times $\mu(C) b(T)$. For $\rho\ge\theta^3$ the logarithmic factor in the inverse gap is bounded. For $\rho<\theta^3$ the counts use fixed $q$ and $\theta^{-2}b(T)=O(\theta^{1/2})$, which absorbs the larger logarithmic factor. The full Green estimate is thus
$$
G_\theta(C)\lesssim \rho^2[1+\log(1+\rho/\theta^3)+\sqrt\rho/\theta].
$$

In the normal-axis witness take the envelope radius $R=8\theta(A/\theta^3)^{1/6}$ for $\theta^3\le A\le c_1\theta$. Then $M=\log(R/(4\theta))\asymp1+\log(A/\theta^3)$, and $R^6/A^2=8^6\theta^3/A=O(1/M)$. The same weighted support estimates give squared discrepancy $O(L^2 A^4/M)$, with amplitude of order $LA$. This now covers the gradual log transition down to $A$ of order $\theta^3$.

Take $\rho$ to be the maximum of the two displayed amplitude scales. The spectral cap bound gives the upper rate since $\sqrt{1+\log(1+r/\theta^3)}/r$ decreases, and the log at $r=\sqrt\lambda[1+\log_+(\sqrt\lambda/\theta^3)]^{1/4}$ is comparable to the log in that expression. Below the adaptive fine-scale threshold, the preceding pure-cap theorem already gives the required upper bound. For matching lower bounds use the single-period witness when the first scale dominates. In this case $\lambda/\theta^4\gtrsim [\log(1/\theta)]^{7/2}$, so its width exceeds a fixed multiple of $\theta^2$. When the second scale dominates use a small constant times it as $A$ in the variable-radius normal-axis witness, or the isolated cap if the log stays bounded. With RH as input, all bounds transfer to the retained-zero preparation.

Combining this with the continuum estimate gives the full joint order at every positive budget,
$$
D_2/L\asymp\min\!\left(1,\,
\max\left\{(\lambda/\theta)^{4/5},\
(\lambda\theta^{-1/2})^{4/7},\
\sqrt{\lambda}[1+\log_+(\sqrt{\lambda}/\theta^3)]^{1/4}
\right\}\right).
$$
For $\lambda\gtrsim\theta^{9/4}$ and small $\lambda/\theta$, the continuum upper error $O(\theta)$ is absorbed by its main scale. That scale also bounds the other two up to constants on this range. Below $\theta^{9/4}$ the continuum term is at most the single-period term. At budgets comparable to $\theta$ or larger, a coordinate observation and the diameter bound give order one after dividing by $L$.

## Mean-power rates beyond $p=2$

For the same two perpendicular rotations, let $\lambda=\varepsilon/L$. For each fixed $2<p<3$, set $a=(\lambda\theta^{-(1-1/p)})^{2p/(p+5)}$. The sharp order is $D_p\asymp_p La$ whenever $C_p\theta^{2/(p-1)}\le a\le c_p\theta$. In power budgets $\lambda\asymp\theta^s$, this covers $3(p+1)/(2p)<s<1+6/[p(p-1)]$. A separate estimate gives $D_p\asymp_p L\lambda^{p/(p+2)}$ for every fixed $1<p<3$ throughout $0<\lambda\le c_p\theta^{3+6/p}$.

### Return bounds with more than two exchange lengths

Fix an integer $m\ge1$ and put $q=\max(q_*,\lceil B\rho/\theta^2\rceil)$ for cap radius $\rho\le a_0\theta$. The lazy walk return probability obeys
$$
F(n)\lesssim_m (n+1)^{-1}
  +(n+1)^{-1/2}(1+n/q)^{-(1-2^{-m})},
\qquad 0\le n\le c_0\theta^{-2}.
$$
As above, at regular points the two original sign families give the first term among good words. Near the rank-defect plane, retain one original sign family and put $m$ independent families of block pairs in disjoint segments. Use lengths $q_1=q$ and $q_{j+1}=\lceil D q_j L_j\rceil$, where $L_j=\lceil\sqrt{1+n/q_j}\rceil$ and $D$ is a large fixed constant. When $n/q$ exceeds a large constant depending on $m$, the lengths are comparable to $n^{1-2^{-(j-1)}}q^{2^{-(j-1)}}$ and fit in their segments. The limit $q_j\theta^2=o(1)$ holds uniformly by induction, so the common Gaussian activation estimate applies. For bounded $n/q$ the single-sign estimate suffices.

Use products of symmetric chains and cut each chain of an exchange family $i<m$ into pieces of at most $L_i$ vertices. A chain of length $\ell$ contributes at most $1+\ell/L_i$ pieces. The lengths sum to $2^M$, so the total count is at most $\binom M{\lfloor M/2\rfloor}+2^M/L_i\lesssim 2^M/\sqrt{M+1}$ for $M$ bits, since $M\le n/q_i$. Under the fixed conditioning, the full word fiber is a uniform product of the bit cubes. The products of pieces partition this fiber before the good-word and cap tests. Let $d_i$ be the signed rank changes for two good words. If $j$ is the largest changed exchange index, then
$$
\sum_{i<j}q_i|d_i|\le\sum_{i<j}q_i L_i
 \le D^{-1}\sum_{i<j}q_{i+1}\le q_j/(D-1).
$$
Thus the last changed family dominates all earlier exchange displacements. The two tangent columns have determinant of absolute value at least $\sqrt{3/8}$ and largest singular value at most $\sqrt2$, so the main term controls the sum of absolute displacement scales. Exact splicing between the two good words adds an error smaller than half that lower bound for small fixed tolerances. For distinct words the remaining separation exceeds $2\rho$ by $q\theta^2\ge B\rho$ and $\rho\le a_0\theta$. Hence each product of chains contains at most one word that is good and hits the cap. Averaging the counts yields $(n+1)^{-1/2}$ from the original signs and powers $2^{-j}$ of $(1+n/q)^{-1}$ from the exchange families. Their sum is $1-2^{-m}$. The same bad-half recurrence applies, since the time bound grows by at most a factor $2^{3/2}$ when $n$ is replaced by its longer half.

### From return probabilities to $L^p$ cap averages

For $p\ge2$, a stationary reversible path $(X_i)$ satisfies $\|f(X_n)-f(X_0)\|_p\lesssim_p\sqrt n\,\varepsilon$. In fact $D_i^+=f(X_i)-Pf(X_{i-1})$ and $D_i^-=f(X_{i-1})-Pf(X_i)$ are martingale differences in the forward and reverse directions. The difference of their sums telescopes to the increment of $f+Pf$. Each difference has $L^p$ norm $O(\varepsilon)$ by conditional Jensen. Burkholder's square-function inequality and Minkowski in $L^{p/2}$ give $O_p(\sqrt n\,\varepsilon)$ for the sums. The endpoint corrections from $f-Pf$ have norm $O(\varepsilon)$. Conditioning on the initial position also gives $\|f-P^nf\|_{L^p(\mu)}\lesssim_p\sqrt n\,\varepsilon$.

Center $f$ and take its sign so that the maximum is at least half of its oscillation. For a radius-$\rho$ cap at the maximum, put $\nu_n=P^n\mathbf1_C/\mu(C)$. This probability density satisfies $\|\nu_n\|_{p/(p-1)}\le(F(n)/\mu(C))^{1/p}$. Hence the difference between the averages against $\nu_n$ and $\nu_{2n}$ costs at most $C_p\varepsilon \sqrt n(F(n)/\mu(C))^{1/p}$. The first step costs $C\varepsilon\mu(C)^{-1/p}$. Take the dyadic times up to a power of two $T\asymp\theta^{-2}$. At fixed polynomial budgets the word-net estimate gives $\|f\|_p\lesssim_p\varepsilon/\theta$, so the last average costs at most the same order as the dyadic summand at $T$.

Choose $m$ with $3/2-2^{-m}>p/2$. For the exchange term the dyadic sum rises to time $q$ and falls geometrically thereafter. Its order is at most $q^{(p-1)/(2p)}$. The regular term costs at most $T^{1/2-1/p}$. Including the Lipschitz cap error gives
$$
\max f\lesssim_p L\rho+
 \varepsilon\rho^{-2/p}\bigl[q^{(p-1)/(2p)}+\theta^{-1+2/p}\bigr].
$$
When $\rho=a$ satisfies the two radius conditions, the regular term is absorbed by the exchange term. Its resulting contribution is of order $L a$. The single-period pulse with width a small fixed multiple of $a$ has both discrepancies bounded by $C_p L\theta^{1-1/p}a^{(p+5)/(2p)}$, with the corresponding small constant factor. Its width is between $\theta^2$ and $\theta/8$, so it gives the matching lower bound.

### Fine budgets

For $1<p\le2$, write $a_f=\operatorname{osc}(f)/L$. The effective $L^2$ budget after division by $L$ is at most $\lambda^{p/2}a_f^{1-p/2}$. Put $\alpha=1-p/2$ and $a_*=\lambda^{p/(p+2)}$. If $a_f=x a_*$ with $x\ge1$, the effective budget is $a_*^2x^\alpha$. For $a_*\le\theta^3$, the explicit $L^2$ scales at that budget are at most $C a_*x^{4\alpha/5}(1+\log x)^{1/4}$. The power terms follow by their exponents, and for the log term use $a_*\le\theta^3$. The resulting inequality for $x$ bounds it by a constant because $4\alpha/5<1$.

For $2<p<3$, refine the regular-start bound by the earlier cubic word to $\min((n+1)^{-1},(1+\rho/\theta^3)(n+1)^{-3/2})$. The two-half recurrence and cap averages then give, at polynomial budgets, the stronger comparison
$$
\max f\lesssim_p L\rho+\varepsilon\rho^{-2/p}
\left[(1+\rho/\theta^2)^{(p-1)/(2p)}
 +(1+\min(\theta^{-1},\rho/\theta^3))^{1-2/p}\right].
$$
The second term in brackets follows by summing around the smaller of $T$ and $(1+\rho/\theta^3)^2$. In the fine region take $\rho=\lambda^{p/(p+2)}\lesssim\theta^3$, where both $q$ and $1+\rho/\theta^3$ are bounded. Both probability terms then decay faster than $(n+1)^{-p/2}$ and the dyadic sum stays bounded. Above the established adaptive fine threshold, the logarithmic word-net factor at $T$ is at most a fixed power of $\log(2+\log(1/\theta))$. The terminal summand decays as a positive power of $\theta$, absorbing this factor. Below that threshold use the adaptive estimate directly. In either case the upper order is $L\rho$, using $\lambda\rho^{-2/p}=\rho$. An isolated chord tent supplies the matching lower bound for every $1<p<3$. The bounds transfer, with fixed comparison constants, to the retained-zero preparation with RH as input.

### Polynomial thresholds for every finite $p$

For fixed $2\le p<\infty$, let $r$ be a positive integer with $r+2>p$ and set $k=2r+1$. The fine bound $D_p\asymp_p L\lambda^{p/(p+2)}$ holds for $0<\lambda\le c_p\theta^{k(p+2)/p}$, with constants allowed to depend on $r$. One can take $r=\lfloor p\rfloor-1$. For $p<2$ the preceding comparison with $L^2$ already gives the stated polynomial threshold.

At a regular point, retain the two original sign families in separate segments. Near the defect plane, retain the $v$ signs and in a second segment use disjoint pairs of steps. A pair is active if its two steps are $U=R_u(\theta)$ and $V=R_v(\theta)$, both positive. Its order is conditionally fair, with replacement difference $UV-VU=\theta^2 A_{u\times v}+O(\theta^3)$. The two positive orders have the same original probability $8^{-2}$. In the two regions this supplies tangent directions with the same uniform determinant bounds as above.

In both regions allocate $r$ further segments to fixed words of odd orders $j=3,5,\ldots,k$. Take $W_1=V$ and $W_{j+1}=[U,W_j]$. Its first deviation from $I$ is $\theta^j\operatorname{ad}_{A_u}^{j-1}A_v$. At odd $j$ this is $\pm\theta^j A_v$. A block is active when its step list is the written $W_j$ or its written inverse. These equally long lists have identical probabilities and yield conditionally fair bits. Their orientation can be fixed so each positive replacement is $2\theta^j A_v+O_j(\theta^{j+1})$. All $r+2$ counts have binomial lower tails and means comparable to $n$, since the number of families and all block lengths are fixed.

Split the fine-family chains into pieces of at most $\lceil\sqrt{n+1}\rceil$ vertices. This changes each chain count by at most a constant factor. Compare good words by exact product splicing. Among changes along $v\times x$, the first changed order dominates the sum of all finer magnitudes, since adjacent orders differ by at least two and $n\le c_0\theta^{-2}$. Thus the signed coefficient controls the sum of the absolute scales of changes along that direction. The tangent determinant handles changes in the other direction, and the relative splicing and Taylor errors are absorbed by small fixed prefix tolerance and small $\theta$. Distinct words in a product of chains are separated by at least $c\theta^k$. If $\rho\le b_p\theta^k$, with small $b_p$, every such product contributes at most one good word in the cap. The probability is therefore at most $C_p(n+1)^{-(r+2)/2}$. In the same two-half induction choose the bad-half probability less than half of $2^{-(r+2)/2}$, which is possible for $n\le c_0\theta^{-2}$ with small $c_0$ depending on $p,r$. This gives the same bound for the unrestricted return probability.

With $\rho=\lambda^{p/(p+2)}$ the cap lies in this range, and $r+2>p$ makes the dyadic sum of $\sqrt n F(n)^{1/p}$ bounded. The terminal factor decays as a positive power of $\theta$, absorbing the word-net logarithm above the adaptive fine threshold. Below that threshold the adaptive bound applies directly. Thus $\max f\lesssim_p L\rho+\varepsilon\rho^{-2/p}$, and the isolated cap attains the matching lower order.

### An upper bound between successive word scales

For $r\ge2$, $k=2r+1$ and $\rho\le b_r\theta^{k-2}$, the same count gives
$$
F(n)\lesssim_r (n+1)^{-(r+1)/2}
 \min\{1,(1+\rho/\theta^k)(n+1)^{-1/2}\},
\qquad n\le c_r\theta^{-2}.
$$
Indeed, in a product of chains any changed position at exponent at most $k-2$ separates the two endpoints by more than $2\rho$. With these positions fixed, separation is at least $c_r\theta^k$ times the last rank difference, allowing at most $C_r(1+\rho/\theta^k)$ successful last positions. Omitting the last family gives the first bound in the minimum. Both good-word estimates pass through the same two-half recurrence.

Write $Z=\min(\theta^{-1},1+\rho/\theta^k)$. For polynomial budgets the cap-average error, in addition to $L\rho$, is at most $C_{p,r}\varepsilon\rho^{-2/p}$ times $1$ for $p<r+1$, $1+\log Z$ for $p=r+1$, and $Z^{1-(r+1)/p}$ for $r+1<p<r+2$. These factors follow by splitting the dyadic sum at the smaller of $T$ and $(1+\rho/\theta^k)^2$.

### Quantitative comparison with retained-zero preparation

If the prepared density lies in $[1-d,1+d]$ relative to area, with $0\le d<1$, the oscillations at the same discrepancy and Lipschitz budgets satisfy
$$
(1+d)^{-1/p}D_p^{\rm area}\ \le\ D_p^{\rm prepared}
 \ \le\ (1-d)^{-1/p}D_p^{\rm area}.
$$
The two inequalities follow by scaling an observer for the area law by $(1+d)^{-1/p}$ and one for the prepared law by $(1-d)^{1/p}$, respectively. The first-harmonic retained-zero density gives $d=O(a_T+e_T)$ in the notation of the antipodal preparation below. On the class of antipodally even observers, the same comparison holds with $d=O(e_T)$ and both oscillations restricted to that class. Each paired power score is even, since rotations commute with the antipodal map. Its integral uses only the antipodally averaged density, in which the leading prime term cancels.

## Smaller controls composed inside one common clock

The two original controls also constrain observations through their word products. For each fixed odd $k\ge3$, define $U_1(A,B)=B$ and $U_{j+1}(A,B)=[A,U_j(A,B)]$, with $[g,h]=ghg^{-1}h^{-1}$. Take $A=s_1^m$ and $B=s_2^m$, where $m\ge1$ is an integer and $a=m\theta$ is small. Let $X,Y$ be the infinitesimal rotations about the original two perpendicular axes. Then
$$
\log U_k(A,B)=a^k\operatorname{ad}_X^{\,k-1}Y+O_k(a^{k+1}).
$$
For the induction, if $\log U_j=a^jZ+O(a^{j+1})$, conjugating by $\exp(aX)$ changes that logarithm by $a^{j+1}[X,Z]+O(a^{j+2})$. The first bracket in the subsequent product logarithm has order at least $2j+1$ because the two leading terms are opposite. Since $2j+1\ge j+2$, this establishes the next coefficient. For odd $k$, the coefficient is $(-1)^{(k-1)/2}Y$. The swapped word $U_k(B,A)$ has the corresponding signed $X$ coefficient. The rotation swapping the two original axes conjugates the words, so their rotation angles agree exactly. This common angle is comparable to $a^k$, and the axes approach perpendicularity.

A word for either return has length at most $\ell_k=3\cdot2^{k-1}-2$ in $A,B$ and inverses. Telescoping the area-preserving word action gives $L^p$ discrepancy at most $\ell_km\varepsilon$. Both words and neutrality also share a fixed physical clock schedule. Concatenate the two word blocks, representing each letter in a block by $2m$ copies of its primitive reflected triangle. In an active block all copies within each letter use its traversal sign. In an inactive block alternate forward and reverse traversals within every letter, yielding identity at each group boundary. Activating either block or keeping both inactive preserves the four pointwise clock histories. The same construction uses at most $4m\ell_k$ triangle slots. The rational replay checks both signed leading coefficients through orders three, five and seven and checks representative shared schedules for orders three and five.

The preceding mean-power bound extends to two transverse axes with their sine of separation bounded below. After a rotation of the coordinate frame, the two orthogonal infinitesimal rotations in their axis plane are bounded linear combinations of the two given fields. The central kernel and its orbit degree bound apply to any axis, so the same finite-step proof works with this change of basis. With $\eta=\varepsilon/(L\theta)$, the estimate for the derived pair is
$$
D_p(\theta,\varepsilon,L)
\le C_{p,k}L\bigl[F_p(C_k\eta/a^{k-1})+a^k\bigr]
$$
for small positive $\eta/a^{k-1}$. When $1\le p<3$, put $\nu=2p/(p+3)$ and $\gamma_k=k\nu/[k+(k-1)\nu]$. For $\eta\ge\theta^{k/\gamma_k}$, round $\eta^{\gamma_k/k}/\theta$ up to define $m$. Then both terms have order $\eta^{\gamma_k}$. In particular, $\gamma_3=6p/(7p+9)$ exceeds $p/(p+2)$ throughout the subcritical range, giving a stronger power wherever $\eta^{\gamma_3}$ is also smaller than $\theta$.

For $p=1$ this resolves sharp scales outside the directly smoothed regime. Fix odd $k\ge3$ and let $\varepsilon/L\asymp\theta^{3k}$. With $m=1$, the derived control has angle of order $\theta^k$, and the upper bound is $O(L\theta^k)$. A chord tent of height $Lr$ on a cap of radius $r=c(\varepsilon/L)^{1/3}$ has area $r^2/4$ and discrepancy at most twice its mass under either rotation. It realizes oscillation of order $L\theta^k$, giving the matching lower bound. Thus $k=3$ gives $D_1\asymp L\theta^3$ at $\varepsilon/L\asymp\theta^9$.

The sharp $L^1$ orders also apply under the paired six-prime retained-zero preparation below, uniformly for large $T$. Its density under the RH input is bounded above and below by positive absolute constants, so the prepared and area discrepancies are comparable. The tent can be repeated at its antipode to make the absolute paired difference even. This cancels the leading odd prime correction without changing the order of its mass.

### Parity and the minimum cubic schedule

A half-turn around the normal to the original axis plane sends both generators of angle $\theta$ to the corresponding generators of angle $-\theta$. By conjugation, the even Taylor coefficients of the local logarithm of any fixed word lie on the normal axis, and its odd coefficients lie in the original plane. Thus bounded-length words of the same even leading order cannot give a uniformly transverse pair. There are only finitely many words up to any fixed length, so this remains true if the words vary with $\theta$ under that length bound.

For the two cubic words and neutrality, $24m$ is the minimum number of slots in a fixed schedule of the two original triangle types. The argument uses freeness of their primitive signed lifts at positive rational shape. Write the primitive Spin tangent as $a_0/b_0$ in lowest terms. The raw quaternion factors $b_0\pm a_0u,b_0\pm a_0v$ have squared norm $d=a_0^2+b_0^2$, with $u,v$ perpendicular. At small shape, $d>2$ has an odd prime divisor $\mathfrak p$, since it is odd or has two-adic valuation one. With $h=b_0/a_0$ modulo $\mathfrak p$, one has $h^2=-1$. Map $u$ to $\operatorname{diag}(h,-h)$ and $v$ to the product of that matrix with $\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. The four matrices have rank one and their images are the two coordinate lines and the two lines of slope $\pm1$. Each kernel is the image of the inverse factor. A reduced nonempty word therefore has a nonzero raw product modulo $\mathfrak p$. An identity endpoint would require that raw product to be the scalar $d^{n/2}$ for word length $n$. For odd $n$, the scalar is integral only if $d$ is a square. Whenever the scalar is integral it is divisible by $\mathfrak p$, so no such reduced word represents the identity.

Send the two primitive types to the involutions of $C_2*C_2$. Its Cayley graph is a line. Each pair of identical types at the origin makes an outward step and its return. In algebraic product order the reduced cubic words have pair lists $A(AB)^4 A$ and $B(BA)^4B$ at $m=1$, with each pair repeated $m$ times in general. Freeness forces their surviving letters in any realizing menu to trace the corresponding ordered edges. Each canceled interval projects to a closed walk. The first endpoint therefore requires at least $6m$ outward crossings on the $A$ edge from the origin and the second at least $6m$ on the $B$ edge. Neutrality forces the same number of return crossings on both sides, giving the lower bound $24m$. To attain it, repeat each pair type in $B,B,A,(AB)^4,A$ sequentially $m$ times. The first target omits the first two pair groups. The second uses the first two and the eight middle $AB$ groups. In each chosen pair use the required sign twice. Skipped and neutral pairs use opposite signs. The exact replay checks the products and common type sequence at $m=1,2$.

For every $k\ge3$ the same argument gives the exact minimum $4m(2^{k-1}+2k-4)$ for the two swapped order-$k$ words and neutrality. In the free group write $U_k=A^{k-1}V_kA^{-(k-2)}$, with $V_2=BA^{-1}B^{-1}$ and $V_{k+1}=V_kA^{-1}V_k^{-1}$. The types in $V_k$ alternate between $B$ and $A$ and start and end with $B$, so the number of $B$ letters is $b_k=2^{k-1}$. The full reduced word has $b_k+2k-4$ letters of type $A$. This forces $m(b_k+2k-4)$ outward root crossings per side by the two targets, and the same number of returns by neutrality. For the matching construction, the first and swapped target pair lists at $m=1$ are $A^{k-2}(AB)^{b_k}A^{k-2}$ and $B^{k-1}(AB)^{b_k}B^{k-3}$. Share their middle and concatenate the two prefixes and the two suffixes. Repeating every pair $m$ times gives the required length. The exact replay checks the signed products at orders three, four, five and seven.

## Retained-zero preparation and finite paired readouts

Partition the unit tangent sphere into eight equal height bands and eight equal azimuth sectors, each of normalized area $1/64$. Label the cells so address complement is antipodal reflection. Use the six-prime retained-zero law to select a cell and sample an independent uniform direction within it. Paired readouts use the same direction for the neutral and active settings. This conditional direction preparation is part of the observation model. [Static six-prime address law](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport)

Writing $F(s)=\sum_j\sigma_j(s)\log p_j/\sqrt{p_j}$, the prepared law has density $64P_T(s)=1-(2a_T/\pi)F(s)+O(e_T)$ on cell $s$, under the retained-zero RH input. For an integrable score $h$ with conditional cell means $h_s$, its prepared expectation differs from the sphere-area mean by $-(2a_T/(64\pi))\sum_s F(s)h_s+O(e_T\|h\|_1)$. The leading term vanishes for an antipodally even score. An odd score has sphere-area mean zero, and its expectation doubles when the reflected prepared law is subtracted. A bound on the paired $L^p$ discrepancy under the prepared law gives the sphere-area bound after multiplying by $(1-(2a_T/\pi)\|F\|_\infty-Ce_T)^{-1/p}$. For an even power score the factor improves to $(1-Ce_T)^{-1/p}$. Finite representatives within chord distance $h$ of their cells add at most $2Lh$ to the paired $L^p$ discrepancy.

With exact paired reads at independent prepared directions, distinguishing both $L^p$ discrepancies at most $\varepsilon$ from at least one at least $2\varepsilon$ needs $\Theta_p((L/\varepsilon)^{2p/(p+2)}\log(1/\delta))$ directions for error probability $\delta<1/4$, uniformly for large $T$. To attain the bound, clip each absolute difference at $M=C L^{2/(p+2)}\varepsilon^{p/(p+2)}$. A difference above $M$ forces values at least $M/2$ on a chord cap of radius $M/(4L)$ because it is $2L$-Lipschitz. For large fixed $C$ the clipped mean power in that case is at least $(2\varepsilon)^p$. If there is no clipping, the mean power is the original one. After normalization by $M^p$, the bounded-variable Chernoff bound gives the claimed sample count. For the lower bound compare the zero function to a Lipschitz tent on a cap of radius proportional to $(\varepsilon/L)^{p/(p+2)}$ and away from one fixed axis. Its paired discrepancy meets the large alternative. The two transcripts agree whenever the prepared samples avoid the cap and its two rotated pullbacks, whose total mass has order at most the squared cap radius. This gives the matching sample count and logarithmic confidence factor.

### Sharp fixed-normal projection error and the cubic cell obstruction {#ou-native-tangent-cubic}

Fix a unit normal $n$. Let $x(0)=n$ and $x'=\omega e\times x$, where $e$ is a measurable horizontal unit axis perpendicular to $n$ and $\omega$ is integrable. Put $P=I-nn^{\mathsf T}$ and $y=\int\omega e\times n$. If $T=\int|\omega|\le\pi$ is the absolute physical $SO(3)$ angle, then
$$
\|Px(T)-y(T)\|\le T-\sin T\le T^3/6.
$$
Here the argument $T$ denotes the endpoint in accumulated absolute angle. The first bound is sharp for every $T$. For $N$ steps of equal absolute physical angle $\theta$, the sharp envelope has leading term $N^3\theta^3/6$ as $N\theta\to0$.

Rotation preserves the norm of $x$. In arc-angle parameter $s$, write $z=x\cdot n$ and let $w$ be the unit horizontal direction of $\omega e\times n$. Then $(Px)'=zw$, $y'=w$, and $z\ge\cos s$ because the spherical distance from $n$ is at most $s$. Integrating $y'- (Px)'$ gives the bound. With constant $w=a$, the exact path is $x(s)=\cos s\,n+\sin s\,a$, and equality holds. The corresponding signed unit-quaternion lifts preserve the squared norm at each step, while the fixed-normal additive vector $n+y$ has squared norm $1+\|y\|^2$.

The bound has a quantitative equality statement. For $0<T\le\pi$, put $\epsilon=T-\sin T-\|y(T)-Px(T)\|$. Choose $a$ along $y(T)-Px(T)$ when this vector is nonzero, and choose any unit horizontal $a$ otherwise. Then
$$
\begin{aligned}
\epsilon&=\int_0^T(z-\cos s)\,ds+\int_0^T(1-z)(1-a\cdot w)\,ds,\\
\int_0^T(1-\cos s)\|w-a\|^2\,ds&\le4\epsilon.
\end{aligned}
$$
Both terms in the first line are nonnegative. To obtain the second line, use $1-\cos s=(1-z)+(z-\cos s)$ and $0\le1-a\cdot w\le2$. Thus equality forces $w=a$ almost everywhere. For $\epsilon>0$, split at $s_0=\epsilon^{1/3}\le T$ and use $1-\cos s\ge2s^2/\pi^2$. Cauchy–Schwarz on the second part gives
$$
\int_0^T\|w-a\|\,ds\le (2+\sqrt2\pi)\epsilon^{1/3}.
$$
The same bound controls the maximum chord distance of $x(s)$ from $\cos s\,n+\sin s\,a$. Indeed $x'=(n\times w)\times x$, so the variation-of-constants formula for the difference of the two rotation equations bounds the distance by the integral of the difference of the axes.

For the two equal physical rotations $A=R_y(\theta)$ and $B=R_x(\theta)$ at $n=(0,0,1)$, one has
$$
\|ABn-BAn\|=\sqrt2\sin\theta(1-\cos\theta).
$$
For a chart $F$ with $\|F(u)-F(v)\|\ge m\|u-v\|$ and constant translation vectors $a_0,b_0$, put $d_A(x)=F(Ax)-F(x)-a_0$ and $d_B(x)=F(Bx)-F(x)-b_0$. Their four-term difference is
$$
F(ABx)-F(BAx)=d_A(Bx)+d_B(x)-d_B(Ax)-d_A(x).
$$
Consequently the maximum of the four defects on the cell based at $n$ is at least $m\sqrt2\sin\theta(1-\cos\theta)/4$. The orthographic chart attains the cubic order. For inputs at chord distance at most $2\theta$ from $n$, subtract the translations $(\sin\theta,0)$ and $(0,-\sin\theta)$. Each remaining coordinate defect has absolute value at most $3\theta^3$ by $1-z=\|x-n\|^2/2$ and $1-\cos\theta\le\theta^2/2$.

For $0<\theta\le1/4$ let $C$ be the chord cap of radius $\theta/16$ and let $U=C\cup A(C)\cup B(C)$. With normalized spherical area $\mu$, the sharp order of the unconditioned $L^p(U,\mu)$ defects is $\theta^{3+2/p}$ for $1\le p\le\infty$. In fact $\|AB-BA\|\le2\theta^2$ and $\|(AB-BA)n\|\ge\theta^3/2$, so their chord gap on $C$ is at least $\theta^3/4$. Taking $L^p$ norms in the four-term identity and using area invariance bounds the maximum defect below by $m\theta^3\mu(C)^{1/p}/16$, with $\mu(C)=\theta^2/1024$. The orthographic bound on $U$ gives the matching power, since $\mu(U)\le3\mu(C)$. On the larger cap of angular radius $3\theta$ its lower distance constant is at least $\cos(3/4)>1/2$ by the graph formula for the sphere. Normalizing the area on $U$ gives order $\theta^3$.

### Paired sample complexity for shrinking angles

Let $\lambda=\varepsilon/L$ and $\eta=\lambda/\theta$. For $1\le p<\infty$, sufficiently small positive $\eta,\theta$, and uniformly for large $T$, the sharp number of independent prepared directions for the same paired test at error probability $\delta<1/4$ is
$$
\Theta_p\!\left(
\min\left\{\lambda^{-2p/(p+2)},\ \eta^{-p}\right\}
\log(1/\delta)\right).
$$
The preparation has density bounded above and below by positive absolute constants under the retained-zero RH input. The result also applies to independent uniform directions.

Every paired difference is bounded by $L\theta$ since the rotation moves a unit direction by chord distance at most $\theta$. In the bounded-variable test above clip instead at $M=\min\{C_p L\lambda^{p/(p+2)},L\theta\}$. If the second threshold is smaller, no values are clipped. If the first is smaller, its cap argument still ensures a clipped mean power of at least $(2\varepsilon)^p$ in the large alternative. Thus the upper sample bound is $O_p((M/\varepsilon)^p\log(1/\delta))$.

For the lower bound, center a chord tent of height $Lr$ at a direction perpendicular to the first rotation axis. Its paired difference is that of two equal tents with centers $a,b$ at separation $s=2\sin(\theta/2)$. On a set of area at least $c r^2$, the difference has size at least $cL\min(r,\theta)$. If $s\ge r/2$, use the cap of radius $r/16$ about $a$ and the triangle inequality. If $s<r/2$, put $a=(0,0,1)$ and $b=(\sin\theta,0,\cos\theta)$, and take the chart rectangle $-r/2\le x_1\le-r/4$, $|x_2|\le r/8$, $x_3>0$. It has area of order $r^2$, and
$$
d(x,b)^2-d(x,a)^2
=2[-x_1\sin\theta+x_3(1-\cos\theta)]
\ge c r\theta.
$$
Both distances are of order at most $r$, while $d(x,a)\le 3r/4$. If the second tent is positive, dividing by the sum of distances gives a difference of order at least $L\theta$. If it vanishes, the first value is at least $Lr/4$.

Take $r=C_p\max\{\lambda^{p/(p+2)},\eta^{p/2}\}$, which makes that discrepancy at least $2\varepsilon$. The paired transcript is identical to that of the zero observation on every direction outside the cap and its two rotated pullbacks. Their union has prepared mass $O(r^2)$. Under the two hypotheses the joint laws agree on the event of avoiding that union, so the sum of the two error probabilities is at least $(1-Cr^2)^N$ for $N$ directions. This gives the matching sample lower bound. The maximum of this tent and its antipodal copy is even and has the same rates. Its absolute paired power scores cancel the leading odd prime contribution.

#### Fixed-bin scalar quantization

Suppose each of the three reads is quantized by $Q_h(v)=h\lfloor v/h\rfloor$ with bin width $h$. For $h\le\varepsilon/8$ the same sharp sample order holds. The two individual floor errors lie in $[0,h)$, so the absolute paired difference changes by at most $h$. Clipping the exact and quantized differences at the same threshold $M$ preserves this perturbation bound. The clipped $L^p$ norms of the quantized scores are at most $\varepsilon+h$ in the small alternative and at least $2\varepsilon-h$ for one axis in the large alternative. The fixed multiplicative gap gives the same Chernoff upper bound. Exact coincident transcripts also coincide after quantization, so the lower bound persists.

For $h\ge C_p\varepsilon$ there are indistinguishable small and large alternatives for every number of samples. Use $f_0=h/2$. In height and longitude $(z,\phi)$ about the first axis, choose a smooth height cutoff $\chi$ equal to one on $|z|\le1/4$ and zero on $|z|\ge1/2$, with $0\le\chi\le1$. Let $n$ be an integer nearest to $\pi/\theta$ and set $f_1=h/2+a\chi(z)\cos(n\phi)$ with $a=C_p'\varepsilon$. With $h\ge4a$, all three readings quantize to the same bin under $f_0$ and $f_1$ on every direction. On the middle band, however, the first paired difference of $f_1$ has magnitude $2a|\sin(n\theta/2)\sin(n\phi+n\theta/2)|$. Its prepared $L^p$ norm is bounded below by $c_pa$ because the density is bounded below, the band has fixed area, and $|\sin(n\theta/2)|$ is bounded away from zero. The cutoff keeps the Lipschitz bound at $O(an)=O(a/\theta)$, which is within $L$ when $\eta$ is small. Taking $C'_p$ large gives the large alternative. Thus the bin-width threshold has order $\varepsilon$ in this paired model.

## Identifying returns from unpaired prime directions

Use independent draws from the preceding 64-cell retained-zero preparation in the same registered tangent frame. Each observation is the returned unit direction. Under the conditional uniform sampling within the selected cell, the prepared density relative to normalized sphere area $\mu$ is $p_T=1-(2a_T/\pi)F+r_T$, with $r_T$ constant on each cell and $\|r_T\|_\infty=O(e_T)=o(a_T)$ under the RH input. Write $p_{T,R}=p_T\circ R^{-1}$ and let $d=d(R,S)$ be the principal angle of $S^{-1}R$. For sufficiently large $T$, uniformly over all $R,S\in\mathrm{SO}(3)$,
$$
\operatorname{TV}(p_{T,R},p_{T,S})\asymp a_T d,\qquad
H^2(p_{T,R},p_{T,S})\asymp a_T^2 d,\qquad
W_1(p_{T,R},p_{T,S})\asymp a_T d.
$$
Here $H^2(p,q)=1-\int\sqrt{pq}\,d\mu$ and $W_1$ uses chord distance. All three comparisons use the same preparation for the two returns.

A cell and its rotate through angle $d$ differ on a set of area $O(d)$, since this set lies within distance $d$ of its piecewise circular boundary. The all-positive address cell $C_*$ uniquely maximizes $F$ with a fixed positive gap. Its stabilizer is trivial. A boundary arc at nonzero height has a plane distance from the origin distinct from that of every other boundary circle of the cell. A preserving rotation therefore fixes this plane and its oriented vertical axis. Its azimuthal shift must preserve an interval of length $\pi/4$, forcing the identity. Also $\mu(C_*\triangle QC_*)\gtrsim d(I,Q)$. For a small rotation about a unit axis $v$, the boundary normal speed is the conormal component of $v\times x$. Vanishing along a latitude arc forces $v$ vertical, which gives nonzero normal speed along a meridian arc. For each $v$ choose an interior subarc with speed bounded away from zero, also valid for nearby axes. A finite cover of the axis sphere gives uniform constants. On each selected subarc the rotated boundary is a normal graph with displacement equal to angle times speed up to a uniform quadratic error. The strip between the graphs lies in the symmetric difference. For angles bounded away from zero compactness and the trivial stabilizer give the lower area bound.

By rotation invariance reduce to $S=I$ and $R=Q$. The density difference vanishes off the union of the cell symmetric differences, whose area is $O(d)$. It is $O(a_T)$ everywhere and has magnitude at least $c a_T$ on $C_*\triangle QC_*$. This proves the total variation estimate and the squared $L^2$ estimate. Uniform positive bounds on the densities transfer the latter to squared Hellinger distance.

In the dual Lipschitz norm, the signed measure $Q_\#(F\mu)-F\mu$ has size comparable to $d$. The upper bound follows by coupling each $x$ with $Qx$. For the local lower bound the derivative of its integral against a smooth probe $\phi$ along axis $v$ is $\int F(x)D\phi(x)[v\times x]\,d\mu(x)$. If it vanished for all probes, applying the same equality to probes composed with the rotation flow would make $F\mu$ invariant under that flow, contradicting the stabilizer of $C_*$. Choose three probes whose derivatives span the dual of the axis space and scale them to unit chord Lipschitz bound. Their linear terms give a uniform lower bound proportional to $d$, with uniform quadratic remainders. Away from the identity, compactness and separation of signed measures by Lipschitz probes give the lower bound. The rotated area terms cancel. The residual contributes at most $\|r_T\|_\infty d$ in this norm by the same displacement bound, so the comparison remains uniform at arbitrarily small positive angles.

### Testing and estimation

For two specified rotations at distance $d>0$, the sample size for each error at most $\delta<1/4$ is $\Theta(\log(1/\delta)/(a_T^2d))$. For the lower bound let $A=1-H^2$ be the affinity for a fixed allowable preparation. The product total variation is at most $\sqrt{1-A^{2N}}$ by Cauchy–Schwarz, so errors at most $\delta$ force $A^{2N}\le4\delta(1-\delta)$. Here $-\log A\asymp a_T^2d$.

The upper bound uses the calibrated leading densities $b_i,b_j$ at candidates $i,j$ of angle separation $d_{ij}$. Compare the empirical mean of $\operatorname{sgn}(b_i-b_j)$ to the midpoint of the two leading expectations. The gap is $\|b_i-b_j\|_1\gtrsim a_Td_{ij}$. The score lives on the area-$O(d_{ij})$ set where the leading densities differ, so its variance is $O(d_{ij})$ and any preparation residual shifts its expectation by $O(e_Td_{ij})$. If the true rotation is within $c_*d_{ij}$ of either candidate, the total variation upper bound for the leading density shifts the mean by at most $C a_T c_*d_{ij}$. With $c_*$ small and $T$ large, Bernstein's inequality gives error at most $2\exp(-cNa_T^2d_{ij})$ on either neighborhood. This test uses the known labeling and leading coefficient and works with an unknown residual.

For unknown rotation, the optimal worst-case mean angle error is $\Theta(\min\{1,(Na_T^2)^{-1}\})$. For $Na_T^2$ large take a maximal $\eta$-separated net with $\eta=(Na_T^2)^{-1}$. The nearest candidate $i_0$ is within $\eta$ of the truth. Disjoint balls of radius $\eta/2$ and the cubic Haar volume of small rotation balls give at most $C(j+1)^3$ candidates within $j\eta$ of $i_0$. For each candidate record the greatest distance to a candidate that beats it in the pair tests, with zero for no losses, and select a minimizer. For $j\ge 1/c_*$ the probability that any candidate farther than $j\eta$ beats $i_0$ is $O(\exp(-c'j))$ by summing the test errors over shells. Otherwise $i_0$ has greatest loss distance at most $j\eta$ and every farther candidate loses to it, so the estimate is within $(j+1)\eta$ of the truth. Integration gives the mean upper bound, and bounded diameter handles small $Na_T^2$. Two rotations at a small fixed multiple of $\min\{1,(Na_T^2)^{-1}\}$ apart have product affinity bounded below and force matching mean risk by two-point testing. The tail bound gives a uniform confidence sample size of order $\log(1/\delta)/(a_T^2e)$ for angle error at most $e$, where $0<e\le\pi/4$. The reverse inequality uses two rotations $3e$ apart with disjoint error balls of radius $e$.

### Comparisons with identical clock histories

The four-slot schedule compares just the first active pair to both active pairs. Its relative angle is $\theta$ when each active pair has angle $\theta$. For opposite orders use four pairs of types $1,2,1,2$. Activate pairs $1,2$ for one return and $2,3$ for the other. In each inactive pair use the reflected second traversal, which gives the identity. The common reflection argument applies in each slot, including the accumulated reset contributions from every completed side. Chronological left action gives $R_2R_1$ and $R_1R_2$ in the common frame. The two unit products of the Spin lifts differ by the imaginary vector $2\sin^2(\theta/2)(u_1\times u_2)$. Their inner product is $1-2\sin^4(\theta/2)$, so on the small-angle branch the relative angle is $4\arcsin(\sin^2(\theta/2))\asymp\theta^2$. For rational triangles the same normal-arc compiler applies with the guard indices and the initial divisor product taken over the full schedule. Thus the optimal sample costs for the two comparisons are of orders $a_T^{-2}\theta^{-1}\log(1/\delta)$ and $a_T^{-2}\theta^{-2}\log(1/\delta)$ even though all four scalar clock histories agree pointwise.

## Angular resolution under spherical heat blur

Suppose the returned direction is read after a known spherical heat step of time $h^2$, with $0<h\le h_0$ for a small fixed $h_0$. This is an observation model on the same unit tangent sphere. Let $P$ be this heat operator and let $d$ be the principal angle between two returns. For the RH-input preparation above, using the same preparation for both returns,
$$
\operatorname{TV}(Pp_{T,R},Pp_{T,S})\asymp a_Td,\qquad
H^2(Pp_{T,R},Pp_{T,S})\asymp a_T^2\min(d,d^2/h),\qquad
W_1(Pp_{T,R},Pp_{T,S})\asymp a_Td.
$$
The constants are uniform for sufficiently large $T$ and all $h,d$ in these ranges.

By rotation invariance reduce to $Q$ versus the identity and set $f=(p_T-1)/a_T$. The bounded step function $f$ has jumps of uniform positive magnitude across each edge of the marked all-positive cell. The heat approximation satisfies $\|Pf-f\|_1\le Ch$ by the Gaussian heat-kernel bound on the round sphere. A point at distance $s$ from the union of edges can change cells only with probability at most $C\exp(-cs^2/h^2)$, and the $s$-tube of the edges has area $O(s)$. Integrate this bound. Uniform boundedness also gives $\|Pf-f\|_2\le C\sqrt h$. Together with the unblurred displacement estimates these give the lower bounds for $d\ge Kh$ for a fixed sufficiently large $K$. Heat contraction gives the unblurred upper bounds at every angle. [Heat-kernel estimates](https://doi.org/10.1090/amsip/047)

For $d\le Kh$ write the blurred difference as $\int_0^d P(Q_t)_\#J_v f\,dt$, where $Q_t$ rotates about the unit axis $v$ and $J_v$ is its pushforward generator. By integration on each cell, the distribution $J_v f$ is an edge measure with density equal to the oriented jump times conormal speed. Its mass in absolute value is bounded. In balls of radius $s$, the edge length is $O(s)$, so the Gaussian upper bound integrated along the edge gives $\|P(Q_t)_\#J_v f\|_\infty\le C/h$. Its $L^1$ norm is bounded. Integration gives the small-angle upper bounds $Cd$ in $L^1$ and $Cd^2/h$ in squared $L^2$.

For the lower bounds use the finite cover of rotation axes by neighborhoods of transverse marked subarcs. On the selected subarc, the edge density has fixed sign and a uniform positive magnitude. Take a shorter interior subarc and its $h$-tube. For every point in the tube and $0\le t\le d$, an arclength $h$ segment of the rotated longer arc lies within $C_K h$ of that point. The heat kernel there is bounded below by $c_K h^{-2}$. Possible contributions of opposite sign come from arcs at a fixed positive distance because the shorter arc stays away from the ends and other edges. They are exponentially small in $h^{-2}$. The derivative keeps its sign throughout the tube with magnitude at least $c_K/h$. The tube has area of order $h$, giving the $L^1$ lower bound proportional to $d$ and the squared $L^2$ lower bound proportional to $d^2/h$. These transfer to total variation and squared Hellinger by uniform density bounds. For $W_1$, use the smooth probes in the unblurred proof in the frame of the first candidate. Replacing a probe $\phi$ by $P\phi$ changes its contrast by at most $o_h(1)a_Td$, by $C^1$ convergence and the displacement bound. For the upper bound cancel the invariant uniform term and apply the displacement bound to the heated signed density $a_TPf$, whose $L^1$ norm is $O(a_T)$.

### Sharp tests with an unknown cell residual

Write $\psi(d)=\min(d,d^2/h)$ and let $b_i,b_j$ be the blurred leading densities at two candidates a distance $d$ apart. For small fixed $d\le d_0$ let $\Pi_i$ project in $L^2(\mu)$ onto the span of the 64 blurred cell indicators in the frame of candidate $i$. This span is known. The Gram matrix tends to $I/64$ as $h\to0$, independently of $i$ by rotation invariance. Since its basis functions are bounded by one, the Gram formula gives $\|\Pi_i f\|_2+\|\Pi_i f\|_\infty\le C\|f\|_1$. Set $g=(I-\Pi_i)(b_i-b_j)$. The projection costs at most $Ca_Td$ in $L^2$, while the unprojected norm is at least $ca_T\sqrt{\psi(d)}$. Their ratio is bounded by a constant times $\sqrt{\max(d,h)}$. Taking $d_0,h_0$ small gives $\|g\|_2\asymp a_T\sqrt{\psi(d)}$ and $\|g\|_\infty\le Ca_T$. The leading expectation gap is $\|g\|_2^2$.

A residual in the frame of $i$ is orthogonal to $g$. For an actual rotation within $c_*d$ of either candidate, subtract from its residual the same blurred cell values placed at $i$. The upper bounds for bounded step functions give an $L^2$ norm at most $Ce_T\sqrt{\psi((1+c_*)d)}$ for the difference. By Cauchy–Schwarz this adds at most $O(e_T/a_T)\|g\|_2^2$ to the score bias. For $d\ge d_0$ use $g=b_i-b_j$ directly, since $\|g\|_2\ge ca_T$ and the residual has $L^2$ size $O(e_T)$. In both cases the shift of the leading expectation off the nearer candidate is bounded by $Ca_T\|g\|_2\sqrt{\psi(c_*d)}$. As $\psi(c_*d)\le c_*\psi(d)$, the total bias is less than a fixed fraction of the gap for small $c_*$ and large $T$. The variance bound $C\|g\|_2^2$ and Bernstein's inequality give pair-test error at most $2\exp(-cNa_T^2\psi(d))$.

The affinity lower bound with a fixed preparation now matches the test upper bound, giving sample size $\Theta(\log(1/\delta)/(a_T^2\psi(d)))$. For an unknown rotation use the preceding net estimator with mesh $\eta=\max\{(Na_T^2)^{-1},\sqrt{h/(Na_T^2)}\}$ when $\eta$ is small. Then $Na_T^2\psi(\eta)=1$ and $\psi(j\eta)\ge j\psi(\eta)$ for $j\ge1$. The same cubic shell count gives an exponential tail in $j$. Integration and the two-point lower bound give optimal mean error $\Theta(\min\{1,\eta\})$. The sharp confidence sample size for radius $0<e\le\pi/4$ is $\Theta(\log(1/\delta)/(a_T^2\psi(e)))$, using tests at separation $3e$ for the lower bound and $\psi(3e)\le9\psi(e)$. The common-clock comparisons therefore enter the blur-dominated regime at widths of order $\theta$ and $\theta^2$ respectively.

## Local angular measurements and unoriented directions

The angular resolution bound extends to calibrated pixel readouts and local angular blur without rotation symmetry. Let $\mu$ be normalized area on the unit tangent sphere. Use a common known observation channel $X\mapsto Y$ for all return settings, where $X$ is the returned direction. Under the reference input $X\sim\mu$, let $\nu$ be the output law. Give each output a representative direction $z(Y)$ at geodesic distance at most $w$ from $X$ almost surely. Assume $0<w\le w_0$ and that the reference conditional law of $X$ given $Y=y$ has density at most $M/w^2$ relative to $\mu$, for fixed $M$. A deterministic pixel label meets these hypotheses if each pixel has diameter at most $w$ and area at least $w^2/M$. A normalized spherical cap blur of radius $w$ is another example. The channel may favor different directions in different regions.

Write $Bf(y)=\mathbb E_\mu[f(X)\mid Y=y]$. Input density $p$ gives output density $Bp$ relative to $\nu$. For two returns of the same RH-input preparation at angle distance $d$, the output distances obey, uniformly for sufficiently large $T$ and small $w_0$,
$$
\operatorname{TV}(Bp_{T,R},Bp_{T,S})\asymp a_Td,\qquad
H^2(Bp_{T,R},Bp_{T,S})\asymp a_T^2\min(d,d^2/w).
$$
The Wasserstein distance of the laws of the representatives $z(Y)$ is $\asymp a_Td$ in chord distance. This comparison and the total variation lower bound hold under the locality assumption alone.

To see this, put $\Delta=p_{T,R}-p_{T,S}$. For every unit chord-Lipschitz probe $\phi$ the displacement bound gives
$$
\left|\int \phi(z(y)) B\Delta(y)\,d\nu(y)-\int\phi(x)\Delta(x)\,d\mu(x)\right|
\le w\|\Delta\|_1.
$$
The preceding unblurred estimates give $\|\Delta\|_1\lesssim a_Td$ and Wasserstein distance $\asymp a_Td$. Comparing the dual norms proves the Wasserstein estimate for representatives. Chord diameter two then gives the total variation lower bound on the output. Conditional averaging gives the upper bound by $L^1$ contraction.

Let $\Gamma$ be the union of the boundaries of the cells rotated by $S$. Up to null sets, $\Delta$ is supported within distance $d$ of $\Gamma$. Thus $B\Delta$ can be nonzero only when $z(Y)$ is within $d+w$ of $\Gamma$. Under the reference joint law this implies that $X$ is within $d+2w$ of $\Gamma$, so the output support has $\nu$-mass $O(d+w)$. Cauchy–Schwarz and the total variation lower bound give $\|B\Delta\|_2^2\gtrsim a_T^2d^2/(d+w)$. For the upper bound, when $d\le w$ a radius-$w$ ball meets the changed cells in area $O(dw)$. Indeed each circular boundary arc in the concentric radius-$2w$ ball has length $O(w)$ and can be covered by $O(1+w/d)$ radius-$d$ caps. Therefore $\|B\Delta\|_\infty\lesssim a_Td/w$ by the reference conditional density bound. Multiply by the $L^1$ upper bound. For $d\ge w$ use the uniform input bound $\|\Delta\|_\infty\lesssim a_T$. Output densities retain uniform positive bounds, so their squared Hellinger distance is comparable to the squared $L^2$ distance. The upper estimates also apply to rotations of an arbitrary bounded step function on these cells, with its sup norm in place of $a_T$.

### Statistical resolution of a calibrated local channel

Write $\psi_w(d)=\min(d,d^2/w)$. The sharp sample size for testing two returns at distance $d>0$ with each error at most $\delta<1/4$ is $\Theta(\log(1/\delta)/(a_T^2\psi_w(d)))$. This remains true for unknown cell residuals. For each candidate $i$ form its known output leading density $b_i$ and the span of its 64 functions $B1_{R_iC}$. Their Gram matrix is $I/64+O(w)$ entrywise, uniformly in the candidate. Under the reference joint law, each $B1_{R_iC}(Y)$ equals $1_{R_iC}(X)$ outside the $2w$-tube of the rotated edges. Inside it all factors lie in $[0,1]$, so each Gram entry differs from its input value by at most the mass of the tube. The bounded Gram inverse and bounded basis functions give $\|\Pi_i g\|_2+\|\Pi_i g\|_\infty\lesssim\|g\|_1$ for orthogonal projection $\Pi_i$ onto this span.

For nearby candidates use the score $g=(I-\Pi_i)(b_i-b_j)$. The projection costs $O(a_Td)$ in $L^2$, a fraction $O(\sqrt{\max(d,w)})$ of the leading difference's norm. Hence the score's leading mean gap is $\|g\|_2^2\asymp a_T^2\psi_w(d)$. Subtract the hypothetical residual of candidate $i$ with the actual cell values, which is orthogonal to $g$. When the truth lies within $c_*d$ of either candidate, the remaining residual has $L^2$ norm at most $Ce_T\sqrt{\psi_w((1+c_*)d)}$ by the bounded step estimate. It biases the score by $O(e_T/a_T)\|g\|_2^2$. The off-candidate leading bias is at most $Ca_T\|g\|_2\sqrt{\psi_w(c_*d)}$. For distances bounded below use the unprojected difference, for which the residual bias is again a small fraction of the gap. In all cases $\|g\|_\infty\lesssim a_T$ and the variance is $O(\|g\|_2^2)$. With small $c_*$ and large $T$, Bernstein's inequality gives error $O(\exp(-cNa_T^2\psi_w(d)))$ in either candidate neighborhood. The affinity lower bound follows by holding the preparation fixed. The earlier rotation-net argument with this error exponent gives sharp worst-case mean angle error $\Theta(\min\{1,\max((Na_T^2)^{-1},\sqrt{w/(Na_T^2)})\})$ and confidence sample size $\Theta(\log(1/\delta)/(a_T^2\psi_w(e)))$ for radius $0<e\le\pi/4$.

The common calibration matters if the channel is itself unknown. For two rotations $I,R$ with angle at most $w/2$, let the first setting use a radius-$w/2$ cap blur and the second apply $R^{-1}$ before that blur. Both satisfy resolution $w$ with a fixed sufficiently large $M$ and give identical output laws on the two return settings, even with the same prepared input.

### Comparing returns with a reference arm

Suppose the channel is unknown but held fixed across two independent arms, and the experimenter can supply a reference arm at a specified return $S$. Use the same prepared input law in both arms. For a second arm known to use either $S$ or $R$, the sharp sample size per arm is $\Theta(\log(1/\delta)/(a_T^2\psi_w(d)))$, where $d=d(R,S)>0$. The experimenter needs the representative directions and their localization bound $w$. The test works without the reference conditional density bound.

For small angles use the marked transverse arc from the unblurred proof. Choose nested patches $V\Subset U$ in the frame of $S$ such that the input contrast has one known sign wherever it is nonzero in $U$. The sign follows from the jump of the leading density and the $o(a_T)$ residual. The swept strip over the shorter arc has contrast mass at least $ca_Td$ inside $V$. Let the score be the signed indicator that the representative lies within $w$ of $V$ and within $d+w$ of the rotated edge union $\Gamma$. The first condition forces every input contributing to the score to be in $U$ for small $w$. Both conditions include every output of the strip inside $V$. Thus the difference of score means between the two returns is at least $ca_Td$. Under either arm the probability of the score support is $O(d+w)$ by the tube bound. For angles bounded away from zero use a unit Lipschitz probe separating the leading input laws with the same mean gap. Its contrast changes by $O(a_Tdw)$ under any such channel, and its variance is bounded. Under the null, the two arms have equal score means. Apply Bernstein's inequality to the difference of their empirical means at a threshold proportional to $a_Td$. This gives the upper rate. For the lower bound fix a single radius-$w$ cap blur and one preparation. The reference law is identical under both hypotheses, so the affinity bound on the second arm already forces the same sample order.

### Projection to an unoriented axis

A readout that records the line through $x$ identifies $x$ with $-x$. Its density relative to the uniform line law is represented on the sphere by the even part of $p_{T,R}$. Because the address of $-x$ complements that of $x$, $F$ is odd and the full leading term vanishes in this readout. If $r_T^{\rm even}(x)=(r_T(x)+r_T(-x))/2$, the line density lifts to $1+r_T^{\rm even}\circ R^{-1}$. For a fixed preparation, the step area estimate therefore bounds the total variation by $Ce_Td$ and squared Hellinger distance by $Ce_T^2d$. If the even residual vanishes, the line law is exactly uniform for all returns. This exact loss also holds for the leading term after a blur that commutes with the antipodal map. The two projections thus give different answers for the same physical returns with identical scalar clocks.

## Finite calibration and exact rotation ambiguity

Fix a small resolution width $w>0$ and any finite calibration menu of known rotations $S_1,\dots,S_m$. Each calibration supplies the full output law of the same prepared input after its specified return. For sufficiently large $T$, two distinct returns can still have exactly the same data under two admissible unknown local channels. Each channel is fixed across all returns within its hypothesis. The channels use the same finite set of representative directions, satisfy the locality and reverse density bounds for an absolute $M$, and give identical laws for each calibration return and for their respective unknown returns. The two unknown rotations can be chosen arbitrarily close and realized with identical scalar clock histories.

For the six primes $(13,11,7,5,3,2)$, every pair of the 64 leading signed sums differs by more than $3/500$. To check this, use the [rational coefficient enclosures](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport) for $\log(p_j)/\sqrt{p_j}$, form the 64 signed-sum intervals, and sort them. The minimum of the next lower endpoint minus the previous upper endpoint is $6460224599/10^{12}$. Hence for sufficiently large $T$ every adjacent pair of target cells has a nonzero jump in prepared density.

Choose a target rotation $R$ such that no circle supporting an edge of its grid coincides with any circle supporting a calibration edge. Each coincidence imposes equality of two planes, so these finitely many forbidden sets are proper closed subsets with empty interior. Thus the target grid, a connected union of meridians and latitude arcs, meets the union of calibration edges at only finitely many points. Let $z_i$ be a maximal $w/4$-separated net and choose radii in $(w/3,w/2)$, each distinct from the distance from $z_i$ to the target grid. Use reporting probabilities $k_i(x)$ obtained by normalizing continuous radial weights, each positive in its open cap and zero outside it, bounded by one and bounded below on its $w/4$ core. The caps cover the sphere with bounded overlap by packing. The reference mass $\nu_i=\int k_i\,d\mu$ is bounded below by $cw^2$. The channel reports label $i$ with representative $z_i$ and reverse density $k_i/\nu_i$.

Among the caps meeting the target grid in their interior, join two labels whenever their open caps overlap on the grid. This graph is connected because the restricted caps form an open cover of the connected grid. For each edge of a spanning tree the overlap contains a smooth target edge point away from all calibration edges. Put two small closed disks inside the overlap on opposite sides of that target edge. The disks lie in the same cell as each other for each calibration separately. Let $\eta_e$ be the difference of their normalized indicators, divided by its signed moment against the target density. This denominator is a nonzero target cell jump. The function $\eta_e$ has zero integral, zero moment against every calibrated input, and unit moment against the target density. Its moment is also one at every sufficiently close return $R'$ because each disk has positive clearance from the target grid.

Let $m_i=\int k_i(p_{T,R'}-p_{T,R})\,d\mu$ for a distinct nearby $R'$. The $m_i$ sum to zero, tend to zero with angle distance, and vanish on irrelevant caps by their positive clearance. Choose signed flows $c_e$ on the spanning tree with vertex imbalances $-m_i$. Each $c_e$ is the signed sum of the imbalances in one component cut by its edge, so all tend to zero. For each oriented edge add $c_e\eta_e$ to the head probability and subtract it from the tail probability. The pointwise sum stays one. The original probabilities have positive minima on these finitely many perturbation supports, so the new probabilities are nonnegative for sufficiently small separation. They have unchanged cap support bounds and unchanged reference masses. Their moments against every calibration input agree with the original probabilities. At $R'$ the changes in output probabilities are exactly $-m_i$, so the output law equals the original law at $R$.

The two common-clock axial generators give a dense subgroup of $\mathrm{SO}(3)$, so the open dense target condition can be met by a finite word and $R'$ can be taken from the same subgroup arbitrarily close. Use a common slot schedule containing the loop pairs for both words, activating just the required pairs in each setting and using reflected retracing in the others. An inverse letter uses two reverse traversals of the same loop, whose scalar clocks match the forward traversals. This realizes the ambiguity on the common-clock carrier itself. Observation of the rotations with a fixed finite calibration menu thus leaves exact ambiguity when the channel is unknown.

### A quantitative separation for any finite menu

The construction can place the two indistinguishable rotations at distance at least $cw^2/(m+1)^2$, uniformly over the $m$ calibration returns. Put $\tau=bw/(m+1)$ with a small absolute $b>0$. The union of the calibration grids has a $2\tau$-tube of area $O(m\tau)$. Under a Haar rotation, each point of the target grid is uniform on the sphere. Thus the expected target arclength in the tube is $O(m\tau)$. Choose a rotation for which that arclength is less than a sufficiently small constant times $w$. Approximating it within $\tau$ by a realizable word preserves that bound for the $\tau$-tube.

Choose each cap radius at distance at least $w/16$ from the distance between its representative and the target grid, and normalize unit indicator weights of the caps. This leaves all original probabilities uniformly positive throughout their open caps by the overlap bound. Connect any two labels whose concentric core caps of radius $13w/48$ intersect on the grid. The core caps cover the grid and the resulting graph on the labels meeting it in their cores is connected. Attach each other relevant label to a core containing its closest target grid point. In both cases the full caps share a ball of radius $w/16$ about a grid point. Degrees are bounded by packing. Each such ball contains a smooth target subarc of length at least $c_1w$ at distance at least $c_2w$ from vertices and the other edges. This follows from the fixed positive angles of incidence of the latitude and meridian arcs, by moving a fixed fraction of $w$ along an incident edge if the ball is centered near a vertex. The same argument uses the distinct meridian tangents at the poles. The pilot tube occupies less than $c_1w$ of the entire grid. Hence each selected subarc contains a point at distance greater than $\tau$ from the pilots, allowing the opposite disks to have radii and target clearances of order $\tau$.

The normalized tree functions satisfy $\|\eta_e\|_\infty\le C/(a_T\tau^2)$ by the uniform jump bound. The change vector satisfies $\sum_i|m_i|\le\|p_{T,R'}-p_{T,R}\|_1\le Ca_Td$. Each tree flow is bounded by this sum. With bounded degree, the perturbation to each reporting probability is consequently $O(d/\tau^2)$. Choose a realizable $R'$ at angle between $c_3\tau^2$ and $2c_3\tau^2$ from $R$ for small absolute $c_3>0$. This maintains all disk clearances and positivity and gives the stated separation.

With exact calibration laws, an $m$-point rotation net gives a uniform error upper bound of order $m^{-1/3}$ for $m\ge1$. Haar small-ball volumes give such a mesh, also with realizable words by density. Choose the calibrated law closest in total variation to the target output law. The comparison $\operatorname{TV}\asymp a_Td$ for a common local channel gives the error bound from the nearest net point. The lower and upper estimates leave a gap in the dependence on the menu size.

### Adaptive calibration from exact laws

When the calibration returns can be chosen after seeing the exact target output law, they admit a contracting iteration. Let $Q_R,Q_S$ be the laws of the reported representative directions at the unknown return $R$ and a queried reference $S$. Write $b_U$ for the leading input density at $U$, and use the signed norm $\|\cdot\|_{\rm KR}$ dual to unit chord-Lipschitz probes. The local displacement estimate and the rotated residual estimate give
$$
\|(Q_R-Q_S)-(b_R-b_S)\mu\|_{\rm KR}
 \le C(a_T w+e_T)d(R,S).
$$
The first error is at most $w\|p_{T,R}-p_{T,S}\|_1$, and the second is at most $Ce_Td(R,S)$ since both preparations share the same cell residual.

Choose $S_{\rm new}$ to minimize the discrepancy on the left over candidate leading contrasts $(b_U-b_S)\mu$. The leading Wasserstein lower bound and the triangle inequality give $d(R,S_{\rm new})\le C'(w+e_T/a_T)d(R,S)$. For small $w$ and large $T$ this is a contraction. Starting at any reference, $m$ exact adaptive queries give error at most $\pi[C'(w+e_T/a_T)]^m$. If queries must be executable words, minimize over the dense subgroup up to discrepancy tolerance $O(a_T q^j)$ in step $j$, with $C'(w+e_T/a_T)<q<1$. The approximate recurrence gives error $O(q^m)$. The fixed-menu lower bound concerns preassigned pilots. The adaptive bound uses access to exact output laws at the successive references.

### Sharp sample cost with adaptive reference returns

Suppose the apparatus supplies fresh independent target observations and fresh observations at queried reference returns, with the same unknown local channel and common preparation throughout. For confidence radius $0<e\le\pi/4$ and failure probability $\delta<1/4$, the optimal total budget, counting target and reference samples, is
$$
\Theta\!\left(\frac{\log(1/\delta)}{a_T^2\min(e,e^2/w)}\right).
$$
The upper bound uses $O(\log(1/e))$ reference queries and only the locality assumption. Executable words can supply the reference rotations.

For candidates $i,j$ at distance $d$, the reference-arm proof gives a signed bounded score depending on their geometry and on $w$. Its expectation under candidate $i$ exceeds that under candidate $j$ by at least $ca_Td$, with variance $O(d+w)$ under every return. This last bound follows from the output tube's reference mass and uniform boundedness of the input densities. By the total variation upper bound, a true rotation within $c_*d$ of either candidate shifts its score mean by at most $Ca_Tc_*d$.

Start with a ball of angular radius $D=\pi$ containing the truth. In one stage take a net of mesh $c_0D$ in the current ball for a sufficiently small fixed $c_0$. Cubic Haar ball volumes give an absolute bound on the number of candidates. Use fresh independent batches at the target and each candidate. Test each pair at separation greater than $D/4$, choosing the candidate whose empirical score mean is closer to the empirical target mean. Let $i_0$ be a nearest candidate to the truth. In every tested pair involving $i_0$, the gap of the candidate score means dominates the unknown displacement from $i_0$ to the truth. Because all tested separations lie between $D/4$ and $2D$, Bernstein's inequality and a finite union bound ensure that $i_0$ wins each comparison with failure probability at most $\delta_j$ using $C\log(C/\delta_j)(D+w)/(a_T^2D^2)$ observations per batch. Choose a candidate minimizing the greatest distance to an opponent that beats it, taking zero for no losses. On the success event it is within $D/4$ of $i_0$ and within $D/2$ of the truth. Using executable words to approximate the net to within its mesh changes only the constants.

Halve the radius at every stage until it is at most $e$. Fresh batches give the stage guarantee conditional on earlier data, while the true rotation is in the current ball. For $m$ stages take $\delta_j=\delta\,2^{j-m-1}$. The budgets grow geometrically in the stage index and sum to $O(\log(1/\delta)(1/e+w/e^2)/a_T^2)$. For the lower bound fix one cap blur of width $w$ and one preparation, and choose targets $3e$ apart. Under both hypotheses the law of a pilot sample at any specified query is identical. An adaptive transcript with total budget $N$ can thus be simulated from $N$ presampled target observations and separate randomness for all pilot responses. The two-point affinity bound for the target observations gives the lower budget, since the two error balls are disjoint and the cap-blurred squared Hellinger distance is $O(a_T^2\min(e,e^2/w))$.

## Exact line readouts across retained-zero cutoffs

The first-order cancellation for an unoriented axis leaves a smaller exact signal across cutoffs. Use the exact six-bit conditional offset law of the same preparation. At phase $\theta$ the bits are independent with sign means $\kappa\cos\theta_j$, where $\kappa=2/\pi$. Let $Q_\theta$ be this product law and $P_T$ its average over positive zero ordinates through $T$, counted with multiplicity. With RH as input, the fixed-base Landau sum and Weyl criterion give joint equidistribution of the six prime phases on the torus. [Exact offset law and phase equidistribution](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport)

Let $E$ average an address vector with its complement and let $u$ be the uniform address law. The line readout lifts to the even sphere density with cell values $64EP_T$. For every threshold $T_0$, the vectors $EP_T-u$ with $T>T_0$ span the 31-dimensional centered even address space. Indeed, the jumps of $N(T)(EP_T-u)$ are positive multiplicities times the vectors $EQ_{\theta_\gamma}-u$. The span of the late cutoff vectors contains the jumps and, because it is finite dimensional and the phase tail is dense, it contains $EQ_\theta-u$ for every phase. At the 64 sign vertices of the product law, $Q_\theta=M_\kappa\delta_s$, with $M_\kappa$ the tensor product of the one-bit symmetric channels of eigenvalues $1,\kappa$. This invertible operator fixes $u$ and commutes with complement. The vectors $A_s=(\delta_s+\delta_{63-s})/2$ span the even space. Their centered images $M_\kappa A_s-u$ span the centered space.

The stabilizer of a cell pair $C_s\cup(-C_s)$ consists of the identity and one half-turn. A preserving rotation permutes its two open connected components, whose closures have positive separation. If it fixes the components, the single-cell stabilizer argument gives the identity. If it exchanges them, the nonzero-height boundary circle of unique absolute plane distance forces the oriented height axis to reverse. The rotation is a half-turn about a horizontal axis. If the cell's central azimuth is $\alpha$, the axis has azimuth $\alpha+\pi/2$ modulo $\pi$, since its azimuthal action is reflection and must send the cell sector to its opposite. This half-turn indeed exchanges the two cells. Different azimuths modulo $\pi$ give different nontrivial stabilizers, so the whole pair menu has trivial common stabilizer. For rotations at distance $d$, the maximum total variation over the pair laws is comparable to $d$. Near the identity the components are separated and the single-cell symmetric-difference lower bound applies. Away from the identity the maximum is continuous and positive on a compact set. The boundary-tube estimate gives the uniform upper bound.

Choose at most 31 cutoffs above $T_0$ whose even departures form a basis. If the line output laws at two rotations agree at all these cutoffs, their contrast operator vanishes on every centered even vector and on $u$. Hence it vanishes on every pair law and the two rotations coincide. For this fixed cutoff menu, the sum of the output total variation distances is comparable to $d$, with a constant depending on the menu. The lower estimate follows by expressing each $A_s-u$ in the basis and applying the triangle inequality. The area bound on each moved boundary gives the upper estimate.

There is also an angle-dependent late-cutoff lower bound. Let $\mathcal L$ be the difference of the two projective output maps on address laws. Some pair law has $\|\mathcal L A_s\|_{\mathrm{TV}}\ge cd$, where this norm on differences is half the total variation mass. The product inverse has $\ell^1$ operator norm $\kappa^{-6}$. Expressing $M_\kappa^{-1}A_s$ in the pair laws gives coefficients with absolute sum at most $\kappa^{-6}$, so some sign vertex has $\|\mathcal L M_\kappa A_t\|_{\mathrm{TV}}\ge c\kappa^6d$. The tail visits phases arbitrarily close to this vertex, giving single-ordinate contrasts bounded below by a fixed multiple of $d$. At each such ordinate, the jump of $N(T)\mathcal L EP_T$ is at least this large, since the multiplicity is at least one. The triangle inequality on the two sides of the jump yields
$$
\limsup_{T\to\infty}N(T)\operatorname{TV}(\operatorname{line}_{T,R},\operatorname{line}_{T,S})\gtrsim d.
$$
At an individual cutoff the upper bound remains $O(e_Td)$. Thus the exact cutoff ensemble recovers the return information through the even terms of the preparation.

### Two cutoffs bracketing one ordinate

Two suitable cutoffs already suffice with exact laws and zero counts. Choose a phase whose sign means are $t_j=\tanh(2^jb)$ for $j=0,\ldots,5$ and $b=1/64$. This is possible since $\tanh(1/2)<\kappa$. The even density at that phase is
$$
64EQ_\theta(s)=
  \left(\prod_j\operatorname{sech}(2^jb)\right)
  \cosh\!\left(b\sum_j2^j\sigma_j(s)\right).
$$
Indeed $1+\sigma t=\sqrt{1-t^2}\exp(\sigma\operatorname{arctanh}t)$, and complement reverses the sign in the exponential. The signed sums are the odd integers from $-63$ to $63$. Their 32 absolute values distinguish all antipodal pairs. Adjacent even density levels differ by at least $4b^2\prod_j\operatorname{sech}(2^jb)$ by the hyperbolic cosine difference formula. A fixed neighborhood of this phase retains at least half that gap, and the zero phases visit it at arbitrarily late ordinates.

For an ordinate $\gamma$ in this neighborhood, write $T_-,T_+$ for two cutoffs just below and at it, with no intervening distinct ordinate. Let $N_\pm=N(T_\pm)$ and $m_\gamma=N_+-N_-$. Then $N_+\operatorname{line}_{T_+,R}-N_-\operatorname{line}_{T_-,R}$ equals $m_\gamma$ times the single-ordinate line law at $R$. The single-ordinate density changes by at least the uniform gap where the pair label changes. The maximal pair symmetric difference has area at least $cd(R,S)$ by the preceding geometry. Thus for all rotations simultaneously,
$$
N_+\operatorname{TV}(\operatorname{line}_{T_+,R},\operatorname{line}_{T_+,S})
+N_-\operatorname{TV}(\operatorname{line}_{T_-,R},\operatorname{line}_{T_-,S})
\ \gtrsim\ m_\gamma d(R,S).
$$
This gives a uniform lower bound for the two-cutoff menu at the scale of its measured jump.

For an explicit menu, cutoffs $4597.82$ and $4597.83$ bracket the $4096$th zero ordinate. Ball arithmetic encloses that ordinate and its two neighbors on the required sides of the cutoffs and verifies that the 32 folded density levels of that ordinate differ by more than $1/500$.

At these concrete cutoffs each cumulative folded law also identifies the rotation on its own. Summing the enclosed contributions of the first $4095$ and $4096$ zeros gives pair-level gaps greater than $3.7\cdot10^{-6}$ and $1.6\cdot10^{-6}$, respectively. Thus an equality of either observed law forces preservation of every cell pair and hence the identity relative rotation.

## Directional resolution of the calibrated line readout

Use the two calibrated cutoffs above and draw $N$ independent unoriented directions at each cutoff. For candidate returns $R,S$, let $H_i^2$ be the single-sample squared Hellinger distance at cutoff $i$, with $H^2=1-\operatorname{affinity}$. Each error at most $\delta<1/4$ requires and suffices for $N$ of order $\log(1/\delta)/(H_-^2+H_+^2)$. Indeed the affinity of the entire experiment is $[(1-H_-^2)(1-H_+^2)]^N$. The likelihood-ratio upper bound and the Cauchy–Schwarz converse give this order, since the exact product model bounds each cell density between $(1-\kappa)^6$ and $(1+\kappa)^6$.

Let $d$ and $v$ be the principal angle and its unit axis for $S^{-1}R$. Lift each projective law to its even density on the sphere, which preserves affinity. For each geometric edge $e$ of the 64-cell grid, let $n_e(x)$ denote its sphere conormal and $J_{i,e}$ the difference of the two root densities at cutoff $i$. Write $M$ for the largest root-density difference between any two cells at either cutoff. Uniformly in the unit axis,
$$
H_-^2+H_+^2=d\,[A_-(v)+A_+(v)]+O(d^2M^2),\qquad
A_i(v)=\frac{1}{8\pi}\sum_e J_{i,e}^2\int_e |(v\times x)\cdot n_e(x)|\,ds.
$$
Count each edge once. Removing balls of radius $Cd$ at the finitely many vertices costs $O(d^2M^2)$. Outside them a changed cell crosses one edge, since the incident edge angles have a fixed positive lower bound. Its rotated normal graph has displacement $d(v\times x)\cdot n_e(x)+O(d^2)$. The absolute width of this strip and its area Jacobian give the stated integral, including where the first-order speed vanishes. The identity $H^2=\frac12\int(\sqrt f-\sqrt g)^2d\mu$ with $d\mu=dA/(4\pi)$ gives the normalization.

Writing $m=N_+-N_-$ for the isolated ordinate's multiplicity, the weighted total variation bound above and the $O(d)$ area of changed cells imply
$$
c\,\frac{m^2}{N_-^2+N_+^2}\,d\ \le\ H_-^2+H_+^2
\ \le\ C(e_{T_-}^2+e_{T_+}^2)d.
$$
For the lower bound use $\operatorname{TV}_i\le C\sqrt{dH_i^2}$ and then weighted Cauchy–Schwarz. The upper bound uses the even residuals. For this fixed cutoff pair, the sum of the two single-cutoff sign scores has mean gap of order $d$, variance $O(d)$, and off-candidate bias bounded by a constant times the angular perturbation. The rotation-net proof therefore gives optimal worst-case mean angle error of order $1/N$ for large $N$, with constants depending on the menu.

### Computed slopes for the common-clock axes

Use $x=u_1$, $y=u_2$, and $z=u_1\times u_2$ in the registered frame. Give the southern bands from bottom to equator indices $i=0,\ldots,3$ and the azimuth sectors from $j\pi/4$ to $(j+1)\pi/4$ indices $j=0,\ldots,7$. Assign address $8i+j$ there and the complementary address at the antipodal cell. This fixes one calibration for the following numbers.

On a latitude edge of height $h$, its normal-speed integral is $\sqrt{1-h^2}\int |v_x\sin\phi-v_y\cos\phi|\,d\phi$ over the sector. On a meridian of azimuth $\phi$, it is $\int |v_z\cos\lambda-(v_x\cos\phi+v_y\sin\phi)\sin\lambda|\,d\lambda$ over the latitude band. For coordinate axes the zeros of these integrands occur at the given sector or equator boundaries, so each coefficient uses elementary integrals. Enclosing the cumulative cell densities in ball arithmetic gives the following rounded values in units of $10^{-6}$.

| Cutoff | $A(x)$ | $A(y)$ | $A(z)$ | Mean over axes |
|---|---:|---:|---:|---:|
| $4597.82$ | $1.474333$ | $1.441593$ | $0.628343$ | $1.279059$ |
| $4597.83$ | $1.514333$ | $1.439210$ | $0.644971$ | $1.294976$ |
| Sum | $2.988666$ | $2.880803$ | $1.273314$ | $2.574036$ |

The ordering is certified by the interval endpoints. For a one-active-pair and a two-active-pair return with equal small active angles $\theta$, the relative axis tends to that of the added pair and the angle is $\theta$. The two opposite orders have relative angle $\theta^2+O(\theta^4)$ and axis tending to $z$ up to sign. The horizontal and normal entries thus give the respective leading coefficients in $\theta$ and $\theta^2$.

### Registration and worst-axis sensitivity

Rotate the prepared direction by a known frame $F$ before applying the same return and record $F$ with the output. Conditional sensitivities use the relative axis $F^{-1}v$. The joint squared Hellinger distance is their average, since $F$ has the same law in both settings. Its average over $v$ is independent of the distribution of $F$. Haar registration attains this average for every $v$ and maximizes the worst-axis distance for each fixed angle and cutoff. Its slope is $\overline A_i=\frac1{16\pi}\sum_e J_{i,e}^2\,\operatorname{length}(e)$ because the mean absolute projection of a uniform axis onto a fixed unit vector is $1/2$. When recording both the chosen cutoff and the frame, the best local worst-axis slope per observation is the larger single-cutoff mean, attained here at $4597.83$. When the Haar frame is omitted from the record, the prepared directions average to the uniform sphere law and all returns give the same line law.

The 24 orientation-preserving signed coordinate permutations provide a finite recorded frame menu with worst-axis slope at least $2/3$ of the Haar slope. For a uniform permutation frame $F$ the second moment of $v\cdot Fn$ is $1/3$ for unit $v,n$. Its mean absolute value is at least $1/3$ and at most $1/\sqrt3$. No finite recorded frame menu with a nonzero jump has an exactly isotropic slope in this grid. All vectors $x\times n_e(x)$ along an edge lie in a single plane. At a unit axis perpendicular to that plane, a transverse perturbation yields a nonzero symmetric first-order difference from its absolute-projection integral. All other edge contributions are convex in the axis vector, so their symmetric differences are nonnegative. A positive multiple of the Euclidean norm is differentiable at this axis and cannot have that first-order difference.

## Poisson limit at the angular resolution scale

Fix a calibrated finite menu of positive folded cell densities and take $n$ independent line observations per cutoff. Center at a known return and use local rotations $\exp([u]_\times/n)$ with $\|u\|\le K$, where $[u]_\times x=u\times x$. For each edge $e$ orient its conormal $n_e(s)$ from the minus cell to the plus cell and put $h_e(u,s)=(u\times x_e(s))\cdot n_e(s)$. Write $c_{i,e}^\pm$ for the adjacent density levels at cutoff $i$. For any fixed $B>K+1$, the experiment can be converted in both directions with uniform total variation error $O_K(1/n)$ to independent Poisson processes on the edge strips $e\times[-B,B]$ for each cutoff and edge. Their intensities relative to arclength and scaled normal distance $ds\,dt$ are
$$
\lambda_{i,e}^{u}(s,t)
=\frac{c_{i,e}^-\mathbf 1_{t<h_e(u,s)}+
        c_{i,e}^+\mathbf 1_{t>h_e(u,s)}}{4\pi}.
$$
The constants can depend on the calibration menu and grid.

To obtain the processes, assign independent fair antipodal signs to the line observations. This gives the even sphere laws and can be reversed by projecting back. In the normal coordinate at distance $t/n$ retain strips of width $B/n$, trimming $C/n$ from each arc end for a sufficiently large fixed $C$. The strips are disjoint because the incident angles at vertices, including the poles, have a fixed positive minimum. A cell change outside the strips lies in vertex neighborhoods of total area $O_K(n^{-2})$. In the retained strips the rotated edge height is $h_e(u,s)/n+O_K(n^{-2})$ by the smooth normal graph formula.

Keep the strip observations with their rescaled positions and edge labels. Given their count and positions, the discarded observations are independent draws from the complement with random interleaving in the original sample order. The conditional law on the complement differs from its baseline law in total variation by $O_K(n^{-2})$, since the density difference is confined to the vertex neighborhoods and the complement has mass $1-O_K(n^{-1})$. Reconstructing with this baseline costs $O_K(n^{-1})$ for the full sample. For each cutoff the retained count is binomial with success probability $O_K(1/n)$. Replacing it by a Poisson count of the same mean while preserving its conditional position law costs $O_K(1/n)$. The resulting intensity differs from the displayed intensity in $L^1$ by $O_K(1/n)$. The trim removes arclength $O_K(1/n)$, the area Jacobian is $1+O_K(1/n)$ after rescaling, and each threshold error in scaled distance is $O_K(1/n)$. Coupling on the common intensity gives the same order in total variation for the Poisson processes. In the reverse map, use a fixed output if there are more than $n$ points at a cutoff or a point lies in a trimmed portion. These events are already included in the coupling error.

For parameters $u,w$ the Poisson log likelihood is the sum of pointwise log intensity ratios. The total-intensity difference vanishes at each cutoff. Its integral is proportional to $\sum_e(c_{i,e}^--c_{i,e}^+)\int_e h_e(u-w,s)\,ds$, the cell-density-weighted outward flux of a divergence-free rotation field. The resulting likelihood has a compound-Poisson law for two fixed parameters. Its affinity is
$$
\exp\!\left[-\sum_i A_i(u-w)\right],
$$
where $A_i$ is extended homogeneously from axes. The negative log affinity of Poisson intensities is half the integral of their squared root difference. On each arc this difference occupies the strip between the two thresholds, of width $|h_e(u-w,s)|$. This recovers the directional Hellinger coefficient and gives a nondegenerate local experiment on the $1/n$ angle scale. Applying it to the common-clock words gives finite nontrivial separation when $n\theta$ tends to a positive finite constant for the one-pair versus two-pair comparison, and when $n\theta^2$ does so for the two opposite orders.

## Heat blur and the transition to Gaussian angular readings

Fix the same calibrated cutoff densities and apply spherical heat blur of time $h^2$, using the generator $\Delta$. At each cutoff take $n$ independent readings and let $h\to0$. Near an edge between values $c_{i,e}^\pm$, the profile at signed normal height $ht$ is
$$
q_{i,e}(t)=c_{i,e}^-+(c_{i,e}^+-c_{i,e}^-)\Phi(t/\sqrt2),
$$
where $\Phi$ is the standard normal distribution function. Write $L_{i,e}=\sqrt{q_{i,e}}$ and $g_e(v,s)=(v\times x_e(s))\cdot n_e(s)$. If the relative angle satisfies $d/h\to r\in(0,\infty)$, the sum of the single-cutoff Hellinger squares is
$$
\frac{h}{8\pi}\sum_{i,e}\int_e\int_{\mathbb R}
     [L_{i,e}(t-rg_e(v,s))-L_{i,e}(t)]^2\,dt\,ds+o(h).
$$
The expansion is uniform on bounded $d/h$ intervals with the expression evaluated at $r=d/h$, and uniform in the axis $v$. The small-time heat kernel on the sphere tends on the $h$ scale to the planar Gaussian of covariance $2I$. Away from vertices the two cells tend to half-planes, giving the displayed profile. The rotated boundary has normal shift $dg_e(v,s)+O(d^2)$. The Gaussian upper bound controls the tails because the unblurred contrast is supported in a width-$d$ boundary tube. Removing arcs of length $\varepsilon$ at the vertices costs $O(\varepsilon h+h^2)$ within any fixed rescaled normal window. In the remaining strips the area element is $h(1+O(h))\,dt\,ds$, divided by $4\pi$ for normalized area. Taking the window large and then $\varepsilon$ small gives the integral. When $h/d\to0$ and $d\to0$, the unblurred coefficient $d\sum_i A_i(v)$ is recovered, since the heat perturbation of each root density is $O(\sqrt h)$ in $L^2$.

If $nh\to\rho\in(0,\infty)$, use rotations $\exp([u]_\times/n)$ with $u$ bounded. The limit is the independent Poisson experiment on each edge times $\mathbb R$, with intensity $q_{i,e}((t-g_e(u,s))/\rho)/(4\pi)$ relative to $ds\,dt$. To see the two-way comparison, first restrict to $|t|\le B$ in the $1/n$ normal coordinate. The retained probabilities are $O(B/n)$, so the binomial-to-Poisson error is $O(B^2/n)$. The profile approximation gives convergence in $L^1$ of the intensities there. For the complement, reconstruct the unobserved samples from the baseline conditional law. The total contrast neglected in the vertex patches is $O_B(1/n)$ after multiplying by $n$. The Gaussian tube tail beyond $B/n$ makes the remaining reconstruction error tend to zero uniformly in bounded $u$ as $B\to\infty$. The same bound permits attaching baseline Poisson points outside $|t|\le B$. The total intensity on the full strip is infinite, and the difference of intensities is integrable. Its integral is zero after summing the edge fluxes at each cutoff, as in the unblurred proof. If $nh\to0$, the sample TV error of replacing the heat-blurred law by the unblurred law is $O(nh)$ and the step-intensity Poisson limit applies.

If $d/h\to0$, the sum of the one-observation Hellinger squares instead equals $(d^2/h)[B(v,v)+o(1)]$, where the bilinear form is
$$
B(u,v)=\frac1{8\pi}\sum_{i,e}
\left(\int_e g_e(u,s)g_e(v,s)\,ds\right)
\left(\int_{\mathbb R} L_{i,e}'(t)^2\,dt\right).
$$
The rotation generator $X_v$ applied to the step density is a signed arc measure with density given by the jump times the normal speed, up to sign. Heating that measure and integrating the tangential Gaussian gives $hX_vp_{i,h}(s,ht)\to\pm(c_{i,e}^+-c_{i,e}^-)g_e(v,s)\Phi'(t/\sqrt2)/\sqrt2$. Gaussian bounds on the heated arc measure justify its squared integral and give $\|X_vp_{i,h}\|_\infty=O(h^{-1})$, $\|X_vp_{i,h}\|_2=O(h^{-1/2})$. A first spatial derivative of its heat kernel also gives $\|X_v^2p_{i,h}\|_2=O(h^{-3/2})$. The same last bound holds for the square root by positivity and the product estimate for the square of the first derivative. Thus the rotation Taylor remainder of the root density in $L^2$ is $O(d^2h^{-3/2})$, smaller than the leading scale $d/\sqrt h$. The profile derivative gives the displayed form, which is positive definite at the certified cutoffs.

When $nh\to\infty$, use angular perturbation $\exp([u]_\times\sqrt{h/n})$. Under the baseline, the log likelihoods for any finite set of local parameters converge to $Z(u)-I(u,u)/2$, where $Z$ is centered Gaussian with covariance $I(u,v)=8B(u,v)$. The centered rotation score is bounded by $O(1/\sqrt{nh})$ per observation, and its aggregate covariance converges to $8B$ by the root-density formula. The second-derivative bound makes the centered difference between the true relative density contrast and the score negligible in the sum of $n$ observations. The squared relative contrasts have sum converging in probability to $I(u,u)$ by the same sup bound. The cubic log remainder tends to zero, proving the likelihood limit by the triangular-array central limit theorem. The resolved scale is therefore $1/n$ when $nh$ is bounded and $\sqrt{h/n}$ when it diverges. In the two common-clock comparisons these scales apply to the relative angles of order $\theta$ and $\theta^2$, respectively.
