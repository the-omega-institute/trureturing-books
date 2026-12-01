# G.10 Boundary Transport and Clocks on the Minimal Arc Body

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

### One extra rational gate makes the normalized action dense {#ou-body-single-dense-bilateral-gate}

`ARGUED` Start with the 64 bilateral letters and allow one more letter $Z\mapsto gZ\bar g$, with $g=(3+4i)/5$. Denote such an action by its factor pair $(a,b)$, so multiplication of pairs follows the same order in both factors. Let $s=(1+i+j+k)/2$ and $r=(1+i-j-k)/2$. Both $-js$ and $sr$ are among the eight native trigrams. The native words $(s,s)(-js,s)^{-1}$ and $(sr,s)(r,s)^{-1}$ therefore give $(j,1)$ and $(s,1)$. Exchanging the factors gives $(1,j)$ and $(1,s)$. Conjugation by $s$ cycles the three imaginary coordinate axes.

Write $t=(g,g)$. Conjugation by $(j,1)$ gives $t'=(g^{-1},g)$. Thus $t(t')^{-1}=(g^2,1)$ and $tt'=(1,g^2)$. The inverse of $t$ is itself a word, obtained by conjugating it by $(j,j)$. The native inverses also belong to the alphabet, because quaternion conjugation preserves the eight trigrams.

Write $g=\exp(i\theta)$. If $\theta/\pi$ were rational, $g$ in the complex $i$-plane would be a root of unity. Then $g+g^{-1}=6/5$ would be a rational algebraic integer and hence an integer. Thus powers of $g^2$ are dense in the unit circle in that plane. Conjugating by the pure factors of $s$ yields the circles about two distinct coordinate axes on both sides. Euler rotations generate every unit quaternion from those circles. The resulting words are dense in $\mathrm{Spin}(4)$ and consequently their normalized actions are dense in $\mathrm{SO}(4)$. In particular, they approximate the ambient parallel transport of each regular body path in operator norm. With the original alphabet each factor is in the finite Hurwitz group, so adding one letter is minimal for this density property.

At the waist normal $i$, the same words can approximate any tangent rotation while fixing the normal exactly. Let $K$ be the group generated by $g^2$ and the native Hurwitz units. The preceding pure-factor constructions yield $K\times K$, since $j,s$ and their conjugates generate the Hurwitz units. For each $b\in K$, the pair $(ib\bar i,b)$ lies in $K\times K$, fixes $i$, and acts on the tangent frame as $Y\mapsto bY\bar b$. These tangent actions are dense in $\mathrm{SO}(3)$. For almost every regular normal, the exact stabilizer of the full word action contains only the identity. There are countably many words, and each nonidentity linear isometry fixes a proper vector subspace, whose intersection with the unit sphere has measure zero.

The added letter uses the integer numerator $(3+4i)Z(3-4i)$ and denominator $25$. For a prescribed finite word acting on a rational ray, multiplying its initial integer lift by the product of all its step denominators makes every prescribed step integral. This statement concerns a specified word and initial scale. A fixed first-divisible program still needs a rule-order proof that it selects those addresses. The extended words have normalized matrix entries in $\mathbb Z[1/2,1/5]$. The actual normal triangle above sends $E$ to $(14,-2,49,0)/51$, outside that ring even after a sign change. Operator-norm approximation can therefore hold while exact gate realization still fails for a particular transport.

For the literal native 64 Hurwitz letters the normalized bilateral factors have half-integer entries. The normalized half-beat connectors on either side have entries in $\mathbb Z[1/2,\sqrt2]$, as does the diamond Householder. Every finite word in these maps has an orthogonal representative with entries in the same ring. Its rational entries must lie in $\mathbb Z[1/2]$ because $\sqrt2$ is irrational. Yet the first normal triangle above sends the unit tangent input $E$ to $(14,-2,49,0)/51$, which has nondyadic rational entries. Since both the target and each word's normalized output have unit norm, equality of their rays would require equality up to sign. Thus this single exact body holonomy reading cannot be implemented by any word of the given fixed alphabet, even when the word is selected using the input. The state-dependent rational bilateral factors give an explicit extension to realize it.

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

