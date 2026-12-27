# Paired Tolerance on the Full Observer Quotient

## Sharp paired tolerance on the observer quotient {#ou-native-prime-normalizer-sharp-tolerance}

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

## Logarithmic size of the residual tube {#ou-native-prime-normalizer-logarithmic-remainder}

The ten principal bands account for the linear term. Outside those bands the Haar mass is $\Theta(r^2\log(2/r))$. Here the two-sided estimate refers to the full observer normalizer, including transposition.

For a direct pair, use the lifts and moving radius $\rho$ above and put $C(c)=V_0+V_j$. Then $V_0-V_j=w-y$ and $2\rho^2=(x+z)^2+C'(c)^2$. A regular scalar match restricts $c$ to length $O(r)$ and the earlier fixed-$c$ bound contributes $O(r)$ from $a,b$. At a scalar tangency the $c$ length is $O(\sqrt r)$. If $x+z\ne0$ and $L_j$ varies, the $a$ length is $O(\sqrt r)$ and the $b$ cap costs $O(r)$. For a constant nonidentity $i$-axis target, a scalar tangency also requires $V_j=0$. Thus $-4wy=(x-z)^2$ and the target scalar is $w-y$ up to sign. A nonconstant extremum rules out scalar zero. A binary octahedral unit with $|w-y|=1/\sqrt2$ has one nonzero coordinate among $w,y$ and one among $x,z$, so it fails the displayed identity. Scalar magnitude one is the principal $A=I$ case.

At a tangency with $x+z=0$ and nonconstant $C$, $\rho$ is comparable to the $c$ offset. Small $\rho$ forces the $i$ coordinate of $L$ to be zero. Its moving radius is then the absolute value of a nonzero sinusoid for the residual pair. The sharper radius condition $|\rho_L-\rho|\ll r$ costs $O(r)$ in $a$ near the simple zeros, and integrating the $b$ caps costs $O(r\log(2/r))$. Finally, when $C$ is constant one has $w=-y$, $x=z$, $V=B$. The residual positive-radius case could have a tangent $L_j$ match only if the $i$ coordinate $s$ of $L$ obeyed $s^2=2x^2$. For $w,x\ne0$ this would require an octahedral unit of scalar magnitude $1/2$ with $s^2=1/2$, whereas such a unit has all four coordinate squares $1/4$. The cases $w=0$ or $x=0$ give principal pairs, regular levels, or a fixed gap. This covers the direct residual actions.

For transposition, when $\rho_V$ is bounded below the fixed-projection constraint has area $O(r\log(2/r))$ and the $b$ cap costs $O(r)$. At a joint zero of the moving projections with matching fixed projections, choose matching signs so that $V=L=V_0$. The spinor is pure in $\operatorname{span}(i,k)$. If $B\operatorname{span}(j,k)$ differs from $\operatorname{span}(i,j)$, then $V_0i$ has zero $k$ component and the spinor is $\pm i$ or $\pm k$. In this case $A$ preserves the $j,k$ plane. If the $V$ planes agree, $V_0i=\pm k$ and the spinor is a signed $(i\pm k)/\sqrt2$, so $A$ changes the $j,k$ plane. Exactly one pair of planes is distinct, giving an isolated zero. Away from fixed neighborhoods of these finitely many zeros, compactness rules out small-radius matches.

Write $\alpha=a-a_0$, $\delta=c-c_0$. The two rotations are $Z_\delta V_0 X_\alpha$ and $X_{-\alpha}V_0X_{-\delta}$. The squared radius of the distinct-plane member is $(1-\cos\alpha\cos\delta)/2$. The other squared radius differs by $\pm\sin\alpha\sin\delta/2$, by evaluating $(1+j\cdot Uj)/2$ for each rotation $U$. With $t=(\alpha^2+\delta^2)^{1/2}$, radius matching forces $|\sin\alpha\sin\delta|\ll rt$. The area for $t\ll r$ is $O(r^2)$. In each dyadic annulus $t\gg r$, one offset is comparable to $t$ and the other is $O(r)$, giving area $O(rt)$. The radii are comparable to $t$ there by the same matching condition, so the $b$ cap costs $O(r/t)$. Summation yields $O(r^2\log(2/r))$.

For a lower bound outside all ten bands, take the identity transposing action with $a=\pi+\alpha$, $C_0r\le\alpha\le0.1$ for fixed large $C_0$, and $0.78r\le c=\delta\le0.85r$. Align the moving comparison components by choosing $b_*$ near $\pi$. Here $\rho_V\ge\sin(\alpha/2)$, $0\le\rho_L-\rho_V\le\delta/2$, and the fixed-projection chord is $\sqrt2\sin(\alpha/2)\sin(\delta/2)$. The aligned chord is less than $0.43r$. For sufficiently small fixed $c_0>0$, the whole interval $|b-b_*|\le c_0r/\alpha$ thus meets the quaternion chord threshold $2\sin(r/4)$. These parameters lie outside the principal $a,b,c$ bands. Integrating gives $\Omega(r^2\log(2/r))$.

The principal-band intersections are $O(r^2)$, so the Haar remainder has positive order $r^2\log(2/r)$. For actual zeros, the positive Fejér transfer bounds the residual by $O(R^2\log(2/R))$ with $R=r+1/\log T$. Its contribution to the critical smooth expectation is $O((\log L)/L^2)$ by the Schwartz dyadic sum, giving the full error at that scale after the principal profiles and their intersections are included.

## Exact second coefficient in the Haar tolerance law {#ou-native-prime-normalizer-second-coefficient}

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

**Transposed actions with positive radius.** A fixed-projection difference component is a bilinear form in the two half-angle vectors. An invertible coefficient matrix gives an amplitude bounded away from zero and costs $O(r)$ in area. A rank-one form has two zero circles with a unique crossing. Off the crossing its zero is regular. At the crossing a second component which is nonzero excludes small distances, and one with nonzero derivative gives a regular level. If both the value and first derivatives of the second component vanish there, its bilinear matrix is proportional to the first because in centered coordinates only the product of the sine factors remains. The [exact ring replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-prime-normalizer-transpose-rank-one.py) checks all pairs of the 48 binary octahedral spinors with coordinates doubled in $\mathbb Z[\sqrt2]$. It finds 128 signed crossings with proportional rank-one matrices. Evaluating the moving projections on perpendicular kernel vectors gives zero at each. Thus outside the common-radius-zero neighborhoods the fixed-projection area is $O(r)$, and the $b$ cap gives a further factor $O(r)$.

**Direct actions.** The regular, positive-radius tangent, and constant cases in the preceding section cost $O(r^2)$ outside the principal bands. At a remaining zero-radius match, the common lift is $W=u+v j$. Its scalar must be that of the octahedral lift of $A$ with zero $i$ coordinate, giving $W=1,j,(1+j)/\sqrt2,(1-j)/\sqrt2$ up to sign. The first and last cases are principal. In the two remaining cases $A=X_{a_0}W X_{-a_0}$ and $B=Z_{-c_0}W X_{c_0}$. The first demands $a_0\in(\pi/4)\mathbb Z$ for $W=j$, since the half-turn axes in the $j,k$ plane include the diagonals. It demands $a_0\in(\pi/2)\mathbb Z$ for $W=(1+j)/\sqrt2$, since the quarter-turn axes are coordinate axes. For $B$, its scalar and $j$ coordinate are $((u+v)\cos c_0\pm(u-v))/2$, and its $i,k$ coordinates are $\pm(u+v)\sin c_0/2$. The octahedral one-, two-, and four-coordinate types give $c_0\in(\pi/2)\mathbb Z$ for $W=j$ and $c_0\in(\pi/4)\mathbb Z$ for the positive quarter-turn. Each row has 32 centers.

For offsets $\alpha,\delta$ the two radii are $l|\sin\alpha|$ and $k|\sin\delta|$, with $l=|v|$ and $k=|u+v|/\sqrt2$. Their directions are on the $k$ and $i-k$ lines, so in any of the four sign sectors the alignment angle $b_0$ is $\pi/4$ or $5\pi/4$. The fixed difference is quadratic, with scalar $(u+v)(\cos\delta-1)/2$. This forces $|\delta|\ll\sqrt r$, and matching the radii also forces $|\alpha|\ll\sqrt r$. For $t=|\alpha|\le Kr$ the core costs $O(r^2)$. For $Kr<t<d\sqrt r$ with small fixed $d$, let $\delta_*(\alpha)$ be either of the two local branches solving $|\sin\delta_*|=(l/k)|\sin\alpha|$. Use $\delta=\delta_*+rz/(2k)$ and $b=b_0+rs/(2lt)$. Matching requires bounded $z,s$. The squared chord divided by $r^2/4$ is $z^2+s^2+O(t^2/r+r/t)$ by the exact chord formula and the quadratic fixed difference. Both angle offsets are outside their principal bands for large $K$. Excluding the $b$ band removes $|s|\le lt$, costing $O(t)$ in the cross-section. Hence its area is $\pi+O(t+t^2/r+r/t+r^2)$. The Jacobian is $r^2/(4klt)$. All errors integrate to $O(r^2)$, as does the upper range $d\sqrt r<t\ll\sqrt r$ by the radial width and the cap. Each center has four branches and half a logarithm, hence coefficient $1/(16\pi^2kl)$. Both types have $kl=1/\sqrt2$, and their different slopes keep their strips disjoint off the cores. Their $b$ centers also separate them from the transposed strips. Together they give $4\sqrt2/\pi^2$.

## The critical second term for actual zeros {#ou-native-prime-normalizer-critical-second}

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

## The tail of the transposed profile

Let $a_q x^{2q}$ be the first nonconstant Taylor term of $k(x)$ at zero and write $c_q=a_q\int_{-1}^1[(1+u^2)^q-2^q]\,du$. Then $c_q\ne0$ and
$$
\int_{\mathbb R}H_k(x)\cos(\xi x)\,dx
=\frac{2(-1)^{q+1}(2q+1)!\,c_q}{|\xi|^{2q+2}}
+O(|\xi|^{-2q-4}).
$$
Indeed $H_k(x)=|x|F(x)$ with $F$ even and Schwartz, and $F(x)=c_qx^{2q}+O(x^{2q+2})$. The distributional derivative of order $2q+2$ is $2(2q+1)!c_q\delta_0+G$ where $G$ is continuous, piecewise smooth and rapidly decreasing. Its second derivative is a finite measure, since the next possible term of $H_k$ has order $|x|^{2q+3}$. Thus $\widehat G(\xi)=O(|\xi|^{-2})$, which gives the formula in the cosine convention above.

For every fixed $q\ge1$, one can choose a real radial band-limited $K$ with $\int K=1$ and this first nonconstant degree $2q$. Start with a smooth radial Fourier bump equal to one at the origin. Add $q$ narrow smooth annular bumps at distinct positive radii inside the prescribed box. Their moment matrix for orders $2,4,\ldots,2q$ approaches a Vandermonde matrix times a nonsingular diagonal after normalizing the mass of each annulus. Solve for vanishing moments of orders $2,\ldots,2q-2$ and a nonzero moment of order $2q$. Radial differentiation at zero gives precisely the corresponding Taylor vanishing. This prescribes any fixed algebraic decay order for the transposed Fourier tail while retaining the mass of the spatial test.

## Fourier truncation with moving azimuth {#ou-native-prime-normalizer-transverse-truncation}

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

## Dyadic frequencies of the moving-azimuth correction {#ou-native-prime-normalizer-dyadic-transverse}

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

## Prime intervals for the transverse Fourier pairing {#ou-native-prime-normalizer-microscopic-prime}

Let $P=\sum_ma_m e^{im\cdot\theta}$ be the real dyadic polynomial in the preceding section. Fix its trim and degree parameters. Write $L=\log T$, $V_L=L^{-2}\log L$, and take $D_L\to\infty$ with $D_L=o(L)$. Put $A=\exp(D_L/4)$, $B=2L-D_L$, and retain the closed height cutoff and exact zero multiplicities. The remaining discrepancy is
$$
(\mu_T-\nu_L)(P)=-2\Re\sum_{\lambda_m>B}a_m R_A(T,\lambda_m)+o(V_L).
$$
The sum uses actual primes in disjoint intervals centered at $x_m=\exp(\lambda_m)$. With $\Theta(x)=\sum_{p\le x}\log p$, $J_1(s)=\int_0^1e^{isv}\,dv$, and $K_A(v)=F(v/A)J_1(-v)$, its terms are
$$
 R_A(T,u)=\frac{-T}{2\pi N(T)\sqrt{x_0}}\int_{-A}^A K_A'(v)
  \left[\Theta(x_0+x_0v/T)-\Theta(x_0)-x_0v/T\right]\,dv,\qquad x_0=e^u.
$$
Here $F$ is the compact cubic spline from the signed prime-window identity. These are ordinary prime intervals with relative half-width $A/T=T^{-1+o(1)}$.

First, smooth the height indicator $1_{(0,1]}$ in $\gamma/T$ with the positive normalized kernel $A\phi(A\cdot)$ whose angular transform is $F(\cdot/A)$. Denote the result by $W_A$. The dyadic envelopes give a positive trigonometric majorant for $|P|$ in the frozen Fejér box. Each Fourier coefficient is $O(V_L)$. For any signed interval $I\subset[-T^2,T^2]$, the sharp Landau estimate at both endpoints and Riemann–von Mangoldt give
$$
 \frac{1}{N(T)}\sum_{\gamma\in I}m_\gamma |P(\gamma\log p)|\ll
 V_L\left(|I|/T+T^{-1/2}\right).
$$
In the frozen box the nonexact logarithmic gap to a prime power is $\gg T^{-1/4}$ since the log mode is $\log(a/b)$ with $a,b\le T^{1/8}$. The resulting Landau errors are summable with a power saving. The exact pure-prime main terms add only a bounded multiple of $|I|/T$, since their weights decrease geometrically. Integrating the two cubic tails of the height smoothing, centered at $\gamma/T=0,1$, costs $O(V_L/A)+o(V_L)$. Outside $[-T^2,T^2]$ the unit-interval zero count and cubic decay suffice. The smoothed constant mode tends to one, still with the sharp denominator $N(T)$.

For the test $W_A(t/T)e^{iut}$ with $u>0$, the angular Fourier transform at $r$ is $T K_A(T(r-u))$. The explicit formula subtracts the continuous prime density through the pole at $-i/2$. The other pole and the archimedean integral contribute $O((Ae^{-u/2}+L/u)/N(T))$ after normalization. In the frozen box the exact prime-power terms match the comparison density, while the tiny packet excludes nonexact prime powers. In the added frequency band $u\gg L$, proper powers can be removed with exponentially small total error by counting the integer roots of each power in its packet.

For the added modes up to $3L/2$, counting the integers in the logarithmic packet gives an exponentially small bound. For $3L/2<u\le B$, split the scaled packet coordinate $T(\log x-u)$ into unit intervals. Their original lengths are comparable to $e^u/T$. The ordinary interval upper bound for primes gives $O(e^u/(TL))$ primes per interval, and $J_1$ supplies a harmonic weight. The normalized coefficient is therefore $O(\log(2+A)e^{u/2}/(TL))$. Per slab there are $O_R(L)$ broad frequency pairs, and at each pair the short frequencies form a progression of step $\log p_{\rm short}$. The coefficient sum up to $B$ costs $O_R(\log(2+A)e^{-D_L/2})=o(1)$ per slab. Each slab polynomial has Fourier coefficients of size $O(L^{-2})$. Thus the strip contributes $o(V_L)$.

Finally replace $T\log(x/x_0)$ by $v=T(x/x_0-1)$ and $x^{-1/2}$ by $x_0^{-1/2}$ inside the prime discrepancy packet. In $v$ the derivative of the difference of the two test kernels is $O(x_0^{-1/2}A^2/T)$ on a set of length $O(A)$. Integration by parts against the RH bound $\Theta(x)-x=O(\sqrt{x}\log^2(2x))$ makes the normalized replacement error $O_R(A^3L/T)$ per mode, which is summable with a power saving. One more integration by parts yields $R_A(T,u)$. Distinct positive $\lambda_m$ are separated by a negative power of $L$ by the fixed-prime logarithm bound. This exceeds their logarithmic interval widths at large $T$. The signed sum of these centered local prime counts is the remaining estimate for the actual zero law.

### One-sided Möbius sums at the packet centers

Use a nonnegative mass-one Gevrey height kernel $\phi$ with angular Fourier support $[-1,1]$ and tail $O(e^{-c\sqrt{|t|}})$. For example, normalize the square of the inverse Fourier transform of $e^{-1/(1-4r^2)}1_{|r|<1/2}$. The bump has derivative bounds $C^{n+1}(n!)^2$ by Cauchy's estimate on disks whose radii are proportional to the distance to the endpoint. Optimizing the number of Fourier integrations by parts gives the stated tail. Set $a=L^{-1}$, $A=L^8$, $w=1_{(a,1]}*(A\phi(A\,\cdot))$, and retain $\lambda_m>2L-4\log\log L$. Trimming the initial heights costs $O(aV_L+V_LT^{-1/2})$ by the frozen majorant. The altered pure-prime coefficients cost $O(aV_L/L)$. The smoothing and strip estimates still cost $o(V_L)$ because $\log(2+A)e^{-2\log\log L}=o(1)$. Proper powers can be restored with the same power-saving count. The additive test $K(v)=F(v/A)\int_a^1e^{-ivt}\,dt$ now has angular transform $\widehat K(r)=2\pi w(-r)$.

For $x=e^{\lambda_m}$ and $H=x/T$, define $X=\lfloor x+AH\rfloor$, $Y=\lfloor 2\pi H/(1+1/L)\rfloor$, $B_*=\lfloor (1+2/L)T/(2\pi)\rfloor$, and
$$
 S_m=\frac{\sqrt{x}}{N(T)}\sum_{Y<d\le X}\frac{-\mu(d)\log d}{d}
        \sum_{1\le k\le B_*} e^{2\pi i kx/d}\,w(2\pi kH/d).
