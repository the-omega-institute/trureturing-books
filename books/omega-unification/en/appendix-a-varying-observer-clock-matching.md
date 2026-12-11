# Varying Observers, Exact Clock Matching, and Prime Resolution

## Exact scalar-prefix equivalence with a varying observer {#ou-induced-free-observer-scalar}

`MODEL / ARGUED` Suppose a short two-leg actual geodesic route has a genuine turn, with the angle of the unit tangents bounded away from zero and $\pi$. Its closed-prefix return has zero principal rotation angle on the first leg and strictly increasing principal angle on the second. Indeed, parameterize the pair by $Q=\exp_p(au)$ followed by $Q(s)=\exp_Q(sP_{p\to Q}v)$, where $P_{p\to Q}$ is radial parallel transport. For an invertible curvature operator, the smooth principal skew logarithm of the closed return factors as
$$
 \log H(a,s)=asK(a,s),\qquad K(0,0)=\pm\tfrac12R_p(u,v),
$$
because it vanishes on both coordinate axes and the leading radial connection integral is the curvature of the small triangle. In the skew norm measuring the principal angle, $\|K\|$ stays uniformly positive and $\partial_s(as\|K\|)=a(\|K\|+s\partial_s\|K\|)>0$ for sufficiently small lengths.

Two continuous small-angle prefix profiles, each with a positive initial interval of zero and strictly increasing angle thereafter, can be made exactly equal in angle by an increasing homeomorphism of their traversal times if their terminal angles coincide. Map the two zero intervals monotonically and use the inverse of the two increasing angle functions thereafter. When the unit rotation axes are continuous on the nonzero intervals and have right limits at the first turns, there is a continuous family of proper observer rotations carrying one registered axis to the other. Indeed continuously lift the two axis curves to orthonormal frames, use the rotation between those frames and extend it constantly across the zero interval. A rotation prescribed at the terminal time that carries the terminal axes to each other can be attained by an additional continuous roll about the target axis. This realizes pointwise conjugacy of the complete returns. It allows a general varying observer in the common tangent space, rather than requiring one fixed observer or preserving the endpoint direction at every intermediate event.

The round orthonormal-frame triple has this strictly increasing scalar profile exactly. Use the normal notation in the previous theorem and let $x$ be the partial last normal angle. Its two fan triangle axes are perpendicular, the first along $W$ and the second along the cross product of the middle vertex projection at the start with $W$. The right-triangle fan formula gives rotation half-angle tangents $\tan(a/2)\tan(b/2)$ and
$$
 \frac{\sqrt{1-H^2}}{1+H}\tan(x/2),\qquad H=\cos a\cos b.
$$
The scalar part of their Spin product is the product of the two positive scalar parts, so it decreases strictly for $x>0$. The first fan's angle also increases strictly over the middle leg. [Round transport identities](appendix-a-arc-body-transport.md). This yields the stated scalar-prefix equivalence for a round pair with the same terminal rotation angle when that scalar equality is available.

### Monotonicity and exact varying-observer equivalence on the matched induced singular branch

Return to the actual induced branch with normal angles $a=\epsilon^2 A_*(\epsilon)$, $b=\epsilon^3 B_*(\epsilon)$ and $c=\epsilon$. The common terminal rotation angle is already exactly equal. The two-leg scalar profile increases strictly by the local pair argument. We show the same on the three-leg actual profile, including immediately after the second turn where the leading round scalar derivative vanishes.

Use the original normal frame $N_1,V,E_2,E_3$, with $N_0=\cos a N_1-\sin a V$, $N_2=\cos b N_1+\sin b E_2$, $N_3=\cos c N_2+\sin c E_3$. The meridian axis is $K=uV+vE_3$, and $J=-vV+uE_3$ with $u=\cos\alpha,v=\sin\alpha$. The two constants $c_1=1/(2D)$ and $c_2=1/(2f(0))$ are those of the waist Christoffel difference. Parameterize progress of the last actual geodesic by $s\in[0,c]$ proportional to its affine parameter. At the middle vertex its initial normal velocity lies in the plane spanned by $V,E_3$, because the induced meridian section is spanned by $K,N_2,E_3$. The initial normal velocity with respect to $s$ has the form $(1+O(c^2))E_3+\kappa V$ in the $s$ parameter, with
$$
 \kappa=-\frac{uv(c_1u^2-2c_2v^2)}6 c^2+O(c^3)=-4g_0c^2+o(c^2),
 \qquad g_0=\frac{u_0v_0(c_1u_0^2-2c_2v_0^2)}{24}>0.
$$
For the coefficient, center the latitude and angular chart at the middle waist vertex. The leading scaled round segment has displacement $vK+uJ$. The scaled physical-minus-round position solves the same Dirichlet equation as in the previous intrinsic comparison, now with forcing $z''(t)=tv(c_1u^2K+2c_2vuJ)$. Its initial derivative is $-v(c_1u^2K+2c_2vuJ)/6$. Multiplying by $c^2$ for the $s$-velocity and projecting onto $V$ gives the formula. The limiting branch has $\alpha\to\alpha_0$ and $B_0=2g_0$.

Let $h(s)$ denote the imaginary vector of the positive-scalar Spin return at the end of the first two actual segments and the partial last segment. For comparison, replace the closed prefix by the round fan through the same four normals, including the actual current endpoint. At $s=0$ its first triangular lift has imaginary axis $E_3$ in the oriented start frame $\widetilde V=\sin a N_1+\cos a V,E_2,E_3$. The middle projection there is $\cos b\sin a\,\widetilde V+\sin b E_2$. The derivative of the second fan's imaginary vector at $s=0$ has component along $E_3$ equal to
$$
 -\frac{\kappa\sin b\cos a}{2(1+\cos a\cos b)}.
$$
This follows by crossing the middle projection with the projected initial velocity and dividing by the triangle denominator at its collapsed endpoint. On composing the two fan lifts, the cross-product term is perpendicular to the first axis, so the derivative of the norm of the round imaginary vector is this component multiplied by the positive scalar of the first triangle. It equals $g_0bc^2+o(bc^2)$.

The actual-versus-round closed-prefix Spin difference is a smooth function of the marked normal vertices and vanishes to fourth order near their common waist point by the same connection integral estimate as in the preceding induced matching proof. Its derivative in the current endpoint is therefore third order. At middle completion all vertices are $O(a+b)=O(\epsilon^2)$ from that waist point, and the $s$-velocity is bounded, so the difference of the two imaginary vector derivatives is $O(a^3)=O(\epsilon^6)$. At that completion the difference of the imaginary vectors also vanishes at $b=0$, since both returns then backtrack. Smooth division in $b$ improves the fourth-order bound to $O(b(a+b)^3)$. The first round imaginary magnitude is asymptotic to $ab/4$, so its unit axis differs from the actual one by $O(a^2)$. The round imaginary derivative is $O(a+b)$, and the resulting additional error in its projection onto the actual axis is $O(a^3)$. Consequently
$$
 \left.\frac{d}{ds}|h(s)|\right|_{s=0+}=g_0 B_0\epsilon^5+o(\epsilon^5)>0.
$$
This sign addresses the immediate neighborhood of the turn, where samples at fixed positive fraction cannot decide monotonicity.

For the remaining third-leg interval, the geodesic flow in the $s$ parameter is smooth jointly in $(a,b,c,s,\alpha)$ near zero: its full-leg initial velocity divided by $c$ has a smooth extension to $c=0$. All prefix transports through this interpreted partial endpoint are likewise smooth. At $a=b=0$ the prefix and its radial return backtrack, so $h_s,h_{ss}$ vanish identically in $(c,s,\alpha)$ there. Smooth division gives $h_s,h_{ss}=O(a+b)$ uniformly for $0\le s\le c$. At the coincident base the mixed derivative in $a,s$ of the imaginary vector is the round triangular area coefficient $V\times E_3/4$ in the oriented frame. This follows from the fourth-order actual/round difference and the spherical fan numerator. Since $b/a\to0$, it follows uniformly that $h_s/a\to V\times E_3/4$. Moreover $h(0)=O(ab)$, so $h=O(ab+(a+b)c)$. Consequently
$$
 \frac{d^2}{ds^2}|h|^2=2|h_s|^2+2h\cdot h_{ss}>0
$$
throughout the last leg for sufficiently small positive $\epsilon$. Together with the strictly positive initial derivative of $|h|$, this proves strict increase there. The two-leg initial part of the triple has strict increase throughout its middle leg by the same local pair argument. All the angles are small, so $2\arcsin|h|$ is the increasing principal rotation angle. Its axis has a right limit at the first turn by the smooth pair factorization.

Thus the actual singular matched pair and triple admit exact full-prefix conjugacy when the proper observer rotation is allowed to vary continuously in the whole tangent rotation group and time is registered by the scalar angle. At the terminal event the observer can be chosen to be the previously computed endpoint-fixed matching rotation. The shared physical length, proper time at common speed, signed endpoints and terminal normal reset of the original routes are retained. The new registration is defined by the angle and does not impose equality of intermediate reset or proper-time readings. The fixed-observer obstruction and the earlier endpoint-fixed pointwise obstruction show which marked information is needed to distinguish the paths. In the direct induced-geodesic shooting replay at $\epsilon=0.08,0.03$, the return skew magnitude increased at every sampled last-leg progress from $s/c=10^{-6}$ to $1$, consistent with the analytic sign and convexity argument.

### Sharp unavoidable tilt of the varying observer {#ou-induced-free-observer-tilt}

Let $n$ be the common oriented endpoint chord direction in the initial normal tangent space, and let $k_2(t),k_3(t)$ be the oriented unit axes of the two exactly angle-registered nonzero prefix rotations. Their scalar-angle registration is unique on the nonzero intervals. The infimum over all continuous exact observer conjugations, with the endpoint-fixed terminal roll prescribed, of the largest tilt of $n$ is
$$
 D_* = \sup_t\big|\angle(n,k_2(t))-\angle(n,k_3(t))\big|=\frac\pi2+O(\epsilon).
$$
For the finite-scale equality, write $\theta_i=\angle(n,k_i)$. Every observer rotation $R$ mapping $k_2$ to $k_3$ has $\angle(Rn,k_3)=\theta_2$. The spherical triangle inequality gives $\angle(n,Rn)\ge|\theta_2-\theta_3|$. For the reverse bound with continuity, the singular pair's axis remains uniformly transverse to $n$ as proved below. Choose a nearby unit $n'$ within any angular tolerance $\eta>0$ of $n$ avoiding both signs of the triple axis image, including its first-turn right limit. This is possible because the triple axis as a function of its original geodesic progress is piecewise analytic, including the first-turn extension by its smooth nonzero leading factor, and the image of such a curve has sphere area zero. Near the terminal event the triple axis is transverse to $n$, so interpolate $n'$ to $n$ within this tolerance there. The oriented frame built from $k_2$ and the normalized projection of $n$ onto $k_2^\perp$ is continuous. Map this frame to the one built from $k_3$ and the projection of the varying $n'$ onto $k_3^\perp$. The resulting continuous $R$ satisfies $\angle(n',Rn)=|\theta_2-\angle(n',k_3)|$, hence $\angle(n,Rn)\le|\theta_2-\theta_3|+2\eta$. At the terminal time $n'=n$ and the exact equality of the signed terminal axial components, together with equal rotation angles, gives $\theta_2=\theta_3$. The frame mapping is the endpoint-fixed terminal roll, which is unique because the axes are transverse. Extend it constantly over the zero interval at the initial turn. Letting $\eta$ tend to zero proves the exact infimum formula, including possible isolated polar crossings.

