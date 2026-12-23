# Exact Calibration at the S-Arc Junction

## Exact dilation and radial phase from three marked Hopf vectors {#ou-exact-three-vector-s-arc}

On either side of the zero-pi join, the chart dilation $R>0$ gives $x=eR\sin^2(2s)$ and $|z|^2=R^2\sin^2(2s)$, where $s$ is signed planar arclength, $z=x+{\rm i}y$, and $e=\operatorname{sgn}s$. The unit Hopf vector satisfies
$$N_i-eRN_k=1.$$
Indeed $N_i=(1-|z|^2)/(1+|z|^2)$ and $N_k=-2x/(1+|z|^2)$. Thus each side lies in a circle plane at distance $(1+R^2)^{-1/2}$ from the origin.

Let $X_0$ be the observed join and $X_1,X_2$ two distinct nearby reports on the same side. They can share an unknown spatial rotation and can have independent right fiber phases. The Hopf vectors ignore those phases. Put $W=(X_1-X_0)\times(X_2-X_0)$ and $c=|W\cdot X_0|/|W|$. The points are noncollinear because they are distinct points of one circle. Their normal recovers $R=\sqrt{1-c^2}/c$ exactly. The times can come from any increasing clock because the fit uses the plane alone.

From either nonzero report $X$, put $D=|X-X_0|$, $\rho=D/\sqrt{4-D^2}$ and $u=\arcsin(\rho/R)$ in the near-join branch. The radial-loop circulation and horizontal holonomy are
$$
\Phi=u-\frac{\arctan(\sqrt{1+R^2}\tan u)}{\sqrt{1+R^2}},
\qquad \exp(-{\rm i}\Phi).
$$
The chord reads $\rho=|z|=R\sin u$. On either outward side the Hopf connection form is $(x\,dy-y\,dx)/(1+|z|^2)=R^2\sin^2u\,du/(1+R^2\sin^2u)$. The radial return keeps the argument constant. Integration gives the displayed formula.

For samples at $0,eh,2eh$ with $s(t)=v t+o(t)$ and $v>0$, the optimal deterministic error orders under Euclidean sample noise $\delta\le c_0h^2$ are $\delta/h^2$ for $R$ and $\delta h$ for $\Phi$, with $R,v$ in positive compact ranges. The one-sided jets are $V=4Rj$ and $A_e=-16R^2 i-16eRk$. Consequently $W=\tfrac12s_1s_2(s_2-s_1)V\times A_e+o(h^3)$ has magnitude comparable to $h^3$. Noise changes it by $O(\delta h+\delta^2)$, giving the stated error in its unit direction and in $R$. The phase formula can also be written as $\int_0^\rho w^2/((1+w^2)\sqrt{R^2-w^2})\,dw$. Its partial derivatives in $R,\rho$ have orders $O(h^3),O(h^2)$. For the lower bounds, vary $R$ using clocks $s_R(t)=v_{\rm obs}t/(4R)$ with the same observed first derivative. Their triples differ by $O(|\Delta R|h^2)$, while the phases differ by a constant times $|\Delta R|h^3$ for sufficiently small $h$. Midpoint perturbations give both lower bounds. A join and just one observation leave $R$ undetermined because nearby $R$ give the same chord after choosing $s=e\arcsin(\rho/R)/2$ and rotating about the join.

The join can itself be read from five unmarked reports with known side labels. Use three on one side to recover its oriented unit normal $n_+$ and positive offset $c$. For the other two points $Y_1,Y_2$, solve $n_-\cdot Y_1=n_-\cdot Y_2=c$ and $n_-\cdot n_+=2c^2-1$. The latter equality comes from the two rotated normals $(i\mp Rk)/\sqrt{1+R^2}$. The linear equations are nonsingular sufficiently near the join. After subtracting the first two rows and dividing by their arclength separation, the limiting rows are the rotated $i,4Rj,n_+$, whose determinant is nonzero because $n_+$ has a nonzero $k$ component. This gives the join vector $(n_++n_-)/(2c)$ and the same radial-phase readout. [Exact rational plane and chord replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pi-join-exact-three-vector-calibration.py)

Four unmarked vectors suffice when the two reports on each labelled side approach the join with separated nonzero scaled tangent offsets $a,b,-c,-d$, with $0<a<b$ and $0<c<d$. Restrict possible scales to a fixed positive compact interval. In the true frame the report of tangent offset $v$ has expansion $i+vj+(-i-e k/R_0)v^2/2+O(v^3)$ on side $e$. For a candidate scale $|u|$, each side's two plane equations intersect the normal sphere of radius $\sqrt{1+u^2}$ in two branches. Using the first sample row and the divided difference of the two rows, the limiting rows are $i,j$, so the branches tend to $i\pm |u|k$ and are uniformly transverse. A compatible pair must take opposite branches since its dot product must be $1-u^2$. Use signed $u$ so that the branch normals $M_e$ tend to $i-euk$.

Write $S_e$ and $B_e$ for the sum and product of the two observed tangent offsets divided by $h$, and set $S=S_++S_-$, $B=B_++B_-$, $g=(u/R_0-1)/2$. Subtracting each side's two plane equations and then substituting one gives
$$
(M_e)_j=-ghS_e+O(h^2),\qquad (M_e)_i=1+gh^2B_e+O(h^3),\qquad (M_e)_k=-eu+O(h^2).
$$
For $J=(M_++M_-)/2$ the exact tangency condition is $|J|=1$. Its expansion is $(|J|^2-1)/h^2=gB+g^2S^2/4+O(h)$, and $J_j/h=-gS/2+O(h)$. The second candidate limiting root, if $S\ne0$, would put the join at $2B/S$. For $S>0$ this is greater than $2ab/(a+b)\ge a$. For $S<0$ it is less than $-2cd/(c+d)\le-c$. A nearby compatible join must project between the two labelled sides because their tangent projection is monotone there. Thus all compatible candidates approach the true $u=R_0$. The derivative of the scaled root equation there tends to $(ab+cd)/(2R_0)>0$ by the transverse normal formula. The true root is therefore unique for sufficiently small $h$.

