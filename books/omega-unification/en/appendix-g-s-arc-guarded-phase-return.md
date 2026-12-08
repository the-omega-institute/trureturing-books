# Guarded Phase Returns on the S Arc

## The first native guard on the matched S-arc {#ou-s-arc-native-first-guard}

**MODEL / ARGUED.** Use the unit zero π S-arc and outer semicircle from the [equal-clock calibration](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap), with marked fiber axis $i$, $av=1/3$, and $b/a=\sqrt3$. The classical RH input fixes the Cayley radius at one. Write $s\in[0,\pi]$ for planar arclength and $D(s)=(1+\cos^2s)^{-2}-1/4$. The matched lift with endpoint fiber rest has $x_{\rm S}=-\lambda\sin s$ and $x_{\rm O}=\sqrt{D+\lambda^2\sin^2s}$, where $x_R=-\sqrt3\,\chi'_R$. The chosen flux $\pi^{-1}\int_0^\pi(x_{\rm O}-x_{\rm S})\,ds=\sqrt3/2$ makes the signed terminal lifts equal. In particular $0<\lambda<\sqrt3\,\pi/8$, since $D>0$ in the interior gives $x_{\rm O}-x_{\rm S}>2\lambda\sin s$ there.

**Literal sampling.** On a registered unit quaternion, a guard of $1/2$ requires round distance $\pi/3$. The outer lift has squared round speed with respect to $s$ equal to $1/4+(D+\lambda^2\sin^2s)/3$. Its round length $L$ satisfies

$$
\frac{L^2}{\pi^2}\leq \frac16+\frac{1}{4\sqrt2}+\frac{\lambda^2}{6}<\frac{27}{64}<\left(\frac{13}{20}\right)^2 .
$$

The first inequality is Cauchy–Schwarz. For $a>0$, the arclength mean of $(a+\cos^2s)^{-1}$ is $(a(a+1))^{-1/2}$ by the tangent substitution. Differentiating at $a=1$ gives the mean $3/(4\sqrt2)$ of $(1+\cos^2s)^{-2}$. The strict bounds use $1/\sqrt2<17/24$ and $\pi^2<10$. For any three ordered marks, one of the two round distances is therefore less than $13\pi/40$. Its real overlap exceeds $\cos(13\pi/40)>1/2$. This excludes sampling both legs of any two-letter return on this prescribed outer lift, even with arbitrary placement and reparameterization of the marks. The exclusion survives perturbing each sampled point by at most $\pi/240$ in round distance.