For the asymptotic value, the pair's imaginary vector divided by its first normal angle and the affine second-leg progress extends smoothly to zero progress. Its leading coefficient is the nonzero round area cross product of its limiting short bearing with $E_3$, divided by four. The branch parameters are analytic and $n=E_3+O(\epsilon)$, so the pair axis is perpendicular to $n$ up to $O(\epsilon)$ uniformly throughout the nonzero profile. At the triple middle-completion event its first triangular Spin axis tends to $E_3$, with error $O(\epsilon)$ by the short-prefix comparison. Thus at that registered event the absolute difference of the axis angles to $n$ is at least $\pi/2-O(\epsilon)$. At every time the pair angle is $\pi/2+O(\epsilon)$ while the triple angle lies between zero and $\pi$, giving the matching upper bound. Exact matching of the full scalar prefix law therefore entails an observer tilt approaching a right angle even as the physical routes shrink to the waist point.

### Sharp reset-clock cost of exact angle registration {#ou-induced-free-observer-reset}

On the same actual singular branch, write $a=\epsilon^2A_*(\epsilon)$, $b=\epsilon^3B_*(\epsilon)$ and $c=\epsilon$ for the triple normal angles. Let $x$ be the normal angle from the beginning of its last leg to the current actual normal, and $\lambda=x/\epsilon$. At this event write $C$ for the triple's cumulative normal reset and $C_{\rm match}$ for the cumulative pair reset at its unique equal-angle prefix. Then, uniformly in $0\le\lambda\le1$,
$$
 C_{\rm match}-C=\frac{B_0^2}{2A_0^2}\lambda^2(1-\lambda^2)\epsilon^4+o(\epsilon^4).
$$
The preceding proof gives exact scalar equivalence with a varying observer, and strict increase makes the nonzero angle registration unique. The minimum possible supremum of absolute reset lag among such exact conjugations is therefore
$$
 \boxed{\displaystyle \frac{B_0^2}{8A_0^2}\epsilon^4+o(\epsilon^4)=\frac{\delta_0}{2}\epsilon^4+o(\epsilon^4).}
$$
The leading maximum is at $\lambda=1/\sqrt2$. This has order $\epsilon^4$, whereas the entire middle reset has order $\epsilon^6$.

To prove the profile, first compare the actual skew vector norms $S_2,S_3$ of the two closed-prefix rotations at the same reset $C$. Since the pair's first normal angle equals $a$, its long partial angle $y$ satisfies $\cos y=\cos b\cos x$. In the ideal right round model, let $G_R(a,b,x)$ be the pair minus triple squared skew norm gap for these angles. The squared round triangle norms and the orthogonal fan product for the triple are smooth and even separately in $b,x$. The gap vanishes at $b=0$ and at $x=0$, where the compared round routes reduce to right triangles with identical legs. Hence $G_R$ factors as $b^2x^2$ times a smooth function. At $a=b=x=0$ its coefficient is $-1/4$, as is seen by taking $a=0$ and using the leading right-triangle skew magnitude $bx/2$. Consequently $G_R/\epsilon^8\to-B_0^2\lambda^2/4$ uniformly.

The actual current endpoints need not lie on the corresponding full round geodesics. The boundary and first-derivative estimates give a direction error $O(\epsilon^2)$ for their normal bearings at the beginning of the long legs, uniformly in progress, while their partial normal angles $x,y$ are exact. In a round fan triangle with adjacent lengths $L,t$ and angle differing from a right angle by $O(\epsilon^2)$, the numerator of the half-angle tangent contains $\sin L\sin t$ times a factor $1+O(\epsilon^4)$. The denominator differs from $(1+\cos L)(1+\cos t)$ by $O(Lt\epsilon^2)$. For the pair take $L=a,t=y$, and for the triple's second fan take $L=\arccos(\cos a\cos b),t=x$. Hence the induced displacement of the round fan endpoint changes its squared skew norm by $O(\epsilon^{10})$ in the macro regime. For the triple the first fan is unchanged and its axis acquires dot product $O(\epsilon^2)$ with the second fan axis. The extra cross contribution in the scalar part of their Spin product is $O(ab(a+b)x\epsilon^2)=O(\epsilon^{10})$. Thus the round squared norm gap for the fans through the actual current endpoints has the same order-eight coefficient.

We next compare actual and round skew vectors. The actual-minus-round skew vector $E$ is a smooth function of the marked normal vertices, with Taylor terms of degrees below four vanishing in coordinates centered at the common limiting waist. For a triangular return $E(P,P,R)=0$, and for the triple it vanishes if both intermediate vertices collapse to $P$. Use the fundamental theorem of calculus to divide by the differences of the short vertices from $P$. For example, for the pair the result is the short displacement contracted against the integral of the derivative of $E$ along the interpolation from $P$ to $Q$. The coefficients of this integral vanish to order three. At every fixed $\lambda>0$, uniformly on compact positive $\lambda$ intervals, scale the chart by $\epsilon$. The short vertices tend to the origin, and the last endpoint tends to $\lambda E_3$. The first short displacement divided by $a$ tends to the horizontal short bearing for the pair and to $V$ for the triple, with the extra middle displacement $b=o(a)$. By homogeneity of the surviving cubic Taylor terms the limits of the two actual-minus-round skew vectors divided by $a\epsilon^3$ are $\lambda^3$ times their respective terminal limit vectors. This argument accounts for the different pair and triple partial endpoints because their scaled positions have the same limiting long displacement, and the first short displacement has already been factored out before taking the limit. The round skew vectors divided by $a\epsilon$ likewise tend to $\lambda$ times their terminal leading vectors, by the corresponding quadratic area term. The physical correction to the squared norm gap, which is twice the respective round vector dotted with its correction plus the difference of squared corrections, therefore scales as $\lambda^4$ times its order-eight terminal coefficient. Since the exact terminal squared norm gap is zero, this coefficient is $B_0^2/4$, also equal to $A_0^2\delta_0$ by the original matching construction. We obtain
$$
 \frac{S_2^2-S_3^2}{\epsilon^8}\longrightarrow\frac{B_0^2}{4}(\lambda^4-\lambda^2).
$$
For uniformity down to $\lambda=0$, apply the earlier fixed terminal-roll exact-reset prefix operator bound $O(\epsilon^5)$. Taking the antisymmetric part bounds the difference of the registered skew vectors by the same order, while both norm magnitudes are $O(a x+b x+ab)=O(\epsilon^3\lambda+\epsilon^5)$. Their squared norm gap divided by $\epsilon^8$ is thus $O(\lambda+\epsilon^2)$. Together with the compact positive-$\lambda$ argument, this proves uniform convergence on the complete long interval.

Finally the squared pair skew norm as a function of its postjoin reset $r=-\log\cos y$ has derivative
$$
 \frac{dS_2^2}{dr}=\frac{a^2}{2}(1+o(1))
$$
uniformly including the onset by continuous extension. In the smooth signed partial normal angle $y$, its vector is $a y$ times a smooth function tending to a vector of norm $1/2$. This follows by smooth division of the two-leg return at both collapsed legs and the leading round area formula. The affine progress to signed-angle map extends smoothly through zero with nonzero derivative, so the differentiated formula follows by dividing $dS_2^2/dy$ by $\tan y$. For small rotations equality of principal angles is equivalent to equality of the squared skew norms. The mean-value theorem now turns the gap into the asserted uniform reset lag using $a^2\sim A_0^2\epsilon^4$. During the triple middle interval the norms are $O(ab)$, giving lag $O(b^2)=o(\epsilon^4)$, and the initial zero intervals can be exactly matched by reset. The supremum follows from the unique maximum of $\lambda^2(1-\lambda^2)$.

The actual induced-geodesic replay solves the equal-angle equation in the pair reset at each sampled triple progress. At $\lambda=1/\sqrt2$, the lag divided by $\epsilon^4$ is approximately $0.02454696$, $0.02429182$, and $0.02416912$ for $\epsilon=0.08,0.04,0.02$, approaching $\delta_0/2\approx0.0240496374$. The other six sampled fractions approach the same predicted profile. These numerical checks use the actual trajectories and their induced closing transports.

### Sharp physical-clock distortion and observer angular rate {#ou-induced-free-observer-proper-rate}

Retain the singular matched pair and triple with their same positive constant physical speed $v_{\rm phys}<c_{\rm light}$ and the ultrastatic proper-time law $d\tau=\nu\,d\ell/v_{\rm phys}$, where $\nu=\sqrt{1-v_{\rm phys}^2/c_{\rm light}^2}$ and $\ell$ is physical arclength. For brevity use the earlier waist radius $r$ and metric factors $A_1,B_1$. The exact scalar angle registration has a sharp physical-clock cost. Among all increasing registrations admitting exact moving-observer prefix conjugacy, the infimum of the maximum absolute proper-time mismatch is
$$
 \frac{\nu}{v_{\rm phys}}r A_0(A_1-1)\epsilon^2+O(\epsilon^3).
$$
In fact conjugacy must align the ends of the maximal initial identity plateaus. These are the first physical joins, whose arclength difference is $r A_0(A_1-1)\epsilon^2+O(\epsilon^3)$. This gives the lower bound, and already excludes conjugacy at the identical proper-time readings for every sufficiently small positive scale. For the upper bound choose exact reset equality during the zero plateaus and the exact scalar angle registration thereafter. We compare with the exact reset registration, whose maximum arclength difference has the same leading constant by the earlier physical-clock theorem.

At a triple long-leg point with angle $x=\lambda\epsilon$, let $y,y_*$ be the two pair partial long angles for reset equality and scalar-angle equality respectively. The preceding uniform boundary estimate and pair inverse derivative give $|\Delta C|\le C(\epsilon^4\lambda+\epsilon^6)$ in unit normal reset. Since $\tan t\ge t$ for the small positive angles, $|y_*-y|(y_*+y)\le2|\Delta C|$. Also $y\ge\max(x,b)$ by $\cos y=\cos b\cos x$, with $b\asymp\epsilon^3$. These bounds give $|y_*-y|=O(\epsilon^3)$ uniformly. In the triple middle interval both pair angles are $O(b)$ by the pair squared norm and scalar-increase estimates. The physical arclength derivatives with respect to the partial normal angles are bounded uniformly. Thus the difference in the arclength comparisons for the two registrations is $O(\epsilon^3)$ everywhere, proving sharpness. The common terminal proper time is retained, with the stated unavoidable discrepancy at intermediate readings.

