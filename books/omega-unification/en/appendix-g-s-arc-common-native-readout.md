# G.8.1 Equal-Cost Native Readouts of the S Arc and Semicircle

## One acute address distinguishes the equal-duration S arc and semicircle {#ou-native-address-fifteen-s-arc}

`ARGUED` Take the centered zero–π S arc and the upper semicircle with diameter one, traversed from left to right at the same positive constant planar speed. The two half-diameter pieces of the S arc have the same total length and elapsed time as the outer semicircle. In the Hopf chart $z=2u-1+2iw$, use the section $(1+jz)/\sqrt{1+|z|^2}$ with phases on the right. Start at $(1-j)/\sqrt2$. For the connection $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$, central inversion preserves the one-form and interchanges the two S pieces with their traversal reversed, so those integrals cancel. On the outer semicircle use $z=e^{i\theta}$ with $\theta$ decreasing from $\pi$ to zero. Its integral is $-\pi/2$. The horizontal lifts therefore end at
$$
q_{\rm S}=(1+j)/\sqrt2,\qquad
q_{\rm O}=q_{\rm S}i=(i-k)/\sqrt2.
$$

On a fresh endpoint copy use address $15$, with $a=(1-i+j+k)/2$ and $b=(1-i-j-k)/2$. Hamilton multiplication gives $a q_{\rm S}\bar b=(j-k)/\sqrt2$ and $a q_{\rm O}\bar b=(1+i)/\sqrt2$. Both signed overlaps are $1/2$, and the integer representatives with norm squared two already pass the addressed denominator-four division. The fixed directed readout $H_i$ has value $-k$ at both inputs and values $-i,+i$, respectively, at the addressed outputs. Thus the same strictly acute address produces a directed chord of length two. Both readout steps carry log-overlap cost $K\log2$ in the instruction clock. Charging them equally after arrival preserves equality of the two durations. The original geometric observation uses the planar trajectory up to arrival.

With the reference direction $j$ and analyzer $k$, the signed reading $k\cdot(j\times H_i(aq\bar b))$ equals $+1$ for the S arc and $-1$ for the semicircle. In a separately calibrated prime-window observation, use this sign to select the fixed lag $s(2)$ or $s(-2)$. The finite-height score at $Q\ge4096$ then has mean gap $R_Q(2)-R_Q(-2)\ge4c$, using the actual critical-line frequencies in that score. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

### Equal cost for a common phase {#ou-native-s-arc-two-step-clock}

Allow a common right phase $h=e^{i\theta}$ at preparation and compare $q=q_{\rm S}h$ with $qi$. Put $\phi=2\theta$. For any literal address with left and right signs $\alpha,\beta$, the overlap is $(1+\alpha\cdot X)/4$, where $X=q(\beta_i i+\beta_j j+\beta_k k)\bar q$. Its coordinates at the S endpoint are
$$
X=(\beta_j\sin\phi+\beta_k\cos\phi,\ \beta_j\cos\phi-\beta_k\sin\phi,\ -\beta_i).
$$
At the outer endpoint the first two coordinates reverse sign. Equality of the overlaps therefore requires
$$
(\alpha_i\beta_j-\alpha_j\beta_k)\sin\phi
+(\alpha_i\beta_k+\alpha_j\beta_j)\cos\phi=0.
$$
One coefficient is zero and the other is $\pm2$. When both $\sin\phi$ and $\cos\phi$ are nonzero, a single common literal address cannot give equal strictly acute costs.

With outer Kun fixed, use the chronological word $(15,6)$ for $|\sin\phi|\le|\cos\phi|$ and $(5,3)$ otherwise. For the first gate $G(q)=a q\bar b$, let $G'(q)=a'q\bar b$, where $a'$ reverses the $i,j$ signs and keeps the positive $k$ sign. Its address is $10$ or $30$, respectively. The second gate $G G' G^{-1}$ has left factor $a a'\bar a$, giving address $6$ or $3$, and still has right factor $b$. Since $G$ is orthogonal, the second overlap at $G(q)$ equals the overlap of $G'$ at $q$. The two overlaps are $(1+t)/2,(1-t)/2$, with $t=\sin\phi$ or $t=\cos\phi$ up to sign. The other endpoint reverses their order. The calibrated selector ensures $|t|\le1/\sqrt{2}$, so both steps are strictly acute. They have the same total logarithmic cost on both endpoints,
$$
K\log\frac{4}{1-t^2}\in[2K\log 2,3K\log 2].
$$

