# Rotation costs for frames and bilateral spinors

## The length needed for a closed error to rotate the frame {#ou-closed-error-exact-holonomy}

`ARGUED` Consider the continuous rotation model for transported gate errors. Let $u(t)$ be the laboratory angular perturbation and $R'(t)=[u(t)]_\times R(t)$, with $R(0)=I$. Impose first-order cancellation $\int_0^1 u(t)\,dt=0$. Write $L=\int_0^1|u(t)|\,dt$ for the accumulated angle. For any prescribed terminal principal angle $0<\phi\le\pi$, the least possible $L$ is

$$
L_{\min}(\phi)=\sqrt{\phi(4\pi+\phi)}.
$$

Reparameterize by arc length so that minimizing $L$ is equivalent to minimizing the energy $\frac12\int_0^1|u|^2\,dt$. A bounded-energy sequence has weakly convergent controls and uniformly convergent rotations along a subsequence. Its integral equation and endpoint constraints pass to the limit. For a nonidentity terminal rotation, the derivatives of the joint constraints $\int u=0$ and $R(1)$ are onto. Otherwise a nonzero endpoint multiplier would give a constant vector of the form $R(t)R(1)^{-1}b$. Then $u(t)$ lies on its fixed axis and the zero integral forces $R(1)=I$.

The energy multiplier therefore has the form $u=p+R(t)w$ for constant $p,w$. Differentiating gives $u'=p\times u$. A nontrivial closed control must lie perpendicular to $p$ and complete $k$ revolutions, with $|p|=2\pi k$ and $k\ge1$. In this case

$$
R(t)=\exp(t[p]_\times)\exp(t[u(0)-p]_\times).
$$

Its terminal rotation has unfolded angle $\sqrt{L^2+4\pi^2k^2}$. To have principal angle $\phi$, the smallest unfolded angle exceeding $2\pi k$ is $2\pi k+\phi$. Minimizing over $k$ gives the bound and a one-revolution control attains it. Conjugating the solution sets the prescribed axis. This argument also bounds every piecewise constant gate-error control. The small-budget maximum angle has leading coefficient $1/(4\pi)$ in $L^2$.

The signed spinor equation $Q'=uQ/2$ has the same constraint derivative argument and rotating minimizers, now with $Q(1)=(-1)^k\exp((u(0)-p)/2)$. For signed angle $\psi=2\arccos\operatorname{Re}Q(1)\in(0,2\pi]$, the minimum length is $\sqrt{\psi(4\pi+\psi)}$. In particular, $Q(1)=-1$ first becomes possible at $L=2\pi\sqrt3$. The two signs yield identical Hopf readings on every axis, while the signed spinor comparison distinguishes them. [The native gate error model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)

For a regular polygon of $m\ge3$ equal perturbations and total length $L$, put $A=\exp(p/(2m))$ and $B=\exp(u(0)/(2m))$, where $|p|=2\pi$. The signed product telescopes to $A^m(A^{-1}B)^m$. Perpendicular axes give $\operatorname{Re}(A^{-1}B)=\cos(\pi/m)\cos(L/(2m))$. At fixed $L$, write $S=\sqrt{4\pi^2+L^2}$. The unfolded angle, measured from the full turn, is

$$
2m\arccos\!\left(\cos(\pi/m)\cos(L/(2m))\right)-2\pi
=S-2\pi-\frac{\pi^2L^2}{6Sm^2}+O_L(m^{-4}).
$$

The signed and projective principal angles use their respective branches. The correction describes the convergence of this polygon family. [Independent review and quaternion replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298475679)

## Closed errors on both sides of a spinor {#ou-bilateral-closed-error-length}

`ARGUED` Let $H(x)=Q_LxQ_R^{-1}$ be a signed bilateral action on the unit quaternions. In the continuous error model let $\dot Q_L=uQ_L/2$ and $\dot Q_R=vQ_R/2$ start at one, with $\int u=\int v=0$ separately. The angular velocity of $H$ is $(L_u-R_v)/2$, where $L_u,R_v$ act by multiplication. The left and right skew matrices are Frobenius-orthogonal since $\operatorname{tr}(L_uR_v)=4\operatorname{Re}(u)\operatorname{Re}(v)=0$. Their norms before dividing by two are $2|u|$ and $2|v|$. The Frobenius length of an allowed control is therefore $\int\sqrt{|u|^2+|v|^2}$.