Three unmarked reports cannot jointly recover the scale and join under the same model. For a two-plus-one split, choose the two-report normal branch at each nearby radius $u$. The other normal $M$ solves $M\cdot Y=1$, $|M|^2=1+u^2$ and $M\cdot M_+(u)=1-u^2$. The gradients $Y,2M,M_+(u)$ are independent at the true pair since the normals span the radial-normal plane and $Y$ has nonzero tangent component. The implicit function theorem yields identical three-report data for a local continuum of radii. Three on one side determine its plane, along which the join can move.

The local four-point reconstruction has errors $O(\delta/h^2)$ in radius, $O(\delta/h)$ in join position and $O(\delta h)$ in radial phase for $\delta\le c_0 h^2$. With normalized noisy reports the first row of each plane fit changes by $O(\delta)$, and its divided difference by $O(\delta/h)$. The transverse norm intersection then gives normal errors $O(\delta/h)$. The first plane row and the fixed norm improve the radial and normal component errors to $O(\delta)$, using that the tangent component is $O(h)$. The same bounds hold for the radius derivatives. Thus the squared norm residual and its radius derivative change by $O(\delta)$, which costs $O(\delta/h^2)$ in its scaled root equation. The join's radius derivative is $O(h)$, giving the stated join error. The chord and phase derivative bounds above give $O(\delta h)$ for phase. The marked two-radius family yields the same lower error orders for radius and phase on the four separated sample times.

For rational input coordinates the four-point reconstruction uses a polynomial of degree at most four. For each pair $(X_1,X_2)$ set $p=(X_1+X_2)/(1+X_1\cdot X_2)$ and $d=X_1\times X_2$. Its normals with offset one are $p+s d$. Set $Q=1+u^2$, $U_\pm=(Q-|p_\pm|^2)/|d_\pm|^2$, $A=p_+\cdot p_--2+Q$, $B=d_+\cdot p_-$, $C=p_+\cdot d_-$ and $E=d_+\cdot d_-$. The signed equation is $A+Bs+Ct+Est=0$ with $s^2=U_+$ and $t^2=U_-$. Squaring after grouping the $t$ terms and then eliminating $s$ yields
$$
\big[A^2+B^2U_+-U_-(C^2+E^2U_+)\big]^2
-4U_+(AB-U_-CE)^2=0 .
$$
Evaluate the signed equation and side constraints at the candidate roots. The local uniqueness proof selects the exact reconstruction. [Rational quartic replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/zero-pi-join-exact-three-vector-calibration.py)

The four-point join error is sharp for an unknown monotone clock. Rotate the whole path in the $i,j$ plane through $\tau$ and replace every observed tangent arclength coordinate $v$ by $v-\tau$ on its own side. For $|\tau|\le c h$ the signs and the within-side orders remain valid. If $K$ generates the rotation, then $KN_e(0)=N_e'(0)$, so the derivative of the changed sample with respect to $\tau$ is $O(h)$ near the join. The join itself moves by order $|\tau|$. Taking $|\tau|$ of order $\delta/h$ and using midpoint perturbations proves the lower bound.

For this family of S-arc germs, $R$ completely classifies the images up to common rotation, regular increasing changes of clock and pointwise right fiber phase. The circle-plane distance proves necessity. For sufficiency align the reference frames and compare equal signed planar arclengths using the inverse clocks. Equal Hopf vectors then have unit lifts that differ by a right unit complex factor, because their quotient commutes with $i$. If reversal is permitted, $N_R(-s)$ is obtained by a half-turn about the join axis.

## Recovering the side-labeled acceleration jump under position noise {#s-arc-junction-noise}

Use the planar zero π S-arc with radius $1/4$ on each half and write $h>0$ for the arclength offset from the join. The right horizontal displacement is $f(h)=(1-\cos(4h))/4$ and the left displacement at $-h$ is $-f(h)$. Equal total arclength with the outer semicircle supplies the common constant-speed clock. The signed horizontal acceleration jump is $J=2f''(0)=8$. Under an increasing $C^2$ change of clock, the jump is multiplied by the square of the local clock speed. The common tangent makes the term involving the second derivative of the clock cancel across the join. [S-arc and Hopf-base junction](appendix-g-s-arc-common-native-readout.md)

With side labels, use $E_h=2[x_+(h)-x_-(-h)]/h^2=(1-\cos(4h))/h^2$. If each horizontal report has absolute error at most $\varepsilon$, its error is at most $4\varepsilon/h^2$. Combine four positions at distances $h,h/2$ into $R_h=(4E_{h/2}-E_h)/3$. The quadratic bias term cancels. For $h\le1/4$, the alternating cosine series gives $0\le8-R_h\le64h^4/45$. The $h^4$ term equals $-64h^4/45$, with subsequent terms alternating in sign and decreasing in magnitude because $4h\le1$. Propagating the four position errors gives

$$
|\widehat R_h-8|\le \frac{64}{45}h^4+\frac{68\varepsilon}{3 h^2}.
$$

Take $h=(255\varepsilon/32)^{1/6}$ when it lies in the available range. This gives error of order $\varepsilon^{2/3}$ for the nominal arc.

The same order is sharp for an unknown local trajectory. Fix a symmetric arclength neighborhood and a sixth-derivative bound $M>0$. Allow any even $C^6$ horizontal profile $f$ on that neighborhood with $f(0)=0$, $|f'|\le1/2$, and $\|f^{(6)}\|_\infty\le M$. The outgoing horizontal displacement is $f(h)$ and the incoming displacement at $-h$ is $-f(h)$. Make both halves unit speed by integrating the outgoing vertical derivative $-\sqrt{1-(f')^2}$ and using central inversion for the incoming half. All candidates have the same oriented join tangent and true-arclength clock. The target remains $2f''(0)$. Taylor's formula and evenness give

