# G.12.1 Equal-Time Tip Corners and Joint Readouts

## Recovering the tip scale ratio from actual transport {#ou-body-intrinsic-tip-ratio-inverse}

`ARGUED` In the meridian-middle tip family with equal leading normal lengths, normalize the meridian displacement to one and put $t=a/b$, where the scaled endpoint latitudes satisfy $b=a+1$. Use the once-joined comparison with its angular leg last. Strict tangent bracketing holds for $0<t<t_0=\sqrt2-1$. The leading normal transverse coefficient is $C_0=1/(24\sqrt3)$ for every $t$ and both corner choices. The leading actual coefficient in the same endpoint-normal axis is

$$
C_\pm(t)=C_0\pm\frac{H(t)}{12\sqrt3},\qquad
H(t)=\left[\frac{1+t}{2(1-t)}-\frac{t\log(1/t)}{(1-t)^2}\right]
(1+t)\sqrt{2-(1+t)^2}.
$$

The sign distinguishes the two corner locations. The coefficient determines $t$ uniquely on either branch, and the two open coefficient ranges are disjoint. The two leading normal angles of the one-join comparison can vary through the angular length condition. The common endpoint normal clock and the leading actual meridian length alone do not determine $t$.

Indeed the length match fixes final angular length $v=1+t$. Its two orthogonal angular components give determinant magnitude $v\sqrt{2-v^2}$. The mixed-area term for the varying-latitude edge is the difference $D=(a+b)/2-\mu(a,b)$, which gives the bracketed factor. Write $u=T-a$ so $0\le u\le1$. Then $D=1/2-\mathbb E_a[u]$ for the probability weight proportional to $(a+u)^{-2}$. Differentiating with respect to $a$ gives the derivative of $\mathbb E_a[u]$ as the covariance of $u$ and $-2/(a+u)$, which is strictly positive. The two factors are increasing functions of $u$, so the covariance is half the positive mean of the product of their differences on two independent draws. Thus $D$ decreases strictly. The other factor decreases strictly since its square is $1-((1+t)^2-1)^2$. Consequently $H$ decreases from $1/2$ to zero, with strictly negative derivative throughout the branch.

For the lower endpoint and the upper endpoint respectively, expansion gives

$$
\begin{aligned}
\tfrac12-H(t)&=t\log(1/t)-t+O(t^2\log(1/t)),\\
H(t)&=2^{5/4}D(t_0)\sqrt{t_0-t}+O((t_0-t)^{3/2}).
\end{aligned}
$$

These laws describe the inverse resolution of the limiting coefficient. A coefficient difference $e\downarrow0$ from the extreme at $t=0$ gives $t\asymp e/\log(1/e)$. A difference $e$ from the common value at $t=t_0$ gives $t_0-t\asymp e^2$. The branch sign is retained by the signed difference from $C_0$. These inversions refer to the limiting coefficients of an equal-time family with fixed $t$ before taking the Cayley scale to zero.

## Recovering the tip scale ratio from the second travel-time term {#ou-body-intrinsic-tip-length-ratio}

`ARGUED` Use the exact equal-normal-angle construction with positive limiting latitudes $a,b$, where $b=a+1$ and $t=a/b$ lies in $(0,\sqrt2-1)$. At prescribed consecutive normal angle $\epsilon$, the common actual arclength of the one- and two-join routes satisfies

$$
\ell(\epsilon,t)=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+O_t(\epsilon^3),\qquad
a+b=\frac{1+t}{1-t}.
$$

The middle leg has scaled radial displacement $M(\epsilon)=1+O_t(\epsilon^2)$. In the shooting construction its scaled angular displacement is $O_t(\epsilon)$ by smooth dependence and the meridional reference. For a normal edge the spherical cosine law in latitude gives its cosine as the cosine of its latitude difference plus the product of the endpoint latitude cosines times the defect of the angular cosine from one. The latter defect is $O_t(\epsilon^4)$ for this middle edge. Since its prescribed normal angle is $\epsilon$, the normal latitude difference is $\epsilon+O_t(\epsilon^3)$. The middle actual length is $h\epsilon+O_t(\epsilon^3)$ by the radial length expansion. Each outer leg has scaled radial displacement $O_t(\epsilon^2)$ by actual orthogonality. Their limiting angular lengths in the scaled normal metric are one each, giving the two terms $a\epsilon^2/(2\rho_0)$ and $b\epsilon^2/(2\rho_0)$ in the actual length. This proves the expansion.

