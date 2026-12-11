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