$$
\left|\widehat R_h-2f''(0)\right|
\le \frac{M}{432}h^4+\frac{68\varepsilon}{3h^2}.
$$

Taking $h$ proportional to $(\varepsilon/M)^{1/6}$ gives the upper order $M^{1/3}\varepsilon^{2/3}$ for sufficiently small $\varepsilon$.

For the lower bound take the even bump $\phi(t)=t^2(1-t^2)^7$ on $|t|\le1$, extended by zero. Its first six derivatives match at the endpoints, $|\phi|\le1$, and $\phi''(0)=2$. Set $s=(\varepsilon\|\phi^{(6)}\|_\infty/M)^{1/6}$ and compare the two profiles $f_\pm(h)=\pm\varepsilon\phi(h/s)$. Both lie in the class for sufficiently small $\varepsilon$. Their horizontal reports share the zero-displacement record under the allowed error. Their vertical reports coincide exactly since $(f'_+)^2=(f'_-)^2$. Thus even arbitrarily many position measurements with the given error admit the same record for opposite jumps $\pm4\varepsilon/s^2$. The worst error is at least $4\varepsilon/s^2$, proving the sharp order for the local class with known arclength.

### Recovering the normalized jump under an unknown clock {#s-arc-junction-unknown-clock}

Let signed arclength be $s=\varphi(t)$ for a common increasing $C^6$ clock through the join with $\varphi(0)=0$ and $v=\varphi'(0)\ge v_0>0$. Keep the side labels and both position coordinates. Assume the composed smooth profile $F=f\circ\varphi$ has sixth derivative bounded by $M_F$ and the composed vertical position $Y$ has fifth derivative bounded by $M_Y$. Use a bounded range of $J$ and $v$. At clock offsets $\pm h$, the horizontal difference is $F(h)+F(-h)$, which selects the even part of $F$. Since $F(0)=f'(0)=0$, the preceding estimate applied to this even part recovers $2F''(0)=Jv^2$ with error at most $M_Fh^4/432+68\varepsilon/(3h^2)$.

