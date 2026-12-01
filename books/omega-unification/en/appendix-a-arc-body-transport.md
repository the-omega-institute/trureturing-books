# Boundary transport and clocks on the minimal arc body

The boundary of the minimal arc body and the round $S^3$ reference model give two kinds of transport. We first compute the boundary connection and its normal clock, then use round tangent frames to compare direct and folded arcs.

## The actual boundary transport of a short orthogonal pair {#ou-actual-body-holonomy-transport}

`ARGUED` Use the induced Euclidean metric of the revolved arc boundary. On the two-direction section with $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$, let $u=(\theta-\pi/4)/\sqrt2$ be signed meridian arclength from the waist and $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$ its transverse width. The metric is $du^2+f(u)^2d\varphi^2$. In the four-dimensional body this section is totally geodesic because it is the fixed set of reflection of the third imaginary coordinate. In the oriented orthonormal section frame $(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi)$ the connection has $\nabla e_1=f'(u)d\varphi\,e_2$ and $\nabla e_2=-f'(u)d\varphi\,e_1$, from the Christoffel symbols $\Gamma^u_{\varphi\varphi}=-ff'$ and $\Gamma^\varphi_{u\varphi}=f'/f$. Thus parallel transport advances the vector angle by $-\int f'(u)d\varphi$, with $f'=(\cos\theta-\sin\theta)/\sqrt2$. The round spinor metric on the same chart gives angle $-\int\cos\theta\,d\varphi$. The actual reflection $(u,\varphi)\mapsto(-u,\varphi)$ negates the body connection angle and its frame map sends $e_1$ to $-e_1$, $e_2$ to $e_2$.

