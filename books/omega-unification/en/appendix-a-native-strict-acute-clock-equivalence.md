# Strict-Acute Native Clock Equivalence and Intrinsic Frames

## A strictly acute fixed-address match of actual lengths

`CERT` Use the original signed normal gate $G_{a,b}(q)=a q\bar b$, where each half-unit has scalar coordinate $1/2$ and three imaginary signs. The squarefree address uses the six primes $2,3,5,7,11,13$ in left-then-right order. For real $u$ put
$$
w=\frac{1-3u^2}{1+3u^2},\quad x=\frac{2u}{1+3u^2},\quad b=\frac{3x-w}{2},\quad d=w^2-x^2.
$$
The following signed unit normals satisfy the displayed original address transitions identically.
$$
 A=(x,x,w,x),\quad B=(b,(w+x)/2,(w+x)/2,-(w+x)/2),\quad C=(x,-x,w,-x),
$$
$$
13(A)=B,\qquad455(B)=C,\qquad91(A)=C,
\qquad (A\cdot B,B\cdot C,A\cdot C)=(1/2,1/2,d).
$$
On $I=[161/500,163/500]$, exact rational endpoint comparisons and monotonicity give $0<x,b<1/2$ and $1/50<d<1/25$. All three overlaps are strictly acute.

Use the [regular inverse-Gauss actual metric](appendix-a-arc-body-transport.md). For an edge of overlap $c$ and endpoint scalar heights $a,b$, write
$$
\phi=\arccos c,\quad k=\frac{b-ac}{\sqrt{1-c^2}},\quad P=a^2+k^2,\quad H(t)=a\cos t+k\sin t,\quad r=1-H^2.
$$
Its actual length $L(a,b;c)$ is the integral from $0$ to $\phi$ of
$$
V=\sqrt{\frac{H_t^2}{2r}+\left(\frac{\sqrt{r}/\sqrt2-1/2}{r}\right)^2(1-P)}.
$$
The half-overlap edges satisfy $P=4(a^2-ab+b^2)/3\le1/3$. The direct equal-height edge satisfies $P=2x^2/(1+d)<1/2$. Thus $r>1/2$ throughout each prescribed minor arc. Set $D(u)=2L(x,b;1/2)-L(x,x;d)$. Outward complex-ball quadrature with both analytic square roots gives $D(161/500)>0.006$ and $D(163/500)<-0.004$. Continuity gives an exact match, and the following derivative certificate gives uniqueness on $I$.

Normalize $t=\phi z$ for $0\le z\le1$. With derivatives in $u$, set $s=\sqrt{1-c^2}$, $s'=-cc'/s$, $\phi'=-c'/s$, $k'=(b'-a'c-ac'-ks')/s$, $P'=2(aa'+kk')$, and $t'=\phi'z$. Writing $J=H_t$ and $f=(\sqrt{r}/\sqrt2-1/2)/r$ gives
$$
H'=a'\cos t+k'\sin t+Jt',\quad J'=-a'\sin t+k'\cos t-Ht',\quad r'=-2HH',
$$
$$
(V^2)'=JJ'/r-J^2r'/(2r^2)+2ff_r r'(1-P)-f^2P',\qquad f_r=(1-\sqrt{r}/\sqrt2)/(2r^2).
$$
Integrate $(\phi V)'=\phi'V+\phi(V^2)'/(2V)$ on the fixed interval. For the direct edge use $c'=d'$. With 128 parameter bins and 1024 normalized edge bins, outward interval sums certify $-2.804020<D'<-2.589930$ on $I$. Strict rational bisection isolates the matching root between $196011656054908478878108087/604462909807314587353088000$ and $24501457006863559859763511/75557863725914323419136000$. The enclosures are
$$
u_*=0.32427408344606514311624567\ \pm 2.01\times10^{-27},\qquad d_*=0.02772642810882765477369762\ \pm 7.38\times10^{-27}.
$$
At the match the routes have common actual length $L_*>0$. Their coordinate arrival times and proper durations coincide in the ultrastatic product $-c_{\mathrm{light}}^2dt^2+g_B$, at common constant actual spatial speed $0<v<c_{\mathrm{light}}$, with ideal instantaneous joins. The durations are $L_*/v$ and $(L_*/v)\sqrt{1-v^2/c_{\mathrm{light}}^2}$. Rational preparations in $I$ can approximate these durations with gap at most $3|u-u_*|/v$. The equality uses a real preparation whose rationality is open.

The original finite additive reset logarithmic reading of the folded route is $\log4$, of the direct route $-\log d_*$. Their difference $-\log(4d_*)$ is about $2.19907487616600948$. The fixed-start endpoint reading is common to the two routes. These are distinct time and clock contracts.

## Equal additive log time forces an actual gap

`CERT` Consider any two positive-half-overlap exposures and one direct exposure with the same signed endpoint in the original fixed 64 alphabet. Equal additive log-clock increments require direct overlap $d=1/4$. Among all regular prescribed inverse-Gauss arcs with these overlaps, the folded actual length exceeds the direct length by more than $3/100$.

Here is the exact finite classification underlying the bound. Of $64^3$ triples, $173952$ fail equality of the scalar coordinates of the relative left and right factors, and $640$ compose globally. For each remaining triple use the rational plane $E=\ker(L_P-R_Q)$ of the equation $Pq=qQ$ for its relative factors. With $M_i=2G_i$, $N=E^tE$, $B=M_iE$, $C=M_kE$, solve the three homogeneous binary forms with matrices $E^tB-N$, $B^tC-2N$, $2E^tC-N$. Independent coefficient vectors give the projective quadratic Veronese condition $Y^2=XZ$ on their cross product, followed by exact substitution. Proportional vectors reduce to one homogeneous quadratic, including its point at infinity. The $4608$ projective roots give 31 distinct normalized height-product patterns modulo reversal and simultaneous sign.

The globally compositional case has two forms. Identical gate pairs give $d=1/2$. Otherwise both pairs of imaginary sign vectors differ in two positions. Proper cube rotations independently conjugate the two sides to $U=(1+i+j+k)/2$ and $V=(1-i+j-k)/2$. In those coordinates the vertices are $(w,x,y,z),(w,z,x,y),(w,y,-z,-x)$. The half equations give $x(y+z)=0$. The branch $y+z=0$ at $d=1/4$ requires $4(y^2)^2-y^2/4+1/64=0$, which has negative discriminant. For $x=0$ the remaining solutions have $w^2=3/8$, $(y-z)^2=3/8$, $(y+z)^2=7/8$. Undoing the independent binary octahedral mounts gives scalar projections onto the 24 projective octahedral units. Their height-product patterns add 23 new classes, giving 54 in total.

An edge is regular exactly when its maximum squared normal scalar height is below $1/2$. For acute overlap $c$ that maximum includes the squared endpoint heights and the additional value $(a^2+b^2-2cab)/(1-c^2)$ if $(b-ac)(a-bc)>0$. The latter criterion is the opposite-sign endpoint derivative test for an interior extremum. Testing all three edges exactly in rational or quadratic fields leaves 26 regular patterns. Outward complex-ball integration of the displayed actual speed certifies every folded-minus-direct gap above $0.03$, with smallest enclosure $0.0334875134772654960503159106\pm 2.11\times10^{-29}$. The argument classifies the literal fixed dictionary for two adjacent half-overlaps.

## Equal physical and log records with distinct intrinsic frames

`ARGUED` At $u_*$ use the following closed loops. The spatial reflection $J(w,x,y,z)=(w,z,y,x)$ fixes $A,C$ and exchanges $B$ with a distinct point $JB$. It is a quaternion anti-automorphism. The identity $JG_{a,b}J=G_{\overline{Jb},\overline{Ja}}$ permutes the original 64 gates. Hence
$$
W=(13,455,330),\qquad W'=(15015,429,10)
$$
traverse $A,B,C,A$ and $A,JB,C,A$. Both word schedules have successive actual lengths $L_*/2,L_*/2,L_*$ and share the actual arrival at $C$ with direct gate 91. The normalized cumulative log readings at corresponding stations are $\log2,\log4,-\log(d_*/4)$. Use the same ultrastatic execution contract as above and the same reflection-invariant interpolation for the reset clock within each edge. Reflection alone is a spatial isometry. Pointwise equality of proper times in a general static lapse metric would additionally require equal lapse along corresponding schedules.

The signed left and right word products are $P=(1+i-j-k)/2$ and $Q=(1-i-j+k)/2$ for $W$, and their respective inverses for $W'$. Both signed factors have order six. Use the actual intrinsic Levi-Civita transport of the inverse-Gauss paths in [the common ambient tangent registration](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport). Its edge matrix from $X$ to $Y$ is $I+K+K^2/(1+X\cdot Y)$ with $K=YX^t-XY^t$. The relative frame of either triangle has cosine
$$
\cos\theta=\frac{4d^2+7d+7}{9d+9}.
$$
Multiplication of the three edge matrices in the basis adapted to the vertices verifies the trace. The two rotation axes have respective spanning vectors
$$
U=(2w(w+x),(w-x)^2,-2x(w+x),-(w-x)^2),\qquad JU.
$$
The axes are distinct since $w>x>0$. Since $0<d<1/2$, the angle satisfies $0<\theta<\pi/3$, so a possible finite order exceeds six. The two rotations generate a dense subgroup of $SO(3)$. Indeed a proper positive-dimensional closed subgroup has circle identity component, since a two-dimensional Lie subalgebra of $\mathfrak{so}(3)$ is impossible. Its normalizer has only one axis supporting rotations of order greater than two. A finite rotation group has at most one axis supporting order greater than five, by the cyclic, dihedral and polyhedral classification. Thus neither proper type can contain these two distinct axes.

