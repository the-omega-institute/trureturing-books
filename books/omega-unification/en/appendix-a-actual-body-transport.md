# G.9 Actual Arc-Body Registration and Tangent Transport

## The global rational projective reflection of the minimal arc body {#ou-revolved-projective-reflection}

`ARGUED` Use the actual meridian equation of [quantum geometry §30.4.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md). Let $V$ be the two-coordinate transverse blind plane for the three-dimensional spindle, or the whole imaginary quaternion space for its four-dimensional analogue. For a nonzero projective spinor $q=[a+b]$ with $a>0$ and $0\ne b\in V$, write $x=a/\sqrt{a^2+B}$, $y=\sqrt B/\sqrt{a^2+B}$, $v=b/\sqrt B$ and $B=b\cdot b$. A boundary readout in the actual causal coordinates is

$$
U=\frac{1+y-x}{2},\qquad W=\frac{x+y-1}{2}v.
$$

Since $x^2+y^2=1$, the radial width $r=|W|$ obeys $(U-1/2)^2+(r+1/2)^2=1/2$. Conversely, for an ordinary boundary point use $x=1+r-U$, $y=U+r$, $v=W/r$. It has positive $x,y$ and lies on the unit circle of the labelled meridian. The scalar ray gives the past tip. All pure-imaginary rays give the future tip. Collapsing the pure-imaginary projective subspace to that one tip yields a continuous bijection from the compact projective quotient to the real revolved boundary, hence a homeomorphism. The solid interior has an additional relative radial coordinate.

The stated past–future map $(U,W)\mapsto(1-U,W)$ interchanges $x,y$ with $v$ preserved. Its global homogeneous rational realization on ordinary rays is

$$
F(a+b)=B+ab,\qquad F(F(q))=aBq,\qquad N(F(q))=B N(q),\qquad N(q)=a^2+B.
$$

For integer quaternions $q$, $F(F(q))=aBq$ and $N(F(q))=B N(q)$ are respectively the frozen theorems [`meridian_reflect_twice`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_twice) and [`meridian_reflect_dot`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_dot). Both sides of each are homogeneous of degree four in the coordinates, so for rational coordinates one multiplies by a common denominator $m\ne0$, applies the theorem and divides by $m^4$. All theorems cited on this page are statements about integers or integer quaternions. Their strict-backend records use only `OmegaInit` and `OmegaMath` with no axioms, while the official backend records `propext`. General real coordinates are not covered by Lean. They follow by direct expansion and remain `ARGUED`. The existing Omega ternary heap realizes this gate on an ordinary ray by $[b,q,1]=[b\bar q]=[B+ab]$, selecting the imaginary part $b$ of the current state (integer case: [`meridian_reflect_heap`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_heap)). Every rational ray has an integer representative, and when $a\ne0$ and $B\ne0$ two applications return the original ray ([`meridian_reflect_ray_twice`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_ray_twice)). With the two tips exchanged separately, this is a projective involution, including on the rational boundary carrier. In the affine ray chart $t=b/a$ it is the rational inversion $t\mapsto t/(t\cdot t)$, with $0$ and infinity interchanged in the compactification. The formula also recovers the exact book chord-slope rule: $x=2m/(1+m^2)$, $y=(1-m^2)/(1+m^2)$, and replacing $m$ by $(1-m)/(1+m)$ exchanges the two entries. The named half-beat rays $[1+i]$, $[1+j]$ are fixed at the waist and have squared-norm class two. Ordinary rational rays can have algebraic real body readouts. The continuous past–future map on the projective quotient is well defined because the pure-imaginary tip has been collapsed.

The radial equivalence has a complete rational invariant. Set $J=a^2B/(a^2+B)^2$, equal to $x^2y^2$. For positive squared magnitudes $A,B,C,D$ one has the exact factorization

$$
AB(C+D)^2-CD(A+B)^2=(AD-BC)(BD-AC).
$$

For arbitrary integers $A,B,C,D$, [`radial_invariant_eq_iff`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.radial_invariant_eq_iff) proves that $AB(C+D)^2=CD(A+B)^2$ exactly when $AD=BC$ or $BD=AC$. For rational values, clear the denominators of $(A,B)$ and of $(C,D)$ separately; when $A+B,C+D\ne0$ the first equation is equality of $J$. For positive squared magnitudes the two cases say that the squared radial ratios agree or are reciprocal, and a positive number is determined by its square. Thus two positive radial ratios give equal $J$ precisely when they agree or are reciprocal. The real case follows from the factorization above. Together with the oriented transverse direction, this identifies exactly the original ray and its past–future reflection. The invariant determines the actual width through $r=(\sqrt{1+2\sqrt J}-1)/2$, and its maximum $1/4$ occurs exactly at the waist.

There is a precise comparison with cross-meridian spinor geometry. For $q=(a,b),p=(c,d)$ set $B=b\cdot b$, $D=d\cdot d$, $z=b\cdot d$. The homogeneous dot gives $F(q)\cdot F(p)=BD+acz$. Its squared change satisfies

$$
(F(q)\cdot F(p))^2-BD(q\cdot p)^2=(BD-a^2c^2)(BD-z^2).
$$

For integer $q,p$ this identity is [`meridian_reflect_gram_change`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_gram_change). It is homogeneous of degree four in $q$ and in $p$, so clearing each denominator and dividing back gives the rational case, while the real case follows by expansion. After division by $BDN(q)N(p)>0$ this is the exact change of projective fidelity. For nonzero integer $q,p$ with $B,D\ne0$, [`meridian_reflect_kappa_iff`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_kappa_iff) proves that the fidelity is unchanged exactly when $BD=a^2c^2$ or $BD=z^2$; fidelity depends only on the rays, so this covers rational rays. With $a,c>0$ the first case means that the two positive radial ratios are reciprocal, and the second that the imaginary directions are collinear, where the direction factor vanishes. For noncollinear imaginary directions the overlap therefore is preserved precisely when the two positive radial ratios are reciprocal. Its increase or decrease follows from the first factor. The actual Euclidean boundary metric has a different transverse scale: put $x=\cos\theta$, $y=\sin\theta$ and $r(\theta)=(\cos\theta+\sin\theta-1)/2$. Since $U'^2+r'^2=1/2$, the induced line element is $d\theta^2/2+r(\theta)^2d\Omega_V^2$, where $d\Omega_V^2$ is the unit direction-sphere metric. It is invariant under $\theta\mapsto\pi/2-\theta$. The meridian factor implements constant geometric arc speed for constant angular speed. The round spinor line element has transverse factor $\sin^2\theta$, which generally differs across the reflection. The two exact metric readings specify the geometric condition for an actual path-clock registration.

**Which native actions descend through this quotient?** `ARGUED` Write $\rho$ for the boundary registration above, and let $E=\mathbb R1\oplus V$, with $\dim V\ge2$. An orthogonal automorphism $L$ of $E$ makes $\rho L$ constant on the collapsed fiber $\mathbb P(V)$ exactly when $L(V)=V$. Indeed an invertible linear map sends distinct rays to distinct rays, so the whole image of $\mathbb P(V)$ cannot lie in an ordinary singleton fiber. It must remain in the collapsed fiber, and equal dimension gives equality. Conversely, preserving the sole nonsingleton fiber respects the equivalence relation. Orthogonality makes this equivalent to preserving the scalar ray. For a native operator initially defined on all quaternions, applying this criterion to a selected $E$ also requires $L(E)=E$.

Put $S=\{(1+\alpha_1i+\alpha_2j+\alpha_3k)/2:\alpha_j=\pm1\}$. On the whole-imaginary-space analogue, a native word endpoint $L(q)=Aq\bar B$, $A,B\in H$, descends exactly when

$$
L(1)=A\bar B=\pm1,\qquad A=\pm B,\qquad L=\pm\operatorname{Ad}_B.
$$

Here $H=Q_8\cup\{(\pm1\pm i\pm j\pm k)/2\}$ is the existing Hurwitz unit group, with $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. For $s=(1+i+j+k)/2$, the relations $s^3=-1$ and $sQ_8s^{-1}=Q_8$ give the three cosets $Q_8,Q_8s,Q_8s^2$ and their 24 elements. Native words generate all of $G=(H\times H)/\{\pm(1,1)\}$: ratios of two letters with a common second factor give $(u\bar v,1)$. The Hamming-distance-two ratios generate $Q_8$, while $u=s,v=\bar s$ gives $s^2$, where $s=(1+i+j+k)/2$ and $s^3=-1$. These ratios therefore generate $H$, and the same argument applies on the right. Conjugation $H\to\mathrm{SO}(3)$ has kernel exactly $\{\pm1\}$; its image consists of the four even sign changes from $Q_8$ and the three cyclic coordinate permutations from $s$. Thus exactly 24 signed word operators, or 12 projective actions, descend on the full-imaginary boundary. They act as $(U,W)\mapsto(U,R_BW)$, preserve the boundary metric above, fix both tips, and commute with $F$ because they preserve the scalar coordinate and imaginary squared norm. Since $F$ exchanges the tips, it is not one of these native actions.

For a single address both factors belong to $S$ and have scalar part $1/2$, excluding $A=-B$. Precisely the **8 of 64** letters with $A=B$ descend on this larger boundary. On the original selected $V=\operatorname{span}(i,j)$ one additionally needs $R_B(V)=V$. In the even-sign cyclic-permutation group, both nontrivial coordinate cycles move the $k$-axis. Only the four diagonal rotations $\operatorname{Ad}(Q_8)$ preserve the plane. The selected spindle therefore has 8 signed compatible word operators, or 4 projective actions; each equal-factor single letter is a nontrivial three-cycle, so **0 of 64** single letters qualifies globally. Even a word with a compatible net endpoint can have intermediate instructions leaving the selected plane. This classification changes neither the full alphabet nor its instruction paths.

**When does the same addressed clock survive reflection?** For a positive conjugation representative $L=\operatorname{Ad}_B$, write an ordinary ray as $q=a+b$, with $a>0$, $D=b\cdot b>0$, $N=a^2+D$, and $c=b\cdot R_Bb/D$. Applying the existing $F$ overlap formula to $q,Lq$ gives the raw normalized signed overlaps

$$
u=\frac{a^2+Dc}{N},\qquad u_F=\frac{D+a^2c}{N},\qquad
u_F-u=\frac{(D-a^2)(1-c)}{N}.
$$

When both edges belong to the actual acute domain $0<u,u_F<1$, injectivity of $-\log u$ makes clock equality equivalent to $D=a^2$ or $c=1$. The latter means $R_Bb=b$: a fixed edge of overlap one, excluded by the acute rule. The exact equality domain for nontrivial common-acute edges is therefore the waist. Every nonidentity such conjugation has moved directions with $0<c<1$, arbitrarily near a fixed axis; choosing unequal scalar and imaginary magnitudes there gives two acute edges with unequal clocks. The real projective waist contains every direction; the rational projective waist includes points such as $[1+i]$, but contains no rational unit spinor, since that would require rational $a$ with $a^2=1/2$. Although $F$ preserves rational rays, it need not preserve the subset admitting rational unit normalization.

Clock inequality also occurs with rational unit states on both sides. Take address $30030$, conjugation by $s$, with $q=(3+4i)/5$ and $Lq=(3+4j)/5$. The positive unit representatives of their reflected rays are $(4+3i)/5$ and $(4+3j)/5$. Hence

$$
u=9/25,\qquad u_F=16/25,\qquad
\tau=\log(25/9),\qquad \tau_F=\log(25/16).
$$

