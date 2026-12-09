# Recorded Frames and Common-Clock Equivalence

## When the frame label is hidden

Apply a known return to an unoriented direction prepared with an independent random frame $F_j$ of weight $w_j$. Write $f_{i,j}=f_i\circ F_j^{-1}$ for the preparation at calibrated cutoff $i$. If the frame label is omitted, the input density is $\bar f_i=\sum_j w_j f_{i,j}$. This averaging commutes with spherical heat blur. The calibrated grids and angular coefficients are those of the preceding chapter. [Observer invariance for common-clock tangent returns](appendix-a-common-clock-two-axis-observation.md)

On an open arc of the common arrangement of all rotated grids, choose one conormal and call the two limiting densities $a_j,b_j$ for frame $j$. The hidden density has levels $a=\sum_jw_j a_j$ and $b=\sum_jw_j b_j$. The jump is the signed sum $\sum_j w_j(b_j-a_j)$, so coincident arcs with opposite weighted jumps can cancel. These are the levels to use in the edge formulas for the sharp Hellinger slope, the smoothed Poisson affinity and the Gaussian information. The leading formulas still hold when circles are tangent. Trim a fixed arclength $\varepsilon$ near their finitely many intersection points and apply the separated-edge argument on the remainder. Width-$d$ tubes of the removed arcs have area $O(\varepsilon d+d^2)$, and the width-$h$ heat profiles and scaled score integrals have the corresponding bound after the Gaussian tail estimate. Let the angle or heat scale tend to zero and then let $\varepsilon\to0$.

When frames share no open edge arc and all calibrated densities lie in $[1-\epsilon,1+\epsilon]$, each hidden jump along a frame-$j$ arc is $w_j$ times its recorded jump. The sharp and smoothed root-density contrasts have denominators given by the squared sum of two root densities. The Gaussian term has a single density in the denominator. In each case the hidden contribution therefore carries weight $w_j^2$ times a factor between $(1-\epsilon)/(1+\epsilon)$ and its reciprocal, while recording the label gives weight $w_j$. For equal frame weights the hidden-to-recorded ratio of each directional slope, critical affinity exponent or Gaussian quadratic form lies between these factors divided by the menu size.

### An exact finite ambiguity with isotropic Gaussian information

Let $G$ be the group of 24 orientation-preserving signed coordinate permutations conjugated by the rotation of quaternion $(1,3,5,7)/\sqrt{84}$. Its frame matrices are rational. The five unsigned plane-normal directions of the grid are represented by $x,y,x+y,x-y,z$. Exact integer arithmetic shows that their 120 images under $G$ are distinct, so grids from different frames have no coincident circles. With equal weights and hidden labels, each cutoff density keeps nonzero edge jumps. Interval replay gives $\epsilon<0.0062$ at both calibrated cutoffs. Hence every directional sharp slope, critical affinity exponent and Gaussian information value is between $4.1\%$ and $4.3\%$ of its fully recorded value for this menu.

The hidden density is invariant under $G$ because the group permutes the frames. Its Gaussian information is a positive scalar tensor, since sign changes and cyclic coordinate permutations force that tensor to be scalar in the conjugated coordinate basis. The sharp-boundary norm still has the finite-grid cusp at an axis perpendicular to any supporting plane with nonzero jump.

The stabilizer is exactly $G$. It is closed by continuity of rotations in $L^1$. An infinite stabilizer would have a nonzero Lie algebra invariant under conjugation by $G$. The action of $G$ on axes is irreducible, by the coordinate sign changes and cyclic permutations, so this would give all of $\mathrm{SO}(3)$ and force a constant law. A finite rotation group containing $G$ must equal it. The cyclic and dihedral cases preserve a common unoriented axis, and of the polyhedral orders $12,24,60$ only $24$ is divisible by $24$. Thus two returns $R,S$ have identical complete hidden output laws exactly when $S^{-1}R\in G$. This gives the classes $RG$ in $\mathrm{SO}(3)/G$. Spherical heat blur preserves the same stabilizer because its harmonic multipliers are strictly positive. When the frame is recorded, equality of the conditional output laws forces equality of the returns by calibrated identification.

### Selecting exact equivalences among the physical returns

Use the four loop pairs of types $1,2,1,2$ in the common-clock schedule. Denote by $A=R_1$ the return that activates pair 1, by $B=R_2R_1$ the return that activates pairs 1 and 2, and by $C=R_1R_2$ the return that activates pairs 2 and 3. Their scalar clocks agree pointwise. Write $c=16383/16385$, $s=256/16385$ for the scalar and vector magnitudes of the one-pair spin lifts in the registered perpendicular axes $x,y$. The relative axes of $A^{-1}B$ and $C^{-1}B$ are respectively
$$
p=(0,c^2-s^2,-2cs),\qquad q\ \parallel\ (s,-s,-c).
$$
The first is the result of conjugating $R_2$ by $R_1$. For the second, the spin lifts of $C$ and $B$ differ only in their signed $z$ component. The vector part of $C^{-1}B$ is $2s^2(cs,-cs,-c^2)$. The axes are nonparallel and both relative angles are between zero and $\pi$.

Average the preparation over independently drawn rotations about an axis $a$ with the label omitted. The resulting even density depends only on $a\cdot x$. If it is nonconstant, its stabilizer consists precisely of rotations preserving the unoriented line of $a$. Indeed, an additional symmetry would conjugate the axial circle to one with a nonparallel axis. The two generators and their bracket span the rotation Lie algebra and would force a constant density. Rotations reversing the axis already preserve the law by its evenness.

The axial average preserves $\mathbb E[(\widehat a\cdot X)^2]$ for the unit representative $\widehat a$. Integrating the two moment matrices on the 64 cells and contracting with the exact axes gives signed deviations from $1/3$ of about $-9.17873\cdot10^{-5}$ and $+1.57335\cdot10^{-5}$ for $p,q$ at $4597.82$, and $-8.65443\cdot10^{-5}$ and $+1.85524\cdot10^{-5}$ at $4597.83$. The interval replay certifies all four deviations as nonzero. Therefore hidden averaging about $q$ gives the exact classes $\{B,C\}$ and $\{A\}$ on the three physical returns. Hidden averaging about $p$ instead gives $\{A,B\}$ and $\{C\}$. A rotation of angle strictly between zero and $\pi$ preserves an unoriented axis only when it is its own rotation axis. These exact classes also hold after common finite-time spherical heat blur.

## Resolution when the hidden axial registration tilts

Keep the physical comparison fixed and let $a_0$ be its nominal cancelling axis $p$ or $q$. Tilt the hidden axial average to a calibrated axis $a$ at angle $\varepsilon$ from $a_0$. If the relative return has angle $\theta_*$, the two output axes have unoriented separation
$$
\beta=2\arcsin(|\sin(\theta_*/2)\sin\varepsilon|).
$$
This follows from $a\cdot Qa=1-2\sin^2(\theta_*/2)\sin^2\varepsilon$ for the relative rotation $Q$, with the dot product positive for small tilt. The two physical relative angles are fixed and nonzero here, so $\beta$ and $\varepsilon$ are comparable. At zero tilt the laws agree. At small nonzero tilt, for either calibrated cutoff,
$$
H^2\asymp \beta^2\log(1/\beta)
$$
with no heat blur. At fixed positive heat width the corresponding order is $\beta^2$. The testing sample size for error at most $\delta<1/4$ is of order $\log(1/\delta)/H^2$.

For the sharp lower bound use the southern latitude $z=-3/4$. Its height under the axial coordinate $u=a\cdot x$ attains a maximum $t_a=-3a_z/4+\sqrt7\,\sqrt{a_x^2+a_y^2}/4$. At the nominal axis this maximum lies at azimuth edge 2 for $p$ and 7 for $q$. The exact interval replay separates its height by more than $0.004$ from other supporting-circle extrema and other grid vertices. The sum of the two adjacent jumps across the latitude has magnitude greater than $0.0002$ at both cutoffs and nominal axes.

In the local coordinates of height $u$ and azimuth $y$ about $a$, the latitude is the graph of a smooth function with a nondegenerate maximum at $y_a$. At $u=t_a-r$ its two roots have the form $y_a\pm K(a)\sqrt r+O(r)$, where $K(a)>0$. Their derivatives in $u$ are $\mp K(a)/(2\sqrt r)+O(1)$ by smooth inversion of the squared local coordinate. The meridian is a smooth azimuth graph, at distance $O(\varepsilon+r)$ from $y_a$. It lies between the roots when $C\beta\le r\le r_0$, for small fixed $r_0$. The two jump contributions then add in the derivative of the azimuth-averaged density. Their certified jump sum makes this derivative have one sign and magnitude at least $c/\sqrt r$. Other crossings contribute bounded derivatives by the certified height separation. A positive fraction of azimuths shift $u$ by between $c\beta$ and $C\beta$ under the relative axial tilt. Integrating the squared change over $C'\beta\le r\le r_0/2$ gives the lower bound.

For the sharp upper bound, the derivative of axial averaging in a horizontal rotation direction is dominated as a measure by the sum of axial averages of edge arclength. This follows by rotating the edge measure formula for the derivative of a step density. The height pushforward of each circular arc is bounded by that of its supporting circle. Its density has at most inverse-square-root singularities at the two extreme heights by the cosine change of variable. The nominal axes are nonparallel to every supporting-plane normal, so the sinusoid amplitudes are uniformly positive nearby. On any closed interior height interval this gives the same inverse-square-root bound on the averaged density derivative. Squaring the displacement estimate outside height bands of width $O(\beta)$ gives $O(\beta^2\log(1/\beta))$. Inside the bands the integrated derivative gives a square-root modulus, and those bands contribute $O(\beta^2)$.

Near each projected pole the nominal axis lies in one meridian and away from every other edge. If $b$ is the dot product of the tilted axis with the meridian normal, then $b=O(\varepsilon)$. At polar radius $r$ the two cell weights are controlled by the fraction of azimuths satisfying $b\cos r+\sqrt{1-b^2}\sin r\cos\phi>0$. Its derivative in $r$ is $O(\varepsilon/r^2)$ for $r\ge C\varepsilon$. The cap $r\le C'\varepsilon$ contributes $O(\varepsilon^2)$ by boundedness. Outside it the squared displacement integrates to $O(\beta^2\varepsilon^2\int_{C'\varepsilon}r^{-3}dr)=O(\beta^2)$. Bounded positive densities then transfer the two-sided squared displacement estimate to Hellinger distance.

At positive fixed heat width $h$, write the smooth even axial density as $g_{i,a,h}(u)$. The Hellinger expansion is
$$
H_i^2=\frac{\beta^2}{8}\int_{-1}^1(1-u^2)
              \left(\frac{d}{du}\sqrt{g_{i,a,h}(u)}\right)^2du+O_h(\beta^3).
$$
The horizontal rotation derivative contributes a squared azimuthal sine with mean $1/2$, normalized spherical height has density $1/2$, and Hellinger adds its factor $1/2$. The certified degree-two axial moment remains nonzero nearby and is multiplied by $e^{-6h^2}$ under the heat operator. Hence the integral stays positive, giving the stated quadratic order for fixed $h$.

## Joint axial tilt and heat resolution

Keep the physical comparison at its fixed nonzero angle. At either calibrated cutoff, let the hidden preparation axis tilt from its nominal cancellation axis by $\varepsilon$, let $\beta$ be the resulting output-axis separation, and apply spherical heat for time $h^2$. For small $\beta>0$ and $h\ge0$,
$$
H^2\asymp \beta^2\log\frac1{\beta+h},
$$
uniformly over tilt azimuth and the relative sizes of $\beta$ and $h$. The constants may depend on the fixed comparison and cutoff. The logarithm is cut off by $\beta$ when $h\le\beta$ and by $h$ when $h\ge\beta$. The affinity bounds give sample order $\log(1/\delta)/[\beta^2\log(1/(\beta+h))]$ when each error is at most $\delta<1/4$.