We can quantify the inertial price of the freely varying observer as well. Use the physical parameter $\tau$ of the triple's original constant-speed schedule as the common comparison variable, and compose the pair profile with the unique nonzero equal-angle registration. Let $R(\tau)$ be a piecewise differentiable continuous proper observer rotation and let $[\omega]_\times=R'R^{-1}$ be its angular velocity in the common tangent frame. Prescribe the endpoint-fixed terminal roll. Then the optimal peak angular speed has the sharp law
$$
 \boxed{\displaystyle \inf_R\operatorname*{ess\,sup}_\tau |\omega(\tau)|
 \sim\frac{v_{\rm phys}}{\nu r B_1 B_0}\epsilon^{-3}.}
$$
Here the time axis is the triple's actual proper-time reading. The pair's registered intermediate proper time is the generally different reading quantified above.

For proof let $k_i$ denote the oriented axes on the nonzero profiles and write the positive-scalar triple Spin imaginary vector on its last leg as $h_3(x)$. The earlier derivative and smooth factor estimates, equivalently using the signed partial normal angle $x$ instead of affine progress, give
$$
 h_3(0)=\tfrac{ab}{4}(E_3+o(1)),\qquad \partial_x h_3=\tfrac a4(-E_2+o(1))
$$
uniformly for $0\le x\le c$, with the orientation chosen consistently. Integration gives $h_3(x)=(a/4)[b(E_3+o(1))-x(E_2+o(1))]$ with vector error $o(1)(b+x)$ in brackets. Orthogonality of the two limiting vectors implies magnitude $(a/4)\sqrt{b^2+x^2}(1+o(1))$. Differentiating the unit direction therefore gives
$$
 \big|\partial_x k_3\big|\le\frac{1+o(1)}{\sqrt{b^2+x^2}},\qquad
 \big|\partial_x k_3(0+)\big|=\frac{1+o(1)}b.
$$
In the earlier middle interval the direction is a smooth normalized factor of the imaginary vector divided by the product of the two short angles, so its derivative in the partial angle is bounded. Similarly the pair axis as a function of its own second partial angle $y_*$ has bounded derivative by smooth factorization at the first turn. The derivative of its Spin magnitude with respect to $y_*$ is $(a/4)(1+o(1))$, while the derivative of the triple magnitude with respect to either partial angle is $O(a)$. Hence the registered $y_*$ has uniformly bounded derivative with respect to the triple partial angle on both intervals. In particular the registered pair axis also has uniformly bounded proper-time derivative. On the last interval $d\ell/dx=rB_1(1+o(1))$ uniformly, by convergence of the normal-direction velocity to $E_3$ in the waist metric. These estimates give the stated leading peak for $|dk_3/d\tau|$, already attained as a right-hand limit at middle completion.

Differentiating $Rk_2=k_3$ gives $k_3'=\omega\times k_3+Rk_2'$, hence $|\omega|\ge|k_3'|-|k_2'|$ at each differentiability point. For the upper bound, transport the two axis frames by the horizontal rotation equations with generators $k_i\times k_i'$. Their rotation correspondence has angular velocity $k_3\times k_3'-R(k_2\times k_2')$, whose norm is at most $|k_3'|+|k_2'|$. This correspondence extends constantly over the initial zero plateau. The prescribed terminal roll can be reached by a smooth additional rotation about $k_3$ on the last macro half of the triple's long leg. That interval has proper-time length of order $\epsilon$, its axis derivative is $O(\epsilon^{-1})$, and an interpolating roll angle of bounded total variation can be chosen with derivative $O(\epsilon^{-1})$. Thus the additional angular velocity, including the contribution from the varying roll axis, is $O(\epsilon^{-1})$ there, and the leading peak is unchanged. This proves the sharp law for continuous piecewise differentiable observer rotations.

For the boundary layer $x=bz$ with fixed $z\ge0$, the limiting triple axis is $(E_3-zE_2)/\sqrt{1+z^2}$, making an angle $\arctan z$ with its middle-completion axis. The actual induced shooting replay at $z=1$ gives angles $0.78541784$, $0.78540434$, and $0.78540032$ at $\epsilon=0.08,0.04,0.02$, converging to $\pi/4$. The leading physical arclength distortion coefficient is $r A_0(A_1-1)\approx0.00336060676$, and the rate coefficient per unit arclength is $1/(rB_1B_0)\approx1045.59536$.

More generally the moving observer contributes an exact connection term. For any piecewise differentiable based rotations related by $H_3=RH_2R^{-1}$, write $H_i'H_i^{-1}=[\omega_i]_\times$ in the same parameter. Differentiation gives
$$
 \omega_3-R\omega_2=(I-H_3)\omega.
$$
On the perpendicular plane to $k_3$, $I-H_3$ has singular value $2|\operatorname{Im}q_3|$, and it vanishes on $k_3$. Thus the norm of the displayed connection correction is exactly $2|\operatorname{Im}q_3|$ times the transverse observer rate. The rotation of the observer is an additional connection observable. The above proper-time cost follows from the two given worldlines and their registration, with the angular-rate cost determined by their prefix transports.

### Actual-zero spectral resolution on the exact scalar registration {#ou-induced-free-observer-zero-resolution}

Use the same common signed preparation as the singular matching theorem, with sign $U$ on the first leg and shared sign $V$ on the remaining legs, and clock scale $\kappa>0$. On the initial zero interval we choose exact reset registration. Beyond that interval the first completed reset is the same on both routes, so the signed lag at each exact scalar-registered event is $\kappa V(C_{\rm match}-C)$. The maximum absolute lag is
$$
 M_\epsilon=\frac{\kappa\delta_0}{2}\epsilon^4+o(\epsilon^4).
$$
By continuity its absolute range is $[0,M_\epsilon]$, since the lag is zero at the terminal event. The same nonzero angle registration is forced for every exact observer conjugation, so the chosen zero-interval comparison minimizes the maximal lag.

Use the frozen critical-line theorem for the zero-ordinate preparation. For the empirical cosine kernel $K_T(u)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma u)$, the greatest mean difference-phase deficit on the exact scalar registration is precisely $1-\min_{0\le u\le M_\epsilon}K_T(u)$. For $T\to\infty$, $T\epsilon^4\to\tau_0\in[0,\infty)$, the earlier Riemann–von Mangoldt counting-kernel estimate $K_T(u)=\operatorname{sinc}(Tu)+O(1/\log T+|u|+1/T)$ gives
$$
 \lim\max D_T=1-\min_{0\le z\le \kappa\delta_0\tau_0/2}\operatorname{sinc}z.
$$
When $T\epsilon^4\to0$ the sharp relative law is $(T\kappa\delta_0\epsilon^4/2)^2/6$, by cosine Taylor expansion and the mean second ordinate moment $\sim T^2/3$. For a fixed nonempty finite list the greatest deficit is asymptotic to $M_\epsilon^2$ times its mean squared ordinate divided by two. When $T\epsilon^4\to\infty$, the full continuous lag range contains the arguments needed to attain the global minimum of sinc, and the normalized kernel estimate supplies the reverse bound. The limit is $1-\min_{z\ge0}\operatorname{sinc}z$. Thus the critical-line phase instrument resolves the intermediate clock information of these exactly angle-equivalent actual paths on the quartic scale.

### Exact common proper-clock history with variable speed schedules {#ou-induced-free-observer-clock-schedule}

`MODEL / ARGUED` Retain the actual geometry and force the scalar-angle registration of the singular pair and triple. Allow each route its own variable positive subluminal speed in the same ultrastatic metric $-c_{\rm light}^2dt^2+g$. A constructive scheduling principle applies to any two equal-length marked spatial routes with an increasing piecewise smooth arclength registration $\ell_2=f(u)$, $u=\ell_3\in[0,L]$, whose derivative $q=f'(u)$ is positive and bounded on each open leg. It gives common proper-time history at all registered events and common total coordinate elapsed time. For the singular branch the forced nonzero angle registration has these properties at every fixed sufficiently small positive scale, by strict derivative positivity and the smooth factor estimates. Choose linear registration on the initial identity plateau. All one-sided derivatives at its joining events are finite and positive for fixed positive scale.

Fix $0<\zeta<1$ and define
$$
 B(q)=\frac{(q+1)/\zeta-\zeta(q-1)}2,\qquad
 A(q)=\frac{(q+1)/\zeta+\zeta(q-1)}2,\qquad
 Z(q)=\sqrt{B(q)^2-1}.
$$
For $q\ge0$, $B(q)>1$, $A(q)>q$, and $A^2-B^2=q^2-1$, so $Z=\sqrt{A^2-q^2}>0$. Define the common proper-time coordinate and the two coordinate-time histories by
$$
 \frac{d\tau}{du}=\frac{Z(q)}{c_{\rm light}},\qquad
 \frac{dt_3}{du}=\frac{B(q)}{c_{\rm light}},\qquad
 \frac{dt_2}{du}=\frac{A(q)}{c_{\rm light}},
$$
with initial values zero. These are the exact positive timelike schedules, since the physical arclength derivatives are $1,q$ respectively and both measures satisfy the same relation $c_{\rm light}^2d\tau^2=c_{\rm light}^2dt_i^2-d\ell_i^2$. Their speeds are $c_{\rm light}/B$ and $c_{\rm light}q/A$, strictly between zero and $c_{\rm light}$ on each open interval. Because $\int_0^Lq\,du=L$, both coordinate elapsed totals equal $T=L/(c_{\rm light}\zeta)$. Their pointwise coordinate-time difference is exactly
$$
 t_2(u)-t_3(u)=\frac\zeta{c_{\rm light}}[f(u)-u].
$$
This maps both registered endpoint events to the same arrival time. Full coordinate clock histories agree exactly when their spatial arclength registration is the identity.

The common proper duration $S(\zeta)=c_{\rm light}^{-1}\int_0^L Z(f'(u))\,du$ is continuous and strictly decreasing as $\zeta$ increases from zero to one, with limits infinity and zero. Indeed $B$ is strictly decreasing in $\zeta$ for every $q\ge0$ and is positive. Since $q$ is bounded, the limiting integrals follow from its explicit affine formula. Thus any positive common proper duration can be prescribed by selecting a unique $\zeta$. For fixed $\zeta$ the coordinate elapsed duration is already determined as above. The strict concavity of $B\mapsto\sqrt{B^2-1}$ gives
$$
 S(\zeta)\le \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1},
