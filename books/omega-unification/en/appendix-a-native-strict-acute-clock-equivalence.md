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