The endpoint normal clock fixes the angle through $\epsilon=\arccos(w^{1/3})$. At the Cayley overlap of a large positive RH ordinate the travel length is

$$
\ell(\gamma,t)=\frac{h}{\sqrt{12}\gamma}
+\frac{1+t}{24\rho_0(1-t)}\gamma^{-2}+O_t(\gamma^{-3}).
$$

The second coefficient is strictly increasing, with derivative $1/[12\rho_0(1-t)^2]$. An arclength report with absolute error $\eta$ changes the inferred second coefficient by at most $\gamma^2\eta$. On each compact subinterval of the admitted $t$ range, the inverse thus has error $O(\gamma^2\eta+\gamma^{-1})$ when the prescribed calibration and common speed are exact. The two competing corner signs share this arclength exactly. The signed actual transport recovers the remaining sign by the preceding formula.

## The cubic travel-length correction {#ou-body-intrinsic-tip-cubic-length}

The exact equal-angle family also gives the first finite-ordinate bias of the arclength inversion. With the preceding notation, the third-order expansion is

$$
\ell=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+D(t)\epsilon^3+O_t(\epsilon^4),
\qquad D(t)=-\frac h4-\frac{3(a^2+b^2)}{4\rho_0}.
$$

Write the angular coordinate of the middle leg's terminal vertex as $\epsilon V+O_t(\epsilon^2)$ in the scaled chart based at its initial vertex, with the two reference outer directions $e_1,e_2$. In the unit meridional direction at a join, the tangential projection of the normal at the outer endpoint is

$$
\sin(\lambda_{\rm out}-\lambda_{\rm join})
+\sin\lambda_{\rm join}\cos\lambda_{\rm out}(1-\cos\theta)
=-\epsilon^2/2+O_t(\epsilon^3).
$$

Here $\lambda$ is ordinary spherical latitude, $\theta$ is the angular sweep on the unit two-sphere, and actual orthogonality gives $\lambda_{\rm out}-\lambda_{\rm join}=O_t(\epsilon^3)$. The product $\sin\lambda_{\rm join}\cos\lambda_{\rm out}$ tends to $-1/2$, and $\theta=\epsilon/\rho_0+O_t(\epsilon^2)$. The normal right-angle conditions at the initial and terminal middle vertices give $V_1=1/2$ and $V_2=1/2$ by comparing the order-three meridional and angular products, with the middle direction reversed at its terminal vertex. Its normal angle prescribed as $\epsilon$ thus forces the scaled meridional displacement to be $1-\epsilon^2/4+O_t(\epsilon^3)$. The middle leg's actual angular speed has size $O_t(\epsilon^3)$, so its actual length through order three is $h\epsilon(1-\epsilon^2/4)$.

For either outer leg of limiting scaled latitude $T\in\{a,b\}$, the normal angle fixes the angular sweep to $\epsilon/\rho(\epsilon T)+O_t(\epsilon^3)$. Actual geodesic shooting keeps its latitude within $O_t(\epsilon^3)$ of $\epsilon T$. Its actual radial velocity has order $\epsilon^3$ and affects arclength first at order four, since the angular velocity in the actual metric has order $\epsilon^2$. Consequently the outer length through order three is $\epsilon r(\epsilon T)/\rho(\epsilon T)$. Expanding the ratio gives $T\epsilon^2/(2\rho_0)-3T^2\epsilon^3/(4\rho_0)$.

The Cayley angle expands as $\epsilon=(\gamma^{-1}-5\gamma^{-3}/72)/\sqrt{12}+O(\gamma^{-5})$. Hence the measured normalized length $R_\gamma=\gamma^2(\ell-h/(\sqrt{12}\gamma))$ has the expansion

$$
R_\gamma=\frac{1+t}{24\rho_0(1-t)}+
\frac{D(t)-5h/6}{12^{3/2}\gamma}+O_t(\gamma^{-2}).
$$