The output word is $q\mapsto a a' q\overline{b^2}$, and $\overline{b^2} i b^2=k$. Its fixed Hopf reports are antipodal because the two inputs differ by right multiplication by $i$, which reverses $H_k$. The projected chirality is calibrated with the common phase. A rational ray can execute the selected two-address word on the integer seed $16X_0$ for an integer representative $X_0$, giving both legal denominator-four divisions. The calculation gives two as the minimum common literal word length for generic phase with equal gate cost and a directed transverse separation. At $\theta=0$, the one-address construction above already achieves both.

## When acute native words distinguish the S-arc samples {#ou-s-arc-confined-acute-words}

`ARGUED` Start on the selected spinor subspace $E=\operatorname{span}(1,i,j)$ at a representative $(a,b,c,0)$ with $a>0$. Use the full-imaginary registration, which collapses every pure-imaginary projective ray to the same future tip, and allow the intermediate states to leave $E$. The two literal addresses with factors $A=(1-i-j-k)/2$, $B=(1-i+j+k)/2$ in opposite orders send the input to $(0,b,\mp a,-c)$. Away from the scalar ray, one has overlap numerator $b^2+a|c|$ strictly between zero and $a^2+b^2+c^2$. At the scalar ray use the two acute addresses $(A,C)$ and $(C,B)$, with $C=(1-i-j+k)/2$, giving $1\to(1+i-j-k)/2\to i$ with overlap $1/2$ twice. Under this full-imaginary registration, every selected point reaches the common future tip. For rational word endpoints the registered relation fails transitivity. The past tip $[1]$ and the outer top $[1-i]$ both reach that tip, but their rational squared-norm classes differ. Taking the equivalence closure gives one class on the selected starts under this registration. [Carrier registration and its collapsed fibers](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)

