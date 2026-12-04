# Paired Tolerance on the Full Observer Quotient

### Sharp paired tolerance on the observer quotient {#ou-native-prime-normalizer-sharp-tolerance}

For the same paired frames $X_aY_bZ_c$ and $X_aY_bX_c$, let $d_N$ be the minimum rotation angle over the signed-permutation actions $Q\mapsto A Q B^{-1}$ and $Q\mapsto A Q^{\mathsf T} B^{-1}$ of the full observer normalizer. Here $X,Y,Z$ denote right-handed rotations about $i,j,k$ and $A,B$ are proper signed coordinate permutations. Then, in normalized angular Haar measure,

$$m\{d_N\le r\}=\frac{4\sqrt2+1}{\pi}r+O(r^{3/2}\log(2/r)).$$

For the same actual positive zero ordinates with multiplicity and cutoff $(0,T]$, the critical-line Landau box gives $\mu_T\{d_N\le r\}\ll r+1/\log T$. The Haar asymptotic holds for $\mu_T$ with the same coefficient when $r\to0$ and $r\log T\to\infty$.

For a fixed direct action, bi-invariance reduces the comparison to $Y_b V(c) Y_{-b}$ versus $L(a)$, with $V=Z_c B X_{-c}$ and $L=X_{-a}A X_a$. Using a lift $(w,x,y,z)$ of $B$, the moving radius $\rho$ of the lifted $b$ circle satisfies

$$2\rho^2=(x+z)^2+\big((x-z)\cos c-(w+y)\sin c\big)^2.$$

Use both signs of the target lift. A radius-$O(r)$ cap cuts any such circle in $b$ with normalized length $O(\min(1,r/\rho))$. For $A\ne I$ the target radius, the norm of the $i,k$ projection of $L$, is bounded below or has simple sine zeros in $a$. Thus its required upper bound $\rho+O(r)$ costs $O(\rho+r)$ in $a$. Together these bounds give $O(r)$ at every fixed $c$.

Three cases give linear terms. For $A=I$, exact matches require $B=Z_{-c}X_c$. Its lift has coordinates $(\cos^2(c/2),\cos(c/2)\sin(c/2),-\sin^2(c/2),-\cos(c/2)\sin(c/2))$. The binary octahedral units have one, two or four nonzero coordinates. In the four-coordinate case all magnitudes are $1/2$, so the matches occur just at the four $c$ quarter-turns. Their distance profile is $2\arccos(\cos^2((c-c_0)/2))$, giving half-width $r/\sqrt2+O(r^3)$. A circle of identically zero radius instead gives $B=Y_{-\pi/2}$ and $V=B$. Its matches occur when $A=X_{a_0}B X_{-a_0}$, so $a_0$ runs through four quarter-turns with the same distance profile and half-width.

For the other direct actions, a nonconstant $L(a)$ has a nonconstant $j$ component. At fixed $c$ with $\rho>0$, matching the corresponding component of $V$ up to sign allows finitely many $a$. Dominated convergence using the circle cap, then the uniform $O(r)$ bound at fixed $c$, gives $o(r)$. If $L$ is a nonidentity constant it rotates about $i$. A positive-measure set of exact matches in $c$ requires the scalar and $j$ components of $V$ to be constant, with the latter zero. Their difference is $w-y$ and their sum is $(w+y)\cos c+(x-z)\sin c$. Hence $w=y=0$ and $x=z$, which gives $B$ lifted by $(i+k)/\sqrt2$ and $A=X_\pi$. The rotating axis meets $\pm i$ at $b=\pi/4\bmod\pi$, and the local distance is twice the $b$ offset. These two intervals have half-width $r/2$. The other constant targets give $o(r)$ by the same circle domination.

For a transposing action the reduced comparison is $Y_b V Y_b$ versus $L$, with $V=Z_c B X_a$ and $L=X_{-a} A X_{-c}$. In Spin this rotates the $\operatorname{span}(1,j)$ projection and fixes the $\operatorname{span}(i,k)$ projection. The moving radius satisfies $2\rho=|Z_{-c}j+B X_a j|$. When the two coordinate planes of these unit circles differ, their opposite-vector coincidences are isolated and transverse, so $1/\rho$ is integrable in $a,c$. When the planes coincide, $V i=\pm k$. If $A$ preserves the $j,k$ plane, $L i=\pm i$. The spatial distance between $V$ and $L$ is then at least $\pi/2$, and the spinor sandwich moves $V$ by at most $2\rho$ in chord. This excludes all sufficiently small $\rho$. If $A$ changes the $j,k$ plane, the target radius $\rho_L$ has sublevel area $O(\delta^2)$ at threshold $\delta$, from $2\rho_L=|X_a j+A X_{-c}j|$ and the distinct-plane case. Closeness forces $|\rho-\rho_L|\ll r$. For $\rho\le r$ this costs $O(r^2)$, and a dyadic layer of size $\delta\ge r$ costs $O(\delta^2)\,O(r/\delta)$. The contribution with $\rho\le\delta_0$ is $O(r\delta_0+r^2)$.

Exact matching of the fixed $i,k$ projections of $V$ and $L$ occurs on a null set in $(a,c)$. Indeed for either sign, absorb the sign in the lift $(u,s,t,v)$ of $A$. In the order $\cos(a/2)\cos(c/2)$, $\cos(a/2)\sin(c/2)$, $\sin(a/2)\cos(c/2)$, $\sin(a/2)\sin(c/2)$, the projected coefficient pairs are $(s,v),(-u,t),(-u,-t),(-s,v)$ for $L$ and $(x,z),(-y,w),(w,-y),(-z,-x)$ for $V$. Identity of the pairs would force both lifts to vanish. The nontrivial projected differences have null zero sets by the one-variable trigonometric root bound and Fubini. For $\rho$ bounded below, the circle bound and dominated convergence give $o(r)$. For small $\rho$, use the integrable inverse radius or the small-radius estimates above. Thus the transposing actions contribute $o(r)$.