Under uniform independent choices of $W,W'$ let $S_N$ be the number of $W$ minus the number of $W'$ and $H_N$ the intrinsic chronological product. The joint group is $C_6\times SO(3)$ with increments $(1,R),(-1,R')$. Their generated closed subgroup is the full product. Its zero finite-coordinate kernel has image a closed finite-index subgroup of the connected $SO(3)$, hence all of $SO(3)$. For every irreducible unitary representation $\rho$ of $SO(3)$ and finite character $j$, the Fourier matrix is
$$
M_{j,\rho}=\tfrac12(e^{i\pi j/3}\rho(R)+e^{-i\pi j/3}\rho(R')).
$$
If a nontrivial $\rho$ had an eigenvalue of modulus one, equality in the unitary triangle inequality would force a common invariant line for the two generators and hence for $SO(3)$. The group has no nontrivial one-dimensional representations and the irreducibility of $\rho$ excludes such a line. The spectral radius is therefore strictly less than one. For trivial $\rho$ the multiplier is $\cos(\pi j/3)$, of unit modulus only for $j=0,3$. Density of matrix coefficients gives weak convergence, along each parity subsequence, to uniform $C_6$ parity-coset measure times Haar $SO(3)$. The signed identity condition is $S_N=0\bmod6$, with positive limiting mass $1/3$ for even $N$. Its conditional intrinsic frame law converges to Haar. In particular for every registered unit tangent $e$, the conditional expectation of $\|H_Ne-e\|^2$ tends to 2. This uses intrinsic transport, with the signed gate factors as a separate normal-frame observable.

`IMPORT` Under the frozen RH relative full-word estimate [@thm-ou-ch03-imported-rh], at depth $D=3N$ each complete word has probability $64^{-D}(1+e)$ with $|e|\le C2^D/\log T$ for sufficiently large $\log T/2^D$. Conditioning on the selected finite word class or its signed-identity subfamily gives TV error at most $\eta/(1-\eta)$ relative to the ideal uniform law, where $\eta=C8^N/\log T<1$. These conditions retain the same positive ordinate for the six clocks and all dyadic depths. Thus the same Haar limits for intrinsic observables hold when $N\to\infty$ and $\log T/8^N\to\infty$. The finite intrinsic laws are atomic and the limiting statement is weak convergence.

### Hidden holonomy with fixed native address counts {#ou-fixed-address-count-holonomy}

Use the reflected loops $W=(13,455,330)$ and $W'=(15015,429,10)$ at the strictly acute matching point $u_*$. The two blocks $WW'$ and $W'W$ have the same clock records, the same multiset of all six addresses, and signed identity return. Each elementary loop returns to the same spatial base point. The scalar clock equality is the pointwise equality under the reflected ultrastatic schedules above. Every history built from $N$ of these two blocks therefore has identical scalar records, address counts and signed return at all block boundaries. Its intrinsic frame can nevertheless tend in distribution to Haar measure on $SO(3)$.

To verify the intrinsic part, let $R$ and $R'=JRJ^{-1}$ be the two loop transports in the common registered tangent space. The spatial reflection $J$ fixes the base point and reverses tangent orientation. Thus for the oriented unit axis $a=U/\|U\|$ of $R$, the axis of the reflected rotation with the same signed angle is $-Ja$. The positive-scalar Spin product for $RR'$ has scalar coordinate
$$
 g=1-\sin^2(\theta/2)(1-a\cdot Ja).
$$
In the displayed axis $U$, the two components changed by $J$ are $\pm(w-x)^2$. Put $F=4(w+x)^2(w^2+x^2)$ and $E=2(w-x)^4$. We have $a\cdot Ja=(F-E)/(F+E)$. On the entire preparation interval $w>x>w/2>0$, so $0<E<F/32$. Hence $31/33<a\cdot Ja<1$. Since $0<\theta<\pi/3$, it follows that $65/66<g<1$. In particular $RR'$ and $R'R$ have positive principal angle below $\pi/3$, and any finite order is greater than six.

The two product axes are distinct. They are conjugate by $R$. If their lines agreed, $R$ would preserve the axis line of $RR'$ and that line would be the axis of $R$, since $\theta$ is neither zero nor a half-turn. Then $R$ would commute with $RR'$ and with $R'$, contradicting the distinct elementary axes. A proper closed subgroup of $SO(3)$ cannot contain two such distinct axes with rotation orders greater than six, by the circle-normalizer and finite rotation group classification. Thus the two block transports generate a dense subgroup.

In the ideal equally weighted block menu, the intrinsic law is the convolution power of the two point masses at the block transports. In every nontrivial irreducible unitary representation the mean of the two representation matrices has spectral radius less than one. A unit-modulus eigenvalue would force a common invariant line by equality in the norm triangle inequality, contrary to density and the absence of nontrivial one-dimensional representations of $SO(3)$. Therefore the frame law converges weakly to Haar. For any fixed registered unit tangent $e$, the mean squared displacement tends to $2$.

Under the imported RH word estimate, at depth $6N$ every complete address word differs from its ideal uniform weight by relative error at most $\eta=C64^N/\log T$. Conditioning to this menu changes its ideal law by at most $B(\eta)=\eta/(1+\sqrt{1-\eta^2})$ in total variation. The same Haar limit holds for $\log T/64^N\to\infty$. In particular the full additive address histogram, the signed identity and the matched scalar clock histories can coexist with arbitrarily dispersed registered intrinsic frames.

### The minimum ordered readout for the reflected blocks {#ou-fixed-address-count-ordered-readout}

Orient the registered tangent space and write the lifts of the two elementary rotations as $(a,b\,u)$ and $(a,-bJu)$, with $a=\cos(\theta/2)$ and $b=\sin(\theta/2)$. The two products have lifts $(g,t+z)$ and $(g,t-z)$, where $t=ab(u-Ju)$ and $z=-b^2u\times Ju$. In particular $t\perp z$. Put $T_0=\|t\|$ and $Z=\|z\|$, both positive. The two products share the principal angle and every continuous conjugacy-invariant readout.

#### Transport of calibrated rays

The difference of the two rotation matrices is
$$
 D=4(tz^{\mathsf T}+zt^{\mathsf T})+4g[z]_\times .
$$
In the oriented frame $e_1=t/T_0$, $e_2=z/Z$, $e_3=e_1\times e_2$, its matrix divided by $4Z$ has rows $(0,T_0,g)$, $(T_0,0,0)$ and $(-g,0,0)$. Hence a calibrated single scalar autocorrelation $e\cdot Re$ has sharp gap $4T_0Z$, attained at $(e_1\pm e_2)/\sqrt2$. A calibrated scalar transfer $f\cdot Re$ with separately chosen input and analyzer has sharp gap $4Z\sqrt{1-Z^2}$, attained at input $e_1$ and analyzer $(T_0e_2-ge_3)/\sqrt{1-Z^2}$. The same input maximizes the distance of the two transported vectors. The line of $e_1$ is the reflection-odd tangent line, spanned by $(0,1,0,-1)$ in the original ambient coordinates. Since the two candidate sets of bounded-error readings are intervals, the exact common-report radius for either scalar experiment is half its gap.

#### A common unknown registration

Let both products be conjugated by the same unknown $Q\in SO(3)$. The half-turn $H$ about $t$ interchanges their lifts and hence exchanges the products. For any collection of $k$ continuous scalar observations of a rotation, the vector of differences $F(Q)$ therefore obeys $F(QH)=-F(Q)$. If two such differences were nowhere jointly zero, $F/\|F\|$ would be an odd map from $SO(3)$ to $S^1$ for this involution. It would admit a continuous real argument because $\pi_1(SO(3))$ is finite and $\pi_1(S^1)=\mathbb Z$. The argument change under $Q\mapsto QH$ would be a constant odd multiple of $\pi$ by connectedness. Applying the half-turn twice gives a contradiction. This excludes any one or two continuous scalar observations. Three fixed cross-ray entries $(R_{23},R_{31},R_{12})$ suffice. After division by $4Z$ the selected skew entries have Euclidean norm $g$, and the selected symmetric entries have norm at most $T_0$ because each off-diagonal entry occurs twice in the Frobenius sum. Here $g>65/66$ and $T_0<1/\sqrt{33}$ from the axis bound. The gap is thus at least $4Z(g-T_0)$ in the three-coordinate norm.

If each scalar must use the same input and analyzer ray, four rays are necessary and sufficient. Only the symmetric part of $D$ contributes. Once normalized by $4T_0 Z$, its conjugates are exactly the real symmetric matrices with eigenvalues $1,-1,0$. Three rays give a kernel of dimension at least two on the five-dimensional space of traceless symmetric matrices. On a circle in that kernel the determinant changes sign at antipodal points, so it vanishes at some nonzero matrix. Every nonzero traceless symmetric matrix with determinant zero is proportional to one of the normalized differences. Four rays can instead be taken at angles $0,\pi/2,\pi,\pi/4$ on $e(\phi)=(\sqrt{2/3}\cos\phi,\sqrt{2/3}\sin\phi,1/\sqrt3)$. Their common traceless kernel consists of the multiples of $\operatorname{diag}(1,1,-2)$ by direct substitution. Every nonzero member of this kernel is invertible, so the four rays separate every common registration.

#### Inversion-odd prime traces

In the registered Spin measurement, the inversion-odd trace at positive zero $j$ is $2g\,b_j\cdot(t\pm z)$, with the native rows $b_j$ from the existing prime-phase certificate. Its difference between the products is $4g\,b_j\cdot z$. One calibrated positive zero already separates. Align $z$ with the second coordinate and take the first row, which is $\pm(0,1,0)$. The paired odd gap is then $4gZ$.

With common unknown registration, let $P_N=\{x\in\mathbb R^3:|b_j\cdot x|\le1,\ 1\le j\le N\}$ and let $K_N$ be its maximum squared Euclidean norm, infinite for an unbounded set. The sharp guaranteed odd gap in the maximum norm is $4gZ/\sqrt{K_N}$ and the common-report radius is half this value. This follows by aligning $z/Z$ with a farthest radius of $P_N$. The first four rows span only a plane, while the fifth adds a nonzero third component. At index five the constraints are $|x|,|y|,|x+y|,|z-x-y|\le1$. The planar hexagon for $(x,y)$ has vertices $(1,0),(1,-1),(0,-1),(-1,0),(-1,1),(0,1)$. Putting $z=x+y\pm1$ at those vertices gives $K_5=5$. Subsequent values follow by intersecting triples of signed row planes and testing the resulting vertices. The exact prefix values are
$$
\begin{array}{c|rrrrrrr}
N &1\text{--}4&5\text{--}6&7\text{--}12&13\text{--}17&18&19\text{--}141&142\text{ onward}\\
K_N&\infty&5&3&9/4&3/2&1&1/2 .
\end{array}
$$
The replay uses interval arithmetic for the actual zero rows and rational arithmetic for all vertices. It checks the last value against the full finite gate family. The first five zeros are therefore the shortest guaranteed prefix in this common-registration model. Three selected rows, at indices one, two and five, already give the required rank. These traces are applied to the carried intrinsic Spin frame. The signed word returns in both blocks are the identity.

#### Active ambient references in the original frame

The [ambient squared-trace protocol](appendix-a-native-frame-return-tests.md#ou-native-bilateral-squared-trace) separates the blocks even with the original registration. Extend the chronological intrinsic transports of $WW'$ and $W'W$ by the identity on the radial line and call the resulting matrices $T_1,T_2$. Apply an active native gate $G_i$ to that carried frame and read $\operatorname{tr}(G_i T_j)$ or its normalized square. Put $\tau=w/x$, $N=\tau^2+3$ and
$$
 D_0=81(\tau^2+1)^2 N^4,\qquad C_0=9\tau^6+59\tau^4+16\tau^3+111\tau^2+16\tau+77 .
$$
The source preparation interval gives $1<\tau<9/8$. Multiplying the three ambient edge matrices in each loop gives
$$
 \operatorname{tr}(G_1 T_1)-\operatorname{tr}(G_1 T_2)
   =-32(\tau-1)^2(\tau+1)C_0/D_0 .
$$
Both traces are positive. The gate itself has trace one. In this bracket $w-x<w/9$ implies $E/F<1/13122$ in the preceding axis calculation, so $1-g<1/26244$ and $4\|T_j-I\|_{\rm op}=8\sqrt{1-g^2}<1$. Thus the squared trace also separates at the least native address, one.

If the reference must fix the base point, write its two sign triples as $l,r$ and put $v=(1,\tau,1)$. The fixing condition gives $(l-r)\cdot v=0$ and $l-r+(l+r)\times v=0$. The first condition forces equal middle signs and equal sums of the two outside signs, since a nonzero middle-sign difference would require $\tau$ to be an integer. Equal triples cannot solve the second condition. The outside signs must be switched and opposite, and substitution in the cross product forces the first and middle left signs to be opposite. This leaves addresses $26$ and $1155$. At the least based address $26$ the two traces are $(C_0+L_0)^2/D_0$ and $(C_0-L_0)^2/D_0$ with $L_0=8\tau(\tau-1)^2(\tau+1)>0$. Both ordinary and normalized squared readouts differ, as the exact matrix replay checks.

Reflection conjugation exchanges the addresses $1,30030$ and the addresses $26,1155$ while exchanging the carried frames. Keeping the address labels therefore doubles the separation in a complementary difference and makes it vanish in the complementary sum. These are active gate references on the intrinsic frame. The based gate contributes the reference action at the fixed point, while the associated constant spatial path has identity intrinsic transport.

## Independent return addresses and exact signed-tag selection

`CERT` Both addresses 10 and 330 send $C$ to $A$ in the strictly acute family, and each uses the same prescribed short normal arc. The four original words $(13,455,330),(13,455,10),(15015,429,10),(15015,429,330)$ have respective signed factors $(P^e,Q^e)$ for $e=1,2,-1,-2$. The two positive exponents use the same geometry $R$ and the two negative exponents use the same geometry $R'$. Each choice retains the actual length and log-clock schedules of the reflected construction.

Under the uniform four-word menu let $H=(\epsilon_i)_{i=1}^N$ be the full ordered geometry history. Conditional on $H$, the signed exponent has law $S=b(H)+\operatorname{Binomial}(N,1/2)$ with $b(H)=\sum_i\min(\epsilon_i,2\epsilon_i)$. If $a=\sqrt3/2$, Fourier inversion on $C_6$ gives the unshifted probability
$$
p_N(r)=\frac{1+2a^N\cos(\pi N/6-\pi r/3)+2(1/2)^N\cos(\pi N/3-2\pi r/3)}6.
$$
Taking the six absolute deviations from $1/6$ gives the exact distance to uniform, independent of the shift.
$$
\Delta_N=\begin{cases}\frac23(3/4)^{N/2}&N\text{ even},\\\frac12(3/4)^{(N-1)/2}+\frac13 2^{-N}&N\text{ odd}.\end{cases}
$$
Disintegration over $H$ gives the same joint TV distance to the product uniform history and uniform signed tag. For odd $N\ge3$, every history has exactly $(2^N-2)/6$ lifts to tag zero and the same count to tag three. Indeed the conditional tag mass at either of these tags is independent of $H$: shifts $b(H)=-2N+3p$ with $p$ the number of positive signs only change the parity of the first harmonic, which is zero at those tags after the odd shift. Thus every one of the eight histories at $N=3$ has a unique signed-identity lift. At depth one no exponent is zero modulo six, and at depth two the all-positive history cannot reach zero.

For $N\ge5$, any desired tag can be obtained while preserving the complete geometric history. Initially choose every magnitude as one, then consider the first five signs only. If they contain $p$ positive and $q$ negative signs, the possible corrections from changing magnitudes to two include all integers in $[-q,p]$. This interval of six consecutive integers contains a representative of every tag correction. Each correction uses at most five return substitutions. Taking one deterministic lift for each tag and each geometry gives an exact uniform product class of $6\cdot2^N$ distinct native words, or $2^N$ signed-identity words if only tag zero is selected. Five is sharp for the six-tag requirement since $N+1$ possible integer sums must cover six residues.

`ARGUED` For any selected nonempty set of equally weighted ideal words with per-word actual relative error at most $\eta<1$, the actual conditional TV error is at most
$$
B(\eta)=\frac{\eta}{1+\sqrt{1-\eta^2}}.
$$
Indeed if weights lie in $[1-\eta,1+\eta]=[l,h]$ with mean $m$, TV is $\mathbb E|W-m|/(2m)$. The chord inequality for the convex absolute value bounds it by $(l+h-m-lh/m)/(h-l)$, maximized at $m=\sqrt{lh}$. This universal estimate is sharp and independent of the selected class mass. In the frozen RH full-word estimate at depth $3N$, take $\eta=C8^N/\log T$. Every deterministic path or frame readout inherits the bound. The actual four-menu joint law is within $B(\eta)+\Delta_N$ of its independent uniform product, and the actual odd-$N$ signed-identity geometry law is within $B(\eta)$ of the exact ideal uniform history.

## Fixed rational intrinsic rotations at the exact real matching preparation

`CERT` Write $A=j r$ for $r=w-xi-xj+xk$. All letters in the following blocks have right factors in $\{Q,Q^{-1}\}$, commuting with $r$. Consequently every actual normal vertex is obtained by right-multiplying its reference vertex at $j$ by the same $r$. The exact words
$$
V=(13,13,13,13,2310),\qquad V'=(13,195,195,195,2310)
$$
have signed factors $(-1,-1)$ each, consecutive overlaps $1/2$, and identical scalar-height sequence $(x,b,e,x,b,x)$, where $b=(3x-w)/2$ and $e=(x-w)/2$. Even $N$ blocks yield signed identity. There are also six-letter words with signed identity in each individual block.
$$
W_6=(13,13,195,2310,231,2310),\qquad W'_6=(13,13,195,231,154,2310).
$$
Their shared height sequence is $(x,b,e,-w,e,b,x)$, and all consecutive overlaps are $1/2$. They differ in exactly one intermediate station. The local two-letter products $(2310,231)$ and $(231,154)$ have the same signed left factor $(1+i+j-k)/2$ and right factor $(-1+i+j-k)/2$, so the local operators agree on every quaternion.

On the whole matching bracket $0<x,b<1/2$, $-0.03<e<0$ and $0<w<0.53$. For every edge the full squared amplitude $4(a^2-ab+b^2)/3$ is below $1/2$. For positive heights use $1/3$, for a mixed pair with $e$ use $4(1/4+3/200+9/10000)/3$, and for the two negative heights $e,-w$ use $4(0.53^2+0.03^2)/3$. Thus the arcs are regular throughout the bracket. Each pair of corresponding actual edge lengths agrees, with the ultrastatic common-speed execution and scalar-height/overlap clock interpolation used above. The finite additive log increments are all $\log2$.

The ambient intrinsic edge-transport matrix is orthogonally equivariant. Right multiplication by $r$ therefore conjugates all actual transports to the corresponding rational reference transports in the tangent frame $(1,i,k)$ at $j$. For the five-letter pair these matrices are
$$
R_5=\frac1{27}\begin{pmatrix}25&2&10\\2&25&-10\\-10&10&23\end{pmatrix},\quad S_5=\frac1{27}\begin{pmatrix}25&10&-2\\-10&23&-10\\-2&10&25\end{pmatrix}.
$$
For the six-letter pair they are
$$
R_6=\frac1{729}\begin{pmatrix}473&-464&-304\\304&551&-368\\464&112&551\end{pmatrix},\quad S_6=\frac1{81}\begin{pmatrix}47&16&-64\\-16&79&8\\64&8&49\end{pmatrix}.
$$
The five-letter matrices have rotation cosine $23/27$ and relative cosine $623/729$. The six-letter matrices and their relative matrix have cosine $47/81$. For either pair write $R,S$, $K=R^{-1}S$ and $K'=R^{-1}KR$. Exact multiplication gives $RK\ne KR$. The rational relative cosines imply infinite order since twice the cosine of a finite-order rational cosine rotation must be an integer. Because $R$ is a rotation of angle strictly between zero and $\pi$, it cannot preserve the axis line of $K$ without commuting with $K$. Thus $K,K'$ generate rotation circles about distinct axes and their group closure is $SO(3)$. Their rational matrices give algebraic lifts to $SU(2)$, generating a dense subgroup. Bourgain–Gamburd gives a positive symmetric Dirichlet gap $\kappa$ for the four generators $K^{\pm1},K'^{\pm1}$. [Spectral gap theorem](https://arxiv.org/abs/1108.6264)

`ARGUED` For the original averaging operator $M=(T_R+T_S)/2$, with $T_g f(x)=f(g^{-1}x)$, the four summands of $M^2$ are $T_{R^2},T_{R^2K},T_{R^2K'},T_{R^2K'K}$. The squared-norm identity for an average of four unit vectors implies, on mean-zero functions of norm one,
$$
1-\|M^2f\|^2\ge\frac{\|T_K f-f\|^2+\|T_{K'} f-f\|^2}{16}\ge\kappa/4.
$$
Hence the nontrivial Fourier coefficients obey the uniform bound $\beta_N=(1-\kappa/4)^{\lfloor N/2\rfloor/2}$, at the exact real matching root and throughout its bracket by the same conjugation. One step is insufficient for strict operator contraction. A mean-zero function invariant under the circle of $K$ gives $M f=T_R f$, so the norm equals one. Each integer spin representation likewise contains a weight-zero vector. Two is therefore the least strict contraction time. The mean six-letter rotation has characteristic polynomial $(z-8/9)(z^2-(103/81)z+8/9)$, so its first-moment spectral radius is exactly $2\sqrt2/3$.

The uniform mean-zero gap makes the signed-identity intrinsic laws converge to Haar at every large $N$ for six letters and along even $N$ for five. In particular exponential Wasserstein convergence follows by smoothing a Lipschitz observable at heat time $\tau$, with error $O(\sqrt\tau+\beta_N\tau^{-3/4})$, optimized at $\tau=\beta_N^{4/5}$. For two balls of radius $\epsilon/2$ around identity and any target rotation, their Haar mass is comparable to $\epsilon^3$. Their correlation after $N$ steps is positive once $\beta_N$ is below that mass, yielding an $\epsilon$-approximation with $O(\log(1/\epsilon))$ blocks. Conversely $2^N$ words have covering volume at most $O(2^N\epsilon^3)$, so universal approximation needs $N\ge3\log_2(1/\epsilon)-O(1)$.

Prepending the fixed signed-identity six-letter acute prefix $(13,455,330,15015,429,10)$ includes the original exact direct-reference arrival at $C$. Its fixed intrinsic rotation only translates the subsequent Haar law. The full-word RH estimate has depth $5N$ or $6N$, with conditional error $B(C32^N/\log T)$ or $B(C64^N/\log T)$ respectively. A fixed prefix changes the relative constant by a factor $2^6$. The shared clock and signed records remain exact at each finite word, and the intrinsic contraction holds uniformly over its preparation bracket.

## Shortest signed-identity half-overlap loops in all 64 gates

`CERT` At the exact acute matching root $A=(x,x,w,x)$, retain all 64 original gates. The two four-letter words
$$
(105,2,154,15015),\qquad(105,2730,429,13)
$$
have signed factor pair $(1,1)$, and the same scalar-height sequence $(x,-(w+x)/2,-w,(x-w)/2,x)$. All consecutive overlaps equal $1/2$ and all three-dimensional inverse-Gauss arcs are regular. Their actual edge lengths, coordinate and proper times at common constant speed, and additive reset-log station records agree exactly.

The exact finite classification uses the 24 twice-scaled binary tetrahedral integer units, either one coordinate $\pm2$ or four coordinates $\pm1$. A signed product pair is one of 576 states. Its normal is $(w a+x b)/4$ with integer coefficient vectors $a,b$, obtained from the two prepared reference directions. With $t=w/x$ and the certified root enclosure, each half-overlap test reduces to an exact quadratic polynomial in $t$. Every nonzero test polynomial has strict sign on the root enclosure, by bounding its variation by the enclosure width times a derivative bound. Thus all 576 states have exactly 12 half-overlap outgoing transitions. Exact endpoint and interior scalar peak tests leave 5760 regular transitions. Distinct finite scalar-height forms at this root are also distinguished by the rational sign tests.

Enumerating closed signed-identity paths by backward reachability gives counts $0,10,0,280,624$ at lengths 1 through 5. Every two-edge path retraces its first short normal arc and has identity intrinsic transport. The asserted two four-letter paths therefore attain the shortest length for nontrivial frame differences at signed identity in the positive-half-overlap model.

Writing the normal numerator of state $i$ as $n_i(t)$ and $E=16(t^2+3)$, an edge has transport $I+K/E+2K^2/(3E^2)$ with $K=n_jn_i^t-n_in_j^t$. Symbolic matrix multiplication for the displayed four-letter words gives intrinsic cosines $47/81$ and
$$
\frac{47t^8+64t^7+764t^6+112t^5+3746t^4-1568t^3+7436t^2-2960t+4391}{81(t^2+3)^4}.
$$
The latter is enclosed by $0.5914998548067277141223993\pm3.20\times10^{-26}$. The commutator entry at ambient indices $(1,3)$, numbered from zero, is $0.5688312838131483824270496\pm6.20\times10^{-26}$. Consequently the rotations have distinct axes and the first has infinite order by its rational cosine. The angle of the second lies strictly between zero and $\pi$. The subgroup closure is $SO(3)$ by the circle normalizer criterion. Every nontrivial Fourier matrix of their independent fair-choice walk has spectral radius less than one by the unitary triangle-equality argument. Their first-moment spectral radius satisfies $0.862552<\rho<0.862553$, as certified by isolating the cubic intrinsic characteristic roots. Every block already has signed identity. By the frozen RH word estimate, the error after conditioning at depth $4N$ is $B(C16^N/\log T)$.

The six-letter construction above is minimal for a different explicit requirement, simultaneous orthogonal conjugacy on an open parameter interval to a fixed noncommuting pair with the same height schedule and exact signed identity. Necessarily the individual traces and relative trace are constant. Exact integer transport matrices over common scalar denominators at the two rational parameters $161/500$ and $163/500$ test this requirement for every regular-at-root path of lengths four and five. At length four 445 pairs pass all three trace equality tests and each commutes at the first parameter. At length five no pair passes. The six-letter constant pair attains this criterion. This finite obstruction concerns the simultaneous-conjugacy requirement.

## A normal right triangle with equal physical and logarithmic clocks

`CERT` For an unrestricted ambient mounting let $B,E,F$ be orthonormal, with scalar heights $b=-33/50$, $e=-9/40$, and $f\in[9/20,1/2]$. Such a mount exists since $b^2+e^2+f^2<1$. Set
$$
p=941/1000,\quad q=489/500,\quad A=pB+\sqrt{1-p^2}E,\quad C=qB+\sqrt{1-q^2}F.
$$
Then $A\cdot B=p$, $B\cdot C=q$, $A\cdot C=pq$, so the folded and direct additive reset-log readings agree exactly. The scalar heights are $a=bp+e\sqrt{1-p^2}$ and $c=bq+f\sqrt{1-q^2}$ at $A,C$. The $AB$ full squared height amplitude $b^2+e^2$ equals $0.486225<1/2$. The $BC$ height increases from $b$ and stays negative for $0\le f\le351/500$. For the direct arc the scalar height is positive sine interpolation of its two negative endpoint heights and increases pointwise with $f$. At $f=0$ its full amplitude is below $1/2$ by exact radical interval evaluation. Thus all three arcs are regular on the interval.

Define $D(f)=L(a,b;p)+L(b,c;q)-L(a,c;pq)$ using the actual metric speed above. Outward Arb quadrature gives $D(9/20)>9\cdot10^{-5}$ and $D(1/2)<-3\cdot10^{-5}$. Differentiating the fixed-angle speed with respect to the moving second endpoint gives $k'=\sqrt{1-q^2}/\sqrt{1-c_{\mathrm{edge}}^2}$, $P'=2kk'$, $H'=k'\sin t$ and $J'=k'\cos t$. Outward interval integration proves $-0.004<D'<-0.001$ throughout. Consequently there is a unique root on this interval enclosed by
$$
f_*=0.4847658679330427216753332\pm2.26\times10^{-26}.
$$
At this real mount the actual folded and direct lengths agree exactly, so both coordinate and proper time and the additive log reading at the common endpoint agree under the ultrastatic common-speed rule. This construction admits arbitrary orthonormal mounts.

For normal orthogonal unit outgoing tangents $E,F$ at height $b$, the actual inner product is $(\ell^2-\beta^2)ef/(1-b^2)$, where $\ell=1/\sqrt2$ and $\beta=1/\sqrt2-1/(2\sqrt{1-b^2})$ are the meridian and angular inverse-Gauss scales. Thus actual right join requires $ef=0$. At this particular equal-clock mount the outward actual angle is $167.7299841576429003482052^\circ\pm2.64\times10^{-23}$.

The intrinsic triangle rotation has cosine $(p+q)/(1+pq)=959500/960149$ by the exact adapted Gram transport product. It has infinite order and normalized tangent trace $2879149/2880447$. The scalar clocks agree at the common arrival while this relative intrinsic transport is nonidentity.

## The finite native obstruction away from global composition

`CERT` For arbitrary strict positive overlaps $p,q,d$ with $d=pq$, all non-global signed original native splices have actual folded-minus-direct gap greater than $1/50$ when the prescribed arcs are regular. The scalar-matching noncentral relative factors have two-dimensional rational coincidence plane $E$. As before use integer matrices $M_i=2G_i,M_k=2G_k$, $N=E^tE$, $B=M_iE,C=M_kE$. Write $n,a,b,c$ for the binary quadratics of $N,E^tB,B^tC,E^tC$. Then $p=a/(2n)$, $q=b/(4n)$, $d=c/(2n)$, and the homogeneous quartic condition is $4nc-ab=0$.

Exactly 12736 triples have identically zero quartic and in every one some overlap is constant 0, 1 or $-1/2$. The other 74816 triples use 224 nonzero primitive quartics. Factor them over the rationals, isolate every real projective root including infinity, and test strict overlap inequalities and the exact endpoint/interior height-peak criterion. For raw scalar height polynomials $h_a,h_b$ divided by $2\sqrt n$ and raw overlap polynomial $u$ divided by $4n$, the interior extremum is tested by $(4nh_b-uh_a)(4nh_a-uh_b)>0$. Its required full amplitude condition is
$$
2[4n(h_a^2+h_b^2)-2uh_ah_b]<16n^2-u^2.
$$
The exact algebraic sign tests give 18432 strict indexed projective candidates, of which 10560 are regular. Outward balls for their six metric data are enclosed in 66 covering boxes, using common sign and reversal symmetries. An approximate key only chooses a covering box, and every rigorous ball is unioned into that box. Complex-ball quadrature for every full box certifies folded-minus-direct gap $>0.02$. The smallest certified enclosure is $0.02324130021990045642903524211418868\pm1.87\times10^{-36}$.

The global case has 64 coincident-pair triples excluded by strict $p=p^2$, and 576 distinct two-sign-change triples. Independent cube conjugations reduce the latter to canonical diagonal conjugation with vertices $(w,x,y,z),(w,z,x,y),(w,y,-z,-x)$ and 24 fixed physical scalar projections. For an imaginary unit direction $v$ let $\alpha=1-v_xv_y-v_xv_z-v_yv_z$, $\beta=1+v_xv_y+v_xv_z-v_yv_z$ and $\gamma=1-v_xv_y+v_xv_z+v_yv_z$. The squared imaginary norm must be $s=(\alpha+\beta-\gamma)/(\alpha\beta)$, and the overlaps are $1-s\alpha,1-s\beta,1-s\gamma$. This is the remaining continuous domain for general native equality. Its length gap can approach zero at degenerating overlaps.

## Strict actual gap for simultaneous right joins on the waist

`ARGUED` Suppose a normal right join at $B$ lies on the reflection waist and is also actually right. Reversal permits the first normal tangent's scalar component to be zero. Then $A,B$ both lie on the waist. Write $\alpha=\arccos p$, $\beta=\arccos q$, $\gamma=\arccos(pq)$. If $C$ is on the waist too, the strict inequality follows from the angular triangle inequality and the waist radius $\rho_0=1/\sqrt2-1/2$.

Otherwise reflect the scalar sign to take the height of $C$ equal to $c>0$. An arc of normal angle $\phi$ from waist to height $c$ has squared amplitude $P=c^2/\sin^2\phi$ and monotonically increasing height. Its angular speed with respect to height is
$$
Q_P(h)=\frac{\sqrt{1-P}}{(1-h^2)\sqrt{P-h^2}}.
$$
With $\rho(h)=\sqrt{1-h^2}/\sqrt2-1/2$ its actual length is the integral of $\sqrt{1/[2(1-h^2)]+\rho(h)^2 Q_P(h)^2}$ on $[0,c]$. The direct angle $\gamma>\beta$ has smaller $P$ and larger angular speed. The pointwise length difference is bounded above by $\rho(h)$ times the angular-speed difference, so
$$
L(A,C)-L(B,C)\le \rho_0(\psi_2-\psi_1),\qquad
\cos\psi_1=q/\sqrt{1-c^2},\quad\cos\psi_2=p\cos\psi_1.
$$
Here $\psi_i$ are the normalized imaginary-direction distances, whose integrals equal the respective angular speeds. If $\psi_1>0$, the projected strict spherical right-triangle inequality gives $\psi_2-\psi_1<\alpha$; if $\psi_1=0$, the radial weight $\rho(h)<\rho_0$ for $h>0$ makes the length comparison strict. Hence $L(A,C)<L(A,B)+L(B,C)$ in every such prescribed regular waist join. Their additive normal-log readings remain exactly equal.

## Strict subadditivity in the logarithmic clock at a common scalar height

`ARGUED` Suppose all three normal vertices of a prescribed regular minor-arc triangle have scalar height $h$ and the strictly positive overlaps are $p,q,pq$ with $p,q<1$. Then the sum of the two folded actual arc lengths strictly exceeds the direct actual arc length for every such preparation. The claim holds for unequal as well as equal adjacent overlaps.

For two endpoints at height $h$, write the normal angle as $\phi$ and take
$$
a=\sin^2(\phi/2),\quad c=h^2,\quad K(a)=-\log(1-2a).
$$
For $0<\phi<\pi/2$, regularity means $c/(1-a)<1/2$. On the symmetric normal-angle interval $|t|\le\phi/2$ the height is $H=h\cos t/\sqrt{1-a}$. In the positive half put $\sin t=\sqrt a\,z$, $y=z^2$, $P=c/(1-a)$ and $r=1-P(1-ay)$, with $0\le z\le1$. Using the actual speed formula above, the radial and angular speed magnitudes in the new coordinate are
$$
R=\frac{|h|az}{\sqrt{2(1-ay)[1-c-a(1-cy)]}},\qquad
Q=f(r)\sqrt{1-P}\,\frac{\sqrt a}{\sqrt{1-ay}},\qquad
f(r)=\frac{\sqrt{r}/\sqrt 2-1/2}{r}.
$$
The actual length is $2\int_0^1\sqrt{R^2+Q^2}\,dz$. Wherever $R>0$,
$$
\frac{\partial}{\partial a}\log(R/a)
=\frac12\left(\frac y{1-ay}+\frac{1-cy}{1-c-a(1-cy)}\right)\le\frac1{1-a}.
$$
The bracketed expression as a function of $y\in[0,1]$ is convex. At $y=1$ its half equals $1/(1-a)$, and at $y=0$ its half is $1/[2(1-c-a)]\le1/(1-a)$ by regularity. Also $f(r)>0$ and $f_r=(1-\sqrt{r}/\sqrt2)/(2r^2)>0$. As $a$ increases at fixed $y$, the factors $f(r)$ and $\sqrt{1-P}$ are nonincreasing. Consequently
$$
\partial_a\log Q\le\frac1{2a}+\frac1{2(1-a)}.
$$
On the full regular acute interval $0<a<\min(1/2,1-2h^2)$,
$$
a(1-a)K'(a)=\sinh K(a)>K(a).
$$
Thus $R/K$ decreases strictly wherever $R>0$, with zero radial speed identically zero when $h=0$ or $z=0$, and $Q/K$ decreases strictly for every $z$. The pointwise normalized Euclidean norm and its integral strictly decrease. In terms of $F_h(K)=L(h,h;e^{-K})$, the ratio $F_h(K)/K$ is strictly decreasing on its entire regular acute domain. With $K_1=-\log p$, $K_2=-\log q$ and $K_d=K_1+K_2$, direct regularity includes the smaller angles. Therefore
$$
F_h(K_1)+F_h(K_2)>\frac{K_1+K_2}{K_d}F_h(K_d)=F_h(K_d).
$$
At common constant actual spatial speed the coordinate arrival times and proper durations differ strictly even though the additive reset-log readings agree. In particular the canonical scalar mount of the globally compositional native family satisfies this strict actual gap by preservation of the quaternion scalar coordinate under conjugation.

## Complete native obstruction for equal adjacent overlaps

`CERT` For the original 64 signed gates, suppose the two successive gates and the direct gate have the same signed endpoint, adjacent overlaps $0<p=q<1$, direct overlap $d=p^2$, and all three prescribed inverse-Gauss arcs are regular. Then $L(A,B)+L(B,C)>L(A,C)$. The finite non-global obstruction above covers every non-global composition. For the remaining 576 distinct globally compositional triples, use the canonical vertices
$$
A=(w,x,y,z),\quad B=(w,z,x,y),\quad C=(w,y,-z,-x).
$$
The 64 coincident-pair global compositions are impossible under strict $p=q=d=p^2$. The normalized physical scalar projections after undoing the independent cube mounts exhaust the 24 projective binary octahedral representatives: four coordinate axes, eight $(1,\pm1,\pm1,\pm1)/2$ and twelve $(e_i\pm e_j)/\sqrt2$, $i<j$. We may take $w\ge0$ by simultaneous reversal of the three normals, which preserves actual lengths. The exact difference between adjacent overlaps is $2x(y+z)$. Thus two compactified algebraic branches exhaust equal adjacent overlaps.

On the branch $y+z=0$, strict overlap excludes $y=0$. The ratio $t=x/y$ obeys $p=-2(t+1)/(t^2+3)$, so $t<-1$. Put $r_0=-1/t\in(0,1)$, $D=1+3r_0^2$ and $N=1-2r_0+5r_0^2$. The exhaustive coordinates are
$$
p=\frac{2r_0(1-r_0)}D,\quad
x=-\frac{\sigma\sqrt N}D,\quad
y=\frac{\sigma r_0\sqrt N}D,\quad
z=-y,\quad
w=\frac{\sqrt{r_0}\sqrt{2-r_0+4r_0^2-r_0^3}}D,
$$
where $\sigma=\pm1$. Substituting $r_0=u^2$ removes the endpoint square-root singularity on $0\le u\le1$. The exact range $0\le p\le1/3$ and the regular-arc bounds $1/2\le r\le1$, $0\le P\le1$ permit outward intervals to be intersected with these bounds. Starting with sixteen dyadic parameter intervals for each of the 48 sign/mount cases, the interval proof tests whole-cell regularity exclusion and encloses each speed on every normalized normal-angle bin. The maximum number of bins per edge is 512. Squared interval bounds use squared absolute lower and upper bounds even when a ball includes zero. Summing the resulting speed bounds with exact bin widths bounds the integrals, and recursive bisection resolves undecided cells. A positive cell has a strictly positive certified lower bound for the two folded lengths minus the direct length. With 96-bit Arb arithmetic the completed cover has 3028 positive cells, 596 excluded cells and zero unresolved cells. The smallest reported positive per-cell lower bound exceeds $5.35\cdot10^{-6}$.

On the branch $x=0$, unit norm and the overlap equations give
$$
w^2=\frac{p(1+p)}2,\quad
(y+z)^2=(1-p)(1+3p/2),\quad
(y-z)^2=(1-p)(1-p/2).
$$
Put $s=\sqrt{1-p}\in(0,1)$ and $(y,z)=s(Y,Z)$, where
$$
Y=\frac{\sigma\sqrt{1+3p/2}+\tau\sqrt{1-p/2}}2,\qquad
Z=\frac{\sigma\sqrt{1+3p/2}-\tau\sqrt{1-p/2}}2,\qquad \sigma,\tau=\pm1.
$$
The signs are independent, $Y^2+Z^2=1+p/2$ and $YZ=p/2$. For a unit-normalized mount $m$, the scalar heights are $a_i=m_0w+sU_i$ with $U_i$ linear combinations of $Y,Z$ determined by the three vertices. For any edge with heights $a,b=a+s\Delta$ and overlap $\chi=1-s^2k$, take $k=1$ on the two folded edges and $k=1+p$ on the direct edge. The normalized chord coordinate $v\in[0,1]$ has denominator $D_c$ given by $D_c^2=1-2s^2kv(1-v)$. Exact differentiation gives
$$
H=\frac{a+s\Delta v}{D_c},\qquad
\frac{H_v}s=\frac{\Delta}{D_c}+\frac{(a+s\Delta v)sk(1-2v)}{D_c^3},\qquad
\frac{\omega}s=\frac{\sqrt{k(2-s^2k)}}{D_c^2},
$$
where $\omega$ is the normal speed. The full height amplitude is $P=a^2+(\Delta+ask)^2/[k(2-s^2k)]$. Hence the actual speed $V_v$ in this chord coordinate obeys
$$
\frac{V_v}s=\sqrt{\frac{(H_v/s)^2}{2r}+f(r)^2(1-P)(\omega/s)^2},\qquad r=1-H^2.
$$
This expression resolves the common length scale $s$ as all normal arcs shrink.

For the near-cusp mounts $(e_0\pm e_i)/\sqrt2$ write the endpoints in the form $a=(w+su)/\sqrt2$ and $b=(w+su')/\sqrt2$. Since $w^2=(1-s^2)(2-s^2)/2$, the endpoint regularity test uses the exact identity
$$
\frac{1-2a^2}{s}=s(3/2-s^2/2-u^2)-2wu .
$$
A strictly negative upper bound for this bracket excludes the entire parameter cell for $s>0$. Put $U=u+(u'-u)v$. Rationalization gives the pointwise identities
$$
\frac{1-2H^2}s=\frac{s(3/2-s^2/2-2kv(1-v)-U^2)-2wU}{D_c^2},\qquad
\frac{f(r)}s=\frac{(1-2H^2)/s}{2r(\sqrt{2r}+1)} .
$$
When all three height profiles are certified strictly monotone with a common sign, their radial lengths $|\arcsin b-\arcsin a|/\sqrt2$ telescope exactly. Subtracting radial speed pointwise from actual speed then normalizing by $s^3$ gives the angular correction
$$
\frac{V_v-|H_v|/\sqrt{2r}}{s^3}
=\frac{(f(r)/s)^2(1-P)(\omega/s)^2}
{V_v/s+|H_v/s|/\sqrt{2r}} .
$$
The common-sign test is performed on every chord bin before using this formula, and the radial lower bound ensures a positive denominator. When the monotonicity certificate fails the normalized total speed bound is used, with further subdivision as necessary. This avoids cancellation of the exact common radial contribution in cells reaching $s=0$.

The full $[0,1]$ parameter interval is covered for each of all four sign pairs and all 24 mounts. Each bound concerns every regular point in the cell, with outward interval arithmetic, intersections with the exact regular radial and amplitude ranges, and adaptive subdivision. In 112-bit Arb arithmetic the completed cover has 3762 cells positive after normalization by $s$, 60 positive after normalization by $s^3$ and radial telescoping, and 872 regularity-excluded cells, with zero unresolved cells. The minimum reported per-cell lower bounds in the two positive modes exceed $2.09\cdot10^{-6}$ and $0.00617$, respectively. Positivity of the original length gap at every strictly acute required point follows since $s>0$. These normalized bounds also control cells adjacent to the degenerate endpoint, where the unnormalized gap can tend to zero.

The interval proofs were independently replayed in their entirety using `native-global-equal-leg-small-overlap.py` and `native-global-equal-leg-xzero.py`, both with successful exit status and the same counts. The independent analytic and symbolic audit also checked the common-height argument, both parameterizations, the interval rules for squared quantities and regularity exclusion, and the exact cancellation in the cubic mode. The proof is an analytic and outward-interval certificate independent of the frozen RH import. Its strict-gap restriction reduces the unresolved original-gate simultaneous actual/log equality question to global compositions with both unequal adjacent overlaps and unequal scalar heights.

## A certified neighborhood of the single-leg degeneration

`CERT` In the globally compositional family, use homogeneous imaginary coordinates $X=1$, $Y=1+\xi$, $Z=1+\zeta$. Put
$$
D=X^2+Y^2+Z^2,\quad A=D-XY-XZ-YZ,\quad B=D+XY+XZ-YZ,\quad C=D-XY+XZ+YZ,
$$
$$
N=A+B-C,\qquad \eta=N/A.
$$
The degeneration $A=0$ corresponds to the axis $X=Y=Z$. In this chart
$$
A=\xi^2-\xi\zeta+\zeta^2,\qquad B=A+2\xi+2\zeta+4,\qquad N=\xi^2-3\xi\zeta+\zeta^2-2\zeta.
$$
For $0<|\xi|\le1/1000$, $\eta\in[1/4,3/4]$, the smaller solution of $N=\eta A$ is
$$
\zeta=\xi^2 H_0,\qquad H_0=\frac{2(1-\eta)}{u+\sqrt{u^2-4(1-\eta)^2\xi^2}},\qquad u=2+(3-\eta)\xi.
$$
Indeed substitution yields $(1-\eta)\xi^2 H_0^2-uH_0+1-\eta=0$. The rationalized root extends smoothly through $\xi=0$. Let $s=|\xi|$, $\sigma=\operatorname{sgn}(\xi)$, $A_0=1-\xi H_0+(\xi H_0)^2$, $v=\sqrt{\eta/B}$, $w=\sqrt{1-\eta D/B}$, and $k=\eta A_0/B$. Throughout both signed rectangles the denominator and radicand in $H_0$ are strictly positive. Direct rational bounds give $0<H_0<2/5$, $3.998\le B<4.003$, $D<3.003$, $w^2>109/250$, and $3/50<k<1/5$.

The three unit normal vertices are $U=(w,vX,vY,vZ)$, $V=(w,vZ,vX,vY)$, $W=(w,vY,-vZ,-vX)$. Their overlaps are
$$
p=U\cdot V=1-s^2k,\qquad q=V\cdot W=1-\eta,\qquad d=U\cdot W=pq.
$$
The last identity follows from $d-pq=v^2(N-v^2AB)=0$. Thus the folded and direct arcs have exactly equal additive reset-log clocks. For any of the 24 normalized projective octahedral scalar mounts $m$, write $a=m\cdot U$, $b=m\cdot V$, $c=m\cdot W$. Whenever the first prescribed shortest normal arc is regular and the squared-height maxima on both other arcs are at most $9/20$, the length gap $G=L(a,b;p)+L(b,c;q)-L(a,c;pq)$ is strictly positive in this entire strip.

The short arc uses a normalized chord parameter $z\in[0,1]$. Its endpoint height difference admits the exact factorization
$$
\Delta=(b-a)/s=\sigma v\big((m_1-m_3)\xi H_0+m_3-m_2\big).
$$
Set $E=1-2s^2kz(1-z)$ and $n(z)=((1-z)U+zV)/\sqrt E$. For its scalar height $h=m\cdot n(z)$,
$$
h=\frac{a+s\Delta z}{\sqrt E},\quad \frac{h_z}{s}=\frac{\Delta}{\sqrt E}+\frac{(a+s\Delta z)sk(1-2z)}{E^{3/2}},\quad \frac{\|n_z\|}{s}=\frac{\sqrt{k(2-s^2k)}}{E}.
$$
The full squared-height amplitude is $P=a^2+(\Delta+ask)^2/[k(2-s^2k)]$. With $r=1-h^2$ and $f(r)=(\sqrt r/\sqrt2-1/2)/r$, the normalized actual speed is
$$
\frac{1}{s}\frac{dL}{dz}=\sqrt{\frac{(h_z/s)^2}{2r}+f(r)^2(1-P)\frac{k(2-s^2k)}{E^2}}.
$$
All these formulas extend continuously to the artificial boundary $s=0$. The physical regular short arc has $P\in[0,1]$ and $r\in(1/2,1]$, allowing the interval enclosures to be intersected with $[0,1]$ and $[1/2,1]$. The nonnegative function $f$ increases on $[1/2,1]$. Separate interval bounds on each nonnegative squared component therefore give a lower bound for $L(a,b;p)/s$ by outward integration.

The two long lengths are nearly equal near $s=0$. Their difference can be bounded directly by exact divided differences. Add and subtract $L(a,c;q)$ and apply the fundamental theorem of calculus to the first height along $[a,b]$ and the overlap along $[pq,q]$, using their oriented interpolations. For the partial derivatives with respect to the first height and overlap, this gives
$$
G/s\ge L(a,b;p)/s-|\Delta|\sup|L_a|-sqk\sup|L_{\gamma}|.
$$
Here $L_a$ is evaluated on the segment between $(a,c;q)$ and $(b,c;q)$, and $L_{\gamma}$ on the segment between $(a,c;pq)$ and $(a,c;q)$. For a general triple $(a,b;\gamma)$ set $\phi=\arccos\gamma$, $K=(b-a\gamma)/\sqrt{1-\gamma^2}$, $P=a^2+K^2$, and $t=\phi z$. The speed formula is $V^2=J^2/(2r)+f(r)^2(1-P)$ where $h=a\cos t+K\sin t$, $J=-a\sin t+K\cos t$. For the first-height derivative use $a'=1$, $K'=-\gamma/\sqrt{1-\gamma^2}$, $\phi'=0$. For the overlap derivative use $a'=0$, $K'=-a/\sqrt{1-\gamma^2}+K\gamma/(1-\gamma^2)$ and $\phi'=-1/\sqrt{1-\gamma^2}$. The remaining derivatives are the normalized-angle derivatives of the length functional used earlier in this appendix, including $t'=\phi'z$. Integrating $(\phi V)'$ gives the length derivative. On each virtual interpolation box every angle bin is checked for both $r>1/2$ and $V^2>0$, with no clipping of $P$. This certifies the real smooth length expression and justifies these derivative integrals and divided differences over the entire required interpolation.

The interval replay `native-global-one-leg-strip.py 1/1000` uses `native-global-equal-leg-xzero.py` for the physical short-arc enclosure. It starts with 768 exact rational boxes covering both $\sigma$ signs, all 24 mounts, and sixteen $\eta$ intervals of width $1/32$. A box is excluded only by a guaranteed first-arc regularity violation or a guaranteed violation of the stated long-arc height band. The latter uses a squared endpoint height or the interior-maximum test $(b-a\gamma)(a-b\gamma)>0$ together with $P>9/20$. Remaining boxes use the normalized speed and derivative bounds above. The Arb precision is 112 bits, with 128 to 512 equal integration bins in $z$. Any unresolved regularity of the virtual arcs or failure to certify the positive lower bound triggers exact rational subdivision. The cover terminates with 698 strictly positive leaves, 280 excluded leaves and zero unresolved leaves. The smallest reported lower-bound ball for $G/s$ is $0.0000136683500302142824430255515917\pm6.31\times10^{-35}$. An independent replay of the same source confirms these counts. Since $s>0$ in the strict domain, the gap is positive for every allowed point.

The same result holds on the reversed image of the strip at the other degenerating axis $X=-Y=-Z$. On the imaginary coordinates let $P_1(X,Y,Z)=(Z,X,Y)$, $Q_1(X,Y,Z)=(Y,-Z,-X)$ and $S(X,Y,Z)=(Z,-Y,X)$. Direct multiplication gives $P_1SQ_1=SP_1$ and $Q_1SQ_1=S$. The map $SQ_1:(X,Y,Z)\mapsto(-X,Z,Y)$ therefore sends the vertices to $SW,SV,SU$, with $S$ acting trivially on the scalar coordinate. Transforming the mount by the same proper cube rotation permutes the 24 projective choices, swaps $p,q$, reverses the respective heights and preserves the folded-minus-direct gap. This closes explicit finite neighborhoods of the single-leg degenerations with the stated overlap and height guards. The remaining global unequal-overlap domain requires further proof.

## Extending the single-leg strip to the full regular belt

`CERT` In the same smaller-root $A=0$ chart as above, let
$$
s=|\xi|,\qquad \zeta=\xi^2H_0,\qquad H_0=\frac{2q}{u+\sqrt{u^2-4q^2\xi^2}},\qquad u=2+(2+q)\xi.
$$
The guard is now $0<s\le1/20$ and $1/20\le q\le99/100$. Write $\eta=1-q$, $A_0=1-\xi H_0+(\xi H_0)^2$, $v=\sqrt{\eta/B}$, $w=\sqrt{1-\eta D/B}$, $k=\eta A_0/B$. As before the overlaps are $p=1-s^2k$, $q$, and $d=pq$. An additional independent outward interval check partitions the full guard into twenty equal rational $s$ bins and ninety-four rational $q$ bins of width $1/100$, for both signs of $\xi$. All 3760 boxes have strictly positive $u$, discriminant, $A_0$, $B$, $w^2$, $k$ and $p$. Thus the parameterization is real with strictly positive denominators, and $p<1$ for every $s>0$.

For every one of the 24 projective scalar mounts, whenever all three prescribed shortest normal arcs are regular, their actual length gap satisfies
$$
G=L(a,b;p)+L(b,c;q)-L(a,c;pq)>0.
$$
The proof permits the entire regular height range $h^2<1/2$ for each arc. The preliminary $9/20$ height bound in the preceding strip is no longer needed.

Let $\theta$ be normal angle, $h=h(\theta)$ the scalar height, $J=dh/d\theta$, $r=1-h^2$, $P=h^2+J^2$, and $f(r)=(\sqrt{r}/\sqrt2-1/2)/r$. The actual speed identity can be rewritten
$$
\begin{aligned}
V^2&=\frac{J^2}{2r}+f(r)^2(1-P)=\rho(r)^2+J^2g(r)^2,\\
\rho(r)&=\frac1{\sqrt2}-\frac1{2\sqrt r},\qquad
g(r)=\frac{\sqrt{\sqrt r/\sqrt2-1/4}}r.
\end{aligned}
$$
Indeed $1-P=r-J^2$, $r f(r)^2=\rho(r)^2$, and $1/(2r)-f(r)^2=g(r)^2$. Both components of the norm $\| (\rho(r),Jg(r))\|_2$ are smooth on the closed height belt $r\in[1/2,1]$, with
$$
\rho_r=\frac1{4r\sqrt r},\qquad
g_r=\frac1{4\sqrt2\sqrt r\sqrt{\sqrt r/\sqrt2-1/4}\,r}-\frac{\sqrt{\sqrt r/\sqrt2-1/4}}{r^2}.
$$
This expression also defines the length of virtual scalar-height profiles used in divided differences, and agrees with the actual length of the physical arcs. It remains valid for virtual profiles without a physical realization of $P$.

For overlap $\gamma$ and endpoint scalar heights $x,y$, the normalized chord scalar profile is
$$
h_\gamma(z)=\frac{(1-z)x+zy}{\sqrt{1-2(1-\gamma)z(1-z)}},\qquad 0\le z\le1.
$$
The absolute value decreases when the overlap increases with fixed endpoints. Therefore every virtual arc with heights $a,c$ and overlap $\gamma\in[d,q]$ stays in the regular belt if the direct arc does. At fixed overlap $q$, the scalar profile is affine in the first height, so interpolating that height from $a$ to $b$ also preserves the belt. These normalized chords trace the minor arcs. The same regularity holds when using the normal-angle parameter for integration.

The exact signed divided difference, with $\Delta=(b-a)/s$ as above, is
$$
\frac{G}{s}=\frac{L(a,b;p)}s+\Delta\int_0^1 \partial_xL(a+\lambda(b-a),c;q)\,d\lambda
+qsk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
For the long-arc derivatives put $\phi=\arccos\gamma$, $K=(y-x\gamma)/\sqrt{1-\gamma^2}$, $\theta=\phi z$, $h=x\cos\theta+K\sin\theta$, $J=-x\sin\theta+K\cos\theta$. Primes denote differentiation with respect to the first height or overlap at fixed integration coordinate $z$. For the height derivative $(x',K',\phi')=(1,-\gamma/\sqrt{1-\gamma^2},0)$. For the overlap derivative,
$$
(x',K',\phi')=\left(0,-\frac{x}{\sqrt{1-\gamma^2}}+\frac{K\gamma}{1-\gamma^2},-\frac1{\sqrt{1-\gamma^2}}\right).
$$
Thus $h'=x'\cos\theta+K'\sin\theta+J\phi'z$, $J'=-x'\sin\theta+K'\cos\theta-h\phi'z$, and $r'=-2hh'$. For $F=(\rho(r),Jg(r))$, the derivative of the integrand is $\phi'\|F\|_2+\phi (F\cdot F')/\|F\|_2$ wherever the norm is positive. At a possible zero the norm is absolutely continuous in the interpolation parameter and its derivative is bounded in absolute value almost everywhere by $\|F'\|_2$. The interval proof uses this same bound when an enclosing interval reaches zero. Since the virtual curves stay in the belt, intersecting their radial enclosures with $[1/2,1]$ preserves every qualifying parameter tuple.

For the short arc, the exact normalized chord speed of the preceding section gives a lower bound for $L(a,b;p)/s$ by outward integration. An additional quadratic estimate handles cells on which $\Delta$ is identically zero. Then $a=b$ and the short-arc midpoint scalar height is $a/D_m$, with $D_m=\sqrt{1-s^2k/2}$. Its radial excursion is at least $2|a|(1/D_m-1)$ in scalar height, and the actual radial speed is at least $|dh/dz|/\sqrt{2}$. Hence
$$
\frac{L(a,a;p)}{s^2}\ge\frac{|a|k}{\sqrt2D_m(1+D_m)},\qquad
\frac G{s^2}\ge\frac{|a|k}{\sqrt2D_m(1+D_m)}+qk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
The quadratic bound retains strictness at the limiting short-arc cusp. Its normalization by $s^2$ and the primary normalization by $s$ are both valid for the strict interval $s>0$.

The certificate uses the earlier normalized short-arc enclosure and the new signed long-arc derivative bounds. It traverses both signs and all 23 noncanonical projective mounts. The omitted scalar coordinate mount $e_0$ is covered by the analytic common-height theorem. For each sign and mount the initial 32 exact rational $q$ subintervals cover the full guard in that replay. Rational bisections subdivide unresolved cells in $s$ or $q$, and every terminal leaf either certifies a strictly positive lower bound or excludes the entire cell by regularity. The exclusion predicates use an endpoint outside the belt, an interior scalar-height extremum above the allowed height, or an interval radial enclosure incompatible with the belt. The integration enclosures use 64 to 512 normalized bins and outward Arb arithmetic at 112 bits.

Independent replays of `native-global-one-leg-full-belt.py 1/20 1/20 19/20` and `native-global-one-leg-full-belt.py 1/20 19/20 99/100` both exited successfully. The first gave 3924 positive and 532 excluded cells, and the second gave 2475 positive and 320 excluded cells. Both had zero unresolved cells. Their common boundary at $q=19/20$ gives complete coverage of $q\in[1/20,99/100]$. The independent review also verified the parameterization, the speed identity and its derivative algebra, the virtual regularity argument, the quadratic radial estimate, and the short-arc regularity exclusions. This proves the strict gap on the stated guard.

The exact path reversal $(X,Y,Z)\mapsto(-X,Z,Y)$ transports the opposite $B=0$ axis chart to the same proof. The proper signed permutation $(X,Y,Z)\mapsto(Z,-Y,X)$ reverses the order of the canonical vertices and permutes the 24 projective scalar mounts. Their scalar-height profiles and actual lengths are preserved, with $p,q$ interchanged. The same full-belt result therefore holds for the reversed single-leg strip.

## Simultaneous short-leg degeneration for every leg ratio

`CERT` In the smaller-root chart at $A=0$, take $X=1$, $Y=1+\xi$, $Z=1+\zeta$ and put $s=|\xi|$, $\sigma=\operatorname{sgn}(\xi)$, $t=\sqrt{1-q}$. Define
$$
q=1-t^2,\qquad u_0=2+(3-t^2)\xi,\qquad H_0=\frac{2q}{u_0+\sqrt{u_0^2-4q^2\xi^2}},\qquad \zeta=s^2H_0,
$$
$$
A_0=1-\xi H_0+(\xi H_0)^2,\quad B=s^2A_0+2\xi+2\zeta+4,\quad D=1+(1+\xi)^2+(1+\zeta)^2,
$$
$$
Z_0=\sqrt B,\qquad \kappa=A_0/B,\qquad w=\sqrt{1-t^2D/B}.
$$
The quadratic identity $q\xi^2H_0^2-u_0H_0+q=0$ gives $N=t^2 A$ with $A=s^2A_0$. The unit vertices $U,V,W$ have scalar coordinate $w$ and imaginary coordinates $(t/Z_0)(X,Y,Z)$, $(t/Z_0)(Z,X,Y)$ and $(t/Z_0)(Y,-Z,-X)$ respectively. Their overlaps are $p=1-t^2s^2\kappa$, $q=1-t^2$ and $d=pq$. For a normalized projective octahedral scalar mount $m$, put $a=m\cdot U$, $b=m\cdot V$, $c=m\cdot W$ and $G=L(a,b;p)+L(b,c;q)-L(a,c;d)$. Every strictly acute regular configuration in this chart with
$$
0<s\le1/20,\qquad 0<t\le1/10
$$
has $G>0$ for all 24 mounts. Both signs of $\xi$ are included, and $s/t$ may be arbitrarily small or large.

There are 17 normalized projective mounts with scalar coordinate $m_0=0$ or $1/2$, six mounts $(e_0\pm e_i)/\sqrt2$ for $i=1,2,3$, and the scalar coordinate mount $e_0$. The last mount violates regularity since $w>1/\sqrt2$ over the rectangle. For any cusp mount, write an endpoint height as $(w+t v)/\sqrt2$ with $v$ its signed imaginary projection divided by $Z_0$. Then
$$
1-2h^2=t\big[tD/B-2wv-tv^2\big].
$$
For each positive coordinate orientation use the endpoint $U$. For negative orientations in coordinates 2 and 3 use $W$, whose corresponding signed projections are $(1+\zeta)/Z_0$ and $1/Z_0$. The interval replay certifies that the bracket is strictly negative on the whole rectangle for these five cusp mounts. Together with $e_0$ this excludes twelve mount/sign pairs for $t>0$. The remaining cusp mount is $(e_0-e_1)/\sqrt2$.

For every normal chord with overlap $1-t^2k$, first endpoint height $a_0$, last endpoint height $c_0$, and normalized chord parameter $z\in[0,1]$, write
$$
E=1-2t^2kz(1-z),\quad n=a_0+(c_0-a_0)z,\quad h=n/\sqrt E,
$$
$$
h_z=\frac{c_0-a_0}{\sqrt E}+\frac{nt^2k(1-2z)}{E^{3/2}},\qquad \omega=\frac{t\sqrt{k(2-t^2k)}}E.
$$
Here $\omega$ is normal speed and $r=1-h^2$. The full height amplitude is $P=h^2+(h_z/\omega)^2$. With $f(r)=(\sqrt r/\sqrt2-1/2)/r$, the actual speed $V_z$ has the exact expression
$$
V_z^2=\frac{h_z^2}{2r}+f(r)^2(1-P)\omega^2=\rho(r)^2\omega^2+g(r)^2 h_z^2,
$$
$$
\rho(r)=1/\sqrt2-1/(2\sqrt r),\qquad g(r)=\frac{\sqrt{\sqrt r/\sqrt2-1/4}}r.
$$
The latter expression provides the real length functional for virtual height and overlap interpolations whenever $r>1/2$, including virtual data where the amplitude bound has yet to be used. Its derivatives use $\rho_r=1/(4r\sqrt r)$ and, writing $J_0=\sqrt{\sqrt r/\sqrt2-1/4}$, $g_r=1/(4\sqrt2\sqrt r J_0 r)-J_0/r^2$.

In the 17 mounts with $m_0=0$ or $1/2$, write $b-a=ts\Delta$ and $c-a=t\delta$, where
$$
\Delta=\frac{\sigma(m_3-m_2)+(m_1-m_3)sH_0}{Z_0},\qquad
\delta=\frac{m_1\xi-m_2(2+\xi+\zeta)-m_3(2+\zeta)}{Z_0}.
$$
The short arc has $k=s^2\kappa$, so its normalized speed $V_z/(ts)$ is the norm of
$$
\left(\rho(r)\frac{\sqrt{\kappa(2-t^2s^2\kappa)}}E,
 g(r)\left[\frac\Delta{\sqrt E}+\frac{(a+ts\Delta z)ts\kappa(1-2z)}{E^{3/2}}\right]\right).
$$
For the long and direct lengths interpolate with $\lambda\in[0,1]$ from the direct arc to the second folded arc. The first height is $a_\lambda=a+\lambda ts\Delta$, the terminal height is $c$, and
$$
k_\lambda=1+(1-\lambda)qs^2\kappa,\qquad \delta_\lambda=(c-a_\lambda)/t=\delta-\lambda s\Delta.
$$
Use the normalized long speed $V_z/t$ and the differential operator $\dot{F}=s^{-1}\partial_\lambda F$. The required factors are $\dot a_\lambda=t\Delta$, $\dot\delta_\lambda=-\Delta$, $\dot k_\lambda=-qs\kappa$. Thus for $n=a_\lambda+t\delta_\lambda z$ and $E=1-2t^2k_\lambda z(1-z)$ one has
$$
\dot n=t\Delta(1-z),\qquad \dot E=-2t^2\dot k_\lambda z(1-z),\qquad
\dot h=\dot n/\sqrt E-h\dot E/(2E),\qquad \dot r=-2h\dot h.
$$
Writing $M=k_\lambda(2-t^2k_\lambda)$, the normalized normal speed and scalar derivative are $\omega/t=\sqrt M/E$ and $h_z/t=\delta_\lambda/\sqrt E+ntk_\lambda(1-2z)/E^{3/2}$. The derivative of the former is $(1-t^2k_\lambda)\dot k_\lambda/(\sqrt M E)-(\omega/t)\dot E/E$. The derivative of the latter is
$$
\frac{\dot\delta_\lambda}{\sqrt E}-\frac{\delta_\lambda\dot E}{2E^{3/2}}
+\frac{t(\dot n k_\lambda+n\dot k_\lambda)(1-2z)}{E^{3/2}}
-\frac{3ntk_\lambda(1-2z)\dot E}{2E^{5/2}}.
$$
For any differentiable component pair $(x_1,x_2)$ with positive norm, its norm derivative is $(x_1\dot x_1+x_2\dot x_2)/\sqrt{x_1^2+x_2^2}$. Applying this to the two normalized long-speed components gives an outward bound on
$$
\frac{G}{ts}=\int_0^1\frac{V_{z,\mathrm{short}}}{ts}\,dz+\int_0^1\int_0^1\dot{(V_{z,\lambda}/t)}\,dz\,d\lambda.
$$
The interval tests certify $r>1/2$ and positive normalized long speed on the entire virtual interpolation, so the displayed differentiated integrals are justified. Every expression extends continuously to the auxiliary parameter boundary $s=t=0$.

For the remaining cusp mount the three heights are $(w-tU_i)/\sqrt2$ with $U_1=1/Z_0$, $U_2=(1+\zeta)/Z_0$, $U_3=(1+\xi)/Z_0$. For a chord let $U_\lambda(z)$ be the linear interpolation of its raw endpoint projections. On the short arc this is $(1+s^2H_0 z)/Z_0$ and on the virtual long arc this is $(1+(1-z)\lambda s^2H_0+z\sigma s)/Z_0$. Using $h=(w-tU_\lambda)/\sqrt{2E}$ gives the exact formulas
$$
1-2h^2=tQ,\qquad Q=\frac{2wU_\lambda+t(D/B-U_\lambda^2-2kz(1-z))}{E},\qquad r=(1+tQ)/2,
$$
$$
T=\sqrt{1+tQ},\qquad \frac{\rho(r)}t=\frac Q{\sqrt2 T(1+T)},\qquad \frac{f(r)}t=\frac Q{2r(1+T)}.
$$
All virtual height profiles in both cusp charts below remain inside the regular belt. To see this directly, over $s\le1/10$, $t\le1/10$ one has $u_0\ge1.7$ and $u_0^2-4q^2\xi^2\ge2.85$. These imply $0<H_0<1$, $3.8\le B<4.3$, $D<3.3$ and $w>.995$. The linear projections satisfy $.43<U_\lambda<.57$. Also $.9\le A_0\le1.11$, $0\le k\le1.003$ and $E>.994$. Consequently the numerator of $Q$ exceeds $2(.995)(.43)-.1(.57^2+.5015)>0$. This covers the strict domains of both cusp charts and their continuous boundary limits. It proves $Q>0$, $r\ge1/2$, the needed positivity of $E$, and excludes any singularity in $T$, $g$ or their derivatives.

For $0<R=s/t\le4$ use $s=tR$ and $0<t\le1/10$ with $s\le1/20$. The short normal speed divided by $ts$ remains $\sqrt{\kappa(2-t^2s^2\kappa)}/E$. The scalar derivative divided by $t^2s$ is
$$
-\frac{RH_0}{\sqrt2 Z_0\sqrt E}+\frac{(w-tU_\lambda)s\kappa(1-2z)}{\sqrt2 E^{3/2}}.
$$
Together with $\rho/t$ these give the two short-speed components normalized by $t^2s$. On the virtual long arc take $k=k_\lambda$ as above and
$$
\alpha=\frac{-\sigma R+\lambda sRH_0}{\sqrt2 Z_0},\qquad
h_z/t^2=\alpha/\sqrt E+\frac{(w-tU_\lambda)k_\lambda(1-2z)}{\sqrt2 E^{3/2}}.
$$
Use $\omega/t=\sqrt{k_\lambda(2-t^2k_\lambda)}/E$ and components $(\rho/t)(\omega/t)$, $g(r)(h_z/t^2)$ for $V_z/t^2$. The differentiated factors are
$$
\dot U_\lambda=(1-z)sH_0/Z_0,\qquad \dot\alpha=RH_0/(\sqrt2 Z_0),\qquad \dot k_\lambda=-qs\kappa,
$$
$$
\dot Q=\frac{(2w-2tU_\lambda)\dot U_\lambda-2t\dot k_\lambda z(1-z)}E-Q\dot E/E,
\quad \dot r=t\dot Q/2,\quad \dot{(\rho/t)}=\dot Q/(2\sqrt2 T^3).
$$
Ordinary product and norm differentiation therefore gives the mean long difference divided by $t^2s$, with no small denominator in $s$ or $t$. The positive long norm is checked on each bin. The interval comparison is the preceding double-integral identity with normalization $t^2s$ in place of $ts$. It proves positivity of $G/(t^2s)$ throughout this chart.

For the complementary chart put $u=t/s\le1/4$, $t=su$. On the short chord $h_z/(ts^2)$ is
$$
-\frac{H_0}{\sqrt2 Z_0\sqrt E}+\frac{(w-tU_\lambda)t\kappa(1-2z)}{\sqrt2 E^{3/2}}.
$$
On the long interpolation use $\alpha=(-\sigma+\lambda sH_0)/(\sqrt2 Z_0)$ and
$$
h_z/(ts)=\alpha/\sqrt E+\frac{(w-tU_\lambda)u k_\lambda(1-2z)}{\sqrt2 E^{3/2}}.
$$
The interval certificate verifies that the first expression is strictly negative and the second has strict sign $-\sigma$ on every chord bin. The radial meridional length is $|\arcsin h_{\mathrm{end}}-\arcsin h_{\mathrm{start}}|/\sqrt2$. For $\sigma=+1$ these contributions telescope in $G$. For $\sigma=-1$ the first leg decreases and the next increases, with $b<a<c$. The excess radial length is $\sqrt2(\arcsin a-\arcsin b)\ge\sqrt2(a-b)=ts^2H_0/Z_0$.

Compare the remaining angular corrections after exact rationalization. On each arc write $R_{\mathrm{rad}}=|h_z|/\sqrt{2r}$ and
$$
V_z-R_{\mathrm{rad}}=\frac{f(r)^2(1-P)\omega^2}{V_z+R_{\mathrm{rad}}}.
$$
On the short arc define $R_0=R_{\mathrm{rad}}/(ts^2)$ and $B_0=(f/t)^2(1-P)(\omega/(ts))^2$. Its angular correction divided by $t^3$ then equals
$$
\mathcal C=\frac{B_0}{\sqrt{R_0^2+u^2B_0}+R_0}.
$$
Here the amplitude is $P=a^2+\beta^2/[\kappa(2-t^2s^2\kappa)]$ where $\beta=-sH_0/(\sqrt2 Z_0)+ats\kappa$. For the long interpolation define $R_0=R_{\mathrm{rad}}/(ts)$, $B_0=(f/t)^2(1-P)(\omega/t)^2$. Its correction divided by $t^3$ is $\mathcal C/s$. The amplitude uses $M=k_\lambda(2-t^2k_\lambda)$, $\beta=s\alpha+a_\lambda t k_\lambda$ and $P=a_\lambda^2+\beta^2/M$, where $a_\lambda=(w-t(1+\lambda s^2H_0)/Z_0)/\sqrt2$. The two long corrections differ by the integral of $\dot{\mathcal C}$. In fact $\dot\alpha=H_0/(\sqrt2 Z_0)$, $\dot a_\lambda=-tsH_0/(\sqrt2 Z_0)$, $\dot M=2(1-t^2k_\lambda)\dot k_\lambda$, $\dot\beta=s\dot\alpha+t(\dot a_\lambda k_\lambda+a_\lambda\dot k_\lambda)$, and
$$
\dot P=2a_\lambda\dot a_\lambda+2\beta\dot\beta/M-\beta^2\dot M/M^2.
$$
With $V_0=\sqrt{R_0^2+u^2B_0}$ the derivative is
$$
\dot V_0=(R_0\dot R_0+u^2\dot B_0/2)/V_0,\qquad
\dot{\mathcal C}=\frac{\dot B_0-\mathcal C(\dot V_0+\dot R_0)}{V_0+R_0}.
$$
Writing $F_0=f/t$, $\Omega=\omega/t$, $D_0=h_z/(ts)$ for the long arc, one has
$$
\dot T=t\dot Q/(2T),\qquad \dot F_0=\frac{\dot Q}{2r(1+T)}-F_0\left(\frac{\dot r}r+\frac{\dot T}{1+T}\right),
$$
$$
\dot R_0=-\sigma(\dot D_0/T-D_0\dot T/T^2),\quad
\dot B_0=2F_0\dot F_0(1-P)\Omega^2-F_0^2\dot P\Omega^2+2F_0^2(1-P)\Omega\dot\Omega.
$$
Here $\dot D_0$ is obtained from the displayed interpolation derivative of $h_z/t$ by replacing its leading $\delta_\lambda$ with $\alpha$, and its curvature term $nt$ with $(w-tU_\lambda)u/\sqrt2$. The derivative of $\Omega$ is the same normalized normal-speed derivative as above. Strict signs of the chord derivatives, positive angular terms and $P<1$ on the virtual arcs are certified bin by bin. If $C_*$ denotes the sum of the short correction integral and the mean differentiated long correction integral, the normalized total gap equals $C_*$ for $\sigma=+1$ when divided by $t^3$. For $\sigma=-1$ it satisfies
$$
G/(ts^2)\ge H_0/Z_0+u^2 C_*.
$$
Both expressions are bounded strictly positively. This incorporates the radial excess even at the auxiliary limit $u=0$.

The three independently replayed certificates use 112-bit Arb arithmetic on exact rational parameter cells. They enclose the normalized speed and differentiated long-speed or angular-correction integrand on every chord bin, sum lower bounds with the exact bin weights, and bisect the parameter cells if positivity remains undecided. For the finite-ratio chart the respective $t$ slabs $[0,1/80]$, $[1/80,1/40]$, $[1/40,1/20]$ and $[1/20,1/10]$ use ratio caps $4,4,2,1$. These cover every required point because $R\le\min(4,1/(20t))$. The enclosing rectangles all satisfy $s=tR\le1/10$. They use 32 equal ratio intervals per slab and sign. Only a cell whose exact lower product $t_{\min}R_{\min}$ exceeds $1/20$ is excluded by the $s$ guard. The complementary chart starts with 32 equal intervals in $u$ per sign. When a single whole-interval bound in $\lambda$ is insufficient the certificate subdivides its mean into four equal intervals. The commands and complete positive-cell counts are

- `native-global-singular-noncusp.py 1/20 1/10` gives 34 positive leaves and excludes the 12 irregular mount/sign pairs described above.
- `native-global-singular-cusp-finite-ratio-wide.py` gives 273 positive leaves and 12 cells excluded by the $s$ guard.
- `native-global-singular-cusp-large-ratio.py 1/20 1/4` gives 64 positive leaves.

Every replay exits successfully with zero unresolved leaves. Since $s,t>0$, each of the normalizations has the same strict positivity implication for $G$. The conditions $s/t\le4$ and $t/s\le1/4$ cover all positive ratios. Thus every mount in the asserted rectangle is certified or irregular.

For the other singular axis, let $P_1(X,Y,Z)=(Z,X,Y)$, $Q_1(X,Y,Z)=(Y,-Z,-X)$ and $S(X,Y,Z)=(Z,-Y,X)$. Then $P_1SQ_1=SP_1$ and $Q_1SQ_1=S$, and $S$ is a proper cube rotation. Applying $SQ_1$ to the imaginary preparation reverses the order of the three vertices up to $S$, preserves the scalar coordinate, and exchanges $A$ with $B$ and $p$ with $q$. The 24 projective scalar mounts are invariant under $(m_0,\mathbf m)\mapsto(m_0,S\mathbf m)$, since they comprise all axes, half-coordinate sign vectors and equal-coordinate pairs modulo total sign. The actual speeds and regularity conditions depend on scalar heights and normal overlap, and reversal preserves the lengths. The same strict inequality therefore holds on the reversed image at $B=0$. The simultaneous-short-leg neighborhoods of both singular axes are covered without a restriction on the ratio of the two leg lengths.

## Joint single-leg degeneration with an orthogonal limiting long arc

`CERT` The smaller-root $A=0$ chart also covers the high-contrast corner $0<s\le1/20$, $0<q\le1/20$, where the short overlap $p=1-s^2k$ tends to one and the other overlap $q$ can tend to zero. Use $X=1$, $Y=1+\xi$, $Z=1+\zeta$, $\zeta=s^2H_0$, with $H_0$ as in the full-belt extension. The independent geometry check partitions this corner into twenty equal rational $s$ intervals and ten equal rational $q$ intervals for each sign of $\xi$. In all 400 boxes the discriminant and denominator in $H_0$, as well as $A_0$, $B$, $w^2$, $k$ and $p$, are strictly positive. For $s,q>0$, all three overlaps are strictly between zero and one and $d=pq$ holds exactly.

At the artificial boundary point $s=q=0$ the unit vertices become $U=V=(1,1,1,1)/2$ and $W=(1,1,-1,-1)/2$. For an unnormalized projective mount $m$, let $S_m=m_0+m_1+m_2+m_3$, $T_m=m_0+m_1-m_2-m_3$. The two long-arc endpoint heights at this point are $S_m/(2\|m\|)$ and $T_m/(2\|m\|)$. Their squared normal-height amplitude is
$$
P=\frac{S_m^2+T_m^2}{4\|m\|^2}.
$$
Among the 24 representatives, $P=1$ occurs for $(1,1,-1,-1)$, $(1,1,1,1)$, $(1,1,0,0)$ and $(0,0,1,1)$. The last is the unique opposite-height cusp among these four. The scalar coordinate mount $e_0$ is covered by the analytic common-height theorem. The other 22 mounts use a direct interval comparison, and the opposite-height cusp admits a quadratic radial estimate.

For the 22 mounts, the long virtual arcs remain in the regular belt by the same normalized-chord argument used in the full-belt extension. Their normal-angle physical speed can be expressed as the norm of the two components
$$
R=\frac J{\sqrt{2r}},\qquad A=f(r)\sqrt{1-P},\qquad f(r)=\frac{\sqrt r/\sqrt2-1/2}{r}.
$$
The derivative boxes are required to satisfy $P<1$. With primes denoting the relevant height or overlap derivative, the component derivatives are
$$
R'=\frac{J'-Jr'/(2r)}{\sqrt{2r}},\qquad A'=f_r r'\sqrt{1-P}-\frac{fP'}{2\sqrt{1-P}},\qquad f_r=\frac{1-\sqrt r/\sqrt2}{2r^2}.
$$
The normal-angle integration uses the Jacobian $\phi=\arccos\gamma$ and the same $h,J,r,P$ derivatives as before. At positive squared speed, the derivative of the norm is given by the dot-product quotient, and its absolute value is bounded almost everywhere by $\sqrt{R'^2+A'^2}$ even at zero speed. Interval enclosures intersect the quotient with this norm-derivative bound wherever the quotient is defined and use the bound alone otherwise. Since each virtual arc from a qualifying real tuple stays in the closed belt $r\in[1/2,1]$, radial clipping to that interval is valid. The signed comparison is exactly
$$
\frac Gs=\frac{L(a,b;p)}s+\Delta\int_0^1\partial_xL(a+\lambda(b-a),c;q)\,d\lambda+qsk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
The short arc uses the normalized chord enclosure, and subdivisions settle every interval on which the long derivative bounds remain too wide.

For the normalized opposite-height cusp mount $m=(0,0,1,1)/\sqrt2$ the three scalar heights are
$$
a=\frac{v(2+\xi+\zeta)}{\sqrt2},\qquad b=\frac{v(2+\xi)}{\sqrt2},\qquad c=-\frac{v(2+\zeta)}{\sqrt2}.
$$
Their short difference is quadratic, $b-a=s^2\delta$ with $\delta=-vH_0/\sqrt2$. In the normalized short chord the midpoint height is $h_m=(a+b)/(2D_m)$, $D_m=\sqrt{1-s^2k/2}$. Its total scalar-height variation is at least
$$
|h_m-a|+|h_m-b|\ge (a+b)(1/D_m-1).
$$
Indeed the sum of absolute deviations dominates $2h_m-a-b$. With the radial coefficient at least $1/\sqrt2$, rationalization of $1/D_m-1$ gives
$$
\frac{L(a,b;p)}{s^2}\ge\frac{(a+b)k}{2\sqrt2D_m(1+D_m)}.
$$
This argument holds even if one endpoint exceeds the midpoint height.

On this exceptional mount the long virtual arcs are evaluated using the analytic extension of the physical square-root radicand
$$
V^2=\frac{J^2}{2r}+f(r)^2(1-P).
$$
The interval proof verifies $r>0$ and $V^2>0$ throughout every virtual integration box. Consequently their continued lengths are differentiable even when the virtual amplitude passes through $P=1$. The exact radicand derivative is
$$
(V^2)'=\frac{JJ'}r-\frac{J^2r'}{2r^2}+2f f_r r'(1-P)-f^2P'.
$$
The continued length agrees with physical length on the actual prescribed arcs. The oriented long-arc divided differences and the radial estimate thus give
$$
\frac G{s^2}\ge\frac{(a+b)k}{2\sqrt2D_m(1+D_m)}+\delta\int_0^1\partial_xL(a+\lambda(b-a),c;q)\,d\lambda+qk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
All terms have continuous interval formulas at the boundary while the conclusion $G>0$ uses $s>0$.

An independent replay of `native-global-high-contrast-corner.py 1/20 1/20` gave 309 positive and 127 excluded leaves, with zero unresolved. Its smallest reported certified normalized lower bound is $7.124792235660103\cdot10^{-5}$. The independent replay of `native-global-opposite-cusp-corner.py 1/20 1/20` gave two positive leaves, one per sign and no unresolved leaves. Its smallest reported normalized lower bound is $0.03696747851203301548$. These complete all 24 mounts with the analytic coordinate case. The first certificate permits 128 through 512 integration bins and the second uses 64 through 256, with all enclosures computed by outward Arb arithmetic at 112 bits. Every subdivided cell is covered by exact rational child intervals. The independent review verified the parameter regularity, mount enumeration, virtual interpolation and derivative algebra, cusp midpoint estimate and both complete covers.

For every strict regular original preparation in this corner, $G>0$ rules out actual length equality under the identical additive log clocks. Path reversal transports the result to the opposite axis corner with $p,q$ exchanged. The high-contrast guard and the full-belt guard of the preceding section meet at $q=1/20$.

## Complete singular-axis neighborhoods

Combining the high-contrast, full-belt and simultaneous-short covers gives the strict inequality $G>0$ throughout the smaller-root chart $0<|\xi|\le1/20$ with every strict remaining overlap $0<q<1$ and all 24 mounts. The three closed overlap guards $[0,1/20]$, $[1/20,99/100]$ and $[99/100,1]$ meet at their stated endpoints, with strict preparations taken in the interior of $(0,1)$. Reversal gives the corresponding result at the other axis.

In each dominant-coordinate projective chart, $\max(|X|,|Y|,|Z|)=1$. If $0<A\le1/1250$, then

$$A=\tfrac12((X-Y)^2+(X-Z)^2+(Y-Z)^2)$$

implies that all pairwise differences have absolute value at most $1/25$. Thus $|X|\ge24/25$. A simultaneous imaginary sign reversal permits $X>0$ and normalization to $(1,1+\xi,1+\zeta)$, with $|\xi|,|\zeta|\le1/24$. The exact quadratic imposed by $N=(1-q)A$ is

$$q\zeta^2-[2+(2+q)\xi]\zeta+q\xi^2=0.$$

Its larger root exceeds $37/40$ for these guards, so the preparation belongs to the smaller-root chart. If $\xi=0$, that root is $\zeta=0$, yielding $A=0$ and excluding a strict preparation. Every regular strict preparation with this denominator guard is therefore covered. The exact path reversal exchanges $A,B$ and gives the same conclusion for $0<B\le1/1250$. The remaining global case can be restricted to dominant-coordinate points with both $A,B\ge1/1250$.

The denominator guard can be enlarged to $1/500$ by using the smaller-root equation. If $A\le1/500$, each pairwise difference is less than $8/125$, so $|X|\ge117/125$ and $|\xi|,|\zeta|\le8/117<7/100$. The larger quadratic root is at least $179/200$, whereas the smaller root has $\zeta=\xi^2H$ with $H<3/5$: the denominator of $H$ is greater than $179/100+178/100$. Therefore

$$A=X^2\xi^2(1-\xi H+\xi^2H^2)\ge(117/125)^2(479/500)\xi^2.$$

If $|\xi|>1/20$, the right side exceeds $6557031/3125000000>1/500$, a contradiction. Hence the smaller-root strip covers every strict regular preparation with $0<A\le1/500$, and reversal covers $0<B\le1/500$. The remaining denominator guard can be strengthened to $A,B\ge1/500$.

## Complete native global right-join certificate for moderate overlaps

`CERT` Every strictly regular configuration in the globally compositional native family with
$$
p,q\in[1/4,3/4],\qquad d=pq
$$
has positive folded-minus-direct actual length gap $G=L(a,b;p)+L(b,c;q)-L(a,c;pq)>0$ for all 24 projective scalar mounts. The certificate includes every real preparation satisfying these conditions and both endpoints of the overlap guards. In particular the actual-length equality cannot coincide with the additive logarithmic clock equality in this region.

### Exact projective coverage

The canonical imaginary coordinate maps are $P(X,Y,Z)=(Z,X,Y)$ and $Q(X,Y,Z)=(Y,-Z,-X)$. Write
$$
D=X^2+Y^2+Z^2,\quad A=D-XY-XZ-YZ,\quad B=D+XY+XZ-YZ,
$$
$$
C=D-XY+XZ+YZ,\qquad N=A+B-C.
$$
For the three unit vertices $(w,v)$, $(w,Pv)$ and $(w,Qv)$, put $v=\lambda(X,Y,Z)$. Their adjacent overlaps are $1-\lambda^2A,1-\lambda^2B$ and the direct overlap is $1-\lambda^2C$. The strict equation $d=pq$ gives
$$
\lambda^2=N/(AB),\qquad w^2=1-DN/(AB),\qquad p=1-N/B,\qquad q=1-N/A.
$$
A common antipodal change of all vertices permits $w\ge0$. Negating all three imaginary reference coordinates maps the mount $(m_0,\mathbf m)$ to $(m_0,-\mathbf m)$ modulo its overall sign. The mount set is invariant under this transformation, and overall scalar-height negation preserves the actual-speed formula. Consequently one of the three dominant-coordinate charts has its dominant coordinate $+1$ and the other two coordinates in $[-1,1]$.

The reversal uses $S(X,Y,Z)=(Z,-Y,X)$, a proper signed orthogonal permutation, and $T=SQ$, so that $T(X,Y,Z)=(-X,Z,Y)$, $PT=SP$, $QT=S$. Applying $T$ to the reference direction sends the three canonical vertices to the images under $S$ of their reversed list. The identities $A(T)=B$, $B(T)=A$ and $N(T)=N$ preserve the scale and the scalar coordinate, exchange $p,q$ and fix $d$. The mount transformation $(m_0,\mathbf m)\mapsto(m_0,S\mathbf m)$ permutes the 24 projective mounts. The scalar heights follow the same reversal up to overall sign, which preserves regularity and $G$. In particular the chart $Z=1$ is covered by the chart $Y=1$. On $X=1$, composing $T$ with imaginary negation gives $(1,Y,Z)\mapsto(1,-Z,-Y)$, so it suffices to cover $Y+Z\ge0$. All map identities and finite mount closures have been independently verified with exact arithmetic.

Divide the squares of the two required charts into closed rational cells of width $1/16$ in each variable. The chart $X=1$ keeps every cell whose maximum $Y+Z$ is nonnegative, giving 559 cells. The chart $Y=1$ uses all 1024 cells. Every cell includes all four coordinate-axis mounts, eight half-coordinate sign mounts and twelve equal-coordinate pair mounts, for a total of 24. Any undecided cell is exactly bisected along a longest coordinate interval. Both children are closed and their union is the parent, so chart seams, shared cell boundaries and overlap endpoints remain covered.

### Guarded enclosures

Each valid point has $N/A,N/B\in[1/4,3/4]$. Since $A+B=2(D-YZ)\ge D\ge1$ and $1/3\le A/B\le3$, we have $\min(A,B)\ge D/4\ge1/4$. The identities
$$
A=\tfrac12(3D-(X+Y+Z)^2),\qquad B=\tfrac12(3D-(-X+Y+Z)^2)
$$
give $A,B\le9/2$, and hence $1/16\le N\le27/8$. The implementation clips the intervals for $A,B,N$ to these exact closed bounds. It independently encloses both expressions for each overlap using
$$
B-N=2Z(X+Y),\qquad A-N=2Y(Z-X),
$$
and intersects their ranges with the closed guard. An empty intersection excludes the whole cell. The unit-normal condition is $AB\ge DN$. The code excludes a cell when the interval test certifies $AB<DN$ throughout, and otherwise encloses $w$ by an outward nonnegative square root of $1-DN/(AB)$ clipped to $[0,1]$. These necessary constraints retain every physical tuple in the moderate guard.

### Actual speed and interval integration

For a minor normal arc with endpoint heights $a_0,b_0$, overlap $o$ and angle $\phi=\arccos o$, put
$$
k=\frac{b_0-a_0o}{\sqrt{1-o^2}},\quad H=a_0\cos t+k\sin t,\quad J=-a_0\sin t+k\cos t,
$$
$$
P_0=H^2+J^2,\qquad r=1-H^2,\qquad t\in[0,\phi].
$$
Here $H^2<1/2$ on a strict regular arc and $P_0\le1$ for the scalar projection of a unit normal plane. Write
$$
f(r)=\frac{\sqrt r/\sqrt2-1/2}{r},\quad \rho(r)=\frac1{\sqrt2}-\frac1{2\sqrt r},\quad g(r)=\frac{\sqrt{\sqrt r/\sqrt2-1/4}}r.
$$
The actual metric speed obeys the exact identities
$$
V^2=\frac{J^2}{2r}+(1-P_0)f(r)^2=\rho(r)^2+J^2g(r)^2=\tfrac12-(1-P_0)g(r)^2.
$$
These use $\rho^2+rg^2=1/2$ and $J^2=P_0+r-1$. On $r\in[1/2,1]$, $\rho\ge0$ is increasing and $g^2$ is decreasing, with derivative $(1/2-3\sqrt r/(2\sqrt2))/r^3$. The whole-bin interval speed bound uses both expressions, intersecting their squared-speed enclosures before taking outward roots. This bound clips only to the necessary radial and amplitude intervals. If an endpoint has a certified squared height of at least $1/2$, strict regularity is impossible. If $(b_0-a_0o)(a_0-b_0o)>0$, the opposite signs of the endpoint derivatives force an interior extremum with $H^2=P_0$, so $P_0\ge1/2$ certifies irregularity. In each such rejection the interval comparison proves the condition on the entire cell.

For higher accuracy let $u=t/\phi$ and integrate on bins of width $h$. If $F(u)=V(\phi u)$ has a derivative enclosure $[l,u_1]$ almost everywhere on a bin, then its bin average differs from its midpoint value by at most $(u_1-l)h/8$. This follows by separately integrating the derivative inequalities on the two halves of the bin. The norm of the component pair $(\rho(r),Jg(r))$ is locally Lipschitz even at a zero of that norm. Its derivative magnitude is bounded by the norm of the component derivatives, and where the norm is separated from zero the inner-product derivative formula yields a sharper enclosure. The chain rule uses
$$
r_u=-2\phi HJ,\quad J_u=-\phi H,\quad \rho_r=\frac1{4r\sqrt r},\quad g_r=\frac1{4\sqrt2\sqrt r\,Rr}-\frac R{r^2},\quad R=\sqrt{\sqrt r/\sqrt2-1/4}.
$$
The midpoint enclosure intersects the direct bin range and its sum gives an outward actual-length enclosure after multiplication by $\phi$.

### Centered rectangle integral

On a rectangle satisfying the unguarded strict denominator and radicand tests, the geometry and its two parameter derivatives have ordinary interval enclosures throughout that rectangle. In particular the tests require $A,B,N>0$, positive $w^2$ and $0<p,q<1$. For a scalar geometry component $F$, the interval centered at the exact rational midpoint $c_0$ has the range bound
$$
F(c_0)\pm(e_1\sup|F_1|+e_2\sup|F_2|),
$$
where $e_i$ are the two rectangle half-widths. This follows by integrating along the two coordinate segments inside the rectangle. Intersect the range with its direct interval enclosure, retaining the derivative bounds. The norm representation of $V$ extends to virtual profiles when $r>1/4$. The algorithm requires this inequality on every integration bin throughout the rectangle. Its components are then smooth and the norm remains locally Lipschitz. For either parameter derivative, with $t_i=u\phi_i$, the identities are
$$
H_i=a_{0,i}\cos t+k_i\sin t+Jt_i,\quad J_i=-a_{0,i}\sin t+k_i\cos t-Ht_i,\quad r_i=-2HH_i.
$$
The integrated derivative of $\phi V$ is bounded by the product rule and the preceding norm derivative. Taking the sum of the first and second folded bounds minus the direct bound encloses the corresponding parameter derivative of the extended gap. Centered evaluation thus gives a rigorous lower bound
$$
G(c_0)-e_1\sup|G_1|-e_2\sup|G_2|.
$$
The center integrals use Arb/Acb enclosures, forwarding the analytic-branch flag to every variable-dependent square root. Loose finite enclosures are intersected with a real midpoint-rule enclosure. Uncertain whole-rectangle extension or denominator tests trigger the independently guarded direct intervals and further rational subdivision. A cell is accepted as positive only on a strictly positive outward lower bound for $G$.

### Completed fresh replay

An independent replay at 96-bit Arb precision starts with the entire 1583-root partition and all 24 mounts. During subdivision and at each atomic checkpoint it conserves exact dyadic area units for all 48 chart/mount combinations. It processes 10097 parameter cells, certifying 13108 positive mount cells, 3571 regularity-excluded mount cells and 41086 domain-excluded mount cells. Among the positive cells 10722 use centered integral bounds. The remaining positive cells use direct or midpoint quadrature. The smallest accepted lower enclosure is $(8.552241002459913679123879920\times10^{-7})\pm4.08\times10^{-35}$. The process exits successfully with zero unresolved and zero pending cells, and the final exact settled area matches the entire root area for every chart and mount. Replay with `python3 -B native-global-right-join-moderate-replay.py` from the durable research workspace. The replay, complete mathematical audit, source hashes and final checkpoint are recorded in `moderate-fresh-audit/`. This certifies the complete moderate-overlap domain of the native globally compositional regular right-join problem.

## Widening the high-contrast corner to a half-unit projective strip

`CERT` The smaller-root chart covers the full parameter rectangle $0<s=|\xi|\le1/2$, $0<q\le1/1000$, for each sign of $\xi$ and all 24 projective scalar mounts. On every strict regular preparation in this rectangle the actual length gap $G=L(a,b;p)+L(b,c;q)-L(a,c;d)$ is positive, with $d=pq$. Path reversal gives the corresponding exchanged-overlap corner. Throughout the proof write $\eta=1-q$, $X=1$, $Y=1+\xi$, $Z=1+\zeta$ and
$$
u_0=2+(2+q)\xi,\qquad H_0=\frac{2q}{u_0+\sqrt{u_0^2-4q^2\xi^2}},\qquad \zeta=\xi^2H_0.
$$
The chart equation is $q\zeta^2-u_0\zeta+q\xi^2=0$. Set $A_0=1-\xi H_0+(\xi H_0)^2$, $B=s^2A_0+2\xi+2\zeta+4$, $D=1+(1+\xi)^2+(1+\zeta)^2$. With $v=\sqrt{\eta/B}$, $w=\sqrt{1-\eta D/B}$ and $k=\eta A_0/B$ the overlaps are $p=1-s^2k$, $q=1-\eta$, $d=pq$. The independent geometry check uses 16 rational $s$ intervals and four rational $q$ intervals for each sign. On all 128 boxes it gives $u_0>0.999$, positive discriminant and rationalizing denominator, $A_0>0.999$, $B>3.219$, $w^2>0.175$, $k>0.190$ and $p>0.922$. Thus $0<p<1$ at strictly positive $s$, and the vertex preparations are real unit normals with the prescribed overlap identity. For any projective direction in this chart with $|\xi|,|\zeta|\le1/2$ and $0<q\le1/1000$, the larger quadratic root exceeds $499$, since it is at least $u_0/(2q)$. Such a direction satisfying the joining equation therefore belongs to the smaller-root chart used here.

For the 22 ordinary mounts the signed divided-difference calculation is as in the preceding high-contrast certificate. If $m=(m_0,m_1,m_2,m_3)$ is an unnormalized representative and $\sigma=\operatorname{sgn}\xi$, the scalar difference is $b-a=s\Delta$ with
$$
\Delta=\frac{\sigma v}{\|m\|}\bigl[(m_1-m_3)\xi H_0+m_3-m_2\bigr].
$$
The exact normalized gap is
$$
\frac Gs=\frac{L(a,b;p)}s+\Delta\int_0^1\partial_xL(a+\lambda s\Delta,c;q)\,d\lambda+qsk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
The normalized chord height at overlap $\gamma$ and parameter $z$ is $((1-z)a+zc)/\sqrt{1-2(1-\gamma)z(1-z)}$. Its absolute value decreases as $\gamma$ increases, and at fixed overlap it is affine in the endpoint heights before taking the absolute value. Consequently each height and overlap interpolation in the formula remains within the closed regular belt for a qualifying preparation. The derivative routines verify $P<1$ on ordinary virtual boxes and clip $r$ to its proved range $[1/2,1]$. They enclose the derivative of the two-component metric speed norm by its dot-product derivative when the norm is positive and by the norm of the component derivatives at possible speed zeros. The latter provides an almost-everywhere bounded derivative of an absolutely continuous norm, so the divided differences follow by integration even at such zeros.

On a parameter cell where a single derivative interval over $[0,1]$ does not give a positive bound, the widened certificate partitions the height interpolation into four equal intervals and, if necessary, eight. For $I_j=[j/N,(j+1)/N]$ with $N=4$ or $8$, let $J_j$ enclose $\partial_xL(a+s\Delta I_j,c;q)$ for the entire parameter cell, using the normal-angle integration boxes. The interval $(1/N)\sum_{j=0}^{N-1}J_j$ contains the complete derivative mean. Its product with the signed interval $\Delta$ has a valid lower endpoint, irrespective of the sign of $\Delta$. The overlap term uses its full signed interval product. The subdivision encloses the actual affine height path between $a$ and $b$ because $b-a=s\Delta$ is exact. Failure to resolve any required positive denominator or derivative bound leads to parameter subdivision. The `Irregular` exclusions use either a certified violation of regularity on a prescribed arc or a contradiction to the proved closed-belt property on a virtual arc, so they exclude no qualifying regular preparation.

The scalar-coordinate mount has common heights and is covered by the analytic common-height theorem. For the unique exceptional opposite-height cusp mount $(0,0,1,1)/\sqrt2$, write $b-a=s^2\delta$ with $\delta=-vH_0/\sqrt2$ and $D_m=\sqrt{1-s^2k/2}$. The preceding radial midpoint inequality and signed divided differences give
$$
\frac G{s^2}\ge\frac{(a+b)k}{2\sqrt2D_m(1+D_m)}+\delta\int_0^1\partial_xL(a+\lambda s^2\delta,c;q)\,d\lambda+qk\int_0^1\partial_\gamma L(a,c;d+\lambda(q-d))\,d\lambda.
$$
In this exceptional calculation the virtual length uses the analytically continued radicand $V^2=J^2/(2r)+f(r)^2(1-P)$ and the interval bounds verify both $r>0$ and $V^2>0$ on every integration box. The continued length agrees with the physical metric length on regular prescribed arcs. This retains the quadratic normalization uniformly up to the collapsed endpoint of the parameter box.

Independent exact source replays at 112-bit outward Arb precision give the following complete covers. The first starts with one parameter rectangle for each of 46 sign-and-mount pairs and the second starts with the 16 equal $s$ intervals of width $1/64$ over $[1/4,1/2]$ for each such pair. Both use 128, 256 or 512 angle bins by subdivision depth. Every split partitions a rational rectangle into two rectangles whose union is the parent.

| Guard for $s$ ($0<q\le1/1000$ throughout) | Positive linear leaves | Positive quadratic leaves | Irregular exclusions | Unresolved |
|---|---:|---:|---:|---:|
| $0<s\le1/4$ | 94 | 2 | 64 | 0 |
| $1/4\le s\le1/2$ | 340 | 32 | 368 | 0 |

In the first cover 57 linear leaves pass the single-interval derivative bound and 37 use the partitioned mean. In the outer cover the respective counts are 272 and 68. Independent comparisons of all accepted lower endpoints give $G/s>12/100000$ on the first cover's linear leaves and $G/s^2>49/1000$ on its quadratic leaves. In the outer cover all accepted normalized bounds exceed $3/10000$ and the quadratic bounds exceed $0.05228$. Thus the combined strict right-join guard has 434 linear and 34 quadratic positive leaves, 432 regularity exclusions and zero unresolved leaves in addition to the analytic common-height case. Replays `native-global-high-contrast-corner-extended.py 1/4 1/1000` and `native-global-high-contrast-corner-outer.py` verify the two domains and their shared boundary $s=1/4$. This proves strict actual length separation for the half-unit high-contrast rectangle and its reversed image, despite exact additive-log equality.

## Exact algebraic fibres of the native overlap observations

`ARGUED` Fix the ordered strict overlaps $0<p,q<1$ and impose the direct overlap $d=pq$ on the canonical global native family with vertices
$$
U=(w,x,y,z),\qquad V=(w,z,x,y),\qquad W=(w,y,-z,-x).
$$
Every ordered pair has exactly two canonical preparations with $yz>0$, counted modulo separate changes of the scalar sign and the overall imaginary sign. There are zero, one or two additional preparations with $yz<0$. The negative-product branch has an exact realizability boundary in the overlap plane. These multiplicities concern the unit-normal preparation. Strict actual-arc regularity and the comparison of actual lengths can then be tested for the 24 projective scalar mounts.

### Inverse products and root counts

Put
$$
\alpha=\frac{p(1-q)}2,\qquad \beta=\frac{q(1-p)}2,\qquad c=\frac{p+q}2,\qquad t=yz.
$$
The dot-product identities $p-d=2z(x+y)$, $q-d=2y(z-x)$ and $p+q=2(w^2+yz)$ give
$$
xy=t-\beta,\qquad xz=\alpha-t,\qquad yz=t,\qquad w^2=c-t.
$$
Both $y$ and $z$ are nonzero since $\alpha,\beta>0$. For $p\ne q$ one has $\alpha\ne\beta$, so $x$ is nonzero as well. The inverse squares are therefore
$$
x^2=\frac{(t-\beta)(\alpha-t)}t,\qquad y^2=\frac{t(t-\beta)}{\alpha-t},\qquad z^2=\frac{t(\alpha-t)}{t-\beta}.
$$
They are strictly positive exactly when $t<0$ or $\min(\alpha,\beta)<t<\max(\alpha,\beta)$. The remaining square $w^2=c-t$ is positive on both ranges since $c>\max(\alpha,\beta)$. Choose $w>0$ and $y>0$, then reconstruct $x=(t-\beta)/y$, $z=t/y$. This fixes all signs, including the product signs, and the squared-length condition becomes
$$
S(t)=c-t+\frac{(t-\beta)(\alpha-t)}t+\frac{t(t-\beta)}{\alpha-t}+\frac{t(\alpha-t)}{t-\beta}=1.
$$
Conversely every root on either strict range gives real unit vertices by these formulas, and substituting their products recovers $p,q,pq$. Changing the scalar sign or negating the entire imaginary vector gives the other signed preparations. Both transformations preserve dot products and permute the 24 scalar mounts up to overall sign of the mount, which preserves actual metric lengths and regularity. Clearing the three nonzero denominators gives a quartic in $t$.

Write $a=\max(\alpha,\beta)$ and $b=\min(\alpha,\beta)$. Interchanging $\alpha,\beta$ exchanges the two fractions for $y^2,z^2$ and preserves $S$. On $b<t<a$,
$$
S_+(t)=c+a+b-4t-\frac{ab}t+\frac{a(a-b)}{a-t}+\frac{b(a-b)}{t-b},
$$
$$
S_+''(t)=-\frac{2ab}{t^3}+\frac{2a(a-b)}{(a-t)^3}+\frac{2b(a-b)}{(t-b)^3}>0.
$$
For strict positivity, $(t-b)/t<(a-b)/a<1$, whose cube is also less than $(a-b)/a$. Thus the last positive term alone strictly exceeds the absolute value of the negative term. Both open endpoints of $S_+$ diverge to $+\infty$. Moreover
$$
S_+\bigl((a+b)/2\bigr)=c+\frac{a^2+b^2}{a+b}\le c+a<1.
$$
For example if $p\ge q$ then $a=\alpha$ and $c+a=p+q(1-p)/2<1$. The exchanged case follows identically. Consequently strict convexity gives exactly two positive-product roots, one on each side of the unique minimum. Each is simple. This establishes realizability of every strict unequal ordered overlap pair through the positive-product branch.

For $t=-r<0$,
$$
S_-(r)=c+a+b+4r+\frac{ab}{r}+\frac{(a-b)^2r}{(r+a)(r+b)},
$$
$$
S_-''(r)=\frac{2ab}{r^3}+2(a-b)\left(\frac{a}{(r+a)^3}-\frac{b}{(r+b)^3}\right)>0.
$$
Here $b(a-b)/(r+b)^3<ab/r^3$, and the other term is nonnegative. Both $r\downarrow0$ and $r\to\infty$ give divergence to $+\infty$. The unique minimum therefore yields zero, one tangential, or two simple negative-product roots when its value is respectively greater than, equal to, or less than one.

### Equal-overlap degeneration

For $p=q=P$ one has $\alpha=\beta=a=P(1-P)/2$, $c=P$. When $t<0$ the preceding inverse remains valid, giving $y^2=z^2=r=-t$, hence $y+z=0$ for the representative $y>0$. Now
$$
S_-(r)=P+2a+4r+a^2/r.
$$
Its unique minimum is $P+6a=4P-3P^2$ at $r=a/2$. Thus there are two negative-product roots if $P<1/3$, exactly one if $P=1/3$, and none if $P>1/3$. The equation is quadratic after multiplication by $r$. This is the earlier equal-leg $y+z=0$ family.

For $t>0$, if $x\ne0$ the condition $xy+xz=x(y+z)=\alpha-\beta=0$ forces $y+z=0$, contrary to $yz>0$. Hence $x=0$ and $t=a$. The remaining equations are
$$
w^2=P(1+P)/2,\qquad y^2+z^2=(1-P)(2+P)/2,\qquad yz=P(1-P)/2.
$$
The discriminant for $y^2,z^2$ is $(1-P)^2[(2+P)^2/4-P^2]>0$. Both roots are positive and their two assignments give exactly two preparations under the stipulated sign quotient. This is precisely the previously certified equal-leg $x=0$ family. Together the two product descriptions recover the two earlier equal-overlap branches, including the threshold $P=1/3$.

### Exact negative-product realizability boundary

Use the positive overlap odds $u=p/(1-p)$, $v=q/(1-q)$ and $\Pi=(1-p)(1-q)=1/[(1+u)(1+v)]$. Then $\alpha=\Pi u/2$, $\beta=\Pi v/2$ and $c+\alpha+\beta=1-\Pi$. Setting $r=\Pi X_0/2$ changes $S_-(r)=1$ into
$$
F_{u,v}(X_0)=4X_0+\frac{uv}{X_0}+\frac{(u-v)^2X_0}{(X_0+u)(X_0+v)}=2,\qquad X_0>0.
$$
Strict convexity and divergence at both endpoints give a unique minimizer with minimum $m(u,v)>0$. The scale identity $F_{\lambda u,\lambda v}(\lambda X_0)=\lambda F_{u,v}(X_0)$ for $\lambda>0$ implies $m(\lambda u,\lambda v)=\lambda m(u,v)$. Along every ray in the positive odds plane the negative branch exists exactly up to the radial threshold $\lambda=2/m(u,v)$. It gives two simple roots for smaller scales, one tangential root at this threshold and no roots beyond it. The threshold is the exact coalescence of the two negative-product overlap preimages.

For fixed $K=uv>0$ let $U_0=u+v\ge2\sqrt K$. The last term of $F$ is $(U_0^2-4K)X_0/(X_0^2+U_0X_0+K)$. Its derivative in $U_0$ is
$$
\frac{X_0[2U_0(X_0^2+K)+(U_0^2+4K)X_0]}{(X_0^2+U_0X_0+K)^2}>0.
$$
The minimum strictly increases with $U_0$ at fixed $K$: apply the pointwise strict inequality to the minimizer for the larger sum. The minimum varies continuously, since the lower bound $4X_0+K/X_0$ makes all minimizers in a locally bounded interval of sums lie in a common compact subinterval of $(0,\infty)$. At $U_0=2\sqrt K$ the last term vanishes and the minimum is $4\sqrt K$. For $K<1/4$ there is exactly one imbalance threshold $U_0^*(K)>2\sqrt K$ with $m=2$. To see that the threshold is finite, $F\le2$ would require $K/2\le X_0\le1/2$. On this compact interval the last term tends uniformly to infinity as $U_0\to\infty$. Thus the negative branch has two roots below $U_0^*(K)$, one at it and none above it. For $K=1/4$ the only feasible sum is the balanced $U_0=1$, corresponding to $p=q=1/3$. For $K>1/4$ there are no negative-product roots. In particular a strict unequal pair in the negative-product branch necessarily satisfies $uv<1/4$, equivalently
$$
p+q+3pq<1.
$$
The fibre multiplicity therefore changes exactly at the convex negative-branch minimum, while every ordered pair retains its two positive-product preparations.

### Direct two-parameter charts for the fibres

The odds formulas permit direct charts without a quartic inversion. In the negative-product branch choose $k=u/v>0$ and $R=X_0/v>0$, and define
$$
H_-(k,R)=4R+\frac{k}{R}+\frac{(k-1)^2R}{(R+k)(R+1)}.
$$
The exact preparation is obtained by setting $v=2/H_-$, $u=kv$, $X_0=Rv$, $p=u/(1+u)$, $q=v/(1+v)$ and $r=\Pi X_0/2$. Every $k,R>0$ is valid and every negative-product preparation occurs in this chart.

For the positive branch assume $p\ge q$, so $\alpha\ge\beta$ and $k=u/v\ge1$. The reverse overlap order is supplied by the established path reversal. Let $0<\theta<1$, $T_0=1+(k-1)\theta$ and
$$
H_+(k,\theta)=-4T_0-\frac{k}{T_0}+\frac{k}{1-\theta}+\frac1\theta.
$$
For $H_+>0$ set $v=2/H_+$, $u=kv$, $t=\Pi vT_0/2$. For $k>1$, the unit equation becomes $vH_+=2$ by substituting $t=\beta+(\alpha-\beta)\theta$. The inverse squares take the stable form
$$
x^2=\frac{(\alpha-\beta)^2\theta(1-\theta)}t,\qquad y^2=\frac{t\theta}{1-\theta},\qquad z^2=\frac{t(1-\theta)}\theta,\qquad w^2=c-t.
$$
The same chart continues at $k=1$ with $x=0$, $H_+(1,\theta)=1/[\theta(1-\theta)]-5$ and the equal-leg norm formula just proved. Since $H_+>0$, both $u,v$ are positive. Every positive-product preparation with the ordered overlap assumption occurs in this chart, including both equal-leg assignments. Unit norm gives $\theta\in[\beta/(1+\beta),1/(1+\beta)]$, using $y^2,z^2\le1$ and $t\ge\beta$. On a guard $p,q\in[\delta,1-\delta]$ one has $\beta\ge\delta^2/2$, bounding these denominators uniformly away from zero. In the negative chart $4X_0+uv/X_0\le2$ gives $uv/2\le X_0\le1/2$, so $u/2\le R\le1/(2v)$. These direct charts provide uniformly bounded parameter domains on strict compact overlap guards, with the positive chart also covering the equal-overlap degeneration.

The original symbolic replay `native-global-overlap-fibre.py` and the independent extension `native-global-overlap-fibre-independent-audit/check.py` both exit successfully using exact SymPy identities. They verify the inverse product formulas, branch expressions and derivatives, quartic degree, universal positive-branch midpoint, equal-leg threshold, odds transformations, homogeneity, imbalance derivative and direct charts. The inequalities, root counts and domain coverage follow from the strict convexity and explicit bounds proved above.

## A regular negative-product fibre fold with identical folded clocks

`ARGUED / CERT` The equal-overlap negative-product fibre gives a local physical ambiguity at $p=q=P=1/3$. For $0<P<1/3$ set $a=P(1-P)/2$ and take $r=-yz>0$ on the negative-product branch. The unit-norm condition $4r+a^2/r=(1-P)^2$ has two distinct positive roots
$$
r_\pm(P)=\frac{(1-P)\bigl((1-P)\pm\sqrt{(1+P)(1-3P)}\bigr)}8,\qquad r_+r_-=a^2/4.
$$
Choose the preparation and its two canonical vertices as
$$
Q(P,r)=(w,x,y,z)=\left(\sqrt{P+r},\frac{r+a}{\sqrt r},-\sqrt r,\sqrt r\right),\quad B=(w,z,x,y),\quad C=(w,y,-z,-x).
$$
For either root, the squared norm is $P+2a+4r+a^2/r=1$. The three signed overlaps are exactly $Q\cdot B=B\cdot C=P$ and $Q\cdot C=P-2a=P^2$. Thus all three overlaps are positive; the product $yz$ is negative. Their common fold arrives at $P_*=1/3$, $r_*=1/18$ with preparation
$$
Q_*=\left(\frac{\sqrt{14}}6,\frac{\sqrt2}2,-\frac{\sqrt2}6,\frac{\sqrt2}6\right).
$$
For $\epsilon=1/3-P>0$ the exact root expression gives
$$
r_\pm=\frac1{18}\pm\frac{\sqrt\epsilon}{6}+\frac\epsilon6\pm\frac{3\epsilon^{3/2}}{16}+O(\epsilon^2),\qquad r_+-r_-=\frac{\sqrt\epsilon}3+O(\epsilon^{3/2}).
$$
The smooth preparation derivative at fixed $P=P_*$ is
$$
Q_r(P_*,r_*)=\left(\frac{3\sqrt{14}}{14},-\frac{3\sqrt2}2,-\frac{3\sqrt2}2,\frac{3\sqrt2}2\right),\qquad Q_*\cdot Q_r=0,\qquad \|Q_r\|^2=99/7.
$$
Write $Q_\pm=Q(P,r_\pm(P))$. Since $Q_+-Q_-=Q_r(r_+-r_-)+O(\epsilon)$ and the dot product $Q_+\cdot Q_-$ tends to one, the projective distance $d_{\rm proj}(Q_+,Q_-)=\sqrt{1-(Q_+\cdot Q_-)^2}$ satisfies
$$
\lim_{\epsilon\downarrow0}\frac{d_{\rm proj}(Q_+,Q_-)}{\sqrt\epsilon}=\frac{\sqrt{77}}7,
\qquad \lim_{\epsilon\downarrow0}\frac{d_{\rm proj}(Q_\pm,Q_*)}{\sqrt\epsilon}=\frac{\sqrt{77}}{14}.
$$
The relation $d_{\rm proj}^2=\|Q_+-Q_-\|^2(1+Q_+\cdot Q_-)/2$ for these unit states justifies this metric limit. It gives the square-root sensitivity of the overlap inverse at the fold, including a precise nonzero geometric separation between the two distinct preparations with identical signed overlaps.

The physical scalar mount $m=(0,1,0,-1)/\sqrt2$ is one of the 24 permitted projective mounts. Its heights are
$$
h_A=h_C=\frac{a}{\sqrt{2r}},\qquad h_B=\sqrt{2r}.
$$
At the fold all three heights equal $1/3$. The equal-height normal arc of overlap $c$ has squared height amplitude $2(1/3)^2/(1+c)$. The smallest overlap here is the direct one $1/9$, so the maximum squared height over the three prescribed arcs is $1/5<1/2$. This is strictly inside the actual regular belt. Continuity keeps the three arcs of both branches regular for all sufficiently small positive $\epsilon$.

At the two roots the height pair is swapped. The root product gives $h_A(r_+)=h_B(r_-)$ and $h_B(r_+)=h_A(r_-)$. The physical prescribed-arc length $L(h_1,h_2;c)$ is a function of its two scalar heights and normal overlap, invariant under endpoint reversal. Consequently, using $h_A=h_C$ and $p=q=P$, both legs have the same length within each branch, and each of these leg lengths equals the corresponding length of the other branch. Use common fixed actual speed $v_0\in(0,1)$ in the ultrastatic metric with light speed one, as in the established arc-body clock protocol. A leg of length $L$ takes coordinate time $L/v_0$ and proper time $L\sqrt{1-v_0^2}/v_0$. The two folded preparations therefore have identical coordinate and proper time schedules at the stations $B,C$. Their reset-log readings on both legs are exactly $-\log P$, and the direct normal reading is $-\log(P^2)$. These are equality statements for calibrated clock readings at the corresponding stations of two distinct geometric preparations. [Actual arc-body clock protocol](appendix-a-arc-body-transport.md)

A calibrated actual direct-length measurement separates this local pair. For the equal-height direct arc of overlap $d=P^2$, write its squared scalar-height amplitude as $J=2h_A^2/(1+d)$. Its branch values are
$$
J_+=\frac{4r_-}{1+P^2},\qquad J_-=\frac{4r_+}{1+P^2},\qquad J_- -J_+=\frac65\sqrt\epsilon+O(\epsilon^{3/2}).
$$
At the fold $J=1/5$. With $\phi=\arccos d$ use the symmetric normal-angle parameter $t\in[-\phi/2,\phi/2]$. The radial variable is $r_n=1-J\cos^2t$ and the speed identity from the regular-belt proof gives $V^2=1/2-(1-J)g^2(r_n)$, where $g^2(r)=(\sqrt r/\sqrt2-1/4)/r^2$. Differentiate at fixed $d$ to obtain
$$
\partial_J L_{\mathrm{dir}}(J,d)=\int_{-\phi/2}^{\phi/2}\frac{g^2(r_n)+(1-J)(g^2)'(r_n)\cos^2 t}{2\sqrt{1/2-(1-J)g^2(r_n)}}\,dt,\qquad (g^2)'(r)=\frac{1/2-3\sqrt r/(2\sqrt2)}{r^3}.
$$
The outward interval replay uses symmetry, $t=\phi z/2$ for $0\le z\le1$, and multiplies the integrand by $\phi$. Each of 4096 rational $z$ bins encloses its entire contribution. At the fold and on the full rectangle $|J-1/5|,|d-1/9|\le1/100000$, every bin verifies $r_n>1/2$ and positive speed. This gives differentiability and a uniform strictly negative interval derivative. In particular the replay and independent endpoint checks enclose the fold derivative in $(-0.00472,-0.00405)$ and the rectangle derivative in $(-0.005,-0.00376)$. Hence the two direct lengths satisfy $L_{\mathrm{dir},+}(P)>L_{\mathrm{dir},-}(P)$ for sufficiently small $\epsilon>0$. By the mean-value theorem and continuity,
$$
\lim_{\epsilon\downarrow0}\frac{L_{\mathrm{dir},+}-L_{\mathrm{dir},-}}{\sqrt\epsilon}=-\frac65\partial_J L_{\mathrm{dir}}(1/5,1/9)\in(0.00486,0.00566).
$$
The same strict ordering holds for the direct coordinate and proper times at fixed common speed. The geometric separation and this direct-length separation both have square-root order. Each folded length already exceeds its own direct length by the strict equal-leg obstruction. The additional result is exact coincidence between the station clocks of the two folded preparations and their separation by the actual direct-arc clock.

Both source replays `native-global-overlap-fold-conditioning.py` and `native-global-overlap-fold-clock-derivative.py` were independently executed successfully. Supplementary exact symbolic checks verify the three overlap and unit-norm identities throughout the algebraic roots, the mount heights, the root product, both series and the speed derivative identity. The metric and clock conclusions use the signed normal-vertex, physical scalar-mount and common-speed ultrastatic observation model.

The native line camera also distinguishes the folded pair with a precise leading coefficient. In the calibrated canonical quaternion coordinates, put
$$
R=\operatorname{Im}(\bar Q_*Q_r)=\left(-\frac{5\sqrt7}7,\ 2-\frac{3\sqrt7}7,\ 2+\frac{3\sqrt7}7\right),\qquad |R|^2=99/7.
$$
The relative quaternion $\bar Q_-Q_+$ has imaginary part $R\sqrt\epsilon/3+O(\epsilon)$, since $Q_*\cdot Q_r=0$. For the calibrated native $j$ probe define the line projector $P_j(Q)=(Qj\bar Q)(Qj\bar Q)^{\mathsf T}$ in the retained laboratory frame. If $v$ is the imaginary part of the relative unit quaternion, write $\delta=|v|^2-(v\cdot j)^2$. Rodrigues' formula gives line overlap $1-2\delta$ and exact squared Frobenius projector difference $8\delta(1-\delta)$. Consequently
$$
\lim_{\epsilon\downarrow0}\frac{\|P_j(Q_+)-P_j(Q_-)\|_F}{\sqrt\epsilon}=\sqrt{\frac{8(62+12\sqrt7)}{63}}>0.
$$
A common known left registration of the quaternion frame preserves this matrix distance by orthogonal conjugation. Thus the calibrated native frame observation separates the same two preparations at square-root order, despite exact coincidence of their overlap readings and folded station clocks. The extended symbolic replay verifies the relative tangent and the squared camera coefficient exactly.