At a based loop away from the waist, prepare the oriented unit width gradient $X=\nabla f/|\nabla f|$ and analyze along $Y=e_2$. The signed scalar $\langle Y,P_\gamma X\rangle=\operatorname{sgn}(f'(u_{\rm base}))\sin J$, where $J$ is the loop transport angle. Both factors change sign under the actual past–future reflection, so their product is preserved. Reversing traversal at a fixed base negates its sine. At the waist the width gradient vanishes and conjugating a rotation by the reflected frame identifies $J$ with $-J$; an oriented waist reading needs a further frame direction or side label.

For an explicit prescribed loop, take the four rational rays $[4+3i],[4+3j],[3+4j],[3+4i]$ in order. The two longitudinal positions have widths $1/5$ and causal coordinates $2/5,3/5$. Connect along their latitudes and meridians, with latitude direction from angle 0 to $\pi/2$. The two folded routes have equal length and right joins. The meridian portions contribute zero to the body transport angle, and the two latitudes have connection coefficients $\pm1/(5\sqrt2)$, giving angle $-\pi/(5\sqrt2)$ around the comparison loop. The round connection coefficients on the same registered paths are $4/5$ and $3/5$, giving $-\pi/10$. Their spin lifts have half these angles. The vertices and the paths' circle coordinates admit exact rational parametrizations: the latitude direction uses $v=((1-t^2)i+2tj)/(1+t^2)$, the meridian uses the rational book slope. The prescribed non-waist latitudes need no claim of shortest geodesic. The body phase $e^{-i\pi/(5\sqrt2)}$ and its spin half-angle phase are transcendental by Gelfond–Schneider (they are values of a complex power of $-1$ with algebraic irrational exponent). Algebraic sine or cosine would make the corresponding phase algebraic by its quadratic equation. Hence finite rational heap and algebraic normalization operations alone cannot exactly evaluate these registered body transport matrix entries. The geometric causal coordinates and symbolic transport integrals remain exact.

There is also a genuine shortest-route comparison in the actual metric. Take the three rational rays

$$
A=[101+100i],\qquad B=[1+i],\qquad C=[10001+9999i+200j].
$$

Their $(u,\varphi)$ coordinates are $(-a,0),(0,0),(0,b)$ with $a=\arctan(1/201)/\sqrt2$ and $b=2\arctan(1/100)$. The folded route $F=A\to B\to C$ consists of a meridian geodesic followed by a waist latitude geodesic ($f'(0)=0$) and has a right join. Its length $a+f(0)b$ is below $1/100$. Every competing path of at most this length stays in $|u|<1/50$, where $f>1/6$ and $|f'|/f<1/5$ by the elementary sine and cosine bounds. A shortest path exists by constant-speed compactness on this regular band. In the full angular sphere, replacing any angular path with longer total angular variation than $b$ by the short great-circle arc at the same fractions of its angular arclength strictly shortens the path. Thus a shortest route lies in the indicated section.

Parametrize it with constant speed $L\le L_F$ on $[0,1]$. Its geodesic equation gives $|u''|\le L^2|f'|/f<L^2/5$. Its mean $u'$ is $a>1/1000$, so $u'>0$ everywhere. Clairaut's constant $p=f^2 d\varphi/d\ell$ is then in $(0,f(-a))$, since the angular displacement is positive. The equation

$$
 b=\int_{-a}^{0}\frac{p}{f(u)\sqrt{f(u)^2-p^2}}\,du
$$

is strictly increasing in $p$ in this range and thus gives uniqueness of the shortest path $D$. Its angular graph satisfies $u_{\varphi\varphi}=ff'+2(f'/f)u_\varphi^2>0$, so it lies below the chord $-a(1-\varphi/b)$. The body connection has zero integral along both legs of $F$. The loop $F$ followed by reversed $D$ has positive angle $J=\int_0^b f'(u(\varphi))d\varphi$. The bounds $f'\ge-u$ and $f'\le f'(-a)=1/\sqrt{40402}$ in this band give

$$
0<ab/2\le J\le b/\sqrt{40402}<1/10000.
$$

The signed analyzer above gives zero for direct followed by its own reverse and $\sin J$ for folded followed by reverse direct, with the same scores after past–future reflection. A deterministic closed score error below $\sin J/2$ is necessary and sufficient for disjoint report intervals. The shortest route has strictly less length, because a right corner at a regular point cannot minimize length. On the same registered curves the round loop integrand is $\cos(\pi/4+\sqrt2u)-1/\sqrt2$, strictly between zero and $f'(u)/\sqrt2$ for $-a\le u<0$. Its angle and spin half-angle differ from the body transports. These exact right-join routes and the reflection-invariant analyzer thus distinguish the geometric transport law on the actual arc boundary. The endpoint heap has chain-independent endpoint transports, so its closed comparison would be the identity. A joint registration of the actual metric parallel transport and the endpoint equivalence must account for this nontrivial holonomy.

## Bilateral rational rotors for the actual normal connection {#ou-body-normal-bilateral-rotor-transport}

`ARGUED` Write the regular boundary of the revolved minimal-arc body as $X=(U,rv)$ with $x=\cos\theta$, $y=\sin\theta$, $h=x-y$, $M=x+y$, $U=(1-h)/2$, $r=(M-1)/2$ and $v\in S^{k-1}$ for $k=2,3$. The meridian derivative is $(M,hv)/2$ and the angular tangents are $(0,rw)$ with $w\cdot v=0$. Hence a unit normal is $N=(-h,Mv)/\sqrt2$. The cleared normal $n=\sqrt2N$ is rational whenever the book chord chart $x=2m/(1+m^2)$, $y=(1-m^2)/(1+m^2)$ and the unit direction $v$ are rational. The actual past–future reflection has ambient linear part $S=\operatorname{diag}(-1,1,\ldots,1)$ and sends $n$ to $Sn$. Its chord slope map is $m\mapsto(1-m)/(1+m)$.

For two unit normals $N,P$ with $c=N\cdot P>-1$, define

$$
B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c}.
$$

When $N=P$ this is the identity. Otherwise in the orthonormal plane basis $N,(P-cN)/\sqrt{1-c^2}$ it is the rotation matrix with cosine $c$ and positive sine $\sqrt{1-c^2}$, and fixes the common perpendicular. This follows from $BN=\sqrt{1-c^2}\,e$, $Be=-\sqrt{1-c^2}\,N$, and $1-(1-c^2)/(1+c)=c$. Thus $C\in SO(k+1)$ maps $N$ to $P$ and exactly maps the registered tangent hyperplanes. With cleared normals $n=\sqrt2N,p=\sqrt2P$ its entries are rational, since $B=(pn^T-np^T)/2$ and $c=n\cdot p/2$. Reversal gives $C(N,P)=C(P,N)^{-1}$ and actual simultaneous reflection gives $C(SP,SN)=S C(P,N)S^T$. Composing the steps in path order gives exact finite rational tangent isometries with these reflection and reversal laws.