The residual estimates also give an explicit error term. For a nonconstant direct target, matching its $j$ component costs $O(\sqrt r)$ in $a$, including at an extremum. Where $\rho<\sqrt r$, the allowed $c$ length is $O(\sqrt r)$ and the uniform bound at fixed $c$ is $O(r)$. On the remaining range the inverse-radius integral is $O(\log(2/r))$, giving $O(r^{3/2}\log(2/r))$. For a constant nonprincipal direct target the target radius is positive. The $b$ cap costs $O(r)$, and the nonconstant $j$ component condition costs $O(\sqrt r)$ in $c$. A constant $j$ component either excludes the comparison for small $r$ or belongs to the classified principal family.

For either sign in a transposing comparison, a nonzero fixed-component difference is $F(c)\cos(a/2)+G(c)\sin(a/2)$. At fixed $c$ a width-$r$ sublevel around zero costs $O(\min(1,r/\sqrt{F^2+G^2}))$ in $a$. One nonzero coefficient among $F,G$ is a half-angle sinusoid with simple zeros. Integrating gives area $O(r\log(2/r))$. For $\rho\ge\sqrt r$ the $b$ cap multiplies this by $O(\sqrt r)$, while for $\rho<\sqrt r$ the small-radius estimates above cost $O(r^{3/2})$. Thus the Haar remainder is $O(r^{3/2}\log(2/r))$.

