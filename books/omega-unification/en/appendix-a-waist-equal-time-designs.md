# Equal-Time Waist Designs

The two designs refine the intrinsic equal-length construction in the parent chapter. [Equal travel time along intrinsic geodesics](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

## Meridian and tilted middle-leg comparisons

### Can the route’s own tangents distinguish the two joins? {#ou-waist-developed-triple-handedness}

`MODEL / ARGUED` In the equal-time family with $X=1$ and $M=Y=1/10$, measure each forward unit tangent with the same Levi–Civita connection. Pull it back to the starting point $A$ by inverse parallel transport along the prefix already traversed. For two joins take the three forward legs $AB,BC,CD$. For one join take $AK,KD$ and the direct return $DA$ shared by the routes. Denote the columns by $U_1,U_2,U_3$ and choose the meridian, first latitudinal and second latitudinal directions as the positive orientation. A common rotation of the mount preserves the reading $V=\det(U_1,U_2,U_3)$. Even a reversal of frame preserves $|V|$.

With two joins the columns form an orthonormal frame at every sufficiently small scale and $V=1$. The isometry reversing the first latitudinal direction fixes a totally geodesic surface. Choose $B,C,D$ in this surface. The last two legs meet at a physical right angle at $C$, and the first leg reaches $B$ along the surface normal. The Gauss-overlap product condition follows from Gauss orthogonality in the surface and the reflection symmetry. The Jacobian rows of the two remaining orthogonality conditions in the free vertex coordinates are $-(M,Y)$ and $-(2M,K_aY)$, with latitudinal sectional curvature $K_a\ne2$ at the waist. Thus the symmetric construction is the unique local solution of the original equal-time equations. Parallel transport preserves the tangent plane and its normal. The zero-scale limit fixes the orientation of the three columns.

For one join and the direct return, the limiting triangle is planar while the actual closing tangent has a small out-of-plane component. Put $d=(M,-X,Y)$, $D_0=\|d\|$ and $S=X^2+Y^2$. The limiting lengths of the first and last legs are $a=(6+\sqrt{15})/10$ and $b=(6-\sqrt{15})/10$. Write $W=\pm b\sqrt{S-b^2}$ for the oriented determinant of the latitudinal endpoint and short-leg displacements, and $K_m$ for meridional sectional curvature. At scale $\eta$ the curvature term in the normal-coordinate expansion of the endpoint logarithm has coefficient $1/3$. Pulling the return tangent back along the prefix contributes a loop-area term with coefficient $1/2$. Their difference yields
$$
V=\frac{(K_a-K_m)M b W}{6aD_0}\,\eta^2+O(\eta^4).
$$
The two mirrors give coefficients $\pm0.01224468448\ldots$. If each unit tangent can independently carry the same angular error bound, the smallest bound allowing all three readings to lie in one plane is $\arcsin\min_{\|n\|=1}\max_j|n\cdot U_j|$. For two joins the exact threshold is $\arcsin(1/\sqrt3)$. For one join and the return it is approximately $0.00559583808\,\eta^2$ radians. Recovering the three labeled tangents requires more data than the two total clock readings. [Physical and Gauss right angles, curvature expansion and numerical transport on each leg](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348804214)

**Can probes along the path distinguish routes whose endpoint transports a material already matches?** Take a connection $\widetilde\nabla_XY=\nabla_XY+\tau X\times Y$ preserving the metric and the same affinely parametrized geodesics. In a Levi–Civita parallel frame its material contribution along a unit tangent $t$ is a rotation about $t$ through $-\int\tau\,ds$. Carry all three probes to the first join, where the first two are orthogonal unit vectors $e,f$. Write the third as $p e+h f+v(e\times f)$ for the original connection. Backward transport through the material adds a rotation about $f$ through the integrated angle $\varphi$ on the second leg. The volume becomes $v\cos\varphi-p\sin\varphi$, while the inner product of the second and third probes remains $h$. In the reflection-symmetric waist family above, the volume for two joins is $\cos\varphi_{BC}$. For one join and the return, $p\to-a/D_0, h\to-b/D_0, v\to0$. For any fixed material bounded in a common waist neighborhood, the two absolute volumes still tend to $1,0$, respectively, even when the material makes the endpoint return transports coincide.

Allow a different material at each scale with $\eta\sup|\tau|\le K$. In the first lobe the smallest limiting absolute volume for two joins is $\cos(MK)$, and the largest for one join is $(a/D_0)\sin(bK)$. The interiors of the controlled second legs can be tuned separately, so the first root at which the two values agree, $K_*=5.15774157\ldots$, gives the asymptotic budget for matching absolute volumes. Even at equal volume the second and third probes can have different inner products, since one set samples the last right-angle join and the other samples the angle between the final leg and the return. If both routes sample the same return tangent at the endpoint and carry it back along their respective complete prefixes, the asymptotic budget for matching all three probes by one rotation becomes $1.13590222\ldots$. The location of the probes determines the geometric quantities being compared. [Integrated material angles, shared reference and angular budgets](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350326426)

### Transverse separation with a meridian middle leg {#ou-body-equal-time-transverse-maximum}

`ARGUED` In the intrinsic equal-length family use first-order leg lengths $X,Y$ in the two angular directions and $M$ in the meridian direction. By symmetry exchange the angular directions so $0<Y<X$. Put $U=\sqrt{X^2+Y^2}$. In the tangent limit, the pure angular leg of the one-join family has length $0\le x\le U$ from the condition $|q|^2=d_{\rm ang}\cdot q$. The length sum is $x+\sqrt{M^2+U^2-x^2}$. Its stationary maximum lies at $x=\sqrt{(M^2+U^2)/2}$ when $M\le U$, yielding $\sqrt{2(M^2+U^2)}$. For $M>U$ it increases throughout the interval and reaches $M+U$ at $x=U$.

The endpoint $x=0$ gives the minimum $\sqrt{M^2+U^2}$, which is below the three-leg length $M+X+Y$. For $M>U$ the maximum $M+U$ is also below that length. For $M\le U$, subtracting the square of $M+X+Y$ from the squared maximum gives $(M-(\sqrt X-\sqrt Y)^2)(M-(\sqrt X+\sqrt Y)^2)$. The larger root lies above $U$, so an interior bracket exists exactly when $M<(\sqrt X-\sqrt Y)^2$. Any such strict choice gives an actual match at sufficiently small scale by lifting two interior settings on either side of the target with the one-join implicit-function construction.

Put $R=r_0$, $s=\sqrt{Y/X}$, $m=M/X$ and $k=2R^2$. The endpoint clock and leading transverse separation use the same scale. The clock is asymptotic to $\epsilon^2[M^2+(X^2+Y^2)/(2R^2)]$. The inverse-curvature analyzer has denominator $2\|L^{-1}d\|$, with $\|L^{-1}d\|^2=R^4M^2+R^2(X^2+Y^2)/2$. Using the fixed Cayley calibration $\tau\sim1/(8\gamma^2)$, the coefficient of $\gamma^{-2}$ in the separation is therefore
$$
C(s,m)=\frac{\sqrt2\,R\,m s^2}{8(1+s^4+km^2)^{3/2}} .
$$
It increases strictly with $m$ for $0<m<(1-s)^2$, since $1+s^4>2km^2$ there. The supremum over the meridian component is approached at $m=(1-s)^2$.

On this limiting boundary the derivative in $s$ has the sign of
$$
P(s)=1-2s+(s-2)s^4+k(1+s)(1-s)^4 .
$$
The polynomial is strictly decreasing on $[0,1]$. The derivative of $(s-2)s^4$ is $s^3(5s-8)$, and the derivative of $(1+s)(1-s)^4$ is $-(1-s)^3(3+5s)$. Thus the unique root gives the sharp supremum. The optimizing angular ratio is $Y/X=s_*^2$ and the limiting meridian ratio is $M/X=(1-s_*)^2$. Each coefficient uses a fixed strict design whose length-matching family is taken to small scale.

`CERT` Substituting the rational endpoints in $P$ with outward bounds on $k$ encloses the root by $0.46822469<s_*<0.46822470$. Evaluating $C$ on this interval gives $0.00209484<C(s_*,(1-s_*)^2)<0.00209486$. The replay uses integer square roots with denominator $2^{100}$ for the outward bounds.

### Can independently mounted instruments match both mirrors? {#ou-waist-mirror-radial-principal-angles}

`MODEL / ARGUED` Take $X=1$ and $M=Y=1/10$. Close both one-join mirrors and the two-join route along the same short geodesic. Measuring only their principal loop angles $\theta_+,\theta_-,\theta_2$ allows a separate mounting for each instrument. Add $\tau(u)V\times W$ to the metric connection, where $u$ is signed meridian arc length. Install one smooth odd radial material $\tau(u)=tu+bu^3+cu^5+O(u^7)$ throughout. Reflection in the meridian plane through the angular projections of the endpoints preserves length and both orthogonality conditions and exchanges the two local one-join solutions. Reflection reverses the cross product, giving $\theta_-(\tau)=\theta_+(-\tau)$. The two mirrors with the same installed material therefore require separate measurements.

Put $S=X^2+Y^2$, $L=X+M+Y$ and $x=(L-\sqrt{2(S+M^2)-L^2})/2$. Write $a=r_0^{-2}$ and $k=\sqrt2/r_0$ for the latitudinal and meridional sectional curvatures at the waist. On the limiting oriented area, the material adds a skew term about the meridian to the curvature operator. At geometric scale $\eta$, the constant term of the squared-angle difference $(\theta_\pm^2-\theta_2^2)/\eta^4$ is $M^2(S-x^2)(t_0^2-t^2)/4$, where
$$
t_0^2=\frac{a^2\{x^2(S-x^2)-X^2Y^2\}}{M^2(S-x^2)}-k^2.
$$
Both roots $t=\pm t_0$ are simple, with $t_0=43.00026331\ldots$. Fix either mirror and allow the slope of the linear material to vary with scale. The implicit function theorem gives a local branch on which its principal angle matches the two-join angle exactly.

For one fixed material to match all three angles at every sufficiently small scale, the sixth-order squared-angle terms force the cubic coefficients $b=2367.276915\ldots$ and $b=-1804.571736\ldots$ at the positive and negative roots, respectively. With these coefficients the mirror difference $(\theta_+^2-\theta_-^2)/\eta^8$ has nonzero limits in $(-.036369,-.036368)$ and $(.033873,.033875)$, respectively. In the segment-by-segment expansion of transport, the fifth-order material term cancels from the mirror difference. Higher coefficients cannot alter either limit. Two small equal-area rectangles give another check independent of mounting. The principal angles per unit area tend to $a$ in the waist and $\sqrt{k^2+t^2}$ in a meridian section, a difference of $20.22535513\ldots$ at either matching root. The actual zeros placed on the critical line by the [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) give a sequence of these shrinking scales via Cayley calibration. The fixed-material constraint and the second measurement both come from the stated probe model. [Expansion coefficients, shared return and geodesic replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347424802)

### A waist-equator construction with tilted outer legs {#ou-body-tilted-intrinsic-equal-time}

`ARGUED` The middle leg can lie on the waist equator. Take its endpoints $N_B,N_C$ on an equatorial great circle of the normal sphere and choose a unit imaginary vector $e$ perpendicular to their two-plane. Let $e_0$ be the unit real direction and choose orthogonal residuals
$$
P=\cos\theta\,e_0+\sin\theta\,e,\qquad
Q=-\sin\theta\,e_0+\cos\theta\,e.
$$
Use consecutive normal angles $A\epsilon,B\epsilon,C\epsilon$ and take $N_A=\cos(A\epsilon)N_B+\sin(A\epsilon)P$ and $N_D=\cos(C\epsilon)N_C+\sin(C\epsilon)Q$. For positive fixed $A,B,C$, all four vertices are regular at sufficiently small scale. The two outer intrinsic short geodesics lie in the meridian–angular sections with underlying imaginary planes $\operatorname{span}\{N_B,e\}$ and $\operatorname{span}\{N_C,e\}$. Each section is the fixed locus of reflection in that plane and is totally geodesic. Its tangent at the join is perpendicular to the middle equatorial geodesic. Thus both actual joins are right. The two local normal joins are right too, and $P\perp Q$ gives the full endpoint cosine product.

In the actual tangent-plane limit put $R=r_0$ and let $M,U$ be the magnitudes of the net meridian and angular displacements divided by $\epsilon$. Then
$$
\begin{aligned}
M&=|A\cos\theta+C\sin\theta|/\sqrt2,\\
U&=R\sqrt{B^2+(C\cos\theta-A\sin\theta)^2},\\
T&=\sqrt{A^2\cos^2\theta/2+R^2A^2\sin^2\theta}
   +RB+\sqrt{C^2\sin^2\theta/2+R^2C^2\cos^2\theta}.
\end{aligned}
$$
Here $T$ is the limiting three-leg intrinsic length sum divided by $\epsilon$.

`CERT` Choose $A=1$, $B=97/100$, $C=8/5$, $\cos\theta=12/13$, and $\sin\theta=5/13$. The rational interval replay gives $M>U>0$ and $\sqrt{M^2+U^2}<T<M+U$.

`ARGUED` The one-join family with angular leg length between zero and $U$ gives two interior settings whose limiting lengths bracket $T$. Its two right conditions lift by the same implicit function argument since the meridian displacement is nonzero, so it supplies an intrinsic right join with exactly the three-leg length at each sufficiently small scale. The common endpoint clock and common travel speed then give equal coordinate and proper durations.

The absolute determinant of the three first-order legs in the physical waist frame is $ABCR^2/\sqrt2$. The endpoint clock obeys $\tau\sim\epsilon^2(A^2+B^2+C^2)/2$, and the inverse-curvature analyzer has $\|L^{-1}d\|^2=R^4M^2+R^2U^2/2$. Thus at the same Cayley calibration the two-join separation has leading coefficient
$$
\frac{ABCR^2}{8\sqrt2(A^2+B^2+C^2)\sqrt{R^4M^2+R^2U^2/2}}
$$
on the $\gamma^{-2}$ scale.

`CERT` For the stated rational-angle choice the coefficient lies in $(0.02031667,0.02031669)$, above the meridian-middle-leg optimum.

`ARGUED` In this construction the coefficient simplifies to $ABC/[8(A^2+B^2+C^2)^{3/2}]$, since $2M^2+U^2/R^2=A^2+B^2+C^2$. For the general near-waist calculation write $v_1,v_2,v_3$ for the oriented first-order physical legs and $d=v_1+v_2+v_3$. Let $S$ be the shape operator in an orthonormal principal frame and put $n_i=Sv_i$ and $Q=\sum_i\|n_i\|^2$. The second-order expansion of the full endpoint normal cosine product gives $\|Sd\|^2=Q$, or $n_1\cdot n_2+n_2\cdot n_3+n_1\cdot n_3=0$.

The Gauss curvature operator on axes is $L=(\det S)S^{-1}$. The curvature-calibrated separation has leading magnitude $\epsilon^2|\det(v_1,v_2,v_3)|/(2\|L^{-1}d\|)$ by the area contraction with $d$. The identity $\|L^{-1}d\|=\|Sd\|/\det S$ cancels the determinant factor from $S$, and the calibrated endpoint clock satisfies $\tau\sim\epsilon^2 Q/2\sim1/(8\gamma^2)$. Thus the coefficient of $\gamma^{-2}$ is
$$
\frac{|\det(n_1,n_2,n_3)|}{8Q^{3/2}}
\le\frac{\|n_1\|\|n_2\|\|n_3\|}{8Q^{3/2}}
\le\frac{1}{24\sqrt3}.
$$
This bound uses Hadamard's inequality and arithmetic–geometric mean and applies with the full endpoint product alone. Equality requires mutually orthogonal normal legs of equal length.

For the equal-angle classification, impose both local normal right joins and the full endpoint product, together with both actual right joins. The two local conditions give $n_1\cdot n_2=n_2\cdot n_3=0$, and the endpoint identity then gives $n_1\cdot n_3=0$. Combining actual and normal orthogonality at each join forces the product of the two joined meridian components to vanish, since the two Gauss scales differ. A middle leg with nonzero meridian component therefore forces both outer legs into the angular plane. They are orthogonal there, so they span that plane and force the middle leg to be pure meridian. The remaining case has a pure angular middle leg. With equal normal angles and a meridian middle leg, the angular actual lengths are equal, and the preceding length threshold excludes a match.

For an angular middle leg and equal unit normal lengths, let $h=1/\sqrt2$ and $t=\sin(2\theta)$. The three-leg actual length and the two displacement magnitudes in the tangent limit become
$$
T(t)=R+\sqrt{h^2+R^2+\sqrt{4h^2R^2+(h^2-R^2)^2t^2}},\qquad
M(t)=h\sqrt{1+t},\qquad U(t)=R\sqrt{2-t}.
$$
For $0\le t\le1$ we have $M>U$. The largest one-join length is $M+U$.

`CERT` On each cell $[i/128,(i+1)/128]$ for $i=0,\dots,127$, use $T(i/128)$ for the lower bound and $M((i+1)/128)+U(i/128)$ for the upper bound. The rational square-root enclosures give $T-(M+U)>0.03$ throughout every cell. Run `python3 books/omega-unification/replay/waist-design-certificates.py` to reproduce the three interval calculations and the tilted length bracket.

`ARGUED` For a negative $t$ with $M>U$, the upper length $M(t)+U(t)$ is at most $M(-t)+U(-t)$, by the difference-of-square-roots formula and $h>R$. When $M\le U$ the upper length is at most $2\sqrt3 R<h+2R\le T$. This exhausts all orientations. The feasible limiting designs, with the sum of squared normal lengths fixed, form a closed subset of the compact set of lengths and orthogonal orientations. It excludes equal normal lengths, so its optimal leading coefficient is strictly below $1/(24\sqrt3)$.

### What can rotated one- and two-turn routes reveal about the waist clock rate? {#ou-clairaut-rotated-lapse-jets}

`ARGUED`. Take the equal-length Clairaut routes on the actual boundary, with azimuthal velocity signs $(+,+,-)$ and $(+,-,+)$ on the intervals separated by $u=-a,a$. Turn their common departure direction and azimuthal tangent to any unit tangent pair $(\omega_0,e)$ on $S^2$. Let the static lapse $n$ be smooth and use a fixed constant coordinate speed $v$ that is timelike throughout a neighborhood of the waist. Put $G(u,\omega)=\sqrt{n(u,\omega)^2/v^2-c^{-2}}$, the proper time per unit arclength. [The equal-length geodesic pair](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics)

The two azimuths agree before the first split. Their difference is $2\int_{-a}^{u}H(w)\,dw$ on $[-a,a]$ and $2\int_{u}^{b}H(w)\,dw$ on $[a,b]$. Since $f_0=f(0)$, $H=1/f_0+O(a^2)$, $b=3a+O(a^3)$, and $ds/du=\sqrt2+O(a^2)$, the rescaled azimuth gap $f_0(\varphi_1-\varphi_2)/a$ extended by zero differs uniformly by $O(a^2)$ from the triangular function
$$
W(x)=2(2-|x-1|)_+,\qquad x=u/a .
$$
In the integral for $\tau_1-\tau_2$, write the difference of the two $G$ values as the integral of its azimuthal derivative between the routes. To leading order this gives
$$
\tau_1-\tau_2=\frac{8\sqrt2}{f_0}\,\partial_eG(0,\omega_0)\,a^2+O(a^3).
$$
Here $\partial_e$ takes the derivative along the unit sphere. Its coefficient equals the angular derivative of $n$ multiplied by $\partial_n G>0$. Thus an arrival difference $o(a^2)$ in every rotated comparison forces a constant lapse on the waist.

More generally, assume that $\partial_u^jG(0,\omega)$ is independent of $\omega$ for each $j<k$. Inside the gap, the angular derivative of $G$ is $u^k\partial_e\partial_u^kG(0,\omega_0)/k!+O(a^{k+1})$. Multiplying by the gap and integrating against the common arclength element gives
$$
\tau_1-\tau_2
=\frac{\sqrt2\,a^{k+2}}{f_0 k!}\,M_k\,\partial_e\partial_u^kG(0,\omega_0)
+O(a^{k+3}),\qquad
M_k=\frac{2[3^{k+2}-2+(-1)^{k+2}]}{(k+1)(k+2)}>0.
$$
The moment $M_k=\int_{-1}^3x^k W(x)\,dx$ follows by writing $W$ as twice the convolution of the interval indicators of $[-1,1]$ and $[0,2]$. Exact equal arrival readings on any sequence $a\to0$ for each $(\omega_0,e)$ therefore force every meridian derivative of $G$ at the waist to be angularly constant. The same holds for $n=v\sqrt{G^2+c^{-2}}$. If $n(\cdot,\omega)$ is real analytic on a connected regular belt for each $\omega$, the equality of all meridian derivatives makes $n$ independent of $\omega$ on that belt. Conversely, an angularly independent lapse gives equal readings because the routes have the same $u(s)$.

### Do reflected comparisons also determine continuous clock rates? {#ou-clairaut-reflected-lapse-rigidity}

`ARGUED`. Let the lapse be continuous. Suppose $\tau_1=\tau_2$ at every sufficiently small scale and every rotation, also for the pair obtained by reflecting $u\mapsto-u$ and reversing both routes to travel with increasing $u$. The reflected comparison adds measurements on the other side of the waist. Together they force $n$ to depend only on $u$ on a neighborhood of the waist.

Fix an oriented angular great circle. For a nonzero positive integer $m$, write $g_m(u)$ for the $m$-th angular Fourier coefficient of $G(u,\omega)$ on that circle. Around the split, the route azimuths are $I+d_a(u)$ and $I-d_a(u)$, where $d_a(u)=\int_{-a}^uH_a$ for $-a\le u\le a$ and $d_a(u)=\int_u^{b(a)}H_a$ for $a\le u\le b(a)$. Here $H_a$ is the Clairaut integrand at scale $a$. The two routes agree before $-a$, and their common arclength factor is $\rho_a(u)=ds/du$. The $m$-th Fourier coefficient in the common rotation angle factors by $2i e^{imI}$, leaving
$$
\int_{-a}^{b(a)} K(a,u)g_m(u)\,du=0,\qquad
K(a,u)=\rho_a(u)\sin(m d_a(u)).
$$
The reflected pair gives the same equation with $g_m(-u)$ in place of $g_m(u)$. From their sum and difference, for each sign and $q(u)=g_m(u)\pm g_m(-u)$ on the positive side, we obtain
$$
\int_0^{a} [K(a,u)\pm K(a,-u)]q(u)\,du+
\int_a^{b(a)}K(a,u)q(u)\,du=0.
$$

Use $r=b(a)$ as parameter, with $a=\alpha(r)$. The defining integral for $b(a)$ has positive derivative in $b$ at $(a,b)=(0,0)$ and gives $b'(0)=3$. On a common small interval $0\le r\le R$, the functions $\alpha,\rho_\alpha,H_\alpha$ are smooth and $\alpha(r)\le\kappa r$ for some $\kappa<1$. The two kernels agree at the moving split because $K(a,-a)=0$, and the upper kernel vanishes at $u=r$. Thus the first derivative in $r$ has no boundary terms. On differentiating again, continuity of $q$ suffices because the first derivative has no boundary terms proportional to $q$. The coefficient of $q(r)$ is $m\rho_\alpha(r)H_\alpha(r)>0$. The split contributes a bounded multiple of $q(\alpha(r))$. The two differentiated integral kernels are bounded on their closed domains, giving
$$
|q(r)|\le C_m|q(\alpha(r))|+C_m\int_0^r|q(s)|\,ds.
$$
At $r=0$, $\alpha'(0)=1/3$. Write $B_0=m\rho_0(0)H_0(0)$. The two partial derivatives of the first kernel at the origin contribute $B_0/3$ apiece, so their signed sum is $2B_0/3$ or $0$. The second kernel has partial derivative $B_0$. After division by the coefficient of $q(r)$, the delay coefficient in the bound therefore tends to $1/9$ or $1/3$, respectively. For each fixed $m$ it is at most $1/2$ for small $r$. On such an interval the supremum of $|q|$ is bounded above by itself times $1/2+C_mr$, so $q$ vanishes near $0$. Once $q$ vanishes on $[0,r_0]$, the delayed term vanishes on $[0,\min(R,r_0/\kappa)]$, and the integral inequality forces vanishing there. Repetition gives $q=0$ on $[0,R]$ for every $m>0$. Each angular great circle then has only the constant Fourier coefficient. Any two angular directions lie on one such circle, so $G$ and $n$ depend only on $u$ throughout the belt.

### Can several great circles recover the first harmonic without an angular origin? {#ou-clairaut-five-circle-first-harmonic}

`ARGUED`. At one common timelike speed write the density on the whole angular sphere as $G_v(u,\omega)=A(u)+\mathbf p(u)\cdot\omega$, where $\mathbf p$ is a real-analytic vector profile on a regular waist belt. Take the original Clairaut pair, and for each angular great circle use the magnitude of the first Fourier coefficient of its arrival difference. Five fixed circles suffice to recover $\mathbf p$ up to a global sign from all sufficiently small scales. Four fixed circles can fail even if both the original and reflected route magnitudes are measured at every scale.

To calculate the reading, let $e_1,e_2$ be the oriented orthonormal axes in the circle plane, with unit normal $n$. In the angle $\varphi$ the first Fourier coefficient of $G_v$ is $\mathbf p(u)\cdot(e_1-i e_2)/2$. The route factor $2i e^{iI}$ gives squared arrival magnitude
$$
M_n(r)=|\mathbf V(r)|^2-(n\cdot \mathbf V(r))^2,\qquad
\mathbf V(r)=\int_{-a}^{r}\rho_a(u)\sin(d_a(u))\,\mathbf p(u)\,du .
$$
The radial kernel is identical for all circles. An unknown choice of angular origin on each circle can only rotate its complex coefficient, leaving this reading unchanged.

Choose $n_j=(\cos\theta_j,\sin\theta_j,1)/\sqrt2$ with five distinct angles modulo $2\pi$. To test whether two vectors $x,y$ give the same magnitudes, put $D=xx^\top-yy^\top$ and set $\operatorname{tr}D-n_j^\top Dn_j=0$. Along the normal circle this expression is a trigonometric polynomial of degree at most two. Multiplying by $e^{2i\theta}$ gives an ordinary polynomial of degree at most four in $e^{i\theta}$. Five distinct zeros force the expression to vanish identically. Its sine and cosine coefficients then give $D_{13}=D_{23}=D_{12}=0$ and $D_{11}=D_{22}$, while the constant coefficient gives $D_{33}=-3D_{11}$. A nonzero matrix of this form has rank three. Since $xx^\top-yy^\top$ has rank at most two, $D=0$, so the readings determine the dyad $\mathbf V(r)\mathbf V(r)^\top$.

The real-analytic $\mathbf V$ is determined by its dyads up to a single sign on the connected interval of scales. Indeed, wherever one possible vector lift is nonzero, a second lift is locally its fixed signed copy, and analytic continuation gives that sign even across zeros. The case $\mathbf V\equiv0$ has the unique zero lift. For the analytic continuation, let $P(a,s)=\int_0^s H_a(u)\,du$. The three equal azimuth increments impose $P(a,r)=3P(a,a)$. Since $H_a$ is even in $a$ and $u$, the analytic implicit equation makes $\alpha(r)$ odd with $\alpha^\prime(0)=1/3$. This continues the original integral to negative $r$. Under $(r,u)\mapsto(-r,-u)$ the kernel changes sign and the integration orientation reverses, so $\mathbf V(-r)$ is the reflected integral at $r>0$. Thus exact analytic data for the original pair also determine the reflected vector integral with the same global sign. Apply the reflected radial inverse componentwise to recover $\mathbf p$. The angular mean $A(u)$ cancels in the arrival differences.

For the lower bound, write each reading on a vector $x$ as $\operatorname{tr}[(I-nn^\top)xx^\top]$. If the normals are all parallel, a component along the common normal is invisible. Otherwise the sum of the projection matrices is positive definite. At most four readings leave a real subspace of dimension at least two in the kernel of the map on symmetric $3\times3$ matrices. The determinant is odd on any circle in a two-dimensional subspace through the origin, so the kernel contains a nonzero singular matrix $D$. Orthogonality to the positive definite sum excludes any nonzero positive or negative semidefinite $D$. Hence $D$ has one positive and one negative eigenvalue and can be written $xx^\top-yy^\top$ with $x\ne\pm y$. Use two small constant profiles proportional to $x,y$ and a common positive constant $A$ so the speed remains timelike. Their original and reflected vector integrals at every scale are the same scalar geometric factor times their respective profiles. All the specified magnitudes therefore agree.

### What remains of the sign ambiguity for smooth meridian profiles? {#ou-clairaut-smooth-first-harmonic-sign}

`ARGUED`. Keep the first-harmonic model and the five fixed planes. Suppose $\mathbf p$ is continuous and $\mathbf p(0)\ne0$. Measuring both the original and reflected pairs on a sufficiently short belt still determines the profile up to one global sign. Indeed, the two radial vector integrals, divided by their common positive kernel mass, tend to $\mathbf p(0)$ as $r\to0$. Both vectors are therefore nonzero for all sufficiently small positive $r$. A continuous lift of either dyad is unique up to a single sign on that interval. Requiring their two normalized limits at $0$ to agree ties the signs together. The parity inverse applied to the two vector integrals then determines $\mathbf p$ with that common sign.

Smooth profiles with zero waist value can have sign ambiguity on every neighborhood of the waist, even with both pairs on every angular great circle. To construct them, restrict to even scalar profiles in one fixed angular direction $e$ and use the folded operator $T$ that integrates the even extension against $\rho_a\sin d_a$ on $[-a,r]$. Its positive mass is $T1$. Define $\eta(t)=e^{-1/t^2}$ for $t>0$ and $\eta(t)=0$ for $t\le0$. For $r>0$ let
$$
Y_1(r)=e^{-1/r^2}\eta(\sin(1/r)),\qquad
Y_2(r)=e^{-1/r^2}\eta(-\sin(1/r)).
$$
Both extend smoothly at $0$ with every derivative zero there. Indeed, differentiating their bounded inner factors grows at most as a power of $1/r$, which the outer exponential absorbs. At each $r$, $Y_1Y_2=0$, and both functions are nonzero somewhere on every interval $(0,R')$.

Invert the smooth even Volterra equations $Tq_i=Y_i$ using the twice-differentiated contraction. The functions $q_i$ have all waist derivatives zero and admit smooth even extensions. Use $\mathbf p_\pm(u)=\xi(q_1(u)\pm q_2(u))e$ with a common $\xi>0$ small enough to keep $A+\mathbf p_\pm\cdot\omega$ positive for a fixed positive $A$. For either pair and any unit plane normal $n$, the squared magnitude is $(1-(n\cdot e)^2)\xi^2(Y_1\pm Y_2)^2$. This is identical for the two fields since $Y_1Y_2=0$. If the two profiles agreed up to one sign on a waist neighborhood, one of $q_1,q_2$ would vanish there. Its radial output would also vanish throughout that neighborhood's scales, contrary to the construction. Thus the sign left unresolved by the all-circle data can change at scales arbitrarily close to the waist.

### How does noise in the squared projection readings limit recovery? {#ou-clairaut-first-harmonic-squared-noise}

`ARGUED`. Use five evenly spaced cone normals and both route pairs at every radius $0<r\le R$. Each squared coefficient magnitude has absolute error at most $\delta$. Suppose $b\le|\mathbf p(0)|\le2b$ with $b>0$, and $[\mathbf p]_\beta\le L$ with $L>0$ and $0<\beta\le1$. Use a fixed positive angular mean $A>3b$ and choose the belt short enough for the reflected inverse, with $LR^\beta\le b/16$. For $0<\delta\le c b L R^{\beta+4}$ with a sufficiently small fixed $c$, the optimal worst-case supremum error, measured up to one global sign, has order
$$
L^{4/(\beta+4)}(\delta/b)^{\beta/(\beta+4)}.
$$
The scales in this estimate refer to errors in the squares of the Fourier magnitudes.

To see the error of a single dyad inversion, set $D=xx^\top-yy^\top$ for two possible radial vectors at one scale. Write the difference of the cone readings as a trigonometric polynomial $a_0+a_1\cos\theta+b_1\sin\theta+a_2\cos2\theta+b_2\sin2\theta$. From the five equally spaced values, form the symmetric matrix $E$ with $E_{33}=2a_0$, $E_{11}=-E_{22}=-2a_2$, $E_{12}=-2b_2$, $E_{13}=-a_1$ and $E_{23}=-b_1$. It gives the same cone readings as $D$, and discrete Parseval gives $\|E\|_{\rm F}\le4\max_j|M_{n_j}(x)-M_{n_j}(y)|$. The difference $D-E$ is a multiple of $\operatorname{diag}(1,1,-3)$. A unit vector in the kernel of $D$ shows that the magnitude of this multiplier is at most $\|E\|_{\rm F}$. Thus the dyad error is bounded by a fixed constant times the measurement error. Choosing the sign of $y$ so that its angle with $x$ is acute or right gives
$$
\min_{\sigma=\pm1}|x-\sigma y|
\le \frac{2\|xx^\top-yy^\top\|_{\rm F}}{\max(|x|,|y|)}
\quad\text{if }\max(|x|,|y|)>0.
$$
For the inequality, write $a=|x|\ge |y|=d$. If $d<a/2$ use the squared length difference $a^2-d^2$. If $d\ge a/2$, the dyad norm squared is $(a^2-d^2)^2+2a^2d^2\sin^2\theta$. Bound $\sin^2\theta$ below by $1-\cos\theta$ for the chosen sign.

For two compatible profiles, the preceding estimate bounds their two radial vector errors at each $r$ by $C\delta/(br^2)$ after sign alignment. The kernel mass is comparable to $r^2$, and dividing each vector by this mass leaves a vector within $LR^\beta$ of its waist value. At $r=R$ choose the relative sign using the original pair. For $\delta$ sufficiently small compared with $b^2R^4$, the resulting two waist vectors differ by less than $b/2$. The normalized vectors then have positive mutual dot product for both pairs at all scales. The one sign chosen at $R$ works throughout.

Let $Q$ be the larger of the two supremum differences of the resulting even and odd profiles. Their radial readings differ by at most $C\delta/(br^2)$. Use centered second differences with spacing $h\le R/4$ at $2h\le r\le R-h$. The reading error contributes at most $C\delta/(bh^4)$. The modulus of the second derivative, from the moving-split inverse, contributes at most $C(Lh^\beta+hQ)$. The same modulus extends the bound to the endpoints, which are within $2h$ of the measured interval for the second differences. The reflected inverse then gives $Q\le C[\delta/(bh^4)+Lh^\beta+hQ]$. Absorb the last term for small $h$ and take $h$ of order $(\delta/(bL))^{1/(\beta+4)}$. This controls the diameter of the compatible profiles up to sign.

For the matching lower bound take an even perturbation $q$ in a fixed direction $e$ and two fields $\mathbf p_\pm=(b\pm q)e$. Prescribe its folded output $Tq(r)=Hh^2\psi(r/h)$, where $\psi$ is a fixed smooth nonzero bump supported in $(1,2)$. The twice-differentiated even inverse gives $\|q\|_\infty$ comparable to $H$ and $[q]_\beta\le C Hh^{-\beta}$. In fact the coefficient of the delayed profile contracts also in the Hölder seminorm since $\alpha$ is a contraction. Changes of coefficients and moving integral boundaries are bounded by $C\|q\|_\infty$. Boundedness of the forward differentiated map gives the lower bound from $\|(Tq)''\|_\infty$. The solution vanishes for $0\le r\le h$ by uniqueness on that subinterval and extends evenly. Set $H$ to a small fixed multiple of $Lh^\beta$. At each radius the difference of the two squared readings is $4b(T1)(Tq)$ times $1-(n\cdot e)^2$ for both pairs. It vanishes outside $[h,2h]$ and has magnitude at most $C b Lh^{\beta+4}$. Choosing $h$ of the claimed order makes their midpoint readings compatible with both fields. Their separation up to sign has order $H$ because the perturbation is small compared with $b$.

If the instrument measures the magnitude itself with absolute error at most $\eta$, the corresponding sharp error has order $L^{2/(\beta+2)}\eta^{\beta/(\beta+2)}$ for small positive noise. In comparing two compatible fields, the difference of squared magnitudes is bounded by $Cbr^2\eta$ because both actual magnitudes are at most $Cbr^2$. The five-plane estimate and the same global sign alignment now give radial vector error at most $C\eta$ at every positive radius. The second difference bound becomes $C[\eta/h^2+Lh^\beta+hQ]$. For the lower bound use the same prescribed folded output. The projected magnitude changes by at most $2|Tq|$ at any scale, including circles containing the direction $e$. Taking $h$ of order $(\eta/L)^{1/(\beta+2)}$ gives the matching bound. Thus the order-four noise term arises from reporting squared magnitudes on a family whose total radial weight vanishes quadratically.

### Can one signed sample per circle calibrate unknown angular origins? {#ou-clairaut-first-harmonic-blind-origins}

`ARGUED`. Keep the first spherical harmonic and one speed. Fix an unknown angular origin on each great circle, shared across all radii. Compensate for the known mean route azimuth $I(r)$ when mounting the original pair. The angular directions on the split then have azimuths $\chi_j\pm d_a(u)$, with $\chi_j$ fixed on circle $j$. Their difference is $2\sin d_a(u)$ times the unit tangent at $\chi_j$. Dividing the signed arrival difference by two gives
$$
y_j(r)=a_j^\top\mathbf V(r),\qquad |a_j|=1,\qquad a_j^\top n_j=0 .
$$
Here the normal $n_j$ is known, while the tangent direction $a_j$ is unknown. Assume the original radial vectors $\mathbf V(r)$ span $\mathbb R^3$ as $r$ ranges over the measured interval. For a fixed design of eight distinct great circles, a generic choice of their unknown angular origins permits recovery of an analytic profile $\mathbf p$ up to one global sign, using one signed sample per circle and radius.

Let $B$ be the matrix with rows $a_j^\top$. The condition on the angular origins is that the eight linear equations $a_j^\top X n_j=0$ on real $3\times3$ matrices have the one-dimensional solution space $\mathbb R I_3$. The row span of $B$ is then $\mathbb R^3$. Indeed, a nonzero $w$ perpendicular to all $a_j$ would place every $w v^\top$ in the solution space. Choose three radii whose reading columns are independent, and let $Y$ be their $8\times3$ matrix. This is possible since $\mathbf V$ spans $\mathbb R^3$ and $B$ is injective. In the true system $Y=B V_0$, where the columns of the invertible $V_0$ are the three selected radial vectors. Solve
$$
Y_{j,:}S n_j=0
$$
for $S$. With $X=V_0 S$ these are the eight preceding equations. Thus $S$ is a scalar multiple of $V_0^{-1}$. Set the magnitude of this scalar by requiring one row of $Y S$ to have unit length. This leaves signs $S=\pm V_0^{-1}$ and gives $B$ up to the same sign. Solving the remaining linear equations for each $\mathbf V(r)$ gives all original radial vectors with a common sign. In the analytic setting, reflection follows by the negative-radius continuation and the local profile by the parity inverse.

To construct the fixed circles, first consider six tangent-normal pairs $(e_i,e_j)$ for $i\ne j$, and the two pairs $(e_1+e_2,e_1-e_2)$ and $(e_2+e_3,e_2-e_3)$, with each vector in the last two pairs normalized. The six equations set the off-diagonal entries of $X$ to zero. The last two equate the three diagonal entries. Thus the eight constraints have rank eight. Small rotations of the first six orthonormal pairs can make all eight normals distinct up to sign while preserving rank eight. For example, rotate each of the first six pairs within its span by the angle with cosine $99/101$ and sine $20/101$. Exact elimination gives rank eight for these pairs. Now fix the eight resulting normal directions and let each tangent vary on its unit circle. Some rank-eight minor is a trigonometric polynomial of the eight origin angles and is nonzero at the constructed tangent choice. Its zero set has empty interior and measure zero. This follows by successively treating one variable at a time as a trigonometric polynomial and excluding where all its coefficients vanish. The rank condition therefore holds on an open dense set of origins of full measure.

The same one-sample protocol can use six fixed great circles if the calibration also uses the unit lengths of the unknown tangents. Choose the normals pairwise nonorthogonal and with any three linearly independent. Also require the six tangent dyads $a_ja_j^\top$ to span the space of symmetric $3\times3$ matrices. Fixed normals with this property for generic origins exist. For an explicit design use normals proportional to $(1,t,t^2)$ for $t=1,\ldots,6$. Their pairwise dot products are positive and every triple is independent by the Vandermonde determinant. Set $b_1=(t,-1,0)$ and $b_2=(t^2,0,-1)$. Take tangents proportional to $b_1$ for $t=1,2,3$, $b_2$ for $t=4,5$, and $b_1+b_2$ for $t=6$. The first three dyads span the $x,y$ block. The next two add independent $xz$ and $zz$ entries modulo that block, and the last has a nonzero $yz$ entry. For the resulting fixed normals, the same trigonometric polynomial argument makes full dyad rank generic.

Any two calibrations that produce the same full-rank data have row matrices $B$ and $BX$ for an invertible $X$. Unit row lengths give $a_j^\top(XX^\top-I_3)a_j=0$ for all $j$. The dyad span implies $XX^\top=I_3$. It remains to impose $a_j^\top Xn_j=0$. Multiplying $X$ by $-1$ preserves these conditions, so consider $X\in SO(3)$. For any rotation other than the identity, at most two of the six normal lines are invariant. For rotation angle different from $\pi$, only the axis is invariant. At angle $\pi$, the axis and the lines in its perpendicular plane are invariant. Pairwise nonorthogonality excludes having a normal on the axis and another in the plane, and three-way independence allows at most two normals in the plane.

For each normal line moved by the rotation, its tangent is forced up to sign to be proportional to $n_j\times Xn_j$. Thus every exceptional six-tangent configuration arises from three rotation parameters and at most two free tangent angles. More precisely, fix the possible subset of invariant normals and fix each forced tangent's sign. The cross-product expressions are smooth on their nonzero domains. Together with the free angles they map a manifold of dimension at most five into the six-dimensional torus of origin angles. These images have measure zero, as follows by covering the domains with countably many compact coordinate neighborhoods on which the maps are Lipschitz. There are finitely many subsets and signs. Outside this exceptional set the only possible calibration changes are $I_3$ and $-I_3$.

To reconstruct, again form the data matrix $Y$ from three independent radii. Solve the six unit-length equations $Y_{j,:}G Y_{j,:}^\top=1$ for the symmetric matrix $G$. The dyad span makes the solution unique, and in the true system $G=V_0^{-1}V_0^{-\top}$ is positive definite. Every remaining factor has the form $S=G^{1/2}O$ with $O$ orthogonal. Impose $Y_{j,:}S n_j=0$ on this orthogonal factor. For generic origins the preceding argument leaves two opposite solutions, which give two opposite radial and local vector profiles.

### What is the generic minimum for one signed sample per circle? {#ou-clairaut-first-harmonic-five-signed-origins}

`ARGUED`. Use the signed sampling model with fixed unknown origins. Suppose the radial vectors and the tangent rows each span three dimensions. A generic fixed design of five circles determines an analytic profile up to one global sign for generic origins. For four circles, generic designs and origins admit a continuous ambiguity, even if both the original and reflected pairs are used at every radius.

Each pair $(a,n)$ of unit tangent and normal with $a\cdot n=0$ ranges over a three-dimensional manifold. For an alternative calibration $B'=BX$ with $X$ invertible, its admissibility on one such pair is
$$
a^\top(XX^\top-I_3)a=0,\qquad a^\top X n=0 .
$$
Use the dimension facts for real semialgebraic sets, which are sets given by finitely many polynomial conditions and their Boolean combinations. Projection cannot increase their dimension. If all fibers over a base have dimension at most $k$, the total dimension is at most the dimension of the base plus $k$. A set of smaller dimension has measure zero in the ambient smooth manifold. These follow from semialgebraic cell decomposition. For the dimension bound allow every real matrix $X$, including singular ones, and exclude $X=\pm I_3$. Keep the spanning assumption on the tangents.

If $X$ is orthogonal, the set of possible matrices has dimension three. For a fixed $X$ in this case, a tangent $a$ outside the eigenspaces has its normal determined up to sign by $a\times X^\top a$. A tangent in a real eigenspace has a free normal angle, and such an eigenspace has dimension at most two because $X\ne\pm I_3$. Thus each pair has dimension at most two. Five pairs and the matrix give total dimension at most $3+5\cdot2=13$.

If $X$ is nonorthogonal, the first equation restricts $a$ to a subset of the unit sphere of dimension at most one. The quadratic is nonzero and cannot vanish on an open part of the sphere. For a tangent with $X^\top a$ independent of $a$, the normal is again determined up to sign. For a tangent that is an eigenvector, the unit-length equation forces the eigenvalue to be $1$ or $-1$. When both of these eigenspaces have dimension at most one, each pair has dimension at most one, including the free normal angle of an eigenvector. The matrix has at most nine parameters, so the total dimension is at most $9+5=14$. The remaining matrices have a two-dimensional eigenspace for some $\lambda=\pm1$. They have the form $X^\top=\lambda I_3+uv^\top$ and form a set of dimension at most five, by rescaling the two nonzero factors inversely. A pair with tangent in that eigenspace has dimension at most two. A pair outside it has dimension at most one, by the previous estimates. The spanning condition places at least one of the five tangents outside the eigenspace, so the total dimension is at most $5+4\cdot2+1=14$.

The exceptional tuples therefore project to dimension at most 14 in the 15-dimensional space of five pairs. That space is locally a family over the five normals with one circle of origins for each normal. Fubini's theorem gives a full-measure set of normal designs for which the origins admitting a nontrivial alternative have measure zero. This uniqueness determines the same radial vectors up to one sign. Negative-radius analytic continuation and the reflected inverse then give the local profile.

For four pairs, consider the eight equations for $X$ near $I_3$. Their derivatives there pair the increment with $a_j n_j^\top$ and $2a_j a_j^\top$ in the Frobenius inner product. These eight matrices are independent for generic pairs. For a witness take $(a_j,n_j)=(e_1,e_2),(e_2,e_3),(e_3,e_1),((e_1+e_2)/\sqrt2,e_3)$. The first three pairs give three diagonal entries and three off-diagonal entries. The fourth adds an independent symmetric off-diagonal combination and gives the missing $13$ entry modulo the $23$ entry already present. Independence persists under small perturbations to distinct normals, and the rank defect is a polynomial condition. The implicit function theorem gives a one-dimensional curve of admissible invertible $X$ through $I_3$. For nearby nonidentity matrices on this curve, apply $X^{-1}$ to the local vector profile and $X$ on the right to its tangent row matrix. The transformed profile and origins give the same signed integrals for both route pairs. Strict timelikeness persists under a small perturbation, and the full radial span makes these profiles distinct even up to sign.

The four-pair witness also gives an explicit local design for five-circle uniqueness. Append a fifth tangent proportional to $(1,1,1)$ and a fifth normal proportional to $(1,1,-2)$. The first four plane constraints force the rows of $X$ to have the form $(x,0,0)$, $(y,z,0)$ and $(0,w,v)$. Their four length constraints give $x^2=z^2=1$, $y=0$ and $w^2+v^2=1$. The fifth length constraint then gives $2zw=0$, so $w=0$ and $v^2=1$. Its plane constraint is $x+z-2v=0$, forcing $x=z=v$. Hence the only solutions, even among all real matrices, are $I_3$ and $-I_3$.

The Jacobian of the four-pair constraints at $I_3$ leaves only the $32$ entry free. The fifth length constraint has nonzero derivative in that entry, so the five-pair Jacobian has full column rank, also at $-I_3$. Uniqueness persists for pairs in a neighborhood of the witness. The row matrix $B$ stays of full column rank, and exact solutions satisfy $\|BX\|_{\mathrm F}=\sqrt5$, which bounds $X$ uniformly. Thus solutions for pairs approaching the witness can only accumulate at $I_3$ and $-I_3$. In each such neighborhood the implicit function theorem on nine independent constraints gives a unique local solution, which must be the corresponding sign of $I_3$. Arbitrarily small rotations of the repeated-normal pairs give five distinct normal lines inside this neighborhood.

### Is the five-circle minimum stable under small signed readout errors? {#ou-clairaut-first-harmonic-five-signed-stability}

`ARGUED`. Keep a fixed five-circle design and choose three calibration radii with independent reading columns. Assume the five-circle equations have exactly the two solutions $\pm I_3$ among real matrices in the true tangent coordinates, and their Jacobian has full column rank there. These properties hold together generically in the five-pair model. The exceptional set for the first property was counted using all real matrices. For the second, rank failure is a polynomial condition and the five-pair witness has full rank.

Let $Y=B V_0$ be the exact calibration matrix, $S_*=V_0^{-1}$, and $\widehat Y$ the matrix obtained with absolute signed-reading error at most $\eta$. Minimize the Euclidean norm of
$$
F_{\widehat Y}(S)
=\bigl((\widehat Y_{j,:}S n_j)_j,\;(\|\widehat Y_{j,:}S\|^2-1)_j\bigr)
$$
over real matrices $S$. For small noise $\widehat Y$ has full column rank. Thus $\|\widehat Y S\|_{\rm F}$ grows at least proportionally to $\|S\|_{\rm F}$ and some squared row length grows with it. The residual is coercive, so it has a minimizer. At $S_*$ it is $O(\eta)$, giving the same bound at a minimizer. The same row-length argument bounds all such minimizers uniformly as $\eta\to0$. Any limit point solves $F_Y(S)=0$, whose only solutions are $\pm S_*$. Therefore all minimizers lie near one of these two points at sufficiently small noise.

Write $\mu>0$ for the smallest singular value of the Jacobian of $F_Y$ at $S_*$ with the Frobenius norm on the input. The value is the same at $-S_*$ because only the length rows change sign. The affine and quadratic terms give in either neighborhood
$$
\|F_Y(S)\|\ge \mu\|S\mp S_*\|_{\rm F}-C\|S\mp S_*\|_{\rm F}^2 .
$$
On the bounded set of minimizers $F_{\widehat Y}-F_Y$ is uniformly $O(\eta)$. Absorbing the quadratic term gives distance $O(\eta/\mu)$ to the corresponding $S_*$ sign, with constants depending on the exact calibrated data. The recovered tangent matrix $\widehat Y S$ has a perturbation of the same order up to this sign. Least-squares recovery of the original and reflected radial vectors therefore has error $O(\eta)$ for fixed calibration. Minimizing the larger of the two supremum residuals over the same closed bounded Hölder ball and one common sign gives the supremum rate of order $\eta^{\beta/(\beta+2)}$. The folded perturbation with zero outputs at the three calibration radii gives the matching lower exponent. Both route pairs use the same per-circle origin in this noisy model.

### How does noise affect the eight-circle calibration? {#ou-clairaut-first-harmonic-origin-noise}

`ARGUED`. In the linear eight-circle design use both the original and reflected pairs with the same fixed origin on each circle. Compensate the known azimuth in each comparison so that the same row $a_j^\top$ reads each radial vector. Every signed sample, after division by two, has absolute error at most $\eta$. Fix three calibration radii whose exact matrix is $Y=B V_0$ with $V_0$ invertible. Put $t=\|V_0^{-1}\|_{\mathrm F}$, let $\sigma$ be the smallest singular value of $B$, and let $\gamma$ be the smallest positive singular value of
$$
\mathcal L_Y(S)=(Y_{j,:}S n_j)_{j=1}^8
$$
with the Frobenius norm on matrices. The calibration rank condition gives a one-dimensional kernel, spanned by the unit matrix $S_0=V_0^{-1}/t$. Here a unit matrix means unit Frobenius norm.

The error matrix $\widehat Y-Y$ has Frobenius norm at most $\epsilon=\sqrt{24}\eta$. Each $n_j$ is unit, so $\|\mathcal L_{\widehat Y}-\mathcal L_Y\|_{\rm op}\le\epsilon$. Choose a unit matrix $\widehat S$ that minimizes $\|\mathcal L_{\widehat Y}(\widehat S)\|$. Its residual is at most $\epsilon$ by comparison with $S_0$, hence $\|\mathcal L_Y(\widehat S)\|\le2\epsilon$. Orthogonal projection off the true kernel has norm at most $2\epsilon/\gamma$. After choosing a sign, $\|\widehat S-S_0\|_{\rm F}\le2\sqrt2\epsilon/\gamma$. Set
$$
\widehat B=\sqrt8\,\frac{\widehat Y\widehat S}{\|\widehat Y\widehat S\|_{\mathrm F}} .
$$
In the signed calibration $Y S_0=B/t$, whose Frobenius norm is $\sqrt8/t$. For sufficiently small $\epsilon$ the denominator is nonzero. Normalization therefore gives, with the same global sign,
$$
\|\widehat B-B\|_{\mathrm F}\le 2t\epsilon\left(1+\frac{2\sqrt2\|Y\|_{\rm op}}{\gamma}\right).
$$

Use the fixed prior $\|\mathbf p\|_\infty\le M$ and $[\mathbf p]_\beta\le L$ on a short waist belt of radius $R$, with $L>0$ and $0<\beta\le1$. Both radial vectors have size at most $C M R^2$. Use $\widehat B$ to solve the eight signed equations by least squares at each radius. When its perturbation bound is below $\sigma/2$, the errors of the two recovered vectors are uniformly bounded by
$$
E_{\rm vec}=\frac{2}{\sigma}\left[\sqrt8\eta+
C M R^2\,2t\epsilon\left(1+\frac{2\sqrt2\|Y\|_{\rm op}}{\gamma}\right)\right].
$$
The sign used in calibration is shared by both recovered families. Over that same closed Hölder ball and one common sign, minimize the supremum residual of the two vector families against the least-squares estimates. The ball is compact in the supremum norm and the integral operators are continuous, so a minimum exists. Comparison with the true profile bounds its residual by $E_{\rm vec}$. The previous centered-difference estimate for the two reflected parities gives a supremum error of order at most $L^{2/(\beta+2)} E_{\rm vec}^{\beta/(\beta+2)}$ in the small-noise regime. This uses only the short-belt Hölder prior and both route pairs.

The exponent in $\eta$ persists as a lower bound with fixed well-conditioned origins and calibration samples. Start with a smooth timelike profile of full radial span, with slack in the norm and Hölder bounds. Choose a small interior interval of radii disjoint from the calibrating ones. Prescribe an even perturbation with folded output $H h^2\psi((r-r_*)/h)$ supported there, using the earlier twice-differentiated inverse. It has size comparable to $H$ and Hölder seminorm at most $C H h^{-\beta}$. Add and subtract it in a fixed vector direction. The calibration samples stay identical and all other signed samples differ by at most $C H h^2$. For $H$ comparable to $Lh^\beta$ with a sufficiently small multiplier and $h$ comparable to $(\eta/L)^{1/(\beta+2)}$, midpoint replies conceal a profile difference of order $L^{2/(\beta+2)}\eta^{\beta/(\beta+2)}$. The two profiles are arbitrarily close to the same nonzero base, so their distance modulo one sign has that order.

### How many radii are needed for noisy five-circle recovery? {#ou-clairaut-first-harmonic-radial-budget}

`ARGUED`. Keep the nonzero waist prior and the fixed cone normals. One radius supplies both route pairs on all five circles. With a budget of $N\ge1$ radii, the optimal worst-case supremum error up to a global sign has order
$$
\max\left\{L(R/N)^\beta,\ E_{\mathrm{noise}}\right\}.
$$
Here $E_{\mathrm{noise}}=L^{4/(\beta+4)}(\delta/b)^{\beta/(\beta+4)}$ for squared magnitudes with noise $\delta$, or $E_{\mathrm{noise}}=L^{2/(\beta+2)}\eta^{\beta/(\beta+2)}$ for magnitudes with noise $\eta$. Use the same small-noise regimes, with $\eta\le c L R^{\beta+2}$ for a sufficiently small fixed $c$ in the magnitude model. The lower bounds allow deterministic adaptive choices of radii.

For the upper bound include $R$ to align the signs of two compatible profiles. With a sufficiently large budget, use an equally spaced grid $r_j=jh$, $1\le j\le k$, with $h=R/k$ and $k\le N$. Choose $h$ comparable to the larger of $R/N$ and the optimal noise spacing from the preceding section. For zero noise take $k=N$. At centers $j=2,\ldots,k-1$, both adjacent scales are at least $h$. The squared-magnitude error then contributes at most $C\delta/(bh^4)$ to the centered difference, or at most $C\eta/h^2$ for magnitudes. Every point of the belt in positive radial coordinates is within $2h$ of one of these centers. The Hölder estimate for the second derivatives and the reflected inverse therefore give the same bound as before with this mesh. If the budget is bounded by a fixed constant, measure at $R$ alone and choose any compatible profile. Once the signs are aligned, the two waist values differ by at most $2LR^\beta+C\delta/(bR^4)$ in the squared case or $2LR^\beta+C\eta/R^2$ in the magnitude case. The small-noise assumptions and the Hölder prior control the whole belt to order $LR^\beta$, which is of the required order for bounded $N$.

For the budget lower bound, use a constant baseline $be$ in a fixed unit direction and run the procedure against its exact readings. The resulting list has at most $N$ radii. On a fixed interior interval of the positive belt, pack $N+1$ disjoint smooth bumps of height one and width comparable to $R/(N+1)$. Extend each evenly across the waist. The conditions $Tq(r_j)=0$ on their span are at most $N$ real linear equations. Pick a nonzero solution with the largest absolute coefficient equal to one, then scale it by a sufficiently small constant times $L(R/(N+1))^\beta$. Its supremum norm is that scale and its Hölder seminorm is at most $L$. The latter follows from the rescaled bump bound within each support. For points in distinct supports, use the zero value at each intervening support boundary. The two strictly timelike profiles $(b\pm q)e$ have the same waist value and reproduce the baseline readings on the entire sampled sequence, because the even perturbation affects both route pairs through the same $Tq$. Their quotient distance has order $L(R/N)^\beta$. The continuum noise lower bounds still apply to any finite sequence, giving the other term.

### What changes when the radial vectors span only a plane? {#ou-clairaut-first-harmonic-rank-two-origins}

`ARGUED`. Keep one signed sample per circle and radius with fixed origins. Suppose two independent radial vectors span the full family of original integrals. Use them as the columns of a full-column-rank $3\times2$ matrix $V$. Each radius then has a coordinate vector $c(r)\in\mathbb R^2$. The two selected measured columns form a matrix $Y$ whose $j$-th row is $a_j^\top V$, with $a_j$ the unknown unit tangent in the $n_j$-plane. Assume $Y$ has rank two. The coordinates $c(r)$ are determined by solving $Yc(r)=y(r)$. The remaining problem is to determine the matrix $V$. For a fixed true $V$, seven circles recover it up to sign for almost every fixed normal design and almost every tuple of origins. For five circles, generic settings leave a continuous ambiguity. These bounds use exact observations.

For a normal $n$, put $P_n=I_3-nn^\top$. The ellipse of possible two-component rows has shape matrix $V^\top P_n V$. It is nondegenerate exactly when $n$ is outside the column plane of $V$. An alternative $V'$ imposes a second ellipse at every normal where both are nondegenerate. Distinct centered nondegenerate ellipses meet in finitely many points, since their normalized quadratic equations restrict their common radial directions to the zeros of a nonzero homogeneous binary quadratic. Thus, at such a normal, any common row allows only finitely many true origins.

For $V'\ne\pm V$ the two shape matrices differ somewhere. If $V^\top P_n V=V'^\top P_n V'$ for every unit $n$, averaging over the sphere gives $V^\top V=V'^\top V'$. Subtraction shows $(V^\top n)(V^\top n)^\top=(V'^\top n)(V'^\top n)^\top$ for every $n$. Two linear maps with this identity agree up to a single sign. Indeed, pick a point where the common dyad is nonzero. The signs then agree locally by continuity, and a linear identity on an open set holds globally. Therefore the normals giving equal shape matrices for a nontrivial alternative form a real semialgebraic set of dimension at most one. The normals where either ellipse degenerates also lie in a union of great circles.

For one circle and a fixed nontrivial $V'$, the set of compatible true pairs $(a,n)$ has dimension at most two. On the open part where the ellipses are distinct and nondegenerate, the normal has dimension two and the true origins are finite. On the other normals, the normal has dimension at most one and the true origin adds at most one. The alternative $V'$ has six parameters. The seven-circle exceptional set thus projects to dimension at most $6+7\cdot2=20$ in the 21-dimensional space of pairs. Fubini over the normals and fixed per-circle origins gives the claimed generic uniqueness. The analytic negative-radius continuation and the two parity inverses recover the local profile up to the same sign.

For the lower bound, consider a normal for which the ellipse is nondegenerate and keep the measured row $y=a^\top V$ fixed. A candidate matrix $U$ close to $V$ fits this row if
$$
y(U^\top P_n U)^{-1}y^\top=1 .
$$
At $U=V$, the derivative in a matrix direction $D$ is $-2a^\top D c$, where $c=(V^\top P_n V)^{-1}y^\top$. This follows by differentiating the inverse and using $P_n Vc=a$. At $V=(e_1,e_2)$ the derivative rows span six dimensions for the following six configurations. First use tangents proportional to $e_1$, $e_2$, and $e_1+e_2$, with normal $e_3$. They span the symmetric upper $2\times2$ block. Then use $(a,n)$ proportional to $((1,0,1),(1,0,-1))$, $((0,1,1),(0,1,-1))$, and $((1,0,1),(1,1,-1))$. The next two introduce the two entries on the third row, and the last adds the missing skew part in the upper block. In particular the first five derivatives are independent. Perturbations can make all five normals distinct. The nonzero minor gives rank five for generic settings in the nondegenerate model, since after clearing the nonzero ellipse determinants the derivative rank is polynomial. An ambient orthogonal change of frame and an invertible change of the two coordinates carry any fixed full-rank $V$ to $(e_1,e_2)$ and preserve the derivative rank. The implicit function theorem supplies a positive-dimensional family of fitting matrices through the true $V$.

Each nearby fitting matrix $U$ has fixed unit tangents delivering the same data and is the image of $V$ under a linear spatial map arbitrarily near $I_3$. Applying that map to the original analytic profile realizes $Uc(r)$ at all radii and preserves the strict timelike margin. By analyticity, every reflected vector lies in the same column plane. A linear functional annihilating the original vectors also annihilates their continuation. The transformed profile and tangents therefore preserve the reflected data. Distinct nearby matrices yield distinct profiles up to sign because the two calibration vectors are independent.

Six circles already admit ambiguity on an open set of fixed designs and origins. For a witness use $V=(e_1,e_2)$ and $V'=(2e_1,e_2/2)$. For each tuple $(i,j,s,t)$ in
$$
(1,1,1,1),\ (1,2,1,-1),\ (2,1,-1,1),\
(2,3,1,1),\ (3,1,-1,-1),\ (3,2,1,-1),
$$
put $x=i/10$, $y=j/10$ and use the unit tangents
$$
a=(x,y,s\sqrt{1-x^2-y^2}),\qquad
a'=(x/2,2y,t\sqrt{1-x^2/4-4y^2}).
$$
Choose the normal along $a\times a'$. Its third component before normalization is $3xy/2$, so both ellipses are nondegenerate. The two tangents give the same row $(x,y)$. The six normal lines are distinct.

Both candidate matrices are regular roots of the six row-fit equations. To check this, for a candidate with columns $s_1 e_1,s_2 e_2$ and measured tangent $z$ use
$$
c_i=\frac{z_i-n_i z_3/n_3}{s_i}\quad(i=1,2).
$$
The derivative rows after removing the common factor $-2$ are the row-major entries of $z c^\top$. Exact rational interval arithmetic gives determinant in $(314,315)$ at $V$ and in $(293,294)$ at $V'$. These bounds can be reproduced by enclosing each square root between consecutive multiples of $10^{-38}$ and evaluating the derivative rows and determinant with outward bounds. Nonzero components of the pairwise normal cross products are certified in the same calculation. As the six true pairs vary, the implicit function theorem continues the fitting branch near $V'$. It stays distinct from $\pm V$ and corresponds to actual fixed unit tangents. An orthogonal change of physical axes and an invertible common change of the two coordinates transfer the witness to any fixed full-rank $V$. The two analytic profiles can share an angular mean larger than their amplitudes on the short belt, giving a strict timelike margin. The open ambiguity suffices to obstruct almost-everywhere uniqueness at six circles. If six-circle designs are judged by uniqueness for almost every normal and origin tuple, seven is the minimum.

A one-dimensional radial family can keep its amplitude ambiguous for every circle design. Take $\mathbf p(u)=f(u)e$ in a fixed unit direction with a strict timelike margin. Replace it by $k f(u)e$ for $k>1$ sufficiently close to one. On each circle the possible unit tangent components along $e$ fill $[-|P_ne|,|P_ne|]$. Choose a fixed new tangent with component $(a_j\cdot e)/k$ in the same interval. The rescaled profile and new origins give exactly the same data for both route pairs at every radius.

### How stable is seven-circle calibration for a planar radial family? {#ou-clairaut-first-harmonic-planar-stability}

`ARGUED`. Use the seven-circle signed design with both route pairs and common per-circle origins. Require the local profile to lie in one plane, use the bounded Hölder prior $\|\mathbf p\|_\infty\le M$ and $[\mathbf p]_\beta\le L$ with $L>0$ and $0<\beta\le1$, and fix two calibration radii with independent exact reading columns. Write their matrix as $Y=B V$. Assume the exact data identify $V$ up to sign, all seven true projected ellipses are nondegenerate, and the Jacobian of the seven row-fit equations in $V$ has full column rank. These conditions hold for generic settings at each fixed true full-rank $V$. The Jacobian rank follows from the six-row witness, and the degenerate normals lie on a great circle.

Let $\widehat Y$ have entrywise signed error at most $\eta$. Fit candidate matrices $U$ and unit tangents $z_j\in n_j^\perp$ to its two columns by minimizing the sum of squared errors of the rows $z_j^\top U$. Use any closed ball for $U$ containing the true calibration matrix, for instance a bound from the known $M$ and the kernel mass at the two radii. This is a compact minimization. The true matrix and tangents give residual norm $O(\eta)$, so all minimizers have that bound. As $\eta\to0$, every limit point fits the exact data. Rank two of $Y$ forces the limiting $U$ to have rank two. Exact identifiability places it at $V$ or $-V$.

For every minimizer and sufficiently small noise, the projected ellipses of $U$ are therefore nondegenerate. Write the true row as $y_j$ and a fitted row as $\widetilde y_j=z_j^\top U$. The normalized quadratic form of $U^\top P_{n_j}U$ takes value one on $\widetilde y_j$. Since $\|y_j-\widetilde y_j\|=O(\eta)$ and the ellipse matrices stay uniformly invertible, it differs from one by $O(\eta)$ on $y_j$. These are the residuals of the exact-data row-fit equations at $U$. Their full-rank Jacobian bounds $\min_\pm\|U\mp V\|_{\rm F}$ by $C\eta$, by Taylor expansion on the two sign neighborhoods.

At each radius, the vector integral of either route pair is in the column plane of $V$. Its coordinates solve $Yc(r)=y(r)$ for the exact signed readings. Solving with $\widehat Y$ and measured readings by least squares gives $O(\eta)$ error uniformly in these coordinates, using the fixed smallest singular value of $Y$ and boundedness of the vector integrals. Multiplying by the fitted $U$ gives both vector families with one common sign and $O(\eta)$ error. Fit a local profile by minimizing the larger of the two supremum residuals in the closed Hölder ball with one sign. The reflected inverse gives the order $\eta^{\beta/(\beta+2)}$ in supremum norm for fixed calibration and prior.

The lower exponent persists in a planar class with slack in the prior and strictly timelike margin. Use an even perturbation in the true plane whose folded output is a scaled smooth bump supported away from the two calibration radii. Its size is of order $Lh^\beta$ and the signed data perturbation has order $Lh^{\beta+2}$ on a scale window of width $h$. The calibration columns remain the same. With $h$ of order $(\eta/L)^{1/(\beta+2)}$, the midpoint of the two perturbed signed data sets is compatible with both profiles. Their distance up to a global sign has order $L^{2/(\beta+2)}\eta^{\beta/(\beta+2)}$.

### How many reference circles break rank-one amplitude ambiguity? {#ou-clairaut-first-harmonic-rank-one-reference}

`ARGUED`. Use the first-harmonic model with a real-analytic profile in a fixed line. Pick a radius $r_*$ where the original radial vector $v=\mathbf V(r_*)$ is nonzero. Exact data with a fixed angular origin give $\mathbf V(r)=s(r)v$. A second signed sample at a quarter turn on one circle at $r_*$ gives the length of $P_nv$, where $P_n=I_3-nn^\top$. Four such reference circles suffice for generic $v$. Three reference circles can leave ambiguity on an open set, even with any fixed finite number of additional circles that only supply one signed sample per radius.

For sufficiency use the three coordinate normals and $(1,1,1)/\sqrt3$. The first three squared projection lengths give the three coordinate squares of $v$. The fourth reads $|v|^2-(v_1+v_2+v_3)^2/3$. Away from the zero sets of finitely many nonzero polynomials, the different choices of coordinate signs modulo the common sign give distinct sums of coordinates in absolute value. To see this, equality of squared sums factors into the sum and difference of two linear signed forms. For any inequivalent two sign choices, each factor is a nonzero linear form. The four projection readings therefore determine $v$ up to a common sign. Choose one of the signed probes with nonzero reference reading and use its signed reading at every other radius. Dividing by its reading at $r_*$ gives $s(r)$, including its relative sign. If the first probe on each reference circle has zero reading, one of the quarter-turn probes with nonzero projection can be reused. Analytic continuation to the reflected family and the parity inverse recover the local line profile.

For necessity let $P_1,P_2,P_3$ be three reference projections. If all normals are parallel, the reference data only measure one projection length and leave an open family of alternatives. Otherwise $\sum P_j$ is positive definite. For a line $[x]\in\mathbb{RP}^2$, form the two normalized projections
$$
[x]\longmapsto
\left(
\frac{x^\top P_1x}{x^\top(\sum P_j)x},\
\frac{x^\top P_2x}{x^\top(\sum P_j)x}
\right).
$$
The third fraction is one minus the sum of these two. Equal fractions allow the two vectors to be rescaled to exactly equal reference magnitudes. If the greatest differential rank of this map is less than two, a neighborhood of a point of greatest rank has positive-dimensional fibers by the constant-rank theorem. If the rank is two somewhere, regular values occur in the local open image by Sard's theorem. For a regular value, the number of preimages is finite and even. Indeed, modulo two the degree of a smooth map from the closed surface $\mathbb{RP}^2$ to $\mathbb R^2$ is constant on regular values and vanishes at any value outside its compact image. Thus a regular value in that local image has at least two preimage lines. Two regular preimages persist over a neighborhood of the value, producing ambiguity on an open set of reference vectors.

The other finitely many single probes constrain only $|y_j(r_*)|\le |P_{n_j}v|$. Choose distinct compatible reference vectors away from the finitely many lines on which an additional projection vanishes. In the regular-value case exclude the finite images of those lines; in the positive-dimensional case choose the vectors within one regular local fiber away from them. There is then an open set of sufficiently small signed reference readings satisfying strict inequalities for both vectors. Each additional circle can use one fixed origin to realize its chosen signed reading, and keeping the same function $s(r)$ makes the single-probe records agree at every radius. Both vector choices can be realized by analytic line profiles at a common strictly timelike speed with a sufficiently large angular mean. Consequently additional single probes leave an open ambiguous set when there are only three quadrature references.

### How stable are four quadrature references for a line profile? {#ou-clairaut-first-harmonic-rank-one-reference-noise}

`ARGUED`. At a fixed nonzero reference vector $v$ use the three coordinate normals and the diagonal normal. Let $a_i=|v_i|$, $m=\min_i a_i$, and $\Delta=\min_{i\ne j}|a_i-a_j|$. Assume $m,\Delta>0$. For the four sign classes modulo global sign, the diagonal energies $|v|^2-(v_1+v_2+v_3)^2/3$ are separated by at least $4m\Delta/3$. In fact any two different sign classes have representatives differing at exactly one coordinate $i$. The difference of the two squared signed sums has magnitude $4a_i|\pm a_j\pm a_k|$, which gives the bound.

Suppose each signed sample after the common division by two has absolute error at most $\eta$. Summing the squares of the two quarter-turn samples on each circle gives an energy error at most $2\sqrt2\,|v|\eta+2\eta^2$. From the three coordinate-plane energies recover each coordinate square by adding the other two and subtracting its own, then dividing by two. For sufficiently small noise these estimates are positive and their square roots differ from $a_i$ by $O((|v|\eta+\eta^2)/m)$. Compare the four diagonal energies predicted by these approximate absolute coordinates with the measured diagonal energy. The true sign class is the unique closest class when the prediction error and the measurement error together are less than half the displayed separation. With that class the reference vector estimate has error $O(\eta)$ up to one sign for fixed $v$.

Choose a signed probe from the six taken on the coordinate planes by maximizing the absolute measured reference sample. Their exact square sum is $2|v|^2$, so at least one has magnitude at least $|v|/\sqrt3$. The selected probe has exact reference magnitude at least $|v|/\sqrt3-2\eta$, and its measured reference remains bounded away from zero for small noise. Keep its origin and use the known route azimuth compensation with both pairs at every other radius. If the line profile is fixed, both exact vector families have the form $s_\pm(r)v$. Dividing the signed readings by the measured reference sample gives both scalar profiles with uniform $O(\eta)$ error on the short belt. This follows from the denominator bound and boundedness of $s_\pm$, which is implied by the bounded profile and the nonzero reference vector. Multiplying by the reference estimate gives coherent radial vectors to the same order, with one sign across both families.

Minimize the larger of the two supremum residuals over the same closed bounded $\beta$-Hölder ball and one global sign. The parity inverse then gives the order $\eta^{\beta/(\beta+2)}$ for the local line profile at fixed nondegenerate reference. For each fixed reference admitting a strictly timelike base profile in the interior of the bounded Hölder class, the matching lower bound uses an even perturbation along the true line, with folded output $Hh^2\psi((r-r_0)/h)$ supported away from $r_*$. Keeping the calibration exactly fixed, take $H$ comparable to $Lh^\beta$ inside the prior, so all signed differences are $O(Lh^{\beta+2})$. Choosing $h$ of order $(\eta/L)^{1/(\beta+2)}$ gives indistinguishable midpoint readings for two strictly timelike profiles at distance of order $L^{2/(\beta+2)}\eta^{\beta/(\beta+2)}$ modulo sign.

An adaptive fourth reference removes the separation condition on the coordinate magnitudes in exact data. After the first three coordinate references, list the nonzero magnitudes $a_i$. On the active coordinates choose weights $w_i=1,2,4$ in their listed order, using only the first two weights if the support has size two. Use a fourth normal proportional to $w_i/a_i$ on that support, with zero components elsewhere. If $D$ is the norm of this unnormalized normal, the possible squared normal components are the squares of the sums of the signed weights divided by $D^2$. They are $1,9,25,49$ divided by $D^2$ for three active coordinates and $1,9$ divided by $D^2$ for two. A single active coordinate already determines the sign class. Thus the adaptive fourth reference identifies every nonzero vector from exact readings.

For three active coordinates with $m=\min a_i>0$, this design has an energy gap at least $8/D^2\ge 8m^2/21$, regardless of ties among the $a_i$. Compute the normal from the measured positive square roots under noise. For sufficiently small noise these remain positive, the normal changes by $O(\eta)$, and the actual fourth reading is taken using that same computed normal. Its sign-class predictions from the computed coordinates have gaps $8/\widehat D^2$ or larger, and the difference between the correct prediction and the true energy for that normal is $O(\eta)$. The closest class therefore remains correct. The subsequent ratio recovery uses one of the unchanged coordinate probes. With positive $m$ it gives the same profile noise exponent, without a lower bound on separation between coordinate magnitudes.

### Can all the original comparisons miss a smooth angular variation? {#ou-clairaut-original-lapse-nonuniqueness}

`ARGUED`. Consider the original one-turn and two-turn pair at every sufficiently small scale and every rotation. There is a smooth static lapse that gives the same arrival proper time on the two routes for every such comparison, while its angular dependence persists arbitrarily close to the waist. Use only a first spherical harmonic, writing $G(u,\omega)=G_0+g(u)(\omega\cdot e_0)$ for a fixed unit direction $e_0$. On every oriented great circle the angular factor is a first harmonic. Its difference at the two route azimuths is a constant depending on the rotation and mean azimuth times $\sin d_a(u)$. Thus all those comparisons reduce to the same radial equation.

For $r=b(a)$, write $a=\alpha(r)$. Let $K_1(r,u)$ and $K_2(r,u)$ be the preceding middle and last kernels $\rho_a(u)\sin d_a(u)$. Put $f(s)=\exp(-1/s^2)$ on the negative meridian side, so $g(-s)=f(s)$ for $s>0$, and set $f(0)=0$. On the positive side seek $g(s)=q(s)$. The radial reading is
$$
I_+(q)(r)+I_-(f)(r)
=\int_0^{\alpha(r)} K_1(r,s)q(s)\,ds
+\int_{\alpha(r)}^r K_2(r,s)q(s)\,ds
+\int_0^{\alpha(r)} K_1(r,-s)f(s)\,ds.
$$
The kernels in the first two integrals agree at the split and the last-leg kernel vanishes at $s=r$. These identities cancel all moving-boundary terms in the first derivative. The second derivative gives $I_+''(q)=Bq+Dq\circ\alpha+\mathcal A q$, where $\mathcal A$ integrates the piecewise second kernel derivatives against $q$. The coefficient at $s=r$ is $B=\partial_r K_2(r,r)=\rho_a(r)H_a(r)>0$, by differentiating $K_2(r,r)=0$. The split coefficient is $D=\alpha'(\partial_r K_1-\partial_r K_2)$ at $s=a$. Differentiate the matching identity at $a=\alpha(r)$ to replace the difference of partial $r$-derivatives by $-\alpha'(\partial_s K_1-\partial_s K_2)$. At the split the latter partial derivatives differ by $2\rho_a(a)H_a(a)\cos I$, since the two half-gaps have opposite $s$-derivatives. Hence $D/B$ tends to $-2/9$ as $\alpha'(r)\to1/3$. On a sufficiently short fixed interval, $\|\mathcal A/B\|$ is small in the supremum norm. The equation $I_+''(q)=-I_-''(f)$ therefore has a unique continuous solution by contraction.

That solution is smooth and has all derivatives zero at $0$. To see this, put $Tq=-(D/B)q\circ\alpha-\mathcal A q/B$. For each $k$, equip $C^k$ with the norm $\sum_{j=0}^k\eta^j\|q^{(j)}\|_\infty$. Choose the interval short enough that $\alpha'<1$ and the undifferentiated operator has norm below $1$. In order $j\ge1$ the only term containing $q^{(j)}$ has coefficient $-(D/B)(\alpha')^j$, bounded in magnitude below $1$. Terms from movement of integration limits contain at most $q^{(j-1)}$, and integrals contain only $q$. All lower-order terms in the differentiated equations then carry a positive power of $\eta$. For each fixed $k$, sufficiently small $\eta>0$ makes $T$ a contraction. The closed subspace of functions with all derivatives through order $k$ zero at $0$ is preserved by $T$. The forcing $-I_-''(f)/B$ belongs to that subspace because $f$ has all derivatives zero there and $\alpha(0)=0$. Uniqueness in the continuous space identifies these solutions for all $k$. The positive and negative sides of $g$ thus fit smoothly.

The combined reading and its first derivative vanish at $r=0$, so the zero second derivative makes the reading identically zero. Choose $G_0>\|g\|_\infty$ and set $n=v\sqrt{G^2+c^{-2}}$ to realize the field at the common timelike speed. On the negative meridian side $f(s)>0$ for every $s>0$, so stationary rates vary with angular position at points arbitrarily close to the waist.

### Can a change of speed expose the angular variation missed by the original routes? {#ou-clairaut-second-speed-angular-mode}

`ARGUED`. Fix an oriented angular great circle. At a timelike coordinate speed $v$, suppose the proper time per unit arclength on that circle is $G_v(u,\varphi)=A(u)+g(u)\cos(m\varphi)$, where $m\ge1$ is an integer and $A,g$ are continuous. This includes the preceding first-harmonic construction on a great circle containing $e_0$. Use the same spatial routes at a second common timelike speed $w\ne v$. Set $\lambda=v^2/w^2$ and $C=(\lambda-1)c^{-2}$. The same static lapse gives
$$
G_w=F(G_v),\qquad F(x)=\sqrt{\lambda x^2+C},\qquad
F''(x)=\frac{\lambda C}{(\lambda x^2+C)^{3/2}}.
$$
Assume that both coordinate speeds $v,w$ are timelike at every angle $\varphi$ on the chosen circle for every $u\in[-a,b(a)]$ in the split. Then $F''$ has a fixed nonzero sign.

The $2m$-th Fourier coefficient of $G_w$ at $u$ is real. Integrating by parts twice in the angular variable, after substituting the $m$-fold angle, gives
$$
c_{2m}(u)=\frac{g(u)^2}{6\pi}
\int_0^{2\pi}F''(A(u)+g(u)\cos t)\sin^4t\,dt .
$$
The first integration uses $\sin(2t)=2\sin t\cos t$, and the second uses $(\sin^3t)'=3\sin^2t\cos t$. Thus $c_{2m}$ has the sign of $C$ wherever $g\ne0$ and vanishes exactly where $g=0$. If a constant $k>0$ satisfies $|F''(x)|\ge k$ for every $u\in[-a,b(a)]$ and every $x\in[A(u)-|g(u)|,A(u)+|g(u)|]$, then $|c_{2m}(u)|\ge k g(u)^2/8$.

The coefficient also gives a local calibration of the squared amplitude. Fix $u$, hold $A$ constant for this calculation, and let $C_2(g)$ be the real coefficient above. Replacing $g$ by $-g$ preserves $C_2$, so use $g\ge0$. Suppose $k\le|F''|\le K$ on the angular range covering the amplitudes being compared. For $0\le g_1\le g_2$ one has
$$
\frac{k}{8}(g_2^2-g_1^2)
\le\operatorname{sgn}(C)[C_2(g_2)-C_2(g_1)]
\le\frac{K}{8}(g_2^2-g_1^2).
$$
Indeed, write $B(g,z)=[F(A+gz)+F(A-gz)]/2$. For $0\le z\le1$, the two terms of $\partial_z\partial_g B$ are
$$
\frac{F'(A+gz)-F'(A-gz)}2+
\frac{gz}{2}\,[F''(A+gz)+F''(A-gz)] .
$$
After multiplying by $\operatorname{sgn}(C)$, their sum lies between $2kgz$ and $2Kgz$. For $V=\cos^2 t$ with uniform $t$, the coefficient is $\mathbb E[B(g,\sqrt V)(2V-1)]$. The signed $g$-derivative of $B(g,\sqrt V)$, as a function of $V$, has slopes between $kg$ and $Kg$. For any increasing function of $V$, its covariance with $2V-1$ is nonnegative by comparing two independent copies. Subtract the two linear bounds in turn and use $\mathbb E[V(2V-1)]=1/4$. This places the signed derivative $C_2'(g)$ between $kg/4$ and $Kg/4$. Integrating gives the displayed estimate. With known $A$, the doubled mode therefore gives a stable conversion from its amplitude to $g^2$. Both signs of $g$ give the same doubled reading.

Rotate the original pair on the chosen circle and take the $2m$-th coefficient of the arrival difference at speed $w$. The route azimuths $I\pm d_a(u)$ on the split portion give a common phase $2i e^{2imI}$ times
$$
\int_{-a}^{b(a)}\rho_a(u)\sin(2m d_a(u))c_{2m}(u)\,du.
$$
Choose the scale small enough that $2mI<\pi$. The sine weight is positive on the open split portion. All contributions to this coefficient then have the same sign after removing the common phase. Exact equality at every rotation forces $g=0$ on that portion. With an absolute arrival gap at most $\delta$ at every rotation, the same calculation bounds
$$
\int_{-a}^{b(a)}\rho_a(u)\sin(2m d_a(u))g(u)^2\,du\le 4\delta/k .
$$
The part before the first split is shared by both routes. For the preceding hidden first-harmonic field, changing speed exposes the angular variation at every sufficiently small comparison scale.

Two rotations suffice when the harmonic phase is known. Choose $\vartheta$ so that $m(I+\vartheta)=\pi/4$, and use $\vartheta$ and $\vartheta+\pi/m$. Averaging the two arrival differences replaces the density $F(A+gz)$ on each route by $B(z)=[F(A+gz)+F(A-gz)]/2$, with $z=\cos(m\varphi)$ at the first rotation. This function is even. For $0<z\le1$ and $g\ne0$, $B'(z)$ has the sign of $C$. For $0\le z\le1$, $|B'(z)|\ge kg^2z$. The two squared cosine values differ by $-\sin(2md_a)$. Thus the averaged arrival difference has magnitude at least $(k/2)\int_{-a}^{b(a)}\rho_a\sin(2md_a)g^2\,du$, because all pointwise contributions have the same sign. If each of these two arrival differences has magnitude at most $\delta$, the weighted integral is at most $2\delta/k$.

If the harmonic has an unknown constant phase $\chi$, use two pairs of rotations separated within each pair by $\pi/m$, with the second pair offset by $\pi/(4m)$ from the first. For one of the two pairs the absolute factor $|\sin(2m(I+\vartheta)-2\chi)|$ is at least $1/\sqrt2$. That factor multiplies $\sin(2md_a)$ with a common sign over the split. If all four arrival differences have magnitude at most $\delta$, the weighted integral is at most $2\sqrt2\,\delta/k$.

Equally spaced rotations estimate the doubled coefficient with a bounded number of readings. Put $\lambda=v^2/w^2$ as above, let $G_*=\sup_u|g(u)|$ and $A_*=\sup_u(|A(u)|+|g(u)|)$ on the split, and let $b_*>0$ be a lower bound on $\lambda(A(u)+g(u)\cos t)^2+C$ for real $t$. Choose $s>0$ such that
$$
\lambda G_*(e^s-1)[2A_*+G_*(e^s-1)]\le b_*/2.
$$
For a complex angle $t+iy$ with $|y|\le s$, the cosine changes by at most $e^s-1$. The complex squared input to the square root therefore stays within $b_*/2$ of its value at real angle $t$. Its real part stays positive, so the principal square root gives an analytic continuation of the arrival difference as a $2\pi$-periodic function of $t=m\vartheta$. On that strip its magnitude is at most
$$
M_s=2L\sqrt{\lambda[A_*+G_*(e^s-1)]^2+|C|},
$$
where $L$ is the common route length. Shifting the contour across the periodic strip by Cauchy's theorem bounds the Fourier coefficient of order $j$ by $M_s e^{-s|j|}$.

Use $N\ge5$ angles with $m\vartheta=2\pi j/N$, and compute the discrete coefficient of order $2$. The terms of orders $2+\ell N$, $\ell\ne0$, contribute a difference from the continuous coefficient of at most $2M_s e^{-s(N-2)}/(1-e^{-sN})$. Each reading error of magnitude at most $\eta$ contributes at most $\eta$ to the normalized discrete average in total. If the resulting coefficient has magnitude at most $\delta$, the continuous coefficient has magnitude at most
$$
\delta+\eta+\frac{2M_s e^{-s(N-2)}}{1-e^{-sN}} .
$$
Substituting this quantity into the doubled-coefficient bound controls the same weighted square integral. A constant unknown phase shifts the Fourier phase and leaves these bounds valid.

The pointwise density has an exact strip width. For fixed $u$, write $b=\sqrt{|C|/\lambda}$ and $g_0=|g(u)|$. If $g_0=0$, the density is constant in the angle. If $g_0>0$, its maximal symmetric open strip about the real axis has half-width
$$
s_*=
\begin{cases}
\operatorname{arcosh}((A-b)/g_0),& C<0,\\
\operatorname{arcosh}\!\left(
\dfrac{\sqrt{(A-g_0)^2+b^2}+\sqrt{(A+g_0)^2+b^2}}{2g_0}
\right),& C>0 .
\end{cases}
$$
For a complex cosine value $z$, the least absolute imaginary part of a preimage is $\operatorname{arcosh}((|z-1|+|z+1|)/2)$. This follows because the image of a horizontal line at height $y$ is the ellipse with foci $\pm1$ and sum of focal distances $2\cosh y$. When $C<0$, the positive timelike input satisfies $A-g_0>b$. The zero at input $+b$ is closer than the zero at $-b$. When $C>0$, the zeros at inputs $\pm ib$ have the same distance. Substitution gives the two expressions.

The radicand has a holomorphic square root inside the zero-free strip, which is simply connected. Choosing its positive value on the real axis fixes the branch and makes it periodic. At the nearest zero both the input and the derivative of the cosine are nonzero because $C\ne0$ and the zero is off the real axis. The radicand thus has a simple zero, across which the square root cannot be holomorphic. For the route integral one may use any $s<\inf_u s_*(u)$, with pointwise bound $\sqrt{\lambda (A+g_0\cosh s)^2+|C|}$ in place of the earlier strip estimate. This controls the sampling error without requiring a claim about which singularities survive route integration.

For $C<0$, the pointwise Fourier tail also has a sharp power prefactor. Keep $A-g_0>b>0$ and $g_0>0$. Define $r=e^{-s_*}$ and $q=\exp[-\operatorname{arcosh}((A+b)/g_0)]$, so $0<q<r<1$. With $z=e^{it}$ and $P(z)=\sqrt{(1+rz)(1+qz)}$ normalized by $P(0)=1$, factoring the radicand gives
$$
F(A+g_0\cos t)=\frac{\sqrt{\lambda}\,g_0}{2\sqrt{rq}}P(z)P(z^{-1}) .
$$
The factors are complex conjugates on the unit circle and their product is positive. Write $p_j$ for the Taylor coefficients of $P$. The coefficients of $(1+rz)^{1/2}$ have asymptotic value $(-1)^{j-1}r^j/(2\sqrt{\pi}j^{3/2})$. Convolution with the coefficients of $(1+qz)^{1/2}$ multiplies this leading value by $\sqrt{1-q/r}$. To justify the limit, split the convolution at $j/2$. Up to that index the ratios of the binomial coefficients after removing the sign are uniformly bounded, so the geometric factor $(q/r)^\ell$ gives domination. The other half is exponentially small after dividing by $r^j j^{-3/2}$. This also gives a uniform bound $|p_j|\le K_0r^j(1+j)^{-3/2}$ with $K_0$ depending on $q,r$.

The coefficient $c_n$ of $e^{int}$ in the density is $\sqrt{\lambda}\,g_0/(2\sqrt{rq})$ times $\sum_{j\ge0}p_{n+j}p_j$. The same bound allows passage to the limit term by term and gives the factor $\sum_j(-r)^jp_j=P(-r)$. In terms of the geometric strip parameter the result is
$$
c_n\sim \frac{(-1)^{n-1}\sqrt{2\lambda b g_0\sinh s_*}}
{2\sqrt{\pi}\,n^{3/2}}\,e^{-n s_*}.
$$
This is a pointwise coefficient for positive angular amplitude. Any constant phase multiplies it by the corresponding unit complex factor.

When $C>0$, the two nearest zeros contribute at the same exponential scale. Put $b=\sqrt{C/\lambda}$, and take the root $r$ with $|r|<1$ of $r+r^{-1}=2(A-ib)/g_0$. Set $R=|r|$, $D_0=\sqrt{\lambda}\,g_0/(2R)$, and $P(z)=\sqrt{(1+rz)(1+\overline r z)}$ normalized by $P(0)=1$. The conjugate factors again give the density $D_0P(z)P(z^{-1})$. Splitting the binomial convolution at its midpoint now leaves a contribution from each half. After extracting $R^n n^{-3/2}$, the absolute summability of the binomial coefficients allows termwise limits on each half. Thus
$$
p_n=\frac{(-1)^{n-1}}{2\sqrt{\pi}n^{3/2}}
\left[r^n\sqrt{1-\overline r/r}+\overline r^{\,n}\sqrt{1-r/\overline r}\right]
+o(R^n n^{-3/2}).
$$
The square roots use the boundary values of the binomial expansions. The same splitting bounds $|p_n|$ by $K_0R^n(1+n)^{-3/2}$. In the Laurent coefficient sum, each of the leading terms gains the factor $P(-r)$ or its conjugate. This gives
$$
c_n=\frac{(-1)^{n-1}D_0}{\sqrt{\pi}n^{3/2}}
\operatorname{Re}\!\left[r^n\sqrt{1-\overline r/r}\,P(-r)\right]
+o(R^n n^{-3/2}).
$$
Here $R=e^{-s_*}$. The equation for $r$ implies $0<\arg r<\pi/2$. The mean square of the cosine in the leading real part tends to $1/2$, by summing the geometric series for its doubled phase. Consequently the leading term may be small at some indices, while the limit superior of $|c_n|^{1/n}$ equals $e^{-s_*}$.

A minimum strip width at the turn gives a sharp Fourier coefficient for the arrival difference itself. Work with one harmonic in the angle $t=m\vartheta$. Fix the route scale $a$, take $C<0$, and assume $A,g$ are smooth and $g>0$ throughout the split interval. Put $s(u)=s_*(u)$ and suppose it has its unique minimum $s_0$ at $u=a$, with $s''(a)>0$. Write
$$
Q(u)=\frac{\sqrt{2\lambda b_{\rm root}\,g(u)\sinh s(u)}}{2\sqrt{\pi}},
\qquad b_{\rm root}=\sqrt{-C/\lambda}.
$$
Let $c_n(u)$ be the local coefficient with intrinsic phase zero, and write the arrival coefficient as $2i e^{in(mI-\chi)}J_n$, where $J_n=\int \rho_a c_n\sin(nm d_a)\,du$ on the split. Then
$$
J_n=(-1)^n
\frac{2\rho_a(a)Q(a)}{mH_a(a)}
\cos(nmI)\,n^{-5/2}e^{-ns_0}
+O(n^{-3}e^{-ns_0}) .
$$

The preceding real-root coefficient estimate is uniform on the compact split interval, with relative error $O(n^{-1})$. In the binomial convolution the compact interval bounds $q/r$ away from one. For indices $\ell\le n/2$, Stirling's formula gives a relative error $O((1+\ell)/n)$ in the binomial estimate for $n-\ell$. This is summable with the geometric weight. The other half is exponentially small. The Laurent coefficient sum has the same $O(n^{-1})$ relative accuracy since its tail weights are geometric. Integrating that error near the minimum, of Gaussian width $O(n^{-1/2})$, contributes $O(n^{-3}e^{-ns_0})$.

To integrate the main term, use $e^{inm d_a}$ and take its imaginary part. A smooth cutoff near $a$ changes the integral only by an exponentially smaller term. On the two sides the phase derivatives are $+mH_a$ and $-mH_a$. Integration by parts on each side gives the same boundary value $\rho_a(a)Q(a)e^{inmI}e^{-ns_0}/(inmH_a(a))$. A second integration by parts bounds the remaining integral by $O(n^{-3/2}e^{-ns_0})$ before the prefactor $n^{-3/2}$, since the $L^1$ norm of the second derivative of the localized weight times a smooth bounded factor is $O(n^{1/2})$. Taking the imaginary part yields the stated sign and power. The limit superior of $|J_n|^{1/n}$ is $e^{-s_0}$, because $|\cos(nmI)|$ is bounded below on infinitely many indices. A fixed $g>0$ and $A(u)=b_{\rm root}+g\cosh(s_0+\kappa(u-a)^2)$ with $\kappa>0$ realize these hypotheses.

An interior minimum can give a different power when the angular phase varies with meridian position. Keep the smooth positive-amplitude model with $C<0$, and now let the phase $\chi(u)$ in $g(u)\cos(m\varphi-\chi(u))$ be smooth. Suppose $s(u)$ has its unique nondegenerate minimum $s_0$ at $u_0$ strictly inside one of the two split legs. Put $\psi_\pm(u)=\pm m d_a(u)-\chi(u)$. If $\chi'(u_0)=m d_a'(u_0)$, then $\psi_+'(u_0)=0$ and $\psi_-'(u_0)=-2m d_a'(u_0)\ne0$.

The coefficient $D_n$ of the arrival difference at rotation order $n$ is
$$
D_n=e^{inmI}\int \rho_a(u)c_n(u)
\bigl[e^{in\psi_+(u)}-e^{in\psi_-(u)}\bigr]\,du .
$$
With $Q$ as above, the uniform pointwise expansion yields
$$
D_n\sim(-1)^{n-1}\rho_a(u_0)Q(u_0)
\sqrt{\frac{2\pi}{s''(u_0)-i\psi_+''(u_0)}}
\,e^{in(mI+\psi_+(u_0))}\,n^{-2}e^{-ns_0}.
$$
The square root is the one with positive real part. To obtain the coefficient, cut off near $u_0$, use $u-u_0=y/\sqrt n$ in the first phase term, and apply dominated convergence with a Gaussian bound from the strict minimum of $s$. The limiting integral is the complex Gaussian with quadratic coefficient $s''(u_0)-i\psi_+''(u_0)$. For the second phase term, integration by parts gives $O(n^{-1}e^{-ns_0})$ before multiplication by $n^{-3/2}$. The first derivative of the localized weight has $L^1$ norm $O(e^{-ns_0})$, since $s'$ vanishes simply. The rest of the split has a strictly larger minimum of $s$, so its contribution is exponentially smaller.

The leading coefficient is nonzero, so $\lim |D_n|^{1/n}=e^{-s_0}$. For an explicit family take constant $g>0$, set $A=b_{\rm root}+g\cosh(s_0+\kappa(u-u_0)^2)$ with $\kappa>0$, and choose $\chi=m d_a$ on a neighborhood of $u_0$, extended smoothly outside it. This locks the phase on one route near the minimum and leaves the other route with a nonzero phase derivative.

When both combined phases have nonzero derivatives at the interior minimum, real route integration can improve the exponential decay itself. Keep the preceding smooth model on the entire compact split interval, with $C<0$ and $g>0$. Assume $A,g,\chi$ are real analytic near the unique minimum $u_0$ of $s(u)$, strictly inside one split leg. Write $s_0=s(u_0)$ and $\psi_\pm=\pm m d_a-\chi$. If both $\psi_\pm'(u_0)\ne0$, there is an $\epsilon>0$ such that
$$
|D_n|=O\!\left(n^{-3/2}e^{-n(s_0+\epsilon)}\right).
$$
This applies in particular to constant $\chi$, because the angular velocity on either leg is nonzero.

Take a small real interval about $u_0$ within its leg. On a complex rectangle about that interval the real-root factors $r=e^{-s},q$ extend holomorphically, with $|r|<1$ and $|q/r|$ uniformly less than one after shrinking the rectangle. The binomial split used above gives $|p_j|\le K_0|r|^j(1+j)^{-3/2}$ there. The Laurent formula $\sqrt{\lambda}\,g/(2\sqrt{rq})\sum_{\ell\ge0}p_{n+\ell}p_\ell$ gives a holomorphic continuation of $c_n$ with bound $K_1 n^{-3/2}e^{-n\operatorname{Re}s}$. The prefactor uses the branch fixed on the real interval.

In each of the two complex phase integrals, shift the contour vertically in the direction of the sign of $\psi_\pm'$ on the interval. At the real line
$$
\left.\partial_y\operatorname{Re}[s(x+iy)-i\psi_\pm(x+iy)]\right|_{y=0}
=\psi_\pm'(x).
$$
This derivative has a fixed sign and a positive lower bound in absolute value on the real interval, and remains so on a sufficiently small rectangle. A fixed nonzero shift therefore raises the real decay exponent uniformly above $s_0$. At the vertical ends the strict real gap above $s_0$ persists over the shift. The remaining real portions of the split have a uniform positive gap by uniqueness of the minimum. Integrating the coefficient bound on these contours gives the stated estimate.

At one fixed scale, a single rotation cannot guarantee this detection over all signed profiles $g$. If the mean harmonic phase is an integer multiple of $\pi$, the two cosine values agree. Otherwise their difference has a fixed nonzero sign throughout the open split. Since $F$ is strictly increasing, a positive bump in $g$ on one interior interval and a negative bump on a disjoint interval contribute opposite signs. Choose the first bump small, then vary the amplitude of the second continuously to cancel the arrival difference while both speeds stay timelike. Thus the two-rotation count for a known phase is sharp in the fixed-scale model.

### How many rotations are needed at unknown phase near an angularly constant clock? {#ou-clairaut-second-speed-three-rotations}

`ARGUED`. At one fixed scale with $mI\le\pi/4$, let the harmonic phase $\chi$ be unknown and constant along the routes. Use the same second-speed model and curvature bound $k>0$. Assume $|F'''|\le M$ on the same angular range and take the amplitude $\|g\|_\infty$ sufficiently small in terms of $k,M$. Three fixed rotations suffice to detect the angular variation on the split portion. Two rotations can both give zero even when the second is chosen using the first reading.

Choose rotations with harmonic angle offsets $0,\pi/6,\pi/2$. For an unknown common phase $b=mI-\chi$, write $b_j$ for $b$ plus the three offsets, and let $s=(\sin b_j)_j$, $d=(\sin 2b_j)_j$. The component of $d$ perpendicular to $s$ has length at least a positive constant $\mu$, uniformly in $b$. At most one entry of $s$ is zero. If all three are nonzero, proportionality of $d$ to $s$ would give the same cosine at three distinct angles. If one is zero, the other two would have equal cosines only if their offsets were symmetric about that of the zero entry modulo $2\pi$. The chosen offsets exclude this. Continuity on the phase circle gives $\mu>0$.

Put $x=md_a(u)$, and define three scalar integrals over the split interval.
$$
\begin{aligned}
X&=\int\rho_a F'(A)g\sin x\,du,\\
Y&=\int\rho_a F''(A)g^2\sin(2x)\,du,\\
S&=\int\rho_a g^2\sin(2x)\,du .
\end{aligned}
$$
Taylor expansion of $F(A+gz)$ in $g$, with $z=\cos(b_j\pm x)$, expresses the vector of arrival differences as $-2sX-dY/2+\mathcal R$. The derivative in $z$ of the remainder is bounded by $M|g|^3/2$ for $|z|\le1$. Since the two cosines differ by at most $2\sin x$ and $\sin x\le\sin(2x)/\sqrt2$, the remainder vector has norm at most $C M\|g\|_\infty S$ for a numerical constant $C$. The curvature has constant sign, so $|Y|\ge kS$. Orthogonal projection to $s^\perp$ gives an arrival vector of norm at least $k\mu S/4$ when $C M\|g\|_\infty\le k\mu/4$. The bound holds for every $\chi$. If the three true arrival differences all have magnitude at most $\delta$, then $S\le4\sqrt3\,\delta/(k\mu)$.

For any deterministic two-rotation procedure, fix the angles it would choose after zero readings. Choose $\chi$ so the first mean harmonic angle is zero. The first rotation then gives zero for every profile. At the second rotation either the two cosines again coincide or opposite bumps cancel its one arrival difference as above. The bumps can be arbitrarily small and supported inside the split. This makes the response indistinguishable from that of $g=0$ even at exact precision.

When the split angles are shorter, the same three rotations work at any amplitude allowed by timelikeness. Put $c_j=\cos b_j$ and $s_j=\sin b_j$, and let $\nu=\min_b\max_{j<\ell}|s_js_\ell(c_j-c_\ell)|$. The argument for the perpendicular component gives $\nu>0$. For every phase select a pair attaining the maximum. Its sines have magnitude at least $\nu/2$ and its cosines differ by at least $\nu$.

If $mI\le\nu/4$, each endpoint $\cos(b_j\pm x)$ lies within $x\le\nu/4$ of $c_j$. The cosine intervals of the selected pair are therefore ordered and separated by at least $\nu/2$. At each $u$, let $M_j$ be the divided difference of $F$ between the two inputs $A+g\cos(b_j+x)$ and $A+g\cos(b_j-x)$, using $F'$ at a coincident input. If $\Delta_j$ is the arrival difference at rotation $j$, then
$$
\frac{\Delta_j}{s_j}-\frac{\Delta_\ell}{s_\ell}
=-2\int\rho_a g\sin x\, (M_j-M_\ell)\,du.
$$
Each divided difference is the average of $F'$ on its input interval. Put $D=|c_j-c_\ell|$. The two input intervals are separated by at least $|g|(D-2x)\ge |g|D/2$. Where $g\ne0$, the sign of $M_j-M_\ell$ is the sign of $Cg(c_j-c_\ell)$, and its magnitude is at least $k|g|D/2$. After multiplication by $g$, the sign is independent of $u$. Multiply the last display by $s_js_\ell$ and use $|s_js_\ell|D\ge\nu$. If all three arrival differences are at most $\delta$ in magnitude, this gives $\int\rho_a g^2\sin x\,du\le2\delta/(k\nu)$. The three angles are fixed regardless of phase. The pair used in the proof only certifies that some reading detects the variation.

### When do two unknown-phase rotations suffice after a baseline measurement? {#ou-clairaut-second-speed-baseline-rotations}

`ARGUED`. Fix a scale and assume that $G_v=A+g(u)\cos(m\varphi-\chi)$ on the chosen circle has a constant angular mean $A>0$. Suppose the original routes have equal arrival readings at speed $v$ for every rotation on that circle. At the second speed $w$, two fixed rotations detect any nonzero continuous signed $g$ on the split, when $mI\le1/(4\sqrt2)$. The two speeds must be timelike throughout the angular range. The amplitude is subject to these physical bounds.

Put $x=md_a(u)$. The first-speed arrival difference at rotation $\vartheta$ is $-2\sin b\int\rho_a g\sin x\,du$, where $b=m(I+\vartheta)-\chi$. Equality for every rotation gives $\int\rho_a g\sin x\,du=0$. At the second speed choose rotations separated by $\pi/(4m)$. At least one has $|\sin(2b)|\ge1/\sqrt2$, so $|\sin b\cos b|\ge1/(2\sqrt2)$ and $|\cos b|\ge1/(2\sqrt2)$. On that rotation the two cosines $\cos(b\pm x)$ have the sign of $\cos b$ and magnitude at least $|\cos b|/2$.

Let $M_b(u)$ be the divided difference of $F$ between $A+g\cos(b+x)$ and $A+g\cos(b-x)$. It is the average of $F'$ over the two input values, with the derivative used for equal inputs. Constancy of $A$ allows the first-speed identity to subtract $F'(A)$, giving the second-speed arrival difference
$$
\Delta_b=-2\sin b\int\rho_a g\sin x\,[M_b(u)-F'(A)]\,du .
$$
If $k$ is the curvature lower bound on the full angular range, then $|M_b-F'(A)|\ge k |g\cos b|/2$. Where $g\ne0$ its sign is that of $Cg\cos b$, so the integrated terms after multiplication by $g$ have one sign. It follows that
$$
|\Delta_b|\ge\frac{k}{2\sqrt2}\int\rho_a g^2\sin x\,du.
$$
For one fixed rotation an unknown phase can make $b=0$, in which case both arguments of $F$ agree at every position. At this scale, two disjoint smooth bumps with opposite coefficients can satisfy the single linear baseline moment for any $m$. The smooth first-harmonic field invisible at the first speed gives a nonzero admissible profile, even when first-speed equality is imposed at all sufficiently small scales. Its angular orientation can realize that phase on the chosen circle.

### How does error in the first-speed calibration affect the test? {#ou-clairaut-second-speed-calibration-error}

`ARGUED`. Use the same two rotations separated by $\pi/(4m)$, with $mI\le1/(4\sqrt2)$. At each rotation record the signed arrival differences $\Delta_v,\Delta_w$ at the two speeds. For a constant angular mean $A$, form $P=\Delta_w-F'(A)\Delta_v$. This cancels the term proportional to the first-speed difference for every profile. At the rotation with $|\sin b\cos b|\ge1/(2\sqrt2)$, the divided-difference estimate gives
$$
|P|\ge K S,\qquad
K=\frac{k}{2\sqrt2},\quad S=\int\rho_a(u)g(u)^2\sin x\,du .
$$
If the two corrected observations each have magnitude at most $\delta$ and the absolute errors at speeds $v,w$ are at most $\varepsilon_v,\varepsilon_w$, then $S\le(\delta+\varepsilon_w+|F'(A)|\varepsilon_v)/K$.

For a varying angular mean $A(u)$, use a fixed scalar $c_0$ in the correction and put $\mu=\sup_u|F'(A(u))-c_0|$. Write $W=\int\rho_a(u)\sin x\,du$. Compared with subtracting the local $F'(A(u))$, the corrected gap changes by at most $2\mu\sqrt{WS}$ by Cauchy–Schwarz. With $\eta=\delta+\varepsilon_w+|c_0|\varepsilon_v$ we obtain
$$
K S\le\eta+2\mu\sqrt{WS},\qquad
S\le\frac{2\eta}{K}+\frac{4\mu^2W}{K^2}.
$$
Thus the first-speed readout error enters linearly into the weighted-square bound, while a small uniform error in the derivative used for correction contributes quadratically.

If the same constant-mean model holds along the full route and $A$ is unknown, measure one route's individual proper times at the first speed in two rotations separated by $\pi/m$. Let $L$ be its actual length. The angular term in the density changes sign pointwise, so the sum of the two readings is $2AL$. If each reading has absolute error at most $\varepsilon_\tau$, the mean estimated from the sum has error at most $\varepsilon_\tau/L$. If $|F''|\le B$ over the interval between the true and estimated means, the resulting coefficient error is at most $B\varepsilon_\tau/L$. Every first-speed route difference cancels the common term $AL$. The individual readings retain it.

### How does arrival noise limit angular clock-rate recovery? {#ou-clairaut-reflected-lapse-noise}

`ARGUED`. Fix one angular Fourier mode $m>0$, one reflection parity, and a sufficiently short measurement interval $[0,R_m]$ in the [reflected construction](#ou-clairaut-reflected-lapse-rigidity). Let $q$ be the radial profile of that mode and write $J(r)$ for the corresponding normalized arrival difference. Suppose $\|q\|_{C^\beta}\le L$, where $0<\beta\le1$ and the norm includes the supremum, and that each reading of $J(r)$ has absolute error at most $\delta$. As $\delta/L\to0$, the optimal worst-case supremum error for $q$ has order
$$
L^{2/(2+\beta)}\delta^{\beta/(2+\beta)} .
$$
The constants can depend on the mode, the parity and the route interval. In a single-mode experiment, a pair of rotation angles in quadrature recovers the angular coefficient up to a fixed factor in the error bound.

To see the upper bound, differentiate the arrival integral twice. The coefficient of $q(r)$ is bounded away from zero. After division by it, the delayed term has coefficient of absolute value at most $1/2$ and the integral has norm at most $C_mR_m$. Choose $R_m$ small enough to absorb both terms in the supremum bound. This gives $\|q\|_\infty\le C\|J''\|_\infty$. The terms proportional to $q(r)$ and $q(\alpha(r))$ are Hölder since their coefficients and the split position are smooth. Each integral of a twice-differentiated kernel is Lipschitz in $r$, by bounded first derivatives of the kernel on its own piece and bounded motion of its integration limits. This gives $\|J''\|_{C^\beta}\le C\|q\|_{C^\beta}$. For any two profiles compatible with the same observations, their arrival differences differ by at most $2\delta$ at the sampled points. Take an equally spaced grid of mesh comparable to $h$ over $[0,R_m]$. At each interior grid point, the centered second difference divided by the squared mesh is the average of $J''$ against a triangle of width twice the mesh. The difference of the two $J''$ values is therefore bounded by $C(\delta/h^2+Lh^\beta)$. Hölder continuity extends the bound between grid points and to both endpoints. Set $h=(\delta/L)^{1/(2+\beta)}$. Selecting any compatible profile attains the stated order with $O(1+R_m/h)$ readings.

For the lower bound take opposite perturbations $A\psi((u-u_0)/h)$, with $u_0$ interior, $A$ a constant times $Lh^\beta$, and a nonzero smooth $\psi$ supported in $(-1,1)$ of integral zero. For the original kernel $K(a,u)=\rho_a(u)\sin(m d_a(u))$, each piece has $|\partial_u K|\le |\partial_u\rho_a|+m\rho_a H_a$, bounded on the fixed regular belt. The same bounds up to a factor of two apply to the parity kernels. They match at the split and vanish at the outer moving endpoint, so their zero extensions to $[0,R_m]$ are uniformly Lipschitz. Subtract their values at $u_0$ under the integral and use the mean-zero bump. The two profiles then differ in their readings by at most $CAh^2$ on the whole interval. Taking $h$ to be a sufficiently small multiple of $(\delta/L)^{1/(2+\beta)}$, midpoint replies make them indistinguishable at every scale, including adaptively chosen scales. On the positive side set the Fourier coefficient $g_m=q/2$ and extend it by the chosen parity. Use $G=G_0+2g_m(u)\operatorname{Re}((\omega_x+i\omega_y)^m)$ on the sphere, with $G_0>2\|g_m\|_\infty$. Then $n=v\sqrt{G^2+c^{-2}}$ realizes both profiles while keeping the speed strictly timelike.

### How does the inverse error depend on the angular mode? {#ou-clairaut-reflected-lapse-mode-noise}

`ARGUED`. Keep the previous bounded-error model and choose the scale interval $[0,R_m]$ with $R_m=\varepsilon/m$, where $\varepsilon>0$ is a sufficiently small geometric constant. Put $E=L^{2/(2+\beta)}(\delta/m)^{\beta/(2+\beta)}$. Uniformly for $m\ge1$, the optimal worst-case error has order
$$
\begin{cases}
\min\{L,\max(E,m\delta)\}, & \text{even profile},\\
\min\{Lm^{-\beta},E\}, & \text{odd profile}.
\end{cases}
$$
The constants can depend on the fixed geometry and on $\beta,\varepsilon$. The transition occurs when $\delta$ has order $Lm^{-(1+\beta)}$. In the odd case, $q(0)=0$ limits the size of the entire profile on the short interval.

Write $J''=Bq+Dq\circ\alpha+\mathcal A q$ using the two derivatives of the moving-boundary formula. Geometry makes $B(r)=m\rho_{\alpha(r)}(r)H_{\alpha(r)}(r)$ comparable to $m$. The first three scale derivatives of each piece of the original kernel are bounded by constants times $m,m^2,m^3$, respectively, by the chain rule for $\sin(md_a)$ and smoothness of $\alpha,\rho_a,H_a$. Thus the ratio $D/B$ differs from its value at zero by $O(mr)$, and the integral operator after division by $B$ has norm $O(mR_m)$. Taking $\varepsilon$ small gives $\|q\|_\infty\le C m^{-1}\|J''\|_\infty$ with a constant independent of $m$.

Let $Q=\|q\|_\infty$. For two scales separated by $h$, the change in $J''$ is at most $C(mLh^\beta+m^2hQ)$. The first two terms in $J''$ use the Hölder bound on $q$ and the smooth motion of $\alpha$. The integrated terms use a third scale derivative of order $m^3$ over length $R_m$, plus the $O(h)$ change of the integration intervals. For two profiles that fit the observations at a grid of mesh comparable to $h$, the centered second differences and the supremum inverse bound give
$$
Q\le C\bigl(\delta/(mh^2)+Lh^\beta\bigr)+CmhQ
$$
for the profile difference, with $L$ and $\delta$ doubled in the constants. Absorb the last term by using a sufficiently small multiple of $R_m$ as the largest mesh. If $\delta\le Lm^{-(1+\beta)}$, take $h$ comparable to $(\delta/(mL))^{1/(2+\beta)}$ with a fixed small multiplier. Otherwise take $h$ comparable to $R_m$. The cap $L$ in the even case and $L R_m^\beta$ in the odd case follow from the prior.

For the lower bound at small noise, use the interior mean-zero perturbations above. The kernel is $O(m)$-Lipschitz in $u$, including at the split and the zero extension, so a bump of width $h$ and amplitude $A$ changes every reading by at most $CmAh^2$. Taking $A$ comparable to $Lh^\beta$ yields the order $E$. At larger noise, an even constant profile of magnitude comparable to $\min(L,m\delta)$ changes each reading by at most a constant times its magnitude divided by $m$. In the odd case take a ramp proportional to $L R_m^\beta\,u/R_m$, with a small fixed multiplier to satisfy the Hölder bound. Its readings are $O(Lm^{-(1+\beta)})$. In both cases opposite profiles with a common midpoint observation give the lower bound.

### How many scale readings are needed at one angular mode? {#ou-clairaut-reflected-lapse-reading-count}

`ARGUED`. Fix the mode $m$, the reflection parity and the short interval $[0,R_m]$ from the inverse estimate. Allow at most $N\ge3$ readings of $J$, each with absolute error at most $\delta$. Let $E_{\rm noise}$ be the preceding error bound for the selected parity, with its dependence on $m,L,\delta$. For a Hölder radius $L$ and $0<\beta\le1$, the optimal worst-case supremum error of deterministic recovery has order
$$
\max\{L(R_m/N)^\beta,\ E_{\rm noise}\}.
$$
The constants are uniform in $m,N,L,\delta$. At low noise take at most $N$ equally spaced points with mesh comparable to $\max\{R_m/N,(\delta/(mL))^{1/(2+\beta)}\}$, capped by $R_m/2$. At each interior grid point the centered second difference controls the difference of two compatible second derivatives by $C(\delta/h^2+mLh^\beta+m^2hQ)$, where $Q$ is the supremum profile difference. Every point, including either endpoint on a three-point grid, lies within $h$ of an interior grid point. The inherited modulus for $J''$ extends the same bound to the whole interval. Dividing by $m$ through the inverse estimate and absorbing $CmhQ$ gives $Q\le C(\delta/(mh^2)+Lh^\beta)$. The extra Hölder error from the measurement budget has order $L(R_m/N)^\beta$. At high noise use the three-point grid or the prior bound as in the preceding argument. At zero noise use the $N$-point grid.

To obtain the reading-budget lower bound, fix the sequence of scales the procedure chooses when every answer is zero. In an interior subinterval of $[0,R_m]$, pack $N+1$ disjoint smooth bumps $b_j$, each of height one and of width comparable to $R_m/N$. The $N$ or fewer prescribed real readings, restricted to their span, give a linear map with a nontrivial kernel. Choose a kernel vector $c_j$ with $\max_j|c_j|=1$. The profile $\sum_j c_jb_j$ has supremum one, and its Hölder seminorm is at most $C(N/R_m)^\beta$. On one support this is the rescaled bump bound. Across different supports, compare each value with the intervening zero boundary. Scale the profile by a sufficiently small multiple of $L(R_m/N)^\beta$. It and its opposite fit the prior and produce zero along the entire measurement sequence. Each is supported away from the waist, so parity extension preserves the Hölder bound up to a fixed factor. A positive angularly constant background for $G$ gives admissible clock rates and contributes zero to the route difference. The argument includes adaptive scale selection because each reply remains zero and therefore fixes the next scale. Their difference gives the budget term. The preceding noise lower bounds give the other term.

## A common mounting and observation times on symmetric waist routes {#ou-waist-mounting-time-tolerance}

Use the same [six-prime gates and quartic click response](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md).

`MODEL` With all 64 addresses held at equal weight, can recalibrating the mounting alone make the routes agree? Keep the original spherical endpoints and constant speed. The legs of the two-turn route subtend central angles $\epsilon,b,\epsilon$. Both legs of the one-turn route subtend $p=\epsilon+b/2$. Multiplying each angle by the waist radius $r_0=(\sqrt2-1)/2$ gives its physical length. The central angles satisfy $\tan(b/2)=(1+\sqrt2)\tan\epsilon$. Apply the same left quaternion multiplication to every mounting on the second instrument. The endpoint click curves first agree at all angles when $\epsilon=\pi/8$. Then $b=\pi/2$ and $p=3\pi/8$. With the mountings unchanged the maximum endpoint gap is about $0.00724150$. Left multiplication of the second mounting by $(1+i)/\sqrt2$ removes the gap. For axial endpoint rotors $e^{i\theta_1},e^{i\theta_2}$, agreement requires $\theta_2\equiv\pm\theta_1\pmod{\pi/4}$. Before the first intersection both angles increase and $\theta_1>\theta_2$. Setting their sum equal to $\pi/4$ reduces to $(1+\sqrt2)y^3+2y-1=0$, where $y=(1+\sqrt2)\tan^2\epsilon$. Its unique positive root $y=\sqrt2-1$ gives the stated leg length. [Proof and interval checks for the first matching endpoints](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342083659)

`ARGUED / CERT` The sampling times now matter. Fix $\epsilon=\pi/8$. If both the start and the endpoint are retained with one mounting recalibration across both times, the smallest attainable peak click gap is $c/(15\sqrt{1+c^2})\approx0.00719916$, with $c=(112\sqrt2-127)/289$. For time labels $j$, put $a_j=\cos(4\theta_{1j})$ and $b_j=\cos(4\theta_{2j})$. Optimizing a common mounting change amounts to minimizing $\max_j(a_j^2+b_j^2-2a_jb_jy)$ over $-1\le y\le1$, taking the square root and dividing by 30. Both angles vanish at the start, so exact agreement there forces $y=1$. [One mounting change across labeled times](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342172012)

The rational waist routes with terminal spins proportional to $(745,144,0,0)$ and $(756,65,0,0)$ give a separate two-exposure test. Start both at the unit spin and use a single labeled 64-address distribution on each route at both times. Impose a total variation budget $d\ge0.2850489$ between those distributions. Keeping the relative left mounting $g=(2+i+j)/\sqrt6$ fixed across the two exposures gives a minimum worst-direction click gap $0.00323116<E_g<0.004$. Under aligned mountings the corresponding optimum is $1616757120/331500729121\approx0.00487708$. For the upper bound, a pair of rational tables at distance $0.2850489$ makes the two signed bounds at each time positive quartics on the unit sphere, certified by four positive definite Gram matrices. For the lower bound, a signed average of 16 start directions and 20 end directions separates the two 64-address ranges for all table pairs. Using the ten quadratic monomials in the four coordinates, one recovers all 35 quartic coefficients for each matrix and finds its ten leading principal minors positive. The integer weights in the lower-bound certificate have absolute sum 999999. Measure mounting distance by the shorter arc to either sign on the unit quaternion sphere. Squared overlap changes by at most this distance, and the click probability has derivative of magnitude at most $8/3$ with respect to squared overlap. Thus the optimal gap is $8/3$-Lipschitz in mounting distance. A neighborhood of radius $0.00032890674662348$ radians around $g$ therefore retains a positive gap strictly below the aligned optimum. [Rational tables and the four Gram matrices](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344018382) · [The 36-direction separator](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344100694)

Return to the symmetric routes with outer legs $\epsilon=\pi/8$ and uniform weights on both 64-address tables. Choose one relative left mounting for the whole record. Close the traversed path back to the start along the shortest great-circle arc at each instant, then read its axial transport in the same initial frame. Keeping the instruments aligned minimizes the largest gap over the whole journey, giving approximately $0.00786043$. The maximum occurs at angular distance $5\pi/8$, or $5/6$ of the total time, just as the two-turn route finishes its middle leg. Put $t=\tan(3\pi/16)\tan(\pi/8)$ and $C(t)=(1-6t^2+t^4)/(1+t^2)^2$. At that time the coefficients are $C(t)$ and $1/\sqrt2$. Both are positive, so their absolute difference divided by 30 bounds the error from below for every common recalibration. Split at the turning times. On the three nonconstant pieces the gap is the absolute value of a rational function of the half-angle tangent measured from the start of that piece, with positive denominator. Bounds on 1, 3 and 54 closed subintervals, respectively, control the values away from the turning point. On the two pieces meeting there, the derivative signs put the peak at their common endpoint. This gives the matching upper bound for aligned instruments. [Spherical areas and peak-gap certificate for the complete journey](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342259285)

One can retain the full history while allowing the second instrument to move its time labels. Keep all 64 addresses equally weighted. The second clock may use any continuous, strictly increasing time map fixing both endpoints and differing from the first, constant-speed clock by at most a fraction $\gamma$ of the total duration. Let $E_\epsilon(\gamma)$ be the infimum over these maps and common mounting recalibrations of the worst click gap over times and mountings. With $K=1+\sqrt2$ and $P=1+K$, for every $0\le\gamma\le1$,
$$
E_\epsilon(\gamma)=\frac{K^2}{15}\max\{K^2-4,\,(K-1-2P\gamma)_+^2\}\,\epsilon^4+O(\epsilon^6).
$$
The first term comes from the fixed endpoint. The second comes from an intermediate reading that the second clock cannot reach in time. Once the allowed shift reaches $[\sqrt2-\sqrt{2\sqrt2-1}]/[2(2+\sqrt2)]\approx0.00908264$ of the duration, the fourth-order coefficient reaches its endpoint floor. With zero allowance the most distinguishable time tends to fraction $0.91421356$ of the journey. The largest time shift needed to reach the endpoint floor occurs at a fraction tending to $0.89604829$. [Clock readings on shrinking arcs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342464328) · [Endpoint threshold and the two distinct times](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342872762)

Rescale the duration to $T=2P$ and put $D=T\gamma$. Two increasing squared response profiles $F,J$, each with an initial zero plateau, govern the fourth-order discrepancy. For a peak bound $H$, omitting the common probability factor, every feasible clock must satisfy $F(y)-J(\min\{T,y+D\})\le H$. Take $H$ to be the maximum of the left side. Keep the original time when $F(y)\le H$. Otherwise advance the second clock to $\max\{y,J^{-1}(F(y)-H)\}$ using the inverse beyond its plateau. The resulting clock is continuous, strictly increasing and fixes both endpoints. The discrepancy in the opposite direction also stays below the same bound. The normalized remainders of both actual area profiles are $O(\epsilon^2)$ uniformly over the full time interval. Every admissible clock takes values in that interval, so the same bound holds after composition. It survives the infimum over clocks uniformly for $0\le\gamma\le1$. [Lower bound and one clock attaining it for every time budget](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343101992)

If each instrument can also choose one address distribution to use for the entire route, a second part of the timing discrepancy becomes observable. Align their coordinate axes and bound the total variation between their two 64-address distributions by $\delta\epsilon^4$. For the same time budget $\gamma$, set $D=2P\gamma$ and define the largest positive and negative fourth-order shape differences by their magnitudes
$$U=\tfrac14K^2\max\{K^2-4,(K-1-D)_+^2\},\qquad L=\frac{P^2(K-D)_+^2}{16(P^2-1)}.$$
Match the two routes by their fractions of final shape after matching the initial plateaus linearly. Clamping this increasing clock to the permitted time band attains both bounds at once. Optimizing the two fixed tables on $[-L,U]$ gives the limiting worst click gap divided by $\epsilon^4$ as $(4U-\min\{3\delta,4U(U-L)/(3U+L)\})/15$. For $\delta=2$, time budgets of $0$, $1$, $10$ and $36$ percent give coefficients $0.563249$, $0.516224$, $0.497319$ and $0.473638$. [Joint optimization for intermediate calibration budgets](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343524765)

For a finite outer leg $0<\epsilon\le\pi/8$ put $b=2\arctan[(1+\sqrt2)\tan\epsilon]$ and $T=2\epsilon+b$. Write $v_1>v_2$ for the two final shapes $v(t)=t^2/(1+t^2)^2$, where $t$ is the half-area tangent. With a total variation budget of at least $4(v_1-v_2)/9$, the start and finish together impose a worst click gap of $8(v_1-v_2)/45$. To attain that same gap over the whole route the least time budget is exactly $1/2-\epsilon/T$. The first route stays at zero shape until halfway, the second only until $\epsilon/T$. With endpoint-optimal tables, comparing a zero first shape with a positive second shape strictly raises the gap. Matching normalized progress on the increasing parts of the routes attains the bound, with maximal clock displacement exactly at the end of the first plateau. The required fraction is $1/3$ at $\epsilon=\pi/8$ and tends to $1/(2\sqrt2)$ on shrinking arcs. For uniform address tables the smaller threshold of $0.908264$ percent above concerns the positive peak alone. [Finite-arc proof and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343640738)

When mounting directions themselves must be prepared from native gates, the permitted reference changes what the instrument can resolve. With uniform address weights and the same left mounting $g=\exp(i\pi/8)$, every axial waist spin gives probability $19/30$ on the four coordinate lines and $41/60$ on the eight native sign lines. Write a mounting as $z+wj$ with $z,w$ complex. The transport-dependent term is proportional to $\operatorname{Re}(z^4+w^4)$. On all twelve native lines $z^4+w^4$ is real, and the chosen mounting multiplies it by $i$. Thus each of these settings gives the same single-exposure click probability throughout both routes. [Exact twelve-line calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344478828)

One reference waist $W=(180+19i)/181$ per setting suffices to distinguish the routes whenever $\gamma<1/2-\epsilon/T$, even for arbitrary fixed address distributions and unknown fixed mountings on the two instruments. Use the 25 listed directions among the native lines and $LWR$ for native $L,R$, at the start and halfway along the first route. Set $t_*=\tan(\epsilon/2)\tan([T(1/2-\gamma)-\epsilon]_+/2)$. Some reading differs by at least $v(t_*)/(75\sqrt{10})$. At one of the two epochs the degree-four spherical harmonic click difference has root-mean-square value at least $2v(t_*)/(15\sqrt5)$. The evaluation Gram matrix $K$ of the 25 directions has $K-I/8$ positive definite by exact rational principal minors, transferring that bound to a measured direction. Together with the blind mounting, this determines the minimum worst-case number of calls to $W$ per setting when the observations consist of one-click probabilities indexed by direction and time. The optimal worst-case call count per setting is one. Twenty-five directions suffice for this construction. The minimum number of directions remains open here. [Two-epoch mean-square bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344346387) · [Reachable settings and the frame bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344420646)

Paired observations can reveal correlations caused by reusing a gate address. In the same blind mounting with uniform weights, use only the coordinate line $h=1$. Suppose the initial spin is the identity, the later one is proportional to $(1,t,0,0)$, and both clicks are independent given their addresses. Retain the first address for the later exposure with probability $\rho$, otherwise redraw uniformly. Both marginal click rates are $19/30$, but the probability of two clicks is smaller than its value at $t=0$ by $2\rho t^2(t^2+18)/(225(1+t^2)^2)$. At equal-clock halfway the first route still has $t=0$ and the second has $t=\tan(\epsilon/2)\tan(b/4)>0$. Thus one native line suffices in this paired experiment at positive retention. [Joint probability with a retained gate address](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344766934)

### How can a clock read the transported line through an unknown mounting and six unknown phases? {#ou-waist-route-clock-port-roles}

`MODEL / ARGUED` Choose an equal-time pair whose terminal transported lines are orthogonal. At outer leg angle $\epsilon=\pi/8$, reflect the one-turn route in the plane of the common return great circle, so the two oriented areas have opposite signs. With a common starting tangent, put $t_2=\sin(\pi/8)$ and $t_1=(1-t_2)/(1+t_2)$. The terminal lines then make an angle of $2(\arctan t_1+\arctan t_2)=\pi/2$. Choose a reference line parallel to the first, and use labeled readings to recover the doubled-angle direction of the line being measured. Let $s=+1,-1$ label the two routes. At address $n$ set $b_n=1$ for the transported line and $b_n=0$ for the reference. With a common mounting angle $\tau$ and actual height $\gamma$, the recovered direction is $A_n=s^{b_n}\exp(i\tau+2i\gamma\log n)$. Measure transport at 6 and the reference at 5, 10 and 3. Since $6\cdot5=10\cdot3$, the quotient $A_6A_5/(A_{10}A_3)$ gives $s$ exactly.

To allow faults, take the 21 pairwise products of $1,2,3,5,7,11,13$ as addresses. In the model with six freely varying prime phases, each candidate chooses its own six phases and one common mounting. Use shortest circular distance on $\mathbb R/\mathbb Z$ in doubled-angle turns, with the same absolute error allowance at each good port. Allow $f$ arbitrarily wrong ports and $e$ erasures at known positions. The two candidates may have different faulty ports, leaving at most $q=2f+e$ positions that need not agree. Conversely, assign the mismatches to the two fault sets and the erasures, and take a short-arc midpoint on each remaining port. For $q=0,1,2,3,4,5$, the best noise half-widths in the recovered doubled-angle phases over all assignments of transport and reference ports are $1/8,1/8,1/10,1/12,1/16,1/16$ of a turn. Smaller errors separate the routes, and at the threshold a common report is possible. Exactly $99\,840$ labeled assignments attain all six thresholds. One measures transport at $2,5,6,11,14,15$ and the reference elsewhere.

Regard the seven numbers as vertices and each address as an edge. Write $x_i$ for the difference between the candidate phases at vertex $i$, in turns, absorbing half the relative mounting angle into every vertex. Discard up to $q$ mismatched edges. On each remaining edge $ij$ some integer $k_{ij}$ must satisfy $|x_i+x_j-k_{ij}-b_{ij}/2|\le\delta$. The candidates can split the discrepancy, so the measurement half-width is half the least feasible $\delta$. Fixing the edges and integers and making a positive and a negative copy of each vertex gives difference constraints on 14 vertices. They are feasible precisely when there is no negative cycle. A simple cycle alternates between the two sides, so its length $L\le14$ is even and its weight is a half-integer plus $L\delta$. A threshold must therefore be zero or $k/(2L)$. Taking every $x_i=1/8$ gives $\delta\le1/4$, leaving 19 distinct candidates. For each rational threshold put $Q=\operatorname{lcm}(2,\operatorname{den}(\delta))$. Shortest-path potentials lie on the $1/Q$ grid, and halving the difference of the positive and negative potentials gives feasible phases on the $1/(2Q)$ grid. Half-turns at individual vertices, a common quarter-turn and vertex permutations reduce the $2^{21}$ tables to 27 orbits. Enumerating seven grid phases with repetition and counting the changes required on their edges leaves two simultaneously optimal orbits, with combined labeled multiplicity $99\,840$. If each candidate uses one unrestricted real height across its ports, the two candidates may fit different heights. Then the absence of a nonzero integer relation among prime logarithms makes its six phases dense on the torus. Minimizing the maximum circular distance over the finitely many choices of surviving ports gives a continuous function. Its minimum on the compact torus is the infimum on the dense orbit. The same half-widths thus give suprema for a single real height, with the following endpoint behavior for the displayed six-transport assignment. For $q=0,1$ equal heights and a quarter-turn mounting difference attain the endpoint. For $q=2,\ldots,5$ one has $0<\delta<1/4$. At a free-phase optimum at least three retained ports attain $\delta$, since any two distinct edge sums $x_i+x_j$ are linearly independent and can be adjusted to decrease up to two tight errors at once. With distinct heights, the phase differences at three tight addresses $n_1,n_2,n_3$ would be rational modulo one, forcing $\log(n_2/n_1)/\log(n_3/n_1)$ to be rational. Their three distinct binary exponent vectors are noncollinear, so unique prime factorization excludes this. At equal heights both roles survive and their least prediction discrepancy is $1/4$. The last four endpoints can therefore only be approached. [Route quotient, port assignments and the noise thresholds](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7358611030)

## The height window for shrinking symmetric routes on the waist sphere {#ou-shrinking-equal-time-height-window}

Use the same [six-prime gate readings on the equal-time routes](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md).

**What happens to the critical window when both routes shrink?** `ARGUED / CERT` Both routes follow short great-circle arcs on the waist sphere of radius $r_0=(\sqrt2-1)/2$. The three legs of the two-turn route subtend central angles $\epsilon,b,\epsilon$, with $\tan(b/2)=(1+\sqrt2)\tan\epsilon$. Each leg of the one-turn route subtends $\epsilon+b/2$. Multiplying these angles by $r_0$ gives the physical lengths. At each positive $\epsilon$ the routes share an ordered pair of endpoints whose separation varies with $\epsilon$. The three-leg route turns through a right angle at each of its two joins, and the two-leg route turns through a right angle at its join. Close each route by the shortest great-circle arc from the common endpoint back to the common start. Choose the branches for which the two small oriented areas have the same sign, and orient the common frame so that both are positive. With $p=\epsilon+b/2$, the one-turn and two-turn transport rotors have the form $(1,t,0,0)/\sqrt{1+t^2}$ with $t_1=\tan^2(p/2)$ and $t_2=\tan(b/2)\sin\epsilon$, respectively. Travel at a common constant speed. Keep the six-prime gates and quartic click response, redrawing height and address afresh for each exposure. For every $0<\epsilon\le1/256$, the first concentric closed window in which the routes can choose their own height weights to match all single-click mounting probabilities has half-width $\gamma_{701}-1000\approx64.07155107171854$. It contains zeros 598 through 701. Supports of ten and thirteen heights work throughout the entire leg-length range, with weights that depend on $\epsilon$. [Geometry of the shrinking equal-time routes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338117575)

Put $x=\tan^2\epsilon$. Exact elimination among the homogeneous quartic coefficients gives 21 independent coordinates. Near $x=0$, eleven start with constants, eight at first order and two at second order. For each of the two rotors above, $t=xq(x)$ with $q$ real analytic at zero. A coordinate of order $d$ has the form $t^dP(t)/(1+t^2)^2$ for a polynomial $P$. Elimination sets each lower coefficient to zero exactly. Division by $x^d$ thus gives the extension $q(x)^dP(t)/(1+t^2)^2$ at zero, allowing closed interval bounds there and preserving the matching conditions at every positive leg length. Before zero 701 enters, a fixed linear functional in these rescaled coordinates strictly separates all available heights on the two routes. Once it enters, the 21 matching conditions and two unit-mass constraints determine the 23 weights on the selected supports. Write $M$ for this matrix and $b_*$ for the right hand side. The separation before the threshold is an exact distinction at positive leg length. At $\epsilon=0$ both rotors are the identity, and choosing the same height gives identical reports.  Eight closed intervals $[j,j+1]/512000$, $j=0,\ldots,7$, cover $0\le x\le1/64000$. On each, invert the midpoint matrix to obtain $P$ and the central solution $c=Pb_*$. The check $\|I-PM\|_\infty<1$ gives the componentwise error bound $\|P(b_*-Mc)\|_\infty/(1-\|I-PM\|_\infty)$ by the Neumann series. Every weight exceeds $0.0004048$ throughout. The same cover keeps the separating margin above $0.002642$ over heights 598 through 700. [Separating functional and positive weights across the full range](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340775370)

Narrower windows that still contain a height have two different resolution scales. Write $R$ for the half-width. For each pair of preparations take the supremum of the single-click probability difference in absolute value over all mountings, and let $D$ be the minimum over the pairs. The first usable height enters at $R_0=1000-\gamma_{649}\approx0.20842844$. For $R_0\le R<\gamma_{657}-1000$ one has $0.0001172x<D<1.334x$. From the entry of zero 657 until just before the entry of zero 701, one has $0.00658x^2<D<20.020x^2$. In both regimes a linear combination of readings at 21 physical mountings separates the preparations. A shared height suffices for the first upper bound. For the second, ten and eleven heights on the respective routes match the first 19 coordinates exactly, leaving the two coordinates of second order.  Each preparation ranges over the probability simplex on the available heights, and the mounting over all unit quaternions. For the first lower bound, multiply the separating combination by $x$ and express it in physical probabilities. Its coefficient absolute-value sum, after removing the common factor $2/15$, is at most $0.92517$, and the original rescaled margin exceeds $0.00081326$. For the second bound multiply by $x^2$, with coefficient sum at most $0.053437$. For normalized margin $M$ and the corresponding coefficient absolute-value sum $W$, some mounting has a raw probability gap of at least $(2/15)xM/W$ in the first window and at least $(2/15)x^2M/W$ in the second. [Physical probability bounds in all three windows](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341030465)

Fix a worst-case error probability $0<\delta<1/2$ and choose each route's preparation before any observations. As the outer legs shrink, the required exposure counts in the first two regimes are $\Theta_\delta(\epsilon^{-4})$ and $\Theta_\delta(\epsilon^{-8})$, respectively. For the upper bounds, take independent exposures at the 21 mountings and apply a concentration bound to the empirical click rates. The preparations for each lower bound have Bernoulli probabilities greater than $3.8\times10^{-9}$ and at most $5/6$ at every mounting. The relative entropy of one observation is at most a constant times the squared probability-gap bound. The chain rule for relative entropy carries this lower bound on sample size over to mountings chosen adaptively from the past. Once zero 701 enters, preparations matching every mounting have identical laws for every finite adaptive history under independent height draws. [Two-sided bounds for resolution and exposure counts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340935278) · [Linear separation and sampling bounds in the narrow window](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341030465)

### Can the doubled arrival coefficient recover the squared amplitude with unknown phase? {#ou-clairaut-reflected-squared-amplitude}

`ARGUED`. Use the original and reflected Clairaut comparisons, a known angular mean $A(u)$, and a single real angular profile $g(u)$ with unknown constant phase $\chi$. Use a known closed amplitude interval at each position, with both common speeds strictly timelike throughout the corresponding angular range and one curvature lower bound $k>0$ on those ranges. Put $c(u)=\operatorname{sgn}(C)c_{2m}(u)$ for the local doubled coefficient with phase zero. Then $c\ge0$, and the local secant estimate shows that the map from $g^2$ to $c$ has inverse Lipschitz constant at most $8/k$ at each $u$.

Use radii small enough that $2mI<\pi$. The original arrival coefficient has magnitude
$$
2J_+(r),\qquad
J_+(r)=\int_{-a}^{b(a)} \rho_a(u)\sin(2m d_a(u))\,c(u)\,du,\qquad r=b(a).
$$
Every integrand is nonnegative. The unknown phase multiplies the Fourier coefficient by a complex number of modulus one. The reflected comparison likewise has coefficient magnitude $2J_-(r)$, with $c(-u)$ in place of $c(u)$. The magnitude therefore gives each integral directly. Their sum and difference are the two real parity operators at index $2m$, acting on $c(u)+c(-u)$ and $c(u)-c(-u)$ on the positive side.

Suppose the two estimated complex coefficients have absolute errors at most $\eta$, including both measurement and finite-angle sampling error. Taking magnitudes changes each normalized integral by at most $\eta/2$, so each parity reading has error at most $\eta$. On a sufficiently short fixed radial interval assume the two parity profiles have Hölder exponent $\beta$ and norm at most $L$. The preceding arrival inverse estimates recover each profile to supremum error of order at most $L^{2/(2+\beta)}\eta^{\beta/(2+\beta)}$ at small noise. Recover $c$ by taking half the sum or half the difference, then clip the estimate at each $u$ to the closed coefficient interval given by the amplitude prior and invert the local map. The squared amplitude inherits the same error order with an additional constant $8/k$. The absolute value $|g|$ then has error at most the square root of the squared-amplitude error.

### What if the harmonic phase varies with meridian position? {#ou-clairaut-variable-phase-magnitudes}

`ARGUED`. Take $G_v(u,\varphi)=A(u)+g(u)\cos(m\varphi-\chi(u))$ with $g\ge0$. The signed doubled coefficient at the second speed is now $z(u)=c(u)e^{-2i\chi(u)}$, with $c$ from the preceding comparison. Remove the known geometric factor $2i e^{2imI}$ and the sign of $C$ from each arrival coefficient, using the same angular orientation in the reflected comparison. If reflected rotations are recorded by their absolute departure azimuth $\beta=\vartheta+I$, first multiply that Fourier coefficient by $e^{2imI}$ to express it in the common rotation parameter $\vartheta$. The resulting complex integrals have the same real kernel as before and act on $z(u)$ and $z(-u)$. Their sum and difference invert by the same radial equations, applied to real and imaginary parts. Taking $|z(u)|$ and using the local amplitude inverse then recovers $g(u)^2$. A single unknown angular origin shared by all readings multiplies both integrals and the reconstructed $z$ by one constant unit factor, leaving $|z|$ unchanged.

Keeping only the two magnitudes loses squared-amplitude information, even for smooth fields with known constant $A$ and the same derivatives at the waist. To construct two fields, choose an amplitude $g_*>0$ in the interior of a strictly timelike range and write $c_*>0$ for its signed doubled coefficient. Restrict to even complex profiles $z(-u)=z(u)$. On the positive side let $T$ be the original radial integral on these profiles, so it is half the even parity operator on the profile $2z$. The reflected integral has the same value. Choose the belt short enough that the kernel is positive inside the split and the inverse for the even parity equation is a contraction after two scale derivatives. Let $z_0=c_*$ and $Y_0=Tz_0$. For $r>0$ prescribe
$$
Y_\varepsilon(r)=e^{i\varepsilon\exp(-1/r^2)}Y_0(r).
$$
Extend the phase by zero at $r=0$. The forcing $(Y_\varepsilon-Y_0)''$ is smooth, has every derivative zero at $0$, and is $O(|\varepsilon|)$ in supremum norm. The even Volterra equation gives a unique $z_\varepsilon$ with $Tz_\varepsilon=Y_\varepsilon$. Indeed, solve the twice-differentiated equation for $z_\varepsilon-z_0$ by the even contraction. Its delay satisfies $\alpha'<1$ on a short belt, and the undifferentiated normalized delay coefficient has magnitude less than one there. In each weighted $C^k$ norm the top derivative of the delay term gains $(\alpha')^k$, and all other new terms involve lower derivatives. Choosing the weights as in the [smooth original-pair construction](#ou-clairaut-original-lapse-nonuniqueness) makes the map contractive on profiles with derivatives through order $k$ zero at $0$. The two initial conditions at $r=0$ then give the prescribed undifferentiated integral. Thus $z_\varepsilon-z_0$ is smooth with all waist derivatives zero, its even extension is smooth, and its supremum is $O(|\varepsilon|)$.

For sufficiently small $\varepsilon$, $z_\varepsilon$ stays in a disk about $c_*$ that excludes zero. Set $\chi=-\arg(z_\varepsilon)/2$ there and invert $c(g^2)=|z_\varepsilon|$. The local secant bound and $g_*>0$ give a smooth inverse on a neighborhood of $c_*$. The resulting lapse agrees with the constant-amplitude field to every meridian order at the waist. The circle model extends to the angular sphere by using $\operatorname{Re}(e^{-i\chi(u)}(\omega_x+i\omega_y)^m)$ in place of the cosine. This angular factor has magnitude at most one, so the same timelike margin applies.

The two fields give identical coefficient magnitudes for both comparisons at every measured scale on the chosen circle. If $|z_\varepsilon|=c_*$ on any belt about the waist, the identity $|Tz_\varepsilon(r)|=Tc_*(r)$ at every scale contained in that belt is equality in the integral triangle inequality. Its nonnegative weight is positive for every $0<u<r$ on the even profile, so continuity forces a constant complex phase on $[0,r]$. These intervals are nested. This would give one constant phase for the prescribed outputs near $0$, whereas $\varepsilon\exp(-1/r^2)$ varies on every such interval for sufficiently small nonzero $\varepsilon$. The squared amplitudes therefore differ arbitrarily near the waist.

The same loss occurs for real-analytic fields. Replace the flat phase by $\varepsilon r^2$ and keep the even profiles. The waist geometry is analytic and even in the meridian variable. The analytic implicit equation for $a=\alpha(r)$ gives an odd function with $\alpha'(0)=1/3$. In the folded integral on $[0,r]$, each piece of the kernel changes sign under $(r,u)\mapsto(-r,-u)$. The sign from $du$ then makes $T$ preserve evenness. To invert analytically, use a small complex disk about $0$. The split and outer integrals follow straight segments with endpoints $0,\alpha(r),r$ inside that disk. In the twice-differentiated equation, $B$ stays away from zero and $D/B$ approaches $-1/9$ at $0$. The differentiated integral kernels stay bounded and the segments have length $O(|r|)$. This gives the same contraction in the supremum norm on even holomorphic profiles, and thus an even analytic $z_\varepsilon$ for $Y_\varepsilon=e^{i\varepsilon r^2}Y_0$.

The first change in squared amplitude can be located explicitly. Put $B_0=2m\rho_0(0)H_0(0)$. For even $j$, the leading term of the folded integral on $u^j$ is $B_0t_jr^{j+2}$, where
$$
t_j=\int_0^{1/3}\frac{2}{3}x^j\,dx+\int_{1/3}^1(1-x)x^j\,dx
=\frac{1-3^{-j-2}}{(j+1)(j+2)}.
$$
The two weights come from the inner and outer parts when $u=rx$. In $z_\varepsilon/c_*$ the coefficient of $u^2$ is $i\varepsilon t_0/t_2$, and the real part of the coefficient of $u^4$ is $-\varepsilon^2t_0/(2t_4)$. The higher terms of the kernel acting on the preceding $u^2$ term have purely imaginary coefficients and do not enter this real part. Consequently
$$
\frac{|z_\varepsilon(u)|^2}{c_*^2}
=1+\varepsilon^2\left[\left(\frac{t_0}{t_2}\right)^2-\frac{t_0}{t_4}\right]u^4+O(u^6).
$$
The bracket is strictly positive by Cauchy–Schwarz for $1$ and $x^2$ in the positive measure defining the $t_j$. In this analytic family the local squared amplitude differs already at fourth order, while both arrival magnitudes still coincide at every scale.

## Endpoint-axis and conjugacy measurements in one equal-time comparison

Fix the regular waist point and use the physical chart with meridian coordinate $h\lambda$ and angular coordinate $R\exp_{\omega_0}^{-1}\omega$, where $h=1/\sqrt2$ and $R=h-1/2$. The induced metric is $h^2\,d\lambda^2+(h\cos\lambda-1/2)^2\,d\omega^2$. Write $e_m,e_a,e_z$ for the oriented orthonormal frame. Set $\sigma=(1+x^2)^{-1/2}$, $\kappa=-x\sigma$, $m=\kappa e_m+\sigma e_a$ and $p=\sigma e_m-\kappa e_a$. The scope is two actual right joins and equality of the product of their three consecutive normal overlaps with the endpoint normal overlap. The one-join competitor follows the waist and then a meridian. Both the actual and normal joins of that competitor are orthogonal. Work in a geodesically convex waist neighborhood. Close each path by the common direct geodesic to its start and use the axis in the direction $\mathcal L^{-1}D$, where $D$ is the scaled endpoint and $\mathcal L$ is the waist curvature operator on oriented areas. The eigenvalues of $\mathcal L$ on the meridian and angular axes are $1/R^2$ and $1/(hR)$ respectively.

For each positive ordinate of a zeta zero on the line given by [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), take the endpoint normal overlap $w_\gamma=2\gamma/\sqrt{1+4\gamma^2}$ and write $g=\gamma^{-2}$. If $Q=D_m^2/h^2+|D_{\rm ang}|^2/R^2$, the quadratic overlap deficit at geometric scale $\varepsilon$ is $\varepsilon^2Q/2$ and the Cayley scale is $\varepsilon^2=g/(4Q)+O(g^2)$. With outer difference $d_\perp$ and sum $p$, the three-leg area is $d_\perp\times(zm+p/2)/2$. Dotting the area with $D=p+zm$ gives $-x\beta z/4$. For the curvature contraction, its denominator is $\|\mathcal L^{-1}D\|=hR^2\sqrt Q$. Thus the signed coefficient along the endpoint axis is $-x\beta z/(16hR^2Q^{3/2})$ when $d_\perp=\xi p+x\beta e_z$. This formula also gives its finite normalized derivative at the collapsed shapes below. For a positive unit quaternion lift $(w_i,v_i)$ the $SO(3)$ skew vector is $2w_i v_i$. Its leading term is twice the leading imaginary quaternion term.

### Equal conjugacy class on the short-outer branch {#ou-body-waist-endpoint-and-radius-null}

`ARGUED` Keep the normalized outer sum $p$ and allow an outer difference $\xi p+\beta_0 e_z$. Write $x=-\kappa/\sigma>0$ and $q=(R/h)^2$. At zero middle length put $L=\sigma-\kappa$, $d_0=L^2-1$, and $c=(q+x^2)\sigma^2$. The leading clock gives $\beta_0^2=c(1-\xi^2)$. The length constraint with foci $\pm p$ gives $\xi^2/L^2+\beta_0^2/(L^2-1)=1$, so
$$
\xi^2=(c-d_0)/(c-d_0/L^2),\qquad \beta_0^2=c d_0^2/(L^2c-d_0).
$$
Here $0<q<1$. For sufficiently small positive $x$ one has $0<d_0<c$ and $0<\xi^2<1$. The leading squared-radius ratio of the three-leg loop to the angular-first loop at zero middle length is
$$
\mathcal R_0(x)=\frac{(q+x^2)^2}{q[(1+x)^2(q+x^2)-2x(1+x^2)]}
=1+\frac{2(1-q)}q x+O(x^2).
$$

At small $x$ the angular triangle on scale $\varepsilon x/R$ is $0,(b_0,1),(1,0)$, with normalized latitudes $0,b_0\varepsilon/h,\varepsilon/h$. Here $b_0=0$ for short outer leg first and $b_0=1$ for long outer leg first. Put $\ell=\varepsilon/h$. On a leg joining different limiting latitudes, the angular parameter has density proportional to $(h\cos\lambda-1/2)^{-2}$ in latitude. Its average of $\sin\lambda$ is
$$
m(\ell)=\ell/2+\left(\frac h{12R}-\frac1{24}\right)\ell^3+O(\ell^5).
$$
For equal limiting latitude the average is the sine at that latitude. The angular triangle's signed area contributes $-1/2$ in units of $(\varepsilon x/R)^2$. In the basis $(e_a,e_z)$ its dimensionless side increments are $(b_0,1),(1-b_0,-1),(-1,0)$. Their ordered determinants are $-1,1,-1$. The mixed generator of each leg is its calibrated increment rotated by $e_m\times$ and weighted by $m_i$. In the product of transports, the commutator for the later leg on the left contributes minus half the corresponding ordered determinant. If the three averages are $m_1,m_2,m_3$, the angular-sphere area and ordered mixed rotations give meridian skew component
$(\varepsilon x/R)^2[-1+m_1m_2-m_1m_3+m_2m_3]/2$ at order $x^2$. The angular component along $e_a$ is $(\varepsilon x/R)(m_2-m_1)$ at order $x$. The analyzer's angular component is $(h/R)x+O(x^2)$. Using $(0,m,m)$ on the short-first branch gives the coefficient $B_s=h^2(1+h/R)/(192R^2)$ of $x^2g^2$ in the signed gap. Using $(m,\sin\ell,m)$ on the long-first branch gives $h^2(1/4-h/(12R))/(16R^2)$, which is negative.

For the short-first branch set $\xi=-\sqrt{1-x^2d}$, $\beta_0=x\beta$, and the middle length parameter $z=xw$. Add $xa m$ and $xb m$ independently to the two outer legs. In the scaled chart the vertices are
$$
O=0,\quad B=\tfrac12[(1+\xi)p+x\beta e_z]+xa m,\quad
C=B+xwm,\quad D=p+x(a+b+w)m .
$$
Use actual chart scale $\varepsilon$. The divided first join uses the factors $x$ and $xw$ from its two logarithms in scaled coordinates. The geodesic logarithm is analytic and vanishes on coincident endpoints. Since $C-B=xwm$, division by $xw$ therefore extends through $w=0$. The waist meridian reflection together with angular geodesic symmetry sends $\varepsilon$ to $-\varepsilon$ with base differential $-I$. The divided constraints and the based transports are analytic in $\varepsilon^2$. At the second join divide the middle logarithm by $xw$, then divide its inner product with the long leg by $x$. The last division is analytic because at $x=0$ the limiting middle direction is angular and the long leg is meridional. At the degenerate base, the first two divided inner products are $-a,-b$ in the flat chart, so they solve $a=b=0$.

The endpoint-product defect has factors $\varepsilon^2x^2$. At $x=0$ the short legs vanish and the first-order motion is angular, pairing to zero with the meridian endpoint normals. At zero physical scale, after solving the right joins, the remaining divided clock equation is $\beta^2=q d+4(1-q)w$ at $x=0$. The length gap divided by $x$ extends because the short lengths have positive analytic factors times $x$ and $xw$. Its leading value after the right joins is $1-\beta/2$. Order the remaining equations as length then clock. The Jacobian in $(a,b,\beta,d)$ after the preceding eliminations has diagonal $-1,-1,-1/2,-q$ at $(\varepsilon,x,w)=(0,0,0)$ and $(a,b,\beta,d)=(0,0,2,4/q)$. The endpoint calibration then solves $\varepsilon^2$ analytically in $(g,x,w)$, since $Q>0$.

The signed projection divided by $x^2g$ is analytic. At $x=0$ both loops are meridian returns. Their first angular variation rotates only in meridian–angular planes, so its contraction with the limiting meridian analyzer is zero. The $w$ derivative at the origin is $-h^2/(8R^2)$, from the signed volume term. The $g$ derivative is $B_s$ from the preceding transport calculation. Exact axial equality therefore solves $w=w(g,x)$, with $w(0,x)=0$ and $w(g,0)=C_*g+O(g^2)$ for $C_*=(1+h/R)/24$.

On this graph both imaginary radii divided by $xg$ extend to positive analytic functions. At $x=0$ the first divided join gives $a=0$ at finite scale. The length equation gives $\beta/2=1+b$, since the long meridian leg changes only to second order in $x$. At first order in $x$, the two short legs have zero mixed rotation. The long leg and return have the same unequal-latitude average $m(\ell)$. In the three-leg loop their angular displacements sum to $-we_a-(\beta/2)e_z$. In the angular-first loop only the return contributes mixed rotation, with angular displacement $-(1+b+w)e_a$. Thus their extended radius ratio at $x=0$ is exactly $\sqrt{(1+b)^2+w^2}/(1+b+w)$. Its derivative along the axial-null graph in $g$ is $-C_*$ at zero. The $x$ derivative of the radius ratio at the origin is $(1-q)/q$ from $\mathcal R_0^{1/2}$. A second simple-root argument therefore gives
$$
x(g)=\frac{C_*q}{1-q}g+O(g^2),\qquad
z(g)=\frac{C_*^2q}{1-q}g^2+O(g^3).
$$

For sufficiently large positive zero ordinates both short legs have positive length, of orders $\gamma^{-3}$ and $\gamma^{-5}$, beside the long $\gamma^{-1}$ leg. The two routes have the same endpoint, actual length, constant-speed times, endpoint-normal product, signed axis component, and loop conjugacy class. The angular-first loop has zero imaginary projection on the endpoint axis, so both loops now give identical probabilities for every $s_\theta=(\cos\theta,\sin\theta u)$. The angular-first route lies in the totally geodesic plane fixed by reflection through the meridian and endpoint angular direction. Its rotation axis is normal to the plane, which contains $u$. The exact skew equality then gives zero axial imaginary part for the other loop too, since the lift has positive scalar. Their imaginary directions in the common physical frame tend to orthogonal axes after division by $xg$. Thus the complete transport difference has order $g^2=\gamma^{-4}$.

### Relative transport in a shared physical frame {#ou-body-waist-double-null-relative}

`ARGUED` On the equal-radius and equal-axis branch, $x/g\to(\sqrt2-1)/24$ and $z/g^2\to(2\sqrt2-1)/576$. Each imaginary magnitude is $(\sqrt2/384)g^2+O(g^3)$ and the two directions approach orthogonal axes. For the two registered lifts,
$$
\delta=\arccos\langle q_1,q_3\rangle
=\frac{\sqrt2 h}{16R}\frac{C_*q}{1-q}g^2+O(g^3)
=\frac{g^2}{192}+O(g^3).
$$
The relative loop $q_3\bar q_1$ has scalar part $\cos\delta$ in any shared frame. It records a relation between the two transports when each single-loop conjugacy class is the same.

With the frame registered, the leading directions are $v_1/|v_1|\to-e_z$ and $v_3/|v_3|\to e_a$, as obtained by applying $e_m\times$ to the angular increments above. A Hurwitz half-unit with positive $e_a,e_z$ signs gives a probability gap of order $\sin\delta$. With a calibrated common flip rate bounded away from $1/2$ and $0<\rho\le1/4$, the optimal fixed shot budget is $\Theta(\gamma^8\log(1/\rho))$, including the lower bound for arbitrary adaptive unit probes. All endpoint-axis-plane references have exactly equal probabilities on this branch.

When the experiment can run the relative loop, a scalar reference compares it with identity by testing rare failure probabilities $0$ and $\sin^2\delta=g^4/36864+O(g^5)$. With calibrated independent flip probability $b_\gamma$ and gain $c_\gamma=1-2b_\gamma>0$, the observed failure rates are $b_\gamma$ and $b_\gamma+c_\gamma\sin^2\delta$. In the squared difference of failure square roots, the denominator $(\sqrt{b_\gamma}+\sqrt{b_\gamma+c_\gamma\sin^2\delta})^2$ is comparable to $b_\gamma+\sin^2\delta$ uniformly for $0\le b_\gamma<1/2$, since $b_\gamma+c_\gamma\sin^2\delta=b_\gamma(1-2\sin^2\delta)+\sin^2\delta$. The summed Bernoulli affinity deficit is of order $c_\gamma^2g^8/(b_\gamma+g^4)$. Thus this scalar protocol needs $\Theta(c_\gamma^{-2}(\gamma^8+b_\gamma\gamma^{16})\log(1/\rho))$ reports. With an unknown reference frame and the same calibrated flip rate, three native half-units with independent imaginary directions recover the small imaginary part of the relative loop with $\Theta(c_\gamma^{-2}\gamma^8\log(1/\rho))$ reports. At $b_\gamma=1/2$, every report has probability $1/2$ in both cases.