$$
with equality exactly when $q=1$ almost everywhere. In fact among all timelike schedules of a route of fixed length and total coordinate elapsed time, constant speed attains this same proper-time upper bound by concavity of $v\mapsto\sqrt{1-v^2/c_{\rm light}^2}$. For two equal-length routes it forces both constant schedules and identity arclength registration if full proper-time histories are common. The explicit varying schedules achieve common proper-time history and arrival time whenever the spatial correspondence is prescribed, with the strict bound for a nonidentity correspondence.

On the singular branch choose the linear zero-plateau correspondence, which meets both actual first joins. It has slope $q_0=A_1^{-1}+O(\epsilon)$ over initial triple length $r A_0 A_1\epsilon^2+O(\epsilon^3)$. For fixed $\zeta$ the exact scheduling formula therefore has a quantified deficit relative to the constant-speed proper-time maximum. Let
$$
 Z_1=\sqrt{\zeta^{-2}-1},\quad
 J_\zeta(q)=Z_1\frac{q+1-\sqrt{(q+1)^2-\zeta^2(q-1)^2}}2.
$$
The expression is the nonnegative tangent gap $Z(1)+Z'(1)(q-1)-Z(q)$ with $Z'(1)=Z_1/2$. Thus the difference from the constant-speed maximum is $c_{\rm light}^{-1}\int J_\zeta(q)du$. The middle segment contributes $O(\epsilon^3)$ since its physical length is of that order and $q$ stays bounded. On the last segment the analytic axis and magnitude estimates sharpen the earlier uniform $o(1)$ terms to $O(\epsilon)$, using $a\asymp\epsilon^2$, $b/a=O(\epsilon)$ and all points of order $\epsilon$ from the waist. In particular
$$
 h_3=\tfrac a4[bE_3-xE_2+O(\epsilon)(b+x)],\qquad
 \partial_x h_3=\tfrac a4[-E_2+O(\epsilon)].
$$
The pair has $\partial_y|h_2|=(a/4)(1+O(\epsilon))$. Differentiating the equal-angle correspondence and using the two physical metric factors $rB_1(1+O(\epsilon))$ gives $q=x/\sqrt{b^2+x^2}+O(\epsilon)$ uniformly on the last leg. The integral of $(q-1)^2$ there is $O(b+\epsilon^3)=O(\epsilon^3)$, by splitting at $x=b$ and bounding the tail of $(1-x/\sqrt{b^2+x^2})^2$. As $J_\zeta(q)=O((q-1)^2)$ for bounded nonnegative $q$, the last-leg contribution is also $O(\epsilon^3)$. Consequently for these constructed schedules
$$
 \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1}-S(\zeta)=\frac{r A_0 A_1}{c_{\rm light}}J_\zeta(A_1^{-1})\epsilon^2+O(\epsilon^3)>0.
$$
The same spatial registration and the coordinate-time difference identity give the sharp maximum coordinate-clock mismatch in this schedule as $\zeta r A_0(A_1-1)\epsilon^2/c_{\rm light}+O(\epsilon^3)$. Thus the actual pair and triple admit exact signed terminal geometry, scalar-prefix conjugacy with continuous varying observer, common normal-reset total and common proper-time history after suitable positive speed scheduling. The coordinate-time totals also agree, while their intermediate coordinate histories remain separated by the explicit amount above. The proper-time deficit formula here concerns the constructed one-parameter schedules.

### Global proper-duration optimum at fixed common arrival time {#ou-induced-free-observer-optimal-clock}

`ARGUED` Consider the preceding equal-length scheduling problem with prescribed arclength map $f$ and derivative $q=f'>0$, bounded above and away from zero for each fixed route. Fix the common coordinate elapsed duration $T>L/c_{\rm light}$. Write $z=c_{\rm light}d\tau/du$, $B=\sqrt{z^2+1}$ and $A=\sqrt{z^2+q^2}$. The optimal common proper duration is the maximum of $c_{\rm light}^{-1}\int_0^Lz\,du$ subject to $\int A\,du=\int B\,du=c_{\rm light}T$. If $q=1$ almost everywhere, constant $z$ attains the ordinary constant-speed bound. Otherwise, there are unique positive multipliers $\lambda,\mu$ with $\lambda+\mu>1$, and the unique optimal positive $z(u)$ is determined pointwise by
$$
 1=\frac{\lambda z}{\sqrt{z^2+1}}+\frac{\mu z}{\sqrt{z^2+q(u)^2}},
$$
where the multipliers are set by the two elapsed-time integrals.

For proof define the dual scalar
$$
 H(\lambda,\mu;q)=\sup_{z\ge0}[z-\lambda\sqrt{z^2+1}-\mu\sqrt{z^2+q^2}],
 \qquad D=(\lambda+\mu)c_{\rm light}T+\int_0^L H(\lambda,\mu;q(u))du.
$$
For nonnegative multipliers of sum greater than one, strict concavity gives a unique positive maximizer, as the derivative at zero is one and its limit at infinity is $1-\lambda-\mu<0$. The derivative equation is the displayed one, and the maximizer depends smoothly on $q>0$ and the multipliers while their sum stays above one. The dual $D$ is an upper bound for $\int z$ for every feasible schedule. At sum one its continuous extension has $H=0$, since the supremum is approached as $z\to\infty$. Uniform continuity there for bounded $q$ follows by evaluating the expression at $z=(\lambda+\mu-1)^{-1/2}$, giving a lower bound of order $-\sqrt{\lambda+\mu-1}$, while the upper bound is zero. Evaluating at $z=0$ gives $D\ge(\lambda+\mu)(c_{\rm light}T-L)$, which tends to infinity. A single-route constant-speed dual choice with $\mu=0$ gives $D=\sqrt{(c_{\rm light}T)^2-L^2}<c_{\rm light}T$, so the minimum is attained with sum strictly greater than one.

The envelope derivatives at this minimum are $\partial_\lambda D=c_{\rm light}T-\int B$ and $\partial_\mu D=c_{\rm light}T-\int A$. A minimum with $\mu=0$ would force $z$ constant and $\int B=c_{\rm light}T$. Strict Jensen inequality in the nonconstant $q$, whose average is one, would give $\int A>c_{\rm light}T$. Then the right derivative in $\mu$ is negative, contradicting the minimum. With $\lambda=0$ the optimizer is proportional to $q$, and the symmetric argument gives $\int B>c_{\rm light}T$. Thus both multipliers are positive and both constraints hold exactly. Pointwise attainment of $H$ proves equality of the dual bound and feasible objective. Its strict concavity in $z$ proves uniqueness of the optimal schedule up to null sets. If two multiplier pairs gave the same optimum, subtracting their derivative equations would give a constant ratio $A/B$ unless the pairs were identical. The equal integrals would force that ratio to be one, and hence $q=1$ almost everywhere. This proves uniqueness of the multipliers in the nonconstant case. The optimal proper schedule is positive and piecewise smooth for piecewise smooth positive $q$.

When the registration is only forced after an initial zero-angle plateau, the linear arclength correspondence on that plateau is optimal as well. For fixed multipliers the function $H$ is concave in $q$ by partial maximization of the jointly concave integrand in $(z,q)$. Averaging the plateau derivative $q$ at its fixed endpoints therefore increases its contribution to $D$ by Jensen. More directly, use the optimal multipliers of the linear plateau schedule to bound every alternative registration. Its dual objective is no larger for an alternative schedule, by the same inequality, and equality is attained by the linear one. Since both multipliers are positive, strict concavity of $H$ on $q>0$ follows from strict concavity in $z$ when the two maximizing $z$ values differ, and from strict concavity of $-\mu\sqrt{z^2+q^2}$ in $q$ at positive $z$ when they agree. Thus the plateau derivative must be constant almost everywhere to achieve the same optimum.

There is one exact case of the earlier explicit schedule. If $q$ has just two positive values $q_-<1<q_+$, the optimal $z$ is constant on each of their sets. The equality of the two total coordinate times, together with $\int(q-1)=0$, forces $(A-B)/(q-1)$ to take one common value $\zeta$ on both sets. It lies in $(0,1)$ since $z>0$. Using $A^2-B^2=q^2-1$ gives $A+B=(q+1)/\zeta$ there. Integration gives $\zeta=L/(c_{\rm light}T)$. These are precisely the preceding explicit schedule formulas.

For the singular induced branch, the explicit schedule is also optimal to second order even when the forced nonzero correspondence has continuously varying derivative. Fix $0<\zeta<1$ and $T=L/(c_{\rm light}\zeta)$, and use the optimal linear arclength registration on the zero plateau. Put $q_*=1/A_1$ and $\nu_0=\sqrt{1-\zeta^2}$. Choose fixed test multipliers of sum $1/\nu_0$ so that their pointwise derivative equation holds for the explicit schedule values at $q_*$ as well as at $q=1$. At $q=1$ the explicit $z$ satisfies $z/B=z/A=\nu_0$. At $q_*<1$ its $B$ is smaller than $1/\zeta$, whereas $A/q_*$ is larger than $1/\zeta$. Thus $z/B<\nu_0<z/A$, and positive multipliers with the specified sum exist uniquely. Denote them by $\lambda_0,\mu_0$ and compare the pointwise dual optimum to the explicit schedule by
$$
 G(q)=H(\lambda_0,\mu_0;q)-[Z(q)-\lambda_0B(q)-\mu_0A(q)]\ge0,
$$
where $A,B,Z$ in the brackets are the explicit schedule functions of $q$. This smooth nonnegative gap vanishes at $q=q_*$ and $q=1$, so it is bounded by a constant times the squared distance to either root locally. It remains bounded on bounded nonnegative $q$ ranges by the defining supremum, which extends continuously to $q=0$. Thus $G(q)=O((q-1)^2)$ on the whole bounded range. On the zero plateau $q=q_*+O(\epsilon)$ and its length is $O(\epsilon^2)$, so its gap integral is $O(\epsilon^4)$. On the middle interval the length is $O(\epsilon^3)$, while on the last leg the previously proved bound $\int(q-1)^2du=O(\epsilon^3)$ applies. Hence $\int G\,du=O(\epsilon^3)$. Both exact elapsed integrals of the explicit schedule already equal $c_{\rm light}T$, so its objective differs from this fixed dual upper bound by just $\int G\,du$. The optimum differs from the explicit proper duration by at most $O(\epsilon^3)$.

It follows that the *globally maximal* common proper duration $S_{\max}$ among all positive schedules, even allowing the free initial plateau registration, obeys the sharp deficit at fixed common arrival time
$$
 \boxed{\displaystyle \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1}-S_{\max}
 =\frac{r A_0 A_1}{c_{\rm light}}J_\zeta(A_1^{-1})\epsilon^2+O(\epsilon^3).}
$$
Its leading coefficient is strictly positive. Thus the second-order clock deficit found for the explicit construction is the optimal leading deficit imposed by the intrinsic scalar-angle correspondence itself.

### Globally optimal observer-rate scale with free proper duration {#ou-induced-free-observer-minimax-rate}