The selected $E$ registration instead collapses the rays with both scalar and $k$ coordinates zero. For example the S sample $[5-2i-4j]$ gives the displayed letter outputs $(0,-2,\mp5,4)$ in the full future-tip fiber. None of its 288 signed Hurwitz images has both scalar and $k$ coordinates zero. Thus even allowing intermediate states outside $E$, this sample has no literal word to the selected $E$ future-tip fiber. [Selected S-arc preparation and paths](appendix-a-hopf-fiber-clocks.md#ou-s-arc-actual-spindle-metric)

Now keep every intermediate state in $E$. The scalar ray is isolated because a literal letter returning it to $E$ either fixes it, changes sign or sends it to a pure-imaginary ray. Each case fails strict acuity. For a regular S sample on the first half write $(a,-b,-c,0)$ with $(a,b,c)=(1+p^2,p,1)$ and real $p>0$. The paired sample on the other half has representative $(a,b,c,0)$ and parameter $1/p$. For $p\ne1$ the vanishing $k$-coordinate test leaves only the eight plane-preserving letters. The nonzero rows of $\bar L kR$ restricted to $E$ are signed axial rows or signed half-unit rows. Axial rows cannot vanish on this sample. Half-unit rows vanish only if $1+p^2=p+1$, whose only positive solution is $1$. The eight letters act as signed cyclic permutations. Conjugating by their tetrahedral rotation group permutes these letters, so the same exclusion applies after each allowed step.

Put $P=ab$, $Q=bc$, $R=ca$, $M=\max(P,Q,R)$, $S=P+Q+R-M$ and $N=a^2+b^2+c^2$. The four inverse pairs have unnormalized overlaps $P+Q+R$, $P-Q-R$, $Q-R-P$ and $R-P-Q$. There is always one acute pair and there are two exactly when $M>S$. One pair generates a three-ray orbit. Two different cyclic subgroups of order three generate the twelve-ray tetrahedral orbit. Indeed a subgroup containing both has order divisible by three and larger than three. Order six would give a quotient of order two, whereas the tetrahedral group is generated by elements of order three.

The paired S sample is the only other regular S sample in this orbit because the scalar coordinate has strictly largest magnitude. A cyclic coordinate permutation cannot place it back in the scalar position unless the permutation is the identity. The required even sign flip of both imaginary coordinates has order two. It is reachable precisely when two inverse pairs are acute. For $0<p<1$ this is $p^3-p^2+2p-1<0$, and for $p>1$ it is $p^3-p^2-1>0$. Each branch has a simple threshold. Equality disallows the second acute pair.

On either reachable branch, a shortest accumulated $-\log$ clock uses one letter of each pair. To verify reachability in two steps, write the first cycle as $T$ and write the second as $D T D$ with $D$ the sign flip fixing the coordinate omitted from the dominant pair product. If $D$ fixes the $i$ coordinate, the cross products $T(DTD)^{-1}$ and $T^{-1}(DTD)$ give the sign flips fixing the scalar and $j$ coordinates. If $D$ fixes the $j$ coordinate, the cross products give those fixing the scalar and $i$ coordinates. Both types must occur in any word reaching the paired sample, since either order-three subgroup alone lacks the required flip. Thus the minimal log clock is
$$
-\log\left(\frac{M^2-S^2}{N^2}\right).
$$
It diverges logarithmically on approach to either threshold from the reachable side. At the special midpoint $p=1$, two steps have best overlap product $4/9$. Three steps reach the opposite endpoint ray with product $(5/6)(2/3)(5/6)=25/54$. Exact finite search over its 24 signed plane endpoints gives this larger product as the optimum. [Native word orbit evidence](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308552755)

The exact finite clock search can be reproduced with the book replay script `books/omega-unification/replay/s-arc-confined-acute.py`.

The direct spinor overlap is $d=(a^2-b^2-c^2)/N$. On the lower real branch, equality with the best word product requires $p^8+5p^6+8p^4+4p^2-1=0$. The polynomial increases from $-1$ and is positive at the threshold. Its unique positive root is $p_*\approx0.4227578221$. The rational root theorem leaves only $\pm1$ as rational candidates, and neither is a root, so exact rational samples omit the intersection. On the upper branch the equivalent polynomial is $p^8+3p^6+4p^4+2p^3+4p^2+2p+1$, which is positive. The midpoint direct overlap is $1/3$. Hence the minimum clock agrees with the direct spinor clock exactly at the real parameter $p_*$.

The two optimal intermediate representatives at $p_*$ are $(c,-a,-b,0)$ and $(c,a,b,0)$. Either short great-circle join is orthogonal in the round spinor sphere by the overlap-product equality. The angular projections of its outgoing tangents have opposite signs because the planar determinants with the two endpoint imaginary coordinates are opposite with magnitude $ac-b^2=1$. The registered arc metric scales the meridian term by $1/2$ and the angular term by $r(\theta)^2/\sin^2\theta<1/4$. The same join therefore becomes strictly acute on the actual body. The two outward endpoint normals have overlap $-\sin(2\theta)<0$ because their imaginary unit directions are opposite and the polar angles coincide. The direct acute normal log clock is outside its domain there. [Actual body normal convention](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

## The confined gate spectrum and its geometric ambiguity {#ou-s-arc-confined-acute-spectrum}

`ARGUED` On the two generic reachable branches with $p\ne1$, use a positive address weight $w$ depending only on the spinor overlap. Let $u=(M+S)/N$, $v=(M-S)/N$, $\alpha=w(u)/(w(u)+w(v))$ and $\beta=1-\alpha$. Conjugation transports the starting inverse pairs to the available pairs at each orbit point, with the same overlaps. The resulting twelve-ray Markov kernel is right convolution on the tetrahedral rotation group with equal weight within each inverse pair. Its invariant measure is uniform.

The two nontrivial one-dimensional characters factor through the order-three quotient. Both inverse-pair averages act on each by $-1/2$. In the three-dimensional rotation representation an inverse pair around a unit axis $n$ averages to $-I/2+3nn^{\mathsf T}/2$. The two axes have squared inner product $1/9$, so the sum of the two weighted rank-one projections has trace one and product of nonzero eigenvalues $8\alpha\beta/9$. The regular representation therefore has eigenvalues
$$
1\quad(1),\qquad -\tfrac12\quad(5),\qquad
\tfrac14\pm\tfrac34\sqrt{1-\tfrac{32}{9}\alpha\beta}\quad(3\text{ each}),
$$
where parentheses give multiplicities. A reachable three-ray class has eigenvalues $1,-1/2,-1/2$. The exact midpoint $p=1$ admits extra letters in $E$ and has 24 reachable signed states, or twelve projective rays. The two-pair convolution and the displayed twelve-ray spectrum apply to the generic branches. The midpoint finite clock has the separate value above.

For the power-weight model $w_s(x)=x^s$, $s>0$, the generic twelve-ray spectral gap is asymptotic to $(4/3)(v/u)^s$ at either threshold. The ratio $v/u$ has a simple zero in distance to the threshold on the reachable side. To mark this model with zeros, take as inputs a fixed finite list of positive zero ordinates $\gamma$, a known $\kappa>0$, and the weights $w_{\kappa\gamma}(x)=x^{\kappa\gamma}$. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] identifies the zeros on this list as $1/2+i\gamma$. The instruction clock $-\log x$ gives the stated power weights. The small-scale inverse for a known branch then has a sharp Hölder exponent $1/s$ when $s\ge1$. Indeed, writing $g$ for the gap gives $\alpha\beta=3g/4-g^2/2$. Since $\beta<\alpha$, recovering $\beta$ and taking the $s$-th root of $\beta/(1-\beta)$ recovers $v/u$. Two gaps of order $\eta$ near the threshold give order $\eta^{1/s}$ inward distance separation and cannot be resolved at additive gap error $\eta$.

For each overlap ratio $r=v/u\in(0,1)$, the lower and upper branches of the real parameter $p>0$ each give one point with that ratio. This follows because $(1-r)/(1+r)=S/M$ is $p+p/(1+p^2)$ on the lower branch, increasing from zero to one, and $1/p+1/(1+p^2)$ on the upper branch, decreasing from one to zero. The two points have equal normalized spectra at all exponents, whereas their actual stereographic radii $1/\sqrt{1+p^2}$ differ. The unnormalized mean $(u+v)/2=M/N$ distinguishes them. It exceeds $9/22$ on the lower branch because the threshold is below $2/3$, and is at most $1/(2\sqrt2)$ on the upper branch by $M/N=p/(2+p^2)$. [Spectrum and branch calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308518705)

The script `books/omega-unification/replay/s-arc-acute-kernel-spectrum.py` verifies the first twelve exact traces at several pair weights.

### What changes when the S midpoint keeps the spinor sign? {#ou-s-arc-midpoint-signed-spectrum}

`ARGUED / CERT` At $p=1$, keep all 24 signed states on $E$. A state has one coordinate of magnitude two and two of magnitude one, up to the shared normalization. Label it by the large coordinate $j$ and its three signs. From $(2,-1,-1)$, one address at overlap $5/6$ moves the large coordinate to each of the other two positions while retaining all signs. Two addresses at overlap $2/3$ each flip one of the two small coordinate signs. Conjugation by the plane-preserving subgroup and simultaneous overall negation give the same rules at each signed state.

Let $h=w(2/3)>0$, $l=w(5/6)>0$ and $Z=4h+2l$. The Fourier character that assigns sign $\epsilon_i\in\{-1,1\}$ to flipping the $i$-th coordinate sees a three-dimensional block with diagonal $2h\sum_{i\ne j}\epsilon_i$ and off-diagonal entries $l$, all divided by $Z$. For a character with zero negative signs its unnormalized eigenvalues are $Z$ and $4h-l$ twice. For three negatives they are $2l-4h$ and $-4h-l$ twice. For one or two negatives the diagonal has one nonzero entry $B=4h$ or $B=-4h$, respectively. Each case occurs three times and gives the unnormalized eigenvalues

$$
-l,\qquad \frac{B+l\pm\sqrt{(B-l)^2+8l^2}}{2}.
$$

The even characters describe the projective quotient. The odd characters resolve the retained spinor sign. The largest nonconstant eigenvalue is the positive branch with $B=4h$. The smallest is $(-4h-l)/Z$. For the competing negative branch with $B=-4h$, use $\sqrt{(4h+l)^2+8l^2}<4h+3l$. For positive branches, increasing the distinguished diagonal increases the largest eigenvalue. In particular the branch with $B=4h$ lies above both $4h/Z$ and $2l/Z$.

Writing $x=h/l$, the signed nonconstant spectral radius is

$$
\max\left\{\frac{1+4x+\sqrt{(4x-1)^2+8}}{4+8x},\ \frac{1+4x}{2+4x}\right\}.
$$

The first term dominates for $x\le1/2$ and is strictly decreasing there. The second dominates and increases for $x\ge1/2$. The optimum is $3/4$ at $x=1/2$. For the power weights $w(t)=t^s$, the optimal exponent is $\log2/\log(5/4)$. The signed absolute spectral gap is $(4/3)(4/5)^s+O((4/5)^{2s})$ at large $s$. The even sector alone gives leading gap $(8/3)(4/5)^s$. The exact replay verifies the literal signed graph and the first 24 traces at five weights.

## A rational common-address readout of equal-duration orthogonal returns {#ou-actual-rational-common-address}

`ARGUED` Take the actual one- and two-right-join routes with the same endpoints, duration, and principal return angle. Close them with the same return path. Tangent transport on their Gauss-normal paths gives the actual Levi–Civita returns. In a common oriented frame let $k$ be the endpoint axis. The positive-real spin lifts are $q_j=w+v_j$. Their imaginary parts have the same norm $r$, with $v_2\cdot k=0$ and $|v_3\cdot k|=a$, where $a^2=1/95626$. [Actual equal-duration routes and signed returns](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

Put $\alpha=i+j+k$. Address $30030$ acts by $Gq=gq\bar g$ for $g=(1+\alpha)/2$. It cycles $i\to j\to k\to i$, giving an integral coordinate permutation and exact denominator-four division on integer spinors. Its overlap is $1-(3r^2-(\alpha\cdot v)^2)/2$. A single common roll about $k$ can arrange $\alpha\cdot v_3=\epsilon\alpha\cdot v_2$ for a sign $\epsilon=\pm1$. Write $u_2,u_3$ for the transverse projections. Choose the sign with larger $|u_3-\epsilon u_2|$ so its square is at least $2r^2-a^2>a^2$. Under the common roll, $(i+j)\cdot(u_3-\epsilon u_2)$ has amplitude greater than $a$ and can cancel $v_3\cdot k$. Both gate overlaps are then equal and lie in $[1-3r^2/2,1-r^2/2]\subset(0,1)$. Charging the same logarithmic cost at both arrivals preserves equality of the durations.

The axial reading after the gate is $i\cdot H_i(Gq)=k\cdot H_k(q)=w^2-r^2+2(v\cdot k)^2$. With common threshold $w^2-r^2+a^2$ the signed scores are $-a^2,+a^2$. In terms of probe energy, a unit probe $e$ has $|qe\bar q-e|^2=4(r^2-(v\cdot e)^2)$. The summed displacement energy of $i,j$ has gap $4a^2=2/47813$. Each sum over three orthonormal probes gives $8r^2$, independent of the return axis.

### Rational preparations with exactly equal address costs {#ou-actual-rational-common-address-cayley}

Let $P(v)=\alpha(\alpha\cdot v)/3$ and $E=\alpha^\perp$. The imaginary projections on $E$ have the same length. An oriented plane rotation $R$ sends the first projection to the second. For rational $\tau$ put $Jv=\alpha\times v$ and approximate $R$ on $E$ by $R_\tau=[(1-3\tau^2)I+2\tau J]/(1+3\tau^2)$. This rational Cayley family is dense in the rotation circle. Approximate $q_2$ by a unit rational spinor $w'+u$ using stereographic coordinates. Set the second spinor to $w'+R_\tau(I-P)u+\epsilon Pu$. They have the same real part, norm, and squared inner product with $\alpha$, so their address overlap is exactly equal. The Hopf reading on unit spinors is $2$-Lipschitz. Approximating each preparation to within $a^2/4$ preserves at least $a^2/2$ margin on either side of the original threshold.

Clear denominators in the rational preparations to execute the integer address. The actual routes supply the target return spinors, and the rational preparations reproduce their signed classification. Use that sign to select one of two fixed lags in an independently prepared prime window. The finite-height mean gap is at least $4c$ for $Q\ge4096$, where $c$ is the window's slope lower bound. [Finite-height prime window on the critical line](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

## Two loop orderings with identical step-by-step clocks {#ou-actual-rational-loop-order-address}

`ARGUED / CERT` Use the two normal triangles $L,R$ with common base $n_0=(1,7,0,0)/5$ and vertices $n_1=(-1,7,0,0)/5$, $n_2=(1,0,7,0)/5$, $n_3=(1,0,0,7)/5$. For the loops $0,1,2,0$ and $0,1,3,0$, use the inverse Gauss paths of the minor normal arcs. Interchanging the last two coordinates is an isometry of the body and exchanges the two loops. On a normal edge $n\to p$, put $c=n\cdot p/2$, $u=p-cn$, and $b=|u|^2/2$. Subdivide by

$$
n(t)=\frac{(1-bt^2)n+2t u}{1+bt^2},\qquad t_j=\frac{j}{4(1+c)},\quad j=0,\dots,4.
$$

Corresponding subedges of the two loops have equal normal overlap and actual length. Exact rational arithmetic gives minimal successive overlap $733/835$. The subedge rotations use the same normal plane as their original edge and compose to its rotation. Thus the two loop orderings have identical step-by-step clocks. Their return traces also agree. [Rational normal triangles and return matrices](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

At each vertex identify the tangent plane with the imaginary quaternions by left multiplication by $n/\sqrt2$. For the rational relative tangent rotation matrix $M$ of a short subedge, its positive-scale spin coordinates are $(1+\operatorname{tr}M,M_{32}-M_{23},M_{13}-M_{31},M_{21}-M_{12})$. At subedge normal angle $\beta$, the operator distance of the relative tangent rotation from the identity is at most $4\sin(\beta/2)<2$. The continuous lift therefore takes the positive-real branch throughout the subedge. Multiplying these spin numerators in path order and reducing by positive factors gives $(50,0,7,1)$ and $(50,0,-1,7)$ for the loops. With $LR$ denoting first $R$, then $L$, the two normalized return spinors are $(50,1,6,8)/51$ and $(50,-1,6,8)/51$.

Prepare the two return spinors as primitive integer inputs. Address $55$ uses half-units $(1-i-j+k)/2$ and $(1-i+j-k)/2$ on the left and right. Its denominator-four Hamilton product gives $(6,1,8,50)$ and $(6,-1,8,50)$. Both signed overlaps are $749/2601$, strictly acute, so the appended logarithmic costs agree. The $k$-coordinate of $H_i$ on the normalized outputs is $4/2601$ and $-196/2601$. Centering at $-96/2601$ gives $+100/2601$ and $-100/2601$. The paths through the graph use the edge-dependent normal rotations. The literal address acts on the prepared return spinors.

### Keeping inverse pairs at a two-event reflection cut {#ou-actual-rational-loop-crossing-filter}

ARGUED. At the common root, let a marked event have probability $p>0$, and let it choose one return $U$ above or its inverse with equal probabilities. In the signed two-copy representation it applies $U\otimes U$ to both copies with one draw. This gives a reversible marked kernel and the ordinary unconditioned two-step positive form. For a two-event root crossing, keep each equal-orientation history with probability $a$ and each opposite-orientation history with probability $b$, where $0\le a,b\le1$. This filter is invariant under reversal and all four histories have the same elapsed duration.

The unnormalized crossing operator on the root fiber is
$$
\frac{p^2}{4}\Bigl(a[(U^2)^{\otimes2}+(U^{-2})^{\otimes2}]+2bI\Bigr).
$$
If $\varphi$ is the return rotation angle, $\cos\varphi=2399/2601$. The eigenvalues of $U\otimes U$ have phases $j\varphi$ for $j=0,\pm1,\pm2$. The two-step filter therefore has eigenvalues $p^2[b+a\cos(2j\varphi)]/2$. In this example $\cos(2\varphi)>0$ and
$$
\cos(4\varphi)=-\frac{734079509599}{45767944570401}<0.
$$
Thus the root crossing form is positive semidefinite exactly when $b\ge -a\cos(4\varphi)$. With $a=1,b=0$ the test $(e_1\otimes e_1-e_2\otimes e_2)/\sqrt2$, for two orthonormal directions perpendicular to the rotation axis, gives a negative value. Normalizing by a positive probability of accepting the crossing preserves its sign. The unconditioned choice $a=b=1$ retains the positive pairing.

For the same filter on $r$ signed tangent copies, every integer phase $j\varphi$ with $|j|\le r$ occurs. Thus positivity at depth $r$ requires $b\ge a\max_{|j|\le r}[-\cos(2j\varphi)]$. Positivity at every depth holds exactly when $b\ge a$. Indeed $2\cos\varphi=4798/2601$ is rational and is not an integer. A rational algebraic integer would have to be an integer, so $e^{i\varphi}$ has infinite order and the phases $2j\varphi$ are dense modulo $2\pi$. The maximum converges to one.