**Relative native action.** Let $Q_R(s)$ be either prescribed lift and express a physical quaternion as $Q_R(s)r$ in its moving left frame. Keeping its prescribed Hopf base point, for $H(q)=qi\bar q$, requires $ri\bar r=i$. The relative register starts at $r=1$. A fixed bilateral Ω-FRACTRAN letter applied to the relative register sends $1$ to $q'=u_a\bar u_b$ with $u_a=(1+a_1i+a_2j+a_3k)/2$ and $a,b\in\{-1,1\}^3$. Its registered overlap is $(1+a\cdot b)/4$. It equals $1/2$ exactly when the two sign triples differ in one coordinate. In that case the changed coordinate of $a-b-a\times b$ is $\pm2$ from the difference and the other two are each $\pm2$ from the cross product. Thus all four coordinates of $q'$ have absolute value $1/2$. Writing them as $(w,x,y,z)$, the dot product $H(q')\cdot i=w^2+x^2-y^2-z^2$ is zero. Every one of the 24 first letters admitted by the registered guard moves the unit Hopf base through a chord of length $\sqrt2$. Left transport by $Q_R(s)$ preserves this chord. A unitary acting on the auxiliary purification leaves the registered first-letter displacement intact. [Native letter definitions and Hamming classification](https://github.com/the-omega-institute/trureturing-books/blob/a4262b48e42f1613c835db19dcc560659c8f2d52/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

Even a calibrated relative drive that stays inside the marked fiber is rigid if it must keep each prescribed proper-time history and equality of the signed terminal lifts. Write the altered lift as $Q_R(s)e^{i\phi_R(s)}$ with $\phi_R(0)=0$. Equality of the proper-time histories in the same parameter gives $(\chi_R'+\phi_R')^2=(\chi_R')^2$. Each original derivative is nonzero on $(0,\pi)$. For continuously differentiable controls the new phase speed therefore agrees with the original speed everywhere in the interior or reverses its sign everywhere there. Put $A=\chi_{\rm S}(\pi)=2\lambda/\sqrt3\in(0,\pi/4)$. The original outer phase is $A-\pi/2$. Reversing both gives outer-minus-S phase $\pi/2$, and reversing just one gives $2A-\pi/2$ or $\pi/2-2A$. Only the original choice has difference $-\pi/2$ modulo $2\pi$, as required by the signed horizontal endpoints. Thus both fiber drives are trivial in this model. A realization preserving the full calibrated record needs a different implementation of the registered guard, or a drive that acts on an independently transported carrier while accounting for its time cost.

## Time cost of a separate native carrier {#ou-s-arc-native-product-clock}

**MODEL / ARGUED.** Add an independently controlled registered carrier $N$ with round metric of scale $c>0$. Use the product spacetime metric $-dt^2+g_{a,b}(Q)+c^2g_{\rm round}(N)$. The purified auxiliary and phase controls enter the endpoint guard and the coherent readout. The clock metric measures the two carrier motions. Write $h(s)$ for the common Berger speed of the geometrical lifts with respect to $s$. The original laboratory duration is $T_0=\pi/v$, and the original proper-time density is $\tau_0'(s)=\sqrt{v^{-2}-h(s)^2}$.

Use the [guarded purification controller](appendix-a-native-quotient-sections.md#ou-native-purifier-phase-control) with the same repeated registered pair $(g,g^\dagger)$ on both arms. The controller admits a uniform number $m$ of guarded steps after identity padding. Each short round segment has length $\pi/3$. The full signed gate can follow that segment: factor it as $AS$, where $A$ is the plane rotation along the segment and $S$ fixes the starting carrier. Interpolating each factor from identity gives $A(u)S(u)$ and leaves the registered path equal to $A(u)$ applied to the starting state. The auxiliary operations can vary with the desired phase while the registered schedule stays common. Put $w(s)=c\|N'(s)\|$ and $\ell=\int_0^\pi w(s)\,ds\ge cm\pi/3$.

To preserve the entire proper-time history as a function of $s$, set $t'(s)=\sqrt{v^{-2}+w(s)^2}$. The new lapse is exactly $\tau_0'(s)$ on both arms. The integral triangle inequality gives $T\ge\sqrt{T_0^2+\ell^2}\ge\sqrt{T_0^2+(cm\pi/3)^2}$. Short geodesic segments at constant speed attain the latter bound. The laboratory duration increases whenever $m>0$.

For the original laboratory clock $t=s/v$, put $P=\tau_0(\pi)$. Strict timelikeness requires $w<\tau_0'$ and hence $\ell<P$. Conversely, let $\ell=cm\pi/3<P$ and choose $w=(\ell/P)\tau_0'$ on both arms. Choose the marks at equal intervals of $\tau_0$, so that each slot accumulates $c\pi/3$ of native length. The two modified proper-time profiles then agree and their common duration is $\sqrt{P^2-\ell^2}$. Jensen's inequality for $z\mapsto\sqrt{1-z^2}$ against $\tau_0'(s)\,ds/P$ proves optimality at the fixed laboratory clock. Smooth rests at the marks can approach either sharp bound by using identical, endpoint-flat slot profiles with the same slot lengths. At $c=a$ and $av=1/3$, the shared geometric squared speed in laboratory time is bounded by $(1+\lambda^2)/9<47/288<17/81$. Thus $(8/9)T_0<P<T_0$ and $cm\pi/(3T_0)=m/9$. Eight strict legs fit, while nine are impossible.

The ordinary carrier returns and the signed geometric endpoints agree. The continuous charge is a path integral and survives the timing change. A programmed purifier phase supplies the difference between that charge and the desired joint scalar. Crossed actual adjoints preserve the strict guard because the final joint states differ only by a scalar. A uniform padded schedule gives the same time per zero ordinate. Choosing the joint phase $\gamma\log(p^r)$ preserves the classical RH input to the height-normalized Landau coefficient $-\log p/(2\pi p^{r/2})$. For serial exposures the per-time normalization instead multiplies this height-normalized reading by $Y/(TN(Y))$, which tends to zero. Applying the product-clock result to the original port requires realizing the second carrier and its independent controls there. [Landau formula and normalization](ch03-riemann-zeros-fejer-and-landau.md)

## Eight guarded steps for every relative phase {#ou-s-arc-eight-guarded-steps}

**MODEL / ARGUED.** Use the address $2$ and the rank-three density $\rho$ of the purification controller. Factor $\rho=LL^*$ by Cholesky using the first three positive pivots. The fourth Schur complement vanishes by rank three. Then $M=L^*S_2L$ represents the compressed overlap in the isometric coordinates $L=\sqrt\rho J$. The transposed purifier variable $V$ is legal if $\operatorname{tr}(MV)=1/2$. For a prescribed $\theta\in[-\pi,\pi]$, set $t=\theta/4$ and seek $V=e^{it}W$ with $W^4=I$ and $\operatorname{tr}(MW)=e^{-it}/2$.

Let $P$ project onto a nonzero vector $v$ and $F=I-P$. Assign fourth roots $r_0,r_1,r_2$ to $P$ and the two eigenlines of a traceless Hermitian involution $X$ on $F$. The trace is $z_0+\operatorname{tr}(CX)$, where $z_0=r_0\operatorname{tr}(PM)+(r_1+r_2)\operatorname{tr}(FMF)/2$ and $C=(r_1-r_2)FMF/2$. Center $C$ by subtracting $\operatorname{tr}(C)F/2$, and let $A,B$ be the Hermitian real and imaginary parts of the result. Writing $X$ in the Pauli basis gives a real linear map from the unit two-sphere to the two trace coordinates. Its Gram matrix is $G=2\bigl(\begin{smallmatrix}\operatorname{tr}(A^2)&\operatorname{tr}(AB)\\\operatorname{tr}(AB)&\operatorname{tr}(B^2)\end{smallmatrix}\bigr)$. For positive definite $G$ the image is the filled ellipse $d^\mathsf{T}G^{-1}d\le1$. The least-norm preimage has squared norm $d^\mathsf{T}G^{-1}d$ and adding a kernel component reaches unit norm.

Put $u=\tan(t/2)$. The target has coordinates $((1-u^2)/(2(1+u^2)),-u/(1+u^2))$. The table lists the endpoints of the cover intervals in units of $1/120$ and the exponents of $i$ defining $(r_0,r_1,r_2)$.

| Interval | $v$ | Root exponents |
|---|---|---|
| $[-50,-36]$ | $(-1+i,-3+3i,3+3i)$ | $(2,0,1)$ |
| $[-36,-20]$ | $(-3-2i,1-i,1+i)$ | $(0,1,2)$ |
| $[-20,0]$ | $(-3-2i,1-i,1+i)$ | $(0,1,3)$ |
| $[0,6]$ | $(-1+i,2i,-3+3i)$ | $(1,0,3)$ |
| $[6,20]$ | $(-1,-3-3i,-1-2i)$ | $(1,0,3)$ |
| $[20,50]$ | $(0,-2-3i,-2-i)$ | $(1,0,3)$ |

The interval certificate encloses the exact density in its algebraic root box, propagates it through Cholesky, and proves $G>0$ in every row. On each unit subinterval of the table it bounds $d^\mathsf{T}G^{-1}d$ by $0.992$ for the entire subinterval. This covers $|u|\le\sqrt2-1$, so every phase has an allowed $V$ with $V^4=e^{i\theta}I$. Applying the physical purifier $V^\mathsf{T}$ in each of four returns gives the requested scalar. Use the same eight native letters with identity purifier on the comparator. Thus all phases fit the eight-step product-clock budget at $c=a$, with the original laboratory time, equal modified proper-time profiles, and the original signed Landau coefficient under height normalization.

The repeated-factor controller permits pointwise selection for programmed phases. A continuous selection $V(z)$ around the full unit phase circle would satisfy $(\det V(z))^4=z^3$. Its winding number would solve $4\operatorname{wind}(\det V)=3$, which has no integer solution. Continuity for a controller with four separately chosen factors remains open.

## A continuous phase on four guarded native steps {#ou-s-arc-four-step-continuous-phase}

**MODEL / ARGUED.** At the registered lift $1$, take the same rank-three auxiliary density and use address $g=7$, with its actual inverse. The two trigrams differ in one sign, giving registered overlap $1/2$. Let $M=L^*S_gL=ADB^*$ be the compressed overlap in the Cholesky purification coordinates, with $A,B$ unitary and $D$ positive diagonal. In the transposed purifier variables the two auxiliary guards along $g$ and $g^\dagger$ are $\operatorname{tr}(MV)=1/2$ and $\operatorname{tr}(M^*V)=1/2$. A matrix $X$ satisfying $\operatorname{tr}(DX)=1/2$ supplies a forward factor $BXA^*$ or a reverse factor $AXB^*$. Program both legs in each return.

Choose real rotations $X_1,X_2,X_3$ with $\operatorname{tr}(DX_j)=1/2$. Write $R_0=I$, $R_j=X_1\cdots X_j$ and take $Q_j$ to be the coordinate projections onto $e_2,e_3,e_1$ in that order. Put $P_j=R_{j-1}^*Q_jR_{j-1}$. A certified choice of the rotations satisfies $\operatorname{tr}(DP_jX_j)=0$ for each $j$. The interval replay isolates all three singular values of $M$ by determinant sign changes. It computes the rotations with a Cayley chart and proves that a preconditioned map for the six real equations is a contraction on a ball of radius $10^{-5}$. The derivative norm is below $0.017$ and the center displacement is below $1.48\cdot10^{-6}$.

For a unit phase $z$, define $X'_j=(I+(z-1)P_j)X_j$ for $j=1,2,3$ and take $X_4=X_1$ as a fixed fourth factor. The three trace-zero equations keep the guards at $1/2$. Pulling the insertions through the fixed prefixes gives

$$
X'_1X'_2X'_3X_4=\bigl(I+(z-1)Q_1\bigr)\bigl(I+(z-1)Q_2\bigr)\bigl(I+(z-1)Q_3\bigr)R_3X_4=zR_3X_4.
$$

In transposed coordinates the total purifier is $A X'_1X'_2X'_3X_4 A^*$. Execute the four individual transposed factors in reverse order, paired with the physical sequence $g,g^\dagger,g,g^\dagger$. At a purifier prefix $P$, conjugate the relative physical update by $P$ so the guard remains the overlap in the starting coordinates. The comparison arm uses $z=1$ and the same native letters with its fixed programmed purifier. Both returns close on the signed carrier and original auxiliary operation. Thus the phase branch gives exactly $z$ relative to the comparison branch. The factors depend continuously and periodically on $z$, and crossed actual adjoints preserve the guards by cancellation of the scalar.

If the instrument supplies the marked spectral unitary $Z$ and its controlled action on the three rank-one purifier subspaces, use $I\otimes(I-P_j)+Z\otimes P_j$ in place of each scalar insertion. In each spectral fiber the compressed guard is $1/2$, so on the spectral register it is $(1/2)I$. The relative output is $Z$ and all intermediate operations commute with $Z\otimes I$. Hence crossed actual adjoints pass the same guards for a coherent spectral input. Choosing $Z=e^{i\log(p^r)\Gamma}$ with the calibrated geometric phase compensated preserves the height-normalized RH Landau readout.

The four letters fit at the original laboratory duration in the product-clock model. At $c=a$ their length cost is $4a\pi/3$, giving common proper-time duration $\sqrt{P^2-(4a\pi/3)^2}$ when scheduled at speed proportional to the original proper-time density. In the same-register composition one may place the four letters after the common actual retrace to the registered lift $1$. The splice adds an identical clock segment to both arms. This use of the native port requires the controlled purifier and the coherent spectral reference. [Proof and interval replay](https://github.com/the-omega-institute/trureturing-experiments/tree/2f3d2b804e1edbda521832e38e263be01294f0e8/experiments/ch39-omega-research)

## The same carrier at the original total duration {#ou-s-arc-four-step-same-carrier}

**MODEL / ARGUED.** Let the two forward lifts share a new parametrization and use one Berger clock with $b/a=\sqrt3$. Keep the original total laboratory duration $T_0=3\pi a$. Write $L$ for the common forward length. The signed endpoint condition fixes the flux

$$
\frac2\pi\left(\lambda+\int_0^1\sqrt{\lambda^2+\frac{3+u^2}{4(1+u^2)^2}}\,du\right)=\frac{\sqrt3}{2}.
$$

At $\lambda=27/50$, rounding down the four right-endpoint values of the decreasing integrand to hundredths gives a sum of $342/100$. The flux is strictly increasing, and $27/50+342/400>\sqrt3\pi/4$. Hence $\lambda<27/50$. The forward speed formula and Cauchy–Schwarz give $(L/a)^2\le\pi^2[3/(4\sqrt2)+\lambda^2/2]<(13/5)^2$.

The starting and terminal Hopf base points are antipodal. The relative quaternion of the common signed endpoint is therefore a pure imaginary unit perpendicular to $i$. A common horizontal return uses the quaternion arc of angle $\pi/2$, giving length $a\pi/2$. Its terminal left action is the inverse of the common forward terminal left action and restores the original auxiliary frame. Both arms receive the same charge contribution from this segment.

For the address-7 first step put $X=(\pi/3)n$, where $n$ is the corresponding unit body diagonal, and set $\delta=\operatorname{sgn}(n\cdot i)/3$. Join the registered endpoints by the curve $q(u)=e^{(u-1)\delta i}e^{uX}e^{-(u-1)\delta i}$, $0\le u\le1$. Removing the marked-axis conjugation from its body velocity gives $X+\delta(\operatorname{Ad}_{e^{-uX}}i-i)$. The added vector is perpendicular to $X$, has $i$-component $B(u)=\tfrac23(\cos(2\pi u/3)-1)$ before multiplication by $\delta$, and has squared norm $-2B(u)$ before that multiplication. The squared Berger speed divided by $a^2$ is

$$
\frac{5(\pi/3)^2}{3}+B(u)\left(\frac{4|X\cdot i|}{3}-\frac29+\frac{2B(u)}9\right).
$$

Use $B\in[-1,0]$ and $\pi>157/50$ to bound the bracket below by $7/20$ and the mean of $-B$ below by $29/75$. The length $\ell_7$ satisfies $(\ell_7/a)^2\le 5(\pi/3)^2/3-(7/20)(29/75)<(131/100)^2$. Lift the registered path to the full endpoint operator via a continuous stabilizer factor of the initial state. The two actual forward and reverse pairs then have total length $4\ell_7$. Both branches use these same paths with the four-step purifier controls.

The entire path length on either arm satisfies $(L+a\pi/2+4\ell_7)/a<13/5+11/7+4(131/100)<3\pi$. A common constant Berger speed over $T_0$ is strictly subluminal. The two forward lifts share the conversion from planar arclength to Berger arclength, and all later segments are common, so the two proper-time histories agree exactly. The phase readout and endpoint guards persist under this retiming. The construction uses retimed forward histories, a common horizontal return, one marked Berger clock and coherent access to the continuous gate path and its purifier. The separate two-labeled-clock obstruction concerns the forward histories before this retiming.

## Two labeled clocks at the original forward duration {#ou-s-arc-fixed-duration-dual-clock}

**MODEL / ARGUED.** Let $s$ be planar arclength on the S arm and use the laboratory time $t=3as$. Let $f(s)$ be planar arclength on the outer arm. At $b^2/a^2=3$ write $C=\sin^2s/(1+\cos^2s)$, $B=1-C^2$, $H=(1+C)^2/4$, and let $\sigma$ be the side sign. For S fiber rate $w$, the two normalized readings are $U=H+3w^2$ and $V=H+w^2+2A^2$, with $A=Cw+\sigma B/2$. The outer readings are $U_O=1/4+3w_O^2$ and $V_O=3/4+w_O^2$. Since $3V_O-U_O=2$, one can solve $U=f'^2U_O$ and $V=f'^2 V_O$ by taking

$$
R=f'=\sqrt{H+3A^2},\qquad W=\sqrt{H/4+w^2-A^2/4},\qquad w_O(f(s))=-W/R.
$$

The terminal arclength and signed endpoint conditions are $\int_0^\pi R\,ds=\pi$ and $\int_0^\pi(W+w)\,ds=\pi/2$. Use $w=\sin s(\eta+\xi\cos s)$. On the first half write $p=\sin s$, $q=\cos s$, and evaluate the two halves with $k_\sigma=\eta+\sigma\xi q$. Then

$$
W_\sigma=p\sqrt{\frac{(1+C)^3(2-C)}{32}+\left(1-\frac{C^2}{4}\right)k_\sigma^2-\frac{\sigma pB}{4(1+q^2)}k_\sigma}.
$$

The constant term is at least $1/16$, the quadratic coefficient is at least $3/4$, and the linear coefficient has magnitude at most $1/4$. Completing the square bounds the radicand below by $1/24$. This gives fiber rest at both endpoints and continuous rates at the seam. Outward quadrature of the two normalized residuals and their derivatives on 8192 half-arc panels verifies a contraction in the box of radius $0.004$ around $(0.2785054594795,-0.2430655541703)$. The derivative norm is below $0.087$ and center displacement below $0.0008$. Thus the two endpoint integrals hold exactly. The laboratory squared spatial speeds are $U/9$ and $V/9$. The verified parameter box gives $|w|<0.53$ and $|A|<1.03$, so both speeds are strictly subluminal. The two labeled proper-time histories agree across the arms throughout the original forward duration, with both signed endpoints and auxiliary left transports matched.

## Both clocks on the serial four-step splice {#ou-s-arc-dual-clock-four-step-budget}

**MODEL / ARGUED.** For a body-diagonal first letter from the identity, write $q=z_1+z_2j$ with $z_1=\cos\eta\,e^{i\phi}$ and $z_2=\sin\eta\,e^{i\psi}$. At the signed endpoint $\eta=\pi/4$ and $\phi=\pm\pi/4$ modulo $2\pi$. The two Berger anisotropies use the squares of $\cos^2\eta\,\phi'\pm\sin^2\eta\,\psi'$. Taking their average and adding the round speed shows that the maximum spatial speed, divided by $a$, is at least $\sqrt{\eta'^2+k(\eta)^2\phi'^2}$ with $k(\eta)^2=\cos^2\eta(1+2\cos^2\eta)$.

If this path had maximum-speed length below $5\pi a/12$, its largest $\eta$ would satisfy $\pi/4\le M<\pi/3$, because the radial variation is at least $2M-\pi/4$. The angle $\phi$ then lifts continuously. For any $0<m<k(M)$ the normalized speed has lower bound $m|\phi'|+g(\eta)|\eta'|$ with $g(\eta)=\sqrt{1-m^2/k(\eta)^2}$. Its integral is at least $m\pi/4+\int_0^{\pi/4}g+2\int_{\pi/4}^M g$. Partition the possible $M/\pi$ into 48 bins from $1/4$ to $1/3$. In each bin choose $m$ below $k$ at the upper endpoint. Right-endpoint sums bound the two integrals from below, using the bin's lower endpoint for the final integral. The interval replay gives a lower bound exceeding $1.3219$ in every bin. Consequently each address-7 leg and its reverse cost at least $5\pi a/12$ when both clocks must be timelike.

The outer forward arm costs at least $\sqrt3\pi a/2$ from $V_O\ge3/4$. The common return costs at least $\pi a/2$ by round distance. The four serial legs then require a total duration greater than $a\pi(3\sqrt3+13)/6>3\pi a$. This addresses the serial two-return program at fixed total duration. The asynchronous forward match and the one-clock serial match use the timing budgets proved above.

## One guarded return on each arm {#ou-s-arc-one-return-dual-clock}

**MODEL / ARGUED.** Use the same address-7 overlap $M=ADB^*$ and the phase-insertion construction. Select real rotations $X_1,X_2,X_3$ with $\operatorname{tr}(DX_j)=1/2$ and $\operatorname{tr}(DP_jX_j)=0$, this time taking the global coordinate projections in order $e_3,e_2,e_1$. Require also $\operatorname{tr}(D X_1 X_2 X_3)=1/2$. Outward interval arithmetic encloses $D$ by singular-value sign changes and solves these seven real equations in the Cayley chart. In the box of radius $3\cdot10^{-5}$ the preconditioned map has derivative norm below $0.049$ and displacement below $3.31\cdot10^{-6}$. Set $X_4=(X_1 X_2 X_3)^*$. Then $X_4$ satisfies the same real trace guard.

Insert the phase $z$ on the three prefix projections as above. The product of the four prepared factors is now $X'_1X'_2X'_3X_4=zI$. Choose the transposed purifiers $A X'_1X'_2 A^*$ on the S arm and $A X_4^* X_3'^* A^*$ on the outer arm. The first equals $z$ times the second. Each product $A X Y A^*$ uses one return. The physical updates on $g,g^\dagger$ are the transposes of $B Y A^*$ and $A X B^*$, in that order. The real trace guard is preserved under adjoint. Thus both arms use the same two native letters with both literal overlaps $1/2$ and coincident signed carrier endpoints. The comparison phase in the order outer, S is $z$. Using the supplied controlled spectral unitary in the rank-one insertions gives the relative operator $Z$. Its fiberwise guard compression is $(1/2)I$. Since $Z$ commutes with every controlled factor, both crossed actual adjoints keep the guards for coherent spectral input.

For the matched forward clocks, $|w|<53/100$ and $|A|=|Cw+\sigma(1-C^2)/2|\le(1+w^2)/2$. Both normalized squared spatial speeds are below $(29/20)^2$. The common horizontal return has length $\pi a/2$ in both metrics. Each native leg can now follow the signed round body-diagonal arc, with length $(\pi/3)\sqrt{5/3}\,a$ in both metrics. The sum of the integrals of the maximum clock speed over the assembled segments is strictly below $(169/60)\pi a<3\pi a$. Reparameterize by constant speed in that maximum over the original total duration. This keeps the two labeled proper-time histories equal across the two arms and strictly timelike, with a common carrier, equal signed endpoints and exact native return. The forward clock histories use the new timing. The RH Landau phase uses the same supplied coherent spectral operation and height normalization.