For a $C^2$ normal path $N(t)$ of a body path, the ambient equation $Q'=A Q$, $Q(0)=I$, where $A=N'N^T-N(N')^T$, transports its normal by $AN=N'$ and its tangent vectors by $A V=-N(N'\cdot V)$. Therefore the induced tangent connection is exactly Levi-Civita, since the tangent component of the ambient derivative vanishes. The solution is special orthogonal. Let $\|N'\|\le M_1$, $\|N''\|\le M_2$. Then $\|A\|\le2M_1$, $\|A'\|\le2M_2$ in operator norm. On a step of length $\Delta$ with $M_1\Delta\le1$, Taylor's formula gives $\|B-\Delta A(t)\|\le M_2\Delta^2$, $\|B\|\le2M_1\Delta$, and $c\ge1/2$. Therefore $\|C-I-\Delta A(t)\|\le(M_2+4M_1^2)\Delta^2$. The exact step solution $E$ satisfies $\|E(s)-I\|\le2M_1s$ by orthogonality and the differential equation. Integration gives $\|E(\Delta)-I-\Delta A(t)\|\le(M_2+2M_1^2)\Delta^2$. Telescoping products of orthogonal factors proves the global error bound on a time interval of length $T$ with partition mesh $\epsilon$,

$$
\|C_{\rm path}-Q(T)\|\le (2M_2+6M_1^2)T\epsilon.
$$

For piecewise smooth paths sum the estimates on each smooth portion. Rational piecewise-linear chart paths have rational sampled cleared normals. For arbitrary smooth paths approximate the finitely many samples by rational chart vertices with normal error $o(\epsilon)$ on uniform partitions. When adjacent normal dots are bounded below by $1/2$, the displayed rational matrix formula is uniformly Lipschitz in both unit normals, so the accumulated perturbation also tends to zero. The formula is independent of the angular chart and preserves the tangent registration at each rational vertex, including when adjacent samples cross a chart boundary.

For $k=3$ identify the four ambient coordinates with quaternions. For unit normals the factors $a=(1+P\bar N)/\sqrt{2+2c}$ and $b=(1+\bar N P)/\sqrt{2+2c}$ are units and $aN=Nb$. Write $X=NY$. If $P\ne N$, put $b=\cos(\alpha/2)+e\sin(\alpha/2)$ with $\alpha=\arccos c$ and $e$ the imaginary unit along $\bar N P-c$. The map $aXb=NbYb$ multiplies by $b^2$ for $Y$ in $\operatorname{span}\{1,e\}$, while $eY=-Ye$ on the perpendicular imaginary plane gives $bYb=Y$. This is exactly $C(P,N)$. In particular, the identity and all tangent maps admit the bilateral form

$$
A=2+p\bar n,\qquad B_0=2+\bar n p,\qquad D=4(2+n\cdot p),\qquad C(P,N)X=\frac{AXB_0}{D}.
$$

Here $|A|^2=|B_0|^2=D>0$. Clearing the rational denominators realizes the step by the same left and right arithmetic operations as a bilateral quaternion FRACTRAN numerator, with state-dependent factors. The fixed native 64-letter alphabet would require its own factorization theorem. Applying the first step and then the second gives numerator $A_2A_1 X B_{0,1}B_{0,2}$ and multiplies their denominators. Reflection in ambient quaternion coordinates is $S(X)=-\bar X$ and satisfies $S(aXb)=\bar b S(X)\bar a$.

The spin lift along the actual normal path has differential equation $X'=\frac12 N'\bar N X+\frac12 X\bar N N'$. Indeed for $X=NY$, putting $d=\bar N N'$ gives the right side $N(dY+Yd)/2$. Since $d$ is imaginary, its value on real $Y$ is the normal derivative and on imaginary $Y$ it is $-N(d\cdot Y)$, exactly the induced tangent transport. The two unit factors solve $a'=(N'\bar N/2)a$ and $b'=b(\bar N N'/2)$, starting from one. The normalized finite edge factors have the same first-order expansions with second-order local errors. Along a closed path based at $N_0$, $aN_0b=N_0$ implies $b=\bar N_0\bar aN_0$, so in the tangent identification $X=N_0Y$ the holonomy is conjugation by $\bar N_0aN_0$ on imaginary $Y$. This retains the lifted spin sign as well as the ordinary tangent rotation.