For $h\le\beta$, heat commutes with the relative rotation and contracts its unheated squared density displacement in $L^2$. For $h\ge\beta$, split the axial density with smooth cutoffs into an interior height part and two polar parts. On a fixed interior strip, integrating the spherical Gaussian bound in azimuth gives a height kernel bounded by $Ch^{-1}\exp[-c(u-u')^2/h^2]$. The unheated rotation derivative is bounded there by a constant plus finitely many inverse-square-root singularities. Outside bands of width $h$ about those heights its squared norm is $O(1+\log(1/h))$. Inside each band the singularity has $L^1$ norm $O(\sqrt h)$, and its heat image has sup norm $O(h^{-1/2})$, giving bounded squared norm. Integrating the smoothed rotation derivative over the relative angle gives the stated interior upper bound. The unheated polar parts already have squared displacement $O(\beta^2)$ by the two-cell cap estimate, and heat contraction preserves this order. Uniform positive density bounds transfer the squared displacement estimates to Hellinger distance.

### Coefficient of the isolated antipodal cusp pair

Take the certified southern latitude cusp with nominal height $t_0$. Write $R_{\mathrm{lat}}=\sqrt7/4$, let $\Delta_\Sigma$ be the sum of the two adjacent latitude jumps, and set $a_{0,\perp}=\sqrt{a_{0,x}^2+a_{0,y}^2}$. The projected latitude displacement from its maximum is $R_{\mathrm{lat}}\sqrt{a_x^2+a_y^2}\,(1-\cos(\phi-\phi_a))$. At the tangency, original and projected azimuth speeds have ratio $R_{\mathrm{lat}}/\sqrt{1-t_a^2}$. Consequently the singular-side derivative has the form $D(a)/\sqrt s+O(1)$ for $s=t_a-u\ge C\beta$, where $D(a)$ is the signed jump sum times the longitude root coefficient divided by $4\pi$. At the nominal axis this means
$$
D(a_0)^2=\frac{R_{\mathrm{lat}}\Delta_\Sigma^2}{8\pi^2 a_{0,\perp}(1-t_0^2)} .
$$

Let $Z_b$ be the height derivative for the horizontal rotation taking one output axis to the other. On $C(\beta+h)\le s\le s_0$, heating and rotating the cusp germ gives density contrast $\beta D(a)Z_b/\sqrt s$ with error bounded by
$$
C\beta\left[1+(\beta+h)s^{-3/2}+s^{-1/2}\exp(-cs^2/h^2)\right].
$$
Indeed, within height distance $s/2$ the germ varies at rate $O(s^{-3/2})$ and the heat mean displacement is $O(h)$. Outside that window, the one-dimensional Gaussian bound integrates the inverse-square-root weight with the displayed exponential loss. Rotation along the derivation displaces height by $O(\beta)$. The error's square and its cross term contribute $O(\beta^2)$ after integration. The central band of width $O(\beta+h)$ also contributes $O(\beta^2)$. For $h\le\beta$ use the interior square-root modulus and for $h\ge\beta$ use the smoothed derivative bound $O(h^{-1/2})$. On the smooth side outside the central band the bounded derivative and the Gaussian tail again contribute $O(\beta^2)$.

The squared-root contrast carries leading denominator $4g_{a_0}(t_0)$. Continuity at that height follows by integrating the original step density on projected latitude circles, whose intersections with the original boundaries are finite. The squared height speed averages to $(1-u^2)/2$ in azimuth. With normalized height measure $du/2$ and the extra $1/2$ in the Hellinger convention, the antipodal pair contributes leading coefficient
$$
\frac{(1-t_0^2)D(a_0)^2}{16g_{a_0}(t_0)}
=\frac{R_{\mathrm{lat}}\Delta_\Sigma^2}
       {128\pi^2 a_{0,\perp}g_{a_0}(t_0)}
$$
to $\beta^2\log(1/(\beta+h))$. This is strictly positive and gives a lower bound on the full experiment. Splitting the nominal latitude into 4096 angular intervals and enclosing all possible cell densities by ball arithmetic gives the following bounds for the selected cusp pair.

| Comparison | $4597.82$ | $4597.83$ |
|---|---:|---:|
| Added pair | $(5.422,5.425)\cdot10^{-11}$ | $(2.439,2.442)\cdot10^{-11}$ |
| Reversed order | $(5.378,5.383)\cdot10^{-9}$ | $(5.653,5.658)\cdot10^{-9}$ |

In converting from $\beta$ to a preparation tilt, the actual relative rotation angle still enters through $\beta=2\arcsin(|\sin(\theta_*/2)\sin\varepsilon|)$.

## Resolution as the order-reversal axis approaches the grid normal

Let the active angle $\theta$ of the two perpendicular controls tend to zero. Their order-reversal angle is $\theta_*=4\arcsin(\sin^2(\theta/2))$, with nominal axis parallel to $(\sin(\theta/2),-\sin(\theta/2),-\cos(\theta/2))$. Tilt the hidden preparation axis $a$ from this axis by $0<\varepsilon\le c\theta$, with $c$ sufficiently small. Set $\alpha=\sqrt{a_x^2+a_y^2}$ and $\beta=2\arcsin(|\sin(\theta_*/2)\sin\varepsilon|)$. Then $\alpha\asymp\theta$ and $\beta\asymp\theta^2\varepsilon$. At either calibrated cutoff, after heat time $h^2$,
$$
H^2\asymp \frac{\beta^2}{\alpha+h}
        \left[1+\log_+\frac{\alpha}{\beta+h}\right].
$$
The bounds are uniform for sufficiently small $\theta$ and $0\le h\le h_0$. At $\varepsilon=0$ the laws coincide. For equal target sample counts, each error at most $\delta<1/4$ requires the inverse of this order times $\log(1/\delta)$.

On a projected height circle $u=a\cdot x$, write the original height as $z=a_z u+\alpha\sqrt{1-u^2}\cos\psi$. The projected interval of the original latitude $z_0$ has endpoints $u_\pm=a_z z_0\pm\alpha\sqrt{1-z_0^2}$. Within that interval the angular speed of a boundary intersection as $u$ varies has magnitude
$$
\frac{|z_0u-a_z|}
     {(1-u^2)\sqrt{(u-u_-)(u_+-u)}}.
$$
This follows by differentiating the cosine equation. On closed interior height strips the numerator and the factor $1-u^2$ stay bounded away from zero. The latitude intervals are disjoint with fixed separation for small $\alpha$. Interior meridian crossings have bounded speeds, since the longitude map of a projected circle stays close to an azimuthal isometry with its first derivatives. The averaged density derivative is a sum of these crossing speeds multiplied by their jumps and divided by $2\pi$.

For $h\le c_0\alpha$, the interior upper bound follows by cutting off the endpoint singularities at height distance $\max(\beta,h)$. Away from those bands the squared derivative integrates to $O(\alpha^{-1}[1+\log(\alpha/\max(\beta,h))])$. If $h\le\beta$, the central bands have width $O(\beta)$ and the unheated contrast there is $O(\sqrt{\beta/\alpha})$, after which heat contraction applies. If $h>\beta$, the singular parts in the height bands of width $h$ have $L^1$ size $O(\sqrt{h/\alpha})$ and heat image sup norm $O((\alpha h)^{-1/2})$ by the interior Gaussian bound. Their squared derivative energy is $O(1/\alpha)$. Integrating the rotation derivative gives the desired bound.

In the polar caps the original meridians are the only boundaries. If $b$ is the dot product of a meridian normal with $a$ and $\rho=\arcsin|b|=O(\alpha)$, the crossing angles satisfy $\cos\psi=-b\cot r/\sqrt{1-b^2}$ for polar distance $r>\rho$. Their radial derivatives are $O(\rho/r^2)$ for $r\ge2\rho$ and $O((\rho(r-\rho))^{-1/2})$ just above $\rho$. With cap area comparable to $r\,dr\,d\psi$, the large-radius energy is bounded. Truncating the tangent annulus at width $\beta$ gives unheated displacement energy $O(\beta^2[1+\log_+(\alpha/\beta)])$. For $h>\beta$, if $h\le\rho$, the inner annulus of width $h$ has derivative mass $O(\sqrt{\rho h})$ and heat image sup norm $O((\rho h)^{-1/2})$ by the radial Gaussian bound. If $h>\rho$, the region $r\le2\rho$ has derivative mass $O(\rho)$ and heat sup norm $O(\rho/h^2)$. Both give bounded squared norm for the innermost part. The remaining polar energy contributes at most $O(\beta^2[1+\log_+(\alpha/h)])$ after rotating.

For a lower bound at small heat width take the lower projected endpoint of $z_0=-1/2$. The two roots near this endpoint stay in original sectors 2 and 3 for $s=u-u_-\le 2c_1\alpha$. Both signed latitude jumps exceed $0.00086$ at each cutoff by the interval replay. The roots have equal absolute speeds and their signed contributions add regardless of their positions relative to the meridian. After including the bounded meridian terms, the density derivative has fixed sign and magnitude at least $c/\sqrt{\alpha s}$. For $C(\beta+h)\le s\le c_1\alpha$, restrict to an azimuth subsector where the rotation height speed has fixed sign and absolute size bounded below. A heat ball of radius $h$ preserves that sign and order. The Gaussian tail from the same endpoint is bounded by $C\exp(-cs^2/h^2)/\sqrt{\alpha s}$, from the other endpoint by $Ch^{-1}\exp(-c\alpha^2/h^2)$, and from the other latitude intervals by an exponentially small term. These follow by splitting the endpoint integral at $s/4$ and using the fixed separation for other latitudes. Increasing $C$ and decreasing $c_0,c_1$ preserves the lower order. Integrating the squared displacement yields a positive multiple of $(\beta^2/\alpha)[\log(\alpha/(\beta+h))-C']$. In this regime the logarithm can be taken larger than a fixed constant.

For $h\ge c_0\alpha$, the axial line law is an average of rotated step densities, so the heated first and second rotation derivatives have $L^2$ norms $O(h^{-1/2})$ and $O(h^{-3/2})$ by the heated edge-measure bounds. The band means adjacent to $z=-3/4$ differ by more than $0.00035$ at both cutoffs. The projected circles on either side outside a width-$O(\alpha)$ interval sample those band means to error $O(\alpha)$, by the interior azimuth Jacobian. Choose heights a sufficiently large fixed multiple of $h$ on either side. The smoothed profiles at these heights still differ by a positive amount by the Gaussian tail bound. Cauchy–Schwarz across that interval gives squared height-derivative energy at least $c/h$, which also bounds the horizontal rotation derivative below by its azimuthal second moment. The $L^2$ Taylor error $O(\beta^2h^{-3/2})$ is negligible since $\beta/h\to0$ uniformly. Therefore the squared displacement is of order $\beta^2/h$ in this regime. The uniform bounds on the densities transfer the two regimes to Hellinger distance.

## Resolution as the added-pair axis approaches the horizontal

For the one-pair and two-pair comparison the nominal cancellation axis is $(0,\cos\theta,-\sin\theta)$. Let the actual hidden axis $a$ differ by $0<\varepsilon\le c\theta$, with $c$ small. Write $\alpha=\sqrt{a_x^2+a_z^2}\asymp\theta$. The output line separation is $\beta=2\arcsin(|\sin(\theta/2)\sin\varepsilon|)\asymp\theta\varepsilon$, so $\beta=O(\alpha^2)$. At either certified cutoff the squared Hellinger distance obeys, uniformly for small $\theta$ and $h$,
$$
H^2\asymp
\begin{cases}
\displaystyle \frac{\beta^2}{\alpha}
        \left[1+\log\frac{\alpha}{\beta+h}\right], & 0\le h\le c_0\alpha,\\[6pt]
\displaystyle \beta^2\left[1+\log(1/h)+\frac{\alpha^2}{h^3}\right],
        & c_0\alpha\le h\le h_0 .
\end{cases}
$$
Here $c_0,h_0$ are sufficiently small fixed constants. At zero tilt the output laws agree. For two known candidates with each testing error at most $\delta<1/4$, the sample order is the reciprocal of this expression times $\log(1/\delta)$.

### A thin equatorial profile

The original boundary that collapses is the great circle $y=0$. Let $b$ be a limiting transverse unit direction in that plane, near $+z$, and let $x(w)$ parametrize the great circle so $b\cdot x(w)=\cos w$. At a regular point of this circle let $J_i(w)$ be the positive-$y$ density minus the negative-$y$ density at cutoff $i$. It obeys $J_i(w+\pi)=-J_i(w)$, and the two side means coincide at a common value $m_i$. If $g_{i,a}$ is the axial average, then at height $u=\alpha\xi$ its limit is $m_i+P_{i,b}(\xi)$, with
$$
P_{i,b}(\xi)=\frac1{2\pi}\int_0^{2\pi}J_i(w)\mathbf 1_{\cos w>-\xi}\,dw.
$$
Indeed, using the transverse frame vector $(e_y-a_ya)/\alpha$, the original $y$ coordinate divided by $\alpha$ along this ring tends to $\xi+\cos w$. The conditional density converges outside the angle thresholds and the finitely many grid vertices. The bound $O(\sqrt\eta)$ for the angular measure of $|\xi+\cos w|\le\eta$, uniform in $\xi$, gives uniform convergence on bounded rescaled intervals along a converging transverse frame. Antipodal symmetry makes $P_{i,b}$ even, supported on $[-1,1]$, and of signed integral $b\cdot M_i$, where $M_i=(2\pi)^{-1}\int J_i(w)x(w)\,dw$.

On each original height band $[z_-,z_+]$, let $J_+,J_-$ be the meridian jumps on its positive-$x$ and negative-$x$ halves. Integrating on $y=0$ gives contributions $(J_+-J_-)(z_+-z_-)/(2\pi)$ to $(M_i)_x$ and $(J_++J_-)(\sqrt{1-z_-^2}-\sqrt{1-z_+^2})/(2\pi)$ to $(M_i)_z$. Both cutoffs have $(M_i)_x$ in $(0.00053,0.00056)$ and $(M_i)_z$ in $(-0.00082,-0.00072)$ by interval arithmetic. Thus the signed mass is negative and separated from zero for the permitted transverse directions.

### Heat widths below and above the meridian scale

In the interior projected height strip the collapsing boundary $y=0$ has endpoints $\pm\alpha$ and root speed $|a_y|/[(1-u^2)\sqrt{\alpha^2-u^2}]$. Every other circle has amplitude bounded below. Near the projected poles only the old great circles $x=0$ and $z=0$ can meet the caps, so the polar estimates from the order-axis proof apply to each. For $h\le c_0\alpha$, truncate the collapsing endpoint singularities at $\max(\beta,h)$ as in that proof. They give the interior energy upper bound $\alpha^{-1}[1+\log(\alpha/(\beta+h))]$ after dividing squared displacement by $\beta^2$. At the upper endpoint the old roots lie in the southern polar band, near the original south pole. Each half-meridian jump and their sum are certified nonzero. Their equal root speeds yield a signed derivative of order $1/\sqrt{\alpha r}$ at distance $r=\alpha-u$ below the endpoint, with at most one switch when a root crosses the old pole. Omitting distances within a factor of two of that switch costs at most $\log 4$ of logarithmic length. On the remaining $C(\beta+h)\le r\le c_1\alpha$, the signed derivative survives heat by the same local Gaussian bounds. Integrating its squared rotation displacement gives the matching lower bound.

For $h\ge c_0\alpha$, reflect the positive-$y$ input into the other hemisphere, axially average it to $g^+_{i,a}$, and put $B_a(u)=g^+_{i,a}(|u|)$. The residual $e_a=g_{i,a}-B_a$ is supported on $[-\alpha,\alpha]$ since the ring at $u\ge\alpha$ lies on one side of the original plane. The rescaled profile gives $\|e_a\|_1=O(\alpha)$ and signed integral of magnitude at least $c\alpha$. The regular part $B_a$ has no collapsing jump. Its heated rotation derivative has squared norm $O(1+\log(1/h))$ by the noncollapsed interior and polar bounds, and its heated height derivative stays bounded in a fixed equatorial strip. The pulse has heated $L^2$ norm $O(\alpha/\sqrt h)$ by the Gaussian height bound, so applying one rotation derivative at half heat time gives squared energy $O(\alpha^2/h^3)$.

For the lower bound on regular energy, the maxima of $z=\pm3/4$ merge at height $\sqrt7/4$ on the nominal horizontal axis. Their common signed weight is the sum of the four polar-minus-interior jumps from sectors $1,2,5,6$ in the southern address rows. The replay verifies absolute sum greater than $0.0031$ and separation from unrelated projected critical heights. Their two endpoints move by $O(\alpha)$. At distance $r\ge Ch$ below the common nominal height, the derivative is $D/\sqrt r+O(1+\alpha/r^{3/2})$ with nonzero $D$, by the latitude crossing formula and the identical limiting geometric weights at opposite latitudes. Heat adds $O(1+h/r^{3/2})$ and the pulse has only an exponentially small tail here. This yields squared energy at least $c\log(1/h)$.

If $\alpha^2/h^3\ge\log(1/h)$, heat conservation and Gaussian tails give a height within $O(h)$ of the equator with heated pulse amplitude at least $c\alpha/h$, and another height a larger fixed multiple of $h$ away with much smaller amplitude. The regular part varies only by $O(h)$ between these heights, absorbed since $\alpha/h^2\to\infty$ in this regime. Cauchy–Schwarz over their separation gives derivative energy at least $c\alpha^2/h^3$. Thus the total derivative energy has the stated two-term order. Applying the derivative upper bound at half heat time and the heat operator gradient bound gives a second rotation derivative of $L^2$ norm at most $C/h$ times the first derivative's order. The finite rotation Taylor error is therefore relatively $O(\beta/h)$, which tends to zero uniformly. Uniform positive density bounds convert the squared displacements to Hellinger distances.

### Comparing the two physical changes at equal tilt

Give the two experiments the same tilt magnitude $0<\varepsilon\le c\theta$ from their own nominal axes. At widths $h\lesssim\theta$ their squared Hellinger ratio $H_{\mathrm{added}}^2/H_{\mathrm{order}}^2$ is of order $\theta^{-2}$. The logarithms in their thin-band formulas are comparable. When $h\le\theta\varepsilon$, their difference is at most $\log(1/\theta)$, which is controlled by $1+\log(1/\varepsilon)$, and for larger $h$ the denominators inside the logarithms are comparable. At widths above a fixed sufficiently large multiple of $\theta$, the ratio is of order $\theta^{-2}h[1+\log(1/h)]+h^{-2}$. Its minimum over the allowed widths has order $\theta^{-4/3}[1+\log(1/\theta)]^{2/3}$, attained up to constants at $h$ of order $\theta^{2/3}[1+\log(1/\theta)]^{-1/3}$. The two terms balance there, and $h[1+\log(1/h)]$ increases for $h<1$. The order-reversal sample count exceeds the added-pair sample count by these same orders.

## Fisher coefficients at the balanced horizontal width

Consider the horizontal-limit preparation with $\alpha/h\to0$ and $h\to0$. Along a convergent transverse direction $b$ near $z$, let $M=b\cdot M_i$ be the signed mass of the rescaled equatorial profile and $m_i$ the common positive side mean. The heated equatorial contribution at $u=ht$, multiplied by $h/\alpha$, tends to $M\varphi_2(t)$, where $\varphi_2$ is the centered normal density of variance two. The height derivative, multiplied by $h^2/\alpha$, tends to $M\varphi_2'(t)$. The local heat-kernel expansion in the height coordinate gives these limits, because the pulse support $|u'|\le\alpha$ collapses at scale $h$ and its signed mass divided by $\alpha$ tends to $M$. The Gaussian derivative bound controls the integral tails. The full heated density in this central window tends to $m_i$.

For Fisher information of a unit horizontal rotation, the height speed squared has azimuthal average $(1-u^2)/2$. The height measure is $du/2$. The pulse contribution therefore equals $\alpha^2/h^3$ times a coefficient tending to
$$
C_i(b)=\frac{(b\cdot M_i)^2}{4m_i}\int_{\mathbb R}\varphi_2'(t)^2\,dt
      =\frac{(b\cdot M_i)^2}{32m_i\sqrt{2\pi}}.
$$
The cross term with the regular derivative is $O(\alpha/h)=o(1)$, since the latter is bounded in the equatorial strip, the pulse derivative has $L^1$ norm $O(\alpha/h)$, and its tail outside the strip is exponentially small. Replacing the full density by the regular density in the regular Fisher denominator changes its integral by $o(1)$ for the same reason.

### The four regular cusp pairs

At the nominal axis $a=y$, the remaining positive critical heights are $t_k=\sqrt{1-z_k^2}$ for $z_k=-(3-k)/4$, $k=0,1,2$, and $t_{\mathrm{mer}}=1/\sqrt2$. The three latitude heights combine maxima from opposite latitude circles. With $f(k,j)$ the density at southern address $8k+j$, their polar-minus-interior weights are
$$
W_k=\sum_{j\in\{1,2,5,6\}}\bigl[f(k,j)-f(k+1,j)\bigr].
$$
The remaining height combines the maxima from $x=y$ and $x=-y$. The extra caps before that endpoint have outside sectors $0,3$ and inside sectors $1,2$ on the southern equatorial band, with the northern values taken from the sectors shifted by four. Hence its weight is
$$
W_{\mathrm{mer}}=f(3,0)-f(3,1)+f(3,3)-f(3,2)+f(3,4)-f(3,5)+f(3,7)-f(3,6).
$$
For a supporting circle of radius $R$ and projected amplitude $A$ with maximum at height $t$, the squared longitude root coefficient is $2R^2/[A(1-t^2)]$. The height derivative coefficient is that root coefficient times the signed jump sum divided by $4\pi$. Thus the logarithmic Fisher coefficient of all ordinary cusp pairs is
$$
K_i=\sum_{k=0}^2\frac{t_k W_k^2}{16\pi^2 g_{i,y}(t_k)}
     +\frac{W_{\mathrm{mer}}^2}{16\pi^2 t_{\mathrm{mer}}g_{i,y}(t_{\mathrm{mer}})}.
$$
The antipodal pairs and the height probability measure are included. The endpoints split by $O(\alpha)$ as the axis moves, within the heat scale. On the singular side at distance $s\ge Ch$, their summed derivative has the nominal coefficient times $s^{-1/2}$ with error $O(1+(\alpha+h)s^{-3/2})$ after heat. Its error contributes bounded energy and a bounded cross integral. Width-$O(h)$ neighborhoods supply bounded energy by the truncated derivative estimate. The gaps and equator have bounded regular energy. The polar estimates with $h\gg\alpha$ handle the two projected poles. This gives the regular Fisher term $K_i\log(1/h)+o(\log(1/h))$.

| Cutoff | Bound for $K_i$ | Bound for $C_i(z)$ |
|---|---:|---:|
| $4597.82$ | $(1.1400,1.1402)\cdot10^{-7}$ | $(6.5625,6.5627)\cdot10^{-9}$ |
| $4597.83$ | $(1.0568,1.0571)\cdot10^{-7}$ | $(8.1121,8.1124)\cdot10^{-9}$ |

These interval bounds use all 32 calibrated levels and the axial densities enclosed on the four critical circles. If $\alpha^2/[h^3\log(1/h)]\to r\in(0,\infty)$, the Fisher information divided by $L=\log(1/h)$ therefore tends to $K_i+rC_i(b)$ in every unit tangent direction. At scale $1/\sqrt{nL}$ with $nh^2L\to\infty$, finite-dimensional likelihoods converge to the Gaussian shift on the tangent plane with this scalar information. The per-observation normalized score has sup norm $O(1/(h\sqrt{nL}))$ and the second rotation derivative has $L^2$ norm $O(\sqrt L/h)$. These bounds make the centered linearization error and cubic log remainder vanish and give the triangular-array Lindeberg limit. With $n$ independent samples at each of the two cutoffs, their coefficients add.

### Finite shifts at the heat scale

If instead $nh^2L\to\lambda\in(0,\infty)$ at the same balanced width, a generic line can undergo a finite shift $hu$ in its tangent plane, with $u$ bounded. The finite-dimensional log likelihood is Gaussian with mean $-V(u,u)/2$ and covariance
$$
V(u,v)=\lambda K_i\,u\cdot v+
\frac{\lambda r(b\cdot M_i)^2}{4m_i\sqrt{2\pi}}
 \left[F(u-v)-F(u)-F(v)+1\right],\qquad
F(w)=e^{-\|w\|^2/16} I_0(\|w\|^2/16).
$$
Here $I_0(z)=(2\pi)^{-1}\int_0^{2\pi}e^{z\cos\phi}\,d\phi$. In fixed cusp annuli at distance at least $Ch$ below an endpoint, the regular contrast differs from its linear score by $O(h+h^2s^{-3/2})$. The squared error is $O(h^2)$, including the width-$O(h)$ central bands where the contrast is $O(\sqrt h)$. Thus the regular term remains linear at aggregate scale. In the equatorial pulse, the shift changes the rescaled height from $t$ to $t+u\cdot e_\phi$, where $e_\phi$ is the unit azimuthal vector in the tangent plane. The overlap of two Gaussian profiles displaced by $a$ and $b$ is $e^{-(a-b)^2/8}/(2\sqrt{2\pi})$. Averaging it over $\phi$ gives $F$. The mixed covariance is $O(nh\alpha)=o(1)$ because the regular contrast is $O(h)$ near the pulse and the pulse contrast has $L^1$ size $O(\alpha)$. The full relative contrasts tend uniformly to zero. On interior strips this follows from the regular profile continuity and the pulse sup norm $O(\alpha/h)$. Near a projected pole the tilted regular profile differs from its limiting constant by $O(\min(1,\alpha/s))$ at polar distance $s$. Heat controls the inner cap $s\le\sqrt{\alpha h}$ by its area and the outer contrast by $O(\sqrt{\alpha/h})$. Lindeberg and the quadratic log expansion therefore give the stated limit.

In the compiled added-pair comparison with $\varepsilon\le c\theta$, the physical line shift satisfies $\beta=O(\alpha^2)$ and $\beta/h\to0$ at the balanced width. Thus finite $nh^2L$ gives $n\beta^2L\to0$ for the two specified words. The sample scale that yields a nonzero signal for the physical pair is the linear Gaussian regime above.

## Finite-sample bounds for anisotropic readout {#ou-clock-frame-anisotropic-samples}

Keep the conditional retained-zero preparation and either calibrated cutoff, $4597.82$ or $4597.83$, with RH as an input. The two candidate returns in each comparison keep the same scalar clock history. Use the same detector for both candidates, applied to their projective densities after the return. On the normalized round sphere write its diffusion as $Q_h=e^{-h^2B}$, where $B=-\operatorname{div}(D\nabla)$ and $D$ is a symmetric tangent tensor. Assume $\lambda I\le D\le\Lambda I$, a uniform Lipschitz bound on $D$, and covariance under the antipodal map. This detector preserves even laws, the uniform measure and the common upper and positive lower density bounds. The tensor may vary with the experiment within those bounds. This includes anisotropy for which the diffusion does not commute with the candidate rotations.

Let $w$ be the pre-detector difference of the two output densities and let $A=-\Delta_{S^2}$. Write $F(h)$ for the order of the squared isotropic $L^2$ contrast. The preceding isotropic bounds apply to this quantity because the densities have common positive lower and upper bounds. Let $\beta$ be the output-axis separation and $\alpha$ the inclination from the limiting grid axis. With a sufficiently small fixed $c_0>0$ and a sufficiently small fixed upper width $h_0$, the two orders for positive tilt are

$$
\begin{aligned}
 F_{\rm ord}(h)&=\frac{\beta^2}{\alpha+h}
     [1+\log_+(\alpha/(\beta+h))],\\
 F_{\rm add}(h)&=
   \begin{cases}
   \displaystyle\frac{\beta^2}{\alpha}[1+\log(\alpha/(\beta+h))],
     &0\le h\le c_0\alpha,\\[3pt]
   \beta^2[1+\log(1/h)+\alpha^2/h^3], &c_0\alpha<h\le h_0 .
   \end{cases}
\end{aligned}
$$

Here the two comparisons use their respective $\alpha$ and $\beta$. For $0<r\le h\le h_0$, either expression satisfies $F(r)\le C(h/r)^3 F(h)$. The order formula contributes at most a factor $h/r$ from its denominator and a factor $1+\log(h/r)$ from its logarithm. In the added-pair formula the narrow branch grows by at most $1+\log(h/r)$, while the wide branch has at most the cubic gain. The two added-pair branches have matching order at $c_0\alpha$, so the estimate across that width follows by applying it on both sides.

For $h>0$ and $s=7/8$ or $1$, the isotropic resolvent satisfies

$$
 \|(I+h^2A)^{-s}w\|_2^2
  =\frac{1}{\Gamma(2s)}\int_0^\infty
       t^{2s-1}e^{-t}\|e^{-th^2 A/2}w\|_2^2\,dt
  \asymp F(h).
$$

For $0<t\le2$, the integrand's squared contrast has bound $C(t/2)^{-3/2}F(h)$. This is integrable against the displayed weight because $2s>3/2$. For $t\ge2$, use contraction at the width $h$. Integrating on $1\le t\le2$ gives the lower bound by spectral monotonicity.

Uniform $H^2$ elliptic regularity for Lipschitz divergence-form coefficients gives $\|v\|_{H^2}\le C(\|Bv\|_2+\|v\|_2)$, and the coefficient bounds give $\|Bv\|_2\le C\|v\|_{H^2}$. The constants are uniform for the stated tensor class on the fixed sphere. By the spectral theorem, for $0<h\le h_0\le1$, $\|(I+h^2B)v\|_2$ is equivalent to $\|v\|_2+h^2\|v\|_{H^2}$, which is also the graph norm of $I+h^2A$. Interpolating these graph norms with $L^2$ gives uniform equivalence for the two positive powers $s=7/8,1$. Duality gives the same comparison for their inverse powers in $L^2$. In particular $\|(I+h^2B)^{-s}w\|_2^2\asymp F(h)$ for both values of $s$.

Let $E_{>M}$ be the spectral projection onto $h^2B>M$. Then

$$
 \|(I+h^2B)^{-1}E_{>M}w\|_2^2
 \le(1+M)^{-1/4}\|(I+h^2B)^{-7/8}w\|_2^2 .
$$

A fixed $M$ large enough leaves at least half the squared norm of $(I+h^2B)^{-1}w$ in the complementary spectral range. There $e^{-x}\ge e^{-M}(1+x)^{-1}$ for $0\le x\le M$. The upper bound uses $e^{-x}\le (1+x)^{-1}$ on the full spectrum. Consequently $\|Q_hw\|_2^2\asymp F(h)$. At $h=0$ the conclusion follows from the unblurred comparison. The shared Markov diffusion preserves the density bounds, so the squared Hellinger distance $1-\rho$, with affinity $\rho=\int\sqrt{pq}$ for the two detected densities, also has order $F(h)$. In particular the order-axis latitude transition and the wide added-axis signed pulse retain their distinct contributions to the contrast estimates for this detector class.

For the order comparison alone, the same bound holds for bounded measurable $D$ under the same ellipticity and symmetry assumptions. Indeed $F_{\rm ord}(r)/F_{\rm ord}(h)\le C(h/r)^{3/2}$. Use $s=7/16$ and $s=1/2$ in the Gamma integral and tail estimate. The form identity $\|(I+h^2B)^{1/2}v\|_2^2=\|v\|_2^2+h^2\int\langle D\nabla v,\nabla v\rangle$ gives the scaled comparison at $s=1/2$ on $H^1$. Interpolation and duality give it at $s=7/16$. The high-spectrum bound gains $(1+M)^{-1/8}$ in squared norm, sufficient to retain a fixed low-spectrum fraction.

For both comparisons, a uniform $C^{0,\gamma}$ bound with $\gamma>1/2$ also suffices. To see this, put $T_A=I+h^2A$, $T_B=I+h^2B$ and $\|v\|_{X_A^r}=\|T_A^{r/2}v\|_2$, with the same notation for $B$. Negative spaces use completion. The form estimate identifies the two scales uniformly for $|r|\le1$. For $0<\sigma<1$, the additional $\sigma$ derivatives on the $A$ scale can be expressed by round rotations:

$$
 \|v\|_{X_A^{r+\sigma}}^2\asymp \|v\|_{X_A^r}^2+
 h^{2\sigma}\int_0^h t^{-1-2\sigma}
        \mathbb E_n\|(U_{t,n}-I)v\|_{X_A^r}^2\,dt .
$$

Here $U_{t,n}$ rotates by angle $t$ about a uniform random axis $n$. On degree $\ell$ spherical harmonics the average squared displacement multiplier is the trace $(2\ell+1)^{-1}\sum_{m=-\ell}^{\ell}|e^{imt}-1|^2$. Its upper bound is $C\min(1,\ell^2t^2)$. For $\ell h\ge1$, the interval $[1/(2\ell),1/\ell]$ contributes the lower bound of order $(h\ell)^{2\sigma}$ after weighting because a fixed proportion of the terms have $|mt|\in[1/4,1]$. The baseline norm gives the lower bound for $\ell h<1$.

If $T_Bv=f$, rotating the form changes $D$ by at most $Ct^\gamma$ in sup norm. The resulting form difference has norm at most $Ct^\gamma$ from $X_A^1$ to $X_A^{-1}$, since its two gradients each carry a factor $h$. The form equation for the rotation difference thus bounds $\|(U_{t,n}-I)v\|_{X_A^1}$ by $C(\|(U_{t,n}-I)f\|_{X_A^{-1}}+t^\gamma\|v\|_{X_A^1})$. The reverse bound for the difference of $f$ follows from the same equation and boundedness of the form. Integrating these estimates gives a uniform isomorphism $T_B:X_A^{1+\sigma}\to X_A^{-1+\sigma}$ for $0<\sigma<\gamma$. In fact the squared coefficient error integrates to a constant times $h^{2\gamma}$, and form inversion gives existence and uniqueness for the data in $X_A^{-1+\sigma}$.

On $X_B^{-1+\sigma}=X_A^{-1+\sigma}$ the spectral inverse of $T_B$ agrees with the form inverse by uniqueness. Its image is $X_B^{1+\sigma}$, so this space and $X_A^{1+\sigma}$ have equivalent scaled norms. By duality the inverse powers with $s=(1+\sigma)/2$ are comparable. Choose $1/2<\sigma_1<\sigma_2<\gamma$ and use their two values of $s$ in the Gamma integral and tail cutoff. The integral is finite because both $s>3/4$, and the tail is bounded by the squared norm at $s_1$ times $(1+M)^{-2(s_2-s_1)}$. This gives the same contrast laws.

For $n$ independent observations, let $R_n$ be the optimum equal-prior error probability. Product affinity is $\rho^n$. Integrating $\min(p^{\otimes n},q^{\otimes n})$ gives the upper bound, and the affinity bound on total variation gives the lower bound,

$$
 \frac{\rho^{2n}}{4}\le\frac{1-\sqrt{1-\rho^{2n}}}{2}
   \le R_n\le\frac{\rho^n}{2}.
$$

For $0<\delta\le1/8$, the minimum $n$ with $R_n\le\delta$ therefore has order $\log(1/\delta)/F(h)$. In fact it is bounded below by $\log(1/(4\delta))/(2[-\log\rho])$ and above by $\lceil\log(1/(2\delta))/[-\log\rho]\rceil$. The density bounds keep $\rho$ uniformly above zero, so $-\log\rho\asymp 1-\rho$. At exact alignment $\rho=1$ and $R_n=1/2$ for all $n$.

Give both preparations the same tilt magnitude $0<\varepsilon\le c\theta$ and use the same error budget and width. Since $\alpha_{\rm ord}\asymp\alpha_{\rm add}\asymp\theta$, $\beta_{\rm ord}\asymp\theta^2\varepsilon$ and $\beta_{\rm add}\asymp\theta\varepsilon$, the ratio of order-reversal samples to added-pair samples is comparable to $F_{\rm add}/F_{\rm ord}$. At widths at most a fixed multiple of $\theta$ it has order $\theta^{-2}$ by the isotropic comparison. At widths at least a sufficiently large fixed multiple of $\theta$ it has order

$$
  \theta^{-2}h[1+\log(1/h)]+h^{-2}.
$$

The minimum over widths has order $\theta^{-4/3}[1+\log(1/\theta)]^{2/3}$, attained up to constants at $h=\theta^{2/3}[1+\log(1/\theta)]^{-1/3}$. At that width the two terms match up to constants. For smaller widths the inverse-square term is larger within the wide regime, and for larger widths $h[1+\log(1/h)]$ is increasing. Thus the isotropic power and logarithmic sample-cost separation persist for this class of anisotropic detectors.

## Uniform ellipticity alone can suppress the added-pair pulse {#ou-clock-frame-ellipticity-counterexample}

Keep the same conditional retained-zero preparation and either calibrated cutoff. There is a family of smooth, symmetric, uniformly elliptic common post-return detectors with fixed ellipticity constants and no common Lipschitz bound for which the added-pair squared contrast is only of order $\beta^2[1+\log(1/h)]$ at $h=\alpha^{4/5}$. At this width the isotropic squared contrast has order $\beta^2\alpha^2/h^3$. The construction uses a measure-preserving deformation of the round detector confined to the equatorial strip. It commutes with the antipodal map.

Use height $u$ measured along the first output line of the added-pair comparison and longitude $\varphi$ around that line. Write the input as $g=B_a+e$ in these coordinates, with regular part $B_a$ and thin pulse $e$ from the horizontal-axis estimate. The pulse is even in $u$, supported on $|u|\le\alpha$, with $\|e\|_{L^1(du)}\le C\alpha$ and $|\int e\,du|\ge c\alpha$. These bounds are uniform by the calibrated signed mass. The second input is its rotation through angle $\beta=O(\alpha^2)$ about an equatorial axis. A shortest rotation taking the first output line to the second has this form. Denote the induced rotations on densities by $U_b$ and their generator by $X$. With an appropriate longitude origin, the height component of $X$ is $\pm\sqrt{1-u^2}\cos\varphi$ and the longitude component is $O(|u|)$ in the equatorial strip.

Choose $N\equiv2\pmod4$ and $R=\pi/N$ with $R\asymp L\alpha$ for a large fixed $L$. Split the longitude circle into $N$ intervals of length $2R$. In the disk of radius $R$ centered at the equator of each interval, use the polar twist
$$
 (r,\vartheta)\longmapsto
       (r,\vartheta+(-1)^j \pi t\,\chi(r/R)),\qquad 0\le t\le1 ,
$$
where $j$ labels the interval and $\chi$ is smooth, equals one up to $1-\kappa$, and vanishes near one, for small fixed $\kappa>0$. Use identity outside the disks, including the remainder of each strip interval. This defines $\Phi_t$. The cylindrical area form is proportional to $du\,d\varphi$, each polar twist preserves it, and the sphere metric is uniformly equivalent to the flat chart metric in the strip. Both $\Phi_t$ and its inverse have uniformly bounded first derivatives and second derivatives bounded by $C/R$ in these charts. Antipodal reflection maps interval $j$ to $j+N/2$, reverses $u$, and reverses the sign of the local twist. Thus $\Phi_t$ commutes with the antipodal map. Conjugating round heat by the unitary pushforward of $\Phi_t$ yields a detector of the stated class with ellipticity controlled by the first derivative bounds.

Write $(\Phi_t)_u$ and $(\Phi_t)_\varphi$ for the two coordinates. The integral of $e(u)\partial_u(\Phi_t)_\varphi$ over any two adjacent intervals is zero. Upon translating one interval onto the other, its twist is conjugated by $u\mapsto-u$, and $e$ is even. For the normal coordinate, the integral of $e(u)\partial_u(\Phi_t)_u$ in a single interval is the same for either sign. Dividing the longitude integral by $2R$, at $t=0$ it equals $\int e\,du$. At $t=1$, the averaged factor $\partial_u(\Phi_t)_u$ on any $|u|\le\alpha$ is $-1+O(\kappa+\alpha/(\kappa R))$. In fact it is $-1$ in the half-turn region, of longitude proportion $1-O(\kappa+\alpha/R)$. In the transition, the formula is
$$
 \cos\zeta+\frac{u}{r}\zeta'(r)(s\cos\zeta-u\sin\zeta),
$$
where $s$ is longitude from the disk center and $\zeta(r)=\pm\pi\chi(r/R)$. Since $|\zeta'|\le C/(\kappa R)$, the second term is $O(\alpha/(\kappa R))$. In the region outside the disk the factor is one. Take $\kappa$ small and then $L$ large in terms of $c,C$ in the mass bounds. This changes the sign of the integral at $t=1$ relative to $t=0$. Continuity gives one common value of $t$ at which the normal integrals also vanish. Denote the resulting map by $\Phi$.

Let $P_{h^2}$ be round heat and $v=P_{h^2}\psi$ with $\|\psi\|_2=1$. For $R\le h$ the local derivatives obey
$$
 \int_0^{2\pi}\sup_{\substack{|u|\le C_0R\\
          d(\varphi',\varphi)\le C_0R}}
       |\partial^k v(\varphi',u)|\,d\varphi
     \le C_k h^{-k-1/2},\qquad k=1,2 .
$$
Here $C_0$ is any fixed constant. The derivative Gaussian kernel has bound $C h^{-k-2}\exp(-c d_{S^2}^2/h^2)$. Shifting the output in the specified neighborhood only changes Gaussian constants. Integrating in longitude gains a factor of $h$. Cauchy–Schwarz against the remaining Gaussian in height gains $h^{1/2}$. Points outside a fixed equatorial strip contribute an exponentially small term.

Integration by parts against $v\circ\Phi$ pairs $X e$ with $-eX(v\circ\Phi)$. In each adjacent pair of intervals, replace the height component of $X$ and the two derivatives of $v$ evaluated at $\Phi(\varphi,u)$ by their values at the center longitude of the pair on the equator. Both constant-gradient terms vanish by the two exact integral cancellations. The error for the height component is $O(R)$ and for the derivatives is bounded by $CR$ times the local supremum of second derivatives. The longitude component is $O(\alpha)$ and multiplies bounded coordinate derivatives of $\Phi$. Integrating $|e|$ in height and applying the derivative estimates in longitude gives
$$
 \left|\left\langle X e,v\circ\Phi\right\rangle\right|
     \le C\alpha R h^{-5/2}.
$$
To apply the cancellations, take the supremum over a longitude window containing a whole interval pair for every longitude in that pair. Each window has the stated size $O(R)$, so its bound integrates over the pair with no additional counting factor.

Taylor expansion in the rotation angle in the dual pairing gives the remaining bound
$$
 \left|\left\langle (U_\beta-I)e-\beta Xe,v\circ\Phi\right\rangle\right|
   \le C\beta^2\alpha\left(h^{-5/2}+R^{-1}h^{-3/2}\right).
$$
This follows by applying the second rotation derivative to the test function along the segment of angles up to $\beta$. The pulse support then stays in the stated chart neighborhoods since $\beta=O(\alpha^2)$. Two derivatives of $v\circ\Phi$ are bounded there by a constant times $|\partial^2v|+R^{-1}|\partial v|$. Thus the conjugated detector applied to the thin-pulse contrast has $L^2$ norm $O(\beta)$ at $h=\alpha^{4/5}$.

For the regular part, the isotropic bound is $C\beta^2[1+\log(1/h)]$ in squared norm, from the bounded equatorial slope and the noncollapsing cusp estimates. Its positive-width majorant obeys the small-width growth needed for the Gamma formula at $s=1/2$. Form comparison at that exponent and the heat upper multiplier bound transfer this upper estimate to any self-adjoint uniformly elliptic detector with these ellipticity constants. Adding the thin-pulse estimate proves an upper bound of order $\beta^2[1+\log(1/h)]$ for the full anisotropic squared contrast.

The lower bound uses the isolated noncollapsed latitude cusp at height near $\sqrt7/4$, a fixed distance from the twist strip. If $w=(U_\beta-I)g$, then the difference between its pushforward by $\Phi$ and $w$ is supported in $|u|\le R$. Its $L^1$ norm is $O(\beta)$ because the rotation modulus of the grid density in $L^1$ is $O(\beta)$ by bounded variation, and axial averaging preserves the corresponding uniform variation bound. Round heat makes this difference $O(\beta h^{-2}e^{-c/h^2})$ on the fixed cusp neighborhood. The known isotropic lower bound on the cusp sector therefore survives. This bounds the squared contrast below by $c\beta^2[1+\log(1/h)]$. Uniform positive density bounds transfer both estimates to squared Hellinger distance.

At the same physical tilt and width, the order-reversal squared contrast still has order $\beta_{\rm ord}^2/h$ by the form argument for the surviving latitude jump. With the same prescribed error probability, the sample ratio for this family is of order $\theta^{-2}h[1+\log(1/h)]$, hence $\theta^{-6/5}[1+\log(1/\theta)]$. This is smaller than the minimum over the isotropic widths by a factor tending to zero. The detector tensor in the construction is selected for the given comparison and held common to its two candidate laws.

## One fixed detector can suppress a sequence of added-pair pulses {#ou-clock-frame-fixed-detector}

In the conditional retained-zero preparation there is a single post-return detector with bounded measurable, symmetric, uniformly elliptic coefficients and antipodal covariance that works at both calibrated cutoffs and for which the added-pair Hellinger distance squared at each cutoff has order $\beta_n^2[1+\log(1/h_n)]$ along a sequence of physical angles, where $h_n=\alpha_n^{4/5}$. The isotropic distance squared has order $\beta_n^2\alpha_n^2/h_n^3$ on that sequence. The construction uses the slopes of the calibrated pulse to implement cancellation in disjoint height bands of one area-preserving map.

**The two limiting pulse profiles.** Choose positive preparation tilts $o(\theta)$, so the transverse direction of the preparation tends to $+z$. Use the earlier decomposition into a regular part and the even pulse $e_\alpha(u)$ about the first output axis, where $u$ is height along that axis. We have $\operatorname{supp} e_\alpha\subset[-\alpha,\alpha]$, $\|e_\alpha\|_\infty+\|e_\alpha'\|_{L^1(du)}\le C$, and $e_\alpha(\alpha \xi)\to P(\xi)$ uniformly. For the derivative bound, axial averaging preserves the uniform spherical variation of the grid density, the regular part has uniformly bounded slope in this strip, and the spherical gradient and height derivative are comparable there. The limiting profile $P$ is absolutely continuous and supported in $[-1,1]$, with strictly negative integral. Differentiating its azimuth integral at transverse direction $+z$ gives
$$
 P'(\xi)=\frac{J^+(-\xi)+J^-(-\xi)}{2\pi\sqrt{1-\xi^2}}
 \quad (|\xi|<1)
$$
away from the old band boundaries. Write $\mathbf{P}=(P_1,P_2)$ for the two profiles and $\mathbf{J}_j$ for the pair of jump sums in grid row $j$, numbered from the south pole starting at zero. The replay gives two positive coordinates for each of $\mathbf{J}_2,\mathbf{J}_0$ and two negative ones for $\mathbf{J}_3$. Their second-to-first coordinate ratios satisfy
$$
 (\mathbf{J}_2)_2/(\mathbf{J}_2)_1
 <(\mathbf{J}_3)_2/(\mathbf{J}_3)_1
 <(\mathbf{J}_0)_2/(\mathbf{J}_0)_1.
$$
Consequently zero lies strictly inside the triangle spanned by $-\mathbf{J}_2,-\mathbf{J}_3,-\mathbf{J}_0$. Positive rescaling of any vertex preserves this property.

**Joint cancellation within an annulus.** Work on a longitude cell of width one with coordinates $(s,v)$. For any $q$ in a bounded interval use the shifted profile $\mathbf{P}(v+q)$. Define the two-component normal moment of an area-preserving map $\Psi$ by
$$
 \mathbf{I}(\Psi,q)=\int_0^1\!\int_{\mathbb R}
      \mathbf{P}(v+q)\,\partial_v\Psi_v(s,v)\,dv\,ds .
$$
This is equivalently $-\int\mathbf{P}'(v+q)\Psi_v(s,v)\,dv\,ds$. The identity has moment $\int\mathbf{P}$. Each of the three rows has a fixed compact witness interval of $\xi$ in the positive half of the pulse. Use $[5/16,3/8]$, $[1/8,3/16]$, and $[13/16,7/8]$ for rows $2,3,0$ respectively. When $q\le0$, their translated intervals $v=\xi-q$ all lie above a fixed gap $d=1/32$. For $q>0$, use their negative mirrors and all lie below $-d$. In a separate map for each witness, swap its translated interval with an interval displaced by a large fixed distance towards the same pole in the $v$ coordinate. The destination is outside the pulse for all bounded shifts. The change of moment is the distance times a positive scalar multiple of $-\mathbf{J}_j$. For negative mirrors, the odd derivative of the even pulse and the negative direction of displacement give the same vector. The three positive scalars depend only on the selected intervals. Choose a common distance large enough that the triangle of altered moments contains a fixed ball about zero, and choose $M$ to contain all supports in $d<|v|<M$.

The swap can be approximated in area by a smooth area-preserving diffeomorphism with enough accuracy to retain the ball about zero. Here is an explicit construction. Use subintervals with rational grid endpoints within the indicated margins, and subdivide the two bands into small rectangular tiles. A finite sequence of adjacent tile exchanges implements a permutation taking every tile in the source strip to a tile in the target strip and back, with other tiles fixed. The exchanges use tiles strictly inside the two allowed height bands and the longitude cell. The small longitude margins and the rational approximation can have arbitrarily small area. Each adjacent exchange is approximated on the union of its two tiles by the time-one flow of a smooth Hamiltonian. Use a centrally symmetric superellipse gauge $r$ of the two-tile rectangle, with large even exponent and enclosed area $A_0 r^2$. On a middle annulus set the Hamiltonian equal to $A_0 r^2/2$, flattening it near the center and outside a slightly smaller rectangle. The period on the middle annulus is the area derivative with respect to the Hamiltonian, equal to two. Central symmetry makes its time-one map a half-turn. The half-turn exchanges the tiles except on a set of arbitrarily small area. The area error from a finite sequence is at most the sum of its errors by area preservation. On correctly exchanged tiles the image height differs from that of the desired translation by at most the tile size. Bounded heights and the absolute continuity of the integral of $|P'|$ therefore give the required moment estimate. After choosing three successful maps at a given $q$, continuity of their moments in $q$ gives an open neighborhood where the triangle still contains a fixed ball about zero. Compactness gives finitely many triples with a uniform margin.

**A single map for all angles.** Let $y$ be the limiting first output axis and use longitude $\varphi$ and height $v_0=y\cdot x$ on a fixed equatorial strip. Let $u_n$ be height along the actual first output axis for a physical sequence with inclinations $\alpha_n\downarrow0$, line separations $\beta_n=O(\alpha_n^2)$, and $M\alpha_{n+1}<d\alpha_n/2$, $\alpha_{n+1}\le\alpha_n^3$. The first output axis differs from $y$ by $O(\alpha_n)$. On $|v_0|\le M\alpha_n$,
$$
 \alpha_n^{-1}u_n(\varphi,v_0)=v_0/\alpha_n+q_n(\varphi)+O(\alpha_n^2),
$$
where $q_n(\varphi)=u_n(\varphi,0)/\alpha_n$ and its size and first derivative are uniformly bounded. Also $q_n(\varphi+\pi)=-q_n(\varphi)$, and $\partial_{v_0}u_n=1+O(\alpha_n^2)$ there. Enlarge $M$ if needed so that the pulse, including its $\beta_n$ rotation, is contained in $|v_0|<M\alpha_n$.

At scale $n$ divide the longitude half-circle into adjacent pairs of equal cells with width comparable to $\alpha_n$. At the center longitude $\varphi_*$ of each pair freeze both exact profiles $\mathbf{E}(v)=\mathbf{e}_{\alpha_n}(u_n(\varphi_*,\alpha_n v))$. Their sup norm difference from $\mathbf{P}(v+q_n(\varphi_*))$ tends to zero uniformly in the pair. The template derivatives are bounded, so a triple of maps with a uniform moment margin continues to enclose zero for $\mathbf{E}$. Split the first cell consecutively into three subcells with widths given by the barycentric weights of zero in that triangle. The weights are bounded below because the margin is uniform and all moment vectors are bounded. Affinely rescale each template to its subcell. The full-cell two-component normal moment is exactly the weighted sum of the three moments and hence vanishes. In the second cell conjugate the full-cell map under longitude reflection across the pair center. This preserves the normal cancellation and cancels both tangential integrals because the longitude derivative in height changes sign. All integrals include the identity gap. Rescaling the cells to physical size preserves uniform bounds on first derivatives of the map and inverse, and gives second derivatives of order $\alpha_n^{-1}$. Extend to the other longitude half by antipodal conjugation. The cancellations carry over because the exact profiles are even.

The supports of different $n$ are disjoint height annuli contained in $d\alpha_n<|v_0|<M\alpha_n$. Combine the maps and use identity elsewhere. The resulting $\Phi$ preserves area and commutes with the antipodal map. It is bi-Lipschitz. In fact its finite truncations and their inverses are smooth with uniformly bounded derivatives, since each annulus is invariant and disjoint from the others. They converge uniformly, with their inverses, because displacements on the remaining annuli are $O(\alpha_{n+1})$. Conjugating round heat by the unitary pushforward of $\Phi$ gives a fixed detector. Its Dirichlet form has a measurable divergence-form tensor with uniform ellipticity by the bi-Lipschitz bounds and area preservation.

**The detected contrast along the sequence.** For a test $F=P_{h^2}\psi$, with $\|\psi\|_2=1$ and round heat $P_{h^2}$, use the azimuth-integrated local supremum of $k$ derivatives in $O(\alpha_n)$ neighborhoods of the equator. For $k=1,2$ it is at most $C h^{-k-1/2}$ when $h\gg\alpha_n$, by the derivative Gaussian bound and integration in azimuth as in the previous construction. Let $\Phi^{(n)}$ be the truncation through scale $n$, and let $X$ generate the shortest comparison rotation. Its height speed in these coordinates is uniformly smooth and its longitude speed is $O(\alpha_n)$ on the rotated pulse support, since the rotation axis is perpendicular to the first output axis. In the pairing of $X e_{\alpha_n}(u_n)$ with $F\circ\Phi^{(n)}$, integrate by parts. Freeze the height speed and the two test derivatives at the equatorial center of each pair, and freeze each pulse in longitude to the corresponding component of $\mathbf{E}(v_0/\alpha_n)$. The normal and tangential constant-gradient terms cancel as constructed. Freezing the derivatives and the speed costs at most $C\alpha_n^2 h^{-5/2}$. Freezing the pulse costs at most $C\alpha_n^2h^{-3/2}$: a change in longitude by $O(\alpha_n)$ changes $u_n$ by $O(\alpha_n^2)$, so by the uniform height variation bound the absolute pulse difference integrated in height is $O(\alpha_n^2)$. This uses the uniform lower bound on $\partial_{v_0}u_n$ to compare those height integrals. The longitude speed contributes at most $C\alpha_n^2h^{-3/2}$.

The finite angle remainder with $\Phi^{(n)}$ is bounded by
$$
 C\beta_n^2\alpha_n\big(h^{-5/2}+\alpha_n^{-1}h^{-3/2}\big).
$$
Apply a second rotation derivative to the test along the angle path. The first derivatives of $\Phi^{(n)}$ are bounded and the second derivatives are $O(\alpha_n^{-1})$. For switching from $\Phi^{(n)}$ to $\Phi$, use the integral of the first rotation derivative on the finite angle path. Move the rotation onto the pulse in the pairing with $X(F\circ\Phi-F\circ\Phi^{(n)})$. This test derivative is supported in $|v_0|\le M\alpha_{n+1}$ and is bounded almost everywhere by the local test derivative supremum times a fixed constant. The rotated pulse is bounded, so this switching error is at most $C\beta_n\alpha_{n+1}h^{-3/2}$. The rotation can move across the inner annuli during this pairing, since the estimate uses only the support of the derivative of the test difference.

Set $h=h_n=\alpha_n^{4/5}$. With the linear term multiplied by $\beta_n$, all these bounds give $O(\beta_n)$ for the detected pulse norm. The regular part has squared contrast at most $C\beta_n^2[1+\log(1/h_n)]$, using the form comparison as in the preceding detector construction. The unchanged cusp sector gives the reverse bound. All map supports lie in a fixed strip a positive distance from that sector. The difference between the pushed-forward full pre-detector contrast and the original contrast is supported in the strip and has $L^1$ norm $O(\beta_n)$ from uniform spherical variation. Its heated contribution on the cusp sector is exponentially small by the round Gaussian bound. Positive density bounds convert these squared norm estimates to Hellinger estimates. By the common detector and the form estimate for the order comparison, at equal physical tilt and error budget the sample ratio along this sequence has order $\theta_n^{-6/5}[1+\log(1/\theta_n)]$.

The two cutoffs may also be used in one experiment. If the cutoff is drawn independently with a recorded label, the one-observation Hellinger distance squared is the probability-weighted average of the two cutoff distances. For a pair of independent observations, one at each cutoff, the affinities multiply. Both versions retain the same suppressed contrast order.

### Reflection symmetry permits a narrower detector width

For the added-pair words the nominal preparation axis is exactly $R_1^{-1}y$, and the first word is $R_1$. Choose positive preparation tilts $\varepsilon_n=O(\alpha_n^3)$. The first output axis now differs from $y$ by $O(\varepsilon_n)$. Replacing the pulse at $u_n$ by the even pulse at $v_0$ costs $O(\varepsilon_n)$ in height $L^1$ at every longitude by the uniform variation bound. In the dual pairing for the full finite-angle difference, moving the rotation onto the pulse and using a single derivative of the test bounds the detected error by $C\beta_n\varepsilon_n h^{-3/2}$. This bound remains valid for the fixed bi-Lipschitz map.

Use the three positive-height witnesses with $q=0$. Reflect each positive-height map to the negative half of its cell. This preserves the convex hull argument, since the change of each normal moment doubles, and the resulting map commutes with height reflection. Perform the same width splitting using the two exact even profiles at $v_0$, and reflect the first cell in longitude to obtain its partner. In coordinates $(s,v_0)$ centered at a pair, the new $\Phi_s$ is odd in $s$ and even in height, and $\Phi_v$ is even in $s$ and odd in height. Either truncating at scale $n$ or extending antipodally preserves these symmetries on the scale-$n$ pulse support, with the smaller annuli omitted when using the truncation.

The linearized source for the centered pulse is
$$
 X e_{\alpha_n}(v_0)=e_{\alpha_n}'(v_0)\sqrt{1-v_0^2}\,c(s),
$$
where $c$ and its first two derivatives are uniformly bounded. Expand $F\circ\Phi^{(n)}$ by Taylor expansion of $F$ about the pair center in the two output coordinates to degree two. Every monomial even in height pairs to zero. The vertical linear term with constant $c(0)$ vanishes by the tuned moment, after replacing $\sqrt{1-v_0^2}$ by one. Its error from this replacement is $O(\alpha_n^3)$ times the local first derivative of $F$. The $c'(0)s$ term is odd in longitude and also vanishes. The rest of the linear term is $O(\alpha_n^3)$ times the local first derivative. The only quadratic monomial odd in height is the mixed monomial $\Phi_s\Phi_v$. It is odd in longitude, hence its constant-$c$ integral is zero. The variation of $c$ bounds the remainder by $O(\alpha_n^3)$ times the local second derivative. The Taylor remainder is $O(\alpha_n^3)$ times the local third derivative. All these estimates use the uniform $L^1$ bound of $e_\alpha'$ and the width of each longitude pair.

The same Gaussian derivative estimate for the test at order three gives an azimuth-integrated bound $C h^{-7/2}$. Thus the pulse norm is at most a constant times
$$
 \beta_n\alpha_n^3 h^{-7/2}
 +\beta_n^2\alpha_n(h^{-5/2}+\alpha_n^{-1}h^{-3/2})
 +\beta_n(\varepsilon_n+\alpha_{n+1})h^{-3/2}.
$$
At $h_n=\alpha_n^{6/7}$ this is $O(\beta_n)$. The remote cusp proof is unchanged, so the same fixed detector now gives squared contrast of order $\beta_n^2[1+\log(1/h_n)]$ simultaneously at the two cutoffs at this narrower width. The sample ratio at equal tilt is of order $\theta_n^{-8/7}[1+\log(1/\theta_n)]$.

## Finite moment cancellation and the limiting sample-ratio power {#ou-clock-frame-high-moment-detector}

Use the conditional retained-zero preparation at both calibrated cutoffs. For every fixed integer $m\ge1$, one can choose a single bounded measurable uniformly elliptic detector and a physical sequence for which the sample ratio at equal tilt has order
$$
 \theta^{-1-1/(2m+3)}\log(e/\theta)
 \qquad\text{at}\qquad
 h=\alpha^{(2m+2)/(2m+3)}.
$$
The detector is shared by the candidates and by the two cutoffs. In the full small-width range, all such detectors have sample ratio at least of order $\theta^{-1}[\log(e/\theta)]^{3/2}$, with constants depending on their ellipticity bounds. Hence one is the infimum of attainable power exponents across the detector class. The optimal logarithmic correction at that power remains open.

**Cancellation of prescribed moments.** As in the reflection construction, choose positive preparation tilt $O(\alpha^3)$, and replace the actual output axis by the nominal one in the thin-pulse part. Write $E_i(v)=e_{i,\alpha}(\alpha v)$ for the two even profiles in scaled height. They have uniformly bounded variation and converge uniformly to $P_i$. The linear-rotation source has physical height factor $e_{i,\alpha}'(v_0)\sqrt{1-v_0^2}$ and longitude factor $c(\varphi)$, a sinusoid with amplitude bounded away from zero. The scale-$\alpha$ longitude cells have width comparable to $\alpha$.

In one cell use normalized longitude $s$ and scaled height $v$. Choose distinct interior longitude nodes $s_i$, one for each integer $0\le a\le m$, and distinct positive height nodes $t_j$, one for each positive odd integer $b\le m$. The matrix $W_{(a,b),(i,j)}=s_i^a t_j^b$ is invertible. The longitude block is Vandermonde, and the height block becomes Vandermonde in $t_j^2$ after factoring out $t_j$ from each column.

Place separate longitude boxes of a small fixed width $\ell$ near each pair of nodes, with each box at distance $O_m(\ell)$ from its $s_i$. In box $(i,j)$ use the three Arb-certified source bands from rows $2,3,0$. For each band define a template that exchanges the band with its translate to height near $L t_j$, for a large fixed $L$. Use the same small-area Hamiltonian approximation to the strip exchange as in the fixed-detector construction. Reflect the map through $v=0$, so each odd-height moment doubles and the even-height moments vanish against the signed source. All templates preserve the box, agree with identity in a common gap $|v|\le d$, and are supported in $|v|<M$ for a common $M$. The two-component vectors of integrated slopes on the source bands, doubled for reflection, form the vertices of a triangle strictly containing zero. For each vector $z_{ij}$ in a fixed small ball inside the triangle, use its barycentric coordinates to split the box into three subcells and affinely rescale the corresponding templates into them. The widths of the subcells have uniform positive lower bounds.

With $(S,V)$ the output coordinates, consider the vector of integrals of $S^a(V/L)^b$ against the two sources $P_i'(v)$. The moment map is $\ell(W\otimes I_2)z+R(z)$. The baseline identity contributes $O(L^{-1})$ because source height is bounded and $b\ge1$. In a box, the swept source lands at longitude $s_i+O_m(\ell)$ and normalized height $t_j+O_m(L^{-1})$, giving the leading Vandermonde entries. The projected source removed from the original band contributes $O_m(\ell/L)$. Bounded monomials and absolute continuity of the integral of $|P_i'|$ control the error of the smooth swap approximations. Altogether $R(z)$ is uniformly $O_m(\ell^2+L^{-1})$ plus an arbitrarily small approximation error. It is continuous in the barycentric widths, as can be seen by pulling each subcell integral back to the fixed template. Choose $\ell$ small, $L$ large, and the approximations accurate in that order. Then $-(\ell W\otimes I_2)^{-1}R$ maps the product of the balls strictly into itself. Brouwer's theorem gives a map exactly cancelling all the prescribed moments.

For the physical source, omit the cells within a sufficiently large fixed multiple of $\alpha$ of the zeros of $c$. In every other cell divide $c$ by its value at the center and include this factor and $\sqrt{1-\alpha^2v^2}$ in the exact moment equations. The relative oscillation of the first factor is uniformly as small as desired by the choice of omitted cells. The second factor differs from one by $O(\alpha^2)$ on the source. The moments with $E_i'$ approach those with $P_i'$ uniformly over the parameter balls by integration by parts in height, because the template derivatives are bounded and $E_i\to P_i$ uniformly. These perturbations preserve the strict fixed-point margin for small $\alpha$. Height reflection still cancels all even-height monomials. Thus the exact source kills every polynomial of total degree at most $m$ in each retained cell. Use identity in the omitted cells and extend to the second longitude half by antipodal conjugation. Reflected moments are signed versions of the moments at the original center and still vanish.

**Contrast after heat.** Glue the maps for a rapidly decaying sequence of scales in disjoint annuli, with $M\alpha_{n+1}<d\alpha_n/2$ and $\alpha_{n+1}\le\alpha_n^3$. For a fixed $m$ their first derivatives and the first derivatives of their inverses are uniformly bounded after rescaling to the sphere. The resulting single bi-Lipschitz, area-preserving map gives the detector by conjugation of round heat.

Taylor-expand the heat test at each longitude cell center to order $m$ and evaluate its polynomial at the pushed coordinates. The moment equations annihilate the polynomial terms. The remaining azimuth-integrated derivative bound at order $m+1$ is $C_mh^{-m-3/2}$ by the Gaussian derivative estimate, giving a remainder $C_m\alpha^{m+1}h^{-m-3/2}$ before multiplication by the turn $\beta$. The omitted cells have total width $O(\alpha)$ and speed $O(\alpha)$. Since the test is bounded by $C/h$, their total contribution before $\beta$ is $O(\alpha^2/h)$. The finite-rotation, center-axis replacement, and later-annulus errors have the previous bounds
$$
 C_m\left[\beta^2\alpha(h^{-5/2}+\alpha^{-1}h^{-3/2})
    +\beta(\varepsilon+\alpha_{n+1})h^{-3/2}\right],
$$
which are $o(\beta)$ since $\varepsilon=O(\alpha^3)$, $\beta=O(\alpha^4)$ and $h\gg\alpha$. At the displayed width the whole pulse norm is $O(\beta)$. The regular part and distant cusp give added-pair distance squared of order $\beta_{\rm add}^2\log(e/h)$. The form estimate gives order-reversal distance squared of order $\beta_{\rm ord}^2/h$. Their ratio gives the sample law.

**An all-width lower bound.** Up to a fixed multiple of $\alpha$ the two pure heat rates transfer by form comparison, so the equal-tilt sample ratio has order $\theta^{-2}$. At wide widths the noncollapsed cusp alone gives $H_{\rm add}^2\ge c\beta_{\rm add}^2\log(e/h)$ for any detector in the stated elliptic class. Apply positive Gaussian kernel mass inside the signed cusp sector to the pre-heat difference and bound the opposing tails by the Gaussian upper bound. The separated pulse has $L^1$ rotation difference $O(\beta_{\rm add})$ by bounded variation, so its heated cusp tail is exponentially small. Together with the form bound for order reversal, this gives a ratio at least $c\theta^{-2}h\log(e/h)$.

There is also a width-$\alpha$ spectral constraint. Let $B$ be the common detector generator and $w$ the unblurred added-pair density difference. At $s=3/8,1/2$, the squared norms $\|(I+\alpha^2B)^{-s}w\|_2^2$ are comparable to $\beta_{\rm add}^2/\alpha$ by the form comparison and the Gamma integral for thinner widths. Above scaled spectrum $\alpha^2B>M$ the squared $s=1/2$ weighted norm is at most $(1+M)^{-1/4}$ times that for $s=3/8$. A fixed large $M$ therefore leaves unweighted squared mass at least $c\beta_{\rm add}^2/\alpha$ below $M$. Heating to any $h\ge\alpha$ yields
$$
 H_{\rm add}^2\ge c(\beta_{\rm add}^2/\alpha)
                      \exp[-2M(h/\alpha)^2].
$$
Write $L_0=\log(e/\alpha)$ and choose $a_0>0$ with $2Ma_0^2\le1/2$. For $\alpha\le h\le a_0\alpha\sqrt{L_0}$ this spectral bound and the order contrast give ratio at least $c\theta^{-3/2}$. For larger $h$, the cusp bound and monotonicity of $h\log(e/h)$ give at least $c\theta^{-1}L_0^{3/2}$. Combining with the narrow widths proves the all-width lower bound. The detector constants in the finite-moment examples can depend on $m$.

## An axisymmetric equatorial belt preserves the pulse {#ou-clock-frame-stratified-detector}

Use the two calibrated cutoffs in the conditional retained-zero preparation. Assume the common post-return detector has bounded measurable, symmetric, uniformly elliptic coefficients and is antipodally covariant. Suppose its coefficients in the cylindrical height-longitude chart about the limiting added-pair output axis depend only on height in a fixed equatorial belt. Outside that belt the tensor may vary with both coordinates. With a sufficiently small fixed preparation cone, both isotropic contrast orders persist, including the added-pair term $\beta_{\rm add}^2\alpha^2/h^3$. The cone size can depend on the ellipticity and the calibrated profiles. At equal positive tilt the minimum sample ratio again has order $\theta^{-4/3}[\log(e/\theta)]^{2/3}$.

**Sign of the limiting profile.** At transverse direction $+z$, the derivative of each profile has one constant signed coefficient times $(1-\xi^2)^{-1/2}$ on each quarter interval of $0<\xi<1$. The Arb replay gives $P(0),P(1/4),P(1/2),P(3/4)<-0.0002$ at both cutoffs. The last interval ends at $P(1)=0$, and the profile is even. Monotonicity on the constituent intervals therefore gives $P(\xi)<0$ on $|\xi|<1$. In a sufficiently small fixed cone, the normalized actual pulse $e_\alpha(\alpha\xi)$ is uniformly as close to this $P$ as desired for small $\alpha$. This follows from the axial ring integral and its uniform threshold continuity. Hence for any measurable coefficient $\lambda_0\le a(u)\le\Lambda_0$ in the belt,
$$
 -\int e_\alpha(u)a(u)^{-1}\,du\ge c\alpha .
$$
Indeed the limiting profile contributes at least $\alpha\Lambda_0^{-1}\int|P|$, and the uniform error contributes at most $2\alpha\lambda_0^{-1}$ times its size.

**Normal flux for an axial detector.** First extend the axial belt tensor to an axial uniformly elliptic tensor on the whole sphere, interpolating with the round tensor away from the belt. Denote its positive generator by $B$. Cylindrical coordinates $(u,\varphi)$ have constant area density. In the belt write $a,b,d$ for the height, mixed, and longitude entries of its quadratic form matrix. They are bounded there, with $a$ bounded away from zero. The form on longitude mode $m$ is locally
$$
 a\left|f_m'+im(b/a)f_m\right|^2 + m^2(d-b^2/a)|f_m|^2 .
$$
Put $\kappa(u)=\int_0^u b/a$ and $f_m=e^{-im\kappa}g$. The modal differential expression in this gauge is $-(ag')'+m^2(d-b^2/a)g$.

For a vector $f_m$ in the operator domain, in a smaller fixed belt and at a local width $r$ within the belt margins,
$$
 \|g'\|_\infty
 \le C\left[r^{-3/2}\|f_m\|_2+
          r^{1/2}(\|B_m f_m\|_2+m^2\|f_m\|_2)\right].
$$
The analogous bound for $\|g\|_\infty$ has powers $r^{-1/2}$ and $r^{3/2}$. To see the derivative estimate, let $q=ag'$. On an interval of length comparable to $r$, use the one-dimensional bound for $\|q\|_\infty$ in terms of $r^{-1/2}\|q\|_2+r^{1/2}\|q'\|_2$. The flux derivative is bounded in $L^2$ by $\|B_m f_m\|_2+C m^2\|f_m\|_2$. Testing the modal equation with a local cutoff times $\bar g$ bounds $\|q\|_2$ there by $C[r^{-1}\|g\|_2+r(\|B_m f_m\|_2+m^2\|g\|_2)]$. Sobolev's inequality on the same intervals gives the amplitude bound. These arguments concern weak derivatives and need only measurable coefficients.

Global ellipticity gives $B_m\ge c m^2$ on each mode. For $f_m=e^{-h^2B_m}\psi_m$, set $r=h$ in the local bounds and use the spectral estimates for $B_m$, $|m|B_m$, and $|m|^3$ on heat images. The gauge derivative contributes only $|m|\,|\kappa'|\,|g|$. This gives each normal or angular derivative amplitude at most $C h^{-3/2}\|\psi_m\|_2$, uniformly in $m$. Parseval therefore gives
$$
 \operatorname*{ess\,sup}_{u\ {\rm in\ the\ smaller\ belt}}
       \|\nabla e^{-h^2B}\psi(u,\cdot)\|_{L^2_\varphi}
       \le C h^{-3/2}\|\psi\|_2 .
$$

**Matching pulse estimates.** Assume $h\ge K\alpha$ for a fixed large $K$. In the centered output chart the linear source is $X e_\alpha(u)=e_\alpha'(u)\sqrt{1-u^2}\,c(\varphi)$, with $c$ a normalized first longitude harmonic times a uniformly nonzero amplitude. The derivative bound on heat tests gives $\|e^{-h^2B}Xe_\alpha\|_2\le C\alpha h^{-3/2}$ by integration by parts on the sphere.

For the lower bound choose an odd smooth compactly supported real function $\zeta$ with $\zeta(s)=s$ near zero, and write $A_0(u)=\int_0^u a^{-1}$. Use the test with height profile $h^{-1/2}\zeta(A_0(u)/h)$ and longitude factor $c(\varphi-\kappa(u))$. Denote it by $T_h$. It satisfies $\|T_h\|_2+\|h^2 B T_h\|_2\le C$, since its gauged normal flux equals $h^{-3/2}\zeta'(A_0(u)/h)$. On the pulse support this flux is exactly $h^{-3/2}$. Integration by parts in height shows that the pairing of $X e_\alpha$ with $T_h$ has magnitude at least $c\alpha h^{-3/2}$. The leading integral is $\int e_\alpha/a$. The factor $\sqrt{1-u^2}\cos\kappa(u)$ differs from one by $O(\alpha^2)$ there, and its weak derivative is $O(\alpha)$. These estimates absorb the phase and metric errors.

Discard the part of $T_h$ with $h^2 B>M$. Its $L^2$ norm is $O(M^{-1})$ and its $B$-norm is $O(h^{-2})$. The one-mode bounds at $r=h/\sqrt M$ give local gradient amplitude at most $C h^{-3/2}M^{-1/4}$. Integration by parts bounds the change in the pairing by $C\alpha h^{-3/2}M^{-1/4}$. Choose $M$ large and fixed. On the retained subspace, applying the inverse heat operator costs at most $e^M$ in $L^2$. Duality gives $\|e^{-h^2B}Xe_\alpha\|_2\ge c\alpha h^{-3/2}$.

For the actual finite turn, the first output axis differs from its limiting axis by $O(\varepsilon)$, and a turn of size $t\le\beta$ changes its height argument by $O(\varepsilon+t)$. At each fixed height $u$, the pulse difference is bounded pointwise by its height variation measure on $[u-C(\varepsilon+t),u+C(\varepsilon+t)]$. Integrating first in height and using Fubini gives an $L^1_uL^2_\varphi$ bound $C(\varepsilon+t)$ by the uniform variation. In the weak pairing for the finite turn, move that turn onto the pulse and apply the single-derivative test bound. The difference from the centered linear source multiplied by $\beta$ costs $C\beta(\varepsilon+\beta)h^{-3/2}$. Since $\beta=O(\alpha^2)$ and $\varepsilon/\alpha$ is sufficiently small, this absorbs into the pulse estimate. The regular part has squared contrast at most $C\beta^2\log(e/h)$ by the form comparison, and the separated cusp supplies the same lower order for the full contrast. When the pulse dominates this logarithm by a large fixed factor its lower bound survives addition of the regular part. These two cases give the sum of the two terms up to constants.

**Localization to the given belt.** Let $B_*$ be the original generator, which agrees with $B$ on the belt. The heat multiplier has a cosine-wave representation with Gaussian time weight $(4\pi h^2)^{-1/2}e^{-t^2/(4h^2)}$. Insert a smooth time cutoff supported strictly before waves can travel from outside the belt into a smaller fixed belt. Finite propagation for symmetric uniformly elliptic divergence forms makes the two cutoff wave integrals agree on that smaller belt. For the remaining time tail, integration by parts once in the cosine integral bounds its multiplier times $1+|\sqrt B|$ by $C e^{-c/h^2}$, and the same bound holds for $B_*$. Form comparability controls the $L^2\to H^1$ norms of these tails. The finite pulse difference acts on this local $H^1$ error with norm at most $C\beta\sqrt\alpha$ by integration along the rotation and the pulse's $L^2$ bound. Hence the remote coefficient change costs at most $C\beta\sqrt\alpha\,e^{-c/h^2}$ in detected norm. It is absorbed by the logarithmic cusp term. The general cusp and regular estimates apply directly to $B_*$.

Widths below $K\alpha$ use the previous form proof for measurable tensors. Order reversal uses its form proof at all widths. Positive density bounds transfer the resulting squared contrasts to Hellinger distance. The equal-tilt ratio now has its original wide-width order $\theta^{-2}h\log(e/h)+h^{-2}$, and minimizing in $h$ gives the stated sample ratio.

### Dini continuity in longitude

The same laws hold with measurable height dependence and a common longitude modulus $\omega$ on the belt satisfying $\int_0^1\omega(t)\,dt/t<\infty$. This includes any fixed positive longitude Hölder exponent and a uniform heightwise $L^2_\varphi$ bound on the longitude derivatives.

Apply the partial Dini gradient estimate in cylindrical coordinates, with height as the measurable variable and with time-independent coefficients. On a cylinder of radius comparable to $h$ at positive time comparable to $h^2$, the homogeneous estimate and the Gaussian upper bound give
$$
 |\nabla_y K_{h^2}(x,y)|\le C h^{-3}\exp[-c\,\operatorname{dist}(x,y)^2/h^2]
$$
for source points in a smaller fixed belt. Symmetry gives the same bound for the output variable on that belt. Angular convolution gains $h$ in the $L^1_\varphi$ norm and Cauchy–Schwarz in height gains $h^{1/2}$. Contributions from outside the coordinate strip are exponentially small by the Gaussian. Thus the mixed heat-gradient bound is again $C h^{-3/2}\|\psi\|_2$. [Dong, Theorem 2.1](https://arxiv.org/abs/1201.5146)

For the lower test, mollify $a,b$ in longitude at width $h$, denoting the results by $\widetilde a,\widetilde b$. Use $A(u,\varphi)=\int_0^u \widetilde a(s,\varphi)^{-1}\,ds$ and $T_h=h^{-1/2}\zeta(A/h)c(\varphi)$. Decompose $B_*T_h=G_h-\operatorname{div}F_h$, where
$$
\begin{aligned}
 G_h&=-\partial_u(\widetilde a(T_h)_u)-\partial_\varphi(\widetilde b(T_h)_u),\\
 F_h&=\big((a-\widetilde a)(T_h)_u+b(T_h)_\varphi,\,
            (b-\widetilde b)(T_h)_u+d(T_h)_\varphi\big).
\end{aligned}
$$
The normal term of $G_h$ uses the exact flux formula and has $L^2$ norm $O(h^{-2})$. Its angular term has norm $O(h^{-1}+h^{-2}\omega(h))$ by the mollifier derivative bound. On the support $|u|\le Ch$, the scaled flux $h^{3/2}F_h$ has sup norm $O(\omega(h)+h)$ and, in $h$-scaled longitude, modulus at distance $\delta\le1$ bounded by
$$
 C[\omega(h\delta)+(\omega(h)+h)\delta].
$$
Indeed $a-\widetilde a$ and $b-\widetilde b$ have increments bounded by $\omega(h\delta)+C\omega(h)\delta$. The factor $h^{3/2}(T_h)_u$ has bounded scaled longitude derivative. The scaled amplitude and derivative of $h^{3/2}(T_h)_\varphi$ are $O(\omega(h)+h)$ because $A_\varphi=O(\omega(h))$ and $h A_{\varphi\varphi}=O(\omega(h))$ on the support. The Dini integral of the displayed modulus tends to zero.

Set $V_h=(I+h^2B_*)^{-1}(T_h+h^2G_h)$ and $z=V_h-T_h$. The scaled graph norm of $V_h$ is bounded. The shifted equation for $z$ has source $h^2\operatorname{div} F_h$. The resolvent heat integral and the Gaussian kernel gradient in the source variable give $\|z\|_\infty\le Ch\|F_h\|_\infty$. For time $t h^2$ below a fixed small time the gradient bound integrated over the source belt is $C/(h\sqrt t)$. For larger times split off a fixed short heat step. On $h$-scaled boxes, $Z=h^{1/2}z$ solves a stationary divergence equation with scalar source bounded by $\|Z\|_\infty$ and divergence flux $h^{3/2}F_h$. The partial Dini estimate gives $\|\nabla Z\|_\infty=o(1)$ on smaller boxes in the pulse belt, uniformly as $h$ shrinks. The error in the pulse pairing is therefore $o(\alpha h^{-3/2})$, using its $O(\alpha)$ mass. The signed weighted pairing for $T_h$ gives the same lower bound for $V_h$. [Dong, Theorem 2.1](https://arxiv.org/abs/1201.5146)

For the part of $V_h$ on $h^2B_*>M$, represent the shifted inverse by its heat integral applied to the high projection of $(I+h^2B_*)V_h$. Split each heat time into two halves. The first gives $L^2$ damping $e^{-tM/2}$ and the second gives the local mixed gradient bound $C h^{-3/2}t^{-3/4}$ for small physical times and a bounded operator for larger times. Integration against $e^{-t}$ gives $C h^{-3/2}M^{-1/4}$ for the discarded gradient. A fixed cutoff $M$ and heat inversion on its retained spectrum give the pulse lower bound. With the mixed gradient upper and finite-turn estimates, the separated cusp supplies the full contrast law.

## A power gap for bounded strip rearrangements {#ou-clock-frame-cross-equator-gap}

Use both calibrated cutoffs of the conditional retained-zero preparation and positive tilt $\varepsilon=O(\alpha^3)$. Consider a detector obtained by conjugating round heat with an antipodally covariant, area-preserving, $D$-bi-Lipschitz map $\Phi$ that is the identity outside a belt of height $M\alpha$, with fixed $M>2$. The map can move the equator inside the belt and can vary with the angle. For fixed $D,M$ there is a finite odd integer $k$ such that, at every small heat width, the equal-tilt sample ratio is bounded below by
$$
 c\,\theta^{-1-1/(2k+1)}
       [\log(e/\theta)]^{2k/(2k+1)}.
$$
The bounds apply to each of the two cutoffs. The constants and $k$ can depend on the calibrated profiles and on $D,M$.

**A transverse moment survives.** Write $(\varphi,u)$ for the cylindrical coordinates about the limiting output axis and $(S,V)$ for the mapped longitude and height. The regularity and support of $\Phi$ give a longitude displacement of $O(\alpha)$, by comparing any point in the belt to a fixed point on its boundary. In particular the first longitude harmonic $c$ changes by $O(\alpha)$ on the pulse. The map preserves the belt. The signed linear source after centering the output axis is $e_\alpha'(u)\sqrt{1-u^2}\,c(\varphi)$. The scaled pulse $E_\alpha(v)=e_\alpha(\alpha v)$ converges uniformly to the even profile $P(v)$ and has uniformly bounded height variation. The calibrated row-zero sum is positive at both cutoffs. By the profile derivative formula and evenness, $P'$ is strictly negative on $(-1,-3/4)$.

For a mapped longitude $S$, consider the normalized inverse height path $\nu(w)=\alpha^{-1}u(\Phi^{-1}(S,\alpha w))$ on $[-M,M]$. Its endpoints are $-M,M$ and its Lipschitz constant is bounded in terms of $D$ in this fixed chart. Give these paths the probability law obtained by averaging $S$ with weight proportional to $c(S)^2$. Area preservation gives the occupation bound
$$
 \mathbb{E}\int_{-M}^M g(\nu(w))\,dw
 \le C\int_{-M}^M g(v)\,dv
 \qquad(g\ge0).
$$
The constant is uniform because the normalized longitude weight is bounded. Antipodal covariance makes the path law invariant under $\nu(w)\mapsto-\nu(-w)$.

Take the compact family of all probability laws on such Lipschitz paths with this occupation bound and reflection symmetry. The path space is compact by Arzelà–Ascoli and the occupation inequality is closed when tested against nonnegative continuous $g$. For each law consider the signed height measure given by the average of $P'(\nu(w))\,dw$. For any continuous test on $[-M,M]$, its pairing depends continuously on the law. To verify continuity, approximate $P'$ in $L^1$ by continuous functions and apply the occupation bound to make the error uniform over all the laws. The signed height measure is odd by reflection.

This signed measure is nonzero for every law in the family. For a path let $m(\nu)$ be the infimum of the times $w$ with $\nu(w)>-1$. Before $m(\nu)$ the source vanishes. In the next fixed time interval of length $\delta>0$, chosen so that the Lipschitz bound times $\delta$ is less than $1/4$, every active source value lies in $(-1,-3/4)$ and has negative sign. For a time strictly between $m(\nu)$ and $m(\nu)+\delta$, the cumulative signed source is strictly negative because the open active set has positive length before that time. These integrals are finite for almost every path by the occupation inequality. Let $m_*$ be the essential infimum of $m(\nu)$ under the law. Choose a time strictly between $m_*$ and $m_*+\delta$. At that time paths already active have a negative cumulative, the others have cumulative zero, and the active probability is positive. This gives a negative cumulative for the averaged measure.

Compactness now gives a fixed finite list of odd powers of height with at least one moment uniformly separated from zero. Otherwise one could take laws with all moments through increasing degree tending to zero and pass to a law annihilating all polynomials. Continuous tests would then all vanish. The degree bound can be chosen simultaneously for the two profiles. In the physical pairing with $c(S)(V/\alpha)^j$, the factors $c(\varphi)$ and $\sqrt{1-u^2}$ in the linear source can be replaced by $c(S)$ and one with $o(1)$ error, by total variation and small longitude displacement. The limiting derivative $P'$ may replace $E_\alpha'$ in these polynomial pairings by integration by parts in the original height. The tests have uniformly bounded scaled height derivative under $\Phi$, and $E_\alpha\to P$ uniformly. Thus for the actual pushed source, one of the odd monomials with degree at most $k$ still gives a uniformly nonzero pairing.

**Conversion to a heat lower bound.** Let $\eta=\alpha/h$ and assume $h\ge K\alpha$. In the first longitude Fourier mode choose finitely many initial tests $h^{-1/2}c(S)\zeta_j(V/h)$ with smooth compactly supported odd profiles. Their round heat images have an invertible matrix of scaled odd normal Taylor coefficients through degree $k$ for small $h$. For the flat one-dimensional limit one can take $\zeta_j(s)=\chi(s)G_1^{(j)}(-s)$ for the odd indices $j$, with $G_1$ the heat Gaussian and $\chi$ even, nonnegative, and positive on an interval. The resulting jet matrix, with derivatives as rows, is a positive definite Gram matrix of Gaussian derivatives. In the spherical first harmonic the scaled normal generator is
$$
 (1-h^2s^2)\partial_s^2-2h^2s\partial_s-h^2/(1-h^2s^2).
$$
Gaussian localization and local smooth parabolic estimates on scaled cylinders give convergence of its positive-time jets to the flat ones. The matrices therefore have uniformly bounded inverses.

For the nonzero moment of order $j\le k$, choose the scaled odd Taylor coefficients zero except for order $j$, with value $\eta^{k-j}$ there. The test has bounded $L^2$ norm, $L^1$ norm $O(h^{1/2})$, and support of width $O(h)$. On the pushed pulse the heat image is
$$
 h^{-1/2}c(S)\big[\eta^k(V/\alpha)^j+O(\eta^{k+1})\big].
$$
The Taylor error is uniform because the pushed height is bounded by $M\alpha$. Increase fixed $K$ to absorb that error. This proves a centered linear pulse pairing of order at least $h^{-1/2}(\alpha/h)^k$ before multiplying by the turn $\beta$.

For the actual contrast, the tilt error in this weak pairing is $O(\beta\varepsilon h^{-2})$. Indeed the $L^1$ pulse change under shifting its axis is $O(\varepsilon)$ by bounded variation, and one can move the turn to the pulse in the pairing with a derivative of the heat test composed with $\Phi$. The same argument with the $L^1$ rotation modulus $O(t)$ gives finite-angle remainder $O(\beta^2 h^{-2})$. This only uses the bounded first derivatives of $\Phi$. The regular part gives $O(\beta h^{1/2})$ in this test. Its contrast is $O(\beta)$ pointwise in a fixed equatorial neighborhood, the test's $L^1$ norm is preserved by $\Phi$, and the distant test tail is exponentially small.

Set $h_*=\alpha[\alpha\log(e/\alpha)]^{-1/(2k+1)}$. For $K\alpha\le h\le h_*$ all these errors are smaller than the main term $\beta h^{-1/2}(\alpha/h)^k$, using $\varepsilon=O(\alpha^3)$ and $\beta=O(\alpha^4)$. This gives an added-pair Hellinger distance squared of at least $c\beta_{\rm add}^2 h^{-1}(\alpha/h)^{2k}$. Dividing by the order-reversal upper contrast $C\beta_{\rm ord}^2/h$ gives a ratio at least $c\theta^{-2}(\alpha/h)^{2k}$. For $h\ge h_*$ the general distant-cusp lower bound gives ratio at least $c\theta^{-2}h\log(e/h)$. Both bounds reach the displayed order at $h_*$, with the lower one decreasing up to $h_*$ and the upper-width estimate increasing after it. Widths up to $K\alpha$ have the form-comparison ratio of order $\theta^{-2}$. The density bounds and product-affinity estimates convert these contrast ratios to sample ratios at a common error budget.

### Bounded image height with longitude reparameterization

The identity assumption can be replaced by requiring that $\Phi$ maps the whole input strip $|u|\le\alpha$ into $|V|\le M\alpha$. Here a finite pool of angular as well as height harmonics replaces the single angular test. To prove uniformity, suppose there were a sequence $\alpha\to0$ with all pairings of every fixed finite collection of odd angular modes times odd height monomials tending to zero. After taking a subsequence the maps and inverses converge uniformly by their bi-Lipschitz bound. The limit preserves the equator as a set and gives an antipodally covariant circle homeomorphism there. Its inverse longitude is denoted by $p(S)$. The source first harmonics converge to a nonzero first harmonic $c_*$ after a further subsequence.

Choose a smooth angular function $\chi$ supported on a sector where $c_*(p(S))$ is positive, with an opposite copy on the antipodal sector, so that $\chi(S)c_*(p(S))\ge0$ and has positive integral. Average the inverse paths with this fixed normalized weight. They can be taken on $[-M',M']$ with $M'>M$. The two endpoints lie below $-1$ and above $1$, after composing with a round height reflection if the limiting map exchanges hemispheres. Indeed the target rings outside the image strip belong to its exterior complementary components, which the limiting map identifies with the two hemispheres. The scaled inverse heights stay uniformly bounded there. The image equator has winding number one in magnitude and lies in $|V|\le M\alpha$, so a same-longitude point on that curve lies within $O(\alpha)$ of each sampled point. The inverse Lipschitz bound gives the stated bounded heights. The compact path and occupation arguments are unchanged with these endpoint conditions.

The input longitude of a point in the image strip converges uniformly to $p(S)$, using the uniform convergence of inverses. The limiting path law thus detects some odd height moment in the pairing with $\chi$. Replacing $\chi$ uniformly by a finite Fourier sum with only odd angular modes preserves the nonzero pairing by the uniform height variation bound. At least one mode in this sum contradicts the assumed vanishing pairings. This argument yields a uniform finite pool of tested modes and height degrees. For any one of those angular modes, the jet construction above uses the potential $-h^2m^2/(1-h^2s^2)$ for mode $m$. Its flat limit and uniform inversion are the same. The preimage of a fixed small output belt is in a fixed regular input belt, by proximity to the bounded image equator and the inverse Lipschitz bound. Hence the regular-part error in the heat probe remains $O(\beta h^{1/2})$. All the remaining bounds carry over, with the power gap evaluated at a degree chosen for the enlarged class.

## A regular arc of the image equator gives a power gap {#ou-clock-frame-curved-equator-gap}

Use both calibrated cutoffs of the conditional retained-zero preparation and positive preparation tilt $\varepsilon=O(\alpha^3)$. Fix an antipodally covariant, area-preserving bi-Lipschitz map $\Phi$ and use its conjugation of round heat for both candidates. Suppose the image of the limiting equator under $\Phi$ has a nonempty relatively open $C^{1,\gamma}$ arc for some $\gamma>0$. There is a fixed $\delta>0$ for which the equal-tilt sample ratio at every sufficiently small heat width is at least
$$
 c\,\theta^{-1-\delta}\log(e/\theta).
$$
The constants can depend on the map and the chosen arc. The result extends the local strip comparison to a curved image with unrestricted image height elsewhere.

**A surviving moment on the regular arc.** Use one graph chart on a closed subarc in the given regular arc, and its antipodal copy, chosen disjoint. Along a sequence of physical angles the normalized longitude speeds of the centered pulse have a subsequence converging to a nonzero first harmonic $c_*$. The preimage on the original equator of a relatively open arc is open in that circle. Since a first harmonic has only two zeros, choose a smooth ambient weight $q$ supported in a smaller sector on which the source limit speed is of fixed nonzero sign. Choose its sign to agree with the speed, and extend it with opposite sign on the antipodal sector. The product restricted to the two image arcs is nonnegative with positive integral. In a sufficiently small fixed neighborhood it has the same property after pulling the source angle back by $\Phi^{-1}$ and using the converging speeds. The weight can be kept fixed along the subsequence.

For $h$ small, smooth the graph defining the arc in its tangential parameter at width $h$. The smoothed graph has distance $O(h^{1+\gamma})$ from the arc, normal error $O(h^\gamma)$ and curvature $O(h^{\gamma-1})$, using $0<\gamma\le1$. Work on an interior portion of that graph containing the support of the weight. It has a tubular normal chart on width $\rho_h=c_0h^{1-\gamma}$ for a sufficiently small fixed $c_0$. Indeed on a fixed graph patch the tangential coordinate stays monotone under small normal displacements. In the normal chart the Jacobian relative to arclength is $1+O(|d_h|h^{\gamma-1})$. Here $d_h$ is the signed geodesic distance, with sign chosen to agree across the arc with the source height. The signed distance and the graph on the antipodal patch are obtained by reflection.

Consider widths $h\ge K\alpha$ with $h^{1+\gamma}=o(\alpha)$. In these ranges the pushed thin source on the support of $q$ lies in $|d_h|\le C\alpha$, by the Lipschitz bound and the distance of the smoothed graph to the true image. Along each normal line use the inverse input-height path $\nu(w)=u(\Phi^{-1}(S,\alpha w))/\alpha$, where $S$ parametrizes the smoothed graph and the normal coordinate is $\alpha w$. On one common bounded interval of $w$ the path is uniformly Lipschitz and its input height is bounded. For sufficiently large fixed bounds on $w$, its endpoints lie below $-1$ and above $1$. This follows from the separation by the image arc and the fact that the two boundary curves of the input pulse lie at distance $O(\alpha)$ from it. The normal crosses the graph patch from the lower side to the upper side for both the true and smoothed arcs. The path range bound follows by comparison with the inverse of the nearest point on the true image arc.

Average these paths with the normalized nonnegative weight given by $q$ times the source harmonic at the inverse image of their footpoints, times the arclength density. This weight and its normalization are bounded above and the normalization is bounded away from zero along the subsequence. The source harmonic at other points on the line differs from its footpoint value by $O(\alpha)$ on the relevant strip. The normal-coordinate Jacobian differs from its footpoint value by $O(\alpha h^{\gamma-1})=o(1)$. Area preservation and the bounded weight give the same occupation bound as in the strip argument. Antipodal covariance yields reflection symmetry of the law.

Apply the first-entrance argument to these compact inverse-height laws. The lower edge of each calibrated derivative has one strict sign, so no limiting law annihilates all odd height polynomials. Replacing the scaled physical pulse derivative by $P'$ in the moment pairings is justified by uniform primitive convergence and bounded height derivatives of the tests. It follows that some odd $j\le k$ has a pairing uniformly separated from zero with $q(d_h/\alpha)^j$, for a finite odd $k$. The bound on $k$ can be chosen before specifying a power relation between $h$ and $\alpha$. The path class uses only common endpoints, a common Lipschitz bound and the occupation bound as long as $h^{1+\gamma}/\alpha$ is small. Uniformity over the source harmonic phases follows by contradiction and subsequence compactness. If no fixed finite pool of the tests detected the source, choose failing phases, pass to a limiting phase and choose the weight above. Its positive limiting normalization then gives the contradiction in the compact path class.

**Heat tests on the curved arc.** Let $\zeta$ be a linear combination of the fixed odd, smooth, compactly supported one-dimensional jet profiles. Use the flat time-one heat jet matrix to choose the combination with normal Taylor coefficients zero through order $k$ except for order $j$, where the coefficient is $(\alpha/h)^{k-j}$. This gives uniformly bounded profile coefficients. Use the initial test $h^{-1/2}q\,\chi(d_h/\rho_h)\zeta(d_h/h)$, with $\chi$ an even cutoff equal to one near zero. Its $L^2$ norm is bounded, its $L^1$ norm is $O(h^{1/2})$, and its support lies at distance $O(h)$ from the selected arcs.

At physical time $t$, put the one-dimensional heat evolution at time $t/h^2$ in place of $\zeta$ in this formula. Since $|\nabla d_h|^2=1$, the second normal derivative cancels the time derivative. The remaining residual from the Laplacian is $O(h^{\gamma-5/2})$ in sup norm for $0\le t\le h^2$, using $\Delta d_h=O(h^{\gamma-1})$ in the inner tube and the fixed derivatives of $q$. Terms with derivatives of the tube cutoff are exponentially small in $(\rho_h/h)^2$ by the flat Gaussian tail. Duhamel's formula and sup norm contraction give a final heat-image error $O(h^{\gamma-1/2})$. The polynomial-normal part of the heat image on the pulse is
$$
 h^{-1/2}q\big[(\alpha/h)^k(d_h/\alpha)^j
                  +O((\alpha/h)^{k+1})\big].
$$
The coefficient $\chi$ equals one there. By increasing $K$ the Taylor error is small relative to the surviving moment.

Choose
$$
 0<\delta<\min\{1/(2k+1),\,\gamma/(k+\gamma)\},
 \qquad h_*=\alpha^{1-\delta}.
$$
For $K\alpha\le h\le h_*$, the graph approximation error is $o(\alpha)$ and the Duhamel error is smaller than the pairing scale $h^{-1/2}(\alpha/h)^k$, since their ratio is bounded by $C h^\gamma(h/\alpha)^k$. The finite-turn and tilt errors in the heat pairing remain $O((\beta^2+\beta\varepsilon)h^{-2})$ by bounded variation and the round gradient bound. The regular part is $O(\beta h^{1/2})$ in this test. The inverse Lipschitz bound places the preimage of the support and its fixed neighborhood in the regular input belt, and the distant heat tail is exponentially small. These errors are negligible relative to $\beta h^{-1/2}(\alpha/h)^k$ throughout the indicated range.

Thus the sample ratio for $K\alpha\le h\le h_*$ is at least $c\,\theta^{-2}(\alpha/h)^{2k}$, which dominates $\theta^{-1-\delta}\log(e/\theta)$. For $h\ge h_*$ the general distant-cusp estimate gives at least $c\,\theta^{-2}h\log(e/h)$, at least the required order there. Shorter widths follow from form comparison. If the arc has a fixed positive-reach $C^{1,1}$ chart, the same proof uses its signed distance without smoothing. The Duhamel error is then $O(h^{1/2})$ and one can use the strip crossover $h_*=\alpha[\alpha\log(e/\alpha)]^{-1/(2k+1)}$. This recovers the sharper lower order $\theta^{-1-1/(2k+1)}[\log(e/\theta)]^{2k/(2k+1)}$ for that case.

## Full pulse recovery across a Lipschitz graph {#ou-clock-frame-lipschitz-transverse}

Use the two calibrated cutoffs and the conditional retained-zero preparation. Conjugate round heat by a fixed antipodally covariant, area-preserving bi-Lipschitz map $\Phi$. Suppose an open part of the image equator in a cylindrical chart is a Lipschitz graph $V=g(S)$. Orient $R=V-g(S)$ to be positive on the image of the positive input side. Write $q_\varphi(u)=R(\Phi(\varphi,u))$ on a fixed neighborhood of that arc, where $u$ is input height. Either one of the following conditions suffices for full recovery of both isotropic contrast orders in a sufficiently small fixed tilt cone.

- For almost every input longitude, $q_\varphi$ is nondecreasing in the neighborhood.
- There are constants $0<a\le b$ with $b/a<5.15$ such that $q_\varphi(u)/u\in[a,b]$ for almost every point in the neighborhood with $u\ne0$.

The equal-tilt minimum sample ratio again has order $\theta^{-4/3}[\log(e/\theta)]^{2/3}$. These conditions allow longitude motion and require only a Lipschitz image graph.

**A directed heat test.** Choose a smooth nonnegative cutoff $\chi$ supported strictly inside a graph sector whose inverse image has positive first-harmonic rotation speed $c(\varphi)$ bounded away from zero. Use a smaller subarc where $\chi$ is positive and put the opposite cutoff on the antipodal sector. The desired arc exists because the harmonic has only two zeros. Uniformity in its phase follows by a finite cover of the possible phases. Take a smooth odd compactly supported $f$ with $f'(z)=1$ for $|z|\le L$, where $L$ is a large fixed constant, and $|f'|\le C$ independently of $L$ by rescaling one profile. For round heat $P_{h^2}$ use the initial test
$$
 \psi_h(S,V)=h^{-1/2}\chi(S) f(R/h).
$$
On the antipodal chart use the reflected signed height and opposite cutoff so that $\psi_h$ is even. The test has bounded $L^2$ norm and $L^1$ norm $O(h^{1/2})$ and is supported in an $O(h)$ strip about the chosen arcs. Its weak gradient has sup norm $O(h^{-3/2})$.

For any smooth vector field $Y$ agreeing with a coordinate derivative on the chosen chart, express it as a smooth linear combination of the round rotational Killing fields. These commute with round heat. The commutator therefore satisfies
$$
 \|Y P_{h^2}\psi_h-P_{h^2}Y\psi_h\|_\infty
 \le C h\|\nabla\psi_h\|_\infty ,
$$
by the first-distance moment of the Gaussian kernel. On the selected chart, differentiating the test gives its leading gradient $h^{-3/2}\chi(S) f'(R/h)(-g'(S),1)$. The cutoff derivative is $O(h^{-1/2})$. Let $b_h=P_{h^2}(\chi f'(R/h))$ on the selected arc, extending the expression by the chart cutoff and treating the antipodal patch separately. For points of the pushed pulse, $|R|\le C\alpha$. When $h\ge K\alpha$, a heat step of length at most $cLh$ stays in the interval where $f'=1$. The complementary kernel mass is $O(e^{-c'L^2})$. Smoothness of $\chi$ gives
$$
 b_h(S,V)=\chi(S)+O(h+e^{-c'L^2})
$$
up to exponentially small contributions across the fixed chart margins.

The coefficient $g'(S)$ is fixed and bounded measurable. In the longitude derivative replace its heated value with $g'(S)$ multiplying $b_h$. The error is controlled by the heat average of $|g'(S')-g'(S)|$. Integration in the target height of the Gaussian bound dominates its supremum over the thin pulse at a fixed $S$ by the one-dimensional Gaussian average at width $h$. Its $L^1$ norm in $S$ tends to zero by continuity of translations in $L^1$ for $g'$. Since the mapped strip at each $S$ has thickness $O(\alpha)$, pairing this error with the bounded pulse costs $o(\alpha h^{-3/2})$. The chain rule and the bounded derivative of $\Phi$ now give, in the pulse pairing, the leading input-height derivative
$$
 h^{-3/2}\chi(S(\Phi(\varphi,0)))\,q_\varphi'(u).
$$
The other errors are $O(\alpha h^{-3/2}(h+\alpha+e^{-c'L^2}))$ in the pairing. Here the cutoff can be evaluated on the source equator because its change across the pulse is $O(\alpha)$. Heat gradients outside the fixed chosen sectors have Gaussian decay, so changes or folds on those parts of the image do not enter the lower-bound test.

**The signed crossing.** The centered linear source is $e_\alpha'(u)\sqrt{1-u^2}\,c(\varphi)$. Integrating by parts with the input-height derivative leaves the fiber integral $-\int e_\alpha(u)q_\varphi'(u)\,du$ times the positive angular weight and $h^{-3/2}$. The metric factor differs from one by $O(\alpha^2)$ and its derivative is $O(\alpha)$ on the pulse, giving lower-order errors. If $q_\varphi$ is nondecreasing, its total increase across any fixed central fraction of the strip is at least $c\alpha$ by the bi-Lipschitz comparison of distance to the graph. The limiting $P$ is strictly negative on that fraction and nonpositive throughout. Uniform convergence of the scaled profile controls the error by its sup norm times the uniform variation of $q_\varphi$. This gives a positive lower bound of order $\alpha$.

For the second condition define $A_i=\int_0^1 \xi(P_i'(\xi))_+\,d\xi$ and $B_i=\int_0^1 \xi(P_i'(\xi))_-\,d\xi$, where both parts are nonnegative. Integration by parts changes the leading fiber integral to $\int P_i'(v)q_\varphi(\alpha v)\,dv$. The integrand on the negative half is estimated using oddness of $P_i'$ and the same two bounds on $q_\varphi(u)/u$. The integral is at least $2\alpha(a A_i-b B_i)$. By the constant row slopes on quarter intervals, $A_i,B_i$ are finite signed sums of successive differences of $\sqrt{1-\xi^2}$. Arb gives $A_i/B_i$ about $5.1531971162$ and $6.3452629875$ at the two cutoffs. The exact scaled pulse can replace $P_i$ by integration by parts and uniform primitive convergence against the uniformly Lipschitz scaled $q_\varphi$. In a sufficiently small fixed tilt cone all profile errors can be absorbed in either strict fiber lower bound. Choose $L$ large and then the widths small. The lower pairing therefore has magnitude at least $c\alpha h^{-3/2}$ before multiplying by the turn.

**Finite turns and the upper bound.** The tilted axis shift and finite turn together have weak test error $O(\beta(\varepsilon+\beta) h^{-3/2})$ by the height variation bound, moving the rotation to the pulse and using the heat gradient bound. This is absorbed for a sufficiently small tilt cone. In this test the regular contrast contributes $O(\beta h^{1/2})$, from its bounded slope near the input equator and the test's $L^1$ bound. Away from a regular input neighborhood its contribution is exponentially small by the support of the initial test and the bi-Lipschitz comparison. Thus the test gives the pulse lower bound whenever the pulse dominates the distant logarithmic cusp, and that cusp gives the remaining lower scale.

The wide pulse upper bound holds for any such bi-Lipschitz conjugation, including images that are not graphs. The image of the rotated pulse is within $C\alpha$ of the image equator $\Gamma$. Its area in any ball of radius $r$ is at most $C\alpha r$, by pulling back the ball and intersecting the input strip. Dualize the finite turn against one heat-kernel derivative. Its Gaussian bound, integrated over the mapped strip, gives a pointwise upper bound $C\beta\alpha h^{-2}\exp[-c\,\operatorname{dist}(x,\Gamma)^2/h^2]$ for $h\ge K\alpha$. The integral of the squared exponential is $O(h)$ by the area bound for the $h$-neighborhood of $\Gamma$. The pulse norm is therefore at most $C\beta\alpha h^{-3/2}$. Add the regular part using form comparison. The narrow widths and order reversal use the preceding measurable-tensor estimates. This gives the full contrast orders and the stated minimum ratio.

**A rough example.** A shear $(S,V)=(\varphi,u+g(\varphi))$ has $q_\varphi(u)=u$. A periodic Lipschitz $g$ with $g(\varphi+\pi)=-g(\varphi)$ can have slope jumps at a dense set. For example on $[0,\pi]$ sum $(\varphi-s_n)_+$ with positive summable coefficients at distinct dense $s_n$, and remove the linear chord so the endpoints vanish. Extend antipodally and scale the amplitude small. The resulting shear extends to a global antipodally covariant area-preserving bi-Lipschitz map as the time-one flow of a Hamiltonian $G(\varphi)\chi_0(u)$, with $G'=-g$, an antipodally odd choice of primitive, and an even height cutoff equal to one on a band containing the entire local shear. Its image equator has no open $C^1$ arc and nevertheless retains the full pulse.

## Pulse recovery on a positive fraction of logarithmic scales {#ou-clock-frame-log-scale-recovery}

Use a fixed antipodally covariant, area-preserving bi-Lipschitz conjugation of round heat, with no regular-arc assumption on the image equator. At both calibrated cutoffs of the conditional retained-zero model, allow positive tilts in a sufficiently small fixed cone $\varepsilon\le c_0\alpha$. There is a fixed length $L_0$ such that every sufficiently small interval of scales of length $L_0$ in $\log\alpha$ contains a positive fraction of scales at which both cutoffs retain the full isotropic contrast laws. The fraction has a uniform positive lower bound. On those scales, the equal-tilt sample ratio minimized over heat widths has order $\theta^{-4/3}[\log(e/\theta)]^{2/3}$.

The good scales are shared by the allowed tilt directions. The fraction is measured in the continuous angle model. For rationally compiled choices one can prescribe $\varepsilon=\theta^3$ along a fixed direction at the first output and pull its axis back through $R_1$. The resulting $\alpha\asymp\theta$ is smooth and strictly increasing near zero. The good set contains an open interval in each log window, hence also admits rationally compiled choices.

**A signed-distance heat test.** Let $\Gamma$ be the image equator and $d$ the signed spherical distance to $\Gamma$, positive in the image of the positive input hemisphere. Since $\Gamma$ separates the sides, $d$ is globally Lipschitz. It is antipodally odd. For input longitude $\varphi$ let $z_\varphi=\Phi(\varphi,0)$ and $q_\varphi(u)=d(\Phi(\varphi,u))$. Bi-Lipschitz comparison of distance to the equator gives constants $0<a<b$ with
$$
 a\le q_\varphi(u)/u\le b
$$
at all sufficiently small nonzero input heights.

For almost every $\varphi$ the bi-Lipschitz parametrization of $\Gamma$ has a nonzero derivative at $\varphi$. Write $n_\varphi$ for its oriented unit normal in the tangent plane of the sphere. In any fixed bounded rescaled neighborhood of $z_\varphi$, the curve tends to its tangent line. The normal sign follows from local blow-ups of $\Phi$ and its inverse. Every subsequential bi-Lipschitz limit maps the input half-planes to the two half-planes of this line with the same orientation of the parametrized boundary. The signed distance therefore converges uniformly on bounded rescaled neighborhoods to the oriented linear height. The scaled gradients are bounded by $1+o(1)$ in Euclidean charts. Weak convergence to a unit vector and that bound give strong local $L^2$ convergence by expanding the squared difference. At scale $\alpha$ the same uniform distance convergence gives
$$
 \sup_{|u|\le\alpha}
 |q_\varphi(u)-n_\varphi\cdot(\Phi(\varphi,u)-z_\varphi)|=o_\varphi(\alpha)
$$
in a local orthonormal chart.

The centered first longitude harmonic $c_\alpha$ has amplitude bounded above and below, since the comparison axis is perpendicular to the first output axis, which tends to $y$. Fix small $\kappa>0$. In the input belt use the weight $c_\alpha/(c_\alpha^2+\kappa^2)$ times an even height cutoff equal to one near zero. Its pushforward $\chi_\alpha$ is antipodally odd and uniformly Lipschitz at fixed $\kappa$. In the centered pairing the weight is $W_\alpha=c_\alpha^2/(c_\alpha^2+\kappa^2)$, with $\|1-W_\alpha\|_{L^1_\varphi}=O(\kappa)$ uniformly in phase, by integration across the simple zeros. For an odd smooth compactly supported $f$ with $f'=1$ on a large fixed interval $[-L,L]$, take $\psi_h=h^{-1/2}\chi_\alpha f(d/h)$. Its $L^2$ norm is bounded and its $L^1$ norm is $O(h^{1/2})$ by the tubular area bound. Its gradient is $O(h^{-3/2})$ in sup norm.

Round Killing fields commute with heat. Each such field applied to $P_{h^2}\psi_h$ therefore averages its derivative on the initial test. At $x=\Phi(\varphi,u)$, $|u|\le\alpha$ and $h\ge K\alpha$, the leading gradient of that initial test is $h^{-3/2}\chi_\alpha f'(d/h)\nabla d$. On a ball of radius bounded by a sufficiently small fixed multiple of $Lh$ about $z_\varphi$, the factor $f'$ is one. The kernel mass outside that ball is exponentially small in $L^2$. The variation of the Killing fields and $\chi_\alpha$ over heat neighborhoods gives $O(h)$ after scaling the gradient by $h^{3/2}$. The distance-gradient convergence and the Gaussian kernel bound show that the remaining error in the scaled derivative is $o(1)$ in input longitude after integrating against the pulse, uniformly on widths $h\ge K\alpha$ tending to zero. In detail, the kernel bound reduces its local integral to the rescaled $L^1$ error of the normals at each differentiability angle. The envelope is bounded independently of angle and width, so dominated convergence applies. To replace the derivative of the oriented linear height by $q_\varphi'(u)$ in the pulse pairing, integrate by parts. Their primitives differ by $o_\varphi(\alpha)$ and the pulse variation is uniformly bounded. The error has a common $O(\alpha)$ envelope, so dominated convergence also applies to this replacement.

Thus the centered pulse pairing, before multiplying by $\beta$, is
$$
 h^{-3/2}\int W_\alpha(\varphi)
                 \left[-\int e_\alpha(u)q_\varphi'(u)\,du\right]d\varphi
 +O(\alpha h^{-3/2}e^{-cL^2})+o(\alpha h^{-3/2}).
$$
Here one integrates by parts in the input height. The even metric factor in the linearized source differs from one by $O(\alpha^2)$ and its derivative by $O(\alpha)$ on the pulse. Replacing $W_\alpha$ by one costs at most $C\kappa\alpha h^{-3/2}$ by the uniform Lipschitz bound of the fiber distances. The finite turn and the axis replacement alter the pairing by at most $C\beta(\varepsilon+\beta)h^{-3/2}$ after multiplying the linear pairing by $\beta$. This follows by moving the rotation to the pulse, applying the $L^1$ height variation bound and using the gradient sup norm of the heat test. The regular contrast gives $O(\beta h^{1/2})$ in this test, by its bounded slope in an input belt and the exponentially small heat tail away from that belt.

**A joint logarithmic window.** Put $t=\log\alpha$ and define
$$
 B(t)=\int\left[
       \frac{q_\varphi(e^t)}{e^t}
       +\frac{q_\varphi(-e^t)}{-e^t}\right]d\varphi .
$$
There are fixed $0<B_-\le B_+$ bounding this function for all sufficiently negative $t$. The scaled fiber pairing can replace the normalized actual pulse derivative with $P_i'$ by uniform primitive approximation and the Lipschitz bound of $q_\varphi$. The error is uniformly as small as desired by shrinking the tilt cone and upper angle, using continuity of the projected profile in its transverse direction. Oddness of $P_i'$ gives, up to that small error, the normalized leading coefficient
$$
 \int_0^\infty K_i(r)B(t-r)\,dr,
 \qquad K_i(r)=e^{-2r}P_i'(e^{-r}),
$$
for cutoff $i$. Both kernels are integrable with a finite first absolute moment. Their first-end singularity is $O(r^{-1/2})$ and the other end decays exponentially.

Take $K_\wedge(r)=\min\{K_1(r),K_2(r)\}$. Its integral equals the common lower radial moment $\int_0^1 \xi\min\{P_1'(\xi),P_2'(\xi)\}\,d\xi$. Arb bounds this moment above $0.0003$, using the constant row jump on each quarter interval and the exact radical antiderivative. Write $\mu_\wedge$ for that positive integral. Since $B\ge0$, convolution with $K_\wedge$ is a lower bound for both leading coefficients. On any sufficiently negative interval $I$ of length $L_0$,
$$
 \int_I (K_\wedge*B)(t)\,dt
 \ge \mu_\wedge B_- L_0-2 B_+\int_0^\infty r|K_\wedge(r)|\,dr .
$$
To obtain the error, shift the integration interval by $r$ and bound the two end pieces by their lengths times $B_+$. Choose $L_0$ so that the right side is at least $\mu_\wedge B_- L_0/2$. The integrand is uniformly bounded. Hence it exceeds $\mu_\wedge B_-/4$ on a uniform positive fraction of the window. Convolution is continuous uniformly in $t$ by $L^1$ translation continuity of $K_\wedge$, so the good set contains subintervals with a strict lower margin.

The same good set can be chosen at the nominal scale $t_0=\log(\sin\theta)$. Since the nominal preparation axis has transverse component of size $\sin\theta$, the actual component satisfies $|\alpha-\sin\theta|\le\varepsilon$. Hence $|\log\alpha-t_0|\le C c_0$ in the allowed cone. The uniform continuity of the convolution comes from the $L^1$ translation modulus of $K_\wedge$ and the uniform bound on $B$. Shrinking the cone preserves a positive margin at the actual scale for every allowed direction whenever the nominal scale belongs to the strict good set. The change from $t_0$ to $\log\theta$ has derivative tending to one, so a fixed positive fraction also persists on logarithmic physical-angle windows, with a fixed enlargement of the window length if needed.

At those scales choose small $\kappa$ and a small tilt cone, then large $L$ and a small upper width, to absorb the pairing errors. This gives pulse norm at least $c\beta\alpha h^{-3/2}$ whenever the pulse scale dominates the regular logarithmic term. The cusp lower bound handles the complementary widths. The arbitrary-conjugation wide upper bound, narrow-width form estimates and the order comparison give the full isotropic laws at both cutoffs. Thus for a fixed conjugation the suppression can occur on special sequences, while every sufficiently small logarithmic window contains a definite fraction of jointly recovered scales.

### A distortion condition for every scale

If the range ratio $B_+/B_-$ is below $5.15$, recovery holds at every sufficiently small scale. In fact at cutoff $i$ the convolution is at least $B_- A_i-B_+ B_i$, with $A_i=\int_0^1 \xi(P_i')_+\,d\xi$ and $B_i=\int_0^1 \xi(P_i')_-\,d\xi$. The two certified ratios $A_i/B_i$ are both above $5.15$. The same error absorption therefore gives the full law at all widths and scales. For a conjugation with bi-Lipschitz bound $D$, the signed-distance ratio $q_\varphi(u)/u$ lies between $D^{-1}$ and $D(1+O(u^2))$, because the round distance to the input equator is $\arcsin|u|$. In particular $D^2<5.15$ suffices, for any image curve. The condition on $B$ also allows larger local distortion when its angular average varies little with height.

## A logarithmic-window gap for reflection-symmetric diffusion {#ou-clock-frame-reflection-window-gap}

Use both calibrated cutoffs of the conditional retained-zero model and choose a fixed physical transverse tilt direction with $\varepsilon=\theta^3$. Suppose the common post-return diffusion is symmetric, bounded measurable, uniformly elliptic, and antipodally covariant. In a fixed belt about the limiting output equator, assume that its tensor also commutes with reflection across the equator. Then fixed constants $L_0>1$ and $\delta>0$ exist such that every sufficiently small scale interval $[A/L_0,A]$ contains an $\alpha$ at which both cutoffs have equal-tilt sample ratio at least
$$
 c\,\theta^{-1-\delta}\log(e/\theta)
$$
throughout the small heat-width range. The detector may vary arbitrarily with both coordinates inside the belt subject to the reflection and ellipticity conditions.

**An odd heat test.** Start with a globally reflection-symmetric detector. Its heat operator on functions odd in the signed input height $u$ restricts on $u>0$ to the Dirichlet heat operator of the hemisphere, by restriction of the symmetric quadratic form. Let $\phi_D$ be its positive first Dirichlet eigenfunction and define $R_h(\varphi,u)=\phi_D(\varphi,u)/\phi_D(\varphi,h)$. At time $h^2$, for $0<u<h$ and initial points of height comparable to $h$, the Dirichlet kernel has two-sided Gaussian bounds with prefactor $h^{-2}R_h(\varphi,u)$. The hemisphere is inner uniform, and the intrinsic metric and volumes are comparable to the round ones by ellipticity. In the boundary factors of the Dirichlet heat-kernel estimate one can use $\phi_D(\varphi,h)$ as the reference value at the output and replace the initial factor by order one, by the interior Harnack inequality at comparable depths. [Lierl and Saloff-Coste, Theorem 7.9](https://arxiv.org/abs/1210.4586)

Let $c(\varphi)$ be the limiting first longitude harmonic of the comparison turn. Take initial test $h^{-1/2}c(\varphi) f(u/h)$ for $u>0$, with $f$ smooth nonnegative, supported in $[1,2]$ and positive on a subinterval. Extend it oddly across $u=0$. The test is antipodally even, has bounded $L^2$ norm and $L^1$ norm $O(h^{1/2})$. Its heat image on the positive side, denoted $F_h$, satisfies
$$
 F_h(\varphi,u)=c(\varphi)F_h^+(\varphi,u)
                    + O(h^{1/2}R_h(\varphi,u)),
 \qquad F_h^+\asymp h^{-1/2}R_h,
$$
where $F_h^+$ is the positive-side heat image with angular factor one. The lower bound for $F_h^+$ integrates over the initial patch of width and height comparable to $h$ around that longitude. The error uses the angular variation of $c$ and the first-distance moment of the same Gaussian upper bound. Hence $c F_h$ is bounded above and below by positive constants times $c^2 h^{-1/2}R_h$ when $|c|\ge C h$, with $C$ fixed large. On the remaining longitudes its absolute value is at most $C h^{3/2} R_h$.

Boundary Hölder and Carleson estimates for the positive ground state give, for $a\le h/4$ and $0<u\le a/4$,
$$
 R_h(\varphi,u)\le C(u/a)^\gamma R_h(\varphi,a).
$$
On $u\in[a/4,a/2]$ the ratio is comparable to $R_h(\varphi,a)$ by interior Harnack. Also $R_h\le C$ on $u\le h/4$, and $R_h(\varphi,a)\ge c(a/h)^\nu$ for a fixed $\nu>0$ by a dyadic Harnack chain in height. The elliptic boundary estimates apply to the eigenfunction by lifting it to the positive harmonic function $e^{\sqrt{\lambda_D}t}\phi_D$ for the product elliptic form with one extra coordinate, where $\lambda_D$ is the first Dirichlet eigenvalue. In these local estimates the extended equatorial boundary is smooth, the coefficients are bounded, measurable and uniformly elliptic, and the Rayleigh quotient bounds $\lambda_D$. [Caffarelli, Fabes, Mortola and Salsa, boundary comparison](https://doi.org/10.1512/iumj.1981.30.30049)

**A joint sign after scale averaging.** On positive normalized height let $J(v)=\min_i P_i'(v)$ and let $Q(v)=-\int_v^1J(s)\,ds$ for $0\le v\le1$, extended by zero for $v>1$. Arb gives $Q<0$ on $[0,1)$ by the four knot values and monotonicity between knots. For $\alpha_0=A/L_0$,
$$
 \int_{\alpha_0}^{A}\alpha^{-1}J(u/\alpha)\,\frac{d\alpha}{\alpha}
 =\frac{Q(u/\alpha_0)-Q(u/A)}{u}.
$$
The right side is nonnegative for $u\ge\alpha_0$ and is at least $c/A$ on $[A/4,A/2]$ when $L_0>4$. On $0<u<\alpha_0$ its absolute value is at most $C/u$.

Use $h=A^{1-\delta}$ with a small fixed $\delta>0$. At a longitude with $|c|\ge Ch$, integrate the averaged source against $cF_h$. The positive outer contribution is at least $c_1 c^2 h^{-1/2}R_h(\varphi,A)$. The possible negative inner contribution is at most $C_1 L_0^{-\gamma}c^2 h^{-1/2}R_h(\varphi,A)$ by the boundary estimate and integration of $(u/A)^\gamma/u$. A sufficiently large fixed $L_0$ absorbs it. On a fixed sector $|c|\ge c_2>0$, the remaining lower bound integrates to at least $c h^{-1/2}(A/h)^\nu$. On the set $|c|<Ch$ the error is $O(h^{3/2})$, using $R_h\le C$ and the uniform total variation of the profiles integrated over the fixed log window. This is smaller than the outer lower bound if $\delta$ is sufficiently small.

Consequently some $\alpha\in[\alpha_0,A]$ has common lower-source pairing at least $c h^{-1/2}(A/h)^\nu$. At each such scale, the pairings with $P_i'$ are at least this common pairing up to $O(h^{3/2})$, since $cF_h\ge0$ outside the small-amplitude region and $J\le P_i'$. Oddness in height gives the same sign on the full sphere.

**Physical turns and all widths.** In the chosen tilt family the normalized pulse differs uniformly from $P_i$ by $O(\sqrt\alpha)$. In the ring parametrization the points and threshold arguments move by $O(\alpha)$. Threshold events can change only within the finitely many width-$O(\alpha)$ value neighborhoods of the limiting trigonometric boundaries. Each such angular set has length $O(\sqrt\alpha)$, including at a tangency. The normalized reflected regular density has the same bound by the ring argument. The physical profile error in the derivative pairing is therefore $O(\alpha h^{-1})$ before the turn, by the $L^2$ profile error and the form gradient estimate. The first-harmonic direction error is $O(\theta)$ in this fixed family and the even metric factor differs from one by $O(\alpha^2)$. Their pairings are smaller. Center-axis replacement and finite rotation cost $O(\beta(\sqrt\varepsilon+\sqrt\beta)/h)$ after multiplication by $\beta$, using the $L^2$ version of the bounded-variation shift estimate. The regular contrast contributes $O(\beta h^{1/2})$ to the test by the local slope bound, Gaussian decay outside a fixed belt and the test's $L^1$ bound. These errors are all smaller than $\beta h^{-1/2}(A/h)^\nu$ after decreasing $\delta$.

Thus the detected Hellinger distance squared at the selected scale and heat width $h$ is at least $c\beta_{\rm add}^2 h^{-1}(A/h)^{2\nu}$. Hellinger contraction gives the same lower bound at every smaller width $h'\ge K\alpha$, while the order contrast is at most $C\beta_{\rm ord}^2/h'$. Since $\alpha\asymp A$, the sample ratio throughout this range is at least $c\theta^{-2}(\alpha/h)^{2\nu+1}$. Choose $\delta<1/(2\nu+2)$ to make this dominate $\theta^{-1-\delta}\log(e/\theta)$. Shorter widths use the form comparison. At all widths greater than $h$, the distant-cusp bound gives ratio at least $c\theta^{-2}h\log(e/h)$, which supplies the same lower order.

If reflection covariance holds only in a fixed belt, average the tensor with its reflected tensor outside the belt by taking the global reflected average. The two operators agree on the belt, preserve antipodal covariance, and are uniformly elliptic. The cosine-wave localization of the heat operator gives an $L^2$ to local $H^1$ difference $O(e^{-c/h^2})$ on a smaller belt. Pairing this with the thin finite contrast costs $O(\beta\sqrt\alpha\, e^{-c/h^2})$ by integrating a first rotation derivative. Thus the pulse estimate transfers to the original detector. The regular and cusp estimates concern the original detector directly. This completes the fixed-window lower bound in both cases.

## Reflected-window lower bounds under averaged asymmetry decay {#ou-clock-frame-averaged-reflection-defect}

Use both calibrated cutoffs of the conditional retained-zero model, with the fixed physical tilt family $\varepsilon=\theta^3$. Let $D$ be a symmetric, antipodally covariant, bounded measurable uniformly elliptic detector tensor. Write $\mathcal R$ for reflection across the limiting output equator $E$. Suppose there are $C,\gamma>0$ such that, for every $p\in E$ and small $r$,
$$
 \frac{1}{r^2}\int_{B(p,r)}|D-\mathcal R_*D|\,d\mu\le C r^\gamma .
$$
Here tensor norms and spherical balls refer to the round metric. Then there are fixed $L_0>1$ and $\delta>0$ such that each sufficiently small window $[A/L_0,A]$ contains a common scale $\alpha$ where both cutoffs have sample ratio at least $c\theta^{-1-\delta}\log(e/\theta)$ throughout the small heat-width range. The form of the assumption permits a bounded reflection defect on sets whose area fractions decrease at a power rate.

**Resolvent comparison with local coefficient means.** For a tensor $T$ write $B_T$ for its nonnegative self-adjoint divergence-form generator. In what follows $h$ denotes heat width, and the physical heat time is $h^2$. For two uniformly elliptic tensors $T,S$ the resolvent difference factors through the gradient and divergence of a vector field:
$$
 (z+B_T)^{-1}-(z+B_S)^{-1}
    =(z+B_T)^{-1}(B_S-B_T)(z+B_S)^{-1}.
$$
Choose fixed contour rays with arguments $\pm\vartheta$ for $\pi/2<\vartheta<\pi$. The spectral theorem and the form estimate give
$$
 \|\nabla(z+B_T)^{-1}\operatorname{div}\|_{2\to2}\le C,\qquad
 \|\nabla(z+B_S)^{-1}\|_{2\to2}\le C|z|^{-1/2}.
$$
These inequalities follow from the bounds for $\mu/|z+\mu|$ and $\sqrt\mu/|z+\mu|$, respectively, after factoring the gradients through the square roots of the generators.

A local refinement uses an exponent $p_1>2$ from the elliptic higher-integrability estimate, and $q_1<\infty$ with $1/2=1/p_1+1/q_1$. Put $\ell=\min\{\ell_0,|z|^{-1/2}\}$ for a fixed small coordinate radius $\ell_0$. If $v=(z+B_S)^{-1}f$, the scaled interior estimate on a ball of radius $\ell$ is
$$
 \|\nabla v\|_{L^{p_1}(B_\ell)}
 \le C\big[
      \ell^{2/p_1-1}\|\nabla v\|_{L^2(B_{2\ell})}
      +\ell^{2/p_1}\|f-zv\|_{L^2(B_{2\ell})}\big].
$$
This is the local Meyers estimate on the rescaled unit ball. The $L^2$ scalar source is admissible there as an element of $W^{-1,p_1}$ by the two-dimensional Sobolev inequality, after choosing $p_1$ sufficiently close to two. The estimate also holds in finitely many smooth round charts with uniform constants. This uses the interior gradient estimate of Meyers, *An Lᵖ-estimate for the gradient of solutions of second order elliptic divergence equations*.

Using Hölder's inequality and a bounded-overlap cover, the local estimate implies
$$
 \|(T-S)\nabla v\|_2
 \le C |z|^{-1/2}\|f\|_2
       \sup_x\left(\frac{1}{\ell^2}
                  \int_{B(x,2\ell)}|T-S|^{q_1}\,d\mu\right)^{1/q_1}.
$$
Indeed the powers of $\ell$ from the mean coefficient norm and the gradient estimate leave $\|\nabla v\|_2+\ell\|f-zv\|_2$, which is $O(|z|^{-1/2}\|f\|_2)$ by the resolvent spectral bounds. Insert this estimate into the resolvent difference and use the first gradient-divergence bound.

**A hybrid tensor and finite propagation.** Let $S=(D+\mathcal R_*D)/2$. It is uniformly elliptic, antipodally covariant and exactly reflection symmetric. Choose $\rho<1$ close to one and a small $\eta>0$ so that $\rho(2+\gamma)>2(1+\eta)$. Set $r_h=h^\rho$. The hybrid $D_h$ equals $D$ in $|u|\le r_h$, equals $S$ in $|u|\ge2r_h$, and interpolates with an even smooth height cutoff. This preserves the common ellipticity constants. Its defect from $S$ is bounded, supported in the $2r_h$ belt, and controlled there by the original reflection defect.

For any ball with radius $\ell$ between $h^{1+\eta}$ and $r_h$, its defect integral is at most $C r_h^{2+\gamma}$, by moving the center to a nearby equatorial point when the ball intersects the belt. For $\ell\ge r_h$, cover its belt intersection by $O(1+\ell/r_h)$ balls of radius comparable to $r_h$ centered on the equator. This yields a normalized defect mean bounded by $C r_h^\gamma$. Thus throughout $\ell\ge h^{1+\eta}$ the normalized $L^1$ defect mean is $O(h^\kappa)$ for some fixed $\kappa>0$. Boundedness of the tensors gives a normalized $L^{q_1}$ mean norm $O(h^{\kappa/q_1})$.

Integrate the resolvent estimate on the heat contour. For $|z|\le h^{-2-2\eta}$ use the local defect means with $\ell\ge h^{1+\eta}$. For the remaining tail use the uniform boundedness of the defect and $e^{-c h^2|z|}$. There is a fixed $\sigma>0$ such that
$$
 \|\nabla(e^{-h^2B_{D_h}}-e^{-h^2B_S})\|_{2\to2}
           \le C h^{-1+\sigma}.
$$
The contour may be closed by a small circle at zero. The constant mode cancels in the difference, and the estimated gradient resolvent is integrable there.

The original and hybrid tensors agree throughout $|u|\le r_h$. For early wave times of order at most a sufficiently small multiple of $r_h$, their cosine evolutions agree on $|u|\le r_h/2$ by finite propagation. In the Gaussian wave representation of heat, the remaining time tail has $L^2$ to $H^1$ norm $O(e^{-c r_h^2/h^2})$ after absorbing polynomial factors. One integration by parts in the time variable controls the multiplier times the square root of the generator. Thus the two heat operators differ on the smaller belt by this amount in local $H^1$.

**Transfer of the two-cutoff window.** For every sufficiently small $A$, the reflected-window argument for $B_S$ supplies a single $\alpha\in[A/L_0,A]$ and the width $h=A^{1-\delta}$ at which a unit-scale $L^2$ test has full contrast pairing at least $c\beta_i h^{-1/2}(A/h)^\nu$ for each cutoff. Here $\nu$ is fixed, $\beta_i$ is the added-pair angle at that comparison, and $\delta$ can be chosen sufficiently small. The lower bound comes from the thin pulse, with the regular test pairing $O(\beta_i h^{1/2})$.

The actual finite pulse contrast is an integral of one rotation derivative and is supported in $|u|\le C\alpha$. Its action on a test is bounded by $C\beta_i\sqrt\alpha$ times the $L^2$ gradient norm in that belt. The two heat comparisons therefore cost at most $C\beta_i\sqrt\alpha\,h^{-1+\sigma}$ in the pulse pairing. Relative to the reflected lower bound this is at most $C h^\sigma(A/h)^{1/2-\nu}$, which tends to zero after decreasing $\delta$. The regular test pairing for the original tensor still has order $O(\beta_i h^{1/2})$, by positivity, the global Gaussian upper bound, the test's $L^1$ norm, and the regular input slope on the fixed belt.

This transfers the Hellinger lower bound at the same joint scale. At intermediate smaller widths use heat contraction and the order upper bound. At narrow widths use form comparison. At larger widths use the distant cusp. Taking $\delta<1/(2\nu+2)$ if necessary gives the claimed sample-ratio lower bound. The conclusion applies in particular to any pointwise power bound on the reflection defect, and also applies when the pointwise defect stays large on sufficiently sparse parts of the shrinking belt.

### Decay on one equatorial arc

The same conclusion holds when the power bound for equator-centered balls is available on a single open arc of $E$. Antipodal covariance supplies its reflected copy. Choose a nonnegative smooth $\pi$-periodic angular cutoff $\chi$ supported strictly inside that arc and its copy, and use $c\chi$ in the initial reflected test. The same Gaussian first-moment estimate gives $F_h=(c\chi)F_h^++O(h^{1/2}R_h)$. Thus the angular product $cF_h$ has the required positive comparison to $c^2\chi\,h^{-1/2}R_h$ where $c^2\chi\ge Ch$. Where $c^2\chi<Ch$ it is $O(h^{1/2}R_h)$. Over the fixed log window the latter error is $O(h^{1/2})$. It is absorbed by the positive contribution of a fixed sector where $\chi$ and $|c|$ are bounded away from zero, after shrinking $\delta$ so that $h(h/A)^\nu\to0$. The reflected proof then gives the same joint lower bound with this localized initial test.

In the hybrid tensor use a second smooth angular cutoff supported inside the arc and its antipodal copy, equal to one on a fixed buffer around the support of $\chi$. All defect covers now use equatorial centers within the given arc and its copy. The local defect estimate and resolvent comparison carry over. For the wave comparison, a point of the small pulse belt near the initial test support has its short propagation cone in the region of matching coefficients. Pulse points separated from that support by a fixed angular margin have zero short-wave solution for both tensors. The cutoffs can be chosen with overlapping buffers so these two cases cover the whole pulse belt. The short-wave terms thus agree on an open neighborhood of the rotating pulse support, and the same Gaussian tail bound applies to their weak gradients. The remaining transfer uses the localized test with the original detector.