$$
The discrepancy is $-2\Re\sum_{\lambda_m>2L-4\log\log L}a_m S_m+o(V_L)$. To obtain this equality, insert $\Lambda(n)=-\sum_{d\mid n}\mu(d)\log d$ into the additive packet and apply Poisson summation to $n=d\ell$. The zero harmonic after continuous subtraction is proportional to $w(0)$ times the finite sum $-1-\sum_{d\le X}\mu(d)\log(d)/d$. Its size is smaller than every fixed inverse power of $T$. The dual terms before reflection have weight $w(-2\pi kH/d)$ and phase $e^{-2\pi i kx/d}$. Discard the positive $k$, the terms $d\le Y$, and the terms $|k|>B_*$, since their dual arguments lie at distance at least $1/L$ from $[a,1]$. For the infinite tails this distance also grows by $\gg 1/T$ for each additional harmonic. The Gevrey bound sums to $O(T e^{-c'L^{7/2}})$ on each such tail and absorbs all polynomial normalization factors. Reflect the surviving harmonics to obtain $S_m$.

For each fixed $0<\epsilon<1$, removing terms with $|qkx/d-\ell|\le 1/(T\sqrt{x})$ for some $1\le q\le T^{1-\epsilon}$ and $\ell\in\mathbb Z$ costs $O(T^{-\epsilon/2})$ in the entire weighted sum. Indeed, outside a superpolynomial Gevrey tail, the positive dual argument lies in $[a/2,1+1/L]$, so $d\gg kx/T$, $d\le 2x$, and $\ell>0$. Write the reduced fixed-prime ratio as $x=A_0/B_0$, with $A_0,B_0\le T^C$. For fixed $q,k$, the integer $j=qkA_0-\ell B_0d$ lies in one residue class modulo $B_0$ and satisfies $|j|\le 2B_0\sqrt{x}/T$. There are $O(1+\sqrt{x}/T)$ choices. For each, $d$ divides the positive integer $(qkA_0-j)/B_0\le T^{C'}$, leaving $O_\eta(T^\eta)$ choices for every $\eta>0$ by the divisor bound. The normalized term has magnitude $O(1/(k\sqrt{x}))$. Summing in $q,k$ and using $x\ge T^2/(\log L)^4$ and $\sum_m|a_m|=O(\log L)$ gives the result with $\eta=\epsilon/4$. The signed sum outside these neighborhoods is the remaining cancellation problem.

### A smaller harmonic margin and a coherent prime block

For any fixed $0<\eta<1/2$ the common upper harmonic endpoint can be taken as $T/(2\pi)+O(T^{1/2+\eta})$. Set $A=T^{1/2-\eta/2}$, $\delta=T^{-1/2+\eta}$, and retain $\lambda_m>2L-4\log L$. Replace $Y$ by $\lfloor 2\pi H/(1+\delta)\rfloor$ and $B_*$ by $\lfloor (1+2\delta)T/(2\pi)\rfloor$. For the additive replacement, the first two derivatives of $K$ and $K$ itself are $O((1+|v|)^{-1})$ by integration by parts in the height integral. With $s=T\log(1+v/T)$, the derivative of $K(s)-K(v)$ due to the change in the evaluation point is $O(v^2/(T(1+|v|)))$. The Jacobian correction and the factor $(1+v/T)^{-1/2}$ have total derivative error $O(A/T)$. The $L^1$ derivative error is therefore $O(A^2/T)$, and the normalized RH replacement costs $O(A^2L/T)$ per mode. In the added range up to $3L/2$, the number of integers in each unit bin of the scaled logarithmic coordinate is $O(1+x/T)$. The harmonic weights sum to $O(\log(2+A))$, so the normalized contribution is $O(\log(2+A)(x^{-1/2}+\sqrt{x}/T))$. Above $3L/2$ use the prime bin bound from the preceding proof. The strip costs $o(V_L)$ because $\log(2+A)L^{-2}=o(1)$. The dropped dual terms now have distance at least $\delta$ from $[a,1]$, since $A/T=o(\delta)$, and their tails are superpolynomially small since $\sqrt{A\delta}=T^{\eta/4}$. The near-rational count still applies with $\sqrt{x}\ge T/L^2$.

The prime divisors $d$ in $J=(x+H/8,x+H/4]$ give a coherent block $P_x$ of the same sum. Their coefficient is $+\log d/d$, and for every retained $k$ their reflected phase lies between $-1/3$ and $0$ after subtracting the integer turn. The phase has exact order at least $d$ because $x$ is an exact rational fixed-prime ratio and the large prime $d$ is prime to its numerator and to $k$. To bound the prime mass of $J$, choose a fixed smooth lower test $f$ supported in $(1/8,1/4)$. At $s=1/2+i\gamma$ the Mellin transform of $f((t-x)/H)$ is $x^s T^{-1}\int f(v)(1+v/T)^{s-1}dv$. Changing variables to $T\log(1+v/T)$ and integrating by parts bounds it by $O_f(\sqrt{x}T^{-1}(1+|\gamma|/T)^{-3})$. The smooth explicit formula and the zero count give prime mass $\gg H$ for $x\ge C T^2 L^2$ with sufficiently large fixed $C$. The proper powers cost $O(L^2+HL/\sqrt{x})$, which is absorbed. A fixed positive fraction of the harmonics have $w\ge 1/2$. Thus $\Re P_x\gg\sqrt{x}/(TL)$ at those centers.

This lower bound survives the near-rational exclusion and even the wider neighborhoods $|qkx/d-\ell|\le 1/(QTL^2)$ with $q\le Q=\lfloor T^{1-\epsilon}\rfloor$. In the integer-numerator count each resulting positive integer is smaller than $x^2$, so it has at most one prime divisor $d>x$. For radius $\rho$ either exclusion costs $O(Q(x^{-1/2}+\rho\sqrt{x}))$ by counting the residue class without a divisor-factor loss. In fact for $x\ge T^2L^{2+\beta}$ with fixed $\beta>0$, the surviving block satisfies
$$
 \frac{2\pi N(T)}{\sqrt{x}}P_x^{\mathrm{out}}\longrightarrow
 \int_{1/8}^{1/4}\int_0^1 e^{-irv}\,dr\,dv.
$$
For $v=T(d-x)/x$ the phase is exactly $e^{-irv}$ on the mesh of step $2\pi x/(Td)$. The mesh factor cancels $1/d$. The total variation of $w(r)e^{-irv}$ is bounded uniformly and $w$ tends in $L^1$ to $1_{(0,1]}$. The same smooth explicit formula now gives convergence of the normalized prime measure to Lebesgue measure in $v$, using smooth bounds at the interval endpoints. The excluded terms tend to zero after scaling. This block requires compensation from the complementary divisors with the original complex coefficients $a_m$ in the fixed-slope law.

### Pointwise compensation at low height

Use the same reduction with initial height $a_0=L^{-6}$. Take $A=L^{12}$ with the first harmonic margin above, or retain the power width with the smaller margin. The initial trimming costs $o(V_L)$ and the Gevrey tail remains superpolynomial because $\sqrt{Aa_0}/L\to\infty$. Put $U=L^4$ and restrict the prime block to $d\in (x+UH/8,x+UH/4]$ and $T/(4\pi U)\le k\le T/(3\pi U)$. In the variables $v=(d-x)/(UH)$ and $r=2\pi kUx/(Td)$, the phase is exactly $e^{-irv}$ with $1/8<v\le1/4$ and the mesh endpoints tending to $1/2,2/3$. The weight $w(r/U)$ tends uniformly to one there. The same Mellin argument with $UH$ in place of $H$ gives convergence of the prime measure uniformly over the retained centers, because $UH/(\sqrt{x}L)\ge L$ even at $x=T^2/L^4$. After scaling by $2\pi N(T)/\sqrt{x}$, the new coherent block tends to $\int_{1/8}^{1/4}\int_{1/2}^{2/3}e^{-irv}\,dr\,dv$. The thin-arc deletion remains negligible, with at most $O(T/U)$ choices for $k$ in the prime divisor count.

Now use the low height weight $w_{\rm lo}=1_{(a_0,L^{-7/2}]}*(A\phi(A\,\cdot))$ in the complete reciprocal sum at one retained center. The same Poisson cutoffs and explicit formula express that sum, up to sign and a power-saving error, as the normalized zero sum with weight $w_{\rm lo}(\gamma/T)$. Its absolute value is $O(L^{-7/2})$ by the zero count and integrable smoothing tails. The low height weight still tends uniformly to one on the new block's reciprocal arguments. Thus the complementary terms of this low-height sum compensate that block pointwise, with absolute error $O(L^{-7/2})$. In the original weighted aggregate the frozen positive majorant gives an $O(L^{-7/2}V_L)$ contribution from this height range. The fixed-slope cancellation question remains for the upper height range.

## Azimuth parity of the transverse frequencies {#ou-native-prime-normalizer-azimuth-parity}

Choose the same dyadic cutoff and convolution kernels for the corners, spinors, and opposite half-axes within each long-axis family. Both outer Fourier indices are then multiples of four. The azimuth index $j$ splits the coefficients into the shear average at $j\equiv0\pmod4$, a vanishing sector at $j\equiv2\pmod4$, and the shear difference at odd $j$. The odd sector requires both outer indices to be nonzero. A translation by $\pi/4$ in the azimuth makes all the Fourier coefficients real.

Let $U$ be the two-variable Fourier transform of $F_0$, which is real and even in each variable. Write $\xi=m_{\rm short}/L$, $\eta=j/(Lt)$, and let $\ell=m_{\rm long}$. The positive and negative long signs give, for the spinor of positive-long shear $\kappa_H$,
$$
 \cos(\ell t)[U(\xi+\eta,\eta)+U(\xi-\eta,\eta)]
 -i\kappa_H\sin(\ell t)[U(\xi+\eta,\eta)-U(\xi-\eta,\eta)].
$$
The two quarter-turn sums over outer centers vanish off the indicated multiples of four. The four azimuth centers give $\sum_H e^{-ijb_H}=4\,1_{j\equiv0\pmod4}$, and in both long-axis families
$$
 D_j=\sum_H\kappa_H e^{-ijb_H}=(-1)^j-1-i^j+(-i)^j.
$$
This vanishes at even $j$. For odd $j$, the sine vanishes at $\ell=0$, and the transform difference vanishes at $\xi=0$. Both $e^{ij\pi/4}1_{j\equiv0\pmod4}$ and $e^{ij\pi/4}(-iD_j)$ are real. Thus the real contribution of an actual logarithmic mode is a real amplitude times $\Re(e^{-ij\pi/4}A_T(\lambda_m))$, where $A_T$ counts the positive zeros through $T$ with multiplicity. The even-sector prime-window centers are fourth powers of rational numbers supported on the three fixed primes.

For fixed $\varepsilon>0$, the odd sector can moreover be confined, per dyadic scale $s$, to $|\ell|\ge c\varepsilon/s$ and $|j|\ge c\varepsilon Ls$, at cost $O(\varepsilon V_L)$ in both expectations. To prove this, project by the difference under azimuth translation by $\pi$. This pairs opposite shears at each center. Joining opposite long signs then yields a constant times
$$
 \operatorname{sgn}(u)\chi_s(|u|)
 [F_+(Ly,L|u|\beta)-F_-(Ly,L|u|\beta)]
$$
in each chart. It has mean zero in the long variable $u$ by oddness and in $\beta$ because the two shears differ by translation. A long primitive is supported in $|u|\le2s$ and bounded by $O(s)$ times the dyadic transverse decay envelope. The azimuth primitive has the same envelope with prefactor $O((Ls)^{-1})$, using the zero integral to write it as a decaying tail. Uniform translated envelope estimates give their absolute expected sizes $O(sL^{-2})$ and $O((Ls)^{-1}L^{-2})$.

Take the difference of twice the normalized Fejér kernel of degree parameter $2M$ and the one of parameter $M$. Its multiplier is one on $|q|\le M$ and zero on $|q|\ge2M$. Its $L^1$ norm is bounded, and its derivative has $L^1$ norm $O(M)$ by Bernstein's inequality. Moving the derivative from each primitive to this kernel shows that the low-pass parts for $M=\lfloor\varepsilon/s\rfloor$ and $M=\lfloor\varepsilon Ls\rfloor$ each cost $O(\varepsilon L^{-2})$ per scale. The product of the two complementary multipliers removes both low ranges at the summed cost, since the other bounded $L^1$ cutoff and the original convolution preserve the translated estimates. The odd-sector arithmetic can therefore be restricted to broad pairs satisfying $|\ell j|\ge c\varepsilon^2 L$.

In the additive prime windows, write $K_A=E_A-iO_A$, where $E_A(v)=F(v/A)\sin(v)/v$ is even and $O_A(v)=F(v/A)(1-\cos(v))/v$ is odd. Pairing $v$ and $-v$ gives
$$
\begin{aligned}
\Re R_A &=-C\int_0^A E_A'(v)
 [\Theta(x_0+h_v)-\Theta(x_0-h_v)-2h_v]\,dv,\\
\Im R_A &= C\int_0^A O_A'(v)
 [\Theta(x_0+h_v)+\Theta(x_0-h_v)-2\Theta(x_0)]\,dv,
\qquad C=\frac{T}{2\pi N(T)\sqrt{x_0}},\quad h_v=\frac{x_0v}{T}.
\end{aligned}
$$
The real part tests the centered count in the whole interval. The imaginary part compares the two half-interval counts and cancels the continuous linear background. The even azimuth sector uses the real part at fourth-power centers. The odd sector uses the indicated cosine and sine combination of both counts.

## Removing the entire prime-divisor contribution {#ou-native-prime-normalizer-prime-divisor-reduction}

In either one-sided reciprocal-phase representation above, restrict the divisor sum to prime $d$. Uniformly for retained centers $T^2/L^4\le x\le T^C$, this entire contribution is $O(T^{-1/3}L^4)$ before pairing with the coefficients $a_m$. Deleting the narrow rational neighborhoods still leaves a power saving. Hence the signed fixed-slope estimate reduces to squarefree composite divisors.

Apply the same Poisson identity in reverse to the prime-divisor terms. The Gevrey tails permit restoring the omitted divisors and harmonics, and the zero harmonic is negligible. The resulting coefficient, up to a superpolynomially small error, is
$$
 \frac{T}{2\pi N(T)\sqrt{x}}\sum_n K((n-x)/H)\log\operatorname{rad}(n),
 \qquad H=x/T.
$$
Here $\log\operatorname{rad}(n)=\sum_{p\mid n}\log p$ and
$\log n-\log\operatorname{rad}(n)=\sum_{p^j\mid n,,j\ge2}\log p$ exactly. The test with $\log n$ is itself superpolynomially small. Expand $\log x+\log(1+v/T)$ to a sufficiently high fixed order on the compact window $|v|\le A$. The remainder is negligible since $A/T$ is at most a fixed negative power of $T$ and the absolute integer-window sum of $|K|$ is $O(H\log(2+A))$. For each monomial $v^jK(v)$ apply Poisson summation over all integers. Its Fourier transform is a fixed derivative of $2\pi w(-r)$, and the samples at $r=0$ and $r=2\pi H\ell$ for $\ell\ne0$ are in the Gevrey tails.

For the prime-power remainder, powers $d=p^j\le Y$ are negligible by Poisson on $d\mathbb Z$. Put $D=x/T^{2/3}$. For $Y<d\le D$ the scaled spacing $d/H$ is bounded below, so the absolute $K$ sum on each progression is $O(\log(2+A))$. The total log weight of the powers is $O(\sqrt{D}L^2)$, giving $O(T^{-1/3}L\log(2+A))$ after normalization.

If $d>D$, then $n=d\ell$ in the packet implies $\ell\le2T^{2/3}$. For each $\ell$ and each unit bin of the additive coordinate, count the integer bases of the possible powers in the $d$ interval of relative width $O(1/T)$. This gives $O(L+\sqrt{x/\ell}/T)$ powers per bin, each of log weight $O(L)$. The harmonic envelope of $K$, followed by summation over $\ell$, gives the normalized bound
$$
 O\big(\log(2+A)[T^{2/3}L/\sqrt{x}+T^{-2/3}]\big)=O(T^{-1/3}L^4).
$$
Thus the prime-divisor contribution is negligible after multiplying by the $O(\log L)$ coefficient sum. The narrow neighborhoods have the previous absolute bound. Every nonsquarefree divisor has zero Möbius weight.

## Removing divisors supported on the smallest primes {#ou-native-prime-normalizer-small-prime-support}

Fix $0<c<e^{-2}$ and set $z=cL^2$. All terms with greatest prime factor of $d$ at most $z$ have total absolute mass $O(\exp(-c_1 L/\log L))$ at each retained center, for some $c_1>0$. To see this, remove reciprocal arguments $2\pi kH/d>2$ by the Gevrey tail. The remaining $O(d/H)$ harmonics give absolute normalized mass $O(x^{-1/2})$ per divisor. For $\sigma=1/2-1/(2\log L)$ the count of squarefree divisors supported on primes at most $z$ is at most $X^\sigma\prod_{p\le z}(1+p^{-\sigma})$.

Since $\log x\ge2L-4\log L$ and $X/x=1+O(A/T)$, the quotient $X^\sigma/\sqrt{x}$ is at most $\exp(-(1+o(1))L/\log L)$. Partial summation with the prime number theorem gives $\sum_{p\le z}p^{-\sigma}=(1+o(1))z^{1-\sigma}/[(1-\sigma)\log z]=(e\sqrt c+o(1))L/\log L$. This bounds the logarithm of the Euler product, and $e\sqrt c<1$ leaves a strict saving. The estimate survives the narrow rational exclusion because it uses absolute values. The squarefree composite remainder may therefore be restricted to divisors with largest prime factor exceeding $cL^2$.

## A signed bilinear sum with small cofactors {#ou-native-prime-normalizer-small-cofactor}

Let $M=\lfloor\min(x^{1/4},T)/L^{18}\rfloor$ and $Z=X/(M+1)$ at a retained center. With the same cutoffs and height weight,
$$
 S_x=-\frac{\sqrt{x}}{N(T)}\sum_{m\le M}\frac{\mu(m)}m
   \sum_{\substack{p\ \mathrm{prime},\ p\le Z\\Y<mp\le X}}
       \frac{\log p}{p}\sum_{k\le B_*} e^{2\pi i kx/(mp)}w(2\pi kH/(mp))
   +O(L^{-3}).
$$
To prove this, split $\log d$ by its prime factors. For each $p\mid n$, the coefficient $-\sum_{d\mid n,\,p\mid d}\mu(d)$ is one if $n$ is a power of $p$ and zero otherwise. Thus the part of $\log d$ supplied by $p\le Z$ becomes a sum over proper prime powers after reversing Poisson, since $Z<x-AH$. Its normalized contribution is power-small by the same unit-bin count. In the part with $p>Z$, write $d=mp$. Then $m\le M$, $p>m$, and $-\mu(mp)=\mu(m)$. Completing the inner prime sum at each $m$ and subtracting the added terms gives the displayed sign.

For the completion estimate apply the prime-divisor proof at $y=x/m$ with $J=ML^{10}$ and a proper-power split at $y/J$. Its normalized error is
$$
 O\big(J^{-1/2} L\log(2+A)+\log(2+A)(JL/\sqrt y+\sqrt J/T)\big).
$$
Indeed the high-power multiples number at most $2J$ and their unit-bin count is as above. The rescaled lower divisor cutoff is below the split since $J\le T/L^8$. Multiplying by $m^{-1/2}$ and summing gives respectively $O(L^{-3})$, $O(JML^2/\sqrt{x})$ and $O(\sqrt{JM}L/T)$, which are $O(L^{-3})$ in total. Throughout the completion $Y/M^2$ grows at least as $L^{34}$, so $p>m$ and the product $mp$ determines the pair. The narrow rational neighborhoods therefore have their earlier absolute saving. This equivalence retains the original coefficients $a_m$. The resulting bilinear sum still needs a signed cancellation estimate.

## Discarding exceptionally many prime factors {#ou-native-prime-normalizer-large-factor-count}

For fixed $0<\varepsilon<1/2$, put $J=\lceil(1/2+\varepsilon)\log X/\log\log X\rceil$. Integers up to $X$ with at least $J$ distinct prime factors number at most $X( e\sum_{p\le X}p^{-1}/J)^J$, by counting distinct $J$-prime subsets and their multiples. Mertens' estimate makes this $X^{1/2-\varepsilon+o(1)}$. The absolute normalized bound $O(x^{-1/2})$ per divisor then gives $O(x^{-\varepsilon/2})$ for this entire part, even with the large-prime and rational-arc restrictions. The cutoff is on the number of prime factors of the divisor $d$.

## Factoring the fixed-slope packet on the critical line {#ou-native-prime-normalizer-critical-line-factorization}

Keep $A=L^{12}$, the height trim $a=1/L$, and the kernel $K$ with angular transform $2\pi w(-r)$. Use the exact logarithmic packet on the additive lattice
$$
 \widetilde K(v)=(1+v/T)^{-1/2}K(T\log(1+v/T)),\qquad
 X=\lfloor x e^{A/T}\rfloor .
$$
Put $M_0=\lfloor\min(x^{1/4},T)/(4L^{18})\rfloor$. Let $F_0$ be the cumulative distribution of a fixed smooth probability density supported in $(1,2)$. Average the cofactor cut of the preceding proof over $M=\lfloor tM_0\rfloor$ with this density. At an integer product $n=mq\ell$ the conditions $m\le M$, $q\le X/(M+1)$ become $m\le tM_0<\lfloor X/q\rfloor$. For $\ell\ge2$ and $n\le X$ their averaged weight is exactly $F_0(\lfloor X/q\rfloor/M_0)-F_0(m/M_0)$. It vanishes unless $m\le2M_0$ and $q\le X/M_0$. For $\ell=1$ in the packet, $(X-mq)/q=O(AM_0/T)<1$, so $\lfloor X/q\rfloor=m$ and the same difference is zero.

The cofactor completion remains valid with this kernel. On its support $\widetilde K(v)=O((1+|v|)^{-1})$, giving the same absolute count of proper prime powers. For the Poisson exclusions, expand in $T\log(1+v/T)-v$ and the amplitude $(1+v/T)^{-1/2}$. At any fixed derivative order the remainder is smaller than any prescribed inverse power of $T$ after sufficiently many terms since $A$ is polylogarithmic. Each explicit transform is a derivative of a polynomial times $w(-r)$, which has the same tail savings outside the height interval and at zero. These bounds justify the reverse Poisson steps and the smooth $\log n$ subtraction. Including the higher powers in the prime factor costs $O(L^{-3})$ by the same split at $y/J$ for $y=x/m$, since the cutoff weight is independent of $\ell$ on each progression.

Write $M(s)=\sum_{m\le2M_0}\mu(m)m^{-s}$ and $P(s)=\sum_{q\le X/M_0}\Lambda(q)q^{-s}$. Let $M_F(s)$ insert $F_0(m/M_0)$ and $P_F(s)$ insert $F_0(\lfloor X/q\rfloor/M_0)$ into the respective polynomials. The separated arithmetic weight has Dirichlet series $\zeta(s)[M(s)P_F(s)-M_F(s)P(s)]$. The Mellin transform of the test is
$$
 \frac{x^s}{T}\int K(u)\exp((s-1/2)u/T)\,du .
$$
Its value at the zeta pole is negligible by Taylor expansion and the suppressed zero-frequency derivatives. On $s=1/2+it$ it is exactly $(2\pi x^s/T)w(t/T)$. Thus the normalized fixed-slope coefficient is
$$
 S_x=-\frac1{2\pi N(T)}\int_{\mathbb R}x^{it}w(t/T)
 \zeta(1/2+it)[M(s)P_F(s)-M_F(s)P(s)]\,dt+O(L^{-3}).
$$
The contour shift uses the rapid decay of the compact smooth test. The error is $o(V_L)$ after pairing with the original $a_m$. The signed estimate for this integral on the exact centers is the remaining step.

### One common mollifier

On the packet support put $\nu=n/q=m\ell$. The identity $F_0(\lfloor X/q\rfloor/M_0)=F_0(\nu/M_0)$ holds exactly. When $\nu\le2M_0$, $(X-n)/q=O(AM_0/T)<1$, so the floor is $\nu$. Above that bound both weights are one. Summing over $m\mid\nu$ changes the difference to
$$
 \sum_{m\mid\nu}\mu(m)(1-F_0(m/M_0))-1_{\nu=1}.
$$
This is zero for $\nu\le M_0$. Hence one may use any fixed smooth prime cutoff $g(q/Q)$ with $g=1$ on $[0,1]$, $g=0$ on $[2,\infty)$, taking $Q=x/M_0$. For every $q>Q$ in the packet, $\nu\le M_0e^{A/T}<M_0+1$ and the added coefficient vanishes.

The single mollifier $M_{\rm sm}(s)=\sum_m\mu(m)(1-F_0(m/M_0))m^{-s}$ and the prime polynomial $P_Q(s)=\sum_q\Lambda(q)q^{-s}g(q/Q)$ give the same critical-line pairing with $[\zeta(s)M_{\rm sm}(s)-1]P_Q(s)$ in place of the difference of products. The $-P_Q(s)$ term pairs to zero exactly, since $q\le2x/M_0$ is outside the compact logarithmic packet. One may use $M_0=\lfloor T^{1/2}/(4L^{20})\rfloor$ for every retained center. The same mollifier therefore serves all the original signed azimuth coefficients.

### A smaller dual range at centers near $T^2$ {#ou-native-prime-normalizer-dual-slopes}

Fix $0\le\delta<1/2$ and $0<\kappa<1/2-\delta$. For the part of the fixed-prime pairing with $T^2/L^4\le x\le T^{2+\delta}$, apply the balanced smooth approximate functional equation to the zeta factor. It gives a direct sum and a dual sum, both with complementary index $\ell\le T^{1/2+\epsilon}$ for fixed sufficiently small $\epsilon>0$. The free phase on the direct side is $t\log(x/(mq\ell))$. On the dual side the saddle is $t_*=2\pi x\ell/(mq)$. In the leading dual sum every reduced slope $\ell/m=a/b$ satisfying
$$
 \max(a^2 b,a^3)\le T^{1/2-\delta-\kappa}
$$
can be removed with separate error $O_\eta(T^{-\kappa/2+\eta})$ for each fixed $\eta>0$ before pairing with the original $a_m$. Here the sum over common multiples of $a,b$ is taken before applying the bound.

For the functional equation, use the completed-zeta weight
$$
 V_s(\ell)=\frac1{2\pi i}\int_{(3)}
 e^{z^2}\pi^{-z/2}\frac{\Gamma((s+z)/2)}{\Gamma(s/2)}
 \ell^{-z}\frac{dz}{z}.
$$
Shifting this integral with zeta inserted and using the functional equation gives the weights $V_s(\ell)$ and $V_{1-s}(\ell)$. The crossed poles of the completed function contribute exponentially small terms in the supported height range. Stirling gives arbitrarily rapid decay beyond $\ell/\sqrt t\gg1$, including fixed derivatives of these weights with respect to $t$. Smoothly cutting to $T/(2L)\le t\le2T$ costs less than any power of $T^{-1}$ by the Gevrey tails. On the direct side integration by parts removes $|\log(x/(mq\ell))|>T^{-1+\epsilon}$. When $\nu=m\ell\le T^{1/2-\epsilon}$, the mollifier is on its plateau and a negative-line shift in $V_s$ makes $V_s(\nu/m)=1$ to arbitrary power precision. The sum over $m\mid\nu$ then vanishes except at $\nu=1$. That term is outside the compact logarithmic packet.

On the dual side the phase is $t(1+\log(t_*/t))+\pi/4$ by Stirling. Its derivative is $\log(t_*/t)$ and its Hessian at the saddle is $-1/t_*$. The stationary factor is $\sqrt{2\pi t_*}e^{it_*}$ after the Hessian phase cancels $\pi/4$. The leading sum is
$$
 -\frac{\sqrt{x}}{N(T)}
 \sum_{m,q,\ell}\frac{\mu(m)(1-F_0(m/M_0))\Lambda(q)g(qM_0/x)}{mq}
 e^{it_*} w(t_*/T)V_{1/2-it_*}(\ell).
$$
Here a smooth height cutoff is understood and $t_*$ is restricted to $[T/(4L),4T]$. Integrating by parts removes other saddles. Each successive stationary coefficient costs $T^{-1}$ times powers of $L$. The total absolute prefactor after the $\ell$ cutoff is at most $(\sqrt{x}/N(T))T^{1/2+\epsilon}O(L^3)$. Hence the corrections are power-small in the displayed $x$ range for sufficiently small $\epsilon$.

Write $m=br,\ \ell=ar$ with $(a,b)=1$. The phase and height now depend on $a,b,q$ only. For squarefree $b$, the sum over $r$ after factoring out $1/b$ is
$$
 \sum_r\frac{\mu(br)}r(1-F_0(br/M_0))V_{1/2-it_*}(ar).
$$
Set $R_0=\min(M_0/b,\sqrt{t_*}/a)$. Applying the estimate obtained from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $O_\rho(b^\rho R_0^{-1/2+\rho})$ for $R_0\ge2$ and every fixed $0<\rho<1/2$. To see this, convolve $\mu$ with the indicator of integers supported on the primes of $b$, obtaining $\mu(r)1_{(r,b)=1}$. The RH Mertens estimate bounds its partial sums by $O_\rho(b^\rho u^{1/2+\rho})$, since $\prod_{p\mid b}(1-p^{-1/2-\rho})^{-1}\ll_\rho b^\rho$. Its harmonic series converges to zero by the Euler product. Subtract this zero series and use partial summation. The smooth weight differs from one below $R_0$ by $O_D((r/R_0)^D)$ with corresponding derivative bounds, and has uniformly bounded total variation above $R_0$. These follow from the plateau of $F_0$, shifting $V_s$ left and right, and Gaussian suppression of the distant gamma poles. If $b$ is not squarefree, every summand is zero.

For $a\in[U,2U)$, $b\in[B,2B)$, one has $R_0\gg T^{1/2}/(L^{20}\max(U,B))$. The sum over $a$ costs $O(U)$, the harmonic sum over $b$ is $O(1)$, and $\sum_q\Lambda(q)/q=O(L^2)$ on the finite support. The full bound for the block is therefore
$$
 T^{\delta/2-1/4+o(1)}(U\sqrt B+U^{3/2}).
$$
A block meeting the excluded set satisfies $U^2 B,U^3\le T^{1/2-\delta-\kappa}$; summing over the $O(L^2)$ blocks proves the claim. The signed pairing of the surviving slopes and direct terms is the remaining estimate.

On dyadic prime blocks $q\asymp P$, write $Y=xa/(bP)=P^\beta$. Put $e(y)=e^{2\pi i y}$. If $1/2\le\beta\le7/6$, Vaughan's identity and second derivatives bound each subinterval sum of $\Lambda(q)e(xa/(bq))$ by $P^{1-\eta_2(\beta)+o(1)}$, where
$$
 \eta_2(\beta)=
 \begin{cases}
  \beta/10 & 1/2\le\beta\le5/7,\\
  (2-\beta)/18 & 5/7\le\beta\le7/8,\\
  (6-5\beta)/26 & 7/8\le\beta\le7/6 .
 \end{cases}
$$
Take Vaughan's two cutoffs to be $P^v$ and the differencing length to be $P^h$, with a sufficiently small constant factor in the latter. The Type I phase is $C/(mn)$, $C=xa/b$, and its second derivative in $n$ is of size $Y/(P/m)^2$. For Type II first use Cauchy–Schwarz in a block $m\asymp M$ and difference with shift $j$ in $n\asymp N$, where $MN\asymp P$. The second derivative of $(C/m)(1/(n+j)-1/n)$ has size $(Yj/N)/M^2$. Summing the derivative-test bounds gives the five savings
$$
 1-2v-\beta/2,\quad \beta/2,\quad h/2,\quad
 (1+v-\beta-h)/4,\quad(v+\beta+h-1)/4.
$$
On the three $\beta$ intervals take respectively $(v,h)=((5-3\beta)/10,(5-3\beta)/10)$, $((4-2\beta)/9,1-\beta)$ and $((5-2\beta)/13,(6-5\beta)/13)$. Their minima give $\eta_2$.

For $15/14\le\beta<3/2$, third derivatives give saving $\eta_3(\beta)=(3-2\beta)/24$. A phase with third derivative of size $Z/N^3$ on an interval of length at most $N$ has sum $O(N^{1/2}Z^{1/6}+NZ^{-1/6})$, by differencing and the second derivative test. In Type I use $Z=Y$ and $N=P/m$, which gives savings $1/2-v-\beta/6$ and $\beta/6$. In the differenced Type II sum use length $M$ and $Z=Yj/N$, giving $h/2$, $(1+2v-\beta-h)/12$ and $(v+\beta+h-1)/12$. The choice $v=3/8-\beta/12$, $h=1/4-\beta/6$ gives $\eta_3$.

For a contributing block with $P=T^s$, the saddle condition gives $\beta=1/s+O(\log L/L)$. The original amplitude in $q$, after removing $1/(bq)$, has sup norm and total variation bounded by the harmonic Möbius bound above, up to powers of $L$. This follows by the same Mellin shifts after one scaled height derivative, since the derivative of the constant term vanishes. Partial summation gains the prime saving without altering the cofactor or azimuth weights. For $T^{29/30}\le q\le T^{31/30}$ the saving in $T$ is at least $2/65-o(1)$ by $\eta_2$. For any fixed $0<\sigma\le1/6$ and $q\ge T^{2/3+\sigma}$ it is at least $\sigma/8-o(1)$, using $\eta_3$ up to $s=14/15$ and $\eta_2$ above it. A gain $T^{-d+o(1)}$ enlarges the excluded slope range to $\max(a^2b,a^3)\le T^{1/2-\delta+2d-\kappa}$ by the same dyadic estimate. All common multiples stay in the amplitude.

### Prime factors and sparse complementary products {#ou-native-prime-normalizer-direct-restrictions}

Both half-length sums can use ordinary primes in place of $\Lambda(q)$. The respective errors are $O(T^{-1/4+o(1)})$ and $O(L^{-11})$ per retained center. On the direct side use $\nu=m\ell$ and the product window from the functional-equation split. The number of admissible $\nu$ for fixed $q$ is $O(1+xT^{-1+\epsilon}/q)$, with at most $\tau(\nu)=T^{o(1)}$ choices of $m$ for each. The integral and its normalization give $O(1/(L\sqrt x))$ per product after removing the $\Lambda(q)$ factor. Proper prime powers have total $\Lambda$ weight $O(\sqrt P)$ on any dyadic interval $[P,2P]$, by the Chebyshev bound on ordinary primes applied to each exponent. Summing with the bounds $q\gg x/T^{1+\epsilon}$ and $q\ll x/M_0$ gives
$$
 T^{o(1)}\big(M_0^{-1/2}+T^{-1/2+3\epsilon/2}\big).
$$

At a dual saddle, the sum over $\ell$ of absolute weights is $O(\min(\sqrt T,Tmq/x))$. The first bound uses the rapid decay of the zeta weight and the second uses the upper height cutoff. Split the proper powers at $q=x/(m\sqrt T)$. The dyadic weight bound gives
$$
 \sum_{q\ {\rm proper}}\frac{\Lambda(q)}q\min(\sqrt T,Tmq/x)
 \ll \sqrt{T^{3/2}m/x}.
$$
With the stationary prefactor $\sqrt x/N(T)$ and the sum of $m^{-1/2}$, this costs $O(T^{3/4}\sqrt{M_0}/N(T))=O(L^{-11})$. Each retained higher stationary term adds a negative power of $T$ times fixed powers of $L$, since its differentiated height weights retain rapid decay in $\ell/\sqrt T$.

For the direct sum set $R_1=M_0\sqrt T$. For any subset of complementary products $\nu$ with weighted dyadic count $\sum_{Y\le\nu<2Y}\tau(\nu)\ll Y\log(2Y)E$, its normalized contribution is bounded by
$$
 O\left(E\left[\frac{R_1L}{\sqrt x}
       +\frac{\sqrt x}{T}L^2\log(2L)\right]\right)
$$
up to an error smaller than any fixed inverse power of $T$. To see this, write $\lambda=\log(x/(\nu q))$ and let $I_\ell(\lambda)$ be the direct height integral. For fixed $B,J$ its bound is
$$
 |I_\ell(\lambda)|/T\ll_{B,J}
 (1+\nu/R_1)^{-B}(1+T|\lambda|)^{-1}
                  (1+T|\lambda|/L^{12})^{-J}.
$$
The first derivative of the smoothed height weight has bounded integral norm. Its $j$th derivative costs $(L^{12}/T)^{j-1}$ in that norm by differentiating the two endpoint kernels. For $V_{1/2+it}(\ell)$, the differentiated left and right Mellin shifts give fixed $j\ge1$ bounds of order $t^{-j}\min((\ell/\sqrt t)^B,(\ell/\sqrt t)^{-B})$, with negligible residues. Their integral over the height range is $O((L/T)^{j-1}(1+\ell/\sqrt T)^{-B})$. The product rule and integration by parts give the kernel. Outside $\nu q\asymp x$, enough derivatives give a power saving. On that range sum over $q$ on its integer lattice. The integral of the scaled kernel with $J=2$ is $O(\log(2L))$, so this costs $O(L[1+x\log(2L)/(\nu T)])$ including $\Lambda(q)$. Use $T/N(T)\asymp L^{-1}$ and sum the dyadic $\nu$ blocks with the factor $(1+\nu/R_1)^{-B}$.

If $\nu$ has a square divisor $d^2$ with $d\ge D$, one may take $E\ll(\log(2D))^2/D$. Indeed $\tau(d^2k)\le\tau(d^2)\tau(k)$ and $\tau(d^2)\le d_3(d)$, and the tail of $\sum_{d\ge D}d_3(d)/d^2$ gives this bound. For $x\le T^2L^{C_1}$ with fixed $C_1\ge0$, take $D=L^{6+C_1/2}$ to obtain $o(L^{-3})$ per center.

If $\nu$ has a divisor at least $D$ supported on primes at most $y$, the same argument allows
$$
 E=\sum_{\substack{d\ge D\\P^+(d)\le y}}\frac{\tau(d)}d
 \le D^{-\eta}\prod_{p\le y}(1-p^{-1+\eta})^{-2}.
$$
With $y=L^b$ for fixed $b>0$, take $\eta=(\log\log y)/(2\log y)$. The logarithm of the product is $o(\log L)$, since $\sum_{p\le y}p^{-1+\eta}\ll\sqrt{\log y}\log\log y$. For $D=\exp(K(\log L)^2/\log\log L)$ with $K>2b(C_1/2+5)$, this again costs $o(L^{-3})$ per center. Both deletions preserve the original azimuth weights. The remaining direct prime sum still needs to be estimated jointly with the surviving dual terms.

For the same range $T^2/L^4\le x\le T^2L^{C_1}$, the direct sum can be restricted to $M_0<\nu\le T/L^{18}$ and $|\log(x/(\nu q))|\le L^{13}/T$, with error $O_D(L^{-D})$ for any fixed $D$. The upper cuts use spare powers of the two rapid factors in the height-integral bound. For $\nu\le M_0$, all divisors lie on the mollifier plateau. The constant term of $V_{1/2+it}$ cancels by Möbius inversion, apart from $\nu=1$, whose $q$ lies outside the compact logarithmic packet. On the retained heights, $\ell\le M_0$ gives $\ell/\sqrt t\ll L^{-39/2}$. A negative Mellin shift therefore gives arbitrary inverse-logarithmic accuracy for $V_{1/2+it}(\ell)-1$ and its scaled derivatives. The same height-integral estimate removes this remainder.

On the restricted window, $q\le x e^{L^{13}/T}/(M_0+1)<x/M_0$, so the smooth prime cutoff equals one. Also $q\gg T L^{14}>\nu$, making $q$ the unique largest prime factor of $\nu q$. For fixed $x$ the logarithmic centers $\log(x/\nu)$ at successive $\nu$ differ by $\log(1+1/\nu)\gg L^{18}/T$, so all these prime windows are disjoint at that $x$.

For exact overlaps across the original prime modes, let $S$ be their fixed set of primes and choose the admissible shorter $M_0=\lfloor\sqrt T/(4L^H)\rfloor$ with $H\ge C_1+30$. The upper $\nu$ bound becomes $T/L^{H-2}$. The divisor bound for finite $S$, with $\eta=1/2$, allows restriction to $\nu=sr$ with $s<L^{C_1+12}$ supported on $S$ and $r$ coprime to $S$. Its error is $O(L^{-4}\log(2L))$ per center. Since $x$ is supported on $S$ as a rational number, equality of $x/\nu$ and $x'/\nu'$ is equivalent to $r=r'$ and $x/s=x'/s'$, by valuations outside $S$. In a group of even-azimuth modes, each $v_p(s)$ is fixed modulo four, since all the $x$ are fourth powers. The common phase permits exact addition of the original signed coefficients in such a group.

More generally, if $x/x'=A/B$ in lowest terms and the two windows intersect, then $|A\nu'-B\nu|\ll B\nu L^{13}/T$. Orient the comparison so $B=\min(A,B)$. For $\min(A,B)\le L^{H-16}$ this integer must be zero. Thus two overlapping windows in this range have exactly the same center. Exact coincidences always have $A,B<L^{C_1+12}$ by the valuation criterion. The larger-ratio overlaps and the total signed estimate remain to be controlled.

Windows with distinct centers can also be made disjoint across the entire band. Put $k=|S|$ and take $H\ge C_1+k+32$. For a pair of modes whose reduced ratio $r=x'/x$ has numerator and denominator above $L^{H-16}$, overlap implies $\|r\nu\|\ll L^{15-H}$, where $\|u\|$ is distance to the nearest integer. For $1\le h\le K=\lfloor L^{H-17}\rfloor$ we have $\|hr\|\ge\exp(-O((\log L)^2))$. To see this, apply Matveev's bound to the nonzero product $(h/a)\prod_{p\in S}p^{m'_p-m_p}-1$, where $a$ is the nearest positive integer to $hr$. The logarithmic height of $h/a$ is $O(\log L)$, the other bases are fixed, and the exponents are $O(L)$. When $a=0$, the lower bound on $r$ in the logarithmic band suffices. [Matveev's logarithm bound](https://doi.org/10.1070/IM2000v064n06ABEH000314)

The geometric sums of $e^{2\pi i hr\nu}$ on a dyadic $\nu$ block are at most $\exp(O((\log L)^2))$. Erdős–Turán therefore bounds the overlap count on $[Y,2Y)$ by $O(Y L^{17-H})$, since $Y\gg M_0$ and the error from the harmonic sums is smaller than $Y$ times any fixed inverse power of $L$. There are $O(L^k)$ modes. After taking their union, Cauchy–Schwarz and $\sum_{\nu\le 2Y}\tau(\nu)^2\ll Y(\log(2Y))^3$ give total divisor weight $O(Y L^{(k+20-H)/2})$ among all offending $\nu$ at a given $x$. The direct kernel bound gives normalized cost $O(L^{(C_1+k+22-H)/2}\log(2L))=O(L^{-5}\log(2L))$ per center. Remove those windows and combine all exact coincidences by their common phase. The signed sum of the surviving prime counts and dual terms still needs a joint estimate.

Each retained direct window may use the centered weight $(\log q)1_{q\ {\rm prime}}-1$. Replace its sharp ends by a fixed smooth function of $\log(q/q_0)/\omega$, with $q_0=x/\nu$ and $\omega=L^{13}/T$. The kernel tail bounds give arbitrary inverse-logarithmic accuracy for this change. At each retained height, the integral for the unit-density term is the Fourier transform in $y=\log(q/q_0)$ of $q_0^{1/2}e^{y/2}\psi(y/\omega)$. Integrating by parts $J$ times bounds it by $O_J(q_0^{1/2}\omega(|t|\omega)^{-J})$. The nonzero Poisson terms on the integer lattice are bounded in total by $O_J(q_0^{1/2}\omega(T/q_0)^J)$ by differentiating in $q$. Here $|t|\omega\gg L^{12}$ and $q_0/T\gg L^{H-6}$. Multiplication by the remaining height and divisor weights costs only powers of $L$, since $\sum_{\nu\le T}\tau(\nu)/\nu\ll L^2$ and $\sqrt{x}\omega\ll L^{C_1/2+13}$. Both bounds therefore give arbitrary inverse-logarithmic accuracy for the centered replacement.

### A local divided difference at the zeros {#ou-native-prime-normalizer-local-zero-difference}

For all retained centers $x_m$ in the fixed polynomial range, the signed critical-line pairing can be expressed using only ordinates lying within $O_D(\log L/L)$ of the contributing zeros, at additional error $O_D(L^{-D})$ for any fixed $D$. The original complex coefficients $a_m$, height weight $w$, and zero multiplicities stay in the formula.

Choose $0<\kappa_0<1/2$, $B=\kappa_0 L$, $Q_x=x/M_0$, and widen the prime cutoff to $g_0(\log(q/Q_x)/B)$. The function $g_0$ equals one at and below zero and vanishes at and above one. The widened cutoff is exact in the compact integer packet. Every $q>Q_x$ there forces $\nu=n/q\le M_0e^{A/T}<M_0+1$, where the grouped coefficient vanishes. Moreover $q\le Q_x e^B<x e^{-A/T}$ throughout the support, so the constant $-1$ in $\zeta(s)M_{\rm sm}(s)-1$ has zero pairing with this prime polynomial.

Let $G_B$ be the Mellin transform of the widened cutoff. Prescribe $-g_0'(u)$ as the normalized density $c_\theta \xi(u)e^{-\theta(u-1/2)^2}$ on $[0,1]$, where $\xi$ is smooth, equals one on $[1/4,3/4]$, and $\theta=K_D\log L$. Integration by parts gives $zG_B(z)=\int_0^1(-g_0'(u))e^{Bzu}du$. On $z=\eta+iv$, $\eta=1/L$, the full Gaussian transform has modulus $O(e^{-(Bv)^2/(4\theta)})$. Cutting the Gaussian outside $[1/4,3/4]$ costs $O((1+\theta)^C e^{-c\theta}(1+|Bv|)^{-2})$ by two integrations by parts. Thus the Mellin integral can keep $|v|\le C_D\log L/L$ at the stated precision. The pole at $z=1-s$ is negligible by repeated integration by parts at the substantial heights and the Gevrey height tail elsewhere. RH permits shifting to $\Re z=\eta$.

Put $t=h-v$, $s_t=1/2+it$, $d=\eta+iv$, $s_h=s_t+d$, and $P_\eta(h)=\sum_m a_m x_m^{\eta+ih}$. The signed pairing is
$$
 -\frac{1}{4\pi^2N(T)}
 \int_{\mathbb R}\int_{|v|\le C_D\log L/L}
 P_\eta(h)M_0^{-d}\,[dG_B(d)]\,w(t/T)M_{\rm sm}(s_t)
 \sum_\rho m_\rho\psi(h-\operatorname{Im}\rho)
 \frac{\zeta(s_t)}{(s_t-\rho)(s_h-\rho)}\,dv\,dh .
$$
Here $\rho=1/2+i\gamma$ ranges over distinct zeros, and $m_\rho$ is its multiplicity. The value at $s_t=\rho$ is obtained by continuity. The cutoff $\psi$ equals one on $[-r,r]$ and is supported in $[-2r,2r]$, with $r=C'_D\log L/L$ at least four times the retained shift. Convolve the indicator of $[-3r/2,3r/2]$ with $J$ smooth mass-one kernels of radii $r/(2J)$, with $J$ of order $\log L$. Its derivatives through order $J$ cost $(CJ/r)^j$, by placing each derivative on a different kernel.

To check the reduction, insert the smooth height cutoff on $[T/(2L),2T]$ and denote the resulting $w(t/T)\zeta(s_t)M_{\rm sm}(s_t)$ by $F_T(t)$. The approximate functional equation compresses its Fourier support to $|\xi|\le 7L/4$ with uniform error $O_A(T^{-A})$ for any fixed $A$. The direct derivatives of phase are $-\log(m\ell)$ and the dual derivatives are $-\log(t/(2\pi))+\log(\ell/m)$. In the half-length sums both stay within $5L/3$ in magnitude for large $T$. Outside that band repeated nonstationary integration by parts controls the Fourier tails, including any polynomial count of terms.

From both $-\zeta'/\zeta(s_h)$ and $-\zeta'/\zeta(s_t)$, subtract their near-pole sums with the same $\psi(h-\gamma)$. In the regular remainder each surviving local denominator is of magnitude at least $r/2$. The local partial fraction expansion and its analytic remainder on a fixed-radius disk give derivative bounds $O((L/r)(CJ/r)^j)$ through $j=J$, after a smooth large-height cutoff. Let $K$ be a Schwartz kernel whose Fourier transform is one near zero and supported in $[-1/8,1/8]$. The inverse transform of $(1-\widehat K(u))/(iu)^J$ has $L^1$ norm at most $C_0^J(1+J)$, by bounding the multiplier and its first derivative in $L^2$. Thus removing the low-pass approximation of bandwidth $L/8$ leaves sup norm $O((L/r)(1+J)(C_1J/(Lr))^J)$. With $C'_D$ sufficiently large this is smaller than any required power of $L^{-1}$. The low-pass part multiplied by the compressed $F_T(h-v)$ has frequencies of magnitude at most $15L/8$, below every $\log x_m\ge2L-4\log L$. Its pairing therefore vanishes.

Subtracting $-\zeta'/\zeta(s_t)$ before this reduction is harmless. Its product with $\zeta(s_t)M_{\rm sm}(s_t)$ is $-\zeta'(s_t)M_{\rm sm}(s_t)$ and its pairing is smaller than every power of $T^{-1}$ by the same frequency separation, with the differentiated functional equation. The difference of the two near-pole factors is $d/[(s_t-\rho)(s_h-\rho)]$, giving the displayed divided difference. Its joint signed sum is the estimate required for the fixed-prime law.

The local sum also tolerates discarding exceptionally crowded zero neighborhoods. Put $N_b(y)=\sum_{|\gamma-y|\le b}m_\gamma$ with $b$ a fixed positive multiple of $\log L/L$. Apply the explicit formula to $(\sin((u-y)/b)/((u-y)/b))^2$, which has a positive lower bound on $|u-y|\le b$ and Fourier support $[-2/b,2/b]$. For substantial heights this gives
$$
 N_b(y)\ll bL+1+|P_b(y)|,\qquad
 P_b(y)=\sum_{p\le e^{2/b}}c_p p^{-iy},\qquad
 |c_p|\ll b\,\frac{\log p}{\sqrt p}.
$$
The $1$ absorbs proper powers and the suppressed pole terms. Chebyshev's bound gives $\sum_p|c_p|^2\ll1$. With $k=\lfloor bL/8\rfloor$, the polynomial $P_b^k$ has length at most $T^{1/4}$. Its squared coefficients sum to at most $k!(\sum_p|c_p|^2)^k$ by unique prime factorization. The Dirichlet polynomial mean-value theorem and Markov's inequality give the set $N_b(y)>C b L$ measure $O_A(T L^{-A})$ for every fixed $A$, with sufficiently large fixed $C$.

If a selected zero has more than $C_*rL$ zeros within $4r$, then every $h$ within $2r$ of it has that count in radius $6r$. The exceptional set thus covers all those $h$. The local quotient $F_T(t)/(s_t-\rho)$ is bounded by $V_T(t)=\sup_{|y-t|\le3r}|F_T'(y)|$. The fourth-moment bound $\|F_T\|_2\ll\sqrt T L^2$, frequency compression, and $\|V_T\|_2\le\|F_T'\|_2+6r\|F_T''\|_2$ give $\|V_T\|_2\ll\sqrt T L^3\log L$. The other denominator is at least $\eta$ in modulus, and the unit-interval zero count is $O(L)$. Cauchy–Schwarz over the exceptional $h$ region therefore bounds its entire normalized contribution by $O_D(L^{-D})$. The retained neighborhoods contain $O_D(\log L)$ zeros counted with multiplicity.

## The common integer product and the centered slope bound

Keep the exact packet center $T^2/(\log T)^4\le x\le T^{2+\delta}$, with fixed $0\le\delta<1/2$, and write $L=\log T$ and $e(u)=\exp(2\pi i u)$. The estimates act on each actual mode and retain its azimuth coefficient. The Möbius tail and short-interval prime variance use the frozen classical Riemann hypothesis theorem [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis).

### The two weights on one product

In the two half-length sums put $y=x/(mq)$ and let $\chi_T$ be the smooth height cutoff. Keep any common set of $(m,q)$ indices. Poisson summation in the complementary dual index $\ell$, followed by $t=2\pi y\ell$, changes the leading stationary term to

$$-\frac{1}{2\pi N\sqrt{x}}\sum_{m,q}\mu(m)\bigl(1-F(m/M_0)\bigr)\Lambda(q)g(q/Q)
  \sum_{k\in\mathbb Z}\int \chi_T(t) w(t/T)V_{1/2-it}\!\left(\frac{t}{2\pi y}\right)e^{it(1-k/y)}\,dt.$$

The smooth $\ell$ weight extends by zero through $\ell=0$. The integrand amplitude has fixed scaled $t$ derivatives bounded by powers of $L$. Repeated integration by parts restricts to $|1-k/y|\ll T^{-1+\epsilon}$ with arbitrary power precision. The direct term can use the same window. There $k>0$, and

$$1-k/y=\log(y/k)+O(T^{-2+2\epsilon}),
\qquad \frac{t}{2\pi y}=\frac{t}{2\pi k}\bigl(1+O(T^{-1+\epsilon})\bigr).$$

The phase replacement costs $O(T^{-1+2\epsilon})$ per term and the weight replacement costs $O(T^{-1+\epsilon})$. Count actual integer products $mqk$ in an interval of length $O(xT^{-1+\epsilon})$. Each has at most $d_3(mqk)$ factorizations, so the normalized absolute mass is at most $T^{o(1)}(x^{-1/2}+x^{1/2}T^{-1+\epsilon})$. This also permits replacing the direct square-root normalization of $mqk$ by $\sqrt{x}$.

For $u=k/\sqrt{t/(2\pi)}$, Stirling reduces the two weights to the Mellin integrals with kernels $e^{z^2+i\pi z/4}u^{-z}/z$ and $e^{z^2-i\pi z/4}u^z/z$. Their sum is one by reflection of $z$ and the residue at zero. The weight error is $O(t^{-1})$ uniformly, using the line $\Re z=1$ for an argument at least one and the line $\Re z=-1$ with its residue for an argument below one. The preceding product count absorbs it, as well as the phase and direct normalization errors, with power savings for fixed sufficiently small $\epsilon$. The higher stationary coefficients already have a power saving on this range of $x$. Consequently both leading terms have the same exact integer product and phase $e^{it\log(y/k)}$, and the direct and dual weights add to one to power precision.

### Reduced phase displacement

At the square-root corner $A,B=T^{1/2+o(1)}$ let $a\asymp A$, $b\asymp B$ and $q,q'\asymp P$ in the reciprocal dual block. Put $x=A_0/B_0$ in lowest terms, $d_b=(A_0,b)$, and $M_b=B_0b/d_b$. For distinct ordinary primes $q,q'$ outside the fixed prime set the difference of the two phases modulo the integers has numerator

$$h=(A_0/d_b)(a q'-a' q)-j M_bqq'$$

over $M_bqq'$ for some integer $j$. This numerator is nonzero because reduction of $h=0$ modulo $q$ is impossible for $0<a<q$. If $0<|h|\le T^{1/2-\eta}$ with fixed $\eta>0$, fixing $b,a,q,h$ determines $q'$ modulo $q$, hence gives $O(1)$ possibilities in its dyadic interval. Reduction modulo $q'$ then determines $a'$, since $0<a'<q'$. The full pair contribution is bounded in absolute value by $B T^{-\delta_x-\eta+o(1)}$ in the $b$ second moment, with $x=T^{2+\delta_x}$ and $P=T^{1+\delta_x+o(1)}$. Indeed the count is $O(BAP T^{1/2-\eta})$, the two prime weights divided by $q,q'$ cost $O(L^2/P^2)$, and both complete harmonic amplitudes are $T^{o(1)}$.

### Joint control away from the square-root edges

For a general dyadic slope block set $U=A/B$, $Y=x/P$, and

$$R=\min\left\{\frac{M_0}{2B},\frac{\sqrt{T/(4L)}}{2A}\right\}.$$

An occupied block has $UY=T$ up to fixed powers of $L$. Expand the smooth amplitude in a Fourier series in $q/(4P)$ after smooth extension off the dyadic block, keeping $\Lambda(q)/(bq)$ outside. For coefficient $j$ the Möbius tail for the complete harmonic in the reduced slope gives the bound

$$L^C(1+R)^{-1/2+\epsilon}(1+|j|)^{-4}
  K(b),\qquad K(b)=\prod_{p\mid b}(1-p^{-1/2-\epsilon})^{-1}.$$

The same tail applies to four scaled derivatives because derivatives of the constant Mellin residue vanish. The bound for $R<2$ follows from the absolute harmonic sum. Expanding $K(b)^2$ in squarefree divisors gives $\sum_{b\asymp B}K(b)^2\ll_\epsilon B$. Indeed the divisor coefficient at $p$ is $O_\epsilon(p^{-1/2-\epsilon})$, so its sum with weight $1/d$ converges.

For each Fourier mode put $S(z)=\sum_{q\asymp P}\beta_q e(zx/q)$, with $\beta_q=\Lambda(q)e(jq/(4P))/q$. Sample $S$ at the distinct reduced fractions $a/b$. Their spacing is $\gg B^{-2}$. The local Sobolev inequality on disjoint intervals of radius $d\asymp\min(B^{-2},Y^{-1})$ bounds the sampled norm squared by the integral of $d^{-1}|S|^2+d|S'|^2$ on an interval of length $O(U)$. For $P\le C_0T$, a scaled squared sinc majorant restricts frequency pairs to $|x/q-x/q'|\ll 1/U$. Each index has at most $O(1+P/(UY))$ neighbors. The corresponding integral bounds for $S$ and $S'$ are $\ll L^C U/P$ and $\ll L^C UY^2/P$, using $\sum_{q\asymp P}\Lambda(q)^2\ll PL$.

For $P>C_0T$ with a sufficiently large fixed $C_0$, replace $\Lambda(q)$ by $\Lambda(q)-1$. The normalized unit-density term is power-small because the reciprocal phase derivative is monotone with magnitude between $cT/(PL)$ and $1/2$ on a nonempty dyadic slope. First derivatives and partial summation bound its $q$ sum by $O(L^C/T)$ for each slope. The sum over $a$ costs at most $T^{1/2+o(1)}$, and $\sqrt{x}/N$ costs at most $T^{\delta/2+o(1)}$.

For the centered coefficients let $H=P^2/(Ux)$, with $H$ increased to one when necessary. Convolve the atoms at $x/q$ with an interval of length a small constant times $1/U$. Its Fourier transform is bounded below by $c/U$ over the sampling interval. Plancherel bounds the $z$ integral of $|S|^2$ by $O(U^2)$ times the squared integral of short sums of the atoms. In the variable $y=x/v$ these are centered prime sums over intervals of length $O(H)$, with measure comparable to $(x/P^2)\,dy$.

With the zeros placed on the critical line by [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the short-interval bound is $\int|\psi(y+h)-\psi(y)-h|^2\,dy\ll PhL^2$ for $1\le h\ll P$ on the enlarged dyadic interval. In the explicit formula, for $|\gamma|\le P/h$ integrate $u^{-1/2+i\gamma}$ over the interval of length $h$. The mean square in $\log u$ of the low-ordinate exponential sum is $\ll (P/h)L^2$, using a smooth majorant and the unit-interval zero count with multiplicities. For a higher dyadic shell of ordinate scale $Z$, use the two endpoint sums with coefficients $1/\rho$. The same argument bounds its squared norm by $O(P^2\log^2(2Z)/Z)$. Summing the norms of these geometric shells yields the same $\sqrt{Ph}L$ bound. Taking the supremum over initial integer intervals of length at most $O(H)$ costs two logarithms in the squared bound by dyadic decomposition and Cauchy–Schwarz.

Partial summation restores the smooth coefficient factors at cost $O((1+|j|)/P)$ and an additional $O(Y)$ for $S'$. A sharp lower block endpoint can pin the starting point over a set in $y$ of length $O(H+1)$. Its trivial unweighted squared integral is $O((H+1)^3L^2)$, absorbed because $H^2\ll P$ with a power margin for $\delta<1/2$. The resulting integral bounds for $S$ and $S'$ are $\ll (1+|j|)^2 L^C U/P$ and $\ll (1+|j|)^2 L^C UY^2/P$. Here $U^2 x(H+1)/P^3\ll L^C U/P$. Thus centering removes the growing neighbor factor for large $P$.

Combine sampling with Cauchy–Schwarz in $(a,b)$, the bounded dyadic mean of $K(b)^2$, and the summable Fourier coefficients. The normalization uses $(Y+B^2)U=UY+AB$ and $(\sqrt x/N)\sqrt{TA/(BP)}\ll L^C$. The leading dual block therefore satisfies

$$|U_x(A,B,P)|\ll_\epsilon L^C(1+R)^{-1/2+\epsilon}\sqrt{1+AB/T}+T^{-c}$$

for fixed $c>0$. This gives a power saving for every contributing $P$ when $A,B\le T^{1/2-\epsilon_0}$ with fixed $\epsilon_0>0$. The remaining square-root edges, where the complete harmonic may be short, require further signed cancellation.

### A logarithmic saving on part of the denominator edge

Write $Z=UY$ and $D_B=1+\log(2+2M_0/B)$. The amplitude sup norm and variation in $q/P$ are $O(D_B)$ for the original cutoff. The height weight $w$ has bounded variation by its positive smoothing of an interval indicator. The cutoff and Gamma factors also have bounded variation after monotone composition, and the absolute harmonic sum costs $D_B$. The second amplitude derivative costs at most $D_BL^C$. Thus the Fourier coefficients have a common absolute majorant $O(D_B)\min(1,1/|j|,L^C/|j|^2)$ for $j\ne0$ and $O(D_B)$ at zero. The sum of this majorant is $O(D_B\log(2L))$.

Keep $1+P/Z$ in the uncentered frequency-pair bound. With the original normalizer, the square of its scale factor is

$$\frac{x}{N^2}\frac AB (Z+AB)(1+P/Z)\frac{\log(2P)}P
=\frac{(Z+AB)(Z+P)\log(2P)}{N^2}.$$

Consequently $|U_x(A,B,P)|\ll D_B\log(2L)\sqrt{(Z+AB)(Z+P)\log(2P)}/N$. For fixed $K,C_0>0$ and $0<\eta\le1$, if $B\ge M_0/L^K$, $AB\le C_0T$ and $P\le C_0TL^{1-\eta}$, this is $O_{K,C_0,\eta}((\log(2L))^2 L^{-\eta/2})$. In particular, it tends to zero on the occupied blocks with $x\asymp T^2$, $A,B\asymp M_0$ and $P\asymp T$, where $R$ can stay bounded. The signed aggregate with the original azimuth coefficients still needs an estimate at the scale of the second-order law.

## Centering when both slopes have square-root size

Take the sharp $q$ block of the leading dual sum with $A,B=T^{1/2+o(1)}$. Replacing $\Lambda(q)$ by $\Lambda(q)-1$ changes the normalized block by $O(T^{-1/12+o(1)})$, uniformly in the exact center $x$. The large-$P$ first-derivative estimate above already covers $P\ge C_0T$. For $P<C_0T$ an occupied block has $P=T^{1+o(1)}$, $x=T^{2+o(1)}$, and $\sqrt{x}/N=T^{o(1)}$.

For fixed $a,b$, put $C=xa/b$. The unit-density sum is $\sum_{P\le q<2P}W(a,b,q)e(C/q)/q$, where $W$ includes the full harmonic sum. Its fixed scaled $a$ and $q$ derivatives are $T^{o(1)}$ by the Mellin estimates. Smooth each sharp endpoint from inside using a monotone transition of length $PT^{-\kappa}$, with $\kappa=1/10$. At an endpoint $Q_e$ the magnitude of the phase derivative is $C/Q_e^2$, linear in $a$ and of size $T^{o(1)}$. For fixed $b$, it lies within $O((1+C/Q_e^2)T^{-\kappa})$ of an integer for at most $(AT^{-\kappa}+1)T^{o(1)}$ choices of $a$. For those choices bound every partial $q$ sum on the transition by $T^{1/2+o(1)}$ by the second-derivative estimate. For the others the derivative stays a distance $\gg T^{-\kappa}$ from every integer throughout the transition, giving $O(T^\kappa)$ by the first-derivative estimate. Partial summation restores the edge amplitude at cost $T^{o(1)}/P$. After summing the slopes the normalized smoothing error is $O(T^{-\kappa+o(1)})$.

Poisson summation in $q$, with $z=q/P$, gives the phases $\phi_n(z)=C/(Pz)+nPz$ and smooth compactly supported amplitudes $H(a,b,z)$ in $1\le z\le 2$. The amplitudes have $j$th derivative bounded by $T^{j\kappa+o(1)}$ and first derivative of $L^1$ norm $T^{o(1)}$. Two integrations by parts discard the frequencies with no critical point in $[1/2,3]$, with summed error $O(T^{-2+2\kappa+o(1)})$. For large $|n|$ the bounds use $|\phi_n'|\gg |n|P$, ensuring summability.

Each remaining $n>0$ has critical point $z_*=\sqrt{C/n}/P$, and contributes

$$e(2\sqrt{nC}+1/8)\frac{H(a,b,z_*)}{\sqrt{\phi_n''(z_*)}}+O(T^{-3/5+o(1)}).$$

To obtain the error uniformly across the support, use a radius $d=T^{-2/5}$ at $z_*$. On that interval the cubic phase remainder is $O(T^{-1/5+o(1)})$ and freezing the amplitude costs $O(T^{-2/5+\kappa+o(1)})$. Multiply by the interval length. Off that interval integrate by parts with $|\phi_n'|\gg (C/P)|z-z_*|$ and the $L^1$ first derivative bound. The auxiliary cutoff derivative and the second phase derivative cost $O((C/P)^{-1}d^{-1})$. The tail of the quadratic Fresnel integral has that same bound. There are $T^{o(1)}$ such frequencies, so the normalized error after summing $a,b$ is $O(T^{-1/10+o(1)})$.

For each $b,n$, the stationary amplitude as a function of $a$ has supremum plus total variation $O(T^{-1/2+o(1)})$. The shrinking cutoff still has bounded variation because $z_*$ increases monotonically with $a$. Expand $(a,b)=1$ by $d\mid a,b$ and put $a=dj$. The phase $2\sqrt{nxa/b}$ has third derivative of size $Z/(A/d)^3$ with $Z=T^{1+o(1)}$ where the term is present. The third-derivative estimate on subintervals therefore gives

$$O\big((A/d)^{1/2} Z^{1/6}+(A/d)Z^{-1/6}+1\big).$$

This is the bound obtained by differencing at shift scale $((A/d)^3/Z)^{1/3}$ and then using the second-derivative estimate. The trivial bound covers shifts below one. Summing the divisors costs $T^{5/12+o(1)}$. Partial summation with the stationary amplitude gives the asserted $T^{-1/12+o(1)}$ saving, after the harmless sums over $n$ and the harmonic $b$ measure.

### Widening the range of close pairs

In the same square-root block, fix $0<\eta<1/6$. The part of the $b$ second moment with $|q-q'|\le B^{1/6-\eta}$ has absolute size $O(B T^{-\delta_x-\eta/2+o(1)})$ for either $\Lambda$ or $\Lambda-1$, where $x=T^{2+\delta_x}$. This is a signed part of the expansion.

For $a\ne a'$ the phase in $b$ has parameter $Z=|x(a/q-a'/q')|/B\asymp x|a-a'|/(BP)$, because $(A/P)|q-q'|=o(1)$. Thus $B^{1+o(1)}\le Z\le B^{2+o(1)}$ in the sense of subpower factors. Expand both full harmonics first, with indices $r,r'$. Their Möbius product and slope constraints give $\mu(r)\mu(r')\mu(b)^2{\mathbf{1}}_{(b,D)=1}$, where $D=aa'rr'$. Expand $\mu(b)^2$ by $d^2\mid b$ and the coprimality by $g\mid D,b$. On the progression $b=Kj$, $K=\operatorname{lcm}(d^2,g)\le 2B$, the third-derivative bound is $O((B/K)^{1/2} Z^{1/6}+(B/K)Z^{-1/6}+1)$. Because $K\ge d^2$, summation uses the harmonic and inverse-square sums in $d$ and the subpower divisor count of $D$. This gives $B^{o(1)}(B^{1/2}Z^{1/6}+BZ^{-1/6})\le B^{5/6+o(1)}$ on every subinterval. Partial summation restores the smooth amplitudes, with logarithmic absolute sums in $r,r'$.

There are $O(A^2 P B^{1/6-\eta})$ tuples for $a\ne a'$, each with prime-weight product $O(L^2/P^2)$. The $a=a'$ tuples are fewer by a factor of $A$ and can use the trivial $b$ bound. Using $A^2/P=T^{-\delta_x+o(1)}$ proves the estimate. The normalized Cauchy bound for this part is $O(T^{-\eta/4+o(1)})$. The centered correlations of separated indices with the original signed phases remain open.

The classical exponent pair $(11/82,57/82)$ extends the controlled gap to $|q-q'|\le B^{7/41-\eta}$. It follows from the trivial pair by the sequence $B,A,A,A,B,A$ of van der Corput processes, with $A(k,l)=(k/(2k+2),(k+l+1)/(2k+2))$ and $B(k,l)=(l-1/2,k+1/2)$. On $b=Kj$ the resulting bound is $Z^{11/82}(B/K)^{23/41}$ up to subpower factors and the lower-order terms $1+(B/K)/Z$. If $Z<B/K$ within the subpower margin, the second-derivative bound already suffices. Summing over the square divisors is convergent because $2(23/41)>1$, and the principal term is $B^{34/41+o(1)}$ since $Z\le B^{2+o(1)}$. The same tuple count and normalization yield $O(B T^{-\delta_x-\eta/2+o(1)})$ on the wider gap.

### Centering every leading dual block

The unit-density term has a uniform power saving on every occupied slope block. The preceding first-derivative argument covers $P\ge C_0T$. For smaller $P$, put $F_*=T/P$, which is bounded below by a positive constant. The saddle relation gives $AF_*\ll L^C BT^2/x$ and hence

$$\frac{\sqrt{x}}{N}\frac{AF_*}{\sqrt T}
\ll L^C(B/\sqrt{T})T^{-\delta_x/2}\ll L^C.$$

Keep the same endpoint smoothing with $\kappa=1/10$. If $F_*\ge T^{\kappa/2}$, the second-derivative estimate gives $O(L^C(T^{1/2-\kappa}/P+T^{-1/2}))$ after inserting the $1/q$ weight. The displayed normalization bounds the total error by $O(L^C(T^{-\kappa}+1/F_*))$. For $F_*<T^{\kappa/2}$, at most $O(F_*)$ integers can meet the endpoint derivative, and each gives $O(L^C(AT^{-\kappa}+1))$ nearby values of $a$. The second-derivative bound for these and the first-derivative bound for the rest give a power saving by the same normalization. The $+1$ term here costs $O(L^C T^{-1/2+\delta/2+\kappa/2})$.

In the Poisson step there are $O(F_*)$ stationary frequencies with $n\asymp F_*$ up to powers of $L$. Two integrations by parts cost $O(F_*L^C T^{-2+2\kappa})$ in total outside the stationary range, using $\sum_{|n|\gg F_*}(|n|P)^{-2}\ll F_*/T^2$. The same stationary expansion as above has error $O(L^C T^{-3/5})$ for each frequency. Multiplying by $(\sqrt{x}/N)AF_*$ keeps that error power-small. The stationary amplitude has supremum and variation $O(L^C T^{-1/2})$ in either $a$ or $n$.

If $A,F_*<T^{1/5}$, the normalized absolute mass of the leading terms is bounded both by $O(L^C T^{\delta_x/2-1/10})$ by their count and by $O(L^C T^{-\delta_x/2})$ by the saddle. Their geometric mean is $O(L^C T^{-1/20})$. If $F_*\ge T^{1/5}$, fix $a,b$ and sum in $n$. The length scale $J\asymp C/P^2$ lies between $T^{1/5}/L^C$ and $\sqrt T L^C$. The sixth derivative of $2\sqrt{nC}$ has size $Z/J^6$ with $Z$ of order $T$ up to powers of $L$, hence $J^{1/2}\le Z\le J^{6-1/2}$. The derivative bound for reciprocal-prime cancellation applies and gives a fixed power saving. Otherwise $A\ge T^{1/5}$. After expanding $(a,b)=1$ by $d\mid a,b$, the progressions with $A/d<T^{1/6}$ have a power-small total count relative to $A$. On the rest, $J=A/d\ge T^{1/6}$ and the seventh derivative of the square-root phase satisfies the same criterion with $Z\le J^{7-1/2}$. Partial summation restores the original stationary amplitude in each case.

Thus every leading dual block admits the centered weight $\Lambda(q)-1$ to power precision. The sharper exponent $-1/12+o(1)$ above applies when both slopes have square-root size.

### The centered compact packet for both halves

The complete direct term also admits $\Lambda(q)-1$, with error $O_D(L^{-D})$ for each fixed $D$, uniformly over $T^2/L^4\le x\le T^{2+\delta}$. For its unit-density term use a smooth partition at $q\asymp C_0T$ with $C_0$ sufficiently large. Above $C_0T$, take smooth dyadic pieces $q=Pz$ and apply Poisson at each fixed height. The phases, up to a constant, are $-t\log z/(2\pi)-nPz$. The derivative has magnitude $\gg T/L$ for $n=0$ and $\gg |n|P$ for $n\ne0$. The higher phase derivatives cost $O_j(T)$ and the weight has bounded scaled derivatives after its factor $P^{-1/2}$. Repeated integration by parts makes the contribution smaller than any inverse power of $T$ after all sums.

Below $2C_0T$, retain $mqk\asymp x$ using the direct height kernel, and write $\nu=mk$ and $R_1=M_0\sqrt T$. Then $\nu\gg x/T$. For fixed $\nu\asymp Y$ the sum of the unweighted packet kernel over $q$ is $O(1+x\log(2L)/(YT))$ by the nearest-integer term and the integral. Counting $\sum_{\nu\asymp Y}\tau(\nu)\ll Y\log(2Y)$ and using the Gamma-symbol factor $(1+Y/R_1)^{-B}$ bounds the normalized contribution by

$$\frac{L^C}{\sqrt x}\sum_{Y\gg x/T}(1+Y/R_1)^{-B}(Y+x\log(2L)/T)
\ll_B L^{C'}\,X^{1/2}(XL^{20})^{-B},\qquad X=x/T^2,$$

where the sum is dyadic and $C'$ can be fixed independently of $B$. Since $X\ge L^{-4}$, taking $B$ sufficiently large gives the asserted inverse-logarithmic accuracy.

Together with the centered dual result, this permits the common-product identity for $\Lambda(q)-1$ at every retained center. In the finite enlarged window $|\log(x/n)|\ll T^{-1+\epsilon}$, restore $w(t/T)$ in place of $\chi_T(t)w(t/T)$. The Gevrey height tails absorb the polynomial number of retained factorizations. The restored transform is exactly $TK(T\log(n/x))$, supported on $|\log(x/n)|\le L^{12}/T$. Thus the centered direct and dual terms together are, up to the stated errors,

$$-\frac{T}{2\pi N\sqrt{x}}
\sum_{n\ge1}K\bigl(T\log(n/x)\bigr)
\sum_{mqk=n}\mu(m)\bigl(1-F(m/M_0)\bigr)(\Lambda(q)-1)g(q/Q).$$

The exact center and original azimuth coefficient still enter every mode. The remaining second-order estimate concerns the signed sum of these centered integer convolutions.

## Divisor restrictions on the centered integer packet

Take the centered compact packet at $T^2/L^4\le x\le T^{2+\delta}$, where $L=\log T$ and $\delta<1/2$ is fixed. Its support lies in $|n-x|\le H$, with $H=CxL^{12}/T$ and fixed sufficiently large $C$. The kernel is bounded, and the absolute value of its arithmetic coefficient is at most $O(L d_3(n))$, where $d_3$ counts ordered triples. For every fixed $\beta>0$, Shiu's short-interval bound gives $\sum_{|v-z|\le h} d_3(v)\ll_\beta h(\log(2z))^2$ for $z^\beta\le h\le z/2$. The function has $d_3(p)=3$, $d_3(p^a)=\binom{a+2}{2}$, and $d_3(v)\ll_\epsilon v^\epsilon$. [Shiu's short-interval bound](https://doi.org/10.1515/crll.1980.313.161)

For a square divisor $d^2\mid n$ with $D\le d\le x^{1/5}$, apply the short-interval bound to $n=d^2v$ at $z=x/d^2$ and $h=H/d^2$. Here $\beta=1/20$ is admissible. Using $d_3(d^2v)\le d_3(d^2)d_3(v)$, the weighted count is at most

$$HL^2\sum_{d\ge D}\frac{d_3(d^2)}{d^2}
\ll HL^2\frac{(\log(2D))^8}{D}.$$

The inequality $d_3(d^2)\le d_3(d)^2$ follows prime by prime by splitting a triple of exponents of total $2a$ into two triples of total $a$. Two such triples are row and column totals of a nonnegative integer $3$ by $3$ matrix, which gives $d_3(d)^2\le d_9(d)$. The latter divisor sum gives the displayed tail.

For $x^{1/5}<d\le x^{1/3}$, counting multiples of $d^2$ gives $O(Hx^{-1/5}+x^{1/3})$ pairs $(d,n)$. For $d>x^{1/3}$, the quotient $v=n/d^2$ is $O(x^{1/3})$. The interval of allowed $d$ for fixed $v$ has length $O(H/\sqrt{xv})$. Summing over $v$ gives $O(x^{1/3}+Hx^{-1/3})$ pairs. With $d_3(n)\ll_\epsilon x^\epsilon$ and the prefactor $T/(N\sqrt{x})$, both ranges cost a fixed inverse power of $T$.

Thus numbers $n$ with a square divisor $d^2$ and $d\ge D$ contribute at most

$$L^C\,\frac{\sqrt{x}}{T}\frac{(\log(2D))^8}{D}+T^{-c}$$

for fixed $C,c>0$ on the stated band. On $x\le T^2L^{C_1}$, taking $D=L^K$ with $K$ sufficiently large gives arbitrary inverse-logarithmic precision. Over the wider band, $D=T^{\delta/2+\kappa}$ with fixed $\kappa>0$ gives power precision.

There is a second deletion on the logarithmic band $x\le T^2L^{C_1}$. Fix $y=L^b$ with $b>0$. If the full $y$-smooth divisor of $n$ is at least $D$, multiply its prime factors with multiplicity until the product first crosses $D$. This finds a $y$-smooth divisor $d\in[D,yD]$. For $D=\exp(K(\log L)^2/\log\log L)$ with fixed $K$, all selected $d$ are $x^{o(1)}$. Apply the same short-interval bound to $n=dv$. The count weighted by $d_3(n)$ is at most $HL^2\sum_{d\ge D,\ P^+(d)\le y}d_3(d)/d$. Set $\lambda=(\log\log y)/(2\log y)$. Rankin's bound gives the tail

$$D^{-\lambda}\prod_{p\le y}(1-p^{-1+\lambda})^{-3}
\le L^{-K/(2b)+o(1)}.$$

The logarithm of the Euler product is $o(\log L)$ by the prime harmonic sum. After normalization, sufficiently large $K$ gives arbitrary inverse-logarithmic precision. Both deletions apply to the complete centered integer packet, with the original azimuth coefficients and exact centers.

### A long Möbius convolution

For $q\mid n$ write $\nu=n/q$ and $D_{M_0}(\nu)=\sum_{m\mid\nu}\mu(m)(1-F(m/M_0))$. On the exact packet, $n\le X_0=\lfloor xe^{L^{12}/T}\rfloor$ and $Q=X_0/M_0$. If $q>Q$, then $\nu<M_0$, where $D_{M_0}(\nu)={\mathbf{1}}_{\nu=1}$. If $\nu=1$, then $q=n>2Q$ and the cutoff is zero. On $q\le Q$ it equals one. Hence the arithmetic coefficient is exactly

$$\begin{aligned}
((\Lambda-1)*(D_{M_0}-\delta_1))(n)
&=-\sum_{mk=n}\mu(m)F(m/M_0)\bigl(\log k-d_2(k)\bigr),
\end{aligned}$$

where $*$ denotes Dirichlet convolution, $1$ is the constant arithmetic function and $\delta_1$ is supported at one. The identity uses $\mu*1=\delta_1$, $\Lambda*1=\log$ and $1*1=d_2$.

The contribution of $m\le T^{13/25}$ to the signed packet is power-small. Huxley's divisor estimate implies

$$\sum_{k\le y}(\log k-d_2(k))=-2\gamma_{\!E} y+O(y^{8/25}),$$

using Stirling's estimate for the logarithm sum. For fixed $m$, partial summation against $K(T\log(my/x))$ costs $O(L^C(x/m)^{8/25})$ for the error term because the weight has polylogarithmic variation and $y\asymp x/m$ on its support. The linear main term integrates the weight against $dy$. Its integral is $(x/(mT))\int K(v)e^{v/T}\,dv$. Taylor expansion of the exponential gives arbitrary power precision, since each moment of $K$ is a fixed derivative of the Gevrey height weight at zero and these derivatives are smaller than any inverse power. [Huxley's divisor estimate](https://doi.org/10.1112/S0024611503014485)

After normalization and summation over $m\le T^{13/25}$, the error is $O(L^C x^{8/25-1/2} T^{(13/25)(1-8/25)})=O(L^C T^{-4/625})$, by $x\ge T^2/L^4$. For $m>T^{13/25}$, the cutoff has $F(m/M_0)=1$. The remaining coefficient can therefore be taken to be

$$-\sum_{\substack{mk=n\\m>T^{13/25}}}\mu(m)\bigl(\log k-d_2(k)\bigr)$$

inside the signed packet. Its absolute value is still $O(Ld_3(n))$, so the divisor deletions above apply to this remaining sum. Estimating the long sum at the scale of the second-order law remains open.

Keeping Huxley's exponent $\theta=131/416$ and its logarithmic factor, the error for a cutoff $m\le x^\alpha$ is $O(L^C x^{\theta-1/2+\alpha(1-\theta)})$. Thus any fixed $1/4<\alpha<77/285$ also gives a power saving and leaves the long sum with $m>x^\alpha$.

### The logarithm in the remaining convolution

The $d_2$ part can be summed over the entire long range. The same divisor discrepancy and zero-height moments remove its portion with $m\le T^{13/25}$. The complete convolution is $\mu*d_2=1$, and the packet of the constant-one coefficient is power-small by the continuous integral and the $O(L^C)$ error from summing on the integer lattice. Thus the long divisor part is power-small as well.

In the logarithm part, fix $0<\eta<1$ and take $Z=x/m\ge T/(2\pi(1-\eta))$. Insert the Fourier representation of $K(T\log(k/Z))$ and cut the original height variable $r$ to $[1/(2L),1+\eta/8]$ by the Gevrey tail. Insert a smooth cutoff in $z=k/Z$ which equals one on the compact test support and has support in a sufficiently small fixed neighborhood of one. Poisson in $k$ gives phases $-(Tr/(2\pi))\log z-nZz$. The derivative is $\gg T/L$ for $n=0$ and $\gg_\eta |n|Z$ for $n\ne0$, since on the chosen support $(1+\eta/8)(1-\eta)/z<1-c_\eta$. Repeated integration by parts gives arbitrary inverse powers even after summing over the removed $m$.

The centered arithmetic coefficient can therefore be replaced inside the signed packet by

$$-\sum_{\substack{mk=n\\m>2\pi(1-\eta)x/T}}\mu(m)\log k$$

with a power-small error. This leaves $k<(1+o(1))T/(2\pi(1-\eta))$ at each exact center. The coefficient is still bounded by $O(Ld_3(n))$, so the earlier divisor restrictions remain available. The signed upper sum is another representation of the remaining prime fluctuation, using $\mu*\log=\Lambda$.

### Reciprocal cancellation beyond the first logarithm cutoff

Fix $\delta_0<1/3$ and $\xi>0$. Uniformly for $T^2/L^4\le x\le T^{2+\delta_0}$, one can remove the contribution with $m\le x^{2/3}T^{-2/9-\xi}$ with a fixed power saving. This leaves $k\le (1+o(1))x^{1/3}T^{2/9+\xi}$. In the logarithmic critical band the removed $m$ range extends to $T^{10/9-\xi}$ up to logarithmic factors.

For the additional range above $2\pi(1-\eta)x/T$, put $Z=x/m$ and apply Poisson in $k$. Its $n$th integral is

$$\frac ZT\int K(v)(\log Z+v/T)e^{v/T}e(-nZe^{v/T})\,dv.$$

Integration by parts removes $|n|Z/T>T^\epsilon$ with arbitrary power precision. On the retained frequencies, linearize the exponential phase in $v$ and freeze the amplitude at $\log Z$. Since $|v|\le L^{12}$ and $Z\ll T$, the summed error per $m$ is $O(T^{-1+2\epsilon+o(1)})$. The Fourier convention gives, after discarding the Gevrey tails, the positive branch

$$2\pi\frac ZT\log Z\sum_{\ell\ge1}e(\ell Z)w(2\pi\ell Z/T).$$

On a dyadic block $m\asymp M$ with a nonempty height cutoff, $Y=\ell x/M$ is comparable to $T$ up to powers of $L$. The reciprocal Möbius sum over any subinterval $I\subset[M,2M]$ satisfies

$$\left|\sum_{m\in I}\mu(m)e(C/m)\right|
\ll M^{o(1)}(M^{3/4}Y^{1/6}+MY^{-1/6}),\qquad Y=C/M,$$

provided $M^{3/4+\gamma}\le Y\le M^{3/2-\gamma}$ for fixed $\gamma>0$. To see this, split $\mu=\mu_s+\mu_l$ at $U=\lfloor M^{1/4}\rfloor$. From $\mu*1=\delta_1$ one obtains $\mu=2\mu_s-\mu_s*\mu_s*1+\mu_l*\mu_l*1$. The first term is absent on $I$. In the second, group the first two factors as $d\le U^2$. The third derivative gives the inner sum bound $(M/d)^{1/2}Y^{1/6}+(M/d)Y^{-1/6}+1$. Summing this with the divisor bound gives the claimed estimate for this term.

In the last convolution use dyadic factors $a\asymp A,b\asymp B$ with $AB\asymp M$, both exceeding $U$ up to constants. Relabel so that $A\gg\sqrt M$. Apply Cauchy in $a$ and difference $b$ at length $H\asymp\sqrt M Y^{-1/3}<B$. The two product constraints cut out an interval in $a$. At shift $h$ the reciprocal phase has parameter $Yh/B$. Its second-derivative estimate gives the normalized squared bound

$$M^{o(1)}\left[H^{-1}+\sqrt{\frac{YH}{MA}}+\sqrt{\frac B{YH}}\right].$$

The first two terms are $O(Y^{1/3}/\sqrt M)$, and the last is $O(Y^{-1/3})$. This proves the reciprocal estimate after taking square roots. The range $\delta_0<1/3$ ensures the required power margins for $Y$ at the stated cutoff.

Partial summation restores the exact height and logarithm weight with cost $O(L^Cx/(MT))$ per $\ell$. There are $O(TM/x)$ such frequencies. The normalized block is consequently bounded by $T^{o(1)}(M^{3/4}T^{1/6}+MT^{-1/6})/\sqrt x$. The two terms at the cutoff are bounded by $T^{-3\xi/4+o(1)}$ and $T^{\delta_0/6-1/18-\xi+o(1)}$. Both save a fixed power, and summing the dyadic blocks preserves the actual signed azimuth pairing.

### Centered increments with a shorter cofactor range

Choose $0<\xi<1/9-\delta_0/3$. Let $D=x^{2/3}T^{-2/9-\xi}$, $B=x/D$ and $\omega=1/9-\delta_0/3-\xi>0$, so $B\le T^{1-\omega}$. The same Poisson and reciprocal estimates with $\log k$ replaced by $1$ remove the unweighted contribution with $m\le D$. Since the complete unweighted convolution is $\mu*1=\delta_1$, outside the packet, the remaining unweighted sum with $m>D$ is power-small too. Hence one can subtract $\log B$ inside the remaining weight.

On the compact support the cutoffs $m>D$ and $k\le B$ can differ only for $B e^{-L^{12}/T}\le k\le B e^{L^{12}/T}$. The centered weight is then at most $L^{12}/T$ in modulus. Counting the $O(1+BL^{12}/T)$ possible $k$ and $O(1+DL^{12}/T)$ possible $m$ per $k$ gives a power-small normalized error. Write

$$
W_\mu(y)=\sum_{m\ge1}\mu(m)K(T\log(m/y))
=-\int_{-L^{12}}^{L^{12}}[M_\mu(ye^{v/T})-M_\mu(y)]K'(v)\,dv,
\qquad M_\mu(u)=\sum_{m\le u}\mu(m).
$$

The centered physical packet, with its original outer sign, now has the form $T/(2\pi N\sqrt x)$ times $\sum_{k\le B}\log(k/B)W_\mu(x/k)$ up to the preceding errors. In this shortened range, a uniform bound $|W_\mu(x/k)|\ll T^\epsilon\sqrt{x/(kT)}$ at the actual centers, with fixed $\epsilon<\omega/2$, would suffice by $\sum_{k\le B}\log(B/k)/\sqrt k\ll\sqrt B$. Proving such an estimate or the requisite signed mean at these exact centers remains open.

### Joint estimation over reciprocal frequencies

For fixed $\xi>0$ and $\delta_0<1/3$ one can take the larger cutoff

$$D=\min\{x^{3/5},(xT)^{2/5}\}\,T^{-\xi}$$

on $T^2/L^4\le x\le T^{2+\delta_0}$. The Poisson formula above gives the phase $e(\ell x/m)$ for a block $m\asymp M$ above the initial cutoff. On a nonempty frequency block $\ell\asymp R$, the height requires $R\asymp TM/x$ up to powers of $L$. Since $M\ll T^{4/3}$ here, the same per-$m$ Taylor error saves a power after summation. With the amplitude and original normalization, the trivial mass of the block is $M/\sqrt{x}$ up to logarithms.

Split $\mu$ at $U=\lfloor M^{1/3}\rfloor$ in the same exact convolution identity. In the small-small convolution let $d$ be the product of the two small indices. For $d\le U$, fix $\ell$ and use the second-derivative estimate in the remaining index $m/d$. Summation over $d,\ell$ and partial summation with the original weights give the normalized bound $T^{o(1)}(U\sqrt T+M/\sqrt T)/\sqrt x$, which saves powers at the stated cutoff. For $U<d\le U^2$, both factors are $\gg M^{1/3}$. The large-large convolution has that same lower bound on both factors.

Write $m=ab$ in the latter two cases, with the smaller factor on scale $B_1$ and the larger on scale $A_1$. Thus $A_1B_1\asymp M$, $B_1\gg M^{1/3}$ and $A_1\gg\sqrt M$. Expand the smooth height and logarithmic amplitude in $\log(ab/(A_1B_1))$ with $\ell$ fixed. The Fourier coefficients have a summable majorant by two derivatives, and the Fourier characters separate across the product. Sharp product endpoints separate by truncated Perron inversion at half-integers. The integral of the absolute coefficients costs $O(\log T)$, and polynomial truncation height makes the endpoint error power-small. The separated weights consist of a coefficient in $b$ and a joint coefficient in $(a,\ell)$.

The Robert–Sargos trilinear bound for $e(x\ell/(ab))$ with distinguished variable $b$, divided by $A_1 B_1 R$, is

$$
T^{o(1)}\left[
\left(\frac{Y}{B_1^2 A_1 R}\right)^{1/4}
+(A_1R)^{-1/4}+B_1^{-1/2}+Y^{-1/2}
\right],\qquad Y=\frac{xR}{A_1B_1}.
$$

Its distinguished exponent is $-1$ and its other exponents are $-1,1$. Using $Y\asymp T$ and restoring the original mass, the four terms above are bounded, up to subpower factors, by $M^{5/12}x^{-1/4}$, $M^{5/8}(xT)^{-1/4}$, $M^{5/6}x^{-1/2}$ and $M(xT)^{-1/2}$. Each saves a fixed power for $M\le D$. The argument also applies when the logarithm weight is replaced by $1$. [Robert–Sargos, Theorem 1](https://doi.org/10.1515/crelle.2006.012) · [Explicit restatement in Pliego, Appendix A](https://arxiv.org/pdf/2211.02096#page=32)

The centered increment formula therefore holds with $B=x/D=T^\xi\max\{x^{2/5},x^{3/5}T^{-2/5}\}$. If $\xi<1/5-3\delta_0/5$, then $B\le T^{1-\omega}$ with $\omega=1/5-3\delta_0/5-\xi$. In the logarithmic critical band this leaves $k\le T^{4/5+\xi}$ up to logarithms. The required increment estimates still concern the exact centers $x/k$.

### Remaining factor ranges beyond the joint cutoff

For $M\le\sqrt{x}T^{1/4-\tau}$ above the original logarithm cutoff, set $U=(M^2/x)T^\eta$ and $W=(xT/M^2)T^{-\eta}$ with $0<\eta<\tau$. Then $U<W$. With either factor group of scale $Q$ distinguished, the four normalized trilinear terms are bounded by $T^{o(1)}$ times

$$
\left(\frac{M}{\sqrt{xQ}}\right)^{1/2},\qquad
\left(\frac{M^2Q}{xT}\right)^{1/4},\qquad
\frac M{\sqrt{xQ}},\qquad \frac M{\sqrt{xT}}.
$$

These jointly save a power whenever $U\le Q\le W$. When the distinguished sum has unit weight, Robert–Sargos's unweighted estimate omits the second term and replaces the last factor $T^{-1/2}$ by $T^{-1}$. It takes a maximum over subintervals separately for each outer pair, allowing the exact product endpoints and smooth partial summation. This gives a power saving for every unweighted distinguished factor $Q\ge U$. [Robert–Sargos, Theorem 3, restated in Karras–Li–Stucky](https://arxiv.org/pdf/2212.05443#page=3)

Use the Möbius split at $\lfloor U\rfloor$. In the small-small term $m=d_1d_2a$, the unweighted estimate removes $a\ge U$. In the remaining pieces all three factors lie between a constant times $M/U^2$ and $U$, with their original signed weights. In the large-large term both factors exceed $\lfloor U\rfloor$. Whenever one is at most $W$, distinguish that factor in the weighted estimate. The surviving pieces have both factors between $W$ and a constant times $M/W$. The Poisson approximation still saves a power since $M/\sqrt{x}\le T^{1/4-\tau}$. At $x=T^2$ and $M$ just above $T^{6/5}$, these families have factor scales close to $T^{2/5}$ in the three-factor sum and $T^{3/5}$ in the two-factor sum. Both retain the exact reciprocal phase and signed weights.

### A quadratic criterion on the reciprocal windows

Use the shortened cofactor bound $B\le T^{1-\omega}$ and put $A=L^{12}$. The compact windows $[(x/k)e^{-A/T},(x/k)e^{A/T}]$ for $k\le B$ are pairwise disjoint because $1+1/B>e^{2A/T}$. If $m$ is in the window for $k$, then $|x/m-k|\le CBA/T=o(1)$. Thus $k$ is the unique nearest integer to $x/m$. The centered sum can use precisely this cofactor at each $m$, keeping the signed Möbius coefficient and actual kernel.

Define $E_x=\sum_{k\le B}k|W_\mu(x/k)|^2$. Cauchy and $\sum_{k\le B}\log^2(B/k)/k\ll L^3$ show that $E_x=o(x/L^5)$ uniformly over the actual centers is sufficient for the second-order estimate. In the expansion of $E_x$, the diagonal is $O(L^CBx/T)$. For each $k,h$, the intersection of the compact windows for $m$ and $m+h$ contains $O(1+Ax/(kT))$ integers. Hence all off-diagonal shifts $h\le (T/B)T^{-\eta}$, where $0<\eta<\omega$, cost $O(L^C xT^{-\eta})$ by absolute counting. The remaining real signed correlation uses $\mu(m)\mu(m+h)$ only when both indices lie in the same exact window, with the two original kernel factors and cofactor weight $k$. An upper bound $o(x/L^5)$ on this correlation would suffice.

One can also include the logarithmic weight in the quadratic expression. Set $F_x=\sqrt B\sum_{k\le B}\sqrt k\,\log(B/k)|W_\mu(x/k)|^2$. The bound $\sum_{k\le B}\log(B/k)/\sqrt k\le4\sqrt B$ gives $|Q_x|^2\le4F_x$ for $Q_x=\sum_{k\le B}\log(k/B)W_\mu(x/k)$. In this form the sufficient target is $F_x=o(x/L^2)$. The diagonal and low shifts satisfy the same power bounds, since the weight is now $\sqrt{Bk}\log(B/k)$ and $\sqrt k\le B/\sqrt k$.

### RH and the cofactor sampling frequencies

Smooth the upper endpoint of the logarithmic weight from inside over width $BT^{-1/4}$. Insert a fixed lower smooth cutoff equal to one at every positive integer. The upper strip contains $O(1+BT^{-1/4})$ integers, has weight $O(BT^{-1/4})$, and has $|W_\mu(x/k)|\ll L^Cx/(BT)$. Its total error is therefore at most $L^C x^2T^{-2}(T^{-1/2}+T^{-1/4}/B)$, power-small relative to $x$.

Let $f_{x,K_0}(z)$ be the smoothed weight times $|W_\mu(x/z)|^2$ on a smooth dyadic piece $z\asymp K_0$. On a fixed line $\sigma=1/2+\gamma$, use Mellin inversion for $G(u)=e^{-\sigma u}W_\mu(e^u)$. The frozen RH theorem gives the subpower reciprocal-zeta bound there. The compact smooth kernel gives arbitrarily high decay beyond height $T$ up to powers of $L$. Plancherel applied with the additional factor $(it)^r$ gives $\|G^{(r)}\|_2\ll T^{r-1/2+\epsilon}$ for fixed $r$ and arbitrarily small fixed $\epsilon>0$. On $z\asymp K_0$, insert $W_\mu(x/z)=(x/z)^\sigma G(\log(x/z))$ and use Cauchy on its differentiated products. Taking $\gamma$ sufficiently small gives

$$
\|f_{x,K_0}^{(r)}\|_1
\ll_{r,\epsilon} \frac{x\sqrt{BK_0}}T
\left(\frac{T}{K_0}\right)^r T^\epsilon .
$$

Poisson expresses the smoothed quadratic sum as $\sum_\ell\widehat f_{x,K_0}(\ell)$ on each dyadic piece, with $e(-\ell z)$ in the transform. For fixed $0<\rho<\omega$, the bound with $r=0$ removes all frequencies $|\ell|\le (T/\sqrt{BK_0})T^{-\rho}$ with total cost $O(xT^{-\rho+\epsilon})$, including the continuous term $\ell=0$. Integrating by parts and summing $|\ell|^{-r}$ removes $|\ell|\ge (T/K_0)T^\rho$ to power precision for sufficiently large fixed $r$. The positive and negative middle frequencies are conjugate. An upper bound $o(x/L^2)$ on their real signed sum would suffice for the fixed-center estimate.

### Limits of the reciprocal Dirichlet-series bound

The vertical-line estimate used in the Poisson reduction leaves room for coherent short windows at the exact centers. Take any sequence of admissible pairs $(x_j,T_j)$ with $T_j\to\infty$ and $x_j\asymp T_j^2$. Put $B_j=x_j/D_j$ at the strengthened cutoff above and $Y_j=x_j/B_j$. Along a subsequence with $T_{j+1}\ge2T_j$ and $Y_{j+1}\ge4x_j$, there is a single real sequence $a(n)\in\{-1,0,1\}$. Its Dirichlet series $P(s)$ converges on $\Re s>1/2$ and satisfies

$$|P(\sigma+it)|\ll_{\gamma,\epsilon}(2+|t|)^\epsilon\qquad(\sigma\ge1/2+\gamma)$$

for every fixed $\gamma,\epsilon>0$. Given any sequence of phases $|\alpha_j|=1$, the construction gives $F_{x_j}(a)\gg x_j$ and $\Re(\alpha_j Q_{x_j}(a))\gg\sqrt{x_j}L_j/\log L_j$, where $L_j=\log T_j$. The unweighted packet $\sum_{k\le B_j}W_a(x_j/k)$ vanishes separately at every integer product in its compact support.

In one block drop the subscript $j$ and take the integers $B/5\le k\le B/4$. Let $J_{2k}$ be the integers with $|T\log(2kn/x)|\le c$ for a sufficiently small fixed $c>0$. The cutoff has value one at the origin, and the height integral is over a subinterval of $[0,1]$ of length tending to one. Thus $\Re K(v)\gg1$ for $|v|\le c$. For $n\in J_{2k}$ put $a(n)=\varepsilon_k$ and $a(2n)=-\varepsilon_k$, with independent signs $\varepsilon_k$. Both indices belong to their designated cofactor windows and have common product $2kn$. The compact windows are disjoint within each block. Every cofactor window of block $j$ lies in $[Y_j/2,2x_j]$, so the subsequence also prevents contributions from other blocks. Each pair cancels at its common product before application of the kernel.

For the large $k$, $|J_{2k}|\asymp Y/T$ since $Y/T\to\infty$ by a power. On each of these shorter windows the summands have a common sign and a uniformly positive real kernel part. It follows for every sign choice that

$$F_x(a)\gg B^2(Y/T)^2=x^2/T^2\asymp x.$$

The centered logarithmic weight leaves $(\log 2)W_a(x/(2k))$ from each such pair. All these pairs together contribute $O(BY/T)=O(x/T)$ to $Q_x$ by absolute counting. For the Dirichlet series, at each real $t$ and integer endpoint $v$, the truncated sum of these coefficients against $n^{-1/2-it}$ is a sum of independent signs times complex coefficients, each of modulus $O(\sqrt Y/T)$. The sum of squared moduli is $O(BY/T^2)=O(1)$. The exponential-moment estimate for the real and imaginary parts bounds the probability of modulus exceeding $u$ by $4\exp(-c_1u^2)$ for fixed $c_1>0$.

Take a mesh of spacing $T^{-3}$ on $|t|\le\exp(L^2)$, with $O(Y+1)$ possible integer endpoints for these Dirichlet sums. The number of tests is $\exp(L^2+O(L))$. For $u=C L$ with sufficiently large fixed $C$, the union bound gives a sign choice passing every test. The absolute derivative of each truncated sum is $O(\sqrt B L)$ by counting. Interpolation extends the $O(L)$ bound to the entire height interval and every endpoint. The same count gives the bound $O(\sqrt B)$ for all heights.

Partial summation transfers these bounds to $\sigma\ge1/2+\gamma$ with a factor $O(Y^{-\gamma})$. The blocks with $|t|\le\exp(L_j^2)$ contribute a convergent majorant $\sum_j O(L_jY_j^{-\gamma})$ for fixed $\gamma$. The remaining blocks have $L_j<\sqrt{\log(2+|t|)}$, so their number is $O(1+\sqrt{\log(2+|t|)})$. Using $B_j\le T_j$ and the absolute bound gives a total $\ll_\epsilon(2+|t|)^\epsilon$. The truncation estimates give locally uniform convergence in the open half-plane, including partial blocks.

To obtain the signed lower bound, add pairs from a much smaller cofactor range. Uniformly on bounded $v$, the kernel tends to $\int_0^1 e^{-ivt}\,dt$. Its values at $v=0$ and $v=1$ are linearly independent over $\mathbb R$. Given $\alpha$, choose $v_0\in\{0,1\}$ and $s\in\{-1,1\}$ so that $\Re(s\alpha K(v))\gg1$ throughout $|v-v_0|\le c$, after decreasing the fixed $c$ if necessary. The integers $m$ with $|T\log(m/x)-v_0|\le c$ form an interval of length $\asymp x/T\asymp T$. Set $R=\exp(L/\log L)$ and let $M(m)$ count the primes $R\le p\le R^2$ dividing $m$. Counting multiples and using $\sum_{R\le p\le R^2}1/p\to\log 2$ by Mertens's theorem gives $\sum_m M(m)\asymp T$. Counting the multiples of $pq$ for distinct $p,q$ gives $\sum_m M(m)^2\ll T$, since the total endpoint error is $O(R^4)=T^{o(1)}$. Cauchy gives $\gg T$ distinct $m$ with $M(m)>0$.

Choose one such prime divisor $p$ for each of these $m$ and put $a(m/p)=s$, $a(m)=-s$. The indices $m/p$ are distinct by disjointness of the cofactor windows and injectivity for fixed $p$. Both cofactor sets $\{1\}$ and $[R,R^2]$ are disjoint from the earlier large cofactor sets for sufficiently large $T$. Each new pair again cancels at its product. Its logarithmic contribution to $\Re(\alpha Q_x)$ is at least a fixed positive multiple of $\log p$. The total is $\gg T\log R$, absorbing the $O(x/T)$ contribution from the large pairs. The new indices contribute absolutely $O(T(x/R^2)^{-1/2-\gamma})=O_\gamma(T^{-2\gamma+o(1)})$ on $\sigma\ge1/2+\gamma$, which is summable over the subsequence. Set $a=0$ at the remaining integers.

The normalized contribution at the prescribed phase is at least of order $1/\log L$ along the subsequence. The vertical-line and coefficient bounds together with productwise unweighted cancellation allow this contribution at an individual center. The actual Möbius coefficients and the pairing across different azimuth modes supply additional structure for the remaining estimate.

### The original azimuth weights can preserve the obstruction

Fix the trim $0<h<1/2$ and an admissible nonzero radial Schwartz profile with one-dimensional Fourier support radius less than $\sqrt{2}/\log p_c$. Take the degree parameter sufficiently large. Along an unbounded sequence of heights, a single squarefree-supported sequence $a(n)\in\{-1,0,1\}$ can make the normalized long convolution with $\log k-d_2(k)$ at the original centers, with the original azimuth weights, have magnitude
$$\gg \frac{V_L L^{h/2}}{(1+\log L)^{|S|+1}},$$
where $S$ is the fixed frame of primes. Its Dirichlet series converges absolutely on $\Re s>1/2$.

Choose a fixed $b>2$ arbitrarily close to $2$ with $\widehat H(b/\log p_c)\ne0$. Above the enlarged support radius the transform of $|u|k(au)$ is proportional to $-\int\widehat k(t)(\xi-at)^{-2}\,dt$, so $\widehat H$ is real analytic there. It cannot vanish on the whole ray since the first nonconstant term $a_{2q}u^{2q}$ of $k$ gives the term $a_{2q}|u|^{2q+1}\int_{-1}^1((1+v^2)^q-2^q)\,dv$ in $H$. The integral is strictly negative. Write $X=T^b$, and take $m_b=0$, $m_a\in4\mathbb N$ up to $L^{h/2}$, and the first multiple of four $m_c$ with $\lambda_m\ge bL$. These original centers lie in $[X,p_c^4X]$. The $c$-long terms are absent because $m_c\asymp L$. In the other charts the quarter-turn phases are one and the $b$-integral is $H$. The bound $m_a t=O(L^{-h/2})$ makes the long factor agree with the axial calculation to relative $o(1)$, including its long smoothing multiplier by the first-moment bound. The short multiplier is bounded below for sufficiently large fixed degree parameter. Thus each of these $\gg L^{h/2}$ modes has coefficient $|c_z|\gg V_L$. All original coefficients are $O(V_L)$ and their total absolute sum is polynomial in $L$.

For fixed $C_2>C_1>0$, use as anchors $x=nz$ from those modes and $S$-smooth $n\le L^{C_1}$. At each anchor assign $\asymp\sqrt x$ pairs $m/p,m$ from the preceding micro-window construction with $R=\exp(\delta L/\log L)$ and auxiliary primes $R\le p\le R^2$, for sufficiently small fixed $\delta$. Require $m/p$ squarefree and coprime to $p$. For starting point $Z\asymp x/p$ and length $H_0\asymp x/(Tp)$ the count of squarefree integers is $(6/\pi^2)H_0+O(Z^{1/3})$. Split the square-divisor sum at $Z^{1/3}$ and count larger squares as $d^2e$ using $O(1+H_0/\sqrt{Ze})$ choices per $e\le2Z^{1/3}$. Excluding $p\mid m/p$ costs $O(H_0/p+1)$. Summed over $p$, the errors are $o(x/T)$, while the second moment of the incidence count can only decrease. This leaves $\gg x/T\ge\sqrt x$ choices up to constants at each anchor.

For a mode $z\le XL^{C_2}$, attachment at cofactor $k$ gives $(z/x)p/k=1+O(L^{12}/T)$, with $p=1$ for the index $m$. Since $k\ll R^2L^{C_2}$, the fixed-frame Matveev bound separates any nonzero difference from one by at least $T^{-1/2}$ for small enough $\delta$. Thus attachment requires $z/x=d\in\mathbb N$, since the denominator of $z/x$ cannot divide an auxiliary prime. The paired cofactors $d,dp$ give the same kernel argument and a log-weight difference $\log p$. Applying the same bound to the ratio of two proposed assigned centers $x/p,x'/q$ shows that distinct anchors have disjoint assignments. Each logarithmic mode's unweighted contribution cancels at every product.

For each anchor, choose the phase direction using $C(x)=\sum_{d\ge1,\,dx\le XL^{C_2}}c_{dx}/\sqrt{dx}$, with zero weights at absent modes. The logarithm part on this band then has normalized real part $\gg\sum_x\sqrt{x}|C(x)|/\log L$. Finite Möbius inversion gives $c_z/\sqrt z=\sum_{n\ge1}\mu(n)C(nz)$ at each selected original center. The discarded $n>L^{C_1}$ cost $O(V_LL^{-C_1/4}/\sqrt z)$ by the convergent sum $\sum_{d\ S\text{-smooth}}d_2(d)d^{-1/4}$. Each anchor has at most $O((1+\log L)^{|S|})$ selected original centers, by counting $S$-smooth integers. This gives the stated lower bound for the logarithm part. The divisor difference at $z=dx$ is $d_2(d)$ since $p$ is outside $S$. Its normalized contribution is $O(V_L/L)$ per anchor by the convergent sum of $d_2(d)/\sqrt d$ over $S$-smooth $d$, and is smaller than the lower bound after summing the anchors.

For distant modes $z>XL^{C_2}$ the first logarithm cutoff $m>c z/T$ follows from the same nonstationary Poisson estimate at each assigned $m$. It forces $z\ll XTL^{C_1}$. The number of assigned integers is at most $\sqrt X$ times a fixed power of $L$, each at least a constant times $X/R^2$. At each $m$ there are $O(1+L^{12}z/(mT))$ contributing cofactors. After normalization the absolute bound per mode is $O(L^{C_3-C_2/2}+T^{-1/2+o(1)})$ for a fixed $C_3$. Choose $C_2$ large enough to make the weighted total $o(V_L)$.

For the divisor weight at $XL^{C_2}<z\le XT^\eta$, where $0<\eta<1$ is fixed, two distinct auxiliary primes with candidate cofactors satisfy $|pk_q-qk_p|\ll R^4T^{\eta-1}L^{12}<1$. Thus their ratios are both the same integer $j$. Discard at most one exceptional prime per anchor and mode before assigning the pairs. The combined harmonic loss is negligible. Here a candidate uses the enlarged tolerance $|p(z/x)-k|\le C p(z/x)L^{12}/T$. If $m$ contributes at $j$, then $jp$ is a candidate for its assigned prime, because $jm=(jp)(m/p)$ puts the partner at precisely the same kernel argument. If $m/p$ contributes at $k$, the deletion gives $k=pj$ and $m$ gives the same product at $j$. Thus both terms are included in the estimate, even when $j$ differs from $z/x$. The divisor difference is at most $d_2(j)$, giving a normalized bound $O(L^{-1}(x/z)^{1/2-\epsilon})$ per anchor. This is again $o(V_L)$ after weighted summation for large enough $C_2$. For $z>XT^\eta$, use $\sum_{k\le y}d_2(k)=y\log y+(2\gamma_E-1)y+O(y^{8/25})$. With $y=z/m$, the smooth main integral is $(y/T)\int K(v)e^{v/T}(\log y+2\gamma_E+v/T)\,dv$. The zero-height derivatives of the Gevrey weight give arbitrary inverse-power accuracy by Taylor expansion. Partial summation costs $O(L^C(z/m)^{8/25})$ per assigned integer. The sum after normalization is $O((X/z)^{1/2-8/25}T^{o(1)})$, preserving power savings under the original weights.

Thin the heights so that earlier assignments fall below $T^{13/25}$ and later assignments exceed every current product. Each block contributes at most $X^{-\gamma+o(1)}$ in absolute value to the series on $\Re s\ge1/2+\gamma$, summable along the thinned heights. The sequence satisfies the prime sign relation on every assigned pair. For a shortened band with fixed $\delta_0>0$, one can choose $b<2+\delta_0$ and take $\eta=\delta_0$. Both paired cofactors lie inside the shortened cutoff, and the unweighted cancellation then holds throughout that band. The required estimate with the true Möbius coefficients remains open.

### Complete cofactor groups with the true Möbius values

Use the strengthened real cutoff $B_x$ and write $n=rv$ with $v$ the full part of $n$ supported on primes at most $B_x$. Thus $r$ has no prime factor at most $B_x$. The centered coefficient at $n$ is
$$C_{B_x}(n)=\sum_{k\mid n,\ k\le B_x}\mu(n/k)\log(k/B_x).$$
If $v\le B_x$, the sum runs over every divisor of $v$. Coprimality and the identities $\mu*1=\delta_1$, $\mu*\log=\Lambda$ give
$$C_{B_x}(rv)=\mu(r)\bigl(\Lambda(v)-\log B_x\,\mathbf 1_{v=1}\bigr).$$
In particular a complete group with two distinct primes in $v$ cancels at its integer product before applying the kernel.

For $x$ in the shortened range let $Q_x^{\mathcal V}$ denote the centered packet restricted to complete groups with $v\in\mathcal V$. Define
$$J(\mathcal V)=\log B^*\,\mathbf1_{1\in\mathcal V}
       +\sum_{\substack{p^j\in\mathcal V\\p^j\le B^*,\,j\ge1}}\frac{\log p}{p^j},$$
where $B^*$ is the largest cutoff of the retained modes. For any ceiling $X$ on the original centers in that range, their original azimuth coefficients $c_x$ satisfy
$$
\frac{T}{N(T)}
\sum_{x\le X}\frac{|c_x|\,|Q_x^{\mathcal V}|}{\sqrt x}
\ll \frac{\sqrt X}{T}\,\frac{(\log L)^2}{L^3}\,J(\mathcal V).
$$

To see this, fix $v\le B_x$ and put $y=x/v$. A unit bin in $T\log(r/y)$ contains an interval of length $\asymp y/T$ centered at a number comparable to $y$. Since $y\ge x/B_x$ and $B_x\le T^{1-\omega}$, throughout the shortened range $y/T$ exceeds $y^\beta$ for a sufficiently small fixed $\beta>0$. Apply Shiu's upper bound on each bin to the multiplicative indicator of integers without prime factors at most $B_x$. Its local exponential factor is bounded because $\sum_{B_x<p\le 2y}1/p=O(1)$ by the fixed polynomial ranges of $B_x$ and $y$. The bound is therefore $O(y/(TL))$. It controls the absolute Möbius weight of the rough factor even when that factor is composite. The compact kernel satisfies $|K(u)|\ll(1+|u|)^{-1}$, so summing bins to its cutoff $L^{12}$ costs $O(\log L)$. Applying the exact coefficients above gives $|Q_x^{\mathcal V}|\ll x\log L\,J(\mathcal V)/(TL)$. [Shiu's short-interval bound](https://doi.org/10.1515/crll.1980.313.161)

For the outer sum, in each dyadic angular scale the coefficient of each mode is $O(L^{-2})$ by the chart's Haar $L^1$ bound. There are $O(L)$ broad index pairs. For any fixed such pair the logarithmic centers form a progression of step $\log p_{\rm short}$. Thus the sum of the weights $\sqrt{x/X}$ over retained centers $x\le X$ is bounded per pair by a geometric series. Summing the $O(\log L)$ scales proves $\sum_{x\le X}|c_x|\sqrt{x/X}\ll(\log L)/L$. This gives the displayed bound with the original signed weights available in the remaining packet.

For any fixed $\eta>0$, all complete groups contribute $o(V_L)$ below $X=T^2/(\log L)^{2+2\eta}$, since $J(\mathcal V)=O(L)$ for the full family. The higher prime-power groups $v=p^j$, $j\ge2$, have $J(\mathcal V)=O(1)$ and contribute $o(V_L)$ through $X=T^2L^2/(\log L)^{2+2\eta}$. The prime groups $v=p\le \exp(L^{1-\eta})$ also contribute $o(V_L)$ through $X=T^2L^{2\eta}/(\log L)^{2+2\kappa}$ for $0<\eta<1$ and every fixed $\kappa>0$, since their $J(\mathcal V)$ is $O(L^{1-\eta})$. For higher prime powers $v\ge T^\tau$ with fixed $\tau>\delta_0$, their $J(\mathcal V)\ll_\epsilon T^{-\tau(1/2-\epsilon)}$ by the elementary count of prime powers. This tail therefore saves a fixed power on the entire shortened range.

For an incomplete group $v>B_x$, complementing the divisor sum instead gives the exact identity
$$
 C_{B_x}(rv)=\mu(r)\left(\Lambda(v)-
       \sum_{d\mid v,\ d<v/B_x}\mu(d)\log\frac{v}{dB_x}\right).
$$
There is at most one prime factor of $r$ counted with multiplicity in this incomplete region. Indeed $B_x^3>x\exp(L^{12}/T)$ throughout the shortened range, so $r>B_x^2$ would force $v<B_x$. If $r=P>B_x$ is prime, the remaining sum has $d\ll x/B_x^2$.

The term $\Lambda(v)$ can be deleted in every incomplete group to power precision on the whole shortened range. Its support is $v=p^j>B_x$ with $j\ge2$. When $r=P$ is prime, count multiples of these $v$ in the compact window of length $O(xL^{12}/T)$ with $v\ll x/B_x$. The elementary prime-power count gives a weighted total
$$\ll_\epsilon \frac{x L^{12}}T B_x^{-1/2+\epsilon}+(x/B_x)^{1/2+\epsilon}.$$
The first term sums $\log p/v$ and the second sums the integer endpoint errors. Dividing by $\sqrt x$ gives a power saving since $B_x\ge x^{2/5}T^\xi$ and $\sqrt{x}/T\le T^{1/6}$. When $r=1$, counting $j$th roots of the window gives $O(1+x^{1/j}L^{12}/T)$ per exponent and hence also power precision after normalization. The remaining incomplete groups retain the exact product and the complement divisor sum displayed above.

### Products with a prime above the cofactor cutoff

Let $D=x/B$ be the strengthened cutoff and keep the same compact kernel. The restricted short sum
$$
\sum_{\substack{P>B,\ P\ \text{prime}\\d\ge1,\ Pd\le D}}
  \mu(d)\sum_{k\ge1}\log(k/B)K(T\log(Pdk/x))
$$
saves a fixed power after the original normalization. The same estimate holds with unit weight in $k$.

Apply the earlier Poisson step in $k$ with $m=Pd$. The initial nonstationary range is removed before summing $m$. On the remaining dyadic scales $P\asymp P_0$, $d\asymp E$, $M\asymp P_0 E$, the reciprocal phase has height parameter $Y\asymp T$ up to powers of $L$. The existing Poisson error bound applies to $\log(k/B)$ by linearity from $\log k$ and unit weight. Replace the prime indicator by $\Lambda(P)/\log P$. On the retained scales each pair $(P,d)$ has at most polylogarithmically many integer $k$ in the compact window. Consequently the extra prime powers cost at most $T^{o(1)}M/\sqrt{xP_0}$ after normalization, which saves a power since $M\ll x^{3/5}T^{-\xi}$ and $P_0\gg B\ge x^{2/5}T^\xi$.

Put $W_0=M^2/x$ and fix $0<\eta<\min(\xi,1/30)$. If $E\ge W_0T^\eta$, distinguish $d$ in the weighted trilinear estimate. Its upper threshold is satisfied with room because
$$
 \frac{E}{xT/M^2}\ll\frac{M^3}{BxT}
       \ll\frac{D^4}{x^2T}\le\frac{x^{2/5}}{T}T^{-4\xi}.
$$
The other three terms save by the lower bound on $E$ and the published cap on $M$. If $E<W_0T^\eta$, set $U=W_0T^\eta/E$ and $V=W_0T^\eta$. Use the exact Vaughan decomposition
$$\Lambda=\mu_{\le U}*\log+\Lambda_{\le V}
             -\mu_{\le U}*1*\Lambda_{\le V}
             +(\mu_{>U}*1)*\Lambda_{>V},$$
where a subscript restricts an arithmetic function to the indicated range. The term $\Lambda_{\le V}$ is absent because $V/B\ll x^{-1/5}T^{-3\xi+\eta}$.

In the two terms with an unrestricted inner variable, write $P=ab$ with $a\le UV$. The variable $b$ has unit weight or weight $\log b$ and length $\gg x^2 M^{-3}T^{-2\eta}$. This exceeds $W_0T^\eta$ by a power because $M^5\ll x^3T^{-5\xi}$. Group $ad$ together and distinguish $b$ in the unweighted estimate. For each representation of $ad$ and each outer harmonic, the product cutoffs give an interval in $b$. The maximum over subintervals lets one restore $\log b$, $1/\log(ab)$ and the smooth Poisson amplitude by partial summation before summing the divisor-bounded representations of $ad$. In the last term $a>U$, $b>V$, so both $ad$ and $b$ are $\gg W_0T^\eta$. Distinguish the smaller one in the weighted estimate. Its size is at most $O(\sqrt M)$, within the upper threshold since $M^{5/2}\ll xTT^{-5\xi/2}$. Separate the hard bounds on $ab$ and $abd$ by truncated Perron at half-integers and the smooth $1/\log(ab)$ by the same log-Fourier expansion as before. The resulting characters separate among $a,d,b$ before grouping. These estimates prove the restricted short sum. [Robert–Sargos, unweighted form as restated by Karras–Li–Stucky](https://arxiv.org/html/2212.05443#S2.Thmtheorem3)

On the compact support, $n<B^3$. If exactly one prime factor of $n=Pv$ exceeds $B$, with multiplicity counted, its coefficient is
$$
-\Lambda(v)+\log B\,\mathbf1_{v=1}
       +\sum_{d\mid v,\ v/d>B}\mu(d)\log(v/(dB)).
$$
The last expression summed over this family is the restricted short sum with $k=v/d>B$ and with all prime factors of $k$ at most $B$. Indeed $d\ll x/B^2<B$. The cutoff $k>B$ may be exchanged for $Pd\le D$ for the centered logarithm. The discrepancy lies within relative $O(L^{12}/T)$ of both endpoints, where the logarithm is $O(L^{12}/T)$ and absolute counting gives a power saving.

To restore the restriction on $k$, subtract the excluded $k=Qh$ with $Q>B$ prime. The large factor $Q$ is unique in $k$ because $k<B^2$ here. At $n=PQu$, $u<B$, all divisors $d\mid u$ occur for each ordered $(P,Q)$. Their exact contribution before subtraction is
$$
  \sum_{d\mid u}\mu(d)\log(Qu/(dB))=\Lambda(u)+\log(Q/B)\mathbf1_{u=1}.
$$
Adding the original complete coefficient at $PQu$ gives the following representation, up to the proved power-small error. On $n=Pv$ with one large prime, the weight is $-\Lambda(v)+\log B\,\mathbf1_{v=1}$. On $n=PQu$ with distinct large primes counted as an unordered pair, it is $\log(B/(PQ))$ for $u=1$ and $-\Lambda(u)$ for $u>1$. For $P=Q$ the corresponding weights are $\log(B/P)$ and $-\Lambda(u)$. The repeated case is power-small since counting $P$ in the square-root window for each $u\ll x/B^2$ gives $O(x/B^2 + L^{12}x/(BT))$ possible pairs. Thus the remaining divisor sum with actual Möbius coefficients occurs on wholly $B$-smooth products. Products carrying a larger prime have explicit prime-product weights at the original centers.

### Two comparable prime factors in the logarithmic band

On $T^2/L^4\le x\le T^2L^{A_0}$ with fixed $A_0>0$, choose $B=T/L^C$ with fixed $C>12$ and $D=x/B$. This $D$ is smaller by a power than the strengthened cap. The centered cutoff exchange and the restricted Vaughan estimate still apply, since their endpoint counts only require $BL^{12}/T=o(1)$ here. In the representation above, $P,Q>B$ and $PQu$ in the compact packet imply $u\ll x/B^2$ and both primes have size $T$ up to fixed logarithmic powers.

At fixed $u$, a unit bin of $T\log(PQu/x)$ gives a product interval $(y_0,y_1]$ for $PQ$, with $y\asymp x/u$ and length $H\asymp y/T$. Enlarge partial bins to full ones. For $P\in(W,W']$, $W'\le2W$, the count of prime pairs in this interval is $O(H/L^2)$ uniformly. To prove it, first count all integers $P,Q$ divisible by squarefree moduli $a,b\le T^{1/200}$. Their count is the difference of the floor sums of $y_i/(abm)$ over $W/a<m\le W'/a$. Its main term is $H\log(W'/W)/(ab)$, with harmonic endpoint error $O(H/(bW))$. Erdős–Turán discrepancy with $K_0=\lfloor T^{1/5}\rfloor$ bounds either floor error by
$$
 O\left(\frac{W}{aK_0}+
        \sum_{1\le h\le K_0}\frac{1}{h}
        \left|\sum_m e(hy_i/(abm))\right|\right).
$$
The second derivative estimate gives $O(\sqrt{Y_h}+(W/a)/\sqrt{Y_h})$ for the exponential sum with $Y_h\asymp h y/(bW)$. This is uniform in the interval endpoint and gives total error $O(T^{4/5+o(1)})$ after the harmonic sum.

Apply independent Selberg squared divisor weights in $P$ and $Q$ at level $Z=T^{1/1000}$. For the density $1/d$ the weights have $\lambda_1=1$, $|\lambda_d|\le d/\varphi(d)$, and main quadratic form $(\sum_{d\le Z}\mu^2(d)/\varphi(d))^{-1}\ll1/L$. In the expanded weights the moduli are at most $Z^2$ and the total remainder is $O(T^{4/5+4/1000+o(1)})=o(H/L^2)$. The two main quadratic forms give the stated count. The same proof applies when both prime factors have size $T$ up to logarithmic powers even if only one exceeds $B$.

For $u=1$ the coefficient has size $O(L)$. There are $O(\log L)$ dyadic $P$ intervals and the absolute kernel sum over bins is $O(\log L)$. Thus per center the normalized bound is $O((\sqrt{x}/T)(\log L)^2/L^2)$. For $u>1$, the weight $\Lambda(u)$ and $\sum_{u\ll x/B^2}\Lambda(u)/u=O(\log L)$ give $O((\sqrt{x}/T)(\log L)^3/L^3)$. Applying the original azimuth progression bound proves that all two-large-prime products contribute $o(V_L)$ through $X=T^2 L^{2-\epsilon}$, within this band, for every fixed $0<\epsilon<2$. The same sieve deletes one-large products $Pp$ with $T/L^{C'}\le p\le B$ for any fixed $C'>C$, since the weight is $\log p$. The one-large sieve extends to $T e^{-W_1}\le p\le B$ for $0\le W_1\le L/3$. Take $p$ as the outer variable. In its dyadic scales $W\ge T^{2/3}$, the reciprocal parameters satisfy $Y_1\le T^{4/3+o(1)}$ and $W/a\le T$. The three discrepancy terms are bounded by $T^{4/5+o(1)}$, $T^{23/30+o(1)}$ and $T^{201/400+o(1)}$. The same Selberg expansion therefore applies. The $O(1+W_1)$ scales give weighted normalized bound $O((\sqrt X/T)(1+W_1)(\log L)^2/L^3)$. In particular, at $X\le T^2L^{2-\epsilon}$ one can use $W_1=L^{\epsilon/2}/(\log L)^{1+\eta}$ for any fixed $\eta>0$. The Shiu bound gives the same weighted bound for $p\le e^{W_1}$ by its harmonic prime weight.

The one-large weights on higher powers $v=p^j$ with $j\ge2$ can also be deleted through this $X$. For $v\le T^{1/2}$ the interval at $x/v$ has unit-bin length at least $T^{1/2}/L^4$, so the rough-factor Shiu argument still applies and $\sum\log p/p^j$ is bounded. For $v>T^{1/2}$, counting multiples with $v\ll x/B$ gives a power saving by the elementary prime-power count. The same Shiu argument deletes ordinary prime cofactors up to $\exp(L^{\epsilon/4})$, whose harmonic weight is $O(L^{\epsilon/4})$. The remaining explicit non-smooth products in this band are primes and products of one large prime with an intermediate prime cofactor. The wholly smooth packet also remains.