There are even exact body paths for the finite rational matrices. The Gauss map $X\mapsto N$ has inverse on the normal belt $|N_0|<1/\sqrt2$, given by $h=-\sqrt2N_0$, $M=\sqrt{2-h^2}$, $v=N_{\rm vec}/|N_{\rm vec}|$, $x=(M+h)/2$, $y=(M-h)/2$. Pull back a shortest great-circle arc contained in this belt. Along that normal arc the ambient skew generator is the constant plane-rotation generator under constant angular speed. The actual parallel transport of its pullback is exactly $C(P,N)$. This path prescription uses normal arcs rather than shortest paths of the actual metric.

For an explicit noncommuting pair, use the cleared normals $n_0=(1,7,0,0)/5$, $n_1=(-1,7,0,0)/5$, $n_2=(1,0,7,0)/5$, $n_3=(1,0,0,7)/5$. These correspond to rational registered vertices, with $x,y$ equal to $3/5,4/5$ or their swap. The normal arcs in $0\to1\to2\to0$ and $0\to1\to3\to0$ stay in the regular belt. Their adjacent unit-normal dots are $24/25$, $-1/50$ or $1/50$. Along each spherical arc, normalizing a positive chord combination bounds its first-coordinate absolute value by $(1/(5\sqrt2))/\sqrt{(1+c)/2}\le\sqrt2/7<1/\sqrt2$. In the tangent basis $T=(7,-1,0,0)/5$, $E=(0,0,1,0)$, $G=(0,0,0,1)$ at $n_0$, direct rational matrix multiplication of the first loop $L$ and second loop $R$ gives

$$
\begin{aligned}
LT&=(49T-20E)/51,& LE&=(10T+49E)/51,& LG&=G,\\
RT&=(49T-20G)/51,& RE&=E,& RG&=(10T+49G)/51 .
\end{aligned}
$$

The $E,G$ coefficients of $LRT$ are $-980/2601,-20/51$, whereas those of $RLT$ are swapped. Thus the actual tangent holonomies of these specified paths through rational registered endpoints do not commute. The endpoint heap augments to a path transport with an exact rational bilateral action and quantitatively convergent metric connection. The actual body transport still depends on the path, as also witnessed by the prescribed meridian–latitude rectangle.

For the literal native 64 Hurwitz letters the normalized bilateral factors have half-integer entries. The normalized half-beat connectors on either side have entries in $\mathbb Z[1/2,\sqrt2]$, as does the diamond Householder. Every finite word in these maps has an orthogonal representative with entries in the same ring. Its rational entries must lie in $\mathbb Z[1/2]$ because $\sqrt2$ is irrational. Yet the first normal triangle above sends the unit tangent input $E$ to $(14,-2,49,0)/51$, which has nondyadic rational entries. Since both the target and each word's normalized output have unit norm, equality of their rays would require equality up to sign. Thus this single exact body holonomy reading cannot be implemented by any word of the given fixed alphabet, even when the word is selected using the input. The state-dependent rational bilateral factors give an explicit extension to realize it.

## Oriented right-angle diagonals and finite-scale recovery of the reflection class {#ou-body-oriented-diagonal}

`ARGUED` On the three-dimensional regular boundary, center the meridional arclength $u$ at the waist and fix an angular ray. The metric is $du^2+f(u)^2g_{S^2}$ with $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2>0$. At $p$ choose the meridional direction $E=\partial_u$ and an orthonormal angular pair $F_1,F_2$. With leg length $\ell>0$, take three squared intrinsic geodesic distances.

$$
A_\pm=d\bigl(\exp_p(\pm\ell E),\exp_p(\ell F_1)\bigr)^2,\qquad
B=d\bigl(\exp_p(\ell F_1),\exp_p(\ell F_2)\bigr)^2.
$$

Set $J_\ell=(A_++A_-)/2-B$ and $D_\ell=A_+-A_-$. The actual past–future reflection preserves $J_\ell$ and reverses $D_\ell$. Reflections of the angular sphere give $J_{-\ell}=J_\ell$ and $D_{-\ell}=-D_\ell$. The signed reading requires a prior choice of meridional orientation. The absolute reading $|D_\ell|$ serves on reflection classes.

**Derivation.** In normal coordinates let both endpoint vectors $X,Y$ be $O(\ell)$ and use the sign convention in which positive sectional curvature gives positive $R(X,Y,Y,X)$. The Jacobi expansion of the metric gives quadratic and cubic terms $-R(w,z,z,w)/3$ and $-(\nabla_zR)(w,z,z,w)/6$, with position $z$ and velocity $w$. On the straight coordinate chord $z=(1-t)X+tY$, the area element $w\wedge z$ is constant and $\int_0^1z\,dt=(X+Y)/2$. The geodesic differs from the chord in position and velocity by $O(\ell^3)$. The first variation of Euclidean energy vanishes, and the difference in the curvature corrections is $O(\ell^6)$. Hence