For a prescribed signed lift let $\psi_L,\psi_R\in[0,2\pi]$ be the angles $2\arccos\operatorname{Re}Q_L,2\arccos\operatorname{Re}Q_R$, and put $f(x)=x(4\pi+x)$. The one-side closed-error law gives cost $\sqrt{f(\psi)}$. The integral triangle inequality makes the bilateral cost at least $\sqrt{f(\psi_L)+f(\psi_R)}$. Running the two one-side minimizers at constant speeds over the same interval attains it. For a signed $\mathrm{SO}(4)$ action minimize over the two simultaneous-sign lifts, which gives

$$
\min\big\{f(\psi_L)+f(\psi_R),\ f(2\pi-\psi_L)+f(2\pi-\psi_R)\big\}
$$

as the squared cost. The two entries differ by $12\pi(\psi_L+\psi_R-2\pi)$. A report recovering both projective factors allows independent sign changes and instead uses the two principal angles $\min(\psi_i,2\pi-\psi_i)$. For any such report, the two opposite signed actions have common Frobenius budget at least $\pi\sqrt5$. One action has a lift with both angles at most $\pi$, and the other must use an angle at least $\pi$ in one factor. The actions with lifts $(i,1)$ and $(-i,1)$ attain the bound. For the projective identity, reaching the signed action $-I$ costs $2\pi\sqrt3$. Prescribing the double lift $(-1,-1)$ costs $2\pi\sqrt6$ and returns to $I$ in $\mathrm{SO}(4)$.

Using the operator norm, independent conjugations align the two axes. The two orthogonal planes then rotate at rates $||u|-|v||/2$ and $(|u|+|v|)/2$ in magnitude. The minimum cost of the signed lift is $[\sqrt{f(\psi_L)}+\sqrt{f(\psi_R)}]/2$. The corresponding three sign thresholds are $\pi\sqrt5/2$, $\pi\sqrt3$, and $2\pi\sqrt3$. These costs use independently controllable angular errors and the observation contract that recovers both projective factors. [Trace, norm, and sign checks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299639771)

## Evaluating the order-three response widths {#ou-native-c3-width-evaluation}