The three families of coordinate intervals have cross intersections of Haar mass $O(r^2)$. They give linear coefficients $2\sqrt2/\pi$, $1/\pi$ and $2\sqrt2/\pi$. For actual zeros, the positive product Fejér majorant enlarges each fixed action threshold by $O(1/\log T)$ and bounds its mass by a constant times the enlarged Haar mass. The one-variable interval approximation gives the principal bands with error $O(1/\log T)$ each. The cross intersections have mass $O((r+1/\log T)^2)$ by the two-variable majorant. This proves the stated actual-law bound and the asymptotic above the angular resolution of the Landau box. [Sharp height Landau input](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

At critical angular width let $L=\log T$ and let $k$ be a real even Schwartz function with Fourier support in a sufficiently small fixed interval. Then

$$
\mathbb E_T k(Ld_N)
=\frac{4\sqrt2+1}{2\pi L}\int_{\mathbb R} k(u)\,du+O(L^{-3/2}\log L).
$$

Let $d_a,d_b,d_c$ be the minimum distances within the three principal families. For each residual action its actual sublevel at $2^j/L$ is $O(((2^j+1)/L)^{3/2}\log L)$ while the radius is small. Summing over dyadic shells with the Schwartz weights shows that removing the residual actions from the minimum changes the expectation by $O(L^{-3/2}\log L)$. Replacing the resulting minimum test by the sum of the $d_a,d_b,d_c$ tests costs $O(L^{-2})$. Each discarded summand is supported in expectation by the rapid-decay envelope of the larger distance in a pair, whose joint sublevel is $O((r+1/L)^2)$.

Periodize the profile $k(\sqrt2 L\,\delta)$ at the four centers of each outer axis and $k(2L\,\delta)$ at the two middle-axis centers. These profiles lie in the Landau box by the small support assumption. For the two outer axes the cubic distance error costs $O(L^{-3})$ in expectation, using Schwartz derivative bounds and the uniform $O(L^{-1})$ mass of intervals of length $L^{-1}$. For the middle axis the profile is exact near its centers. The Haar integral of a single periodized profile with slope $s$ is $(2\pi s L)^{-1}\int_{\mathbb R}k$. The prime-power density changes the expected value by $O(L^{-2})$. Summing gives the displayed coefficient.

The hard count at a fixed radius $\lambda/L$ equals the sum of three one-axis hard counts up to $o(L^{-1})$. Their total leading coefficient requires information beyond the fixed Landau box. Indeed one may add or subtract a sufficiently small fixed multiple of $\cos(4m_L a)$ from the bounded prime-power-corrected density, where $m_L/L$ tends to a positive constant and the harmonic is outside the box. The two densities share all box coefficients. A choice of the constant with nonzero sinc value changes the $a$-band mass by a nonzero multiple of $L^{-1}$. The other principal bands integrate out that harmonic, and their intersections and the residual actions have mass $o(L^{-1})$ for both densities.

### Logarithmic size of the residual tube {#ou-native-prime-normalizer-logarithmic-remainder}

The ten principal bands account for the linear term. Outside those bands the Haar mass is $\Theta(r^2\log(2/r))$. Here the two-sided estimate refers to the full observer normalizer, including transposition.

For a direct pair, use the lifts and moving radius $\rho$ above and put $C(c)=V_0+V_j$. Then $V_0-V_j=w-y$ and $2\rho^2=(x+z)^2+C'(c)^2$. A regular scalar match restricts $c$ to length $O(r)$ and the earlier fixed-$c$ bound contributes $O(r)$ from $a,b$. At a scalar tangency the $c$ length is $O(\sqrt r)$. If $x+z\ne0$ and $L_j$ varies, the $a$ length is $O(\sqrt r)$ and the $b$ cap costs $O(r)$. For a constant nonidentity $i$-axis target, a scalar tangency also requires $V_j=0$. Thus $-4wy=(x-z)^2$ and the target scalar is $w-y$ up to sign. A nonconstant extremum rules out scalar zero. A binary octahedral unit with $|w-y|=1/\sqrt2$ has one nonzero coordinate among $w,y$ and one among $x,z$, so it fails the displayed identity. Scalar magnitude one is the principal $A=I$ case.

At a tangency with $x+z=0$ and nonconstant $C$, $\rho$ is comparable to the $c$ offset. Small $\rho$ forces the $i$ coordinate of $L$ to be zero. Its moving radius is then the absolute value of a nonzero sinusoid for the residual pair. The sharper radius condition $|\rho_L-\rho|\ll r$ costs $O(r)$ in $a$ near the simple zeros, and integrating the $b$ caps costs $O(r\log(2/r))$. Finally, when $C$ is constant one has $w=-y$, $x=z$, $V=B$. The residual positive-radius case could have a tangent $L_j$ match only if the $i$ coordinate $s$ of $L$ obeyed $s^2=2x^2$. For $w,x\ne0$ this would require an octahedral unit of scalar magnitude $1/2$ with $s^2=1/2$, whereas such a unit has all four coordinate squares $1/4$. The cases $w=0$ or $x=0$ give principal pairs, regular levels, or a fixed gap. This covers the direct residual actions.

For transposition, when $\rho_V$ is bounded below the fixed-projection constraint has area $O(r\log(2/r))$ and the $b$ cap costs $O(r)$. At a joint zero of the moving projections with matching fixed projections, choose matching signs so that $V=L=V_0$. The spinor is pure in $\operatorname{span}(i,k)$. If $B\operatorname{span}(j,k)$ differs from $\operatorname{span}(i,j)$, then $V_0i$ has zero $k$ component and the spinor is $\pm i$ or $\pm k$. In this case $A$ preserves the $j,k$ plane. If the $V$ planes agree, $V_0i=\pm k$ and the spinor is a signed $(i\pm k)/\sqrt2$, so $A$ changes the $j,k$ plane. Exactly one pair of planes is distinct, giving an isolated zero. Away from fixed neighborhoods of these finitely many zeros, compactness rules out small-radius matches.

Write $\alpha=a-a_0$, $\delta=c-c_0$. The two rotations are $Z_\delta V_0 X_\alpha$ and $X_{-\alpha}V_0X_{-\delta}$. The squared radius of the distinct-plane member is $(1-\cos\alpha\cos\delta)/2$. The other squared radius differs by $\pm\sin\alpha\sin\delta/2$, by evaluating $(1+j\cdot Uj)/2$ for each rotation $U$. With $t=(\alpha^2+\delta^2)^{1/2}$, radius matching forces $|\sin\alpha\sin\delta|\ll rt$. The area for $t\ll r$ is $O(r^2)$. In each dyadic annulus $t\gg r$, one offset is comparable to $t$ and the other is $O(r)$, giving area $O(rt)$. The radii are comparable to $t$ there by the same matching condition, so the $b$ cap costs $O(r/t)$. Summation yields $O(r^2\log(2/r))$.

For a lower bound outside all ten bands, take the identity transposing action with $a=\pi+\alpha$, $C_0r\le\alpha\le0.1$ for fixed large $C_0$, and $0.78r\le c=\delta\le0.85r$. Align the moving comparison components by choosing $b_*$ near $\pi$. Here $\rho_V\ge\sin(\alpha/2)$, $0\le\rho_L-\rho_V\le\delta/2$, and the fixed-projection chord is $\sqrt2\sin(\alpha/2)\sin(\delta/2)$. The aligned chord is less than $0.43r$. For sufficiently small fixed $c_0>0$, the whole interval $|b-b_*|\le c_0r/\alpha$ thus meets the quaternion chord threshold $2\sin(r/4)$. These parameters lie outside the principal $a,b,c$ bands. Integrating gives $\Omega(r^2\log(2/r))$.

The principal-band intersections are $O(r^2)$, so the Haar remainder has positive order $r^2\log(2/r)$. For actual zeros, the positive Fejér transfer bounds the residual by $O(R^2\log(2/R))$ with $R=r+1/\log T$. Its contribution to the critical smooth expectation is $O((\log L)/L^2)$ by the Schwartz dyadic sum, giving the full error at that scale after the principal profiles and their intersections are included.

### Exact second coefficient in the Haar tolerance law {#ou-native-prime-normalizer-second-coefficient}

For normalized Haar measure on the angle torus, the full normalizer satisfies
$$
m\{d_N\le r\}
= \frac{4\sqrt 2+1}{\pi}r
+\left(\frac{16(\pi-2)}{\pi^3}+\frac{4\sqrt2}{\pi^2}\right)r^2\log(1/r)
+O(r^2).
$$
The ten principal bands intersect in volume $O(r^2)$. We compute the exterior contribution by using the exact chord threshold $2\sin(r/4)$ for unit spinors. Write $x(t),y(t),z(t)$ for the unit spinor lifts of the three axis rotations.

**Transposed actions at common radius zeros.** In the reduction $y(b)Vy(b)$ versus $L$, a match with both moving radii zero has a common spinor $H$ in the fixed plane $\operatorname{span}(i,k)$. The plane criterion above gives $H=i,k,(i+k)/\sqrt2,(i-k)/\sqrt2$ up to sign. The original actions are $A=X_{a_0} H X_{c_0}$ and $B=Z_{-c_0} H X_{-a_0}$, with $H$ interpreted as a spatial rotation. For $H=i,k$, $Bi=\pm Z_{-c_0}i$ forces $c_0$ to a quarter-turn angle. Then $B$ and $H$ being signed permutations forces the same for $a_0$. For a diagonal $H$, $Ai=\pm X_{a_0}k$ forces $a_0$ to a quarter-turn angle, then $A$ and $H$ being signed permutations forces the same for $c_0$. All these choices give legal actions, so there are four at each of sixteen corners.

Put $\alpha=a-a_0$, $\delta=c-c_0$ and $H=P i+Q k$. The reduced spinors are $V=z(\delta)H x(\alpha)$ and $L=x(-\alpha)H x(-\delta)$. Identify the moving plane $\operatorname{span}(1,j)$ with the complex numbers. The coefficients for their doubled moving parts are respectively $(-P+\mathrm{i}Q,-Q+\mathrm{i}P)$ and $(P+\mathrm{i}Q,P-\mathrm{i}Q)$, applied to $2\sin(\alpha/2)\cos(\delta/2)$ and $2\cos(\alpha/2)\sin(\delta/2)$. The fixed difference vanishes along both axes and is $O(|\alpha\delta|)$. One squared radius has orthogonal coefficients and the other has parallel coefficients, giving a squared-radius difference of absolute value $|\sin\alpha\sin\delta|/2$. Consequently any comparison within $r$ and with $t=\max(|\alpha|,|\delta|)\ge Kr$ has its short coordinate $O(r)$. The core $t<Kr$ costs $O(r^2)$.

On each of the four half-axes write the long coordinate as $\pm t$, the short one as $rz$, and $b=b_*+rs/t$, where $b_*$ aligns the moving vectors. Along the $\alpha$ axis its limits for the four listed $H$ are $\pi,0,3\pi/2,\pi/2$. Along the $\delta$ axis they are $3\pi/2,\pi/2,\pi,0$. The centers are the arguments of the ratios of the corresponding complex coefficients for $L$ and $V$. For sufficiently large fixed $K$, the four neighborhoods for a given half-axis are disjoint and avoid the principal $b$ bands.

For radii $\rho,\sigma$, the chord squared is the fixed difference squared plus $(\rho-\sigma)^2+4\rho\sigma\sin^2((b-b_*)/2)$. Here $\rho+\sigma=t(1+O(t^2+r/t))$, $\rho\sigma=(t^2/4)(1+O(t^2+r/t))$ and $|\rho-\sigma|=(r|z|/2)(1+O(t^2+r/t))$. In bounded $z,s$ the chord squared divided by $r^2/4$ is $z^2+s^2+O(t^2+r/t)$. The metric threshold differs from one by $O(r^2)$ in that normalization. The short-coordinate principal band removes $|z|\le1/\sqrt2+O(r^2)$. The remaining disk area is $(\pi-2)/2+O(t^2+r/t+r^2)$. Integrating the Jacobian $r^2/t$ from $Kr$ to a small fixed radius makes the error $O(r^2)$. The four half-axes and the factor $(2\pi)^{-3}$ give $(\pi-2)/(4\pi^3)$ per corner and action. Summing all 64 gives $16(\pi-2)/\pi^3$.

**Transposed actions with positive radius.** A fixed-projection difference component is a bilinear form in the two half-angle vectors. An invertible coefficient matrix gives an amplitude bounded away from zero and costs $O(r)$ in area. A rank-one form has two zero circles with a unique crossing. Off the crossing its zero is regular. At the crossing a second component which is nonzero excludes small distances, and one with nonzero derivative gives a regular level. If both the value and first derivatives of the second component vanish there, its bilinear matrix is proportional to the first because in centered coordinates only the product of the sine factors remains. The [exact ring replay](../replay/native-prime-normalizer-transpose-rank-one.py) checks all pairs of the 48 binary octahedral spinors with coordinates doubled in $\mathbb Z[\sqrt2]$. It finds 128 signed crossings with proportional rank-one matrices. Evaluating the moving projections on perpendicular kernel vectors gives zero at each. Thus outside the common-radius-zero neighborhoods the fixed-projection area is $O(r)$, and the $b$ cap gives a further factor $O(r)$.

**Direct actions.** The regular, positive-radius tangent, and constant cases in the preceding section cost $O(r^2)$ outside the principal bands. At a remaining zero-radius match, the common lift is $W=u+v j$. Its scalar must be that of the octahedral lift of $A$ with zero $i$ coordinate, giving $W=1,j,(1+j)/\sqrt2,(1-j)/\sqrt2$ up to sign. The first and last cases are principal. In the two remaining cases $A=X_{a_0}W X_{-a_0}$ and $B=Z_{-c_0}W X_{c_0}$. The first demands $a_0\in(\pi/4)\mathbb Z$ for $W=j$, since the half-turn axes in the $j,k$ plane include the diagonals. It demands $a_0\in(\pi/2)\mathbb Z$ for $W=(1+j)/\sqrt2$, since the quarter-turn axes are coordinate axes. For $B$, its scalar and $j$ coordinate are $((u+v)\cos c_0\pm(u-v))/2$, and its $i,k$ coordinates are $\pm(u+v)\sin c_0/2$. The octahedral one-, two-, and four-coordinate types give $c_0\in(\pi/2)\mathbb Z$ for $W=j$ and $c_0\in(\pi/4)\mathbb Z$ for the positive quarter-turn. Each row has 32 centers.

For offsets $\alpha,\delta$ the two radii are $l|\sin\alpha|$ and $k|\sin\delta|$, with $l=|v|$ and $k=|u+v|/\sqrt2$. Their directions are on the $k$ and $i-k$ lines, so in any of the four sign sectors the alignment angle $b_0$ is $\pi/4$ or $5\pi/4$. The fixed difference is quadratic, with scalar $(u+v)(\cos\delta-1)/2$. This forces $|\delta|\ll\sqrt r$, and matching the radii also forces $|\alpha|\ll\sqrt r$. For $t=|\alpha|\le Kr$ the core costs $O(r^2)$. For $Kr<t<d\sqrt r$ with small fixed $d$, let $\delta_*(\alpha)$ be either of the two local branches solving $|\sin\delta_*|=(l/k)|\sin\alpha|$. Use $\delta=\delta_*+rz/(2k)$ and $b=b_0+rs/(2lt)$. Matching requires bounded $z,s$. The squared chord divided by $r^2/4$ is $z^2+s^2+O(t^2/r+r/t)$ by the exact chord formula and the quadratic fixed difference. Both angle offsets are outside their principal bands for large $K$. Excluding the $b$ band removes $|s|\le lt$, costing $O(t)$ in the cross-section. Hence its area is $\pi+O(t+t^2/r+r/t+r^2)$. The Jacobian is $r^2/(4klt)$. All errors integrate to $O(r^2)$, as does the upper range $d\sqrt r<t\ll\sqrt r$ by the radial width and the cap. Each center has four branches and half a logarithm, hence coefficient $1/(16\pi^2kl)$. Both types have $kl=1/\sqrt2$, and their different slopes keep their strips disjoint off the cores. Their $b$ centers also separate them from the transposed strips. Together they give $4\sqrt2/\pi^2$.

### The critical second term for actual zeros {#ou-native-prime-normalizer-critical-second}

Let $d_*$ be the minimum over the ten principal bands' distance profiles, and $d_{\rm dir}$ the minimum over all direct actions. Set $L=\log T$. Use a real radial Schwartz test $K(z)=k(|z|)$ on $\mathbb R^2$ with sufficiently small fixed Fourier support. The frozen Landau box already controls the direct contribution:
$$
\mathbb E_T[k(Ld_{\rm dir})-k(Ld_*)]
=\frac{4\sqrt2}{\pi^3}\int_{\mathbb R^2} K\,\frac{\log L}{L^2}
+o(L^{-2}\log L).
$$
In the full normalizer minimum the direct and transposed corrections add up to an $O(L^{-2})$ error. Indeed their joint residual sublevel is $O((r+1/L)^2)$ by positive Fejér transfer. On the singular regions the $b$ centers are separated off the cores, and regular sublevels cost $O(r^2)$ in Haar. Schwartz decay bounds the effect of taking the minimum by the joint sublevel.

For the direct transfer, work on each sign branch with $t=|a-a_0|$, $f(t)=c_0+\delta_*(a-a_0)$ and the fixed $b_0$. Keep $L^{-1+\epsilon}\le t\le L^{-1/2-\epsilon}$ with a smooth cutoff $\chi$ that removes fixed-factor end margins. At scale $r=2^j/L$ the positive Fejér enlargement makes the omitted mass $O(r^2(1+\epsilon\log L+j))$, by integrating $O(r^2/(t+r))$ up to $t\ll\sqrt r$. Its effect in expectation is $O((1+\epsilon\log L)/L^2)$. The $b$ principal band overlaps this direct region with Haar mass $O(r^{5/2})$ because the $c,b$ widths are $O(r)$ and the $a$ length is $O(\sqrt r)$. The same positive transfer gives actual mass $O((r+1/L)^{5/2})$. The other principal bands are separated in the retained region.

The chord expansion allows replacement on each retained branch by the periodization in $c,b$ of
$$
\chi(t)K\big(2k_0 L(c-f(t)),\,2l L t(b-b_0)\big),
$$
where $k_0,l$ are the two radius slopes. In the local scaled coordinates $z$ the distance error on $|z|\le L^{\epsilon/4}$ is $O(L^{-\epsilon/2}(1+|z|)^3)$, since $Lt^2\le L^{-2\epsilon}$ and $(Lt)^{-1}\le L^{-\epsilon}$. Outside that range the comparability to the radial and cap errors gives rapid decay, or the distance is at least a fixed multiple of $t$. The same sublevel estimate makes the profile substitution error $o(L^{-2}\log L)$. At fixed $t$ the $(m,n)$ Fourier coefficient in $c,b$ is
$$
\frac{\chi(t)e^{-{\rm i}(m f(t)+n b_0)}}{(2\pi)^2\,4 k_0 l L^2t}
\widehat{K}\!\left(\frac{m}{2k_0L},\frac{n}{2lLt}\right).
$$
The small support places those two modes inside the box and makes $|m f'(t)|$ smaller than half the remaining axis cutoff. For a frequency $p$ outside that cutoff integration by parts $A$ times bounds the coefficient by $O_A(L^{-2}\log L\,(L^{1-\epsilon}/|p|)^A)$, using amplitude derivatives $O_j(L^{-2}t^{-1-j})$. Summing these modes costs $O_A(L^{1-A\epsilon}\log L)$. The modes inside the box transfer by Landau with a bounded density correction of order $L^{-1}$. The Haar integral is $(2\pi)^{-3}(4k_0lL^2)^{-1}\int K\int \chi(t)dt/t$ per branch. There are 256 branches with $k_0l=1/\sqrt2$. First let $T$ tend to infinity and then let $\epsilon$ tend to zero. The $t$ integral supplies half a logarithm, giving the direct term above.

For the full minimum the frozen box alone leaves a second-order ambiguity. Pick positive multiples of four $n_L$ with $n_L/L\to\xi$ beyond the $c$ cutoff. For normalized Haar measure $m$, write
$$
H_k(x)=\int_{-|x|}^{|x|}\big[k(\sqrt{x^2+y^2})-k(\sqrt2|x|)\big]\,dy .
$$
Then
$$
\lim_{L\to\infty}\frac{L^2}{\log L}\int k(Ld_N)\cos(n_Lc)\,dm
=\frac{16}{\pi^3}\int_{\mathbb R}H_k(x)\cos(\xi x)\,dx .
$$
The principal profiles pair to $O(L^{-2})$ by periodizing the linear one-axis profiles and using the box and pairwise-intersection bounds. For the exterior residual at $r=u/L$, the weight on the two $a$-long half-axes of each transposed configuration is $\cos(n_Lrz)$ in its short coordinate $rz$. The other two half-axes give $O_u(r^2)$ because $\int_{Kr}^{d}\cos(n_Lt)dt/t=O_u(1)$. Each direct branch also gives $O_u(r^2)$ by integrating $\exp({\rm i}n_L f(t))\,dt/t$, using $|f'|\gg1$ and $f''=O(t)$. The disk approximation errors bound the symmetric difference in volume and so remain $O(r^2)$ with this weight. The $128$ surviving half-axes give a factor $128/(2\pi)^3=16/\pi^3$. Apply the layer formula with weight $-k'(u)$ and substitute $(x,y)=u(z,s)$ in the exterior disk. The permitted interval in $u$ becomes $\sqrt{x^2+y^2}\le u<\sqrt2|x|$, yielding $H_k$. The Haar sublevel bound and Schwartz decay justify the limit and the integrals.

Compact support makes $k$ analytic. For nonzero $k$, write its first nonconstant Taylor term as $a_q x^{2q}$. The leading term of $H_k$ is $a_q|x|^{2q+1}\int_{-1}^1[(1+v^2)^q-2^q]\,dv$, obtained by setting $y=|x|v$. Its coefficient is nonzero, which rules out a compactly supported Fourier transform of $H_k$. Its cosine transform is therefore nonzero at arbitrarily large $\xi$. To obtain exact moment matching, first correct the bounded Landau density by the trigonometric polynomial of the empirical minus modeled coefficients in the frozen box. It has zero constant term and supremum $O(L^3 T^{-3/4})$. Adding and subtracting a small fixed multiple of $\cos(n_Lc)$ leaves positive densities sharing every actual moment in the box, and changes the test by a nonzero multiple of $L^{-2}\log L$.

A sufficient extra estimate is an empirical Fourier comparison with a density $1+O(L^{-1})$ in the two boxes obtained by extending either outer axis alone to $M$ with $M/L\to\infty$, such that the sum of absolute coefficient errors tends to zero on their union. For a transposed half-axis with long offset $t$, short offset $y$ and $\beta=b-b_*(t,y)$, trim to $L^{-1+\epsilon}\le t\le L^{-\epsilon}$. The excluded logarithmic length costs $O(\epsilon)$ in the normalized second term by the joint Fejér bound. The scaled transverse variables are $y/r$ and $t\beta/r$. Since $|\partial_y b_*|\ll1/t$ and $|\partial_t b_*|\ll r/t^2$, shifts of sizes $(ML)^{-1/2}$ in the short axis and $L^{-1+\epsilon/2}$ in the other two change these variables by $o(1)$. Enlarge or shrink the disk, its principal cut and the $t$ margins by these amounts. Convolution with positive trigonometric kernels of the corresponding degrees misses only $o(1)$ kernel mass. In the lower bound this tail costs $o(r^2\log(1/r))$ because every translate of the residual has actual mass $O((r+1/L)^2\log(2/(r+1/L)))$ by the frozen box. Inside the enlarged boxes use the total coefficient error bound on the convolved sets. Taking the height limit and then removing the trim transfers the Haar transposed coefficient. In this case the full second coefficient is the Haar coefficient above times $2\int_0^\infty u k(u)\,du$.

The ambiguity can also be spread over modes of size $O(L^{-1})$ each. Choose an even real Schwartz $q$ with Fourier support in small reflected intervals outside the box on which the transform of $H_k$ has constant nonzero sign. Periodize $q(L(c-c_0))$ over the four quarter-turn centers $c_0$. The resulting function has zero mean and uniformly bounded supremum. Its coefficient at mode $n$ is $4\widehat q(n/L)/(2\pi L)$ for $4\mid n$, and zero otherwise. On an $a$-long half-axis the weight becomes $q(uz)$ in the short coordinate. On all other logarithmic branches Schwartz decay in the long offset gives $O(r^2)$. The changed normalized limit is $16\pi^{-3}\int H_k q\ne0$.

On a retained transposed range the two broad angular degrees can be taken to be $L^{1-\epsilon/4}$, still exceeding the inverse smoothing widths. A newly required mode thus has $\lambda=m_{\rm short}\log p_{\rm short}+O(L^{1-\epsilon/4})$ with $|\lambda|\gg L$. The sharp Landau formula bounds the empirical coefficient by $O(e^{-|\lambda|/2}+Le^{|\lambda|/2}/T)$ up to $|\lambda|\le2L-A\log L$. Sum the exponential bound first along the short-axis progression. For $A=6$ the total error is $O(L^{-\epsilon/2})$. Beyond this strip it also suffices to bound the sum of squared coefficient errors by $o(L^{-2}\log L)$, by Parseval and Cauchy–Schwarz applied to the convolved residual sets of volume $O(L^{-2}\log L)$.

Above logarithmic resolution the original box already transfers the exact exterior coefficient. If $r\to0$ and $rL\to\infty$, then
$$
\mu_T\bigl(\{d_N\le r\}\setminus P(r)\bigr)
=C r^2\log(1/r)+o(r^2\log(1/r)),
$$
where $C$ is the full Haar second coefficient. Use the positive convolution comparison with degree comparable to $L$ in each axis and smoothing width $\sqrt{r/L}$. Its relative threshold change tends to zero, and its tail tends to zero because the degree times the width grows as $\sqrt{rL}$. The frozen-box bound for translated residual sets is now $O(r^2\log(1/r))$, and the geometric cross-sections give the same coefficient in the enlarged and shrunken sets. The actual principal union differs from its Haar volume by $O(L^{-1}+r^2)$ by the one-axis discrepancy and the pairwise overlaps. Thus the full hard count has the same two coefficients as Haar whenever $Lr^2\log(1/r)\to\infty$.

### The tail of the transposed profile

Let $a_q x^{2q}$ be the first nonconstant Taylor term of $k(x)$ at zero and write $c_q=a_q\int_{-1}^1[(1+u^2)^q-2^q]\,du$. Then $c_q\ne0$ and
$$
\int_{\mathbb R}H_k(x)\cos(\xi x)\,dx
=\frac{2(-1)^{q+1}(2q+1)!\,c_q}{|\xi|^{2q+2}}
+O(|\xi|^{-2q-4}).
$$
Indeed $H_k(x)=|x|F(x)$ with $F$ even and Schwartz, and $F(x)=c_qx^{2q}+O(x^{2q+2})$. The distributional derivative of order $2q+2$ is $2(2q+1)!c_q\delta_0+G$ where $G$ is continuous, piecewise smooth and rapidly decreasing. Its second derivative is a finite measure, since the next possible term of $H_k$ has order $|x|^{2q+3}$. Thus $\widehat G(\xi)=O(|\xi|^{-2})$, which gives the formula in the cosine convention above.

For every fixed $q\ge1$, one can choose a real radial band-limited $K$ with $\int K=1$ and this first nonconstant degree $2q$. Start with a smooth radial Fourier bump equal to one at the origin. Add $q$ narrow smooth annular bumps at distinct positive radii inside the prescribed box. Their moment matrix for orders $2,4,\ldots,2q$ approaches a Vandermonde matrix times a nonsingular diagonal after normalizing the mass of each annulus. Solve for vanishing moments of orders $2,\ldots,2q-2$ and a nonzero moment of order $2q$. Radial differentiation at zero gives precisely the corresponding Taylor vanishing. This prescribes any fixed algebraic decay order for the transposed Fourier tail while retaining the mass of the spatial test.

### Fourier truncation with moving azimuth {#ou-native-prime-normalizer-transverse-truncation}

The entire transposed correction admits a finite-band approximation that retains the coupled transverse coordinates. Write $V_L=L^{-2}\log L$. For each fixed $0<\epsilon<1/2$ and $R\ge2$, the retained half-axes give trigonometric polynomials of degree at most $RL$ in the short angle and $L^{1-\epsilon/4}$ in the other two angles. The total approximation error under normalized Haar measure and the actual zero measure is $O((\epsilon+R^{-1/2})V_L)+o_{\epsilon,R}(V_L)$.

In a retained chart let $t$ be the absolute long offset, $y$ the short offset and $b_0$ the limiting azimuth. The complex moving coefficients give
$$
b_*(t,y)=b_0+\kappa y/t+O(t|y|+y^2/t^2),
$$
where $\kappa$ is the signed long-offset direction times the imaginary part of the short-to-long coefficient ratio for the target minus that for the moving spinor. In spinor order $i,k,(i+k)/\sqrt2,(i-k)/\sqrt2$, the positive $a$-long directions give $1,-1,-1,1$. The positive $c$-long directions give the opposite signs. To obtain this expansion, divide each moving projection by its long term and use the first derivative of the argument at $1$. The ratio of the two sine-cosine factors is the signed ratio of the offsets with relative error $O(t^2+y^2)$.

Put $x=Ly$ and $z=Lt(b-b_0)$. On the trim $L^{-1+\epsilon}\le t\le L^{-\epsilon}$ the local smooth correction, multiplied by its long-angle cutoff, becomes
$$
F_\kappa(x,z)=k\bigl(\min(\sqrt{x^2+(z-\kappa x)^2},\sqrt2|x|)\bigr)-k(\sqrt2|x|).
$$
The exact chord expansion and azimuth error give a distance error $O(L^{-\epsilon/2}(1+|(x,z)|)^3)$ on $|(x,z)|\le L^{\epsilon/8}$. Both profiles decay rapidly on the remainder of the chart. Whenever either difference is nonzero, comparison with the short principal distance bounds $|z|$ by a constant times $|x|$, so the derivative of the smooth test also has rapid decay in this error estimate. The omitted long-angle ends cost $O(\epsilon V_L+L^{-2})$ by the joint Fejér tube estimate.

The envelope $(1+|Ly|+|Lt(b-b_0)|)^{-N}$, restricted to the trim or its fixed-factor enlargement, has expectation $O(V_L)$ for $N>3$. This also holds for every translate. Its level box with scaled widths $2^j$ has Haar volume $O(2^{2j}V_L)$. Translation by $O(1/L)$ enlarges both scaled widths by at most a fixed factor, so a positive Fejér majorant in the frozen box transfers the same upper bound to the actual angles. Sum the levels with their decay weights.

The local profile is continuous across the boundary $|z-\kappa x|=|x|$, where it vanishes. Its first weak derivatives decay rapidly. Convolve its periodic version with positive normalized trigonometric kernels of the three stated degrees. Shifts of size $(L\sqrt R)^{-1}$ in the short angle and $L^{-1+\epsilon/2}$ in the other two change the scaled coordinates by $O(R^{-1/2})$ and $O(L^{-\epsilon/2}(1+|z|))$, respectively. The cutoff changes by $O(L^{-\epsilon/2})$. The translated envelope bound controls the error both inside these shift ranges and outside them, where the kernel mass is $O_A(R^{-A/2}+L^{-A\epsilon/4})$ by choosing a fixed higher power of Fejér. This proves the approximation with the azimuth coupling intact. Each polynomial has $L^1$ norm $O(V_L)$, so its coefficient errors below $2L-6\log L$ contribute $o(V_L)$ by the short-axis Landau progression estimate. It suffices to control the single signed Fourier pairing of each retained polynomial on the remaining finite band for fixed $\epsilon,R$, then remove both truncations.

### Dyadic frequencies of the moving-azimuth correction {#ou-native-prime-normalizer-dyadic-transverse}

Write $V_L=L^{-2}\log L$, with $L=\log T$. The moving-azimuth correction above can be approximated by a single real trigonometric polynomial $P$. For fixed trim $0<h<1/2$ and $R\ge2$, the error in each of the empirical and model expectations is $O((h+R^{-1/2})V_L)+o_{h,R}(V_L)$. Its support is a union of boxes with degrees
$$
  |m_{\rm short}|\le CRL,\qquad |m_{\rm long}|\le CR/s,\qquad |m_b|\le CRLs,
$$
where $s$ ranges over dyadic scales in the retained interval up to fixed factors. The union contains $O_R(L^2\log L)$ modes and $\lVert P\rVert_2^2=O(V_L)$ for normalized Haar measure.

To see this, partition the smooth long cutoff into terms $\chi_s$ supported where $t\asymp s$, with derivative $O(1/s)$. For each half-axis convolve $\chi_s(t)F_\kappa(Ly,Lt(b-b_0))$ with a product of positive normalized trigonometric kernels of the displayed degrees. Before convolution its absolute value is bounded by a constant times
$$
  1_{\operatorname{supp}\chi_s}(t)(1+L\,d_y+Ls\,d_b)^{-N},
$$
where $d_y,d_b$ are the angular distances from the transverse centers. The sublevels of $L\,d_y+Ls\,d_b$ up to $2^j$ have volume $O(2^{2j}L^{-2})$, also after enlargement by the frozen Fejér width $O(1/L)$. The translated envelope therefore has empirical and model expectations $O(L^{-2})$ for $N>3$. On shifts bounded by $R^{-1/2}(s,L^{-1},(Ls)^{-1})$, the rapid weak derivative bounds give a loss $O(R^{-1/2}L^{-2})$. The long shift is relative to $s$, so the rescaled azimuth changes by $O(R^{-1/2}(1+Ls\,d_b))$. In the kernel complement use the uniform translated envelope and the rapid kernel tails. Summing the errors over the scales gives the stated approximation.

After convolution the bound holds with the long indicator replaced by $D_s(t)=(1+\operatorname{dist}(t,\operatorname{supp}\chi_s)/s)^{-N}$. This follows from the polynomial moments of the transverse kernels and the decay of the long kernel. One has $\int D_s=O(s)$ and $D_s\le1$. For $s\le v$ in one chart, use $D_s$ for long integration and the narrower transverse envelope at scale $v$. The absolute inner product is $O(s/(L^2v))$. Summing the dyadic ratios and then using the finite number of charts gives the claimed squared norm. Each box has $O_R(L)$ broad frequency pairs, which gives the support count.

Outside the frozen box but in one such box, a mode can escape only in the short angle and satisfies $|\lambda_m|\gg L$, where $\lambda_m=\sum_j m_j\log p_j$. At each broad pair and each sign, the $|\lambda_m|$ form a progression of step $\log p_{\rm short}$. Hence summing the Landau remainder up to $B$ gives $O(L e^{B/2}/T)$ per progression, plus an exponentially small error. Put $B=2L-4\log L-D_L$, with $D_L\to\infty$ and $D_L=o(L)$. The total coefficient error on the added strip is $O_R(e^{-D_L/2})+o(1)$ per slab. Each slab polynomial has Haar $L^1$ norm $O(L^{-2})$, so the whole strip contributes $o(V_L)$. The frozen moments treat the interior. It remains to bound
$$
 \sum_{\substack{m\in\operatorname{supp}P\\|\lambda_m|>B}}\widehat P(m)
 \left(\frac{1}{N(T)}\sum_{0<\gamma\le T}m_\gamma e^{i\gamma\lambda_m}
       -\widehat\nu_L(-m)\right)=o_{h,R}(V_L).
$$
Here $\widehat\nu_L(m)=\int e^{-im\cdot\theta}\,d\nu_L$, and $m_\gamma$ is the exact analytic multiplicity. A sum of squared coefficient errors of size $o_{h,R}(V_L)$ over the same unique modes suffices by Cauchy–Schwarz.

Even the enlarged coefficient bounds leave an error of this order possible for positive torus laws. For a nonzero even profile $k$ with smooth compact Fourier support, integrate $F_\kappa(x,z)$ in $z$, obtaining
$$
 H(x)=|x|\int_{-1}^1 [k(|x|\sqrt{1+u^2})-k(\sqrt2|x|)]\,du.
$$
The shear disappears in this integral by translation in $z$. If $x^{2q}$ is the first nonconstant Taylor term of $k$, $H$ has a nonzero $|x|^{2q+1}$ term. Hence $\widehat H$ has unbounded support. Choose $\xi>2/\log p_c$ with $\widehat H(\xi)\ne0$, and $n_L\in4\mathbb Z$ with $n_L/L\to\xi$. The 128 $c$-short half-axes have quarter-turn centers, whose phases then all equal one. The $c$-long half-axes are outside their long band at $n_L$. With a common short kernel of sufficiently large fixed $R$, its multiplier at $n_L$ is bounded below by $1/2$. Integrating the $c$-short charts gives
$$
 \int P\cos(n_L c)\,dm
   =\frac{16}{\pi^3}A_{R,L}(n_L)\widehat H(n_L/L)
      L^{-2}\int\chi(t)\,\frac{dt}{t}.
$$
The integral in $t$ equals $(1-2h)\log L+O(1)$, giving magnitude $\gg V_L$. Add the finite Fourier polynomial of the actual frozen coefficient errors to the model density. Its sup norm is $o(1)$. Perturb the resulting density by $\pm\eta\cos(n_Lc)$ for small fixed $\eta>0$. Both positive laws have the actual frozen coefficients and satisfy the Landau bounds throughout the union, because the only new modes have $|\lambda_m|>2L+\varepsilon L$ for some $\varepsilon>0$. Their $P$ expectations differ by order $V_L$. This shows precisely where the actual zero-specific estimate is needed.