$$
d(\exp_pX,\exp_pY)^2
=|X-Y|^2-\tfrac13R(X,Y,Y,X)-\tfrac1{12}(\nabla_{X+Y}R)(X,Y,Y,X)+O(\ell^6).
$$

The meridional sectional curvature is $K_m=-f''/f=2+1/f$ and the purely angular sectional curvature is $K_t=(1-(f')^2)/f^2=(2+1/f)^2/2$. Angular reflection fixes the meridional direction and cancels the angular derivative in the fifth-order coefficient. Along a meridian, $E$ and the unit angular frame are parallel, giving the derivative $K_m'(u)$. For sufficiently small $\ell$ on a fixed compact regular band $|u|\le U$, local squared distances are smooth in the endpoints and have uniform Taylor remainders including the stated derivatives with respect to $u$. The parities give

$$
J_\ell=\tfrac{\ell^4}{3}(K_t-K_m)+O_{C^2}(\ell^6),\qquad
D_\ell=-\tfrac{\ell^5}{6}K_m'(u)+O_{C^1}(\ell^7).
$$

Both $K_m$ and $K_t-K_m=1/f+1/(2f^2)$ have positive second derivative with respect to $u$, since $f''=-(2f+1)<0$. Thus $-D_\ell$ is strictly increasing. The even function $J_\ell$ has second derivative comparable to $\ell^4$. For $0\le u\le v\le U$, the two reading differences are comparable to $\ell^4(v^2-u^2)$ and $\ell^5(v-u)$, respectively, with constants depending only on the band. At fixed small scale the exact unsigned reading determines $|u|$, and the exact signed reading also determines its sign.

If the reported $J_\ell$ and $|D_\ell|$ each have absolute error at most $\varepsilon$, the minimax absolute error for $|u|$ is of order $\min\{U,\sqrt{\varepsilon/\ell^4},\varepsilon/\ell^5\}$. The midpoint of the feasible coordinate range gives the upper bound. The waist and a point at a sufficiently small constant times that minimum can share a report, giving the lower bound. Inversion of the oriented difference alone has gain of order $\ell^{-5}$. The two readings give comparable error bounds at $\varepsilon\asymp\ell^6$.

For meridional and angular legs $a,b$, the oriented difference satisfies $D(a,b)=a^3b^2[-K_m'(u)/6+O_{C^1}(a^2+b^2)]$. Angular reflection makes the difference even in $b$, and interchange of the meridional endpoints makes it odd in $a$. The difference vanishes at $b=0$. The first variation of squared distance and meridional–angular orthogonality give $\partial_aD(0,b)=0$. Smooth division by $a^3b^2$ leaves a function even in both lengths, whose value at the origin comes from the fifth-order expansion. For fixed total length $a+b$ away from the waist, the leading magnitude of the oriented difference is largest at $a:b=3:2$. With $\lambda=a/(a+b)$, dividing the magnitude by $|u|(a+b)^5$ gives a positive multiple of $\lambda^3(1-\lambda)^2$ plus a uniform $O_{C^2_\lambda}((a+b)^2)$ perturbation. The leading maximum is unique and nondegenerate, so the optimum for sufficiently short finite total length has $a/(a+b)=3/5+O((a+b)^2)$. The difference vanishes at the waist, where optimizing its meridional derivative gives the same ratio.

### Sixth-order diagonal difference in one plane at the waist {#ou-body-waist-fixed-plane}

A great circle in the angular sphere sweeps out a totally geodesic surface fixed by an angular reflection. At the waist the curvature gradient vanishes and the curvature Hessian is $K_m''(0)\,du^2$, with $K_m''(0)=16+12\sqrt2$. Use the two-dimensional space form of curvature $K_m(0)$ as reference. In the respective normal coordinates the radial Jacobi scalar solves $j''+Kj=0$, $j(0)=0$, $j'(0)=1$. Expanding $j^2/r^2$ gives the leading metric difference $-\operatorname{Hess}K_m(z,z)|w\wedge z|^2/20$. The waist reflection composed with angular reflection makes the metric even, with remainder $O(|z|^6|w|^2)$. Both minimizing geodesics differ from the coordinate chord in position and velocity by $O(\ell^3)$. Bounding the difference of squared distances with the two minimizing paths permits integration of the leading metric difference along the chord with error $O(\ell^8)$.

Rotate a positively oriented orthonormal frame in this same plane by $\theta=\pm\pi/4$ and take legs of length $\ell$. Write $C_+,C_-$ for the resulting squared diagonal lengths. Along both chords $|w\wedge z|^2=\ell^4$, while the mean squared meridional coordinates are $\ell^2/6$ and $\ell^2/2$, respectively. The two reference distances agree, giving

$$
C_+-C_-=\tfrac{K_m''(0)}{60}\ell^6+O(\ell^8).
$$

If a radial clock is exactly additive for all sufficiently short equal-leg right joins in this fixed plane, continuous rotation makes the clock constant between the two diagonal lengths. The midpoint of this interval varies continuously with $\ell$ and tends to zero, so the clock is locally constant throughout a short distance interval and hence constant there. Additivity forces that constant to vanish.

## Exact right-join normal clocks on actual arc paths {#ou-body-normal-right-join-transport}

`ARGUED` The Gauss map of the regular body boundary has meridional scale $\sqrt2$ and angular scale $M/(\sqrt2 r)$. Indeed its normal is $N=(-h,Mv)/\sqrt2$, and differentiation in signed meridian arclength gives $h'=-\sqrt2 M$, $M'=\sqrt2 h$, hence $N'=(M,hv)$, which is $\sqrt2$ times the unit meridian tangent. In an angular unit direction, the derivative scales by $M/(\sqrt2 r)$. Therefore the meridian and angular orthogonal splitting is preserved by the normal map, with distinct scale factors.

For acute normal pairs define the nonlinear registered clock $\tau_N(X,Y)=-\log(N(X)\cdot N(Y))$. The actual reflection acts orthogonally on the normal, so this clock is reflection invariant. With rational cleared normals its overlap is rational. If two shortest normal great-circle arcs meet orthogonally at $N_B$ and have acute lengths $\alpha,\beta$, then $N_A=\cos\alpha\,N_B+\sin\alpha\,e$, $N_C=\cos\beta\,N_B+\sin\beta\,f$, where $e,f$ are orthogonal unit tangent vectors. Thus $N_A\cdot N_C=\cos\alpha\cos\beta$ and

$$
\tau_N(A,C)=\tau_N(A,B)+\tau_N(B,C).
$$

If the normal tangents at $B$ are respectively meridional and angular, the two inverse-Gauss paths meet orthogonally in the induced body metric as well. Provided their normal arcs lie within the regular belt, both the folded path and direct inverse-Gauss arc have the exact bilateral transport of the preceding construction. The scalar equality compares their normal-endpoint clocks. Actual shortest body geodesic length and path transport remain separate geometric observables.

For rational endpoints take cleared normals

$$
n_A=(-1,7,0,0)/5,\quad n_B=(1,7,0,0)/5,\quad n_C=(23,161,144,192)/205 .
$$

The last point has $h=-23/205$, $M=289/205$, $x=133/205$, $y=156/205$, and rational unit direction $(161,144,192)/289$. All three cleared normals have squared norm two. Their unit-normal dots are $24/25$, $23/41$, and $552/1025=(24/25)(23/41)$, respectively for $AB,BC,AC$. The initial normal tangent from $B$ to $C$ is angular because $n_C\cdot(7,-1,0,0)=0$, while $AB$ is meridional. Their shortest normal arcs stay in the regular belt. The absolute first coordinate at the endpoints is at most $1/(5\sqrt2)$ and all adjacent dots are positive, so normalizing a positive chord combination gives an absolute first coordinate at most $1/5<1/\sqrt2$. Thus these are actual body paths with a true orthogonal folded join and exact log-clock identity $\log(25/24)+\log(41/23)=\log(1025/552)$.

Along the loop $B\to C\to A\to B$, write $L=C(N_B,N_A)C(N_A,N_C)C(N_C,N_B)$. Exact rational multiplication in the tangent directions $T=(7,-1,0,0)/5$ and $E=(0,0,3/5,4/5)$ gives

$$
LT=\frac{1559}{1577}T+\frac{336}{1577}E,\qquad
LE=-\frac{168}{1577}T+\frac{1559}{1577}E .
$$

The perpendicular tangent direction is fixed. In the orthonormal frame $(T/\sqrt2,E)$, the signed angle has cosine $1559/1577$ and sine $168\sqrt2/1577$. The scalar once/twice time equality and the nonzero route-dependent actual holonomy therefore coexist. A signed transport reading distinguishes the folded and direct normal-clock routes without changing their common clock or their reflected equality.

The normal clock's exact orthogonal condition follows from the unequal Gauss scales. For nonzero actual body-orthogonal tangents $(p,v)$ and $(q,w)$ in the meridian–angular orthonormal splitting, $pq+v\cdot w=0$. Their Gauss images have inner product $2pq+(M^2/(2r^2))v\cdot w$. Since $M=2r+1$, the two scales are unequal, and this last product vanishes exactly when $pq=0$. For nondegenerate acute inverse-Gauss joins, additivity of the normal clock is equivalent to normal orthogonality, so $pq=0$ is also its exact condition among actual metric right joins. In the two-dimensional section one leg must be meridional and the other angular. In the three-dimensional boundary both may be angular. For any such nondegenerate normal right triangle with leg overlaps $a,b\in(0,1)$, write $s=\sqrt{1-a^2},t=\sqrt{1-b^2}$ and the normal endpoints as $N_A=aN_B+se$, $N_C=bN_B+tf$, $e\perp f$. Direct multiplication of the three plane rotations shows that the closed tangent map at $B$ sends $e$ to $((a+b)e-stf)/(1+ab)$ and $f$ to $(ste+(a+b)f)/(1+ab)$. It fixes their tangent perpendicular. One way to verify the first formula is to use $C(N_C,N_B)e=e$, $C(N_A,N_C)e=e-s(N_A+N_C)/(1+ab)$, and then apply $C(N_B,N_A)$. The second follows by orthogonality and determinant one. Hence the rotation never vanishes for strictly positive leg lengths. The explicit example has direct-versus-folded operator separation $6/\sqrt{1577}$, attained by a unit tangent in the rotated plane. For a common unit tangent in the rotated plane, the two closed vector-report error balls are disjoint exactly when their common radius is below $3/\sqrt{1577}$. For an isotropically prepared common unit tangent in dimension three, the mean normalized inner product of the two outputs is the normalized trace $(1+2(1559/1577))/3=1565/1577$. These readings are invariant under simultaneous actual reflection.

A universal scalar clock of intrinsic distance alone fails much more generally on actual geodesic right joins. In the two-dimensional regular meridian-angular section the metric $du^2+f(u)^2d\varphi^2$ has Gaussian curvature $K(u)=2+1/f(u)$, nonconstant on an open region. Two equal-length orthogonal minimizing geodesic legs of length $\rho$ at a base point $p$ in a strongly convex regular neighborhood have opposite-end distance $c_p(\rho)$ with

$$
c_p(\rho)^2=2\rho^2-\frac{K(p)}{3}\rho^4+O(\rho^5).
$$

For completeness, normal coordinates at $p$ give endpoint coordinates $x=\rho e_1$, $y=\rho e_2$ and metric $g_{ij}(z)=\delta_{ij}-R_{ikjl}(p)z^kz^l/3+O(|z|^3)$. The minimizing chord has acceleration $O(\rho^3)$ because its speed is $O(\rho)$ and the Christoffel symbols are $O(\rho)$, so its positions and velocities differ from the Euclidean segment by $O(\rho^3)$. The Euclidean energy cross term vanishes by fixed endpoints, and the curvature term on the linear chord is the constant $-K(p)|x\wedge y|^2/3=-K(p)\rho^4/3$. The cubic metric remainder contributes $O(\rho^5)$, proving the distance expansion.

Suppose a common finite real-valued function $A(d)$ of distance satisfies $A(c)=A(a)+A(b)$ at every sufficiently short actual geodesic right join in that region. No continuity or analyticity of $A$ is required. Choose two regular base points of different curvatures and a path joining them within a patch with a continuously varying orthonormal frame and a common convex radius. For all sufficiently small positive $\rho$, their equal-leg opposite-end distances $c_1(\rho),c_2(\rho)$ differ by the curvature expansion. Moving the base along the patch realizes every distance between them by continuity. At all these distances $A$ must equal $2A(\rho)$, so $A$ is constant on the entire interval. The midpoint $m(\rho)=(c_1(\rho)+c_2(\rho))/2$ is continuous, positive for $\rho>0$, and tends to zero as $\rho\downarrow0$. The intermediate-value theorem shows that every sufficiently small positive $d$ occurs as such a midpoint, interior to its interval of constancy. Thus $A$ is locally constant at every point of a full connected positive interval, and consequently constant there. Taking legs and their opposite-end distance inside that interval forces the constant to equal twice itself, hence to be zero. The curvature-dependent normal clock constructed above has explicit registered endpoint dependence and a specified path family, which is how it achieves the exact scalar equivalence.

## The Gram determinant measures direct and folded tangent transport {#ou-s3-transport-gram-deficit-transport}

`ARGUED` On round unit $S^3$ in the quaternions, take three unit points $x,y,z$ with nonantipodal consecutive pairs and nonantipodal endpoints. Write $u=x\cdot y$, $v=y\cdot z$, $w=x\cdot z$. Compare actual shortest-arc Levi-Civita transport from $x$ to $z$, directly and via $y$, in the common left-trivialized tangent frames. For projective fidelity of their unit rotation spinors, the exact loss is

$$
1-\kappa_{\rm proj}=\frac{1+2uvw-u^2-v^2-w^2}{2(1+u)(1+v)(1+w)}.
$$

Indeed, the unit body increments $g=\bar x y$, $h=\bar y z$ have real parts $u,v$, and $gh=\bar x z$ has real part $w$. A short geodesic of body increment $\exp L$ satisfies the parallel equation $V'=-[L,V]/2$ in left coordinates, by the bi-invariant round Levi-Civita connection. Its rotor is represented by $1+\overline{\exp L}$, normalized by $\sqrt{2(1+\operatorname{Re}\exp L)}$. Thus the folded and direct rotors are represented by the conjugates of $p=(1+g)(1+h)$ and $q=1+gh$. Since $p=q+g+h$ and unit quaternion multiplication preserves the dot product, $p\cdot q=2(1+u+v+w)$. Their norm-square product is $8(1+u)(1+v)(1+w)$. Taking the squared normalized dot complement and expanding gives the determinant of the three-point Gram matrix in the numerator. Normalized quaternion conjugations on the imaginary tangent space agree exactly when their relative unit quaternion is real, hence equal to one of $\pm1$. This happens precisely at zero loss.

Writing $r=gh$, $\mathbf g=\operatorname{Im}g$ and $\mathbf r=\operatorname{Im}r$, multiplication gives $q\bar p=2(1+u+v+w+\mathbf g\times\mathbf r)$. The direct inverse after the folded route therefore rotates around $\mathbf g\times\mathbf r$. For $\delta=1-\kappa_{\rm proj}>0$, the terminal chord between the two transported copies of a common unit tangent $n$ has squared length $4\delta(1-(n\cdot a)^2)$, with $a$ the unit relative rotation axis. A fixed direction hides the difference exactly at the two axis poles. The largest chord is $2\sqrt{\delta}$, attained on directions perpendicular to that axis.

In the nondegenerate acute right-angle case the tangent vectors at $y$ have dot product $w-uv=0$. Hence $w=uv$. The logarithmic clock assigns $-K_0\log$ of the positive overlap to each leg, with $K_0>0$, so the direct and folded readings agree, and the loss becomes

$$
1-\kappa_{\rm proj}=\frac{(1-u)(1-v)}{2(1+uv)}>0.
$$

For an exact integer carrier, let $X,Y,Z$ have common squared norm $N>0$ and set $U=X\cdot Y$, $V=Y\cdot Z$, $W=X\cdot Z$, with $N+U,N+V,N+W>0$. In the formula above replace the numerator and denominator by $N^3+2UVW-N(U^2+V^2+W^2)$ and $2(N+U)(N+V)(N+W)$. The raw integer rotors are $\overline{(N+\bar X Y)(N+\bar Y Z)}$ and $\overline{N+\bar XZ}$. For example $X=(65,0,0,0)$, $Y=(39,52,0,0)$, $Z=(15,20,36,48)$ give $u=3/5$, $v=5/13$, $w=3/13$ and loss $1/10$. The two route transports are distinguished by their projective rotation spinors even when the additive clock values coincide. This comparison concerns the stated round connection and the common endpoint frames.

For the related real Bloch-triangle rotor identity, the pinned formalization gives `triangle_gram` and `shortest_gate_triangle_holonomy` in [ShortestGateHolonomy](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.lean).