`MODEL / ARGUED` Fix the common coordinate arrival time $T=L/(c_{\rm light}\zeta)$ with $0<\zeta<1$ for the actual singular pair and triple. Permit variable positive timelike speed schedules with identical registered proper-time history and allow their common total proper duration to vary. Require exact complete scalar-angle conjugacy and prescribe the endpoint-fixed terminal observer. The sharp optimal peak angular speed per common proper time now satisfies
$$
 \boxed{\displaystyle \inf\operatorname*{ess\,sup}_\tau|\omega|
 \sim\frac{\pi}{2(T-L/c_{\rm light})}
 \sim\frac{\pi c_{\rm light}}{2r B_1(\zeta^{-1}-1)}\epsilon^{-1}.}
$$
The infimum is over the registrations of the free initial zero plateau, observers and all positive schedules satisfying the stated constraints.

For the lower bound use the triple boundary layer $0\le x\le Kb$ after its middle completion, for any fixed $K>0$. The angle of its prefix axis between the two ends tends to $\arctan K$, while the registered pair axis has bounded arclength derivative and changes by $o(1)$ in this interval. Differentiating $Rk_2=k_3$ and integrating the angular-speed inequality therefore requires observer angular variation at least $\arctan K-o(1)$ there. The triple physical length of this interval is $O(Kb)$. Outside it, coordinate travel takes at least $(L-O(Kb))/c_{\rm light}$, and inside it proper time is at most coordinate time. It follows that the peak is at least $(\arctan K-o(1))/(T-L/c_{\rm light}+O(Kb)/c_{\rm light})$. First let $\epsilon$ tend to zero at fixed $K$ and then let $K\to\infty$.

For the upper bound use the linear arclength registration on the initial plateau and the forced scalar map elsewhere, and let $u=\ell_3$. Construct the horizontal observer correspondence by solving the two axis frame equations backward from the prescribed terminal attitude. This gives a continuous observer extending constantly over the zero plateau. Its angular speed per arclength, denoted $m(u)$, is at most $|dk_3/du|+|dk_2/du|$. The analytic boundary-layer estimates give
$$
 h_3(x)=\tfrac a4[bE_3-xE_2+O(\epsilon)(b+x)],\qquad
 h_3'(x)=\tfrac a4[-E_2+O(\epsilon)].
$$
Using $|k_3'|=|h_3\times h_3'|/|h_3|^2$ produces the uniform bound $(1+O(\epsilon))b/(b^2+x^2)+O(\epsilon)/(b+x)$ for its normal-angle derivative. The integrated error is $O(\epsilon\log(1/\epsilon))$. The other intervals' axis derivatives and the registered pair derivative are bounded in arclength. The lower angle variation in the preceding paragraph and this integrable bound show $\int_0^L m\,du\to\pi/2$. In particular this variation is concentrated on the shrinking last-leg boundary layer.

Fix $\eta>0$ and set $W=(1+\eta)\pi/[2(T-L/c_{\rm light})]$. In the proper time variable $z=c_{\rm light}d\tau/du$, first use provisional schedules
$$
 z_s(u)=\frac{s c_{\rm light}m(u)}{W}+\epsilon,\qquad 1\le s\le1+2\eta.
$$
Every subsequent nonnegative addition to $z_s$ preserves the bound $|\omega|\le W$. Write $q=f'(u)$, $A=\sqrt{z^2+q^2}$ and $B=\sqrt{z^2+1}$ as before. The total difference $D(s)=\int(A-B)du$ is $O(\epsilon^3)$ uniformly in this provisional family. To verify this, use $A-B=(q-1)\rho$ with $\rho=(q+1)/(A+B)$ and $\int(q-1)=0$. On the first plateau $q=A_1^{-1}+O(\epsilon)$, $m=0$, and the contribution to $D$ after subtracting $q-1$ is $O(\epsilon^4)$. The middle leg has length $O(\epsilon^3)$ and bounded $q$. On the last leg the earlier derivative estimate gives $|q-1|\le C[b^2/(b^2+x^2)+\epsilon]$. The rate bound gives
$$
 z_s\le C\left[\frac{\epsilon b}{b^2+x^2}+\frac{\epsilon^2}{b+x}+\epsilon\right].
$$
On $x\le\epsilon^2$, use $0<\rho\le1$ and integrate the bound for $|q-1|$, giving $O(b+\epsilon^3)$. On $x\ge\epsilon^2$, $q$ is bounded away from zero, $|q-1|=O(\epsilon)$, and $1-\rho\le C z_s^2$. The integral of this squared upper bound for $z_s$ on the tail is $O(\epsilon^2)$, giving the same $O(\epsilon^3)$ estimate. Physical arclength and normal-angle integration on the last leg have uniformly bounded positive conversion factors.

We correct the small difference $D(s)$ exactly while adding only $o(\epsilon)$ to the integral of $z_s$. If $D(s)<0$, increase $z_s$ by a constant nonnegative amplitude on the initial plateau. Since $q<1$ there, this increases $D$ strictly and continuously. The plateau has negative $q-1$ mass comparable to $\epsilon^2$. Because its base $z_s=\epsilon$, an amplitude $M\sqrt\epsilon$ with sufficiently large fixed $M$ increases $D$ by at least a chosen fixed multiple of $\epsilon^3$, as follows from the explicit denominators of $\rho$. If $D(s)>0$, increase $z_s$ on the subset of the last leg with $x\ge\epsilon^{3/2}$ and $q>1$. Its positive $q-1$ mass is bounded below by a constant times $\epsilon^2$. Indeed the total positive mass equals the total negative mass and the initial plateau already contributes this order of negative mass, while the discarded early positive mass is at most $O(b+\epsilon^{5/2})=o(\epsilon^2)$ by the bounds above. On that late set the base $z_s=O(\sqrt\epsilon)$, and increasing it by $M\sqrt\epsilon$ decreases each positive $A-B$ by at least $cM^2\epsilon(q-1)$ for some fixed $c>0$ and sufficiently small scale. Thus the decrease can be made to exceed the original $D(s)$. The corrections at each sign are strictly monotone in their amplitude. Choose the unique amplitude giving zero difference by the intermediate value theorem. The resulting amplitude is continuous in $s$, including at a change of sign where it tends to zero. The added integral of $z$ is $O(\sqrt\epsilon L)=o(\epsilon)$. The late correction set is a finite union of intervals for each fixed scale by analyticity of the forced map away from its marked turns. The resulting schedules are positive and piecewise smooth.

It remains to impose the exact value of the common arrival time. For these balanced schedules, their triple coordinate duration satisfies uniformly in $s$
$$
 T_3(s)=\frac L{c_{\rm light}}+\frac{s}{W}\int_0^L m(u)du+o(\epsilon).
$$
Indeed the difference between $\sqrt{1+z^2}-1$ and $z$ is bounded in absolute value by $\min(1,z)$. Split at last normal angle $\epsilon^{3/2}$, before which the relevant physical length is $o(\epsilon)$, and after which the stated bound gives $z=O(\sqrt\epsilon)$ including the correction. All other intervals contribute only $o(\epsilon)$ to this difference. The corrected schedule varies continuously with $s$ in its elapsed integrals. Since $\int m\to\pi/2$, at $s=1$ the duration is smaller than $T$, and at $s=1+2\eta$ larger, for sufficiently small positive scale. A common arrival time exactly $T$ follows by continuity while $D(s)=0$ is maintained. The shared proper-time parameter $d\tau=z du/c_{\rm light}$ gives positive subluminal speeds on both routes and realizes the observer rate bound $W$. Taking $\eta$ arbitrarily small proves the sharp upper bound. In these schedules the common proper duration tends relatively to $T-L/c_{\rm light}$, with most of the proper-time budget allocated to the fast-changing observer axis layer.

### Joint sharp bound for fixed coordinate and proper durations {#ou-induced-free-observer-joint-clock-rate}

`MODEL / ARGUED` On the same actual induced-geodesic singular branch, now prescribe both the common coordinate arrival time $T=tL/c_{\rm light}$ and the common proper duration $S=\sigma L/c_{\rm light}$. Fix constants
$$
 t>1,\qquad t-1<\sigma<\sqrt{t^2-1},\qquad
 \alpha_* = \frac{t^2-\sigma^2-1}{2(t-\sigma)}\in(0,t-1).
$$
Use the forced scalar-angle registration after the initial zero interval, allow positive variable subluminal speeds, and prescribe the endpoint-fixed terminal observer rotation. Exact common proper-time history and both prescribed elapsed totals are realizable for sufficiently small positive $\epsilon$. Moreover the optimal peak observer angular speed per common proper time is
$$
 \boxed{\displaystyle \inf\operatorname*{ess\,sup}_\tau|\omega|
 \sim\frac{\pi c_{\rm light}}{2\alpha_*L}
 \sim\frac{\pi c_{\rm light}}{2\alpha_*rB_1}\epsilon^{-1}.}
$$
This gives the leading tradeoff across the whole fixed interior duration range. As $\sigma\downarrow t-1$, $\alpha_*\uparrow t-1$ and the coefficient tends to the free-duration bound of the preceding theorem. As $\sigma\uparrow\sqrt{t^2-1}$, $\alpha_*$ tends to zero.

For the lower bound use the same last-leg axis transition on $0\le x\le Kb$ with fixed $K$. Denote its triple physical length by $\ell_I=O(Kb)$ and its assigned proper time by $a_I$. The observer must rotate by accumulated angle at least $\arctan K-o(1)$ in this interval. The coordinate time outside it is at most $T-a_I$. Concavity of the timelike proper-time integrand at fixed elapsed time and length gives the bound
$$
 S\le a_I+\sqrt{(T-a_I)^2-((L-\ell_I)/c_{\rm light})^2}.
$$
The radicand is nonnegative since the outside coordinate time is at least $(L-\ell_I)/c_{\rm light}$. After normalization, every subsequential limit $\alpha$ of $a_I c_{\rm light}/L$ belongs to $[0,t-1]$ and satisfies $\sigma\le\alpha+\sqrt{(t-\alpha)^2-1}$. This last right side is strictly decreasing in $\alpha$ on its interval, and solving its equality with $\sigma$ gives exactly $\alpha_*$. Thus $a_I\le(\alpha_*+o(1))L/c_{\rm light}$. Dividing the required axis variation by this allotted time and letting $K\to\infty$ gives the lower bound.

For the construction use the backward horizontal observer from the prescribed terminal attitude and linear zero-plateau registration. Its angular variation density in triple arclength is $m(u)$ with $M=\int m\,du\to\pi/2$. Put $p=f'(u)$ for the arclength derivative; thus $\int p\,du=L$. Introduce two positive parameters $\bar t>1,\alpha>0$ in a compact neighborhood of $(t-\alpha_*,\alpha_*)$. Use as base the previous explicit equal-time schedule $Z(p;1/\bar t)$, which has common coordinate duration $\bar t L/c_{\rm light}$ and proper duration $\sqrt{\bar t^2-1}L/c_{\rm light}+O(\epsilon^2)$ uniformly there. Add the concentrated density
$$
 w(u)=\alpha L\,m(u)/M,\qquad z=Z(p;1/\bar t)+w.