The oriented vertical tangent gives $-Y'(0)=v$. Put $D_h=-[Y(h)-Y(-h)]/(2h)$ and use $(4D_{h/2}-D_h)/3$. Taylor's formula cancels the cubic term of $Y$ in this slope estimate, leaving error at most $M_Yh^4/288+3\varepsilon/h$. Use the same four clock sites for both estimates. With $h$ of order $\varepsilon^{1/6}$, both errors are $O(\varepsilon^{2/3})$ at fixed derivative bounds. Clip the measured speed below at $v_0/2$ and divide the estimated $Jv^2$ by that speed squared. This recovers $J$ at the same rate. The unit-clock bump pair gives the matching lower order in a class that includes the unit clock. Its vertical fifth derivative is $O(\varepsilon^2/s^6)=O(\varepsilon)$ at fixed $M$, by four differentiations of $-\sqrt{1-(f')^2}$ in the rescaled bump coordinate.

Horizontal reports alone allow an exact scale ambiguity. Replace $f(s)$ by $f(\lambda s)$ and $\varphi(t)$ by $\varphi(t)/\lambda$ for $\lambda>0$. Their composition and all side-labeled horizontal reports agree, while the arclength acceleration jump is multiplied by $\lambda^2$. Taking $\lambda$ in an interior scale range keeps the derivative and speed bounds. The oriented vertical slope supplies the missing speed scale.

Uniform clock regularity matters even when the initial speed is known. The increasing analytic clocks $\varphi_\delta(t)=\delta\arctan(t/\delta)$ each have $\varphi_\delta'(0)=1$ but map the whole observation window into $|s|\le\pi\delta/2$. For a fixed small $a>0$, the two profiles $f_\pm(s)=\pm a s^2$ give identical vertical positions and horizontal separation at most $2a(\pi\delta/2)^2$. At any positive noise level one can choose $\delta$ small enough that the two profiles admit the same record, while their jumps remain $\pm4a$. This shows why qualitative smoothness and a known initial speed alone give no uniform recovery.

If the observation window covers a fixed vertical neighborhood on each side and permits adaptive position queries, use the vertical coordinate itself to select the four sites. The map $s\mapsto u(s)=-y(s)$ is odd with derivative at least $\sqrt3/2$ and $u'(0)=1$. Hence $f\circ u^{-1}$ is even, has the same second derivative at zero, and has a uniformly bounded sixth derivative on a fixed smaller neighborhood. For the derivative bound, Taylor interpolation on the fixed arclength neighborhood bounds intermediate derivatives of $f$ in terms of $\|f'\|_\infty$ and $\|f^{(6)}\|_\infty$, and inverse differentiation uses the lower bound on $u'$. Search by bisection in clock time for each target vertical coordinate. A report farther than twice its error bound from the target determines the correct side of the search interval. A report within that tolerance gives a site accurate to $O(\varepsilon)$ in vertical coordinate and hence changes the horizontal displacement by only $O(\varepsilon)$. Applying the same Richardson combination gives the $\varepsilon^{2/3}$ order under this coverage assumption. The number of bisection queries depends on the clock's modulus of continuity.

### Curvature from an unregistered frame and clock {#s-arc-unregistered-curvature}

**MODEL / ARGUED.** Mark the time of the join as zero and retain the order and side of each position. Let $q(t)$ be a planar curve on a fixed interval about zero, $C^1$ through the join and separately $C^6$ up to each side. The derivative $V=q'(0)$ satisfies $|V|\ge v_0>0$. Give the two sides uniform sixth-derivative bounds and give the one-sided accelerations uniform bounds at the join. Reports $\widetilde q$ have Euclidean error at most $\varepsilon$ and share an unknown proper Euclidean frame. For two signed curvatures use increasing time as the travel direction and the ambient orientation as the sign convention. Writing $A=q''(0^+)-q''(0^-)$, the jump is

$$
J_\kappa=\frac{\det(V,A)}{|V|^3}.
$$

For signed arclength $s=\varphi(t)$, put $v=\varphi'(0)>0$, and let $T$ be the common unit tangent. Then $V=vT$ and $A=v^2\Delta q_{ss}+(\varphi''(0^+)-\varphi''(0^-))T$, where $q_{ss}$ is taken in arclength. The determinant cancels the longitudinal term and division cancels $v^3$. A proper rotation preserves the determinant. Allowing a reflection makes the sign ambiguous. Reflecting any curve with a nonzero jump and composing its observer frame with the same reflection gives an identical record. The magnitude remains identifiable.

Take ten reports at times $\pm jh$, $1\le j\le 5$, and set $D_j=\widetilde q(jh)-\widetilde q(-jh)$. The unperturbed differences have first coefficient $2V$, second coefficient $A/2$, and zero constant term in a degree-five expansion in $jh$. Use

$$
\begin{aligned}
u&=(5,-5,10/3,-5/4,1/5),\\
w&=(-77/12,107/12,-13/2,61/24,-5/12),\\
\widehat V&=\frac{1}{2h}\sum_{j=1}^5u_jD_j,\qquad
\widehat A=\frac{2}{h^2}\sum_{j=1}^5 w_jD_j.
\end{aligned}
$$

The moments of $u,w$ on monomials of degrees one through five are respectively the first and second coordinate rows. Taylor's formula gives errors $O(h^5+\varepsilon/h)$ and $O(h^4+\varepsilon/h^2)$. In the determinant formula use the estimated vectors and replace $|\widehat V|$ in the denominator by $\max(|\widehat V|,v_0/2)$. The formula is uniformly Lipschitz in the two vectors near the true velocities and bounded jumps, including when the true speed is unbounded above. For $h\asymp\varepsilon^{1/6}$ the resulting error is $O(\varepsilon^{2/3})$. Translation cancels in every $D_j$, and proper rotation commutes with the vector stencil. The compact unit-speed witnesses above have a common vertical trace and opposite signed jumps of order $\varepsilon^{2/3}$. They give the same lower order even with unlimited adaptive queries. This proves the sharp rate in the unknown-profile model.

**Number of fixed proportional clock sites.** For the full piecewise $C^6$ class, consider a fixed design of distinct signed nodes $\lambda_j h$, where the constants $\lambda_j$ are independent of $\varepsilon$ and $h$ can depend on $\varepsilon$. Allow a reading at zero as one site. Ten sites are necessary for the $\varepsilon^{2/3}$ rate. With at most nine the best achievable order is $\varepsilon^{3/5}$, attained with eight sites.

To prove the lower bound, test exact identification of the second-derivative jump on paired degree-five polynomials with common value and first derivative at zero. If a linear functional is determined by evaluations, it belongs to their linear span. Let $M_d^+$ and $M_d^-$ be the weighted moments of the positive absolute nodes on the two sides. Exactness requires $M_2^\pm=\pm2$, $M_d^\pm=0$ for $d=3,4,5$, and $M_1^+=M_1^-$. Without the join sample it also requires $M_0^++M_0^-=0$.

Each side needs at least four nodes. On any side with at most three, the polynomial $x^2\prod_j(1-x/|\lambda_j|)$ vanishes at its readings, has degree at most five, and gives a nonzero required moment. On a side with four, write $e_i$ for the elementary symmetric polynomials in the reciprocal node magnitudes. The polynomial $P(x)=\prod_j(1-x/|\lambda_j|)$ and $xP(x)$ vanish at its readings, giving $M_1=e_1M_2$ and $M_0=(e_1^2-e_2)M_2$. Two four-node sides have opposite signs for $M_1$, including when the join is read. For five nodes on one side and four on the other, time reversal lets the four-node side be positive. Then the moments on the five-node side are $M_0^-=-2((e_1^+)^2-e_2^+)$, $M_1^-=2e_1^+$, $M_2^-=-2$. Its degree-five vanishing polynomial has weighted sum $M_0^--e_1^-M_1^-+e_2^-M_2^-<0$, a contradiction.

The failure of exact identification gives a scalar piecewise polynomial $P_*$ in the joint kernel of all evaluations with nonzero second-derivative jump. Compare the flat trajectory to $(t,c h^5P_*(t/h))$ for a fixed sufficiently small $c>0$. The two records agree exactly, the derivatives through order six stay uniformly bounded on the fixed window, and the signed curvature jumps differ by order $h^3$. A second pair, the flat trajectory and $(t,c\min(1,\varepsilon/h^2)(t_+)^2)$ with $t_+=\max(t,0)$, gives a common noisy record and a separation of order $\min(1,\varepsilon/h^2)$. Their combined lower bound is of order at least $\varepsilon^{3/5}$ for every choice of $h$. Fitting the difference polynomial through degree four at $\pm jh$, $1\le j\le4$, gives curvature bias $O(h^3)$ and noise $O(\varepsilon/h^2)$. Set $h\asymp\varepsilon^{1/5}$ for the matching bound. These site counts are for the piecewise-smooth class with fixed proportional nodes.

**Six reports for a centrally symmetric S profile.** The profile above has a stronger structure when the common clock is smooth through the join. In the true tangent and normal axes, the tangential component of $D(h)$ is the odd part of a smooth function and the normal component is the even part of a smooth function vanishing at zero. Use the same formulas for $\widehat V,\widehat A$ with three positive offsets and

$$
u=(3,-3/2,1/3),\qquad
w=(-19/12,13/12,-7/36).
$$

The first stencil extracts the linear term and cancels degrees two and three. The second extracts the quadratic term and cancels degrees one and four. Thus without measurement error the tangential error in $\widehat V$ is $O(h^4)$ and its normal error is $O(h^3)$. The normal error in $\widehat A$ is $O(h^4)$ and its tangential error is $O(h)$. The latter term enters the determinant only multiplied by the $O(h^3)$ normal error of $\widehat V$. The speed denominator has error $O(h^4)$ on fixed derivative and speed bounds. Position noise contributes $O(\varepsilon/h^2)$ to the invariant for $h\asymp\varepsilon^{1/6}$, so six reports retain the sharp error order in this structured class.

With two fixed proportional symmetric pairs $\pm a_1h,\pm a_2h$, $0<a_1<a_2$, the best error order is $\varepsilon^{1/2}$, even with an additional center report. For an exact indistinguishable pair, compare the vertical line with the centrally inverted outgoing graph $(F(r),-r)$, $F(r)=Ar^2+Br^4$, rotated by $\delta=ch^3$. At the observed positive times choose $r=t\cos\delta$ and use the corresponding increasing arclength clock, extended oddly. Write $r_j=a_jh\cos\delta$. Solve $Ar_j+Br_j^3=-\tan\delta$. This gives $B=\tan\delta/[r_1r_2(r_1+r_2)]$ and $A=-B(r_1^2+r_1r_2+r_2^2)$. The rotated reports equal $(0,-a_jh)$ exactly, and central inversion gives equality at the negative sites. The join also agrees. The clock has uniformly bounded derivatives on a fixed small interval, since $B=O(1)$, $A=O(h^2)$, and the graph is regular. The signed jump is $4A$, of order $h^2$. Comparing the line to a small even quadratic graph with the same vertical clock gives an additional noise lower bound of order $\min(1,\varepsilon/h^2)$. For the upper bound, the two-node $u,w$ weights extract the linear and quadratic terms while canceling the other term of degrees one and two. The tangential velocity bias is then $O(h^2)$, the normal acceleration bias is $O(h^2)$, and the cross term is $O(h^4)$. Balancing $h^2$ against $\varepsilon/h^2$ gives the stated rate.

**Four reports with a marked join.** In this same centrally symmetric class, measure the join and the three outgoing positions at times $h,2h,3h$. In the true frame let $r$ be the coordinate along the outgoing tangent and $x$ along its positive quarter-turn. The spatial graph is $x=Ar^2+Br^4+O(r^6)$, with $J_\kappa=4A$. Indeed the nominal graph has an even extension on the outgoing side, since the longitudinal position in signed arclength is odd and has positive derivative. The inverse coordinate preserves this even expansion. Use uniform derivative bounds and a compact positive range of initial speeds so that $r_j/h=jv+O(h)$ at the three clock sites.

Subtract the reported join from the three positions. Their first chord determines an angular interval of width $O(h)$ containing the true tangent, as long as $\varepsilon=O(h^2)$. Within this interval, minimize the maximum residual $|x_j-Ar_j^2-Br_j^4|$ over the candidate tangent and bounded coefficients $A,B$, using each candidate's own longitudinal and normal coordinates. The true parameters show that the residual is at most $O(h^6+\varepsilon)$. If the candidate tangent differs from the true one by $\delta=O(h)$, rotation changes the normal coordinate by $\pm\delta r_j+O(|\delta|h^3)$ and the longitudinal coordinate by $O(|\delta|h^2)$. Thus the exact sample coordinates satisfy

$$
\pm\delta r_j+(A-\widehat A)r_j^2+(B-\widehat B)r_j^4
   =O(|\delta|h^3+h^6+\varepsilon).
$$

The matrix with rows $(r_j,r_j^2,r_j^4)$, with its columns divided by $h,h^2,h^4$, has a uniformly bounded inverse. Its unscaled determinant is $\prod_jr_j\,\prod_{i<j}(r_j-r_i)(r_1+r_2+r_3)$. Inversion bounds $h|\delta|$ and $h^2|A-\widehat A|$ by a constant times the remainder. Absorbing the $O(|\delta|h^3)$ term gives $|A-\widehat A|=O(h^4+\varepsilon/h^2)$. The four reports attain the sharp error order at $h\asymp\varepsilon^{1/6}$. With a join reading and at most two other fixed proportional sites, the exact two-pair collision above still applies, since either side can be reflected through the join.

Four is also minimal among fixed proportional designs that may omit the join. Let $t_j=h\tau_j$ be three distinct nonzero sites. Use the signed graph with normal position $\operatorname{sgn}(r)F(r)$ and vertical position $-r$. Take the reference $F(r)=a r^2$ with fixed small $a\ne0$ and clock coordinate $r=t$. For the second curve start from $F_h(r)=(a+d h^2)r^2+c r^4$, with small fixed $d\ne0$. Rotate it by $h^3\delta$ and translate by $(h^4 b_0,h^3 b_v)$. Invert that rigid motion on the three reference reports to find the required local vertical coordinates $-r_j$. Then $r_j=h\tau_j+h^3 b_v+O(h^5)$. For each sample, the equation that the required normal position comes from $F_h$ has a smooth residual after division by $h^4$ and extension to $h=0$. There the residual is

$$
d\,\operatorname{sgn}(\tau_j)\tau_j^2+c\,\operatorname{sgn}(\tau_j)\tau_j^4
  +2ab_v|\tau_j|+b_0+\delta\tau_j .
$$

For mixed signs set $c=0$. The columns $(1,\tau_j,|\tau_j|)$ are independent because two nodes have the same sign and the third has opposite sign. For a single sign set $b_v=0$. The columns $(1,\tau_j,\operatorname{sgn}(\tau_j)\tau_j^4)$ are independent by strict convexity or concavity on that side. The implicit function theorem then solves all three residual equations exactly with bounded small parameters for small $h$. Realize the required longitudinal readings with $r(t)=t+h^3P_h(t/h)$, where $P_h$ interpolates $(r_j-t_j)/h^3$ at the three $\tau_j$ and is zero at zero. Its degree is at most three, so on a fixed small time interval the clock is increasing and its derivatives are uniformly bounded. Converting $r$ to arclength gives a smooth common clock through the join because the graph speed is a smooth positive even function of $r$. The identical reports have curvature jumps that differ by $4dh^2$. A quadratic perturbation with magnitude of order $\min(1,\varepsilon/h^2)$ supplies the noise bound as above. Hence at most three sites have best error order $\varepsilon^{1/2}$. A join and two same-side readings attain it by fitting only the tangent and quadratic coefficient. The same inversion with rows $(r_j,r_j^2)$ now has remainder $O(|\delta|h^3+h^4+\varepsilon)$ and yields $O(h^2+\varepsilon/h^2)$ error.

**Adaptive sampling by spatial coverage.** Suppose instead that only the arclength curves have uniform derivative bounds through order six on a fixed small neighborhood, and the clock is continuous and strictly increasing. Assume a marked join and sampleable clock endpoints on opposite sides, with at least $s_*>0$ of arclength coverage on each side. Take the entire bracket in a small enough arclength neighborhood that every tangent has dot product at least $9/10$ with the join tangent. The oriented chord between the reported endpoints defines a unit axis $e$. Its true component along every tangent is bounded below by a positive constant for small $\varepsilon$, by integrating the tangents and using the lower bound on the chord length. Use the positive quarter-turn of $e$ for the second axis. In coordinates based at the true join, the path is now the graph $y=g(x)$ with uniform one-sided $C^6$ bounds by inverse differentiation. Its jump is $\Delta g''/(1+g'(0)^2)^{3/2}$.

Use the noisy join as a reference for the measured longitudinal coordinate. Bisection in clock time locates the target sites $x=\pm jh$ to $O(\varepsilon)$ in true longitude. A report outside twice the coordinate error determines the correct side and a report within that tolerance gives an accepted site. Strict monotonicity and continuity give termination at each site without a prescribed clock rate. The uniform graph slope bound makes the associated vertical error $O(\varepsilon)$. Apply the same ten-site difference estimate to $g$ and evaluate the graph curvature formula. The upper order is $\varepsilon^{2/3}$, and the same unit-clock bumps provide the lower bound. Spatial coverage supplies the scale even for clocks with no uniform derivative bounds.

**Bloch sphere and the critical-line input.** For a unit Bloch curve $B(t)$, use the same vector stencils in three dimensions and a seam report $B(0)$. The signed geodesic curvature jump is

$$
\Delta\kappa_g=\frac{\det(B(0),V,A)}{|V|^3}.
$$

The expression is proper-rotation invariant, and the estimates have the same error order. To recover the two curvatures separately use $2h^{-2}\sum_j w_j[\widetilde B(\pm jh)-\widetilde B(0)]$ for the two accelerations. The additional seam report still leaves the acceleration error $O(h^4+\varepsilon/h^2)$.

For the planar upper and lower semicircles of radii $pR,(1-p)R$ and diameter endpoints $\pm R$, use the standard Bloch chart $B(z)=(2\Re z,2\Im z,1-|z|^2)/(1+|z|^2)$. A circle with real center $c$ and radius $r$ gives the plane $2cB_1+(1-c^2+r^2)B_3=1+c^2-r^2$. The length squared of its normal minus the squared offset is $4r^2$, so the signed geodesic curvature is the signed offset divided by $2r$. The upper arm is clockwise with center $-(1-p)R$, and the lower arm is counterclockwise with center $pR$. Substitution gives $a=R-(1+R^2)/(2pR)$ and $b=(1+R^2)/(2(1-p)R)-R$. Thus in the Cayley calibration $R=|(\rho-1)/\rho|$, $\rho=\beta+i\gamma$, the two curvatures obey

$$
\frac{1+ab}{b-a}=\frac{R-R^{-1}}2=\frac{1-2\beta}{2|\rho|\,|\rho-1|}.
$$

On compact nondegenerate split ranges, a denominator clipped below at half its positive lower bound gives an $O(\varepsilon^{2/3})$ estimate of this ratio. The imported RH statement makes the exact ratio zero for the calibrated critical-line zeros. The geometric diagnostic retains that identity through a common frame rotation and clock change. On bounded $\beta$ ranges and large $|\gamma|$, a candidate off the line has a ratio of order $|1-2\beta|/\gamma^2$, the scale that the readout has to resolve. [Critical-line input and readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

## A split-independent angle and its prime readout {#s-arc-dihedral-prime}

**MODEL / ARGUED.** Use the circular S split with radius parameter $R$ and ordered Bloch curvatures $a<b$. At the seam let $S$ be the unit Bloch vector, $T$ the common forward tangent and $N=S\times T$. Orient each circle-plane normal by traversal. A circle of signed geodesic curvature $k$ has normal $n_k=(kS+N)/\sqrt{1+k^2}$, since $n_k\times S$ is a positive multiple of $T$ and its signed offset divided by the plane-circle radius is $k$. If $\theta$ is the directed turn from $n_a$ to $n_b$ around $T$, then $0<\theta<\pi$ and

$$
\cot\theta=\frac{1+ab}{b-a}=\frac{R-R^{-1}}2,\qquad
c:=n_a\cdot n_b=\cos\theta=\frac{R^2-1}{R^2+1}.
$$

The cross-product numerator in the sine is $(b-a)T$. The registered outer semicircle has flux magnitude $\pi R^2/(1+R^2)=\pi(1+c)/2$, so either S split yields the same outer flux through this pair of normals. The angle retains an oriented radial sign and removes the unknown split. It survives a common proper rotation and any increasing reparametrization of the arcs.

Use the Cayley radius $R=|(\rho-1)/\rho|$ and write $\rho=1/2+u+i\gamma$, $B=\gamma^2+1/4$. Direct substitution gives

$$
c=-\frac{u}{B+u^2}.
$$

On the critical line the two circle planes are orthogonal. The frozen RH theorem puts every nontrivial zero on that line, so this angle is exactly a right angle for every ordinate in this calibration. In the strip comparison at fixed $|\gamma|\ge1$, $u\mapsto c$ is strictly decreasing and its derivative at zero is $-1/B$. The nearby signal has order $|u|/\gamma^2$. [Imported critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Four positions in the exact circular model

Use the marked seam and two ordered positions on one side and one on the other. For a position $X$ on side $e\in\{-1,1\}$ put $d=|X-S|$, $q_d=d/\sqrt{4-d^2}$ and $U=e[X-(S\cdot X)S]/|X-(S\cdot X)S|$. The circle equation gives $N\cdot X=k(1-S\cdot X)=kd^2/2$. On the near-seam branch the bearing satisfies $U=\sqrt{1-k^2q_d^2}\,T+e kq_d N$. For the two same-side points write $q_2>q_1$. The difference $q_2U_1-q_1U_2$ is a positive multiple of $T$ with norm at least $q_2-q_1$. Normalize this difference and then compute $N=S\times T$ and $k=e(N\cdot U)/q_d$ on either side. The formulas also cover a great-circle arm.

On compact interior ranges of $R$ and the split, take all chord distances comparable to $h$ and the two same-side distances separated by a constant times $h$. When each position is perturbed by at most $\varepsilon\le c_0h^2$ for sufficiently small $c_0$, normalize the sphere reports first. The $q_d$ errors are $O(\varepsilon)$ and the bearing errors are $O(\varepsilon/h)$. The tangent numerator changes by $O(\varepsilon)$ and the normalized tangent changes by $O(\varepsilon/h)$. Both reconstructed curvatures and $c$ then have error $O(\varepsilon/h^2)$.

Four reports are minimal among these designs with a seam reading and unspecified sample progress. With one interior reading per side, turn the candidate tangent through a small angle $\tau$ at $S$. If the two bearings had angles $\beta_e$ in the initial tangent frame, set $k_e(\tau)=e\sin(\beta_e-\tau)/q_e$, preserving the observed points. On the near-seam branch $\cos(\beta_e-\tau)>0$, so $k_+(\tau)$ strictly decreases and $k_-(\tau)$ strictly increases. The normal angle $\arctan k_+ -\arctan k_-$ changes. The variations stay in the circular S family locally, since $c$ recovers $R$ and $a=R-(1+R^2)/(2pR)$ then recovers the split $p$ with nonzero derivative. With both interior readings on one side, the other curvature can vary freely near the true configuration.

This order is sharp for positions throughout a local chord window of radius $h$, under an unknown increasing clock. Fix any interior split and vary $R$ while holding the seam and its frame fixed. At signed chord coordinate $ed$, the exact position on the side of curvature $k$ is

$$
X=(1-d^2/2)S+e d\sqrt{1-(1+k^2)d^2/4}\,T+(kd^2/2)N.
$$

The position derivative in $R$ is uniformly $O(h^2)$ on the window. Since $dc/dR=4R/(1+R^2)^2$, two nearby radii separated by order $\min(1,\varepsilon/h^2)$ give that order of separation in $c$. Using signed chord as each route's clock makes the midpoint of the two position functions a common admissible record even for adaptive queries. At fixed $|\gamma|\ge1$, the resulting minimax order for $u$ on a compact substrip is $\min(1,B\varepsilon/h^2)$. This uses the exact circular model and the stated chord window.

### Two quantum preparations and one isolated prime power

Prepare one pure qubit with Bloch direction $n_a$ and one with direction $n_b$ in a shared, unknown orientation. Measuring the antisymmetric projector $(I-\mathrm{Swap})/2$ gives a singlet with probability

$$
q=\frac{1-c}{4}.
$$

Indeed the expectation of the swap is the squared overlap $(1+c)/2$. The spin-zero and spin-one representations of the common $SU(2)$ action are inequivalent and each occurs once. Hence the two outcomes of this measurement suffice to simulate every two-qubit common-rotation-invariant POVM by classical randomization. In particular the right angle gives singlet probability $1/4$.

The singlet bit can choose between two fixed windows, each isolating the prime power $2$. In the positive-logarithm prime term $\mathcal P(g)=\sum_{n\ge2}\Lambda(n)n^{-1/2}g(\log n)$, use even smooth test windows

$$
g_i(t)=\phi(t-\ell_i)+\phi(t+\ell_i),\qquad
\ell_0=\log 2,\quad \ell_1=\ell_0+d.
$$

Take a nonnegative even smooth bump supported in $[-r,r]$ with $\phi(0)=1$ and $\phi(d)=1/2$ for some $0<d<r$, and take $2r<\min(\log 2,\log(3/2))$. The prime terms are $\mathcal P(g_0)=\log 2/\sqrt2$ and $\mathcal P(g_1)=\mathcal P(g_0)/2$. These same values follow from the paired zero sums with the pole and gamma contributions accounted for, using the Guinand–Weil formula for the Fourier transforms of the windows. Compact smooth support gives rapid Fourier decay on the real line. RH supplies real ordinates for the spectral readings.

Let $Y_i$ be the calibrated response of window $i$ in a common affine channel with positive gain, so $\Delta=Y_0-Y_1>0$. Use window $1$ upon a singlet and window $0$ otherwise. The resulting expectation $Y$ satisfies

$$
4Y-3Y_0-Y_1=\Delta c.
$$

The prepared geometry thus fixes the sign of a centered prime-window response. With deterministic errors of magnitude at most $E$ in each of the three reported expectations the error of this score is at most $8E$. The error box attains both extremes, so $8E<\Delta|c|$ is the sharp strict sign condition for this score. The three reports share one affine channel. [Prime-frequency windows in the explicit formula](ch03-s04-s04-prime-frequency-clock-filters.md)

### What the local native gates can read

Apply the bilateral native words separately to each preparation and use only local Hopf measurements and classical control, with no shared entangled ancilla. Each joint outcome effect is then separable, even with adaptive controls. The singlet projector has a negative partial-transpose eigenvalue, so this class cannot implement the singlet bit. Both triplet and singlet probabilities are attainable by adding one standard CNOT to the two qubits. In the lab basis, CNOT maps the singlet to $|-\rangle_x\otimes|1\rangle_z$. A local $X$ measurement on the first and a local $Z$ measurement on the second, with that one outcome designated a singlet, give the desired projectors. Thus one entangling gate is necessary and sufficient in this extension of the model.

The best local rotation-invariant substitute also has two outcomes. Choose an axis uniformly from an orthonormal triple, measure both directions along that axis, and retain just whether the outcomes are opposite. With $P_0,P_1$ the spin-zero and spin-one projectors, the same and opposite effects are $(2/3)P_1$ and $P_0+(1/3)P_1$. Indeed the same effect is $I/2+\sum_{\ell=1}^3 \sigma_\ell\otimes\sigma_\ell/6=(I+\mathrm{Swap})/3$. Any separable invariant effect has the form $E=e_0P_0+e_1P_1$ with $e_0\le 3e_1$ by partial-transpose positivity. It is $e_0$ times the opposite effect plus $(3e_1-e_0)/2$ times the same effect. Over any POVM those coefficients sum to one for each of the two parity effects. Hence the native parity record simulates every separable invariant POVM by classical randomization.

For the native axis implementation, write $g=(1+i+j+k)/2$, with sign indices $7$ for $g$ and $0$ for $\bar g$, and encode the pair of indices as $8\ell+r$. The fixed Hopf analyzer gives the $i$ direction. Ordered words $(63,56)$ and $(7,0)$ have right product $1$ and left products $g^2,\bar g^2$, respectively. Pulling $i$ back through these products gives $j,k$. Use the same uniformly drawn axis on both independent preparations and erase the axis label at the parity output. The resulting opposite-bit probability is $(3-c)/6$, with Fisher information $1/9$ in $c$ at the right angle. Choosing window $1$ on the opposite result gives $2Y-Y_0-Y_1=\Delta c/3$, with a sharp strict sign condition $12E<\Delta|c|$ in the same error model. Thus the local native readout retains the sign while the optional joint operation improves its sensitivity. [Bilateral gate and endpoint conventions](appendix-g-s-arc-common-native-readout.md)

### The information in several unregistered pairs

Supply $m$ identical copies of each pure direction and let $j=m/2$. The directions occupy the two spin-$j$ symmetric spaces. In their tensor product the total spin $L$ ranges from zero to $m$, with each irreducible representation occurring once. Thus measuring $L$ suffices to simulate every rotation-invariant measurement on this state family. Equivalently measure $Z=\mathbf J_a\cdot\mathbf J_b$, which is an affine function of the total squared spin. Its expectation is $j^2c$. The unbiased readout $Z/j^2$ has variance

$$
\operatorname{Var}(Z/j^2)=\frac{2(1-c^2)}{m}+\frac{(1-c)^2}{m^2}.
$$

In a spin-$j$ coherent state with direction $n$, the ordered second moment of $J_r,J_s$ is $j^2n_rn_s+(j/2)(\delta_{rs}-n_rn_s+i\epsilon_{rst}n_t)$. Contract the two ordered moment matrices entry by entry and subtract $j^4c^2$ to get $j^3(1-c^2)+(j^2/4)(1-c)^2$. The Cauchy–Schwarz bound on the covariance of $Z/j^2$ with the likelihood score then gives $I_m(c)\ge1/\operatorname{Var}(Z/j^2)$ for the total-spin Fisher information.

An upper bound follows by taking the two directions symmetrically at angles $\pm\theta/2$ about a fixed bisector, which is permitted because the measurement is rotation invariant. In the real spinor representation each single-qubit vector then has derivative norm $1/4$ in $\theta$ and zero inner product with its derivative. The pure-state Fisher bound for $2m$ qubits is $m/2$ in $\theta$, hence $m/[2(1-c^2)]$ in $c$. Combining gives

$$
\frac{1}{2(1-c^2)/m+(1-c)^2/m^2}\le I_m(c)\le\frac{m}{2(1-c^2)}.
$$

For fixed $-1<c<1$, total spin attains the asymptotic invariant information per copy pair. At the critical line the limit of $I_m(u)/m$ is $1/(2B^2)$. For $m=2$ put $x=(1+c)/2$. Coupling two spin-one states gives probabilities $(1-x)^2/3$, $(1-x^2)/2$, and $(1+4x+x^2)/6$ for $L=0,1,2$. To obtain them, align one spin to its highest weight and expand the other with squared weights $x^2,2x(1-x),(1-x)^2$. The three corresponding magnetic sectors have weights $(0,0,1)$, $(0,1/2,1/2)$, and $(1/3,1/2,1/6)$ across the total spins. Thus at $u=0$ this four-qubit block gives information $32/(39B^2)$, a factor $16/13$ over two separate singlet tests.

At fixed $|\gamma|\ge1$, distinguishing $u=0$ from a given nonzero $u$ with both errors at most $1/3$ takes order $B^2/u^2$ independent preparations of each direction even allowing collective measurements. For the lower bound choose hypotheses with the first direction fixed and the second directions separated by $\alpha=|\arcsin c|$. The squared overlap of the two full pure states is $\cos^{2m}(\alpha/2)$. A measurement with the stated errors requires trace distance at least $1/3$, while the pure-state trace distance is at most $\sqrt{m}\,|\sin(\alpha/2)|$. For the matching upper bound, use independent singlet bits and a midpoint threshold with probability gap $|c|/4$. A standard bounded-variable tail estimate gives both errors at most $1/3$ with $O(c^{-2})$ pairs. The prime-window selection preserves this information when the selected window label is retained.