## Endpoint tangents and frame transport at the same clock reading {#ou-equal-clock-route-frame-details}

Use the normalization of the [closed-route gate calibration](appendix-a-native-gate-calibration-and-clocks.md#ou-transverse-route-transport).

On the unit rotor sphere $S^3\subset\mathbb R^4$, let the leg lengths be $0<a_i<\pi/2$ and put $s_i=\cos a_i$. Assume that on every contiguous subpath the endpoint inner product equals the product of the leg cosines. First compare endpoint tangents on routes of equal length. Then compare a three-leg route with its first two legs merged to compute the rotation of a full frame.

Under the same cosine product rule, routes with one and two right turns can share endpoints, length, and clock readings. Take $0<b<\pi/4$ and set $x=2\arctan(\sin 2b)$ and $a=x/2+b$. Use leg angles $(a,a)$ and $(x,b,b)$. Both angular lengths are $x+2b$. The identity $1-\cos x=\sin x\sin 2b$ gives $\cos^2a=\cos x\cos^2 b$, so the endpoint inner products agree as well. Rotate the routes into the same pair of endpoints. In the [static product spacetime](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport), let them travel at a common constant speed with changes of direction allowed at the joins. They then arrive together and accumulate the same proper time.

Close both routes along the same shortest arc and remove the laboratory direction labels. The average initial-to-final inner product of three orthonormal tangents still gives one third of the transport trace. More generally, take positive acute leg angles $p,q$ and $x,y,z$ with the same total length $s$ and cosine product $H$. A given triple has a matching pair precisely when $s<\pi$ and $\max(0,\cos s)<H\le\cos^2(s/2)$, since $2H=\cos s+\cos(p-q)$. Let $A_1,A_2$ be the principal rotation angles for the one-turn and two-turn paths. The excess of a spherical right triangle satisfies $\tan(H_{uv}/2)=\tan(u/2)\tan(v/2)$. The two triangles in the fan of the three-leg path rotate about perpendicular axes, so the real part of their rotor product is the product of their half-excess cosines. Both routes therefore satisfy $\cos^2(A_j/2)=2\prod_{v\in I_j}\cos^2(v/2)/(1+H)$, with $I_1=(0,p,q)$ and $I_2=(x,y,z)$.

Every matching triple of positive legs gives $A_1>A_2$. Order the three leg angles and increase the shortest from the boundary value zero, holding the total length and cosine product fixed. These constraints determine the two larger angles. Along this curve $\sum_v\log\cos(v/2)$ strictly increases by strict concavity of $t\mapsto t/(1+\sqrt{1+t^2})$ for $t=\tan v>0$. The three-leg route thus has the larger mean inner product. For the paths $(a,a)$ and $(x,b,b)$ above, the leading angle difference as $b\downarrow0$ is $(9-\sqrt{33})b^2/2$, and the leading mean difference is $4b^4$. If a common positive zero height $\gamma$ sets $b=\arctan(\log 2/\gamma)$, the two arithmetic clocks both read $\cos(-\gamma\log H)$. At the first positive zero, the mean inner products still differ by about $2.28836\times10^{-5}$. The angle selector specifies the experimental coupling and the transport uses the round connection of this section. [All matching triples and edge-by-edge transports](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304486775) · [Small-arc expansion and actual-zero clock readings](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304397721)

Take the outgoing unit tangent $v$ at the start and the forward unit tangent $w$ on arrival. Project both onto the orthogonal complement of the plane spanned by the endpoints. Its orientation comes from the starting point $q_0$ and the direct unit tangent $n$ toward the endpoint. Read the signed area $D=\det(q_0,n,v,w)$. For endpoint angle $d$, substitute $n=(q_m-\cos d\,q_0)/\sin d$ and expand $v,w$ along their first and last legs to obtain

$$
D=-\frac{\det(q_0,q_m,q_1,q_{m-1})}{\sin d\,\sin a_1\,\sin a_m}.
$$

For two legs, both inner entries of the determinant refer to the same corner and $D=0$. For three legs, the successive orthogonal residuals give the numerator magnitude $\sin a_1\sin a_2\sin a_3$. Thus $|D|=\sin a_2/\sin d$ recovers the middle leg. A common orientation-preserving rotation preserves $D$, and a common reflection changes its sign. The experiment measures one tangent at each endpoint and reports a single scalar. For $\cos b=24/25$ and $\sin b=7/25$, the three-leg reading has $|D|\approx0.32514$. Absolute reporting errors below $|D|/2$ on both routes guarantee separation. At that threshold the midpoint is a possible report for either route.

For the frame measurement the original vertices are $q_0,q_1,q_2,q_3$ and the merged route follows $q_0,q_2,q_3$. Put $t=\arccos(s_1s_2)$ and $d=\arccos(s_1s_2s_3)$.

`ARGUED` To recover directional information lost by the endpoint and total clock, start both routes with the same tangent frame at $q_0$. Along each route with successive vertices $v_0=q_0,\ldots,v_m=q_3$, transport this frame forward along each short arc and return directly along the short arc from $q_3$ to $q_0$. Writing $P_{uv}$ for Levi–Civita parallel transport from $u$ to $v$ along the short arc of the unit sphere, the resulting rotation is $F=P_{v_m v_0}\circ P_{v_{m-1}v_m}\circ\cdots\circ P_{v_0v_1}$. Let $n$ denote the initial unit tangent of $q_0q_3$. Choose orthonormal transverse vectors $e,f$ with $e\times f=n$. Take two readings with the input and analyzer exchanged, and halve their difference.

$$
\chi=\tfrac12(\langle f,Fe\rangle-\langle e,Ff\rangle)
=\frac{\det(q_0,q_1,q_2,q_3)}{2\sin d}.
$$

A single turn rotates in a triangular tangent plane containing $n$, so its $\chi$ vanishes. For the three-leg route, split the rotation into two triangular rotations along $q_0q_2$. A right triangle on the unit sphere with legs $A,B$ has spherical excess $H$ with $\tan(H/2)=\sin A\sin B/[(1+\cos A)(1+\cos B)]$. At $q_0$, choose a positive frame $(E_1,E_2,E_3)$ with $E_1$ pointing toward $q_2$ and with the $E_2$ component of $q_1$ negative. Set $\sigma=\operatorname{sgn}\det(q_0,q_1,q_2,q_3)$. The two rotations act successively about $E_3$ and $-\sigma E_2$, with excesses from legs $(a_1,a_2)$ and $(t,a_3)$. Multiply the vector part of their rotor product by twice its scalar part and project onto $n=(s_3\sin t\,E_1+\sigma\sin a_3\,E_3)/\sin d$. This gives $\chi=\sigma\sin a_1\sin a_2\sin a_3/(2\sin d)$. The product of the three perpendicular residual lengths is the absolute determinant.

With fixed ordered leg lengths, the sign of $\chi$ distinguishes the two mirror classes under common orientation-preserving isometries. Allowing a common reflection merges these classes, while $|\chi|$ still distinguishes the two turn counts. For a fixed endpoint reference direction, $F\mapsto\chi$ has gain exactly one in operator norm, and recovering the determinant has gain $2\sin d$. If each route's scalar reading has error at most $\eta$, the two error intervals are disjoint exactly when $2\eta<|\chi|$. For equal legs of length $a$ shrinking to zero, the gap is $a^2/(2\sqrt3)+o(a^2)$. For instance, if each leg has cosine $3/5$, choosing positive orientation for the three successive perpendicular residuals gives $\sin d\,\chi=32/125$. A single turn gives zero.

[Endpoint tangent calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299256624) · [Frame transport calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299254770)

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

## Largest transport difference at a fixed normal clock {#ou-body-fixed-normal-clock-transport}

`ARGUED` For an acute normal right triangle, put $u=N_A\cdot N_B$, $v=N_B\cdot N_C$ and $w=N_A\cdot N_C=uv$. Pull the three shortest normal arcs back to the regular boundary by the inverse Gauss map. Let $J$ be the principal relative tangent rotation angle of the direct and folded routes in their common endpoint frame, and let $\delta=\sin^2(J/2)$ be the projective fidelity loss. Each actual transport step equals transport along the corresponding normal arc, so the Gram formula above applies on the normal sphere.
$$
\delta=\frac{(1-u)(1-v)}{2(1+w)}
       =\frac{1+w-u-v}{2(1+w)}.
$$

The common normal clock is $\tau=-\log w$. Fixing it fixes $w$, and the arithmetic–geometric mean inequality gives $u+v\ge 2\sqrt w$. Equality requires the balanced split $u=v=\sqrt w$. The sharp fidelity loss and angle bounds are
$$
\delta\le\frac{(1-\sqrt w)^2}{2(1+w)},\qquad
|J|\le 2\arctan\frac{1-\sqrt w}{1+\sqrt w}.
$$

Every split $w<u<1$, $v=w/u$ occurs on the actual regular body with a meridian–angular right join. In normal coordinates $N=(\sin\lambda,\cos\lambda\,v_0)$, take $N_A=(\sin(\alpha/2),\cos(\alpha/2),0,0)$ and $N_B=(-\sin(\alpha/2),\cos(\alpha/2),0,0)$, where $\alpha=\arccos u$. Set $N_C=vN_B+\sqrt{1-v^2}(0,0,1,0)$. The folded tangents at $B$ are meridional and angular. Both folded arcs stay in $|N_0|<1/\sqrt2$. On the direct shortest arc, the sine interpolation coefficients each lie in $[0,1]$ since the direct normal angle is acute. The endpoint first coordinates have opposite signs, so the direct arc stays in the same belt. This realizes the maximal loss and arbitrarily small positive losses at each fixed clock.

A closed literal native gate word cannot implement the relative transport of any of these nondegenerate acute joins. Its normalized ambient map is $Z\mapsto aZ\bar b$ with $a,b$ Hurwitz units. If it fixes the registered base normal $N_B$, then $a=N_Bb\overline{N_B}$. In the left-trivialized tangent frame $Z=N_BY$, it acts by $Y\mapsto bY\bar b$. A Hurwitz unit has scalar part in $\{0,\pm1/2,\pm1\}$, so the cosine of this tangent angle lies in $\{-1,-1/2,1\}$. The acute normal triangle instead gives $0<\cos J<1$, since $\tan(|J|/2)=\tan(\alpha/2)\tan(\beta/2)$ for the two acute normal leg angles $\alpha,\beta$. This obstruction applies to the normalized 64-letter alphabet even before imposing literal divisibility. [Bilateral mod-4 gate encoding](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

Use the critical-line conclusion of classical RH for a positive zero $\rho=1/2+i\gamma$. The square root of $(\rho-1)/\rho$ with positive real part is $(\gamma+i/2)/\sqrt{\gamma^2+1/4}$. Choose its real part as the normal overlap $w_\gamma$. This assigns a geometric clock to the spectral label. Along zeros of increasing ordinate,
$$
\tau_\gamma=\frac1{8\gamma^2}+O(\gamma^{-4}),\qquad
|J|_{\max}=\frac1{16\gamma^2}+O(\gamma^{-4}),\qquad
\delta_{\max}=\frac1{1024\gamma^4}+O(\gamma^{-6}).
$$
The clock coordinate is reflection invariant. The angle distinguishes transport at the scale of the common clock, and taking projective fidelity turns that difference into a quadratic loss. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

At these balanced gaps the folded route can join at the waist for all sufficiently large $\gamma$. Put $\alpha=\arccos\sqrt{w_\gamma}$ and $r_0=(\sqrt2-1)/2$. The inverse-Gauss metric in the meridian–angular section is $d\lambda^2/2+r(\lambda)^2d\varphi^2$, with $r(\lambda)=(\sqrt2\cos\lambda-1)/2$. From the waist, the two legs traverse normal angle $\alpha$ along the meridian and equator respectively. Their body length sum is $\alpha(1/\sqrt2+r_0)$. Sine interpolation on the direct normal arc gives $\lambda(t)=(1-t)\alpha+O(\alpha^3)$ and $\varphi(t)=t\alpha+O(\alpha^3)$ in $C^1([0,1])$. Since $r(\lambda)=r_0+O(\alpha^2)$, the two body lengths differ by
$$
L_{\rm fold}-L_{\rm direct}=
\frac{1/\sqrt2+r_0-\sqrt{1/2+r_0^2}}{2\sqrt2\,\gamma}+O(\gamma^{-3}).
$$
The coefficient is positive. Traversal at the same constant actual arclength speed gives different durations even when the normal clocks agree.

### Error in recovering the normal clock from transport {#ou-body-normal-clock-transport-inverse}

`ARGUED` For the balanced split $u=v=\sqrt w$, put $\tau=-\log w$ and use the orientation with $J\ge0$. The two readouts of the relative transport are
$$
S(\tau)=\sin J=\tanh(\tau/2),\qquad
D(\tau)=\sin^2(J/2)=\frac{1-\operatorname{sech}(\tau/2)}{2}.
$$
For $0\le\tau\le H$ and a scalar report with absolute error at most $\xi$, the optimal estimator is the midpoint of the compatible clock interval. For either readout $Z$, let $G_Z=Z^{-1}$ and $d_Z=\min(2\xi,Z(H))$. Its worst error is half the largest increment of $G_Z$ across a readout interval of width $d_Z$. The midpoint of the two endpoint readouts supplies a report that attains this lower bound.

For the signed sine, $G_S(s)=2\operatorname{artanh}s$ is convex, so the worst interval is at the upper endpoint. Its exact error is $[H-G_S(S(H)-d_S)]/2$. At fixed $H>0$ this is $2\cosh^2(H/2)\xi+O(\xi^2)$. For fidelity, $G_D(d)=2\operatorname{arcosh}(1/(1-2d))$. Its derivative decreases to one minimum and then increases, because $D'(\tau)=\operatorname{sech}(\tau/2)\tanh(\tau/2)/4$. Hence the largest increment of $G_D$ is at a range endpoint. If a readout interval straddles the derivative minimum, the derivative of its increment as the interval slides is increasing, so it cannot give a larger interior maximum. The exact error is
$$
\frac12\max\{G_D(d_D),\ H-G_D(D(H)-d_D)\}.
$$
At sufficiently small $\xi$ the lower endpoint controls this loss, giving $\sqrt{8\xi}+O(\xi^{3/2})$. The quadratic fidelity near zero therefore has a square-root inverse error. The signed sine has a finite local error gain there.

With an unknown split the two transport readouts alone only bound the clock from below. Indeed for every fixed $w$ the nondegenerate splits attain every positive magnitude up to the balanced maximum. For a reported exact nonzero signed magnitude $s$, every clock in $[2\operatorname{artanh}s,H]$ is feasible within the model, when this interval is nonempty.

If the common clock is measured independently, the fidelity also determines the unordered split. At fixed $w$, set $s_w=\sqrt w$ and $A_w=2(1+w)$. Then $u,v$ are the roots with product $w$ and sum $1+w-A_w\delta$. Put $q=\delta_{\max}-\delta$. The imbalance is $|u-v|=\sqrt{4s_w A_w q+A_w^2q^2}$. Its slope decreases on the positive $q$-range, so the widest compatible imbalance interval at error $\xi$ begins at the balanced endpoint. With $d=\min(2\xi,\delta_{\max})$, the exact minimax imbalance error is $\sqrt{4s_w A_w d+A_w^2d^2}/2$. This gives a sharp square-root certificate for how close the two legs are to balance. Exchanging the two labels preserves both reported scalars.

For the Cayley overlap $w_\gamma$ above, the continuous calibration has $d\tau_\gamma/d\gamma=-1/[\gamma(4\gamma^2+1)]$. The derivative of the signed sine along that calibration is $-1/(8\gamma^3)+O(\gamma^{-5})$, and the fidelity derivative is $-1/(256\gamma^5)+O(\gamma^{-7})$. Thus at fixed large $\gamma$, infinitesimal raw readout errors have local inverse gains asymptotic to $8\gamma^3$ and $256\gamma^5$ for the ordinate, respectively. These derivative gains concern the specified continuous calibration. The spectral label restricts the eligible ordinates to the zero set.