$$
Then $\int w\,du=\alpha L$, and every subsequent nonnegative addition to $z$ preserves the angular rate bound $c_{\rm light}M/(\alpha L)$. The base ratio $(A-B)/(p-1)$ is identically $1/\bar t$ at $p\ne1$, with continuous interpretation at $p=1$. Here $A=\sqrt{z^2+p^2},B=\sqrt{z^2+1}$. Adding $w$ changes the integrated coordinate difference $D=\int(A-B)du$ by $O(\epsilon^3\log(1/\epsilon))$, uniformly. Indeed $Z$ is bounded above and away from zero for bounded $p\ge0$ in the parameter neighborhood. The ratio $\rho=(p+1)/(A+B)$ changes by at most $C\min(1,w)$. On the long-leg early interval $x\le\epsilon^2$, $\int|p-1|du=O(\epsilon^3)$ by the same boundary derivative estimate as before. On $x\ge\epsilon^2$, $|p-1|=O(\epsilon)$ and the previously proved bound on $m$ gives $\int w du=O(\epsilon^2\log(1/\epsilon))$ over this tail. The middle interval has length $O(\epsilon^3)$, and $w=0$ on the initial plateau.

Correct $D$ to zero by increasing $z$ by a single positive amplitude on the initial plateau if $D<0$, or on the late positive set $x\ge\epsilon^{3/2}$ and $p>1$ if $D>0$. As proved earlier, the respective negative or positive $p-1$ mass has order $\epsilon^2$. On these supports the existing $z$ is bounded above and away from zero uniformly. Consequently $-\partial_z\rho$ is bounded below by a positive constant, so amplitude $O(\sqrt\epsilon)$ suffices to dominate an $O(\epsilon^3\log(1/\epsilon))$ discrepancy. The unique correcting amplitude giving zero varies continuously with the two parameters, including at zero difference, by strict monotonicity. Its added integral is $o(L)$. All speeds remain positive and subluminal.

For these balanced schedules the vector of normalized durations $F_\epsilon=(c_{\rm light}T_3/L,c_{\rm light}S/L)$ converges uniformly in the parameter neighborhood to
$$
 F_0(\bar t,\alpha)=(\bar t+\alpha,\sqrt{\bar t^2-1}+\alpha).
$$
The proper duration follows by integration of $z$. For the coordinate duration, the increase in $\sqrt{z^2+1}$ on adding $w$ differs from $w$ by at most $C\min(1,w)$, whose integral is $o(L)$ by the concentration of $m$. The small balancing amplitude also contributes $o(L)$. The map $F_0$ takes $(t-\alpha_*,\alpha_*)$ to $(t,\sigma)$ and is locally invertible since its Jacobian determinant is nonzero for $\bar t>1$. To attain the two durations exactly, take a sufficiently small closed disk about $(t,\sigma)$ on which $F_0^{-1}$ is defined. Uniform convergence implies that the continuous map
$$
 y\longmapsto (t,\sigma)+y-F_\epsilon(F_0^{-1}(y))
$$
maps this disk into itself for small scales. Brouwer's fixed-point theorem gives a pair of parameters attaining the prescribed output exactly. Shrinking the disk makes $\alpha$ arbitrarily close to $\alpha_*$, while the constructed observer already obeys the rate bound $c_{\rm light}M/(\alpha L)$. This proves the upper bound and hence the sharp interior tradeoff.

## Actual-prime Gaussian resolution of the quartic scalar-registration clock lag {#ou-induced-scalar-prime-gaussian}

`MODEL / ARGUED` Use the full bilateral prime-power measure $\sigma_p=\sum_{n\ge2}\Lambda(n)n^{-1/2}(\delta_{\log n}+\delta_{-\log n})$ with Gaussian $g_v(t)=(2\pi v)^{-1/2}e^{-t^2/(2v)}$ and $P_v=\sigma_p*g_v$. The mean associated with a signed clock law is $F_{\mu,v}(t)=\int P_v(t-s)d\mu(s)$. The variance is $v=h^2$, with $h$ the standard deviation. All norms below refer to fixed compact center intervals or finite scalar probe vectors.

On the induced singular branch use the exact scalar-angle registration, with normal angles $a=\epsilon^2 A_*$, $b=\epsilon^3 B_*$, $x=\lambda\epsilon$ on the triple long leg. Put $R(x)=-\log\cos x$ and fix the clock gain $\kappa>0$. The two short and remaining signed-clock coefficients at registered events are
$$
 p=\kappa R(a),\quad q=\kappa[R(b)+R(x)],\quad d=\kappa(C_{\rm match}-C),\qquad S_3=Up+Vq,\quad S_2=Up+V(q+d).
$$
Take the same joint sign law for $U,V\in\{\pm1\}$ on both routes and first assume $\mathbb EV=0$. Correlation with $U$ is unrestricted. By the uniform reset-lag profile,
$$
 p=P_0\epsilon^4+o(\epsilon^4),\quad q=Q_\lambda\epsilon^2+O(\epsilon^4),\quad d=D_\lambda\epsilon^4+o(\epsilon^4),
$$
where $P_0=\kappa A_0^2/2$, $Q_\lambda=\kappa\lambda^2/2$, $D_\lambda=2\kappa\delta_0\lambda^2(1-\lambda^2)$ and $A_0^2\delta_0=B_0^2/4$. The means of the two routes are compared by $\Delta_{v,t}=\mathbb E[P_v(t-S_2)-P_v(t-S_3)]$.

For any fixed finite panel of positive variances and centers, set $b_j=P_{v_j}''(t_j)$. Then uniformly along the long leg,
$$
 \Delta_j=\kappa^2\delta_0\lambda^4(1-\lambda^2)b_j\epsilon^6+o(\epsilon^6),\qquad \max_{\rm prefix}\|\Delta\|=\frac{4\kappa^2\delta_0}{27}\|b\|\epsilon^6+o(\epsilon^6).
$$
The coefficient is positive whenever $b\ne0$, and the leading optimal prefix satisfies $\lambda=\sqrt{2/3}$. To prove this, every fixed Gaussian derivative of the exact prime-power series converges locally uniformly by comparison with a polynomial in $\log n$ times $e^{-(\log n)^2/(2v)+O(\log n)}$. Taylor expansion in $d$ and then in $S=Up+Vq$ gives
$$
 \Delta=d(q+p\mathbb E[UV])P_v''(t)+O(|d|(p+q)^2+d^2).
$$
The $p$ term and remainder are $O(\epsilon^8)$, while $qd$ supplies the displayed coefficient. The middle interval contributes $o(\epsilon^6)$ and the initial plateau can use exact reset equality. The polynomial $\lambda^4(1-\lambda^2)$ has maximum $4/27$. One fixed nonzero-curvature probe is $t=0,v=1/4$, because every nonzero term of $P_v''(0)=2\sum_n \Lambda(n)n^{-1/2}g_v(\log n)((\log n)^2-v)/v^2$ is positive. For independent coordinatewise additive errors of radius $e$ on each of the two candidate means, the error boxes first intersect at $e=\|\Delta\|_\infty/2$. Their midpoint attains this bound. Hence the sharp radius at the best prefix is $(2\kappa^2\delta_0/27)\|b\|_\infty\epsilon^6+o(\epsilon^6)$. If $\mathbb EV\ne0$, the first-order contrast is $-\mathbb EV\,D_\lambda P_v'(t)\epsilon^4+o(\epsilon^4)$. A retained $V$ label likewise yields fourth-order contrast at a probe with nonzero first derivative.

### Quartic normalized and quadratic raw bandwidths {#ou-induced-scalar-prime-gaussian-bands}

Let $L_2=\log2$, $w_2=\log2/\sqrt2$, $g=\log(3/2)$, and $I=[L_2-g/4,L_2+g/4]$. For a peak-normalized comparison define $N_h(t)=\sqrt{2\pi}h\Delta_{h^2,t}/w_2$. On this fixed scan, for small $h,\epsilon$, all signed prime-power atoms except $+L_2$ are a positive distance from every relevant shifted center. At each fixed derivative order their total normalized contribution is bounded by $O(h^{-K}e^{-c/h^2})$ for constants $K,c>0$. Split the Gaussian exponent into two halves, one giving the positive gap factor and the other summable uniformly by $\Lambda(n)\le\log n$ and Gaussian decay in $\log n$. This handles the entire actual prime-power tail.

Fix $0<\lambda<1$ and $r>0$. If $h=r\epsilon^4$ and $w_{uv}=\Pr(U=u,V=v)$ denote fixed joint weights, the centers $L_2+vq+hy$ give the locally uniform limits
$$
 N_h(L_2+vq+hy)\longrightarrow H_v(y)=\sum_{u=\pm1}w_{uv}\left[e^{-(y-uP_0/r-vD_\lambda/r)^2/2}-e^{-(y-uP_0/r)^2/2}\right].
$$
The two $V$ clusters separate because $q/h\to\infty$. Gaussian tails give $\sup_{t\in I}|N_h(t)|\to\max(\|H_+\|_\infty,\|H_-\|_\infty)>0$. Each limit is a nonzero translation difference of a positive integrable Gaussian mixture of mass $1/2$. Equality to a nontrivial translate would make that mixture periodic and contradict integrability. Fixed or convergent joint weights suffice for these profile limits. If $h/\epsilon^4\to\infty$, with $h$ bounded above, the normalized contrast vanishes uniformly over the local scan and the complete registered prefix by the first-derivative bound $\|N_h\|_\infty\le C|d|/h$ for small $h$ and compact derivative estimates otherwise.

There is also a uniform lower bound for narrower normalized windows. For fixed interior $\lambda$, if $h=o(\epsilon^4)$ then $d/h\to\infty$ and $q\gg p,d$. In the positive-$V$ cluster, when $w_{++}\ge1/4$, evaluate at its shifted rightmost center $L_2+q+p+d$, where the old cluster has negligible mass. Otherwise $w_{-+}>1/4$, and evaluation at its old leftmost center $L_2+q-p$ makes the shifted cluster negligible. The other sign cluster and all other prime powers vanish at these centers. Thus the normalized supremum is at least $1/4-o(1)$, even for varying unbiased joint weights. Compactness of the joint weight simplex and of $h/\epsilon^4$ in any compact positive interval, together with nonperiodicity of the limiting mixtures, gives a positive lower bound for every family $h\le R\epsilon^4$ with fixed $R>0$. This proves the sharp normalized resolution threshold at standard deviation of order $\epsilon^4$.