Inverting the displayed two terms on a compact subinterval of the admitted $t$ range bounds the radial ratio error by $O(\gamma^2\eta+\gamma^{-2})$ for arclength error at most $\eta$. The leading coefficient has derivative bounded below there, and the finite-ordinate correction has bounded derivative of order $\gamma^{-1}$. Alternatively two ordinates $\gamma_1,\gamma_2$ with ratio bounded away from one and infinity cancel the bias in $(\gamma_2 R_{\gamma_2}-\gamma_1 R_{\gamma_1})/(\gamma_2-\gamma_1)$, with the same orders of model error and noise amplification.

The noise term is sharp using length alone. The normalized exact length is smooth in the two parameters after factoring out its leading power, by the geodesic shooting equations and the positive limiting angular speeds. Its derivative in $t$ is bounded above and below on any fixed compact subinterval. Two distinct ratios separated by a sufficiently small constant times $\min\{1,\gamma^2\eta\}$ can then give the same noisy arclength report. Any estimator has worst-case error at least half their separation.

## The finite-angle fold of the competing corners {#ou-body-intrinsic-tip-finite-fold}

The two angular-last comparison corners coalesce at a shifted ratio for nonzero angle. Write $t_0=\sqrt2-1$. Near the tangent corner, there are two equal-length choices for $t<t_{\rm c}(\epsilon)$, one for equality and none for $t>t_{\rm c}(\epsilon)$, with

$$
t_{\rm c}(\epsilon)=t_0+\left(\frac32-2\sqrt2\right)\epsilon+O(\epsilon^2).
$$

To compute the shift, let $S$ be the scaled angular chord from $A$ to $D$, and parameterize the short route by the angle $\phi$ of its last scaled angular chord $Q$ relative to $S$. At zero scale the normal condition is $|Q|=|S|\cos\phi=\sqrt2\cos\phi$. The actual join equation solves for the corner latitude near $D$, and the divided normal equation solves for the positive angular length near $\phi=0$. Their derivatives in the solved variables are nonzero, so the competing length is a smooth function after removal of the common radial term and division by $\epsilon^2$. Its leading value is $b\sqrt2\cos\phi/(2\rho_0)$. The maximum stays at $\phi=O(\epsilon)$ by its strictly negative second derivative at zero. Evaluating at $\phi=0$ therefore gives the maximum coefficient through order $\epsilon$.

The endpoint overlap $\cos^3\epsilon$ and endpoint latitude difference $\epsilon+O(\epsilon^3)$ give $|S|=\sqrt2[1-(a+b)\epsilon/2]+O(\epsilon^2)$ by the spherical cosine law. At $\phi=0$, the first leg approaches a meridian, so the radial component of the last leg's normal tangent projection is $-\epsilon^2|Q|^2/2+O(\epsilon^3)$. The first leg departs the corner with radial component $-\epsilon+O(\epsilon^3)$. The divided normal join condition is consequently $|Q|^2-S\cdot Q+\epsilon |Q|^2/2=O(\epsilon^2)$, yielding $|Q|=\sqrt2(1-b\epsilon)+O(\epsilon^2)$.

The scaled radial coordinate of $A$ exceeds that of $B$ by $a\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$, and that of $D$ exceeds that of $C$ by $b\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$. In both cases the actual radial velocity at the join is $O(\epsilon^3)$ in scaled coordinates, since the middle scaled angular velocity is $O(\epsilon)$. Integrating the radial acceleration of an outer leg, $\epsilon^2 T|Q|^2/(4h^2\rho_0^2)+O(\epsilon^3)$ at limiting latitude $T$, gives these endpoint displacements. Applying it at the competing corner gives $b\epsilon^2/(4h^2\rho_0^2)+O(\epsilon^3)$ for the scaled radial displacement on the last leg, where $|Q|^2\to2$ and the first leg's scaled angular velocity is $O(\epsilon)$. As $h^2=\rho_0^2=1/2$, the first short leg has scaled radial displacement $1+(1/4-b)\epsilon^2+O(\epsilon^3)$ by the middle-leg expansion. The third-order term in the maximal competing length is thus $h(1/4-b)-3\sqrt2 b^2/(4\rho_0)$.