All four points lie in the selected $i,j$ plane; this local edge example does not make the address a global plane-preserving action. The ordinary formula is not evaluated at the tips: positive conjugation fixes a scalar input with overlap one, whereas distinct pure-imaginary directions can have positive acute duration although both registered endpoints are the future tip. The operator $-\operatorname{Ad}_B$ has the same projective endpoint action as the positive representative but reverses the raw signed overlap, so the two cannot be interchanged in the acute clock. A word endpoint also does not determine the sum of its instruction clocks. The boundary-metric isometry, signed overlap, word endpoint and summed instruction clock thus have distinct scopes; descent of the complete weighted kernel is tested [below for the stationary observation](#ou-boundary-native-observation).

The finite connector group has an intrinsic arithmetic limit. Every rational projective similarity has a positive rational squared-norm multiplier, so any finite alphabet of such maps and their inverses can change squared-norm class only by an element of a finite subgroup generated by those classes. The actual boundary reflection has multiplier $[B]$ varying with direction. On rational unit inputs this realizes infinitely many classes even for the two-coordinate blind plane. For any nonzero small rational vector $t\in V$, the unit spinor

$$
q=\frac{1-t\cdot t+2t}{1+t\cdot t}
$$

has positive scalar and imaginary norm-square class $[t\cdot t]$. Rescaling $t$ rationally preserves its class. The classes of $m^2+1$ for positive integers $m$ are infinite: otherwise let $m$ be the product of the finitely many primes in their square-free representatives. Then $m^2+1$ is coprime to them and would be a square, contrary to $m^2<m^2+1<(m+1)^2$. For example $q=(2+i+2j)/3$ is rational unit and has reflected ray $[5+2i+4j]$ of norm-square class five. The native alphabet preserves every class, and the binary-octahedral half-beat extension with multipliers one and two cannot reach this ray from that input. The exact nonlinear rational reflection supplies the full directional rule on the glued boundary. Its compositional kernel identities have integer polynomial formulations suitable for the strict Omega arithmetic ledger.

The homogeneous quadratic degree is minimal for a polynomial ray representative on the ordinary domain when $\dim V\ge2$. The coordinates $(B,ab_1,\ldots,ab_d)$ have no common polynomial factor, since the greatest common divisor of the last entries is $a$ and $B$ is independent of $a$. Any polynomial tuple representing the same ray on the rational open domain has all corresponding two-by-two minors zero identically, by polynomial identity on a Zariski-dense set. It is therefore a polynomial multiple of this relatively prime tuple, which forces its degree to be at least two and forces it to vanish on the scalar tip. This gives an exact arithmetic reason for the separate tip rule.

### Acute word reachability and the collapsed tip {#ou-boundary-full-acute-orbits}

`ARGUED` Allow the intermediate spinors to range over all four coordinates and impose the strict overlap guard at each literal address. The reachable signed states from any unit spinor exhaust its bilateral Hurwitz orbit. For a pure left multiplier $h$ from the eight factors of real coordinate $1/2$, write $h=ca$ with the same kind of factors. Reverse one imaginary sign of $h$ to obtain $a$, and take $c=h\bar a$. The pair of addresses $(a,b)$ and $(c,\bar b)$ reaches $hq$ from $q$. Its overlaps are $\langle b,x\rangle$ and $\langle b,y\rangle$, where $x=\bar q a q$, $y=\bar q\,\bar a\bar c a\,q$. The real coordinates of $x,y$ and their inner product all equal $1/2$. Their imaginary unit directions $X,Y$ thus satisfy $X\cdot Y=1/3$.

The four antipodal unit cube diagonals have second-moment sum $4I/3$. One diagonal $\epsilon$ therefore gives $(X\cdot\epsilon)(Y\cdot\epsilon)\ge1/9$. Choose its sign so the two factors $s=X\cdot\epsilon$ and $t=Y\cdot\epsilon$ are positive. With $b=1/2+(\sqrt3/2)\epsilon$ the product of the two instruction overlaps is $(1+3s)(1+3t)/16\ge1/4$. If a step has overlap one, it fixes its current spinor and can be dropped. The other overlap is then $1/2$. This implements one pure multiplier in at most two strictly acute instructions with clock at most $2\log2$. Quaternionic conjugation supplies the same bound on the right.

A Hurwitz unit is a product of at most two literal factors except for $-1$, which is their common third power. For axial units choose a first factor with the matching axial sign. Negative-real half-units are squares. Simultaneous sign reversal of the two operator factors removes a factor $-1$ at the expense of changing the other factor's sign. Thus every signed orbit endpoint is reachable in at most eight strictly acute instructions and clock at most $8\log2$. [Exact factor and overlap proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308936394)

After registration, the direct word relation fails transitivity. The past tip $[1]$ and the outer top $[1-i]$ each have a word to the future tip, by reaching $[i]$ and $[i+j]$ respectively. Their rational square classes differ, so no word joins them before registration. The equivalence generated by registered word endpoints merges exactly the projective Hurwitz orbits that meet the pure-imaginary fiber. Its merged class consists of the twelve sections $\{[q]:\langle h,q\rangle=0\}$, where $h$ ranges over the Hurwitz unit rays. This follows from $\operatorname{Re}(Lq\bar R)=\langle\bar L R,q\rangle$. Outside the union each orbit remains its own class. The entire selected plane $E$ belongs to one section since left multiplication by $k$ takes it into the pure-imaginary fiber.

### The sharp overlap threshold and the large-mark spectral gap {#ou-boundary-native-acute-spectral-gap}

`ARGUED` Use a complete native orbit of a unit spinor, allowing all four coordinates at intermediate steps. An address with signed overlap $u$ is admitted when $0<u<1$. The signed overlap on rays uses one signed lift of the input and its image under the same address, so changing the lift preserves $u$. Let $U$ be the largest admitted overlap and let $B$ be the greatest threshold for which the edges with $u\ge B$ connect the orbit. Every orbit has $B\ge1/2$. Equality holds precisely when the starting spinor normalizes the Hurwitz unit group.

For an address $((1+\alpha)/2,(1+\beta)/2)$, the overlap is $(1+x\cdot\beta)/4$ with $x=\bar q\alpha q$ and $\|x\|^2=3$. Given either product of the three signs of $\beta$, the maximal dot product is at least $\sum_i|x_i|-2\min_i|x_i|\ge\max_i|x_i|$. If $x$ is outside the cube diagonals this bound is strictly greater than one, and Cauchy's inequality excludes overlap one. Let $S=\{h\in H\mid\operatorname{Re}h=1/2\}$ be the eight positive-real-part half-units used as literal factors. For the representative $(1+\beta)/2\in S$, the product of the three signs of $\beta$ labels its nontrivial coset in $H/Q_8$, since conjugation cycles the axes in one of two directions. Negating the representative preserves its coset. Read the sign product after choosing the positive-real-part representative.

Matching two unoriented cube diagonals makes the conjugation octahedral. Orient both with mutual dot product $1/3$. The octahedral group is transitive on the first oriented diagonal, and its stabilizer cycles the other three with that dot product. Matching two independent vectors then determines the rotation. It preserves the Hurwitz units. Thus a spinor outside the normalizer gives at least six left factors represented among addresses with $u>1/2$, each paired with both right coset labels. The same argument applies on the right. Either projection of the strong-address subgroup generates $H$. Two distinct selected factors in one coset have ratio a noncentral element of $Q_8$, and conjugating it by a half-unit supplies all axes. The half-unit also generates the order-three quotient.

A subgroup of $H\times H$ surjective on both sides arises by equating isomorphic quotients. Indeed the elements paired with identity on either side form normal kernels, and pairing across the subgroup defines the quotient isomorphism. Any proper normal subgroup of $H$ is contained in $Q_8$. An element outside $Q_8$ has a noncentral commutator with a coordinate unit, and its conjugates generate $Q_8$. Hence a proper subdirect subgroup would identify the order-three labels on both sides because the image of $Q_8$ is the unique Sylow two-subgroup in each nontrivial quotient. The two right labels available from the same left factor rule this out. The strong-address subgroup is the full product, so $B>1/2$. In the normalizer case the signed orbit is $qH$, with only $1/2$ as an eligible overlap. Every increment $h\in S$ occurs. An increment with real part $-1/2$ has negative overlap and fails the signed acute guard. Flip one imaginary sign of $h$ to get $a\in S$, so $c=h\bar a$ has real part $\langle h,a\rangle=1/2$, and choose factors with $q^{-1}Lq=c,\ \bar R=a$. These increments generate the orbit. [Sharp threshold and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313485171)

For the normalized kernel $P_s$ with overlap weight $u^s$, $s\ge0$, the signed or projective orbit has uniform stationary law because conjugation permutes the addresses and preserves overlaps. A spanning tree of edges with $u\ge1/2$ gives a uniform gap bound $1-\lambda_2(P_s)\ge 2^{-s}/(32\cdot288\cdot287)$. For each pair of vertices, Cauchy's inequality bounds its squared difference by at most 287 times the sum of tree-edge squares. Each tree edge has conductance at least $2^{-s}/(n Z_s)$ for orbit size $n\le288$ and weighted row sum $Z_s\le64$. Each inverse pair acts on cycles of length three, or fixes a state where the guard excludes it. Hence $P_s\ge-I/2$. These estimates apply within an orbit or orthogonally to the orbit-constant functions in a mixture. [Uniform gap and signed spectral bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313202990)

On one fixed orbit, let $m_U$ count its top-overlap addresses per vertex. Form the components of the graph with overlap strictly above $B$. On functions constant on those components, use the counting Laplacian of only the overlap-$B$ addresses with uniform original vertex mass. Thus each component has mass equal to its size divided by the orbit size, and every address contributes separately. Denote its first positive eigenvalue by $\Lambda_B$. Then

$$
1-\lambda_2(P_s)=\frac{\Lambda_B}{m_U}(B/U)^s(1+o(1))
\qquad(s\to+\infty).
$$

Scaling the unnormalized form by $B^{-s}$ makes its larger weights diverge and its smaller weights vanish. A component-constant trial function gives the upper bound $\Lambda_B$. A convergent subsequence of unit mean-zero minimizers with bounded scaled energy must become constant on each component. Keeping the critical weights gives the matching lower bound. The row sum is $m_U U^s(1+o(1))$. This remains valid when $B=U$, in which case the strict-above graph has only singletons. The frozen theorem `riemannHypothesis` in `D5.S3.Zeros.GRH` places each nontrivial zero of $\zeta$ on the critical line. In this pure-power kernel, fix $\kappa>0$ and use $s=\kappa\gamma$ as the model calibration at positive ordinates $\gamma$. Along a sequence of positive ordinates tending to infinity, one has $s\to\infty$ and the fixed-orbit rate is $\exp[-\kappa\gamma\log(U/B)]$. The prefactor uses the overlaps of that fixed orbit. [Large-mark gap and component masses](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313335318) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### The worst large-mark gap and its normalizer profile {#ou-boundary-native-acute-minimax-gap}

`ARGUED` Let $\delta_T=1/2$ on signed spinors and $\delta_T=1$ on projective spinors. This is the gap of the uniform walk $T$ by the eight scalar-$1/2$ Hurwitz half-units, using antipodal-even functions in the projective case. The infimum of the whole-orbit gap over seeds is $3\delta_T/(2^s+3)$ for all sufficiently large $s$. It is approached by free seeds tending to a normalizer element. Every individual orbit then has strictly larger gap.

Lift a function on the orbit of $q$ to $F(g)=f(gq)$ on $G=(H\times H)/\{\pm(1,1)\}$, with uniform group mass and even parity under the central antipodal map in the projective case. The $64$ literal addresses give right-convolution increments with weights $w_a=u_a^s$ under the strict guard and zero elsewhere. Write $Z=\sum_a w_a$. The unnormalized energy is $\frac12\sum_a w_a\|F(\cdot a)-F\|_2^2$.

A sequence of unit mean-zero minimizers with bounded $2^s$-scaled energy must have seeds tending to the normalizer. Otherwise the limiting seed has generating addresses with $1/2<u_a<1$ and their scaled weights diverge. Those translations force every limiting minimizer to be constant. Left multiplication by the inverse of a normalizer element permutes the alphabet, so near such an element take $q=\exp(v)$ near $1$. At $q=1$ the guard discards exact identity edges and the gap is $\delta_T$. For small nonzero $v$, the equal-factor overlaps are $1-O(\|v\|^2)$. Either all eight are eligible or two are excluded on one of the four imaginary diagonal axes. The eligible factors generate the diagonal stabilizer $K$ of $1$ in $G$, since two different factors of the same nontrivial $H/Q_8$ label have a noncentral quaternion ratio. Bounded scaled energy forces the limit to be constant on each coset $gK$.

The 24 addresses whose factor signs differ at one coordinate satisfy $u_a(\exp(v))=1/2+d_a\cdot v+O(\|v\|^2)$, where $d_a=-\alpha\times\beta/2$ and $\alpha,\beta$ are the two imaginary sign triples. These gradients are the twelve directions $(0,\pm1,\pm1)$ and cyclic permutations, each twice. If $s\|v\|\to\infty$, some fixed critical address on a subsequence has $d_a\cdot v\ge c\|v\|$ and again has divergent scaled weight. This address and $K$ generate $G$, because its image of $1$ is a half-unit $h$, and adjoining $(h,1)$ and its $K$-conjugates supplies the four half-units of one coset label.

If $sv\to t$ is finite, let $m$ be the number of eligible equal-factor addresses, fixed along a subsequence. Then $Z\to m$. A function constant on $gK$ has the form $F(g)=f(g1)$. At a fixed $g1=x$, write $g=(xb,b)$ with $b$ uniform up to sign. The image under a critical right increment is $x\,b h\bar b$, with $h$ a half-unit. This is uniform over the four half-units of its label. The two label classes are mutual inverses, which makes their averaged squared differences equal under uniform $x$. Hence each critical right increment contributes twice the $T$-energy to the integrated squared difference. The sum of the limiting scaled weights is $8C(t)$, where

$$
C(t)=\cosh(2t_1)\cosh(2t_2)+\cosh(2t_1)\cosh(2t_3)+\cosh(2t_2)\cosh(2t_3).
$$

Retaining only the critical terms for limiting minimizers gives a lower bound on $2^s(1-\lambda_2)$ of $8C(t)\delta_T/m$. For an upper bound use the $T$ eigenfunction with gap $\delta_T$ on $g1$. This descends to the orbit of $q$ near $1$, because its stabilizer is contained in $K$ in the signed case, and in $K$ times the central antipodal subgroup in the projective case. The equal-factor energies vanish on this test function. The two-sign-difference overlaps tend to zero and their scaled weights vanish. Thus the lower bound is the limit. Normalizer approaches of scale $o(1/s)$ off the diagonal axes give $3\delta_T$. Every sequence attaining this leading constant has this scale and is eventually off the axes.

At fixed $s>0$, free seeds tending to $1$ give the upper bound $\lambda_*=\delta_T W_0/(8+W_0)$, where $W_0=24\cdot2^{-s}$. Indeed the limiting critical weights are $2^{-s}$, and the eight equal-factor weights tend to one. To rule out individual gaps at or below $\lambda_*$ for arbitrarily large $s$, the preceding profile restricts any candidate sequence to small $r=\|v\|>0$ with $sr\to0$ and all eight equal-factor addresses eligible. The total critical weight $W$ satisfies $W-W_0\ge c2^{-s}s^2r^2$. To see this, put $\xi_a=2u_a-1$. The zero sum and spanning property of the gradients give $\sum_a\xi_a\ge-Cr^2$ and $\sum_a\xi_a^2\ge c r^2$. The second-order lower estimate for $(1+\xi_a)^s$ on $|s\xi_a|\le1$ gives the claim.

Decompose a lifted function into its coset average $F_0$ and orthogonal complement $F_1$. The equal-factor unnormalized energy bounds $c_0\|F_1\|_2^2$ for a fixed $c_0>0$. At equal critical weights the convolution commutes with $K$-averaging, because that address set is invariant under conjugation by $K$. Each perturbed critical weight changes by $O(2^{-s}sr)$. Absorbing its cross term into half the equal-factor bound leaves a coefficient on $\|F_0\|_2^2$ of at least $W\delta_T-O(2^{-2s}s^2r^2)$, using the conjugacy average on the critical energy. The weak addresses have total weight $V\le24(Cr)^s$. Since $Z\le8+W+V$, the excess of this first coefficient over $\lambda_* Z$ is at least

$$
\frac{8\delta_T}{8+W_0}(W-W_0)-\lambda_* V-O(2^{-2s}s^2r^2)>0.
$$

Here $\lambda_* V=o(2^{-s}s^2r^2)$ uniformly for $r\le1/s$, and the remaining coefficient $c_0/2$ also exceeds $\lambda_*Z$. This contradiction proves the eventual exact infimum. The frozen classical RH theorem places each nontrivial zero of $\zeta$ on the critical line. Fix $\kappa>0$ and calibrate this pure-power kernel by $s=\kappa\gamma$ along an unbounded sequence of positive ordinates $\gamma$. Then $s\to\infty$ and the exact eventual worst-orbit gap applies. [One-side walk and spectral multiplicities](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313202990) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Two finite-mark obstructions for the signed gap {#ou-boundary-native-acute-finite-mark-obstructions}

`ARGUED` At fixed $s>0$, the infimum over strict native orbits agrees with the minimum of a continuous group matrix on the unit sphere. Give every literal increment weight $(u_a)_+^s$, including weight one when it fixes the seed. On the lift of an actual orbit function, every such fixed increment contributes zero energy, and removing it decreases the denominator. Thus the strict orbit gap bounds the continuous group gap below. For free seeds the two gaps agree. Free seeds are dense, and the continuous group gap is continuous because its row sum stays positive and the symmetric matrix has fixed dimension. The projective case applies the same argument on the antipodal-even functions.

For the signed natural quaternion block, set $M=\sum_a p_a\alpha_a\beta_a^{\mathsf T}$, where $p_a$ is the normalized continuous weight and $\alpha_a,\beta_a$ are the imaginary sign triples. Inverse addresses cancel the linear terms of the quaternion action. For a real unit trial quaternion the remaining quadratic form is $(1+\operatorname{tr} M^{\mathsf T}Q)/4$, with $Q$ its proper rotation in three coordinates. Maximizing over $Q$ yields $(1+\sigma_1+\sigma_2+\operatorname{sgn}(\det M)\sigma_3)/4$ for the block's largest eigenvalue, with the singular values in decreasing order.

Take $q$ proportional to $(2+\sqrt5,1,1,1)$ and put $h=2^{-s}$, $p=[(1+\sqrt5)/4]^s$. The positive overlap multiplicities are $18,12,2$ at $1/2,(1+\sqrt5)/4,1$, respectively. The unnormalized moment matrix is circulant, with first row $(2,2,2)+h(2,2,10)+p(8,-8,0)$. Its eigenvalues have moduli $6+14h$ and $8\sqrt{h^2+3p^2}$ twice, with positive determinant. The natural block gap is consequently

$$
\frac{10h+9p-4\sqrt{h^2+3p^2}}{2+18h+12p}.
$$

Free seeds tending to this spinor give the same limit for the block bound on the actual gap. This lies below the signed normalizer-limit gap $12h/(8+24h)$ for $0<s<s_0$, where $s_0\approx0.857764$. To see this, put $x=p/h$ and $v=\sqrt{1+3x^2}$. The sign of the difference is that of $7+9x-4v+h(3+9x-12v)$. Its first three terms increase with $x$. For $G(x)=3+9x-12v$, one has $-G(x)\ge9x+3$ and $|G'(x)|\le12\sqrt3-9$. Therefore $hG(x)$ increases with $s$ because $9\log 2>(12\sqrt3-9)\log[(1+\sqrt5)/2]$. The expression starts at $-4$ and tends to infinity, giving one positive root.

There is also a signed obstruction above mark two. In the continuous kernel at $q=\exp(r\omega)$, $\|\omega\|=1$, the total equal-factor and one-sign-difference weights are $8-8sr^2+O(r^4)$ and $24h+16hs(2s-3)r^2+O(r^4)$. For fixed $s>2$ the two-sign-difference weights are $o(r^2)$. In the signed gap eigenspace at $r=0$, the four modes are the real linear coordinates of $g1$. The first-order critical adjacency with weights $d_a\cdot\omega$ maps a coordinate $f(g1)$, for $g=(xb,b)$, to $8f(xb\omega\bar b)$. Its image has eigenvalues $0,4$ for the limiting equal-factor and critical integer adjacencies. The first follows by averaging the imaginary conjugates. The second follows from $\sum L\omega\bar R=4\omega$ over the 24 critical addresses. Its norm on each coordinate mode is eight times the original norm. Eliminating this image in the eigenvalue equation supplies the quadratic correction $-4h^2s^2\cdot64/(8+8h)$ to the unnormalized gap. After row normalization, the sign of the quadratic coefficient is that of

$$
(4s-3)-(4s+3)h-24sh^2.
$$

It is negative for $2<s<s_*$, where $s_*\approx2.100186113$ is its unique root above two. Thus actual free signed spinors again have smaller gaps than the normalizer limit in this range. At $s=2$ the weak weights contribute at quadratic order and the signed coefficient is $2/5$. This gives two finite-mark ranges where the large-mark formula fails to extend.

### Distance to the merged class in the actual body {#ou-boundary-actual-acute-tip-metric}

`ARGUED` Use the full imaginary space $V=\operatorname{Im}\mathbb H$. Its revolved spindle has a three-dimensional boundary in the four-dimensional ambient space. Take intrinsic length on this boundary and assign zero cost to the acute native identifications above. In the original selected carrier $E=\operatorname{span}(1,i,j)$, allowing words to leave $E$ identifies every registered point with the merged class, since $\operatorname{Re}(kq)=0$ for all $q\in E$. The induced quotient on that selected carrier is a singleton with covering number one. Let $a\le b$ be the two least of the twelve absolute unit-Hurwitz wall pairings with a unit spinor. Write $o$ for the merged class. The distance to $o$ is bounded above and below by constant multiples of $ab$.

For the lower bound, $ab$ is native invariant because the group permutes the wall normals up to sign. Write a registered representative as $(u,sv)$, $u=\cos\theta$, $s=\sin\theta$, $|v|=1$. The actual line element has radial coefficient $1/\sqrt2$ in $\theta$ and angular radius $r(\theta)=us/(1+u+s)$. Each wall pairing has radial derivative at most one and angular derivative at most $s$ per unit angle. If $u$ is an active factor in $ab$, its own angular derivative vanishes and the other contributes at most $us$. If it is absent, both active factors are bounded by $u$, and their angular contributions sum to at most $2us$. These bounds also hold almost everywhere at changes of the active pair. Thus $ab$ is globally Lipschitz in actual length, extends continuously to the tips, and stays constant through the zero-cost identifications. For the upper bound move $a$ to the scalar coordinate by a native action. If $b$ is bounded below, a meridian to the future tip has length $O(a)=O(ab)$. If $b$ is small, hold $a$ fixed and vary $v$ to the second wall. Its normal has real coordinate of magnitude at most $1/2$ and imaginary norm $\beta\ge\sqrt3/2$. The necessary angle is $O(b/(s\beta))$, and multiplication by $r(\theta)$ gives $O(ab)$. These arguments also make the quotient a metric. Along any sufficiently short chain leaving an ordinary class, $ab$ stays positively bounded below, so the actual line element bounds a positive multiple of the round one. [Intrinsic tip estimate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309345487)

Let $d_A,d_R$ be the actual and round quotient distances using the same identifications. Then $c\,d_R^2\le d_A\le C d_R$ for uniform positive constants. The actual line element is bounded above by the round one and below by $c a$ times the round one in every signed presentation. The smallest pairing $a$ is round 1-Lipschitz and invariant at jumps, so the change of $a^2$ along a chain is bounded by a constant times its actual length $L$. If a chain meets $a\le\sqrt L$, both endpoints have $a=O(\sqrt L)$ and the round route through $o$ costs $O(\sqrt L)$. Otherwise the chain's total round length is $O(\sqrt L)$. The exponent is sharp at a regular intersection of two walls, where both pairings can equal $\epsilon$ and the distances to $o$ have orders $\epsilon^2$ and $\epsilon$. [Sharp comparison of the two quotient metrics](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309433683)

As $q$ approaches a regular rank-two wall intersection from outside the wall union, $d_A([q],o)/(ab)\to1/(2\beta)$, with $\beta=1$ for orthogonal walls and $\beta=\sqrt3/2$ for an $A_2$ intersection. To attain this coefficient, make $a$ scalar and reach the second wall along a fixed-radius meridian of angle $(1+o(1))b/(s\beta)$. The round-neighborhood actual derivative of $ab$ is bounded by $2\beta+o(1)$ near the wall orbit. When a selected wall is scalar, the other has imaginary norm $\beta$. At an $A_2$ intersection, if the third wall is scalar it has absolute value $a+b$, which cancels the sum of the two angular derivative coefficients. All other scalar presentations have scalar bounded away from zero and the product derivative tends to zero. To localize near the wall orbit, keep the product above a fixed positive fraction of its starting value. Its second factor is at most $b+\ell$ after cumulative round length $\ell$. A fixed round excursion therefore costs at least a constant times $ab\log(1+\ell/b)$ before the first drop, exceeding the upper-bound cost as $b\to0$. The first drop stays local, and then the fraction and neighborhood can be taken arbitrarily small. This argument permits unequal rates of approach to the two walls. [Two-wall leading coefficient](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309500391)

Let $R$ denote the radius of a ball about $o$. Its covering number by balls of radius $R/2$ is $\Theta(R^{-1/2})$. For the upper bound discard the inner ball and use $ab\asymp R$. On a dyadic band $b\asymp B$, $a\asymp R/B$. The two chosen wall coordinates and their intersection-circle angle form a uniform chart for small $B$. Freeze $b$ as scalar when varying $a$, and freeze $a$ as scalar when varying $b$ or the angle. Respective grid spacings of order $R/B,B,B$ cost order $R$ in actual length and give $O(1/B)$ centers. Larger $B$ uses a fixed finite cover in one-wall coordinates. Summing from $B\asymp\sqrt R$ gives the upper bound. For the lower bound take a regular patch of the intersection circle of the walls normal to $1$ and $i$. Push its points into a chamber by angles of order $\sqrt R$, chosen to give quotient distance $3R/4$ from $o$. A mesh of spacing $M\sqrt R$ has ordinary round orbit distances at least $cM\sqrt R$. A short actual chain between mesh points must stay at distance of order $R$ from $o$, and thus at $ab\gtrsim R$. With $b\lesssim\sqrt R+\ell$ along its cumulative round length, its cost is at least $cR\log(1+M)$. Choosing $M$ sufficiently large makes the points pairwise more than $R$ apart. [Actual covering estimate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309428218)

### Overlap levels and return probabilities on a native orbit {#ou-boundary-native-acute-spectral-levels}

`ARGUED` Fix a complete signed or projective orbit. Let $v_1>\cdots>v_k>0$ be its distinct strictly eligible overlaps and set $U=v_1$. Write $m_U$ for the number of eligible addresses of overlap $U$ at each vertex. Denote by $K_j$ the functions constant on the components of edges with overlap at least $v_j$. Write $K_0$ for all functions and $n_j=\dim K_j$. The Laplacian $L_j$ counts every address at overlap $v_j$, with uniform original vertex mass. On $K_{j-1}$ its compression has kernel $K_j$. Order its positive eigenvalues as $\mu_{j,\ell}$ for $1\le\ell\le n_{j-1}-n_j$. If $0=\lambda_1(s)\le\cdots\le\lambda_{n_0}(s)$ are the eigenvalues of $I-P_s$, then

$$
\lambda_{n_j+\ell}(s)=\frac{(v_j/U)^s}{m_U}\bigl[\mu_{j,\ell}+o(1)\bigr].
$$

For the unnormalized Laplacian divided by $v_j^s$, the stronger layers vanish on $K_{j-1}$. Their sum diverges uniformly on the unit sphere of its orthogonal complement. The layer at $v_j$ remains fixed and all lower layers vanish. The min-max principle bounds the first $n_{j-1}$ eigenvalues above by testing on subspaces of $K_{j-1}$. Limits of orthonormal bounded-energy eigenvectors lie in $K_{j-1}$, and keeping their critical energy gives the matching lower bounds. The remaining eigenvalues diverge in this scaling. A function in the compressed kernel has zero differences on the stronger edges and the current layer, so it lies in $K_j$. The row weight is $m_U U^s(1+o(1))$, giving the normalization. Testing the eigenvector equation against $K_{j-1}$ also identifies the limiting compressed eigenspace. For an isolated positive eigenvalue of that compression, the corresponding spectral projections converge in operator norm since the dimensions agree.

A moving sequence of free unit spinors $q_s=q_0+t/s+o(s^{-1})$ has the same formulas on the common address group, or on its antipodal quotient. Use the positive limiting overlaps $v_j$, including addresses tending to overlap one that remain eligible at every free seed. For each such address $a$, set $d_a=\langle t,aq_0\rangle+\langle q_0,at\rangle$. The weight at level $v_j$ after division by $v_j^s$ tends to $e^{d_a/v_j}$. Give $L_j$ that weight for each address, and replace $m_U$ by the sum $Z_U$ of the corresponding top-level weights. Zero limiting overlaps give weights smaller than any positive layer. The same finite-dimensional argument applies with these weights.

On a fixed orbit the return probability of the continuous-time kernel $e^{-t(I-P_s)}$ is the same at each state. Native conjugation permutes the literal addresses and preserves their weights under the change of starting point, so this probability is the heat trace divided by $n_0$. For $t=\exp(sb)$ and $b>0$ distinct from all occupied exponents $\log(U/v_j)$, it tends to $n_j/n_0$, where $j$ is the last layer whose exponent is less than $b$. On the transition scale $t=\tau(U/v_j)^s$, for fixed $\tau>0$, the return probability tends to

$$
\frac{1}{n_0}\left[n_j+\sum_{\ell=1}^{n_{j-1}-n_j}
\exp(-\tau\mu_{j,\ell}/m_U)\right].
$$

The faster eigenvalues make vanishing contributions and the slower ones tend to one after exponentiation. The same limits hold for $\lfloor t\rfloor$ discrete native steps whenever the time scale tends to infinity. The eigenvalues of $P_s$ with negative sign have magnitude at most $1/2$ by the inverse-pair bound. For positive transition eigenvalues tending to one, $(1-\lambda)^{\lfloor t\rfloor}$ has the heat-kernel limit at bounded $t\lambda$ and vanishes at divergent $t\lambda$. The return experiment therefore sees which overlap layers actually decrease the component count.

At $v_j<U$ the component process itself also converges in Skorokhod $J_1$ on the scale $(U/v_j)^s$. In right-convolution coordinates let $K$ be the subgroup generated by strictly stronger addresses. Their walk remains on each coset and mixes there with rate bounded below by a constant times $(C/U)^s$, with $C$ the smallest stronger overlap. This follows from a spanning tree and the lower spectral bound $-1/2$. Critical increments occur at independent Bernoulli times of probability asymptotic to a positive constant times $(v_j/U)^s$. Weaker moves disappear on bounded intervals of the rescaled step count. Averaging each critical increment over the uniform law of its current coset gives the limiting continuous-time transition with generator $-L_j|_{K_{j-1}}/m_U$, where the restriction denotes compression. The geometric waiting times converge to the corresponding Poisson arrivals. The probability of a mixing error is of order of the critical rate divided by the strong mixing rate on a bounded rescaled horizon. For a fixed nonfree seed, its stabilizer conjugates the stronger subgroup and preserves the critical weights. The generator therefore descends to the component graph of the actual orbit, with each component weighted by its number of states.

Under fixed positive pure-power calibration $s=\kappa\gamma$ at unbounded positive zero ordinates, a layer $v_j$ has rescaled address time $\exp[\kappa\gamma\log(U/v_j)]$. The frozen theorem `riemannHypothesis` in `D5.S3.Zeros.GRH` supplies the critical-line positions. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) The antipodal joining threshold gives explicit return curves. [Three-band comparison](appendix-h-native-reflection-and-elapsed-time.md#ou-boundary-native-acute-three-bands)

On the same fixed orbit, mixing the full persistent Poisson marks turns these exponential layers into observable slow relaxation. Take Poisson width $a>0$, center $u$ and fixed positive gain $\kappa$, retain fixed finite positive $w$, and set $d=n_0$, $b_j=\log(U/v_j)$. The hidden-mark return excess $E_n$ under the original epoch preparation satisfies

$$
E_n=C_O\frac{\log\log n}{\log n}
+o\!\left(\frac{\log\log n}{\log n}\right),\qquad
C_O=\frac{a\kappa}{\pi Z_a(u)d}\sum_j(n_{j-1}-n_j)b_j.
$$

This is an `ARGUED` deduction: $C_O>0$ exactly when the top graph is disconnected; a connected top graph gives uniform exponential epoch decay. The [proof of the full tail, mixture limit and native instance](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) retains the original Poisson normalization and every address. For [Abel returns of the same source-holding clock](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-held-abel-return), the component preparation keeps $C_O$, while the original Palm preparation multiplies it by $\tau_{\min}/\bar m_O$, where $\tau_{\min}=-\log U$ and $\bar m_O$ is the mean instruction duration under the original Poisson mark law. The [pointwise native-time return law](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law) proves the same leading term separately by duration-layer stopped products, covering lattice phases.

### Boundary registration and native stationary observations {#ou-boundary-native-observation}

Retain the full 64-address kernel $P$, group $G$, full-support height law $\mu$ and normalization $Z$ from the [full rational unit sphere extension in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection), together with its real Haar preparation. We test the observations of these specified processes through the registration above, keeping their weights and preparations. The coarsest state retaining addresses and raw clocks is projective equality; see [guarded return tomography](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state) for necessity and sufficiency. With addresses erased, the [raw summed-duration proof for the transfer kernel](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening) establishes the joint endpoint/duration obstruction for every coarser state and the stationary past/future clock dependence.

<a id="ou-boundary-native-endpoint-limit"></a>

**Continuous limits of finite endpoint ranges.** `ARGUED` Fix a metric space $(E,d)$ and $I=[0,T]$, $T>0$. Suppose random paths $Y_n$ satisfy $|Y_n(I)|\le M$ almost surely for one positive integer $M$ independent of $n$ and the sample, and all joint finite-dimensional distributions converge weakly to an almost surely continuous process $Y$. Then $Y(t)=C$ simultaneously for all $t\in I$, almost surely, with $C$ possibly random. The ranges may vary between paths; the conclusion asserts neither convergence nor tightness and needs no uniform separation of values.

At any fixed $M+1$ times use the bounded continuous function

$$
\Phi(x_0,\ldots,x_M)=\min\!\left(1,\min_{i<j}d(x_i,x_j)\right).
$$

Every tuple from $Y_n$ has a repeated value, so $\mathbb E\Phi=0$. Weak convergence preserves this expectation, and nonnegativity gives a repeated value in the limiting tuple almost surely. On the countable dense set $D=(\mathbb Q\cap I)\cup\{0,T\}$ discard the null exceptions for all its $M+1$ tuples at once, giving $|Y(D)|\le M$. Continuity and closure of finite sets yield $Y(I)\subseteq\overline{Y(D)}=Y(D)$. A path leaving $Y(0)$ would make the continuous function $d(Y(t),Y(0))$ take a nondegenerate interval of values, a contradiction.

In the native `MODEL` on the rational or real unit carrier, each signed path stays in $Gq_0$, with at most 288 states. The antipodal map belongs to $G$ and has no fixed unit state, so an antipodal static reading has at most 144 values. For each $n$, allow a different random initial state, persistent mark $z_n$ and reading $f_n(q,z_n)\in E$ fixed along that path. Compose the [original conditional kernel](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail) instruction by instruction and set

$$
Y_n(t)=f_n(q_{n,N_n(t)},z_n),\qquad N_n(t)\in\mathbb N_0.
$$

Every index is finite and may depend on the path; endpoint time changes, blocking and stopping select original endpoints. Retain the signed guard $0<q\cdot g_aq<1$, admitting no negative overlaps and never redrawing the persistent mark. Use $M=288$ for general static readings and $M=144$ for antipodal readings; further registration collapse only reduces the range. Thus the random-constant conclusion covers preparation and mark mixtures without stationarity, Markov observations, irreducibility or spectral moments.

**Distinct contracts for endpoints and interpolants.** The static registration $\rho$ has $M=144$ in the induced Euclidean metric on one fixed actual boundary. The full alphabet uses the whole-imaginary-space boundary analogue. The original spindle with selected $V=\operatorname{span}(i,j)$ requires every registered endpoint to lie in $\mathbb P(\mathbb R1\oplus V)$, a domain the full alphabet does not preserve. Arcs can visit infinitely many points between fixed endpoints; arc phases, accumulated clocks and history readings exceed the static endpoint contract. A sufficient condition transferring the conclusion to interpolants $\widetilde Y_n$ in the same target is, for every finite list of times,

$$
\max_{0\le j\le k}d(\widetilde Y_n(t_j),Y_n(t_j))\xrightarrow{\Pr}0.
$$

Uniform convergence of the discrepancy in probability is stronger. For $k=M$, the two values of $\Phi$ differ by at most $\min(1,2\max_jd(\widetilde Y_n(t_j),Y_n(t_j)))$. The limit superior of its expectation is at most any $2\delta>0$, since the probability of discrepancy exceeding $\delta$ tends to zero. If the interpolants themselves have a continuous joint finite-dimensional limit, the same dense-set proof therefore makes it a random constant, without first assuming endpoint convergence. Specifying arcs does not ensure this discrepancy condition.

One-time marginals do not suffice: a constant fair bit $B$ and a path jumping from $B$ to $1-B$ at $T/2$ have identical marginals and different joint laws. That two-value jump path also shows why continuity is needed; constant paths alternating between zero and one with $n$ show that finite range need not give convergence. This classifies limits conditional on continuity, without making continuous endpoint diffusion a requirement for physical unification.

<a id="ou-boundary-native-literal-arc-pair"></a>

**A common two-time support for literal shortest spinor arcs.** `ARGUED` On the whole-imaginary-space actual boundary $K=\rho(\mathbb{RP}^3)\subset\mathbb R^4$, of dimension three, prescribe each admitted addressed edge to follow the shortest great-circle arc between its signed unit endpoints, registered pointwise by $\rho$. Allow arbitrary traversal speeds, phases and endpoint holding. Every two-time law of this family and every weak limit is supported on one compact set $\mathcal C\subset K^2$. Its intersection with any product of two compact regular three-dimensional bands has six-dimensional volume zero. Consequently, at fixed $0<s<t$ these laws cannot approach the exact nondegenerate reflected normal-time diffusion specified below. No vanishing endpoint/interpolant discrepancy is used.

First make registration regularity at both tips explicit. For a signed unit spinor $q=a+b$, $a\in\mathbb R$, $b\in\operatorname{Im}\mathbb H$, the global formula is

$$
\widehat\rho(q)=\left(\frac{1+\|b\|-|a|}{2},\frac{ab}{1+|a|+\|b\|}\right).
$$

On the ordinary domain, selecting the positive-scalar representative recovers the opening formulas for $U,W$, since $(|a|+\|b\|-1)(|a|+\|b\|+1)=2|a|\|b\|$. This formula is antipodal, gives the past tip at $b=0$ and the future tip at $a=0$. Norms and absolute values are Lipschitz; the denominator is at least one and the numerator is bounded and Lipschitz. Thus $\widehat\rho:S^3\to K$ is globally Lipschitz, with no division by $\|b\|$ or $a$ at a tip.

Let $\mathcal A$ be the 64 literal operators $L(q)=Aq\bar B$, $A,B\in S$, adjoining $\mathrm{id}$ solely to describe endpoint holding. For $e=(g,L)\in G\times(\mathcal A\cup\{\mathrm{id}\})$, put $p=gq$ and $c_e(q)=\langle p,Lp\rangle$. On $c_e(q)\ge0$ use

$$
H_e(q,r)=\frac{(1-r)p+rLp}{\|(1-r)p+rLp\|},\qquad 0\le r\le1.
$$

For an actual edge $0<c_e<1$ this reparametrizes the same shortest signed great-circle arc, without taking absolute overlaps or selecting an antipodal endpoint. The squared denominator is $1-2r(1-r)(1-c_e)\ge1/2$, so $H_e$ is Lipschitz on this closed domain. The case $c_e=0$ gives the unique quarter-circle and $c_e=1$ a constant path; these cases close the support and do not become legal instructions. Coincident registered endpoints require no deletion: distinct pure-imaginary endpoints, for example, can both register as the future tip.

For each pair $e,f$, take the compact parameter domain $D_{ef}=\{(q,r,v)\in S^3\times[0,1]^2:c_e(q),c_f(q)\ge0\}$ and define

$$
\mathcal C=\bigcup_{e,f}\{(\widehat\rho H_e(q,r),\widehat\rho H_f(q,v)):(q,r,v)\in D_{ef}\}.
$$

It is a finite union of Lipschitz images of compact domains, hence compact and closed. A path has one initial seed $q$ and every native endpoint is $gq$, so any two readings belong to this same $\mathcal C$. The raw clock $-\log c_e$, full signed/multiplicity Poisson persistent mark, finite positive weights and gain affect selection and traversal time, preserving this inclusion. Varying these parameters along a sequence, arbitrary initial-seed mixtures, clock rescaling, blocking and stopping also preserve it, provided no seed reset or additional spatial connector trace is introduced. Closure and Portmanteau give $\nu_n(\mathcal C)=1,\ \nu_n\Rightarrow\nu\Longrightarrow\nu(\mathcal C)=1$. Singularity of each finite model alone would not justify this passage.

A covering argument proves the volume claim. Finite Lipschitz charts for $S^3$ and the two phase intervals admit $O(\epsilon^{-5})$ grid cells of diameter $O(\epsilon)$. Select a point in each cell meeting $D_{ef}$; their images give the same order of ambient balls covering the image. A compact regular band product has finite smooth charts, bounded metric density and locally bi-Lipschitz comparison of coordinates with ambient distance. Each small ball therefore cuts out at most $C\epsilon^6$ of six-dimensional volume, including at band boundaries. The total covering volume is $O(\epsilon)\to0$; countable exhaustion extends this to open regular bands. The common three-dimensional seed and two phases supply five parameters; this proves a support envelope, not an exact attainable-set classification.

**Separation from the exact normal-time diffusion.** Fix the three-dimensional band $M=[-L,L]\times S^2$, $0<L<\pi/(4\sqrt2)$, of the [normal-frame diffusion](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion). Retain its $g=du^2+f^2g_S$, $f=(\sqrt2\cos(\sqrt2u)-1)/2$ and $a=\|dN\|_g^2=2+(2f+1)^2/f^2$. Embed $M$ in the regular part of $K$ by $(u,v)\mapsto((1+\sqrt2\sin(\sqrt2u))/2,f(u)v)$. The target is the conservative reflected diffusion generated by $\mathscr L=a^{-1}\Delta_g$, with smooth tests satisfying the Neumann condition $\partial_u h=0$ at both cuts. Its normalized stationary measure is $Z_M^{-1}af^2du\,d\sigma$. The argument allows any time-zero probability $\eta$ on $M$, including singular and boundary preparations, while keeping $M$, the generator and its boundary conditions fixed.

This target has positive-time transition densities relative to volume. Indeed set $\widetilde g=ag$. Substituting $d\mathrm{vol}_{\widetilde g}=a^{3/2}d\mathrm{vol}_g$ and $\widetilde g^{-1}=a^{-1}g^{-1}$ into the divergence form of the Laplacian gives

$$
\mathscr L=\Delta_{\widetilde g}-\tfrac12\langle\nabla_{\widetilde g}\log a,\nabla_{\widetilde g}\,\cdot\,\rangle.
$$

The band is connected and compact with smooth boundary; $f,a$ are smooth and bounded above and strictly away from zero. Hence $\widetilde g$ is complete, the displayed drift is smooth, and the Neumann condition is unchanged because the normal scales by a positive factor. Wang's [*Harnack Inequalities on Manifolds with Boundary and Applications*, arXiv:0908.2888v2, Introduction, pp. 1–2](https://arxiv.org/pdf/0908.2888v2) states that the Neumann semigroup for $\Delta+Z$, $Z\in C^2$, on a connected complete manifold, possibly with boundary, has a heat-kernel density relative to every measure equivalent to volume. We use this density fact, without invoking the convex-boundary Harnack theorem. Since $d\mathrm{vol}_{\widetilde g}=a^{3/2}d\mathrm{vol}_g$, we may write $P_r(x,dy)=p_r(x,y)d\mathrm{vol}_g(y)$ for every $r>0$ and $x\in M$.

Tonelli and the Markov property now give the target pair law at fixed $0<s<t$ the density

$$
\frac{d\nu^\eta_{s,t}}{d(\mathrm{vol}_g\otimes\mathrm{vol}_g)}(x,y)
=\left[\int_M p_s(z,x)\eta(dz)\right]p_{t-s}(x,y).
$$

Thus $\nu^\eta_{s,t}(\mathcal C)=0$. In the ambient Euclidean product distance on $K^2$, the test $\psi(z)=\min(1,\operatorname{dist}(z,\mathcal C))$ is bounded and continuous. Its integral is zero for every native law and weak limit, whereas each fixed target law satisfies $\int\psi\,d\nu^\eta_{s,t}>0$: distance from a closed set is strictly positive off it, where the target lies almost surely. This is a positive separating witness for each fixed target, with no numerical lower bound or uniform separation asserted as the target varies. The additional frame-mark refresh preserves this base process, so its base projection obeys the same test.

The six-dimensional comparison concerns the whole-imaginary-space boundary with $d=3$. The selected $d=2$ spindle is not preserved by the full 64 addresses, and this dimension argument cannot be transferred to it by analogy. More general static readings retain the preceding finite-range theorem; other interpolations require their own analysis rather than being identified with these literal shortest arcs.

The [tunable rational waist connectors](appendix-a-actual-normal-frame-dynamics.md#ou-waist-log-diffusion), [normal-frame diffusion with changing meshes](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion), [actual microscopic normal loops](appendix-a-actual-normal-frame-dynamics.md#ou-actual-microloop-spin-limits) and [dense action with one extra gate](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate) retain their positive constructions: they change connectors or the alphabet and are not confined to this fixed $G\times\mathcal A$ trace family. A prescribed finite word also does not supply an actual program's rule selection. The [broader rational ISA](https://github.com/the-omega-institute/trureturing-books/blob/481e2ab7b24d43fee6d719fdbc2fc1406a67c0c5/books/quantum-geometry/en/ch38-s14-omega-fractran-observer-rational-isa.md?plain=1#L152) selects the first lattice-closing rule at each beat and halts if none closes; using it must preserve both rules. Classical RH remains the proved input [@thm-ou-ch03-imported-rh]. This is an `ARGUED` written deduction within the specified `MODEL`; a physical path law, physical weight and gain selection, physical equivalence of first/second orthogonality and the [four zero-fit physical derivations](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#prob-ou-ch15-three-unclosed-red-lines) remain unresolved.

**Boundary transitions after erasing addresses.** `ARGUED` Use the minimal-arc registration $\rho$ above, first on the whole-imaginary-space analogue with the full 64-address kernel. A summed quotient transition requires strong lumpability: for any $x,v$ in one registration fiber and every boundary event $D$, one must have $P^n(x,\rho^{-1}D)=P^n(v,\rho^{-1}D)$. The existing full rational kernel fails this condition for every strictly positive acute weight and every finite $n\ge1$.

Take rational unit spinors of the same squared-norm class one,

$$
x=i,\qquad v=(3i+4j)/5,\qquad
A=(1+i+j+k)/2,\qquad B=(1+i+j-k)/2.
$$

Both inputs register as the future tip $C$. The actual address $g(q)=Aq\bar B$ gives

$$
x\longmapsto y=(1+i+j-k)/2\longmapsto z=(1+i+j+k)/2,
\qquad x\cdot y=y\cdot z=1/2.
$$

Every native word has its left and right factors in $H=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$, so every state reachable from $x$ belongs to $H$. Since $v\notin H$, a word sending $v$ into $H$ would put $v$ in $H$ on applying its inverse, a contradiction. Both $y,z$ are ordinary boundary rays, with unit fibers $\{\pm y\}$ and $\{\pm z\}$. The inverse letter $g^{-1}$ is in the actual alphabet, and the return edge $y\to x$ also has overlap $1/2$. For odd $n$, prepend $(n-1)/2$ copies of $x\to y\to x$ and finish at $y$; for even $n\ge2$, prepend $(n-2)/2$ copies and finish with $x\to y\to z$. Every edge probability is strictly positive. Taking $D_n$ to be $\{\rho(y)\}$ or $\{\rho(z)\}$, respectively, gives

$$
P^n(x,\rho^{-1}D_n)>0,\qquad P^n(v,\rho^{-1}D_n)=0.
$$

This is a complete support obstruction at every finite block length, independent of the weight values or missing square classes. The original selected spindle with $V=\operatorname{span}(i,j)$ has an earlier domain failure: $y$ already has a nonzero $k$ coordinate.

The obstruction also applies to the specified stationary initial law. Put $T=P^n$, and let $Q$ be conditional expectation onto the $\rho$-measurable functions in $L^2(\mu)$. Reversibility gives the exact operator identity

$$
QT^2Q-(QTQ)^2=QT(I-Q)TQ=((I-Q)TQ)^*((I-Q)TQ).
$$

For $f=1_{\rho^{-1}D_n}=Qf$, its quadratic form is $\|(I-Q)Tf\|^2>0$: the values of $Tf$ differ at $x,v$ in the same fiber, and both points have positive mass. Equivalently, for the two-sided stationary hidden chain $X$, put $Y_j=\rho(X_{jn})$ and $r(q)=Tf(q)$. Conditional on $X_0$, the hidden past and future are independent; reversibility makes both conditional event probabilities equal to $r(X_0)$. Hence

$$
\begin{aligned}
&\mathbb E[1_{D_n}(Y_{-1})1_{D_n}(Y_1)\mid Y_0=C]
-\mathbb E[1_{D_n}(Y_1)\mid Y_0=C]^2\\
&\hspace{2em}=\operatorname{Var}_\mu(r(X_0)\mid Y_0=C)>0.
\end{aligned}
$$

A Markov observation would make past and future conditionally independent given the current observation, forcing this difference to vanish; in operator form its two-step transition would be the square of its one-step transition. The existing full-support stationary rational boundary observation is therefore non-Markov at every finite sampling block. This conclusion concerns the specified preparation and does not exclude every other initial law.

<a id="ou-boundary-outer-top-five-state"></a>

**A five-state quotient at the outer semicircle top.** `ARGUED` Keep each intermediate spinor in the selected plane $E=\operatorname{span}(1,i,j)$ and take the outer semicircle top $[1-i]$. At this sample the native word orbit has six plane rays, represented by $1\pm i$, $1\pm j$ and $i\pm j$. To see the upper bound, Hurwitz factors preserve the dyadic ring and the squared norm two of $1-i$. Every dyadic vector of norm two satisfies the equation $\sum x_\ell^2=2\cdot4^m$ after clearing the least common denominator $2^m$. If $m\ge1$, reducing modulo four forces zero or four odd coordinates. The least denominator excludes zero odd coordinates, whereas four give residue four modulo eight and contradict the right side. All vectors therefore have integral coordinates, with exactly two equal to $\pm1$. Retaining $E$ gives the six rays.

Group them into the three pairs with the same occupied coordinates. At $1-i$ the strictly acute literal outputs in $E$ are $1\pm j$ and $-i\pm j$, each with three addresses and overlap $1/2$. This is an exact enumeration over the eight left and eight right factors with scalar part $1/2$. The tetrahedral rotations on $E$ act transitively on the six rays and conjugate the literal alphabet to itself. They therefore preserve the counts at every vertex. Every vertex has probability $1/4$ to each of the four rays outside its own pair for any positive common overlap weight.

The two rays $[i\pm j]$ register as the future tip. They have the same outgoing distribution on the four ordinary points, so their collapse gives a strongly lumpable five-state kernel. The future tip sends probability $1/4$ to each ordinary state. An ordinary state sends $1/2$ to the future tip and $1/4$ to each ordinary ray in the other pair. The stationary masses are $1/3$ at the future tip and $1/6$ at each ordinary point. The three pair masses evolve with eigenvalues $1,-1/2,-1/2$. The two surviving within-pair differences give two zero eigenvalues. At a fixed step count $n$ the accumulated instruction clock is $n\log2$, hence the joint endpoint and accumulated-clock law descends on this finite class. [Exact counts and quotient proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308745975)

**Necessary finite-orbit and Haar exceptions.** On the existing twelve rays $H/\{\pm1\}$, only $[i],[j],[k]$ are merged. From each imaginary axial unit, the acute outputs are the eight half-units with that axis coordinate $+1/2$, all of overlap $1/2$. Each output has three addresses: in $A=yB\bar i$, the condition $\operatorname{Re}A=1/2$ reduces to three independent signs summing to one, with exactly three solutions; cyclic permutation gives $j,k$. Thus the three merged inputs all have the uniform projective output law on the eight ordinary octant rays, each of probability $1/8$, independently of the positive weight. Every other fiber is a singleton, so the summed kernel on this finite carrier is strongly lumpable, as are all its finite powers. This applies both to the [existing uniform twelve-reference preparation](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography) and to the distinct preparation induced by uniformly choosing 64 addresses. The former gives each ray mass $1/12$; the latter gives each of the four axial rays mass $1/8$ and each of the eight octant rays mass $1/16$, by the existing Hamming multiplicities. Both preparations are retained. This does not make every individual address descend, and $F([(1+i+j+k)/2])=[3+i+j+k]$ lies outside the twelve rays, so lumpability supplies no $F$-closure.

Every legal edge on this finite $H$ orbit has duration $\log2$, so its address-erased joint endpoint/duration law also descends, with deterministic total $n\log2$ at $n$ steps. The [full rational clock obstruction](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening) needs $v$ from another orbit; the coarsest refinement with addresses retained still applies on the finite carrier.

The real Haar boundary has a different exception. First pass to antipodal rays: the kernel descends because $g(-q)=-g(q)$ and the overlap weights agree. Now take

$$
\mathcal D=\{[q]:\operatorname{Re}(gq)\ne0\text{ for every }g\in G\}.
$$

Since $G$ is finite, its complement is a finite union of projective hyperplanes and is Haar null. The domain $\mathcal D$ is $G$-invariant and $\rho$ is injective there, so transporting the native chain by this bijection gives an almost-everywhere Markov factor on $\rho(\mathcal D)$; the same map retains each legal edge's raw duration and every finite sum. Global tip failure is not an almost-everywhere Haar no-go; the full-support rational law cannot discard these positive-mass fibers. This construction also does not supply closure of the original selected two-dimensional blind plane.

<a id="ou-native-exception-body-algebras"></a>

**Exact body readings on the constant-duration exceptions.** `ARGUED` Once two-instruction transfer is positive, which actual registered-body readings can retain both equal-time inner products and every integer sampled two-time correlation? Under the original stationary component probabilities, the complete Hurwitz component retains exactly a three-class function algebra; the other real exception component retains exactly the constants. This applies the positive-support construction to the actual registration fibers. The [retention contract, maximality and loss proof](appendix-h-native-reflection-and-elapsed-time.md#ou-native-body-support-retention-detail) specifies the required isometric strongly continuous reconstruction.

Use the [constant-duration exception classification](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) and the full-imaginary-space registration $\rho$, with $e_0=1,e_1=i,e_2=j,e_3=k$. The two complete projective components are $O_H=H/\{\pm1\}$ and $O_R=\{[e_a\pm e_b]:0\le a<b\le3\}$, each with twelve rays and twenty-four signed unit lifts. Retain all 64 literal addresses and their multiplicities, the guard $0<u<1$, the original finite strictly positive overlap weights and persistent mark. Each state has twenty-four legal addresses of probability $1/24$ and duration $\ell=\log2$, so the original stationary component law gives each ray mass $\pi=1/12$. Constant duration makes the phase and length bias of the [stationary raw-clock preparation](#ou-native-raw-clock-preparations) leave this component law unchanged; sampling at raw spacing $a=2\ell$ advances exactly two instructions. The one-shot uniform 64-address reference law is different. The uniform $O_R$ law means its separately specified finite stationary component preparation; this orbit is null under real Haar preparation and outside the original rational-unit carrier.

On $O_H$ take the three four-ray classes

$$
C_0=\{[1],[i],[j],[k]\},\qquad
C_\sigma=\{[1+\epsilon_1i+\epsilon_2j+\epsilon_3k]:\epsilon_j=\pm1,\ \epsilon_1\epsilon_2\epsilon_3=\sigma\},\quad \sigma=\pm1.
$$

Registration merges only $[i],[j],[k]$, giving ten body points: mass $1/12$ at the past tip, $1/4$ at the future tip $C$, and $1/12$ at each of eight ordinary octant points. The exactly retained algebra consists of functions constant on each of $\rho(C_0),\rho(C_+),\rho(C_-)$, whose masses are all $1/3$. An actual coordinate polynomial generates it: with $b=(\sqrt3-1)/(4\sqrt3)$, put

$$
\chi(U,W)=\frac{W_1W_2W_3}{b^3},\qquad
\mathcal A_H=\operatorname{span}_{\mathbb C}\{1,\chi,\chi^2\}\cong\mathbb C^3.
$$

The ordinary octant points have $W_j=b\epsilon_j$, so $\chi$ takes the respective class values $0,+1,-1$. Thus this nontrivial algebra is read from registered body coordinates. Exact retention identifies the two tips and identifies each group of four octants with the same sign product.

On $O_R$ the three four-ray classes are $D_j=\{[1+e_j],[1-e_j],[e_k+e_l],[e_k-e_l]\}$, where $\{j,k,l\}=\{1,2,3\}$. The six ordinary points $\rho[1\pm e_j]$ lie on the waist, each with mass $1/12$; the six imaginary rays all register at the future tip $C$ of mass $1/2$, giving seven body points. Each $D_j$ contains two rays registering at $C$, so a class-constant function that is also a body reading must have all three class values equal. The maximal exactly retained algebra is therefore $\mathcal A_R=\mathbb C1$. These are complete native orbits. The [five-state plane example](#ou-boundary-outer-top-five-state) separately retains intermediate states in the selected plane and has a different kernel and probability.

<a id="ou-boundary-body-reflection-dependencies"></a>

**Variation and duration mismatch visible after tip collapse.** `ARGUED` Use the full imaginary space
$V=\operatorname{Im}\mathbb H$ and write $K=\rho(\mathbb{RP}^3)\subset\mathbb R^4$;
this is a compact three-dimensional boundary in a four-dimensional ambient space. Denote its future tip by $C$.
Every point of $K\setminus\{C\}$ has a unique complete-ray preimage, including the past tip;
call these points uncollapsed. The original selected spindle uses the different domain
$E=\operatorname{span}(1,i,j)$.
No nonempty full $G$ orbit lies in $E$: for any nonzero spinor, left multiplication by a coordinate unit
can move a nonzero coordinate into the $k$ slot, and [acute reachability](#ou-boundary-full-acute-orbits)
realizes that endpoint. The following argument does not restrict, project or condition the full native process to that spindle.

First take the reading that respects actual registration,

$$
k(\rho([q]))=\frac{q_0^2}{\|q\|^2}
=(1+|W|-U)^2,\qquad k(C)=0.
$$

It is continuous on $K$ and nonconstant on every full native orbit.
Otherwise left multiplication by $1,i,j,k$ would force all four squared coordinates of a unit representative
to equal $1/4$. That representative would be a Hurwitz half-unit, whose orbit also contains the scalar unit,
where $k=1$, a contradiction. Connectivity of the finite acute graph therefore gives a legal edge changing $k$
on every orbit. For every finite persistent mark and strictly positive weight, the mean squared edge increment
$(k(x_1)-k(x_0))^2$ under the uniform source law and original conditional epoch transition is strictly positive;
here $k$ on rays means $k\circ\rho$.

The reversal test also needs a mismatch entirely among uncollapsed points.
Let $\mathcal H$ be the twelve Hurwitz unit rays, using unit representatives as wall normals.
Write $e_0=1,e_1=i,e_2=j,e_3=k$; these normals comprise four coordinate axes and eight half-unit sign rays.
Outside the [constant-duration exception $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure),
any nonzero $q$ is perpendicular to at most three such normals. Count by the number of nonzero coordinates.
With one nonzero coordinate there are exactly three coordinate walls.
With two there are two coordinate walls, and half-unit walls occur only when the two absolute coordinates agree;
that case is $[e_a\pm e_b]\in\mathcal E$ and is excluded here.
With three nonzero coordinates there is one coordinate wall, while half-unit walls require one of the three
positive magnitudes to equal the sum of the other two, giving at most two further walls.
With four nonzero coordinates, half-unit walls correspond to unordered equal-sum partitions of four positive magnitudes.
There is at most one one-versus-three partition or three two-versus-two partitions.
The two types cannot coexist: a magnitude equal to the sum of the other three exceeds the sum of any two of them.
This proves the three-wall bound, including the zero-coordinate boundaries.

For $q\notin\mathcal E$, the existing constant-duration classification gives legal edges $q\to y,q\to z$
of different durations. The exception and its complement are $G$-invariant, so all three rays lie outside it.
At most nine Hurwitz normals are perpendicular to one of the three. Choose $h\in\mathcal H$ with
$\langle h,q\rangle,\langle h,y\rangle,\langle h,z\rangle$ all nonzero.
The native word endpoint $L(v)=\bar h v$ gives all three nonzero scalar coordinate.
Conjugation by a Hurwitz factor preserves the letter-factor set of real part $1/2$;
thus $L$ conjugates the 64 addresses among themselves, preserving overlaps, multiplicities and durations.
Inverse addresses are legal too, so

$$
Ly\longrightarrow Lq\longrightarrow Lz,\qquad
\tau(Ly,Lq)\ne\tau(Lq,Lz)
$$

is a legal two-edge path entirely among uncollapsed points of the same orbit.
No hidden direction within the tip is recovered in this argument.

The finite acute chain in each fixed component almost surely visits this path repeatedly.
From each state choose a legal route to $Ly$ and append the two edges.
Finitely many states and strictly positive transitions give a finite length bound $M$
and a positive success probability bound $c$.
In consecutive trials of these at most $M$ steps, the conditional probability of no occurrence in the first $n$ trials
is at most $(1-c)^n$. Repeating after every initial step gives infinitely many occurrences, without aperiodicity.
The stationary cut's initial length bias affects the first pending edge; subsequent complete instructions use the same conditional kernel.
The positive minimum and finite maximum duration on each orbit put these occurrences at elapsed times tending to infinity.
These geometric and measurable-reading dependencies enter the [registered-body reversal and OS test](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail).

<a id="ou-native-stationary-mark-memory"></a>

**Persistent-mark memory remains with the complete ray retained.** `ARGUED` The Haar factor above concerns a fixed conditional kernel. Hiding the original persistent mark also requires the [exact predictive-state classification](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure), with exception set $\mathcal E$. In the original stationary product preparation $\bar\mu(x)p_\lambda$, $x$ is the uncollapsed complete ray and $\bar\mu$ is the projective image of the original unit preparation. Conditional on the mark, the transition is reversible under this law. Although $x_j$ and $\lambda$ are independent at each individual epoch, the full ray sequence fails every finite-order Markov property on the nonexceptional part.

To prove this, put $t_*=\min T_O$ and $r_z=\Pr_z(\tau=t_*)$ on a nonexceptional native orbit. The [orbit-constant duration law](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail) gives

$$
\frac{d}{dz}\log r_z=m_O(z)-t_*>0.
$$

Another duration has positive probability, giving strictness. At least two distinct supported marks therefore make $r_{\kappa\lambda}$ have positive variance. Now condition on any finite legal full-ray segment $h=(x_0,\ldots,x_k)$, with mark posterior $\pi_h$. Every mark gives the segment strictly positive likelihood, so this posterior retains the entire original support. Given the segment and mark, the past before the segment and the future after it are independent, by factorization of the hidden Markov chain. Inverse gates preserve the original overlap and duration. Reversibility therefore makes both conditional probabilities that the immediately preceding or following duration equals $t_*$ equal to $r_z$. Writing these events as $E_-,E_+$ and conditioning over the mark gives

$$
\operatorname{Cov}(1_{E_-},1_{E_+}\mid h)
=\operatorname{Var}_{\pi_h}(r_{\kappa\lambda})>0.
$$

Both events are recovered from adjacent complete rays without address labels; the segment determines the orbit and $t_*$. If the ray sequence were $m$th-order Markov, then conditioning on a segment of at least $m$ states would make the next ray independent of the earlier past, forcing this covariance to vanish. A single current ray has $\pi_h=p$ and already disproves first-order closure. Thus the inference that epochwise independence of ray and mark allows multiplication of the prior-averaged kernel to recover the original persistent path law is false. The prior average supplies the stationary one-time conditional transition.

Under the rational height law, every nonexceptional ray and legal finite segment has positive mass, so this is an actual failure for the original preparation. Under the real Haar product law, the same factorization holds for almost every current ray and its conditional legal segments, and the finite exception is null. The bounds $0\le r_z\le1$ control every infinite mark sum. On $\mathcal E$ all conditional kernels coincide, and the ray process on a blind-only preparation is Markov. This non-Markov conclusion uses the specified stationary reversible product preparation. A known fixed mark, or another preparation in which the visible invariant orbit determines the mark, has different hypotheses and is not excluded.

Two short jump windows also quantify this path memory. In the stationary source-holding preparations below, fix the orbit and choose $0<h<\tau_{\min}$. Complete rays give $J_h(t)=\mathbf1\{X(t+h)\ne X(t)\}$, whose long-time Cesaro covariance is exactly $h^2\operatorname{Var}_\alpha(1/m_{\kappa\lambda})$. The [finite-window observation proof](appendix-h-native-reflection-and-elapsed-time.md#ou-native-window-memory) uses the component and original Palm time-mark laws specified here. Source return relaxation and this persistent path memory can therefore coexist.

### Stationary raw-clock preparations and the epoch Palm law {#ou-native-raw-clock-preparations}

`ARGUED` Reading a native endpoint at a random time requires a preparation of that time.
The same kernel admits arbitrary invariant-component mixtures; a prescribed epoch Palm law
instead determines a unique stationary preparation of finite intensity.
Here Palm law means the law at a typical instruction epoch pooled by event intensity,
rather than at one arbitrarily chosen epoch per path.
Keep every legal address, multiplicity, finite strictly positive weight and complete countable
spectral probability $p_\lambda$ of the [original persistent kernel](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail),
and put $z=\kappa\lambda$, $\kappa>0$.
Proved classical RH [@thm-ou-ch03-imported-rh] still supplies the critical-line identity of the actual zeros;
the following are written deductions on this `MODEL`.

Let $Q_{O,\lambda}$ be the two-sided stationary epoch path law at signed native orbit $O$ and mark,
with uniform initial point on $O$, the original conditional sampling $K_z$ at every step,
and one mark throughout the path.
[Acute reachability](#ou-boundary-full-acute-orbits) makes this finite chain connected.
A stationary vector for a symmetric transition attains a maximum; the averaging identity
forces every neighbor to have that value, and connectivity makes the vector uniform.
Thus its component epoch law is unique, without an aperiodicity assumption.
Write $\eta$ for the original rational height law or the separately specified real Haar law,
and $\nu$ for its orbit distribution. Invariance under $G$ makes its conditional law on an orbit uniform:
averaging any function over the finite group gives its orbit average.
Orbit integrals are countable sums for the rational preparation and integrals against the Haar orbit distribution otherwise.

On an epoch path $\omega$ write $x_n=[q_n]$, $S_0=0$ and
$S_{n+1}-S_n=\tau_n$ for every integer $n$, using the same actual positive durations.
For phase $r\in[0,\tau_0)$ choose the unique $N_r(t)$ with

$$
S_{N_r(t)}\le r+t<S_{N_r(t)+1},\qquad
X(t)=x_{N_r(t)},\qquad A(t)=r+t-S_{N_r(t)}.
$$

The observation holds the source ray on each half-open interval, using the arriving source
and age zero at an epoch. On each fixed orbit,
$0<t_*(O)=\min T_O\le\max T_O<\infty$ ensures nonexplosion in both directions,
so the inverse clock exists for every real time.
This pathwise fact supplies neither a uniform duration floor across orbits nor global integrability.
It supplies no arc interior and differs from the existing nearest-endpoint reflection observation of Pell blocks.

**The original preparations have finite positive global mean.** Put
$m_O(z)=\sum_{t\in T_O}t f_{O,z}(t)$ and define

$$
B_\eta(z)=\int m_O(z)\,\nu(dO),\qquad
M_\eta=\sum_\lambda p_\lambda B_\eta(\kappa\lambda).
$$

At a minimum-height representative $q=v/h$, every native gate matrix has coefficients in
$\tfrac14\mathbb Z$. A positive overlap is therefore an integer divided by $4h^2$,
and is at least $1/(4h^2)$. The orbit-constant complete overlap histogram propagates
$\tau\le\log(4h^2)$ throughout the orbit. Every normalized positive weighted mean obeys this bound.
The existing height count gives

$$
\frac{24\log2}{Z}\le M_\mu
\le\frac{288}{Z}\sum_{h\ge1}(2h+1)^4h^{-6}\log(4h^2)<\infty.
$$

The lower bound uses the Hurwitz orbit of mass $24/Z$ and constant duration $\log2$;
the upper series is dominated by $\sum h^{-2}(1+\log h)$.

For real Haar preparation reuse the [one-address overlap law](appendix-a-hopf-fiber-clocks.md#ou-bilateral-gate-continuation-fibers):
each signed overlap $u_b$ has density $2/3$ on $[-1/2,1]$.
Set $b_b(q)=-\log u_b(q)$ when $0<u_b(q)<1$, and zero on illegal edges.
The finite sum $\sum_{b=1}^{64}b_b(q)$ dominates every $m_O(z)$, and

$$
M_{\mathrm{Haar}}\le\frac{128}{3}\int_0^1-\log u\,du=\frac{128}{3}.
$$

The improper integral is the limit of $1+\epsilon\log\epsilon-\epsilon$ as $\epsilon\downarrow0$, namely one.
No independence among addresses is used. For a uniform positive lower bound take $c=253/256$.
For one address $\Pr(u_b>c)=1/128$, so the union bound gives probability at least one half
that every overlap is at most $c$. Every legal duration on this event is at least $\log(256/253)$;
hence $B_{\mathrm{Haar}}(z)\ge\tfrac12\log(256/253)>0$.
Both geometric dominators are independent of the weights and finite $z$.
Tonelli's theorem therefore handles the full mark mixture without bounded weights,
spectral moments or ordinate cutoffs; weights on the real carrier remain Borel as stipulated in the original kernel.

**Component mixtures and a prescribed Palm preparation.** Abbreviate $i=(O,\lambda)$ and $m_i=m_O(\kappa\lambda)$.
If $\Phi_t$ denotes the phase flow above, the stationary time law of one component is

$$
P_i(F)=\frac1{m_i}\mathbb E_{Q_i}\int_0^{\tau_0}F(\Phi_r(\omega,0))\,dr.
$$

To check stationarity directly, put $f_\omega(v)=F(\Phi_v(\omega,0))$ for bounded $F$.
Translation by $t\ge0$ changes the unnormalized integral by
$\int_{\tau_0}^{\tau_0+t}f_\omega(v)dv-\int_0^t f_\omega(v)dv$.
After crossing $\tau_0$, the first term equals $\int_0^t f_{\theta\omega}(v)dv$,
where $\theta$ shifts the epoch path. Their expectations agree by epoch stationarity.
Each term is bounded by $t\|F\|_\infty$; the inverse flow gives all real translations.
Given an edge, phase is uniform, while the edge selected at a time cut is weighted by its duration.

Every component probability $\alpha(di)$ gives a stationary mixture $P_\alpha=\int P_i\,\alpha(di)$.
Within a fixed component, stationary phase has translation-invariant density inside holding intervals,
hence constant density; the unique epoch law and normalization then give $P_i$.
Disintegration over the invariant labels shows that these mixtures exhaust stationary preparations on this suspension.
Its event intensity is $J_\alpha=\int m_i^{-1}\alpha(di)$, possibly infinite.
If $0<J_\alpha<\infty$, its normalized epoch Palm component law is
$\beta(di)=\alpha(di)/(m_iJ_\alpha)$.
Conversely, take a stationary law with finite positive intensity $j$ and prescribed Palm law
$Q_\beta=\int Q_i\,\beta(di)$. Partition a unit time integral into the actual holding intervals,
and apply the event intensity measure $j\,ds\,Q_\beta$ at their initial epochs.
Tonelli's theorem gives the occupation identity

$$
\mathbb E_P F=j\mathbb E_{Q_\beta}\int_0^{\tau_0}F(\Phi_r(\omega,0))\,dr.
$$

Putting $F=1$ yields $j\int m_i\beta(di)=1$.
Thus a finite-intensity stationary suspension with that Palm law exists exactly when
$0<M_\beta:=\int m_i\beta(di)<\infty$, and is unique:
$\alpha(di)=m_i\beta(di)/M_\beta$ and $j=1/M_\beta$.
This necessity argument assumes neither ergodicity of the mixture nor a uniform orbitwise duration floor.

For the original product epoch law $\beta(dO,\lambda)=\nu(dO)p_\lambda$, the bounds above prove existence.
Its unique suspension $P^{\mathrm{Palm}}$ has

$$
\begin{aligned}
P^{\mathrm{Palm}}(dO,\lambda)&=\frac{m_O(\kappa\lambda)}{M_\eta}\nu(dO)p_\lambda,\\
P^{\mathrm{Palm}}(dq,\lambda)&=\frac{m_{O(q)}(\kappa\lambda)}{M_\eta}\eta(dq)p_\lambda,\\
P^{\mathrm{Palm}}(\lambda)&=\frac{p_\lambda B_\eta(\kappa\lambda)}{M_\eta}.
\end{aligned}
$$

The second line sums outgoing edges, leaving the orbit-constant mean $m_O$ at the source.
It preserves the original mark marginal exactly when $B_\eta(\kappa\lambda)=M_\eta$ at every positive-mass mark.
Preserving the entire original source/mark product requires the stronger condition
$m_O(\kappa\lambda)=M_\eta$ almost everywhere.
The existing finite-sum derivative is $m_O'(z)=-\operatorname{Var}_{O,z}(\tau)$:
it vanishes on the [invariant exception $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure),
where $m_O=\log2$, and is strictly negative elsewhere.
Compare two finite $z$ term by term. Positive mass on nonexceptional orbits makes $B_\eta$ strictly decreasing,
without differentiating an infinite sum. Both original preparations have this strictness.
Their original complete multiple-mark spectra therefore change marginal under this Palm suspension,
increasing the relative weights of smaller $z$.
For product preparations with $\kappa>0$ and at least two distinct marks, mark preservation
is equivalent to $\eta(\mathcal E)=1$. One mark always preserves its marginal but can still bias the source law;
an exception-only preparation preserves the entire product. At the boundary $\kappa=0$ the mark marginal
is also preserved, while source bias can remain.

Another explicit preparation first normalizes each component and then mixes with the original weights:
$P^{\mathrm{comp}}=\sum_\lambda p_\lambda\int P_{O,\lambda}\nu(dO)$.
It preserves the original source/mark product at every stationary cut. If
$J=\sum_\lambda p_\lambda\int m_O(\kappa\lambda)^{-1}\nu(dO)<\infty$,
its Palm component law is instead $\nu(dO)p_\lambda/(m_O(\kappa\lambda)J)$.
If $J=\infty$, it remains a stationary probability without a finite-intensity global Palm probability normalization.
It equals $P^{\mathrm{Palm}}$ exactly when $m_i$ is constant almost everywhere on the original component support.
One may also normalize within each mark first:

$$
P^{\mathrm{mark}}=\sum_\lambda p_\lambda
\int\frac{m_O(\kappa\lambda)}{B_\eta(\kappa\lambda)}P_{O,\lambda}\,\nu(dO).
$$

It preserves time mark law $p$, has intensity $J_{\mathrm{mark}}=\sum_\lambda p_\lambda/B_\eta(\kappa\lambda)$,
and Palm mark law $p_\lambda/(B_\eta(\kappa\lambda)J_{\mathrm{mark}})$.
The uniform positive bounds above make this intensity finite. These distinct preparations have separately normalized [whole-source ray return baselines](appendix-h-native-pointwise-return.md#ou-native-geometric-return-baselines); the [logarithmic limit-passage theorem and common-weight counterexample](appendix-h-native-pointwise-return.md#ou-native-geometric-return-control) show that finite global mean does not control the normalized remainder. No physical selection rule has been specified.
For the rational law the exception mass is $(24/Z)\log2/M_\mu$ under $P^{\mathrm{Palm}}$
and $24/Z$ under $P^{\mathrm{comp}}$; both have conditional mark law $p$ within the exception.
The finite Haar exception remains null under these absolutely continuous suspensions.

This comparison of preparations is not a dynamical redistribution of the persistent mark.
Starting from the original epoch product, its marginal is $p$ at every deterministic elapsed time
because the mark is constant on each path. The source marginal also remains $\eta$:
conditional on one duration, inverse addresses make the successor matrix symmetric,
and orbit-constant multiplicities make it stochastic and uniform-law preserving.
Given any duration sequence and mark, its matrix products still preserve that law;
$N_0(t)$ depends only on durations, so averaging gives the product marginal at every fixed $t$.
This does not make the epoch-started experiment a stationary suspension:
its initial age is zero surely, whereas stationary phase has zero probability of age zero.

The [ordinary elapsed-time reversal and full-ray OS test](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail)
and its [registered-body version](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail)
distinguish these stationary source-holding preparations precisely: both complete-ray and actual registered-body laws
are reversal invariant exactly when their component probability is supported on $\mathcal E$.
Every stipulated component mixture has a strictly negative two-time body-coordinate polynomial pairing in every positive future window.
Consequently, an OS-positive target theory admits no intertwiner that preserves this preparation probability,
the actual clock and ordinary time reflection, and pulls back its observable algebra onto all registered-body coordinate polynomial cylinders:
such a pullback would preserve the strictly negative pairing.
The stronger contract requiring all complete-ray cylinders is therefore excluded as well.
This constraint concerns the full stated contract; coarser observations and geometric reflection $F$ require their own tests.

After fixing one known complete orbit and specifying $P_O^{\mathrm{comp}}$, the [geometrically uniform certificate](appendix-h-native-uniform-reflection-certificate.md) gives four raw-clock readings, a negative margin uniform over all finite positive gains and weights, and the domain, error, and independent whole-record contracts for one lawful body-polynomial witness. It quantifies the intertwining obstruction at a prespecified observable while retaining the original selected spindle's nonclosure and future-tip information loss.

### Complete future prediction at a source-holding cut {#ou-native-raw-cut-prediction}

`ARGUED` Under this raw-clock convention, what information predicts the complete future?
Fix the uncollapsed current complete ray $x$ and retain every jump's exact time and complete successor ray.
Every legal instruction changes the ray: otherwise its absolute overlap would be one and the guard would exclude it.
Thus this observation sees every completion, unlike sparse sampling that hides intermediate jumps.
The cut may be a nonanticipating choice from the observed past or one of the explicit stationary preparations above.
Let $R>0$ be the pending edge's residual duration and $Y$ its successor ray;
after its completion, sampling continues with the original $K_z$.

Put $z^\dagger=z$ off $\mathcal E$ and the common symbol $*$ on $\mathcal E$.
Given the actually observed information $\mathscr H$, the exact state for complete future prediction is

$$
\Lambda_{\mathscr H}=\operatorname{Law}(R,Y,z^\dagger\mid x,\mathscr H).
$$

Two histories at the same $x$ give equal complete future laws if and only if these joint posteriors agree.
For sufficiency, hold $x$ until $R$, jump to $Y$, then compose the original conditional epoch kernels;
on $\mathcal E$ that continuation is mark independent.
For necessity, read $R,Y$ from the first future jump.
Discard that first residual and use the [proved complete-duration mean limit](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification):
off invariant $\mathcal E$, subsequent conditional IID durations have mean converging almost surely
to the strictly decreasing $m_O(z)$, recovering the unique $z$.
The complete future therefore recovers the triple almost surely, so its distribution must agree.
The limit holds at each finite mark and orbit; integration over the preparation retains probability one.
If addresses are also reported at completion, replace $Y$ by the pending address; the same recovery proves the corresponding equivalence.
This classifies complete future laws, rather than one-step averaged rows or identification from one finite realization.

**When does the joint age/mark posterior suffice?** Impose the further contract that the pending edge
has no advance preview and that, conditional on $x,z,A=a$, its only revealed information is survival.
Completed records from the original epoch start and the phase preparations above satisfy this contract;
other encoded preparations require their own check.
Put $H_{O,z}(a)=\sum_{t>a}f_{O,z}(t)$. For $0\le a<\max T_O$ this is strictly positive, and

$$
\Pr(b\mid x,z,A=a)=
\frac{K_z(x,b)1_{\{\tau_b(x)>a\}}}{H_{O,z}(a)},\qquad
R=\tau_b(x)-a,\quad Y=[g_bq].
$$

Either unit lift $q$ of the current ray gives the same law.
At an age equal to a supported duration, survival still means strict $\tau_b>a$; that edge has already completed.
Age $a=\max T_O$ is inadmissible inside an interval, and $H=1$ for $a<\min T_O$.
Integrate this kernel against $\Theta=\operatorname{Law}(z,A\mid x,\mathscr H)$ to predict the entire future.
An unobserved age must be integrated, rather than inserted as data.
For example, no jump for another $h$ has likelihood $H_{O,z}(a+h)/H_{O,z}(a)$ and shifts age to $a+h$.

This reduction is exact as well. At the first jump the complete ray pair determines
$\tau(x,Y)=-\log|q\cdot q_Y|$, so the future recovers $A=\tau(x,Y)-R$.
The absolute value decodes an already legal positive overlap and admits no negative edge.
Subsequent durations recover $z$. Predictive equivalence off $\mathcal E$ is therefore exactly equality of $\Theta$;
on $\mathcal E$ it is equality of the age marginal, because all durations are $\log2$ and all continuation kernels agree.
An arbitrary input correlation between age and mark can still encode information in the residual time;
erasure here concerns the mark needed for conditional continuation, rather than history independence under every preparation.
If only one duration exceeds $a$, the first surviving-edge law can be independent of $z$,
yet later complete durations still distinguish $z$ off the exception. The first-jump law cannot replace complete future equivalence.

### Geometric reflection and native path pairings {#ou-boundary-native-geometric-reflection}

**Does geometric $F$ lift to the required projective state?** `ARGUED` On the full projective carrier there is no involution $J$ satisfying $\rho J=F\rho$. Since $F$ sends the future tip to the past tip and the latter has only the scalar ray $[1]$ as its inverse image, $J$ would send every pure-imaginary ray to $[1]$. The distinct inputs $[i],[j]$ already contradict injectivity of an involution. This proof applies to the original rational unit rays, all rational rays and real projective space. It is a set-theoretic obstruction for the stipulated global registration and tip swap.

On the ordinary domain $a>0,B>0$, the existing formula $F(a+b)=B+ab$ remains an involution of all rational ordinary rays; it cannot extend to that tip swap on the uncollapsed full projective space. On rational unit rays it also requires the reflected ray to remain in square class one: $N(Fq)=BN(q)$ makes this equivalent to $B$ being a rational square. The example $(2+i+2j)/3$ above violates that requirement. The global result leaves intact ordinary subdomains actually closed under $F$, the preceding Haar almost-everywhere factor, and the exact clock-equality conditions on common-acute edges.

`ARGUED` Keeping the actual preparations above gives an exact one-time test of geometric $F$. Define the bounded reading on the entire real boundary by

$$
k(\rho([a+b]))=\frac{a^2}{a^2+b\cdot b},\qquad h=k-1/2.
$$

The reading $k$ is one at the past tip and zero at the future tip, so it respects the collapsed fiber. The existing norm identity for $F$, together with its separate tip swap, gives $k\circ F=1-k$ and $h\circ F=-h$ globally. Left multiplication by $1,i,j,k$ belongs to $G$ and permutes the four squared coordinates. Both the existing rational height law and real Haar law are $G$-invariant, so the four squared-coordinate means agree and sum to one. Consequently

$$
\mathbb E_\mu k=1/4,\qquad \mathbb E_\mu(k\circ F)=3/4.
$$

This follows from $G$-invariance, not from native stationarity alone. Thus $\rho_*\mu$ is not $F$-invariant; no alternative $F$-symmetric measure has been substituted. The rational law gives a direct tip check as well: $\{\pm1\}$ has mass $2/Z$, whereas the future tip contains the six imaginary axial units of total mass $6/Z$ and further positive-mass points such as $(3i+4j)/5$. Its mass is therefore strictly greater than $6/Z$. Both tips are null for real Haar measure.

In transfer-operator expressions, $h$ denotes its pullback $h\circ\rho$ to unit quaternions.

**Inserting geometric $F$ into the existing link reflection.** For the two-instruction path $Y_j=\rho(X_{2j})$, define the candidate transformation $(\Theta_FY)_j=F(Y_{1-j})$ on the ambient real boundary path space, and take the single future observable $\mathcal O(Y)=h(Y_1)$. This requires $h$ on the whole boundary, including points to which $F$ may send the rational-unit support. The definition does not assert that $\Theta_F$ preserves the native path law. Using $h\circ F=-h$ and the existing stationary self-adjoint $P$ gives

$$
\mathbb E[\overline{\mathcal O(\Theta_FY)}\mathcal O(Y)]
=-\langle h,P^2h\rangle_\mu=-\|Ph\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

The strict bound comes from the actual scalar orbit. At $1$, addresses of Hamming distance zero, two and three have overlaps $1,0,-1/2$, respectively, and are excluded by the acute rule. Exactly 24 distance-one addresses are admitted, all of overlap $1/2$ and with output scalar square $1/4$. Hence $Ph(1)=-1/4$ for every positive $w$, and the existing full-support rational law has $\mu(\{1\})=1/Z>0$. The reading $h$ vanishes on the waist, but this preparation is not confined to it. Ordinary time-index reflection gives the opposite sign, $+\|Ph\|^2$, and the existing two-instruction link reflection positivity remains valid.

The same strict negative bound extends to the [persistent RH-mark coupling specified in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection) under its full hypotheses: fixed $\kappa>0$, finite absolute ordinates, the original probabilities $p_\lambda$, the same rational orbit measure, strictly positive reweighting, and the conditional instruction-by-instruction path composition by $P_\lambda$. The scalar outputs are unchanged, so $P_\lambda h(1)=-1/4$, and hiding the mark gives geometric pairing

$$
-\sum_\lambda p_\lambda\|P_\lambda h\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

Since $|h|\le1/2$ and each $P_\lambda$ is a contraction, the sum is dominated by $\sum p_\lambda/4$. When the mark is visible, the same mark-independent observable is already negative. This geometric candidate therefore differs from the existing positive OS reflection. It neither invalidates ordinary time reflection nor adds a geometric boundary clock or physical-time law to the model.

For continuous physical-time position paths, the [full position-algebra criterion](appendix-a-transfer-spectrum.md#ou-actual-position-os-obstruction) gives a separate result under local absolute continuity and its other stated hypotheses. This exact fixed two-instruction pairing uses no continuity or velocity hypothesis.

The actual body already has two positive comparison results. [RH energy on actual normal-time frames](appendix-a-actual-normal-frame-dynamics.md#ou-marked-normal-frame-rh) keeps actual horizontal transport and its accrued normal clock, adds a selected conditional Haar refresh of rate $\kappa\lambda$, and characterizes that rate through one/two-time mode tests. The [positive path Grams](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram) combine a common mark, actual transport matrices and path clocks with the complete prime-power heat smoothing, giving exact clock/transport nullspaces and quantitative separation. These results retain their specified dynamics and calibration conditions. The present classification uses the same original 64-address process, height preparation, instruction clock and persistent tilt kernel; refresh has not been added to that kernel. The preceding [common two-time support](#ou-boundary-native-literal-arc-pair) excludes weak approximation of that nondegenerate three-dimensional base diffusion by its literal shortest spinor arcs. A physical intertwiner from the original process to actual-body dynamics or features still requires explicit observation and path contracts, together with connection, reflection, probabilities, preparation and clock, and physical weight and gain selection. Predictive-state classification does not supply that intertwiner or change the unfinished status of the [four physical derivations without fitting](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-4).

### A single observation pair and the ternary comparison {#ou-ternary-single-pair-closure}

`ARGUED` Work on the projective rotor group $G=\operatorname{Sp}(1)/\{\pm1\}\cong\mathrm{SO}(3)$, the unit quaternions with only their overall signs identified. Assume the observation equivalence is compatible globally with each of the three slots of the Omega comparison $[x,y,z]=xy^{-1}z$. It is then preserved by arbitrary left and right translations, since fixing the middle slot at the identity gives multiplication.

Suppose an identified pair $x,y$ has relative rotation $h=x^{-1}y$ of principal angle $\alpha>0$. Let $\mathcal C_\alpha$ denote its conjugacy class. For two rotations from this class, the product of their positively oriented angle-$\alpha$ lifts with unit axes $u,v$ has scalar part $\cos^2(\alpha/2)-\sin^2(\alpha/2)u\cdot v$. Its absolute value ranges from $\max(0,\cos\alpha)$ to one. Conjugating the product allows any axis. Thus two factors give exactly the rotations of angle at most $\min(2\alpha,\pi)$. Inductively $k\ge2$ factors give the ball of angle $\min(k\alpha,\pi)$. To increase the number of factors, split an angle at least $\alpha$ along a common axis, and realize a smaller angle by two factors before expanding one of them by induction. The triangle inequality for the rotation angle also gives the necessary upper bound.

The minimum factor count for a relative angle $\beta$ is

$$
N_\alpha(\beta)=
\begin{cases}
0,&\beta=0,\\
1,&\beta=\alpha,\\
\max(2,\lceil\beta/\alpha\rceil),&\text{otherwise}.
\end{cases}
$$

Every such factor propagates the original identification, so one nontrivial pair makes the full ternary-compatible observation space a single class. For a metric report distance $\ell$, assume $\ell(axb,ayb)\le\ell(x,y)+\varepsilon$ for all $a,b,x,y$. If the seed has $\ell(x,y)\le\delta$, then a jump from $p$ to $pghg^{-1}$ has cost at most $\delta+\varepsilon$, by taking $a=pgx^{-1}$ and $b=g^{-1}$. A pair of relative angle $\beta$ therefore satisfies $\ell(p,q)\le N_\alpha(\beta)(\delta+\varepsilon)$. For vanishing $\alpha$, the condition $(\delta+\varepsilon)/\alpha\to0$ forces the report diameter to tend to zero.

For each prescribed $\beta$ the factor count is attainable by a continuous report metric. With $\theta$ the ordinary rotation-angle distance, define

$$
d_M(p,q)=\inf_{k\ge0}\bigl(k+M\,\operatorname{dist}_\theta(p^{-1}q,\mathcal C_\alpha^k)\bigr),\qquad
\mathcal C_\alpha^0=\{1\}.
$$

Inversion and conjugation preserve these sets. Multiplying a $k$-factor approximation and an $\ell$-factor approximation adds at most their angular errors and their factor counts, giving the triangle inequality. When $\theta(p,q)<1/M$, the zero-factor term is strictly smaller than every positive-factor term, so $d_M=M\theta$ locally and induces the ordinary topology. For a fixed angle $\beta$, the sets with fewer than $N_\alpha(\beta)$ factors are compact and separated from that rotation. Choose $M$ large enough to make all those terms cost at least $N_\alpha(\beta)$ and take $M\alpha\ge1$. This gives seed distance one, $\varepsilon=0$ by bi-invariance, and distance exactly $N_\alpha(\beta)$ at the prescribed angle.

For the actual boundary registration $\rho$, both $[i]$ and $[j]$ register at the future tip. Left multiplication by $-i$ sends them to $[1]$ and $[-k]$, which register at the past and future tips respectively. This left translation is obtained by fixing two slots of the ternary comparison. It separates points in one registration fiber, so the full ternary comparison fails to descend to the actual boundary. Each proposed action on the boundary requires its own descent condition.

Before boundary registration, the twelve native projected attitudes carry the left and right translations of the tetrahedral group $T\cong A_4$. The identity class of a translation-compatible equivalence is a normal subgroup. A half-turn seed normally generates the four-element subgroup, so three classes remain, with relative angle $2\pi/3$ between different classes. A three-cycle seed normally generates the whole group. When the same finite gate group acts on all attitudes, propagating a single pair only touches the two finite orbits through the seed. On a free orbit of size $144$, also before boundary registration, a seed from an element of order two leaves $72$ two-point classes, the maximum number of classes on one orbit containing a nontrivial pair.

### Global report gain from small Cayley angles {#ou-ternary-report-gain}

`ARGUED` For any report pseudodistance $\ell$ on $\mathrm{SO}(3)$, put $c(t)=\sup_{\theta(p,q)=t}\ell(p,q)$, where $\theta$ denotes the principal-angle distance. The preceding least-factor expression joins any two rotations at angle $\beta$ by $N_t(\beta)$ jumps of angular length $t$. The triangle inequality gives $c(\beta)\le N_t(\beta)c(t)$ even for a report that varies with the placement and orientation of the seed. At each fixed $\beta>0$, for $0<t<\beta$ we have $tN_t(\beta)\to\beta$ as $t\downarrow0$. It follows that

$$
\operatorname{Lip}_{\theta}(\ell)
=\sup_{0<\beta\le\pi}\frac{c(\beta)}{\beta}
=\lim_{t\downarrow0}\frac{c(t)}{t}.
$$

The last equality also holds for infinite gain because the lower bound applies separately to every $\beta$. The frozen classical RH theorem [@thm-ou-ch03-imported-rh] supplies the critical-line position $\rho=1/2+i\gamma$ of each nontrivial zero. At positive zero height $\gamma$, take the principal angle $t_\gamma=2\arctan(1/(2\gamma))$ from the Cayley phase and use half of that angle in its unit-quaternion lift. Since $\gamma t_\gamma\to1$, the global gain is $\lim_{\gamma\to\infty}\gamma c(t_\gamma)$. A fixed report with $c(t_\gamma)=o(t_\gamma)$ therefore has zero report distance everywhere. For reports that vary with the calibration, the factor count gives diameter $O(1/\gamma)$ when the whole transported seed family has $c(t_\gamma)=O(t_\gamma^2)$.

A zero report gap at one placement can coexist with positive global gain. Take $p=I$, let $q=Q$ be a positive quarter-turn about $e_3$, and use the Hopf-type report $p\mapsto pe_3$. Both initial reports are $e_3$. Right multiplication by the positive quarter-turn $B$ about $e_2$ gives reports $e_1$ and $e_2$. The body-frame relative element $p^{-1}q$ becomes $B^{-1}QB$, preserving its conjugacy class and principal angle. The spatial relative element $qp^{-1}$ remains $Q$. A quadratic loss in one orthogonal clock comparison therefore constrains the full carrier only with a bound on the transported seeds.

With a global bound $\ell\le L\theta$ and $c(\alpha)\le\delta$, the exact upper envelope is

$$
D_{L,\delta}(p,q)=\inf_{k\ge0}\bigl(k\delta+
L\operatorname{dist}_\theta(p^{-1}q,\mathcal C_\alpha^k)\bigr).
$$

A chain of $k$ seed jumps followed by an angular correction gives this bound. The chain triangle inequality and conjugation symmetry make the envelope a bi-invariant pseudodistance satisfying both bounds, so it attains the envelope simultaneously. For $L,\delta>0$ it is a continuous metric because $D_{L,\delta}\ge\min(L,\delta/\alpha)\theta$. A zero budget gives the zero pseudodistance, and $\delta\ge L\alpha$ gives $L\theta$.

For $0\le\delta\le L\alpha$ and $L>0$, let $x=\delta/(L\alpha)$ and $y=\beta/\alpha$. The radial envelope divided by $L\alpha$ is $\min(y,x+1-y,2x)$ for $0\le y\le1$ and $mx+\min(s,x)$ for $y=m+s\ge1$, with $m$ integral and $0\le s<1$. The formula follows from the angular distances to the identity, the angle-$\alpha$ sphere and the higher factor balls. Subtracting $xy$, the first interval attains its maximum at $y=\min(2x,(1+x)/2)$, while every later interval has excess at most $x(1-x)$. The sharp global excess over $(\delta/\alpha)\beta$ is

$$
L\alpha\begin{cases}
2x(1-x),&0\le x\le1/3,\\
(1-x^2)/2,&1/3\le x\le1.
\end{cases}
$$

### Joint budgets at several seed angles {#ou-ternary-mixed-seed-cost}

`ARGUED` When the transported bounds are available at several principal angles, their conjugacy classes can be multiplied together. For a finite list $a_1,\ldots,a_n\in[0,\pi]$, write $S=\sum_i a_i$ and $M=\max_i a_i$, taking $S=M=0$ for an empty list. The product $\mathcal C_{a_1}\cdots\mathcal C_{a_n}$ consists of every rotation whose angle lies in

$$
[\max(0,2M-S),\min(\pi,S)].
$$

Two angles $a,b$ give the interval $[|a-b|,\min(\pi,a+b)]$ by varying the dot product of the two quaternion axes in the scalar part of the product. When a class of angle $a$ is appended to a product with interval $[l,u]$, the new minimum is $\max(0,l-a,a-u)$, while the new maximum is $\min(\pi,u+a)$. Every angle between them is attained because each conjugacy class is connected and the angle of the product is continuous. Conjugation realizes all axes. Substitution gives the stated interval by induction.

Suppose $c(a_i)\le\delta_i$ for each seed and $\ell\le L\theta$. For any finite list of seed indices, let $\Delta$ be its sum of costs, and let $I$ be its attainable angle interval above. The exact upper envelope at angle $\beta$ is $\inf(\Delta+L\operatorname{dist}(\beta,I))$ over all such lists, including the empty list. The angular correction can be performed about the same axis. Inverting and concatenating lists proves symmetry and the triangle inequality. The empty list supplies the global bound and each single-element list supplies the corresponding seed bound. Thus the envelope is an admissible bi-invariant pseudodistance and realizes all pointwise bounds simultaneously.

The mixed bound can be strictly stronger than either budget alone. With seed angles $2\pi/5$ and $3\pi/5$, costs $1$ and $3/2$, and $L=15/\pi$, the mixed pair reaches $\pi$ at cost $5/2$. Each angle alone gives cost $3$. The zero-factor, one-factor and two-cheaper-factor choices cost at least $3$ once the angular correction is included, and any list of three or more factors costs at least $3$.

For an infinite collection suppose $\inf_{a_i\ge\eta}\delta_i>0$ at every $\eta>0$, interpreting an empty infimum as $+\infty$. Then the angular Lipschitz gain of the envelope $D$ is

$$
\operatorname{Lip}_{\theta}(D)
=\lim_{\eta\downarrow0}\min\left(L,\inf_{0<a_i<\eta}\frac{\delta_i}{a_i}\right).
$$

For a sufficiently small target angle $\beta$, the price of any factor at angle at least $\eta$ exceeds the empty-list cost $L\beta$. For the remaining lists, the triangle inequality for angles bounds the cost below by $\beta$ times the minimum on the right. The upper bound follows from $D\le L\theta$ and from sampling $D$ along seed angles tending to zero with cost ratios tending to the limiting infimum. If some seed costs instead tend to zero at angles bounded below by $\eta>0$, a bounded number of factors from any of those classes reaches any target, and the entire envelope vanishes.

### Clock recovery from a finite set of zeta zero frequencies {#ou-actual-body-finite-frequency-clock}

`ARGUED` The frozen Riemann Hypothesis theorem gives $\rho=1/2+i\gamma$ for every nontrivial zeta zero. Fix a regular spindle meridian and take a finite set $\Gamma$ of these real ordinates. Take the signed report height from the fixed real space $V=\operatorname{span}\{1,\cos(\gamma t),\sin(\gamma t):\gamma\in\Gamma\}$, of dimension $d$, on a fixed interval. This is the model with a prescribed finite spectral height. The disk radius is $\sqrt{1-z^2}$ for height $z$, and the regular meridian speed squared is $z'^2/[8(1-z^2)]$. [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

If two complete timed report histories differ by $\delta$, then their squared heights differ by at most $2\delta$. In the fixed analytic space there is a positive lower bound on $\|fg\|_\infty$ for pairs of sup-norm unit functions. The unit spheres are compact and a product of two nonzero analytic functions cannot vanish identically. Differentiation is bounded on the fixed space. Applying these facts to $f=z_1+z_2$ and $g=z_1-z_2$ gives $\|z_1'^2-z_2'^2\|_\infty=O(\delta)$. With a fixed tip exclusion and a subluminal speed margin, the proper times therefore differ by $O(\delta)$. The linear order is attained by comparing zero height with a small multiple $af$ of a fixed nonconstant waveform with zero endpoints, when that scaling is allowed. The disk difference has order $a^2$, and the clock difference is $a^2\int(f')^2/16+O(a^4)$. [Fixed-frequency clock bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305531519)

There is a finite observation version. Write $\Phi(t)$ for a basis evaluation vector of $V$. Choose $2d-1$ times so that every $d$ evaluation vectors are independent. This holds generically because every such evaluation determinant is a nonzero analytic function of its time tuple. Let $\sigma$ be the least singular value among the $d$-row matrices. For a function with coefficient vector $c_f$, at least $d$ sampled values obey $|f(t_j)|\ge\sigma\|c_f\|_2/\sqrt d$. The two large-value index sets for $f,g$ intersect, so
$$
\|c_f\|_2\|c_g\|_2\le(d/\sigma^2)\max_j|f(t_j)g(t_j)|.
$$
For the height sum and difference this controls both $z_1^2-z_2^2$ and $z_1'^2-z_2'^2$ throughout the interval from sampled disk differences. It gives the same linear proper-time bound, and exact samples recover the height up to the global reflection. [Finite magnitude observations](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305579379)

For generic fixed schedules with $2d-2$ times and $d\ge2$, even the clock can be ambiguous. Split the times into two lists of $d-1$. The signed minors of each evaluation matrix give nonzero null functions $f,g$. The two heights $a(f+g)$ and $a(f-g)$ have identical sampled magnitudes but a clock difference $-a^2\int f'g'/4+O(a^4)$. The integral is a nonzero analytic function of the lists. On coincident full-rank lists it equals $\int(f')^2>0$. Thus it is nonzero for generic distinct lists. This lower bound allows both sufficiently small coefficient profiles and leaves signed endpoint values free. [Generic fixed-schedule lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305606600)

For one positive ordinate $\gamma$, take duration $L=2\pi/\gamma$ and the five times with half-angle tangent $p=0,1/2,1,2,-1$, using phase $3\pi/2$ for the last. The basis rows are $(1,(1-p^2)/(1+p^2),2p/(1+p^2))$. The smallest absolute three-row determinant is $6/25$, and the least singular value is at least $2/25$ since the squared Frobenius norm is six. At the first four times, $f=-1+\cos(\gamma t)+\sin(\gamma t)$ and $g=-4/5+\sin(\gamma t)$ vanish on complementary pairs. The heights $a(f+g)$ and $a(g-f)$ have identical four disk reports and both signed endpoints, but their clock difference is $-\pi\gamma a^2/4+O(a^4)$. [Exact one-ordinate replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305713452)

The clock error changes when the experiment may select an actual ordinate below a growing cutoff $\Lambda$. Compare one-frequency heights with the stationary waist and fix a uniform $C^{3,1}$ budget. The maximum clock deficit for disk discrepancy $\delta$ has order $\min(\Lambda^2\delta,\delta^{3/4})$ as $\min(\Lambda,\delta^{-1/8})$ grows. The height amplitude is $O(\sqrt\delta)$. The oscillatory derivative is bounded both by $O(\Lambda\sqrt\delta)$, using a full period for each sufficiently high frequency, and by the four-point interpolation bound $O(\delta^{3/8})$. A matching profile uses $a[\cos(\gamma(t-L/2))-\cos(\gamma L/2)]$ with $a$ of order $\sqrt\delta$ and an actual ordinate $\gamma$ comparable to $\min(\Lambda,c_0a^{-1/4})$ for sufficiently small fixed $c_0>0$. The Riemann–von Mangoldt formula supplies an actual ordinate in every sufficiently high interval $[Y/2,Y]$. Both signed endpoints are at the waist, and the clock deficit is asymptotic to $La^2\gamma^2/32$. [Actual-zero cutoff estimate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305897123)

### Chamber coordinates for the native orbit equivalence {#ou-boundary-native-d4-quotient}

`ARGUED` Use the full four-coordinate spinor carrier and the equivalence generated by every native word endpoint and registration. The native words generate the finite bilateral Hurwitz group above. Registration collapses the projective pure-imaginary plane, so the equivalence closes together exactly those orbits meeting this plane. Their union on the unit spinor sphere is the arrangement $F=\bigcup_h\{q:h\cdot q=0\}$, with $h$ ranging over the twelve Hurwitz unit rays. Indeed the scalar coordinate of $Lq\bar R$ is $\langle\bar L R,q\rangle$. Each orbit outside $F$ remains one class.

The twelve walls form the $D_4$ reflection arrangement. The orthogonal change of frame with columns $(e_1\pm e_2)/\sqrt2,(e_3\pm e_4)/\sqrt2$ sends the standard $D_4$ unit roots to the eight coordinate units and sixteen half-units. Reflection in the wall normal to $h$ is $q\mapsto-h\bar qh$. The product of two such reflections belongs to the bilateral Hurwitz group $G$. Thus the even Weyl subgroup $W^+$ of order 96 lies in $G$ of order 288. The full Weyl group acts simply transitively on the 192 open chambers. The even subgroup has two chamber orbits, and its index-three overgroup $G$ preserves their two types because it normalizes $W^+$ and the quotient has order three. The stabilizer of any one chamber in $G$ has order three. It fixes the central wall normal and cycles the three outer wall normals of the $D_4$ diagram. The simultaneous sign change of all four coordinates lies in $W^+$, so these types also apply to projective rays.

Fix one reference chamber for each type and take the unique $W^+$ movement to it. Write $c$ for the central wall coordinate and $a_1,a_2,a_3$ for the outer wall coordinates in cyclic order. Set $m=(a_1+a_2+a_3)/3$, $z=a_1+\omega a_2+\omega^2a_3$, and $\omega=e^{2\pi i/3}$. The type and $(c,m,z^3)$ determine exactly the native orbit. Its projective size is 144 when $z\ne0$ and 48 when $z=0$. The cube multiplies three cyclic comparison gaps, so $\min_j|z-\omega^j z'|\le|z^3-z'^3|^{1/3}$. The inverse exponent is sharp near the threefold fixed locus. On the unit sphere take two small transverse perturbations with equal magnitude and phase difference $\pi/3$ at an interior fixed point. Their $c,m$ agree and the cubic difference has order the cube of the quotient separation. A direct readout $z^3/|z|^2$, extended by zero, instead measures cyclic chord distance to factors between one and three. For nearest relative phase $\Delta\in[0,\pi/3]$ it compares $\sin(3\Delta/2)$ with $\sin(\Delta/2)$, retaining the two radii. [Chamber proof and exact enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309115000)

Give the unit spinor carrier its round path length and charge zero for the identifications. With $\delta(q)=\arcsin\min_h|h\cdot q|$, its quotient distance is

$$
d([q],[p])=\min\left\{\min_{g\in G}\arccos(q\cdot gp),\ \delta(q)+\delta(p)\right\}.
$$

The two terms are the usual finite-group orbit distance and the shortest route through $F$. In a reference chamber the four wall readings give the minimum defining $\delta$. For points of the same type, the usual orbit term reduces to the three cyclic comparisons in the target chamber. Reflect an orbit point across any violated inward wall. Its inner product with the target increases strictly. The finite Weyl orbit makes this process end in the target chamber, and even parity preserves its native orbit. For opposite types the quotient distance equals $\delta(q)+\delta(p)$, because every arc between their representatives meets $F$. [Exact sphere quotient distance](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309176220)

Removing the merged point leaves two copies of $\mathbb R^3$. The logarithms of $a_i/c$ give three real coordinates, and the chamber stabilizer fixes their mean and rotates their two-dimensional difference plane. Dividing this plane by its threefold rotation leaves a plane by tripling the polar angle. Restoring the merged point gives the wedge of two three-spheres. Its $r$-ball at the merged point needs $\Theta(r^{-2})$ balls of radius $r/2$. A fixed number of normal layers of an $r$-net on the twelve walls gives the upper bound. For the lower bound push a regular two-dimensional wall patch with trivial stabilizer to distance $3r/4$ from the wall. An $\Omega(r^{-2})$-point separated grid there has pairwise ordinary orbit distance greater than $r$, while its shortcut through the wall costs $3r/2$. Thus finite-dimensional Euclidean coordinates cannot give a bi-Lipschitz readout near the merged point in the round quotient metric. [Topology and covering estimate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309272400)

## The actual boundary transport of a short orthogonal pair {#ou-actual-body-holonomy}

See the corresponding appendix section on [The actual boundary transport of a short orthogonal pair](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport).

### When do one and two right joins characterize an endpoint clock? {#ou-conformal-right-join-clock}

`MODEL` On the regular meridian–azimuth section of the minimal arc body, let $u$ be signed meridian arclength from the waist and $f(u)=\cos(\sqrt2u)/\sqrt2-1/2>0$. Take $dx=du/f(u)$ and unwrap the azimuth $\varphi$ on a coordinate rectangle. The induced metric is $ds^2=f(u)^2(dx^2+d\varphi^2)$. Each test leg is straight in this chart, with increasing $x$ and finite slope $m=d\varphi/dx$. Two legs meet at a right angle in the actual metric exactly when their slopes have product $-1$. An oblique chart segment can have nonzero geodesic curvature.

Suppose a scalar clock accumulates $\int h(x,\varphi,m)\,dx$ along piecewise $C^1$ forward graphs, with $h$ of class $C^1$ in position and slope and no extra reading at a turn. Starting at each interior point $z$, let the common endpoint vary nearby. If the readings agree for every sufficiently short pair of routes with the same endpoints, one with a single right join and the other with two, then locally there is a function $F$ whose endpoint differences give the readings on all forward graphs.

`ARGUED` Choose distinct $r,t>0$. For $p=r,t$ write $n_p=-1/p$. Choose a mean slope $q\in(n_r,r)\cap(n_t,t)$ and a sufficiently small total width $D>0$. To reach $z+D(1,q)$, allocate the following $x$-widths to slopes $p$ and $n_p$, respectively.

$$
D\lambda_p,\quad D(1-\lambda_p),\qquad \lambda_p=\frac{q-n_p}{p-n_p}\in(0,1).
$$

One route takes the two legs in the order $r,n_r$. The other takes three in the order $t,n_t,t$, splitting $D\lambda_t$ equally between the outer legs. Every width is positive, and each route advances by $Dq$ in azimuth. Divide the readings by $D$ and let $D\downarrow0$. By continuity, the limiting reading for slopes $p,n_p$ is $L_p(q)=\lambda_p h(z,p)+(1-\lambda_p)h(z,n_p)$. The affine functions $L_r,L_t$ agree on an open interval containing zero, so they define the same line. As $p$ ranges over the positive reals, the values of this line at $p,n_p$ give $h(z,m)=A(z)+B(z)m$ for every nonzero slope. Continuity supplies $m=0$. The readings at any one fixed pair of slopes determine the $C^1$ coefficients $A,B$, so the increment is $\omega=A\,dx+B\,d\varphi$.

Take $q=0$. Traverse the two half-width legs of slopes $1,-1$ in either order. Each order gives the same reading as the three-leg route with slopes $2,-1/2,2$ and widths $D/10,4D/5,D/10$. The two one-join routes follow complementary edges of the parallelogram spanned by $\tfrac D2(1,1)$ and $\tfrac D2(1,-1)$. Subtracting their readings gives zero circulation around its boundary. By Green's theorem the integral of $B_x-A_\varphi$ over this parallelogram vanishes. Divide by its area and let $D\downarrow0$ to get $B_x=A_\varphi$ at every $z$. Since the rectangle is simply connected, $\omega=dF$ there. Conversely, integrating $dF$ along any forward graph gives the endpoint difference, so all of the comparisons hold.

If the test uses only arrivals at the starting azimuth, the positive rate $h=1+m^2$ passes. Both slopes of each pair satisfy $m^2=1+(p-1/p)m$, so the total is $2D+(p-1/p)Dq$. Every route tested at $q=0$ reads $2D$, while a nonzero $q$ distinguishes different slope pairs. For a single fixed pair, even equal arrival readings can conceal a difference of $3\varepsilon/2$ at an interior crossing. [Readings at the crossing of a fixed pair](appendix-a-clock-rate-inversion.md#ou-one-two-crossing-period)

If the clock also requires $h>0$ for every finite real slope, then $A+Bm>0$ forces $B=0$. Thus $A_\varphi=0$ and locally $dF=A(x)\,dx$ with $A(x)>0$. The rate per unit induced arclength is

$$
\frac{dF}{ds}=\frac{A(x)}{f(u)\sqrt{1+m^2}}.
$$

At the same position an oblique leg therefore accrues less per unit length than a meridian leg. The ratio $A(x)/f(u)$ determines how the meridian rate varies with position. The causal coordinate $U(u)=(1+\sqrt2\sin(\sqrt2u))/2$ selects one calibration, $A(x)=f(u)\cos(\sqrt2u)$. A carried physical clock accumulates proper time $\tau=c^{-1}\int\sqrt{-g(\dot\Gamma,\dot\Gamma)}\,d\lambda$ for the specified Lorentzian spacetime metric $g$ and timelike worldline $\Gamma$, with dots denoting derivatives in $\lambda$. [Endpoint and carried clocks](appendix-a-arc-body-transport.md#ou-arc-body-path-integral-clock)

## Bilateral rational rotors for the actual normal connection {#ou-body-normal-bilateral-rotor}

See the corresponding appendix section on [Bilateral rational rotors for the actual normal connection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport).

## Exact right-join normal clocks on actual arc paths {#ou-body-normal-right-join}

See the corresponding appendix section on [Exact right-join normal clocks on actual arc paths](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport).

## Uniqueness of the scalar normal clock on registered orthogonal routes {#ou-normal-clock-selection}

`ARGUED` On the transverse-length chart put $q=(a,b)$ with purely imaginary $b$, $a>0$ and $s>0$ satisfying $b\cdot b=s^2$. The actual Gauss normal numerator is itself an Omega heap expression,

$$
n(q)=(s(s-a),(a+s)b)=[-s+b,q,1].
$$

When $s$ and the coordinates of $q$ are integers with $b\cdot b=s^2$, the second equality is [`body_normal_heap`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRegistration.body_normal_heap). Both sides are homogeneous of degree two in $(s,q)$, so when $s$ and the coordinates are rational one multiplies by a common denominator $m\ne0$, applies the theorem and divides by $m^2$. The general real case is not covered by Lean and follows by expansion: $(-s+b)\bar q=(s^2-sa)+(a+s)b$. At fixed oriented unit meridian $v=b/s$, the normalized normal is $N=(-1+v)\bar q_{\rm unit}/\sqrt2=\exp((3\pi/4-\theta)v)$, for $q_{\rm unit}=\exp(\theta v)$. This is an affine reversal of the meridian angular coordinate. It preserves both the dot products and the heap arc equivalence on that meridian, including the limits along a specified meridian at its tips. The original half-arc equivalence $1\to[1+v]\to v$ therefore has two equal actual meridian lengths $\pi/(4\sqrt2)$ and two equal normal log clocks $\frac12\log 2$. The full accumulated time for these two legs is $\log 2$. Its single tip-to-tip normal dot is zero, at the boundary of the acute domain. The zero-$\pi$ S-arc rate law compares the summed actual arclengths.

Consider a finite nonnegative function $F(c)$ of acute unit-normal overlap, with exact one-leg versus two-leg scalar additivity on every sufficiently short meridian–waist right join. At a waist point choose one meridian direction and one pure angular direction. Both true geodesic legs are inverse-Gauss arcs. Every pair of normal angles $\alpha,\beta$ in $(0,\rho)$ for sufficiently short $\rho$ is realizable, with adjacent normal overlaps $c_1=\cos\alpha$, $c_2=\cos\beta$ and direct overlap $c_1c_2$. Thus $F(c_1c_2)=F(c_1)+F(c_2)$. Set $G(t)=F(e^{-t})$. On the tested local interval $G(x+y)=G(x)+G(y)$ whenever $x,y$ are admissible. Nonnegativity gives monotonicity by $G(y)-G(x)=G(y-x)$. Subdivision and addition establish the same linear ratio on rational multiples of a reference time. The monotone real squeeze gives $G(t)=k t$, $k\ge0$. The sums of two tested times extend it to the full tested overlap interval $(\cos^2\rho,1)$. Consequently $F(c)=-k\log c$ there. This scalar law extends to acute normal-orthogonal inverse-Gauss joins when the three arcs remain in the regular normal belt.

A clock of this form obeys the specified orthogonal composition. It cannot also satisfy every short collinear meridian subdivision with a positive unit $k$. Equal angular steps would require $F(\cos 2\alpha)=2F(\cos\alpha)=F(\cos^2\alpha)$, but $\cos 2\alpha=2\cos^2\alpha-1<\cos^2\alpha$ for $\alpha>0$. Thus the only such common overlap-only clock is zero. The original same-meridian arclength law is proportional to angular increment, while the normal log clock on a short meridian of length $\ell$ is $-k\log\cos(\sqrt2\ell)\sim k\ell^2$. Both compositions can be registered by the actual body and path record.

Any monotone function of the original raw spinor overlap satisfying the waist right-join equality vanishes locally. At $B=(1+i)/\sqrt2$, take $A=x+yi$ with signed polar difference $\epsilon$ from the waist, and $C=(1+\cos\delta\,i+\sin\delta\,j)/\sqrt2$. The two actual geodesic legs have spinor overlaps $a_s=(x+y)/\sqrt2=\cos\epsilon$ and $b_s=(1+\cos\delta)/2$. The direct and physically reflected direct overlaps are $(x+y\cos\delta)/\sqrt2$ and $(y+x\cos\delta)/\sqrt2$. They are distinct for nonzero small $\epsilon,\delta$ and have arithmetic mean $a_s b_s$. Reflection leaves both legs' scalar overlaps unchanged. Thus a common additive monotone clock is equal at the two direct overlaps and constant between them. Choose $\epsilon=\delta$ and vary this positive parameter continuously toward zero. The midpoints are strictly below one, approach one and by the intermediate-value theorem cover a full interval just below one. Each such point is interior to an interval of constancy. Hence the clock is locally constant everywhere on that connected interval and the additivity forces its constant to zero.

The same holds for any monotone function of the symmetrized spinor overlap $\sqrt{o o_R}$. In that waist join the direct symmetrized overlap $g(a_s,b_s)$ satisfies

$$
g(a,b)^2=a^2b^2-(1-a^2)(1-b)^2.
$$

This follows from the direct raw ratios $1\pm(h/M)\tan^2(\delta/2)$ and $(h/M)^2=(1-a^2)/a^2$, $\tan^2(\delta/2)=(1-b)/b$. Every $a,b$ sufficiently close to one below it can be chosen independently as the leg overlaps, and likewise the swapped pair. But $g(a,b)^2-g(b,a)^2=2(1-a)(1-b)(b-a)$. Their additive clock values must coincide because the sum of the two leg readings is the same. Taking $a=1-\epsilon$ and $b=1-2\epsilon$ gives distinct direct overlaps whose continuous midpoints cover an interval just below one. Monotonicity again forces local constancy and then zero.

Even the nonzero normal-log endpoint clock has a precise actual-geodesic scope. Off the waist take $B=(u_0,v)$ and a short meridional leg to $A$ at signed length $r$. Take the other true unit-speed geodesic $C(t)$ initially angular, with $u_C'(0)=0$ and angular great-circle variable $\varphi$ with $\varphi(0)=0$. Clairaut's equation gives $f(u_C)^2\varphi'=f(u_0)$ and $u_C''=f f'\varphi'^2$. Write $w_0=\sqrt2u_0$, $f_0=f(u_0)$, and unit normal meridian tangent $e=(\cos w_0,-\sin w_0 v)$. Then

$$
e\cdot N_C=\sin(\sqrt2u_C-w_0)+\sin w_0\cos(\sqrt2u_C)(1-\cos\varphi)
=\frac{\sin w_0}{2\sqrt2 f_0^2}t^2+O(|\sin w_0|t^4).
$$

The coefficient follows from $u_C''(0)=f'(u_0)/f_0$, $\varphi'(0)=1/f_0$, $f'=-\sin w$ and $\cos w_0-\sqrt2 f_0=1/\sqrt2$. The remainder is uniform on compact regular symmetric bands because the expression is smooth, even in $t$ and odd in $u_0$. Thus at nonzero $u_0$ the projected normal component is nonzero at sufficiently short $t>0$. At $B$ the actual departing body tangents are orthogonal, but the normal endpoint defect is $(N_A-aN_B)\cdot(N_C-bN_B)=\sin(\sqrt2 r)(e\cdot N_C)\ne0$, where $a=N_A\cdot N_B$, $b=N_B\cdot N_C$. This gives a nonzero normal log-clock defect on true off-waist geodesic orthogonal joins. The actual inverse-Gauss angular leg has the projected normal component exactly zero by its route prescription. The uniqueness of the normal clock on the stated route family therefore identifies the geometric registration required by its scalar equality.

## The actual waist retains coherent loop signs under rational subdivision {#ou-waist-central-refinement}

`ARGUED` On the reflection-fixed waist of the regular three-dimensional minimal-arc body the normal is $v\in S^2$, the metric radius is $f_0=(\sqrt2-1)/2$, and $f'(0)=0$. A minor angular great-circle arc is a true geodesic on the body. It even minimizes length among boundary paths. For two waist endpoints at spherical distance $\delta\le\pi$, any competing path reaching maximal radial distance $U$ has length at least $\sqrt{4U^2+f(U)^2\delta^2}$ by the integral triangle inequality applied to radial and angular variations. The bounds $f_0-f(U)\le U^2/\sqrt2$ and $\sqrt2 f_0\pi^2<4$ make this strictly greater than $f_0\delta$ when $U>0$, with the same radial lower bound at a tip. Along the waist arc the coherent transport about imaginary unit axis $e$ for angle $\theta$ has left factor $\exp(e\theta/2)$ and conjugate right factor. Here the ambient minimal normal-plane rotations give the exact induced Levi-Civita transport of the arc.

Start at $i$ on the great circle through $j$. Put $\alpha=\arccos(3/5)$ and $\beta=\pi-2\alpha$. Each of $\alpha,\beta$ is acute, with cosine-sine pairs $(3/5,4/5)$ and $(7/25,24/25)$. The three directed segments of lengths $\alpha,\alpha,\beta$ make one half-circle and all their vertices are rational. Use a second half-circle with the same ordered angular lengths, either in the original orientation or in the opposite orientation. Both six-edge paths end at $i$ with the same terminal projected tangent frame (the identity). All ordinary rational projective registrations $[1+v]$ are exact. The first full circle has coherent signed pair $(-1,-1)$, while the reverse half preparation has $(1,1)$. Their normal clock lists are

$$
[\log(5/3),\log(5/3),\log(25/7)]^2,
$$

with total $2\log(625/63)$. Their corresponding intrinsic arc lengths agree and their total length is $2\pi f_0$. The coherent unit-quaternion left transport along any waist path has speed half its angular speed. Reaching $-1$ from $1$ on that unit three-sphere requires length at least $\pi$, so this example attains the smallest intrinsic waist length of a path with coherent sign $-1$. Reflection and reversal preserve the central observations.

More generally a closed waist word with $k$ acute normal arcs of angles $\theta_j$ and central sign $-1$ must satisfy $\sum_j\theta_j\ge2\pi$ and $k\ge5$. Convexity of $-\log\cos\theta$ gives the exact bound

$$
\tau=\sum_{j=1}^k-\log\cos\theta_j
\ \ge\ k[-\log\cos(2\pi/k)]\ >\ \frac{2\pi^2}{k}.
$$

For even $k\ge6$ the infimum is attained in the limit by rational matched preparations. Partition a half-circle into $k/2$ angles approaching $2\pi/k$ with rational intermediate directions and exact antipodal endpoint, then use the two respective orientations of the second half-circle. This retains the paired sign observations and approaches the displayed bound. The cumulative log clock can tend to zero as the matched words are refined while the coherent sign difference and length $2\pi f_0$ remain fixed. In fact any rational refinement along the same arcs with maximal angle $\epsilon\le1/2$ has $\tau\le\epsilon\sum_j\theta_j$. The finite edge list is part of the logarithmic clock protocol. The independently specified arclength rate law holds throughout each arc. A continuous-time sign observation on the refined paths needs a time law that controls their sampling, such as the quadratic-variation time of the horizontal diffusion construction.

<a id="ou-registered-normal-integer-gap"></a>[A stronger integer gap on the ordinary rational normal chart](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-orthogonal-normal-chart-integer-gap).

## The Gram determinant measures direct and folded tangent transport {#ou-s3-transport-gram-deficit}

See the corresponding appendix section on [The Gram determinant measures direct and folded tangent transport](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport).

## Signed transport at a prescribed square clock in the rational normal chart {#ou-dyadic-square-clock-joint}

**`MODEL`** Use a common rational raw norm shell, a fixed signed frame, and a small convex cap in the regular normal chart of the actual body. Keep all stereographic coordinates in $2^mR^3$, where $m\ge1$, $R=\mathbb Z_{(2)}$, and $p(u)=(1-|u|^2+2u)/(1+|u|^2)$. Let $d=2^{2m+1}$. The clock is the product $C^2$ of positive edge overlaps for the listed normal vertices, with $C\in\mathbb Q\cap(0,1)$.

**`ARGUED`** The signed endpoint $g$ and that clock are jointly attainable exactly when
$$
g=\pm(1+k)/\sqrt{1+|k|^2},\qquad k\in 2^{2m}R^3,\qquad C\equiv\pm1\pmod{dR}.
$$
Indeed the overlap from $p(2^m A)$ to $p(2^m W)$ is congruent to $1-d|A-W|^2$ modulo $2dR$. Around a closed cycle the correction sums to zero modulo two. Thus $C^2\equiv1$ modulo $2dR$, which is equivalent to the stated condition on the odd root $C$. For signed transport, radial triangulation uses the positive normalized factor $1+u\cdot w+u\times w$ of each oriented fan. The stated class of tangent ratios is a group, since the scalar of $(1+k)(1+\ell)$ is the unit $1-k\cdot\ell$ and the imaginary part is in $2^{2m}R^3$.

For sufficiency, an orthogonal fan $u\cdot w=0$ gives ratio $u\times w$ and square overlap product $(c_uc_w)^2$, with $c_u=(1-|u|^2)/(1+|u|^2)\equiv1\pmod{dR}$. Each sufficiently small target ratio can be attained with one or two such fans. For $k=2^{2m}K\ne0$, write $K=2^sH$ with an odd coordinate. Choose $A\perp H$ by solving one coordinate with an odd coefficient. Choose $A$ with one odd coordinate at a position where $H$ is even, or two odd coordinates if all of $H$ is odd. The free coordinates, in their chosen residue classes, are dense over the reals. Put $U=K\times A/|A|^2$. It lies in $R^3$ except when $K$ is all odd. The pair $u=2^mA,w=2^mU$ can be as close as needed to real perpendicular vectors of norm $\sqrt{|k|}$ and gives the exact cross $k$. In the all-odd case, factor off a real-small target of ratio $2^{2m}e_1/M$ for an odd $M$. The remainder has one even coordinate in its scaled residue and uses the first construction. Both fan clocks tend to one as the desired real residual tends to identity.

The allowed signed ratios are real dense on the signed quaternion sphere. By splitting a real path into small pieces and approximating its interior points in this exact ratio group, every allowed $h$ has a finite cap path. The chart vertices themselves form a subgroup of rational unit quaternions, with scalar $1$ modulo $dR$ and vector in $2^{m+1}R^3$. An acute side $X\to Xp(b)$ admits arbitrary fine exact subdivisions $Xp(sb)$ with increasing $s\in R$. Along the same side these subdivisions preserve the signed transport and actual arclength. Their summed log overlaps tend to zero. Choose $h$ close to a real signed square root of $g$. Traverse a highly refined exact path for $h$ twice, then the small orthogonal fans for the exact residual $gh^{-2}$. This reaches $g$ with positive square clock root $B$ as close to one as needed and $B\equiv1\pmod{dR}$.

It remains to pad the ratio $C/B<1$ by an identity route. For a positive residue root, factor it into acute radial overlaps $c_i=1-d\delta_i$ and retrace each side. The scaled norm square of the corresponding tangent is $\delta_i/(1-2^{2m}\delta_i)$. Modulo eight this can be chosen from $1,2,3,5,6$, which is sufficient for representation by three squares with odd denominator. There are five permitted residue classes for $\delta_i$, and their two-fold sumset is the full residue ring. The $\delta$ residue is additive on products. Pick factors close to equal, fix the residues, and adjust the final overlap by division. For a negative residue root first add a small collinear identity triangle $1,p(u),p(-u),1$ with overlaps $c,2c^2-1,c$ and exact positive root $cs$. Set $v=(d+1/M)/2^{2m}$ with $M$ large and $M\equiv1\pmod8$. The conic parameters $c=(v^2-2v+2)/(v^2-2)$ and $s=(-v^2+4v-2)/(v^2-2)$ give $s^2=2c^2-1$, radial norm residue $1$ or $5$ as above, and $cs\equiv-1\pmod{dR}$. They approach one in the real topology, so the remaining positive-class padding is available. The whole signed endpoint and prescribed clock are exact.

Under the persistent RH mark calibration the same logged clock gives the same scalar $e^{-\kappa\lambda \tau}$ with $\tau=-2\log C$ for each of these different signed endpoints. Equality of physical duration at fixed speed is a separate arclength constraint. The construction uses rational raw normals on a common shell and the regular inverse Gauss image of each actual arc.