For raw absolute mean errors the crossover is at standard deviation of order $\epsilon^2$. If $h=r\epsilon^2$ with $r>0$, fix an interior $\lambda$ and set $s=Q_\lambda/r$. At $t=L_2+hy$ the raw limit is
$$
 \Delta_{h^2,L_2+hy}\longrightarrow \frac{w_2}{\sqrt{2\pi}}\frac{D_\lambda}{r^2}J_s(y),\qquad J_s(y)=\tfrac12[(y-s)e^{-(y-s)^2/2}-(y+s)e^{-(y+s)^2/2}].
$$
Since the two $V$ signs have equal masses, the normalized two-peak mean has derivative $J_s$ in the shift parameter $q/h$. The $p/h$ and $d/h$ terms tend to zero, and multiplying this first variation by the raw peak factor $w_2/(\sqrt{2\pi}h)$ gives the limit. At $y=0$ it is strictly negative, of magnitude $w_2D_\lambda Q_\lambda e^{-Q_\lambda^2/(2r^2)}/(\sqrt{2\pi}r^3)$. Decay of the Gaussian tails gives the corresponding supremum limit on $I$.

If $\epsilon^2=o(h)$ and $h\to0$, the same Taylor cancellations used at fixed width apply to the normalized prime peak and all its tails. The leading second derivative of the raw prime-two Gaussian has maximum absolute value $w_2/(\sqrt{2\pi}h^3)$ at its center. All scaled remainders are $o(\epsilon^6/h^3)$ uniformly in the prefix, including zero-lag endpoints, and the other prime powers contribute exponentially smaller derivative factors multiplied by the clock differences. Thus
$$
 \max_{\rm prefix}\sup_{t\in I}|\Delta_{h^2,t}|\sim\frac{w_2}{\sqrt{2\pi}}\frac{4\kappa^2\delta_0}{27}\frac{\epsilon^6}{h^3}.
$$
This tends to zero for $h/\epsilon^2\to\infty$. Conversely when $\epsilon^4\ll h\ll\epsilon^2$, the two $V$ clusters separate while $p/h,d/h\to0$. At $t=L_2+q+h$ the positive cluster's normalized difference is $(d/(2h))e^{-1/2}(1+o(1))$, using the mean value formula and negligible derivative contribution from the distant negative cluster. The raw response is therefore asymptotic to $w_2d/(2\sqrt{2\pi e}h^2)$ and diverges. For $h=O(\epsilon^4)$ the uniform normalized lower bound gives raw divergence as well. These are two-candidate resolution statements for the stipulated full Gaussian means and the respective exact error conventions. At the shared terminal event the signed clock coefficients coincide for every sign choice, so all prime Gaussian means agree for every bandwidth.

### Optimal bandwidth under bounded raw zero-record error

For the full signed RH Poisson record $H(s)=\sum_\gamma m_\gamma e^{i\gamma s}/(\eta^2+\gamma^2)$ use the positive-half-line explicit formula $(\eta^2-D^2)H=B-\sigma_+$, where $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$ and $\sigma_+=\sum_{n\ge2}\Lambda(n)n^{-1/2}\delta_{\log n}$. Fix a smooth aperture $0\le\chi\le1$ around $L=\log 2$ which equals one on a closed neighborhood of the scan interval and excludes adjacent shifted prime atoms for all sufficiently small clocks. Write $w=\log 2/\sqrt2$, $g_h(v)=\phi(v/h)/h$, and $\phi(v)=e^{-v^2/2}/\sqrt{2\pi}$. Let the exactly registered clock shifts be $S_3=Up+Vq$, $S_2=Up+V(q+d)$ for signs $U,V$ of arbitrary joint law satisfying $\mathbb EV=0$, with $p,d=o(q)$ and $q,d>0$ tending to zero. An adversarial raw error of size $\delta_H$ is allowed in the uniform norm over the aperture.

For a single scalar extraction use the same background $B$ in each hypothesis:
$$
 Y_i(h,t)=\int\chi(s)g_h(t-s)B(s)\,ds
 -\langle(\eta^2-D^2)\mathbb EH(s-S_i),\chi(s)g_h(t-s)\rangle.
$$
The precise scalar noise gain is
$$
 n(h,t)=\int\left|\eta^2\chi(s)g_h(t-s)-D_s^2[\chi(s)g_h(t-s)]\right|\,ds.
$$
The raw error ball maps onto the interval $[-\delta_H n,\delta_H n]$ by integration against the displayed kernel, with endpoints attained by its sign. Thus the supremum over bounded widths and centers in the scan interval of $|Y_2-Y_3|/(2n)$ is the sharp discrimination radius for this class.

As $h\to0$, uniformly in the scan interval, $h^2 n=J(\eta h)+O(e^{-c/h^2})$ for some $c>0$, where
$$
 J(a)=\int|1+a^2-z^2|\phi(z)\,dz
 =a^2(4\Phi(\sqrt{1+a^2})-3)+4\sqrt{1+a^2}\,\phi(\sqrt{1+a^2}).
$$
This follows by splitting the Gaussian integral at $\pm\sqrt{1+a^2}$ and bounding the cutoff derivative terms by Gaussian tails. In particular $h^2 n\to4\phi(1)$. Away from zero width the gain is continuous and strictly positive because a nonzero compactly supported test function cannot solve $f''=\eta^2 f$.

The difference equals $w\mathbb E[g_h(t-L-S_2)-g_h(t-L-S_3)]$ plus a smooth background difference $O(d(p+q+d))$. The latter follows by Taylor expansion in $d$ and cancellation of $\mathbb EV$. Since $\sup|\phi'|=\phi(1)$, the absolute prime contrast is at most $wdh^{-2}\phi(1)$. At widths bounded away from zero it is $O(d(p+q+d))$. At $h=q,t=L$, Taylor expansion gives contrast $-wdq^{-2}\phi(1)(1+o(1))$. It follows that the sharp asymptotic raw radius is
$$
 \delta_H^*=\frac{w}{8}d(1+o(1)).
$$
If $h/q$ has a positive finite limit, the contrast multiplied by $h^2/(wd)$ is asymptotic to $[(y-s)\phi(y-s)-(y+s)\phi(y+s)]/2$, with $y=(t-L)/h$ and $s=q/h$. Its absolute maximum $\phi(1)$ requires $(y,s)=(0,1)$, since both derivative terms must attain opposite extrema. If $h/q\to0$, the two separated sign clusters each carry mass $1/2$, and one is uniformly remote in units of $h$ at every center. The resulting radius has limsup at most $wd/16$. If $h/q\to\infty$, unbiased cancellation gives $o(d)$ radius. The bound $|\mathbb Eg_h(t-L-S_2)-\mathbb Eg_h(t-L-S_3)|\le\phi(0)/h$ also gives $o(d)$ radius when $h=o(d)$. These estimates prove that every asymptotically optimal single extraction has $h/q\to1$ and $(t-L)/h\to0$.

The complete bilateral prime Gaussian tails obey $O(h^{-1}e^{-c'/h^2})$, and their two-clock contrast obeys $O(dh^{-3}e^{-c'/h^2})$, by splitting the Gaussian exponent between the fixed gap from the other atoms and a summable weight $(1+\log n)^2 n^{-1/2}e^{-(\log n-O(1))^2/4}$. At the actual registered prefix $q\sim\kappa\lambda^2\epsilon^2/2$, $d\sim2\kappa\delta_0\lambda^2(1-\lambda^2)\epsilon^4$. The uniform lag bound $M\sim\kappa\delta_0\epsilon^4/2$ therefore gives maximal raw tolerance $w\kappa\delta_0\epsilon^4/16+o(\epsilon^4)$ at $\lambda=1/\sqrt2$, with $h\asymp\epsilon^2$. Multiplying the output by its peak-normalization factor multiplies the noise gain by the same factor. The normalized record $F_\eta=(\eta/Z)H$ instead scales the raw radius by $\eta/Z$.

For the finite-height catalog with original weights, the uniform omitted-zero error equals $E_T=\sum_{|\gamma|>T}m_\gamma/(\eta^2+\gamma^2)$, with equality at zero before clock averaging. Stieltjes integration using the classical zero-counting estimate gives
$$
 E_T=\frac{\log(T/(2\pi))+1}{\pi T}+O_\eta(\log T/T^2).
$$
A rigorous sufficient condition at the optimal bandwidth is $\delta_H+E_T<(w/8-o(1))d$, for example $T\epsilon^4/\log T\to\infty$ with a fixed raw-error margin on the branch. This tail payment uses a uniform error bound, and the deterministic finite catalog may admit finer cancellation. The frozen RH input supplies the real signed actual-zero interpretation of the explicit formula. The minimax statement concerns a single scalar Gaussian extraction of a raw record with adversarial uniform error. Joint scans and other estimators require their own noise analysis.

### Sharp raw-record discrimination at the prime cusp

On a fixed positive neighborhood of $L=\log2$ excluding every other prime-power atom, the same explicit formula implies
$$
 H(s)=\tfrac w2|s-L|+R(s),\qquad R''(s)=\eta^2H(s)-B(s),\qquad w=\frac{\log2}{\sqrt2}.
$$
Indeed the signed-zero sum defining $H$ converges uniformly by classical zero counting and is continuous. Its distributional second derivative is $\eta^2H-B+w\delta_L$. Subtracting $w|s-L|/2$ cancels the atom. The residual has continuous second derivative on the neighborhood, because a distribution with prescribed continuous second derivative differs from its double primitive only by an affine function. In particular $R'$ is Lipschitz on each smaller closed aperture together with every sufficiently small translation of it.

Keep $S_3=Up+Vq$ and $S_2=Up+V(q+d)$ with $\mathbb EV=0$, $q,d>0$, and $p,d=o(q)$; write $H_i(s)=\mathbb EH(s-S_i)$. The smooth residual contrast is uniformly $O(d(p+q+d))$ on the aperture. To see this, differentiate in the displacement from $q$ to $q+d$ and subtract the vanishing term $-\mathbb EV\,R'(s)$. The Lipschitz bound on $R'$ then gives the estimate after integration. The cusp contrast has absolute value at most $wd/2$ by the reverse triangle inequality. At $s=L$, as soon as $p<q$, each individual sign pair gives $|Up+V(q+d)|-|Up+Vq|=d$. In fact the same equality holds throughout $|s-L|\le q-p$. Hence
$$
 \|H_2-H_3\|_{L^\infty(\text{aperture})}
   =\tfrac w2 d+O(d(p+q+d)).
$$
The two full-record uniform error balls of radius $\delta_H$ intersect exactly when $2\delta_H\ge\|H_2-H_3\|_\infty$: necessity follows from the triangle inequality, and sufficiency uses their pointwise midpoint. Consequently the sharp raw-record discrimination radius is
$$
 \delta_{H,\mathrm{raw}}^*=\tfrac w4 d(1+o(1)).
