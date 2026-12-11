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
The latter is enclosed by $0.5914998548067277141223993\pm3.20\times10^{-26}$. The commutator entry at ambient indices $(1,3)$, numbered from zero, is $0.5688312838131483824270496\pm6.20\times10^{-26}$. Consequently the rotations have distinct axes and the first has infinite order by its rational cosine. The angle of the second lies strictly between zero and $\pi$. The subgroup closure is $SO(3)$ by the circle normalizer criterion. Every nontrivial Fourier matrix of their independent fair-choice walk has spectral radius less than one by the unitary triangle-equality argument. Their first-moment spectral radius satisfies $0.862552<\rho<0.862553$, as certified by isolating the cubic intrinsic characteristic roots. Every block already has signed identity. The conditional RH error at depth $4N$ is $B(C16^N/\log T)$.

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