Subtract the three-leg length and divide by $\epsilon^2$. At $\epsilon=0$ the result is $b(t_0-t)/(2\rho_0)$, with $t$ derivative $-b/(2\rho_0)$ at $t=t_0$. Its $\epsilon$ derivative there is $h(1/2-b)-3[(\sqrt2-1)b^2-a^2]/(4\rho_0)$. At $t=t_0$ the bracket is $1/\sqrt2$ and $b=1+1/\sqrt2$. The implicit function theorem gives the asserted shift. Strict concavity in $\phi$ yields the local two, one and zero counts by crossing the maximizing level. The formula applies with the angular leg last.

## Transport separates the two corners below the folded threshold {#ou-body-intrinsic-tip-fold-branch}

Let $\Delta=t_{\rm c}(\epsilon)-t>0$ and use the same endpoint-normal axis for both competing routes. With $\gamma$ the positive ordinate fixing the Cayley scale and $D_0=(a+b)/2-ab\log(b/a)$ at $t=t_0$, the difference of the two actual transport readings satisfies

$$
\gamma^2|\chi_+-\chi_-|
=\frac{2^{1/4}D_0}{3\sqrt3}\sqrt{\Delta}\,[1+O(\epsilon+\Delta)].
$$

The formula holds uniformly as $\epsilon,\Delta\downarrow0$ within the fold neighborhood. The two branches share the exact elapsed length, and their once-joined round-normal transverse readings are both zero.

To prove this, let $F(t,\epsilon,\phi)$ be the short-minus-long length divided by $\epsilon^2$, and let $m(t,\epsilon)$ be its maximum. With $b_0=b$ at $t=t_0$, one has $m=[b_0/(2\rho_0)+O(\epsilon+\Delta)]\Delta$. At the maximizing angle $\phi_m$, Taylor expansion with integral remainder writes $F=m-A(\phi-\phi_m)^2$ with smooth positive $A$ taking the value $b_0\sqrt2/(4\rho_0)$ at the limit. The smooth change of coordinate $v=\sqrt A(\phi-\phi_m)$ puts the two roots at $v=\pm\sqrt m$.

The normalized actual reading $\gamma^2\chi$ is smooth in these coordinates. The local transport equation is smooth in the shooting parameters and its closed-loop linear term vanishes, so the squared scale factors out. Its $\phi$ derivative in magnitude at the limiting fold is $D_0/(6\sqrt3)$. Indeed on the zero-scale equal-length curve, the angular area factor is $2\cos\phi\sin\phi$, and $dt/d\phi=0$ at the fold. The derivative thus follows from the signed actual transport coefficient across that curve. Subtracting the values at the two roots cancels the even terms and leaves the linear term in $\sqrt m$ with error $O(m^{3/2})$. This gives the formula.

For fixed calibrated $t$ in this neighborhood, if each report can have additive error up to $\eta$, the reports can be guaranteed distinct exactly when $2\eta<|\chi_+-\chi_-|$. Thus finite precision requires a gap from the shifted threshold on the order of $\gamma^4\eta^2$.

## Equal total duration and the retiming of the three legs {#ou-body-intrinsic-tip-clock-retiming}

The flat Taiji S-arc law adds two exact half-length contributions at the same Euclidean speed. In the equal-angle tip experiment all three normal legs instead occupy equal shares of the normal duration. This holds for either the prescribed normal short-arc clock or the additive logarithmic overlap clock. The intrinsic physical clock at fixed speed assigns those legs durations proportional to

$$
\frac{a\epsilon^2}{2\rho_0}+O_t(\epsilon^3),\qquad
h\epsilon+O_t(\epsilon^3),\qquad
\frac{b\epsilon^2}{2\rho_0}+O_t(\epsilon^3).
$$

Among increasing absolutely continuous retimings of the unit interval with positive essential infimum of the derivative, match the three leg boundaries under these two normalized clocks. Define the rate ratio as the essential supremum of the derivative divided by its essential infimum. Integration on each of the three intervals forces the rate ratio to be at least the largest ratio of their average slopes. Piecewise affine retiming attains equality. At fixed $t$ the least ratio is therefore

$$
\frac{2h\rho_0}{a\epsilon}+O_t(1)
=\frac{\sqrt{12}}{a}\gamma+O_t(1).
$$