`ARGUED` In the diagonal-axis normalizer frame put $d=(i+j+k)/\sqrt3$, $p=e^{dt}$ and $\xi=pd$. The trace-accurate width $W(p)$ is even and $\pi/3$-periodic. On $0\le t\le\pi/6$ it is
$$
W(p)=\frac{\sqrt3}{2}+\frac49\left[\cos t\cos(3t-\pi/6)-\frac{\sqrt3}{2}\right]_+ .
$$
The positive part is nonzero precisely for $0<t<t_*$ in this interval, where $t_*=\arctan(u_*/\sqrt3)$ and $u_*$ is the unique positive zero of $u^3+u^2+15u-9$. In particular $W(p)=(4+7\sqrt3)/18$ at $t=\pi/12$. [Remote-weight variational formula and projection sets](appendix-g-fixed-loop-phase-production.md#ou-native-c3-sharp-remote-weight)

To prove the formula write the projected complex values as the six aligned roots, the once-aligned values $\mathrm i\mu_6/\sqrt3$, and $\mu_6(1+2e^{-2\mathrm it}\mu_3)/3$. Conjugation or translation of $t$ by $\pi/3$ permutes the sets up to conjugation, preserving the range of $\operatorname{Im}(z^2)/2$. The six aligned values give extrema $\pm\sqrt3/4$. On the fundamental interval, the once-aligned set and the two nonidentity $\mu_3$ rotations in the last set have moment magnitude at most $1/6$, $7/18$ and $1/6$, respectively. This uses $|\operatorname{Im}(z^2)|/2\le|z|^2/2$ and the cosine of each corresponding rotation interval.

For the remaining coset, put $A=(1+4\cos 2t+4\cos4t)/9$ and $B=4(\sin2t+\sin4t)/9$. Squaring its base value gives $A-\mathrm iB$. On the interval $1/9\le A\le1$ and $0\le B<\sqrt3/2$. The three distinct moments are $-B/2$, $(\sqrt3 A+B)/4$ and $(-\sqrt3 A+B)/4$. The minimum stays $-\sqrt3/4$, and the middle expression competes for the maximum. The product-to-sum identity gives the stated positive part. For $z=\tan t>0$ its argument has the sign of $3-z^2-\sqrt3 z(5+z^2)$. Substitution $u=\sqrt3 z$ gives the strictly decreasing sign polynomial $9-15u-u^2-u^3$. Evaluation at $t=\pi/12$ gives the displayed width.

### The unrestricted width at the compatible off-waist mount

`ARGUED / CERT` For the physical example $p=i e^{d\pi/12}$, the pure-left native factor $i$ preserves the width problem, so compute in the frame $p=e^{d\pi/12}$. Write tangent disk coordinates $(x,y)$ in the orthonormal basis $(i-j)/\sqrt2,(i+j-2k)/\sqrt6$. The maximum unrestricted width is the maximum over $x^2+y^2\le2$ of the single quadratic
$$
Q(x,y)=c+\frac{U x+V y+4\sqrt3\,xy+2y^2}{9},
\qquad c=\frac{-2+3\sqrt3}{18},\quad U=3+2\sqrt3,\quad V=2+3\sqrt3 .
$$
The finite reduction is exact. The native response polynomials give $48$ distinct quadratics in $\mathbb Q(\sqrt3)[x,y]$. Six of their $2304$ ordered differences are orthogonally equivalent to $Q$. One can check equivalence by the constant, the two eigenvalue invariants of the quadratic matrix, the squared norm of the linear term and its quadratic moment against that matrix. The eigenvalues of the winning matrix are distinct. These invariants determine the absolute components of the linear term along both eigenvectors. Each remaining difference $F$ has a strict rational upper bound $56300/20736$ on the disk. For each, the certificate gives a rational $\lambda\ge0$ making the augmented matrix for $56300/20736 - F-\lambda(2-x^2-y^2)$ positive definite. Sylvester's criterion is checked in $\mathbb Q(\sqrt3)$.

Let $H=\begin{pmatrix}0&2\sqrt3\\2\sqrt3&2\end{pmatrix}$ and $\ell=(U,V)^{\mathsf T}$. For $w>1+\sqrt{13}$, completing the square gives the upper width $c+2w/9+\ell^\mathsf T(wI-H)^{-1}\ell/36$. Equality holds at $(x,y)^\mathsf T=(wI-H)^{-1}\ell/2$ if its squared norm is two. The squared norm decreases strictly from infinity to zero on this interval, since $\ell$ has nonzero component on the eigenvector of the largest eigenvalue. Thus the exact width $W_*$ uses the unique $w>1+\sqrt{13}$ satisfying
$$
8(w^2-2w-12)^2
-\bigl((w-2)U+2\sqrt3V\bigr)^2
-\bigl(2\sqrt3U+wV\bigr)^2=0 .
$$
The certificate gives $2.717104903<W_*<2.717104904$ by a rational feasible point and a rational quadratic upper certificate. Dividing the sharp remote-weight coefficients gives
$$
\frac{\text{principal-ray coefficient}}{\text{trace-accurate coefficient}}
=\frac{4+7\sqrt3}{18W_*}\approx0.329688241.
$$
These coefficients use the same axial second-order profile, which was obtained directly from the two balanced geometric paths.

### A boundary formula at any diagonal-axis mount

For any $t$, every unrestricted maximum is on the radius-$\sqrt2$ circle. Put $S=(p\xi^\mathsf T+\xi p^\mathsf T)/2$. A paired response on $p+E$ is the form of $T=g^\mathsf TSg-h^\mathsf TSh$ on $p+x$, and $\|T\|\le1$. Write its blocks on $\mathbb Rp\oplus E$ as $(c,b^\mathsf T;b,A)$, so the form is $c+2b\cdot x+x^\mathsf TAx$. At an interior stationary point $Ax=-b$ put $\mu=b\cdot x=-x^\mathsf TAx$ and $r=\|x\|$. The value is $c+\mu\le1$ if $\mu\le0$. If $\mu>0$, compress $I-T\succeq0$ to $p,x$ to get $\mu^2\le(1-c)(r^2+\mu)$. Since $\mu\le r^2$, the value is at most $1+r^2\mu/(r^2+\mu)\le1+r^2/2<2$ in the interior.

On the boundary use $p+x=(1+i-j)p$. The two pure-left words $(-1+i-j\pm k)/2$ give responses $\mp 3\sqrt3/4$, independently of $t$. Their difference gives the uniform lower bound $3\sqrt3/2>2$. For a uniform upper bound let $v_\pm=(p\pm\xi)/\sqrt2$. The paired form is bounded above as an operator by $(P_{g^{-1}v_+}+P_{h^{-1}v_-})/2$, with $P_v=vv^\mathsf T$. Now $v_+=e^{d(t+\pi/4)}$ and $v_-=-v_+d$. The complex projection set at $t+\pi/4$ gives $|v_-\cdot g v_+|\le(4+\sqrt3)/6$ for every $g$. The maximum eigenvalue of the projector sum is $1+|v_-\cdot h g^{-1}v_+|$. Since $\|p+x\|^2\le3$, the unrestricted width is at most $(10+\sqrt3)/4$.

For exact evaluation at a given mount, the boundary turns each paired response into $A_0+B_0\cos\theta+C_0\sin\theta+D_0\cos2\theta+E_0\sin2\theta$. Its stationary angles away from $\pi$ are given by the real roots of
$$
-2B_0u(1+u^2)+C_0(1-u^4)-8D_0u(1-u^2)
+2E_0(1-6u^2+u^4)=0,\qquad u=\tan(\theta/2).
$$
Check $\pi$ separately and use any point for a constant response. The six signed stabilizer elements $\pm H$ fix the response under left multiplication of a word, so there are at most $48$ distinct response forms for every $t$. The unrestricted width is the largest of the resulting finite candidate values. Quaternion conjugation reverses $t$ and the sign of the response, and native left multiplication by $e^{d\pi/3}$ preserves the problem while translating $t$ by $\pi/3$. Thus the same fundamental interval applies to both widths.

### The global maximum over diagonal-axis mounts

`ARGUED / CERT` The unrestricted width has its unique maximum on the fundamental interval at $t=\pi/6$. In the radius-$\sqrt2$ disk, one attaining ordered difference at that mount is orthogonally equivalent to
$$
Q_0(x,y)=\frac{\sqrt3}{6}+\frac{2\sqrt2}{3}y+\frac{-\sqrt3 x^2-2xy+\sqrt3 y^2}{3}.
$$
The exact global width is
$$
\frac{\sqrt3}{6}+2w+\frac{2(w+\sqrt3/3)}{9(w^2-4/9)},\qquad
(w^2-4/9)^2-\frac{(w+\sqrt3/3)^2+1/9}{9}=0,\quad w>2/3.
$$
This is the unique admissible root by the same secular norm equation. The eigenvalues of the quadratic matrix are $\pm2/3$, and the linear term has nonzero component on its top eigenvector. The width lies in $(2.9189013,2.91890133)$.

The two words of one attaining pair are $[(1+i-j+k)/2,1]$ and $[(1+i+j+k)/2,j]$, where $[a,b]$ means left multiplication by $a$ and right multiplication by $\bar b$. In a fixed absolute tangent basis, at $t=\pi/6+z$ this response has the constant of $Q_0$, its linear part multiplied by $\cos z$, and its quadratic part multiplied by $\cos(2z)$. This follows by Hamilton multiplication and is checked by the invariants below. For maximizing, change $(x,y)$ to $(-x,-y)$ if necessary so the linear term is nonnegative. If the quadratic term is nonnegative, both factors are at most one, and a nonzero $z$ strictly lowers the value at any point attaining the endpoint maximum. If the quadratic term is negative, the value is at most $\sqrt3/6+4/3$, below the endpoint maximum. This proves strict maximality for the branch throughout the fundamental interval.

The exact certificate selects $48$ representatives at $u=1/2$, where $u=\sqrt3\tan t$. The signed order-three stabilizer along the axis gives at most $48$ cosets under left multiplication throughout this family, so one representative of each distinct form at that parameter covers all forms at every parameter. Each response coefficient is a polynomial of degree at most four in $u$ divided by a constant times $(3+u^2)^2$. The six ordered differences with the winning invariants at $u=1$ have the same invariants as the stated word pair throughout $[0,1]$. To check this, clear the denominators of the invariants and test thirteen distinct rational parameters. Their numerators have degree at most twelve. The same check certifies the scaling by $\cos z$ and $\cos(2z)$ because $\cos(2z)=(3-u^2+6u)/(2(3+u^2))$ and $\cos^2 z=(1+\cos(2z))/2$. Distinct eigenvalues give disk equivalence from the five invariants.

For the other $2298$ differences the certificate covers $[0,1]$ by ten closed rational subintervals. At each endpoint it bounds every difference by a rational quadratic certificate of the same type used above. To extend between endpoints at distance $h$, add $42h^2/8$ to the larger endpoint bound. Indeed for fixed disk coordinates use $p+x=(1+v)e^{dt}$ with $v\perp d$ imaginary and $\|v\|\le\sqrt2$. Each derivative of $p,\xi$ in $t$ has norm one and each derivative of the input has norm at most $\sqrt3$. Product differentiation then bounds first and second $t$ derivatives of each paired response by $24$ and $96$. The change $t=\arctan(u/\sqrt3)$ gives a second $u$ derivative bound of $42$. Linear interpolation now gives the certified uniform upper bound $2.9189$ for all other pairs. A rational feasible point for a winning form exceeds $2.9189013$. This separates the six attaining pairs from all others on the entire interval.

## The terminal transport of short off-waist routes {#ou-actual-balanced-terminal-algebraicity}

`ARGUED` Fix a regular base off the waist and take a sufficiently short route on its side of the waist. Suppose every vertex has an algebraic Gauss normal and the endpoint frames are algebraic. For two nonmeridional legs, the full terminal transport has a transcendental matrix entry if the two angular directions at the join are independent. A three-leg version holds when the three transported angular-section normals stay pairwise nonparallel with a positive limiting angle between their lines as the route shrinks. Both cases apply to the balanced one- and two-join routes under the algebraic vertex hypothesis. The obstruction concerns the common terminal frame map, even when only that map is required of a finite algebraic gate word.

The [single-leg argument](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-oblique-geodesic-transcendence) works in a convex neighborhood of any regular point on one side of the waist. Choose a short angular coordinate increasing along the leg. Reflection in the plane of its endpoint angular directions fixes the leg by uniqueness. In this section the metric is $b^2d\lambda^2+R(\lambda)^2d\varphi^2$, where $b=1/\sqrt2$ and $R(\lambda)=b\cos\lambda-1/2$. Its positive Clairaut momentum satisfies $p\le R(\lambda)<b-1/2$ along the leg. If $p$ were algebraic, the same elliptic curve, algebraic Abel endpoints and four residues $\pm\sqrt2$ in the single-leg argument would apply. Algebraic Gauss normals give algebraic $\sin\lambda$, $\cos\lambda$ and $e^{i\Phi}$, where $\Phi$ is the short angular separation. The analytic subgroup argument therefore rules out algebraic $p$. The correction from the normal-minor leg fixes the ambient perpendicular to the angular section and rotates the other two tangent directions by the signed difference of the two integrals of $\sin\lambda\,d\varphi$. Its normal-minor part is algebraic. In the inverse formula for $p^2$, the denominator is $(R_0-R_1)^2+2R_0R_1(1-\cos A_P)$. On one side of the waist, $A_P=\int_P\sin\lambda\,d\varphi$ has a strict sign and $|A_P|<\pi$ on the short leg. The denominator is positive even at equal latitudes. Algebraic correction would give algebraic $\cos A_P$ and then algebraic $p^2$. Thus each of these corrections has a nonalgebraic signed lift.

At either endpoint, the angular unit tangent $E_\varphi$ to the section is algebraic, as it is determined by the two angular endpoint directions. For the physical unit tangent $V$, the identity $p=R\langle V,E_\varphi\rangle$ implies that the tangent ray has no algebraic representative. The Hopf map $q\mapsto qi\bar q$ is polynomial in quaternion coordinates. Preparing this actual tangent as a Hopf direction therefore requires an ingredient beyond finite algebraic quaternion operations on an algebraic seed.

At algebraic vertices one can choose algebraic oriented orthonormal intermediate frames by orthonormalizing algebraic tangent vectors. For leg $j$, write its physical transport $P_j=M_j C_j$ with $M_j$ the algebraic normal-minor transport and $C_j$ the rotation at the start of that leg. Both its normal-minor and physical paths preserve the same unit perpendicular to their angular section. This perpendicular is algebraic, obtained by normalizing the cross product of the two angular endpoint directions. Put $S_j=M_j\cdots M_1$ and $S_0=1$. The terminal map after removing the algebraic product $S_k$ is

$$
 S_k^{-1}P_k\cdots P_1
 = (S_{k-1}^{-1}C_k S_{k-1})\cdots C_1.
$$

Each displayed correction now acts in the initial frame about an algebraic unit axis. An algebraic terminal map would give an algebraic signed quaternion for this product, since the spin covering has finite algebraic fibres.

For two factors $a+bu$ and $c+dv$ with nonparallel pure unit axes $u,v$, the real quaternions $1,u,v,uv$ form a basis. Their coefficients in the product are $ac,bc,ad,bd$. Algebraicity of the basis and of the product gives algebraicity of these four scalars. For example $a^2=(ac)^2+(ad)^2$ and $c^2=(ac)^2+(bc)^2$ by unit normalization. The corresponding sums for $b^2,d^2$ recover algebraicity of both factors. At a two-leg join the first perpendicular is carried unchanged by $M_1$. The two axes carried to the initial frame are thus nonparallel exactly when the two angular directions at the join are independent.

For three factors write the product as $Q=q_1q_2q_3$ in its multiplication order and denote the unit axes by $u_1,u_2,u_3$. Write $\operatorname{Ad}_q v=qv\bar q$. The observable $u_1\cdot\operatorname{Ad}_Q u_3$ equals $u_1\cdot\operatorname{Ad}_{q_2} u_3$. By the axis-angle formula the latter is

$$
 (u_1\cdot u_2)(u_2\cdot u_3)
 + (u_{1,\perp}\cdot u_{3,\perp})\cos\theta_2
 + \bigl(u_{1,\perp}\cdot(u_2\times u_{3,\perp})\bigr)\sin\theta_2,
$$

where $\perp$ means projection perpendicular to $u_2$ and $\theta_2$ is the rotation angle of $q_2$. When both projected outer axes are nonzero, the cosine and sine coefficients cannot both vanish. An algebraic value of the observable then puts $(\cos\theta_2,\sin\theta_2)$ on an algebraic line meeting the unit circle in at most two points. Both coordinates are algebraic, as are the squared half-angle coordinates of $q_2$ and hence $q_2$. If $u_1$ and $\operatorname{Ad}_{q_2}u_3$ are nonparallel, apply the two-factor argument to $Qq_2^{-1}=q_1(q_2q_3q_2^{-1})$ to recover the outer factors as well. For shrinking legs the correction rotations tend to the identity, so pairwise nonparallel limiting axis lines ensure all these conditions.

In the [balanced construction](appendix-g-calibrated-path-noise.md#ou-actual-balanced-one-two-match), let $U$ be the meridian, $h=(e_1+e_3)/\sqrt2$, $k=(e_1-e_3)/\sqrt2$, and $n=e_1\times e_3$. The mounting has $U\cdot h=0$ and $(U\cdot k)(U\cdot n)\ne0$. With $P$ the orthogonal projection to $U^\perp$, both $Pk$ and $Pn$ are nonzero along the same line perpendicular to $h$. The projected outer directions $(h+Pk)/\sqrt2$ and $(h-Pk)/\sqrt2$, and the projected middle direction $-Pn$, are consequently pairwise nonparallel. The two-leg directions tend to the same outer pair. Angular-section normals are the quarter-turns of these projections in the angular tangent plane. Normal-minor transport tends to the identity in smooth local frames, including across the shrinking positive middle leg. This proves the hypotheses for both routes at sufficiently small positive length.

If either route has algebraic normals at every vertex, then in algebraic endpoint frames their shared open terminal transport has a transcendental entry. The same holds after a common algebraic normal-minor return. If the two-leg route has algebraic normals at all three vertices, its loop closed with the common *physical* radial return also has a transcendental entry. For this last claim, apply the three-factor argument directly. The return has limiting direction $-h$, so its angular projection is $-h$ and is nonparallel to either projected outer direction. The closed-loop conclusion then transfers to the matched route by equality of transport.

The obstruction can be read with scalar probes. For two factors $Q=q_1q_2$, let $x$ be a nonzero algebraic input vector. If $x$ is not along $u_2$, the reading $u_1\cdot\operatorname{Ad}_Q x$ gives the same nonconstant line equation for the angle of $q_2$ as above, with $x$ in place of $u_3$. Its value is transcendental. If $x$ is along $u_2$, the second factor fixes it and $u_2\cdot\operatorname{Ad}_Q x$ gives a nonconstant affine function of the cosine of the first angle, with algebraic coefficients. An algebraic cosine would make the first factor algebraic. Thus every nonzero algebraic input yields a transported vector with a transcendental coordinate. For three factors the single reading $u_1\cdot\operatorname{Ad}_Q u_3$ is already transcendental by the line equation for $q_2$. These probe axes refer to the initial frame after removing $S_k$. In the physical endpoint frame the output probe is carried by the algebraic map $S_k$.

Every finite word of algebraic bilateral quaternion gates has algebraic coefficients in algebraic frames. Under the stated vertex hypothesis this excludes exact reproduction of the shared full frame map by such a word, even though the two geometric routes have identical terminal transport and total reset clock.

### The error of replacing the legs by normal-minor transports

For either balanced route, let $S_k$ be the product of its normal-minor transports as above. Let $\lambda$ and $R$ refer to the base, and put $x^2=(U\cdot k)^2/2$ for the limiting squared meridional component of either outer leg, where $k=(e_1-e_3)/\sqrt2$. Set $y^2=1-x^2$. At total physical length $L$, the principal rotation angle of $S_k^{-1}P_k\cdots P_1$ is

$$
 \frac{\sqrt2\,|\sin\lambda|}{96R^3}
 \bigl(b\cos\lambda\,y^2-2Rx^2\bigr)L^3+O(L^4).
$$

This is an error relative to the product of normal-minor transports, which is algebraic at algebraic vertices. It is positive at cubic order for every mounting in the balanced construction.

For one leg of length $\ell$, use physical arclength and write $v=(\dot\lambda,\dot\varphi)$ at its start, with $x=b\dot\lambda$ and $y=R\dot\varphi>0$. The normal image has covariant acceleration $a=(\Gamma_{\mathrm{normal}}-\Gamma_{\mathrm{physical}})(v,v)$ in the round metric. The two nonzero Christoffel differences are $b\sin\lambda$ in the $\lambda,\varphi\varphi$ slot and $\sin\lambda/(2R\cos\lambda)$ in the $\varphi,\lambda\varphi$ slot and its symmetric partner. The round area form gives

$$
 \det(v,a)=\frac{\sin\lambda\,y}{R^3}\bigl(2Rx^2-b\cos\lambda\,y^2\bigr).
$$

In round normal coordinates at the start the image has expansion $sv+s^2a/2+O(s^3)$ for $0\le s\le\ell$. Its normal-minor return is radial. Integrating the oriented area gives $\ell^3\det(v,a)/12+O(\ell^4)$ for the rotation angle with sign. For example the planar area is half the integral of the determinant of position and velocity, whose leading integrand is $s^2\det(v,a)/2$. The round area density equals one at the origin and has only quadratic and higher corrections there.

Each outer leg has length $L/2+O(L^2)$ and its correction axis tends to the quarter-turn of its projected direction divided by $y$. The two limiting axes sum to $\sqrt2 Jh/y$, where $J$ is the oriented quarter-turn in $U^\perp$. A middle leg of length $O(L^3)$ contributes $O(L^9)$. Transporting the axes by the normal-minor prefix perturbs them by $O(L)$ in smooth local frames, and the logarithm of the product of the $O(L^3)$ rotations has the sum as its cubic term. This gives the stated coefficient. Its positivity follows from $x^2<1/2$, $y^2>1/2$, $2R<b\cos\lambda$ and $\sin\lambda\ne0$.

Both corrections have the same signed cubic rotation vector in the common starting frame. Since the physical terminal maps agree exactly, the products of normal-minor transports on the two routes differ by a rotation of angle $O(L^4)$.