$$
One raw evaluation at $L$ achieves this asymptotic radius, uniformly over the joint sign law. It is twice the optimum $wd/8$ for a single Gaussian extraction of the differential explicit-formula signal. The difference arises from the derivative noise gain in that extraction. The original zero record retains the cusp directly.

Using the uniform actual prefix lag $M\sim\kappa\delta_0\epsilon^4/2$ and the same unbiased translation estimate for all prefixes, the sharp aperture-based raw-record radius optimized over the registered prefix is $w\kappa\delta_0\epsilon^4/8+o(\epsilon^4)$, attained asymptotically at $\lambda=1/\sqrt2$. This assumes the common absolute spectral coordinate $L$ is calibrated. The original-weight finite catalog and instrument noise together give a sufficient condition $\delta_H+E_T<(w/4-o(1))d$ at that center, with the omitted-zero bound $E_T$ above. Neither the explicit-formula derivative nor a Gaussian bandwidth is needed in this raw test, although the RH input remains necessary for the stipulated real signed actual-zero interpretation. Normalization by $\eta/Z$ multiplies the radius by $\eta/Z$.

## Finite-height quartic phase resolution and compensated prime resonance {#ou-induced-scalar-prime-resonance}

`ARGUED` Let the full absolute signed reset-lag range of the exact scalar registration be $[0,M]$, where $M=(\kappa\delta_0/2)\epsilon^4+o(\epsilon^4)$. For a nonempty finite height cutoff count the positive ordinates with multiplicity and define $K_T(u)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma u)$, $\mu_j=N(T)^{-1}\sum\gamma^j$, $D_T(M)=\max_{0\le u\le M}(1-K_T(u))$ and $Z=TM$. For $Z\le\pi$ the maximum occurs at $u=M$ since every cosine term decreases on that interval. The exact finite-height bounds are
$$
 \frac{\mu_2M^2}{2}-\frac{\mu_4M^4}{24}\le D_T(M)\le\frac{\mu_2M^2}{2},\qquad
 \left|D_T(M)-\frac{\mu_2M^2}{2}+\frac{\mu_4M^4}{24}\right|\le\frac{\mu_6M^6}{720}.
$$
Also $D_T(M)\ge(\mu_2M^2/2)\operatorname{sinc}^2(Z/2)$ for $Z\le\pi$, by the exact cosine half-angle identity. For all $M$, let $b_T=\sup_{0\le x\le1}|N(Tx)/N(T)-x|$ and $H(Z)=1-\min_{0\le z\le Z}\operatorname{sinc}z$. Stieltjes integration by parts gives
$$
 K_T(z/T)-\operatorname{sinc}z=z\int_0^1\sin(zx)[N(Tx)/N(T)-x]dx.
$$
Hence $|D_T(M)-H(Z)|\le b_T\int_0^Z|\sin z|dz\le b_T\min(Z^2/2,Z)$. In particular for $Z\le\pi$, $|D_T(M)-Z^2/6|\le b_T Z^2/2+Z^4/120$. More precisely the Riemann–von Mangoldt estimate gives $N(Tx)/N(T)-x=(T/(2\pi N(T)))x\log x+O(T^{-1})$ uniformly on $[0,1]$. Consequently $b_T=T/(2\pi eN(T))+O(T^{-1})$. Substitution in the Stieltjes integral gives the first relative counting correction at small $Z$: $D_T(M)=(1-\operatorname{sinc}Z)+(T/(2\pi N(T)))Z^2/9+O(Z^4/\log T+Z^2/T)$. Here the coefficient follows from $\int_0^1x^2\log x\,dx=-1/9$. At fixed height the leading coefficient $\mu_2/2$ is exact. A certified finite range of $M$ can be inserted in these inequalities directly. The branch asymptotics specify its limiting quartic scale.

### Prime-two carrier and a finite arithmetic comparison {#ou-induced-scalar-prime-carrier}

Write $\ell=\log2$, $u_0=\log(9/8)$, $j(z)=\int_0^1e^{izt}dt$, and $x=2e^u$ for $|u|\le u_0$, $T\ge2$. The nearest prime power to $x$ is uniquely two. Use the frozen critical-line theorem [@thm-ou-ch03-imported-rh] and the uniform moving-base Landau inequality of [Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). Define the compensated zero carrier
$$
 R_T(u)=-\frac{2\pi\sqrt{x}}{\ell T}\sum_{0<\gamma\le T}e^{i\gamma\log x}.
$$
Multiplying the stated Landau inequality by $-2\pi/(\ell T)$ gives, uniformly on this interval,
$$
 |R_T(u)-j(Tu)|\le E_T,\qquad E_T=\frac{2\pi10^6}{\ell T}\left[\frac94\log^2(27T/4)+2\log(2T)\right].
$$
Here $16/9\le x\le9/4$ and $1/\log x<2$. The signed gain is essential. For either fixed sign $V$, the real carrier deficit $\Re R_T(0)-\min_{0\le s\le M}\Re R_T(Vs)$ differs from $H(TM)$ by at most $2E_T$ when $M\le u_0$. Thus it detects the quartic lag on the same limiting $T\epsilon^4$ scale.

An arithmetic prime-side report uses the absolutely convergent Dirichlet series
$$
 P_T(u)=\frac4\ell\sum_{n\ge2}\frac{\Lambda(n)}{n^2}j(T\log(x/n))
 =\frac4{\ell T}\int_0^T e^{it\log x}\left[-\frac{\zeta'}{\zeta}(2+it)\right]dt.
$$
The equality follows by absolute convergence. Its term $n=2$ is $j(Tu)$, and for $n\ge3$ one has $|\log(x/n)|\ge\log(4/3)>1/4$. Since $|j(Tv)|\le2/(T|v|)$ and $|\Re j(Tv)|\le1/(T|v|)$, while $\sum_{n\ge3}\Lambda(n)/n^2\le(\log2+1)/2$, it follows that $|P_T(u)-j(Tu)|<40/T$ and $|\Re P_T(u)-\operatorname{sinc}(Tu)|<20/T$. In complex norm the tail above an integer $Y\ge3$ is at most $32(\log Y+1)/(\ell T Y)$, by integration of $\log t/t^2$. These arithmetic bounds are unconditional. The preceding critical-line comparison gives $|R_T-P_T|\le E_T+40/T$.

A symmetric real prime report retains a relative quadratic signal. For $|z|\le T/8$ set
$$
 L_P(z)=\Re P_T(0)-\tfrac12[\Re P_T(z/T)+\Re P_T(-z/T)].
$$
For $n\ge3$, $|T\log(2/n)+w|\ge T/8$ when $|w|\le T/8$. Integration by parts in $\operatorname{sinc}''(s)=-\int_0^1t^2\cos(st)dt$ gives $|\operatorname{sinc}''(s)|\le2/|s|$. The off-resonance weights sum to less than five, so the symmetric second difference gives $|L_P(z)-(1-\operatorname{sinc}z)|<40z^2/T$. Truncation above $Y$ in this difference costs at most $32z^2(\log Y+1)/(\ell TY)$. The odd imaginary report $I_P(z)=[\Im P_T(z/T)-\Im P_T(-z/T)]/2$ satisfies the analogous linear error bound $|I_P(z)-(1-\cos z)/z|<80|z|/T$ and a tail bound $64|z|(\log Y+1)/(\ell TY)$, because $|(\Im j)'(s)|=|\int_0^1t\cos(st)dt|\le2/|s|$. The limiting functions extend continuously at zero, and the odd one retains the signed lag.

### Relative small-signal bounds for the actual zero carrier {#ou-induced-scalar-prime-carrier-relative}

The same relative bounds can be recovered on the zero side using only the stated uniform Landau estimate and finite frequency support. Fix a positive $Z_0$ and put $F(z)=R_T(z/T)-j(z)$. For $|z|\le Z_0+1$, direct differentiation gives
$$
 |F^{(k)}(z)|\le C_{k,T}=\frac{2\pi\sqrt2N(T)}{\ell T}e^{(Z_0+1)/(2T)}(1+1/(2T))^k+\frac1{k+1},
$$
using $R_T(z/T)=-(2\pi\sqrt2/(\ell T))e^{z/(2T)}\sum e^{i\gamma\ell}e^{i\gamma z/T}$ and the integral for $j$. Thus each fixed $C_{k,T}=O(\log T)$. For sufficiently large $T$, $Z_0+1\le T u_0$ and $|F|\le E_T$ throughout this interval. Centered differences with $0<h\le1$ and Taylor's integral remainder give
$$
 |F''(z)|\le4E_T/h^2+C_{4,T}h^2/12,
 \qquad |F'(z)|\le E_T/h+C_{3,T}h^2/6
$$
for $|z|\le Z_0$. Take $h=(48E_T/C_{4,T})^{1/4}$ and $h=(3E_T/C_{3,T})^{1/3}$ respectively, both at most one for sufficiently large $T$. For the symmetric real and odd imaginary compensated zero reports
$$
 L_R(z)=\Re R_T(0)-\tfrac12[\Re R_T(z/T)+\Re R_T(-z/T)],\qquad
 I_R(z)=\tfrac12[\Im R_T(z/T)-\Im R_T(-z/T)],
$$
we obtain the relative error bounds
$$
 \left|L_R(z)-(1-\operatorname{sinc}z)\right|\le z^2\sqrt{E_TC_{4,T}/3},\qquad
 \left|I_R(z)-\frac{1-\cos z}{z}\right|\le\frac{3^{2/3}}2|z|E_T^{2/3}C_{3,T}^{1/3}.
$$
The coefficients of $z^2$ and $|z|$ on the right tend to zero at orders $O(T^{-1/2}\log^{3/2}T)$ and $O(T^{-2/3}\log^{5/3}T)$. Thus even when $TM\to0$, the even carrier deficit has the sharp relative quadratic law $L_R(TM)\sim (TM)^2/6$ and the odd carrier has $I_R(\pm TM)\sim\pm TM/2$. The peak sign information is supplied by the coherent imaginary quadrature.

For operational errors, the unamplified zero carrier $m_T(u)=N(T)^{-1}\sum e^{i\gamma\log x}$ obeys $R_T(u)=-m_T(u)/G_T(u)$, with $G_T(u)=\ell T/(2\pi\sqrt{x}N(T))\sim\ell/(\sqrt2\log T)$ as $u\to0$. A raw complex report error $\eta$ therefore contributes at most $\eta/G_T(u)$ to its compensated value. The symmetric real relative signal requires raw accuracy $o((TM)^2/\log T)$ and the odd relative signal $o(TM/\log T)$ for vanishing $TM$. For fixed positive $TM$ their raw accuracy scale is $1/\log T$. These stated models use a calibrated map from the signed reset to the carrier displacement and, for the odd report, a phase-sensitive receiver. The full zero list is counted with multiplicity, and the moving-base estimate uses the frozen RH input explicitly.