The least symmetric bi-Lipschitz bound on a normalized retiming and its inverse is one third of this leading value. The largest average slope tends to three, while the smallest is $3a\epsilon/(2h\rho_0)+O_t(\epsilon^2)$. A joint endpoint report of physical duration and normal duration can therefore agree exactly while the matched interior clocks require increasing distortion. [The flat S-arc equality](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

## Rational gate resolution near the folded threshold {#ou-body-intrinsic-tip-fold-gates}

Carry the two closed-loop actual transport operators into the same registered tangent coordinates at the waist. Their common orientation identifies the normalized coordinate difference from the preceding comparison. At small positive $\Delta=t_{\rm c}(\epsilon)-t$ its size is of order $\gamma^{-2}\sqrt\Delta$.

The waist stabilizer construction with the native alphabet and one rational connector compiles both rotations this accurately in word length $O(\log\gamma+\log(1/\Delta))$. Apply the same spectral-gap approximation used for the fourth-order transport comparison with target operator error a sufficiently small constant times $\gamma^{-2}\sqrt\Delta$. Each antisymmetric readout changes by at most the operator error, so the compiled difference keeps its sign.

For the reverse inequality let $n,m$ be the respective maxima of native and connector letter counts of the two words. In the exact waist register all entries have denominators dividing $4^n25^m$. Their antisymmetric difference is therefore either zero or has magnitude at least $1/(2\cdot4^n25^m)$. Relative accuracy at most one half on the nonzero signal requires

$$
n\log4+m\log25\ \ge\ 2\log\gamma+\tfrac12\log(1/\Delta)+O(1).
$$

With the two coordinate probes represented by a common integer amplitude $H$, exact integral outputs put the same difference in $(2H)^{-1}\mathbb Z$. Thus the squared integer norm must be $\Omega(\gamma^4/\Delta)$. The fixed native alphabet has only finitely many normalized readout differences, so its coordinate precision alone cannot retain relative accuracy arbitrarily close to the fold. [Literal bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

## Recovering the radial ratio when the common speed is unknown {#ou-body-intrinsic-tip-unknown-speed}

On the actual static product spacetime, let $\mathcal T$ and $\tau$ be the coordinate and proper travel times at a common constant physical speed $v$, with speed of light $c$. Measuring both clocks recovers the physical length by

$$
\ell=c\sqrt{\mathcal T^2-\tau^2}.
$$

Fix a compact interval of allowed radial ratios with nonempty interior, and suppose $v\in[v_*,2v_*]$ is unknown, where $0<v_*\le c/4$. Both clock readings can have additive error of magnitude at most $\eta$. At a specified large Cayley ordinate $\gamma$, the deterministic minimax error for estimating the radial ratio from these clocks has order

$$
\min\{1,\gamma^2 c^2\eta/v_*\}.
$$

The constants are uniform in the speed range. For the upper bound, use the square root of the nonnegative part of the estimated length squared and the exact monotone arclength map on the interval. After multiplying by $c^2$, the difference of the squared clock readings has error at most $c^2[2(\mathcal T+\tau)\eta+2\eta^2]$. Dividing by the true length gives an error $O(c^2\eta/v_*)$ when $\gamma^2 c^2\eta/v_*$ is small. The derivative of the exact arclength in the radial ratio is bounded above and below by positive constants times $\gamma^{-2}$, giving the claimed error. For errors beyond this regime, the interval diameter bounds the error.

For the lower bound, choose two radial ratios separated by a small constant times $\min\{1,\gamma^2 c^2\eta/v_*\}$. Choose their speeds so that $\mathcal T$ is the same, first taking an interior speed and then scaling the second speed by the ratio of the two lengths. This stays in the prescribed range for large $\gamma$, since the lengths differ only at second order. Their proper times differ by the difference of their squared lengths divided by the product of $c^2$ and the sum of their proper times. The common coordinate duration and the bound $2v_*\le c/2$ make this difference $O(v_*/c^2)$ times the length difference, so the two proper-time reports may coincide. Any estimator incurs at least half the chosen separation on one of the two pairs. With exact speed available one can use the coordinate clock alone via $\ell=v\mathcal T$. The loss above comes from inferring the speed jointly with length at low speed.

## Length inversion with a noisy normal-overlap calibration {#ou-body-intrinsic-tip-noisy-overlap}

Suppose the true normal angle is allowed to vary in a continuous band $[\epsilon_0,2\epsilon_0]$ around a small scale chosen using the Cayley calibration. Let the positive end overlap $w=\cos^3\epsilon$ and the actual length be reported with errors bounded by $\eta_w$ and $\eta_\ell$. For radial ratio in a fixed compact subinterval of the open admissible range with nonempty interior, the jointly observed deterministic minimax error has order

$$
\min\{1,\epsilon_0^{-2}\eta_\ell+\epsilon_0^{-3}\eta_w\}.
$$

The exact smooth arclength has $\partial_t\ell\asymp\epsilon_0^2$ and $\partial_\epsilon\ell\asymp1$ on this band. The overlap derivative satisfies $-\partial_\epsilon w\asymp\epsilon_0$. Clip the reported overlap to its band, invert it for the angle, and use the corresponding exact monotone arclength map. The angle error is $O(\eta_w/\epsilon_0)$, and hence the induced length error is $O(\eta_w/\epsilon_0)$. Inverting the length gives the upper bound, using the interval diameter for large errors.

For the length-noise lower bound, keep the overlap fixed and vary the radial ratio by a sufficiently small constant times $\min\{1,\epsilon_0^{-2}\eta_\ell\}$. For the overlap-noise lower bound, keep the length fixed by the implicit function theorem near the middle of the angle band. The angle then changes with derivative in the ratio of order $\epsilon_0^2$, so the overlap difference is at most a constant times $\epsilon_0^3$ times the ratio difference. Varying the ratio by a sufficiently small constant times $\min\{1,\epsilon_0^{-3}\eta_w\}$ can produce the same joint report. The larger of the two lower bounds matches the sum up to a constant.

At scale $\epsilon_0\asymp\gamma^{-1}$ the overlap readout amplifies noise by order $\gamma^3$, while a directly measured angle amplifies its own noise by order $\gamma^2$. This compares two calibration instruments on a continuous neighborhood. If the ordinate label is supplied exactly, the earlier fixed-calibration inversion applies.

## Rational calibration on a fixed normal great circle {#ou-body-intrinsic-tip-rational-overlap}

For the continuous calibration band of the preceding experiment, require the end normal to be an exact rational unit vector on the great circle in a fixed registered coordinate plane. Let the reported overlap be its inner product with that axis. To keep overlap error at most $\epsilon_0^3\delta$ uniformly across the band for small $\delta>0$, the least worst-case primitive common denominator has order

$$
\epsilon_0^{-2}\delta^{-2}.
$$

Indeed write the true end angle as $\theta$, with $\cos\theta=w$ and set $\beta=\cot(\theta/2)$. This inverse half-angle parameter ranges over an interval whose width and endpoints are all of order $\epsilon_0^{-1}$. The overlap is $(\beta^2-1)/(\beta^2+1)$ and its derivative in $\beta$ is of order $\epsilon_0^3$. Thus the required overlap accuracy is equivalent, up to constants, to approximating $\beta$ within $\delta$. For the upper bound, use a rational $q/p$ by rounding $p\beta$, with $p$ of order $\delta^{-1}$. The rational unit vector has coordinates $(q^2-p^2,2pq)/(q^2+p^2)$. Reducing the fraction can only lower the common denominator, so it is at most of order $\epsilon_0^{-2}\delta^{-2}$.

For the lower bound, take an integer in the interior of the parameter interval and choose a target just above it by a sufficiently large constant times $\delta$. Any qualifying approximant is strictly above the integer and within a constant times $\delta$ of it. Since a reduced fraction $q/p$ strictly above an integer is at least $1/p$ away, $p$ is bounded below by a constant times $\delta^{-1}$. Its numerator is of order $p/\epsilon_0$. For a reduced parameter, the three integers $q^2-p^2,2pq,q^2+p^2$ have common factor at most two, so the primitive denominator has the claimed lower bound. For this one-plane encoding the primitive integer squared norm is the square of the denominator. The bound is uniform over the continuous band used for calibration error, while an individual known ordinate may admit a smaller denominator.

## Rational calibration with all three angular coordinates {#ou-body-intrinsic-tip-rational-sphere}

Allow the end normal to use the full rational unit three-sphere, and retain only its overlap with the registered axis. At the same uniform overlap tolerance $\epsilon_0^3\delta$, the least worst-case primitive denominator now has order

$$
\max\{\epsilon_0^{-2},\epsilon_0^{-1}\delta^{-1}\}.
$$

Write a reported overlap as $1-k/D$. Choose $k$ odd of order $\max\{1,\epsilon_0/\delta\}$, and choose an integer $D$ within a fixed additive constant of $k/(1-w)$. One can choose such a $D$ with $k(2D-k)\not\equiv7\pmod8$, since as $D$ runs over four consecutive integers these residues run over all four odd classes. The positive integer $k(2D-k)$ is odd. Legendre's three-square theorem therefore writes it as $x^2+y^2+z^2$ with integer coordinates. The unit quaternion $(D-k,x,y,z)/D$ has the required rational overlap. The rounding error is $O(\epsilon_0^4/k)$, so choosing the constant in the size of $k$ gives the stated tolerance. This uses all three imaginary coordinates of the same unit quaternion carrier as the Clifford–Hopf construction. [Clifford–Hopf carrier](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

Conversely, throughout the band $1-w$ is comparable to $\epsilon_0^2$, so a qualifying rational overlap different from one has primitive denominator at least of order $\epsilon_0^{-2}$. For the second lower bound choose an integer $D_0$ of order $\epsilon_0^{-2}$ with $w_0=1-1/D_0$ in the interior of the band, and a target $w$ at distance $2\epsilon_0^3\delta$ above $w_0$. Any qualifying rational overlap differs from $w_0$ and is within $3\epsilon_0^3\delta$ of it. Fractions with denominators $D,D_0$ that differ have distance at least $1/(DD_0)$. This forces $D$ of order at least $\epsilon_0^{-1}\delta^{-1}$. Each lower bound concerns the registered scalar overlap, independent of how the other three coordinates are selected.

## Two ordinate clocks remove the unknown common speed {#ou-body-intrinsic-tip-two-ordinate-speed}

Repeat the actual equal-angle experiment at two known distinct angles $\epsilon_1,\epsilon_2$ in $[\epsilon_0,2\epsilon_0]$, using the same unknown constant speed $v\in[v_*,2v_*]$. Use just the two coordinate times $\mathcal T_i=\ell(\epsilon_i,t)/v$, each reported with error at most $\eta$. For radial ratios in a fixed compact interval with nonempty interior, the deterministic minimax error has order

$$
\min\left\{1,\frac{v_*\eta}{\epsilon_0|\epsilon_2-\epsilon_1|}\right\}.
$$

Write $F(\epsilon,t)=\ell(\epsilon,t)/\epsilon$ and $A(t)=(a+b)/(2\rho_0)$. The exact normalized time ratio is $R=\epsilon_1\mathcal T_2/(\epsilon_2\mathcal T_1)=F(\epsilon_2,t)/F(\epsilon_1,t)$. Its log derivative in $t$ equals the difference of the two values of $\partial_t\log F$. The mixed derivative $\partial_\epsilon\partial_t\log F$ is $A'(t)/h+O(\epsilon_0)$, bounded above and below by positive constants. Thus $|\partial_t R|\asymp|\epsilon_2-\epsilon_1|$, uniformly even when the angles almost coincide. Small report error changes $R$ by $O(v_*\eta/\epsilon_0)$. The exact monotone inverse with clipping to the allowed interval gives the upper bound.

For the lower bound, choose two ratios and choose their speeds with identical $\mathcal T_1$. This is possible starting at an interior speed, since the lengths at the first angle have ratio $1+O(\epsilon_0)$. Their $\mathcal T_2$ difference is at most a constant times $\epsilon_0|\epsilon_2-\epsilon_1|/v_*$ times their ratio difference. The two time reports can therefore coincide when the ratios are separated by a sufficiently small constant times the stated error order.

For comparable positive Cayley ordinates $\gamma_1,\gamma_2$ of size $\gamma$, the denominator scale is $\epsilon_0|\epsilon_2-\epsilon_1|\asymp|\gamma_2-\gamma_1|/\gamma^3$. This follows from differentiating the exact Cayley angle. Choosing ordinates separated by a constant fraction of $\gamma$ gives error of order $\min\{1,v_*\eta\gamma^2\}$ without measuring proper time.
