# Local Angular Stability of Native Word Equality Records on Rational Quaternion Rays {#ou-rational-native-angular-stability}

`ARGUED` How far can a rational ray turn before its label changes?
We require a finite equivariant record to preserve, at each input, whether any two native words give equal outputs.
**The best radius is half the least angle from the ray to its image under a nonidentity native transformation.**
An image that coincides with the center counts at distance zero.
Comparing 143 rational numbers determines the angle. Once we choose the center, 336 states suffice to attain the optimum.

Why half the angle? Suppose every nonidentity transformation moves the center.
Draw balls of equal radius about the center and its nearest image.
For small radii the translated balls are disjoint. We can give the first ball a single label and use equivariance to label its translates.
At a positive critical radius the two closed balls share a **rational** midpoint, yet their centers must have different labels.
This explains how the two radius suprema can agree while the open and closed balls behave differently at equality.

## The local question and the exact answer {#ou-rational-native-angular-stability-result}

We use the [definition of native word output equality](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-result).
In the rational Hamilton algebra $\mathbb H_{\mathbb Q}$ we have $i^2=j^2=k^2=-1$ and $ij=k=-ji$.
Take dot products in the basis $(1,i,j,k)$. Conjugation $\bar q$ negates the three imaginary coordinates. Write

$$
P=\mathbb H_{\mathbb Q}^{\times}/\mathbb Q^\times,\qquad
\nu(q)=q\bar q=q\cdot q.
\tag{1}
$$

Conjugation reverses products, so $\nu(qr)=\nu(q)\nu(r)$ and $q^{-1}=\bar q/\nu(q)$ for $q\ne0$.
Only zero is excluded. The ray $[q]$ contains every nonzero rational multiple, including negative multiples.
Pure quaternions, vanishing coordinates and arbitrary denominators are allowed.
A ray has a rational unit representative exactly when $\nu(q)$ is a rational square.
For sufficiency divide by a rational square root. Necessity follows because rescaling multiplies the norm by a square.
For example, $[1+i]$ belongs to $P$ even though its norm has square class two.

**Native transformations.** Take the eight trigram spinors and the twelve unit representatives

$$
\begin{aligned}
u_\sigma&=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2,
   \qquad \sigma\in\{\pm1\}^3,\\
\mathcal U&=\{1,i,j,k\}\cup\{u_\sigma:\sigma\in\{\pm1\}^3\},\\
A&=\{[\alpha]:\alpha\in\mathcal U\},\qquad E=A\times A.
\end{aligned}
\tag{2}
$$

The factors are fixed and ordered, with $(a,b)p=apb^{-1}$. The 64 letters are all pairs $([u_\sigma],[u_\tau])$.
Assign the primes $2,3,5$ to the three left positions and $7,11,13$ to the three right positions, in that order.
The address is the product of the primes at positive positions, with empty product one.
Conversely, each positive divisor of $30030$ gives a positive sign at each prime dividing it and negative signs elsewhere.
Executing the letters of $W$ in order from the first through the $m$th gives

$$
\begin{aligned}
L_W&=u_{\sigma_m}\cdots u_{\sigma_1},\\
R_W&=u_{\tau_m}\cdots u_{\tau_1},\\
W[q]&=[L_WqR_W^{-1}].
\end{aligned}
\tag{3}
$$

The empty word has both factors $1$. Equations (6)-(9) in
[the native group and the condition at each input](appendix-a-rational-native-word-equality.md#ou-native-word-equality-criterion)
show that $A\cong A_4$, positive words in these letters realize all of $E$, and $E$ acts faithfully on $P$.
Two words give the same global transformation exactly when $L_{W'}=\epsilon L_W$ and $R_{W'}=\epsilon'R_W$
for independently chosen signs $\epsilon,\epsilon'\in\{\pm1\}$.

**Admissible records.** The target $Y$ is a finite nonempty faithful left $E$-set, and $\pi:P\to Y$ is surjective and equivariant.
We also require that for each fixed $p\in P$ and every two finite native words $U,V$,

$$
\pi(Up)=\pi(Vp)\quad\Longleftrightarrow\quad Up=Vp.
\tag{4}
$$

Write $\mathcal F_{\mathrm{fin}}$ for all such records and $\mathcal F_{336}$ for those with the
[minimum of 336 states](appendix-a-rational-native-word-equality.md#ou-native-word-equality-maps).
The definition imposes no transitivity, heap preservation, continuity or computability requirement.

**Angles and radii.** On the input space we specify the projective angle in radians,

$$
d([q],[r])=\arccos\frac{|q\cdot r|}{\sqrt{\nu(q)\nu(r)}}
\in[0,\pi/2].
\tag{5}
$$

Outputs are discrete labels compared for equality. Write $B^o(p,r)=\{x\in P:d(p,x)<r\}$ for the rational open ball
and $B^c(p,r)=\{x\in P:d(p,x)\le r\}$ for the rational closed ball.
For a specified map $\psi$ and $\star\in\{o,c\}$ put

$$
\begin{aligned}
\rho^\star_\psi(p)
 &=\sup\{r\ge0:\ B^\star(p,r)\subseteq\psi^{-1}(\psi(p))\},\\
B^\star_{\mathcal F}(p)
 &=\sup_{\pi\in\mathcal F}\rho^\star_\pi(p).
\end{aligned}
\tag{6}
$$

The first line asks how far a given map stays constant. The second allows us to choose the record for the center.

For $g=(a,b)\in E$, lift $a,b$ to $\alpha,\beta\in\mathcal U$, respectively, and put $M_gq=\alpha q\bar\beta$.
The four rational columns are $\alpha e\bar\beta$ for $e=1,i,j,k$.
To obtain them, use the product rule for pure vectors $v,w$ and scalars $a_0,c_0$,

$$
(a_0+v)(c_0+w)=(a_0c_0-v\cdot w)+(a_0w+c_0v+v\times w).
$$

**Pointwise optimum.** At every $p=[q]\in P$ put

$$
\begin{aligned}
T(q)&=\max_{g\in E,\ g\ne1}\frac{|q\cdot M_gq|}{\nu(q)},\\
b(p)&=\tfrac12\arccos T(q),\qquad \tau(q)=\tfrac{1+T(q)}2.
\end{aligned}
\tag{7}
$$

Changing the sign of either lift changes at most the overall sign of the matrix.
Rescaling $q$ multiplies numerator and denominator by the same square.
Thus (7) compares $12^2-1=143$ specified rational overlaps. The four optima satisfy

$$
\begin{aligned}
B^o_{\mathcal F_{\mathrm{fin}}}(p)
 &=B^c_{\mathcal F_{\mathrm{fin}}}(p)\\
 &=B^o_{\mathcal F_{336}}(p)
 =B^c_{\mathcal F_{336}}(p)=b(p).
\end{aligned}
\tag{8}
$$

Write $K_p=\operatorname{Stab}_E(p)$. A point is free if $K_p=1$. Let $P_0$ be the set of free rational points.

- **At a free point**, $0<b(p)\le\pi/6$. A minimum record defined on all of $P$ attains both numerical suprema.
  Every attaining record is constant on the critical open ball and every smaller closed ball.
  For every admissible record the critical sphere contains a rational point with a different label, so the critical closed ball always fails.
- **At a nonfree point**, both radii are zero for every admissible record. Both balls of radius zero work.

The [test for a specified record](#ou-native-angular-parameters) gives all parameter conditions for attainment and determines every critical boundary label.
Choosing the record first gives [three global results](#ou-native-angular-global).
No admissible finite record is optimal everywhere, yet one minimum record has positive radius at every free point.
For every admissible finite record the infimum of its radii is zero even over free points alone.
The [fixed-map comparison](#ou-rational-native-angular-stability-comparison) shows that the two nine-state examples have radius equal to distance from the same 96-point set,
while the fixed mod-four heap map has radius zero everywhere.

## How the record labels each orbit {#ou-native-angular-records}

Equivariance gives $K_p\subseteq\operatorname{Stab}_E(\pi(p))$.
Compare a positive word realizing $g\in E$ with the empty word. Condition (4) gives the reverse inclusion.
Conversely, if

$$
\operatorname{Stab}_E(\pi(p))=K_p\qquad(p\in P),
\tag{9}
$$

then $g\pi(p)=h\pi(p)$ exactly when $h^{-1}g\in K_p$, or equivalently $gp=hp$.
Thus (4), (9) and injectivity on every individual source orbit are equivalent.
An element fixing all labels then fixes all rays, so faithfulness on the source makes it the identity.
Global faithfulness by itself does not imply (9).

**Stabilizers and multiplicities.** Solving $apb^{-1}=p$ gives

$$
C_p=A\cap p^{-1}Ap,\qquad
K_p=\{(pxp^{-1},x):x\in C_p\}.
\tag{10}
$$

The projections are $pC_pp^{-1}$ and $C_p$.
For $p=[q]$ and $\beta\in\mathcal U$, membership $[\beta]\in C_p$ amounts to testing
$q\beta\bar q/\nu(q)=\pm\alpha$ for some $\alpha\in\mathcal U$.
Conjugation preserves unit norm, so these are the only possible multipliers, and either sign suffices.

We use the [classification of the six stabilizers](appendix-a-rational-native-word-equality.md#ou-native-word-equality-types)
with representatives $H_\lambda$ from (5) on that page.
Put $u=u_{+++}$, $c=[u]$, $C=\langle c\rangle$, $s=[1+i]$ and $z=i+j+k$.
The Klein subgroup $V_4=\{[1],[i],[j],[k]\}$ of $A$ and $A$ itself have the
[same normalizer](appendix-a-rational-native-word-equality.md#ou-native-word-equality-normalizer) in $P$, namely $O=\langle A,s\rangle\cong S_4$.
An intersection of order four would make both projections $V_4$. Then $p$ would normalize $A$, forcing the intersection to be all of $A$.

- A trivial intersection gives type $0$ with $H_0=1$. Order two gives type $2$, represented by the diagonal of $\langle[i]\rangle$.
- At order three the graph isomorphism preserves or reverses the orientation given by the character into $A/V_4\cong C_3$.
  The corresponding types $3+$ and $3-$ have graphs consisting of the pairs $(c^r,c^r)$ and $(c^{-r},c^r)$, respectively.
- For the full intersection, $p$ lies in $A$ or $As$, giving type $A+$ or $A-$.
  The representatives are the graphs of the identity and $x\mapsto sxs^{-1}$, respectively. Each type has just that one source orbit.

The [rational witnesses and orbit multiplicities](appendix-a-rational-native-word-equality.md#ou-native-word-equality-witnesses),
equations (13)-(14) and the infinite families proved there, supply in this order
$[1+2i+3j+4k]$, $[1+2i]$, $[2+z]$, $[i+j-2k]$, $[1]$ and $[1+i]$.
Each of the first four types has infinitely many source orbits. The six stabilizers are pairwise nonconjugate.

**All maps.** Following the [finite record parameters (15)-(18)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-maps),
represent each ray by its primitive integer tuple with first nonzero coordinate positive.
Order these tuples by the sum of absolute coordinates and then lexicographically. Only finitely many tuples have any given sum.
Take the first ray $t$ of every actual double coset $ApA=Ep$ to form $\mathcal T$, with no height cutoff.
Write $\mathcal T_\lambda$ for its representatives of type $\lambda$. For each $t\in\mathcal T_\lambda$ choose

$$
\begin{aligned}
j(t)&\in\{1,\ldots,m_\lambda\},\\
\eta_t=x_tH_\lambda&\in\mathcal D_t
 =\{xH_\lambda:x\in E,\ xH_\lambda x^{-1}=K_t\}.
\end{aligned}
\tag{11}
$$

The conjugacy classification makes each $\mathcal D_t$ nonempty.
Each multiplicity $m_\lambda$ is a positive finite integer, and the indices $j(t)$ for each type must occupy every copy of that type.
Hence $m_{A+}=m_{A-}=1$, and each remaining multiplicity can independently be any positive finite integer.
The target and map are

$$
\begin{aligned}
Y(m)&=\coprod_\lambda\coprod_{j=1}^{m_\lambda}(\lambda,j,E/H_\lambda),\\
\pi(gt)&=(\lambda,j(t),gx_tH_\lambda),\qquad t\in\mathcal T_\lambda.
\end{aligned}
\tag{12}
$$

Indeed $gt=g't$ exactly when $g'^{-1}g\in K_t$, which by (11) is equivalent to $gx_tH_\lambda=g'x_tH_\lambda$.
This proves both well-definedness and injectivity on the orbit. Left multiplication gives equivariance.
Each source orbit covers its assigned copy, so occupancy is exactly surjectivity.
Conversely, by (9) every admissible map takes each source orbit bijectively and equivariantly onto its image orbit.
Surjectivity accounts for every target orbit. The stabilizer of the representative value forces (11), and equivariance forces (12).
Different types cannot share a label. One copy of each type gives precisely the minimum $144+72+48+48+12+12=336$.

## Projective angles and native isometries {#ou-native-angular-metric}

The absolute value in (5) removes the signs of independent rescalings. Cauchy-Schwarz puts the argument of the inverse cosine in $[0,1]$.
The distance is symmetric and vanishes exactly for real collinear vectors.
For proportional rational vectors choose $q_j\ne0$. The multiplier $r_j/q_j$ already belongs to $\mathbb Q^\times$.
This gives an isometric embedding of the rational rays in $X=\mathbb{RP}^3$ with the same formula.

First check the triangle inequality for spherical angles on the real unit sphere.
Let the successive angles of three unit vectors $v_1,v_2,v_3$ be $\alpha,\beta$.
Resolve the first and last vectors along $v_2$ and its orthogonal complement.
The perpendicular components have inner product at least minus the product of their lengths, even if one vanishes. Thus

$$
v_1\cdot v_3\ge\cos\alpha\cos\beta-\sin\alpha\sin\beta
=\cos(\alpha+\beta).
$$

If $\alpha+\beta\le\pi$, monotonicity of cosine gives the required upper bound. Otherwise the spherical angle is already at most $\pi$.
Choose the signs of the first and last vectors independently to make their dot products with $v_2$ nonnegative.
The adjacent angles now equal the projective distances, and the remaining projective distance is at most the corresponding spherical angle.
This proves that (5) is a metric. Orthogonal rational basis vectors realize the diameter $\pi/2$.

Approximate a nonzero real vector coordinatewise by rationals while keeping one nonzero coordinate nonzero.
Continuity of real normalization and (5) gives density of $P$ in $X$.
Normalization here supplies real coordinates. For real unit representatives $v,w$ with projective distance $d$, squaring gives

$$
\begin{aligned}
\min\{\|v-w\|,\|v+w\|\}&=2\sin(d/2),\\
1-|v\cdot w|^2&=\sin^2d.
\end{aligned}
\tag{13}
$$

For example, take the projectors $P_q=qq^{\mathsf T}/\nu(q)$.
Then $\operatorname{tr}(P_qP_r)=|v\cdot w|^2$, and the square of each projector has trace one.
Thus $\|P_q-P_r\|_F^2=2\sin^2d$.
These distances induce the same topology and compare projective directions in four coordinates.

By multiplicativity of the norm and polarization, $M_g$ is rational orthogonal. Its inverse also preserves rational points.
Thus $g$ acts isometrically on $X$ and $P$. It maps a ball bijectively to the ball of the same radius about the image center.
The label action is bijective too, so every equivariant record satisfies $\rho^\star_\pi(gp)=\rho^\star_\pi(p)$.
Conjugating the index in (7) gives $b(gp)=b(p)$.

Formula (7) defines a geometric function on all of $X$. Monotonicity of the inverse cosine gives

$$
\delta(x)=2b(x)=\min_{g\ne1} d(x,gx).
\tag{14}
$$

The finite minimum of these nonnegative terms vanishes exactly when a nonidentity element fixes $x$.
The triangle inequality and isometry give $|d(x,gx)-d(y,gy)|\le2d(x,y)$.
Comparing at an index attaining the smaller minimum gives

$$
|b(x)-b(y)|\le d(x,y).
\tag{15}
$$

The transpose of left multiplication by a pure quaternion is left multiplication by its conjugate, hence the negative of the original matrix.
This follows directly from the vector product formula above. Thus $q\cdot(uq)=\nu(q)/2$.
Taking $g=(c,1)$ gives $T(q)\ge1/2$, whence $\delta\le\pi/3$ and $b\le\pi/6$.
This convenient bound rules out the diameter endpoint. Formula (7) gives the sharp value at each center.
We make no claim that $\pi/6$ is the least upper bound over centers.

## Free rays in real projective space {#ou-native-angular-free}

Let $S$ consist of the points of $X$ with nontrivial stabilizer, and put $X_0=X\setminus S$, so $P_0=P\cap X_0$.
We need two distinct facts. Density of $P_0$ in all of $X$ lets us approach the boundary by free rational points.
Path connectedness of $X_0$ will enter only when we rule out simultaneous optimality.

First, $M_g$ has determinant one. A real unit quaternion $a+v$ is joined to $1$ by the path
$\cos(t\theta)+e\sin(t\theta)$ with $0\le t\le1$ and $\theta=\arccos a$.
Use $e=v/\|v\|$ when $v\ne0$. For a scalar unit take $e=i$ and $\theta=0$ or $\pi$.
Left or right multiplication along the path gives a continuous family of orthogonal matrices starting at the identity.
Its determinant stays one. Composing the two multiplications proves the assertion.

For $g\ne1$, faithfulness on $P$ rules out $M_g=I$ and $M_g=-I$.
An orthogonal matrix preserving a real line acts on it by a sign. Thus the projective fixed set is the union of the projectivizations of

$$
\ker(M_g-I),\qquad \ker(M_g+I).
$$

Both real spaces have dimension at most two. A three-dimensional space with action $+I$ leaves an invariant orthogonal line
on which determinant one forces $+I$ too. With action $-I$ in dimension three, the remaining line must also carry $-I$.
Both possibilities and the four-dimensional cases have been excluded.
Thus $S$ is a finite union of projective subspaces of dimension at most one. The sets $X_0$ and $P_0$ are open in their respective spaces.

A finite union of proper linear subspaces has empty interior.
Choose a nonzero linear form vanishing on each respective subspace. Their product is a nonzero polynomial.
If it vanished on an open box, fixing all but one variable and using the finite-root property would force every coefficient to vanish on a lower-dimensional open box.
Induction gives a contradiction. Thus the vector preimage of any nonempty projective open set contains an open neighborhood avoiding all the excluded subspaces.
Coordinatewise rational approximation there proves density of $P_0$ in $X$, including in every neighborhood of a nonfree rational ray.

Include $\{0\}$ among the excluded subspaces $L$.
Given vectors $x,y$ outside them, choose $v$ avoiding all the spaces $L+\mathbb Rx$ and $L+\mathbb Ry$ at once.
Their dimensions are at most three, so the polynomial argument applies.
If $(1-t)x+tv\in L$ for $0<t\le1$, then $v\in L+\mathbb Rx$, a contradiction. The endpoint $t=0$ is already outside.
The same argument works from $y$ to $v$.
The broken line $x\to v\to y$ avoids all excluded spaces and zero. Normalizing and projectivizing gives a path in $X_0$.

## The critical sphere and a record attaining the bound {#ou-native-angular-attainment}

### Distance to a different label {#ou-native-angular-infimum}

For any nonconstant map $\psi$ put

$$
a_\psi(p)=\inf\{d(p,x):x\in P,\ \psi(x)\ne\psi(p)\}.
\tag{16}
$$

The set is nonempty. Every nonnegative radius below this infimum works for both kinds of ball.
Above it, the definition of infimum already puts a differently labeled point in the open ball.
Thus both numerical radii equal $a_\psi(p)$. At this value the open ball always works.
The closed ball works exactly when no rational point with a different label realizes that distance.

At zero the open ball is empty and the closed ball is $\{p\}$, so both work.
If the infimum equals the diameter $\pi/2$, all differently labeled points must be at that distance and the critical closed ball fails.
A constant map would have unbounded working radii in (6).
The admissible records and the fixed maps compared below are surjective onto sets with more than one point, so (16) applies.

Suppose $p$ has any of the types $2,3+,3-,A+,A-$.
Free rational points approach $p$ arbitrarily closely.
By (9) their labels have trivial stabilizer while $\pi(p)$ has nontrivial stabilizer. The labels must differ.
Thus $a_\pi(p)=0$ for every admissible record at every point of these five types.

### Rational witnesses from every nearest image {#ou-native-angular-midpoint}

Now let $p=[q]\in P_0$. The region in which a specified $g\ne1$ attains the maximum in (7) is given by the rational inequalities

$$
|q\cdot M_gq|\ge |q\cdot M_hq|\qquad(h\in E,\ h\ne1).
\tag{17}
$$

On it $b(p)=\tfrac12\arccos(|q\cdot M_gq|/\nu(q))$.
All ties are included, and each nearest image can be used.
Even within the free type, the radius varies with position.
For instance, free points can approach $[1]$ arbitrarily closely, with optimum tending to zero by (15), whereas any fixed free point has positive optimum.

Take any such maximizing $g$. Since $T(q)\ge1/2$, we can take $\epsilon$ to be the sign of $q\cdot M_gq$.
Put $v=\epsilon M_gq$. Then $\nu(v)=\nu(q)$ and $q\cdot v=T(q)\nu(q)>0$.
Thus $q+v$ is a nonzero rational vector. Set

$$
m=[q+v],\qquad m'=g^{-1}m.
\tag{18}
$$

Using $\nu(q+v)=2\nu(q)(1+T(q))$ gives

$$
\frac{q\cdot(q+v)}{\sqrt{\nu(q)\nu(q+v)}}
=\sqrt{\frac{1+T(q)}2}=\cos b(p).
$$

Replacing the first $q$ in the numerator by $v$ gives the same value. Hence $d(p,m)=d(gp,m)=d(p,m')=b(p)$.
Both rays are rational before normalization, even if $\nu(q)$ has no rational square root.
If both read $y=\pi(p)$, then $y=\pi(m)=g\pi(m')=gy$, contradicting (9).
For **every** admissible record at least one of the two is a rational point with a different label.
The critical closed ball fails, as do both kinds of ball at every larger radius. This bounds all four quantities in (8) by $b(p)$.

### Attainment on the full rational source {#ou-native-angular-construction}

Take $\mathcal B=B^o(p,b(p))$. Even the corresponding real open ball consists of free points.
If $h\ne1$ fixed a point $x$ in it, then

$$
d(p,hp)\le d(p,x)+d(hx,hp)=2d(p,x)<2b(p),
$$

contradicting (14). Likewise, $x\in\mathcal B\cap h\mathcal B$ would give a sum of distances via $x$ from $p$ to $hp$ smaller than $2b(p)$.
Applying an inverse transformation reduces any two distinct translates to this case, so the translates are pairwise disjoint.
In particular, if $x,hx$ both lie in $\mathcal B$, then $hx$ lies in both $\mathcal B$ and $h\mathcal B$, forcing $h=1$.
Each source orbit meets the ball at most once.

Set all $m_\lambda=1$ in (12). If $Et$ meets $\mathcal B$, write the unique intersection point as $g_tt$.
Freeness makes $g_t$ unique too. Choose $x_t=g_t^{-1}$, so the intersection point gets the identity in the regular orbit $E/H_0=E$,
namely the label $(0,1,1)$.
For every other free orbit take a fixed element of $E$. For each nonfree orbit take the first permissible coset in (11) in a fixed ordering of $E$.

These choices cover all of $P$. By (11)-(12) the map is well-defined, equivariant and injective on each orbit, hence satisfies (4) and is faithful.
The orbits of the six rational witnesses occupy the respective copies, giving an actual surjection onto 336 states.
All of $\mathcal B$, including its center, has one label. It contains every smaller closed ball.
Together with (18) this gives both radii $b(p)$. At a nonfree center any minimum record attains zero.
This proves (8). At a positive radius a map can attain the **numerical supremum** for closed balls even though the critical closed ball fails.

## When a specified record attains the optimum {#ou-native-angular-parameters}

Fix actual parameters in (11)-(12), including the occupancy conditions.
At a nonfree center the optimum zero is automatic. No extra conditions apply.
Suppose $p=g_pt_p=[q]$ is free. Since $H_0=1$, each free orbit has a unique group element $x_t$ for its chosen coset. Write

$$
j_p=j(t_p),\qquad e_p=g_px_{t_p},\qquad y_p=\pi(p)=(0,j_p,e_p).
\tag{19}
$$

For each $t=[h_t]\in\mathcal T$ use nonzero rational representatives to form

$$
\begin{aligned}
L_t(g)&=2(q\cdot M_gh_t)^2,\\
U_t&=(1+T(q))\nu(q)\nu(h_t),\\
\Gamma_t^>(p)&=\{g\in E:L_t(g)>U_t\},\\
\Gamma_t^=(p)&=\{g\in E:L_t(g)=U_t\}.
\end{aligned}
\tag{20}
$$

Since $\cos^2 b(p)=\tau(q)$ and squared cosine decreases strictly on $[0,\pi/2]$,
these tests say exactly $d(p,gt)<b(p)$ and $d(p,gt)=b(p)$, respectively.
By the orbit properties of the open ball, $\Gamma_t^>$ is empty on nonfree orbits and has at most one element on each free orbit.

**Attainment criterion.** For either radius convention and any of the two families to which the record belongs,
it attains the optimum at $p$ if and only if every $t\in\mathcal T_0$ with $\Gamma_t^>(p)=\{g_t\}$ satisfies

$$
j(t)=j_p,\qquad x_t=g_t^{-1}e_p.
\tag{21}
$$

Necessity follows from (16). When the numerical radius equals $b(p)$, the interior point $g_tt$ must read $y_p$.
Comparing (12) and (19) gives equality of both the copy index and the group element, exactly (21).
Conversely, (20) identifies every interior point, all of which are free.
Condition (21) makes each of them read $y_p$, giving radius at least $b(p)$. Now (18) forces equality.

On the other orbits only the original permitted cosets and occupancy conditions constrain the parameters.
For a minimum record the copy equality is automatic, but the group equality remains necessary.
With additional copies, every orbit entering the open ball must still use the same copy, and source orbits must occupy every remaining copy too.
The tests use finitely many rational comparisons per actual representative. The criterion ranges over all representatives.

**Boundary labels and smaller radii.** For any $g\in\Gamma_t^=(p)$, formula (12) gives the label, so

$$
\pi(gt)=y_p\quad\Longleftrightarrow\quad
\lambda(t)=0,\quad j(t)=j_p,\quad gx_t=e_p.
\tag{22}
$$

Nonfree types already preclude equality. In the free type the last two equalities compare the entire regular-orbit label and therefore suffice.
At least one point from (18) fails (22), even when (21) holds.
If (21) fails, a strictly interior point has a different label, so both radii are strictly smaller than $b(p)$.
At that map's own smaller critical radius, the closed ball works precisely when no different label realizes the infimum in (16).

One can also ask just for positivity at the specified free center.
This holds if and only if there exists $0<r<b(p)$ such that, after replacing $U_t$ in (20) by $2\cos^2 r\,\nu(q)\nu(h_t)$,
all points picked out by the strict test satisfy (21).
Indeed, for positive radius take a smaller positive $r$. Conversely these equalities give a constant label on the open ball of radius $r$.
The smaller ball still lies in the original open ball, so uniqueness continues to hold.

**Choice of presentation.** Rescaling $q,h_t$ in (20), even by negative factors, multiplies both sides of each comparison by the same positive number.
Lift signs disappear on squaring. Different presentations on a nonfree orbit have the same label by (11).
Changing the base point from $t$ to $kt$ leaves the copy unchanged, replaces the coset by $kx_tH_\lambda$ and replaces $g$ by $gk^{-1}$.
Thus the point and label are unchanged, as is the product $gx_t$ in the free case.

By [target automorphisms and global relabeling](appendix-a-rational-native-word-equality.md#ou-native-word-equality-relabeling), equations (19)-(20),
an equivariant bijection can permute copies only within a type.
In each copy the image of $H_\lambda$ must still have stabilizer $H_\lambda$, hence is $n^{-1}H_\lambda$ for $n\in N_E(H_\lambda)$.
Equivariance therefore gives $gH_\lambda\mapsto gn^{-1}H_\lambda$ on the entire copy.
The normalizer condition also makes each such map a well-defined bijection. In particular all allowed changes on the free copies have the form

$$
(0,j,e)\longmapsto(0,\sigma(j),e n_j^{-1}),\qquad n_j\in E,
\tag{23}
$$

where $\sigma$ permutes the copies. Unequal copies stay unequal.
For equal copies, $gx_t$ and $e_p$ are both multiplied on the right by $n_{j_p}^{-1}$.
Thus (21) and (22) are invariant, and the other types still cannot supply a free label.
In general, two surjective equivariant maps have the same equality kernel exactly when they differ by one global equivariant bijection.
Equality of kernels makes $\pi(x)\mapsto\pi'(x)$ well-defined and injective.
Surjectivity and equivariance give the other two properties. The converse holds since a bijection preserves and reflects equality.
This also allows arbitrary renaming with the action transported along the bijection. The two native factors stay fixed.

## Choosing the center first or the record first {#ou-native-angular-global}

In (8) we choose the center first and then the record. Now fix a single record and consider all centers.

### One minimum record is positive at every free point {#ou-native-angular-positive}

Enumerate $P_0=\{a_1,a_2,\ldots\}$ in the primitive integer ordering.
For each $n$ choose $0<r_n<b(a_n)$ with $\cos^2 r_n$ irrational.
For example, enumerate all $a+b\sqrt2$ with $a,b\in\mathbb Q$ and $b\ne0$.
Even $b=1$ gives a dense set, so take the first number in $(\cos^2 b(a_n),1)$ and apply the inverse cosine to its square root.

The squared normalized overlap of rational rays is rational. Hence no rational point lies on the sphere $d(a_n,x)=r_n$.
Thus $U_n=B^o(a_n,r_n)$ is clopen in the rational space, since the reverse strict inequality describes its complement.
It lies in $P_0$ and its 144 translates are disjoint. Put

$$
\begin{aligned}
V_n&=\bigcup_{g\in E}gU_n,\\
W_n&=V_n\setminus\bigcup_{k<n}V_k,\qquad D_n=U_n\cap W_n.
\end{aligned}
\tag{24}
$$

Each $V_n$ is invariant and clopen. At each step we subtract only finitely many such sets,
so each $W_n$ remains invariant and clopen in $P_0$.
They are pairwise disjoint and cover $P_0$ because every $a_n$ belongs to $U_n$.
By invariance of $W_n$, we have $gD_n=gU_n\cap W_n$.
For each $n$ these sets partition $W_n$, with empty layers harmless.
Put $D_0'=\bigcup_nD_n$. Then the translates $gD_0'$ are disjoint and cover $P_0$.
Each cell is open, and it is also closed since its complement is the union of the other open cells.

Give every point of $gD_0'$ the label $(0,1,g)$.
Each point lies in a unique cell, and left multiplication by $h$ takes that cell to $hgD_0'$.
This gives an equivariant map taking every free orbit bijectively onto the regular orbit.
Each cell is open in $P_0$, which is open in $P$, so every free point has a constant-label neighborhood in the full rational domain.
Take one copy of each remaining type and extend by (12), using the first allowed coset in (11) for each remaining source orbit.
Actual orbits of every type occupy all copies. The resulting map is surjective and faithful, satisfies (4) and has exactly 336 states.
By (16) this same map has both radii positive at every free point.

### No admissible finite record is optimal everywhere {#ou-native-angular-simultaneous}

Suppose one admissible $\pi$ attained $b(p)$ at every free rational point.
By (16) it would be constant on each critical open ball. Consider the corresponding real open balls

$$
\mathcal B_p=\{x\in X:d(x,p)<b(p)\},\qquad p\in P_0.
\tag{25}
$$

The fixed-point triangle inequality puts them in $X_0$. They also cover $X_0$.
Indeed, for $x\in X_0$, density gives $p\in P_0$ with $d(x,p)<b(x)/3$.
By (15), $b(p)>2b(x)/3>d(x,p)$.
If two real balls intersect, their intersection is a nonempty open set containing a rational point.
That point lies in both rational critical balls, so the center labels agree.

We can therefore define $\widetilde\pi(x)$ for $x\in X_0$ by the center label of any ball containing $x$.
It is constant on each ball, hence continuous into the discrete set $Y$, and agrees with $\pi$ on $P_0$.
Since $X_0$ is path connected and a continuous discrete-valued map along any path is constant, $\widetilde\pi$ must be constant.
Yet for $p\in P_0$ and $g\ne1$, the point $gp$ is also free and (9) gives $\pi(gp)\ne\pi(p)$, a contradiction.
Simultaneous optimality forced the real extension. Pointwise positivity in the rational clopen partition (24) requires no such extension.

### The infimum is zero even over free centers {#ou-native-angular-uniform}

The stabilizer of $[1]$ is the diagonal copy of $A$, so every admissible record has radius zero there.
Choose free rational $p_n$ with $d(p_n,[1])<1/n$.
By (15) and the pointwise bound, $0\le\rho^o_\pi(p_n)\le b(p_n)\le d(p_n,[1])\to0$.
Consequently every admissible finite record satisfies

$$
\inf_{p\in P}\rho^o_\pi(p)=\inf_{p\in P_0}\rho^o_\pi(p)=0.
\tag{26}
$$

By (16) the numerical closed radii give the same conclusion.
This is consistent with the pointwise positivity obtained in (24). The arguments require neither connectedness nor completeness of $P$.

## The two nine-state examples and the fixed mod-four map {#ou-rational-native-angular-stability-comparison}

Formula (16) used only equality of labels, so it also applies to maps that fail (4).
Here we fix the actual source maps. The target size alone cannot tell us which rays first change label.

### The same 96 points determine both radii {#ou-native-angular-nine}

Let $\mathcal X$ be the four order-three subgroups of $A$. The target $Y_9$ has one fixed point $*$ and two copies of $\mathcal X$ tagged $L,R$.
The pair $(a,b)$ acts by conjugation by $a$ in the left copy and by $b$ in the right copy.
Take the [two maps in the nine-state construction](appendix-a-rational-equivariant-set-records.md#ou-set-record-attainment) $\pi_+,\pi_-$,
denoted by $\rho_+,\rho_-$ as in [the native word comparison (26)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-old-factors).
Set $h_1=z$, $h_2=2+z$, $p_j=[h_j]$ and $F=Ep_1\cup Ep_2$. Then

$$
\begin{array}{c|cc}
 &ap_1b^{-1}&ap_2b^{-1}\\ \hline
\rho_+&(L,aCa^{-1})&(R,bCb^{-1})\\
\rho_-&(R,bCb^{-1})&(L,aCa^{-1})
\end{array}
\tag{27}
$$

Both maps take the value $*$ everywhere outside $F$.
The two base stabilizers are $\Delta C$, which fixes the respective labels, making each row well-defined and equivariant.
Each orbit covers the corresponding four points and $[1]$ supplies $*$, so both maps are onto.
The source orbits have $144/3=48$ points each. Native transformations preserve the norm square class, and the ratio of $3$ and $7$ is no rational square.
Thus these orbits are disjoint and $|F|=96$.

At a point of $F$ the label differs from $*$. In a projective chart we may perturb one coordinate by an arbitrarily small rational amount,
avoiding finitely many values to get a point outside $F$ labeled $*$.
Thus both radii vanish there and both zero balls work.
Outside $F$ the distance to this finite set is positive. Every closer point has label $*$, and a nearest point is rational with a different label.
Thus the critical open ball and every smaller closed ball work, but the critical closed ball fails.
For both maps under both conventions the numerical radius at every center is

$$
\begin{aligned}
D_F(p)&=\min_{x\in F}d(p,x)=\arccos\sqrt{Q_F(q)},\\
Q_F(q)&=\max_{g\in E,\ j\in\{1,2\}}
     \frac{(q\cdot M_gh_j)^2}{\nu(q)\nu(h_j)},\qquad p=[q].
\end{aligned}
\tag{28}
$$

Multiple presentations of one point do not change the maximum.
The set $F$ contains the rays of $z,iz,jz,kz$. Right multiplication by $z$ scales the orthogonal basis by a common length factor $\sqrt3$.
No nonzero $q$ can be orthogonal to all four vectors, so $D_F(p)<\pi/2$.

Every $x\in F$ is nonfree. Choose $g\ne1$ fixing $x$.
Then $2b(p)\le d(p,gp)\le2d(p,x)$, so $D_F(p)\ge b(p)$.
At a free point this reads $Q_F(q)\le\tau(q)$. The radii agree exactly when $Q_F(q)=\tau(q)$.
Strict inequality gives a strictly larger nine-state radius.
At a nonfree point $b(p)=0$, so equality holds exactly on $F$ and the nine-state radius is strictly larger at every other nonfree point.
These distance formulas concern the two specific maps (27). Even with equal radii everywhere, their source relations are incomparable.
For example, let $a=[i]$. Since $a\notin N_A(C)=C$, only $\rho_+$ changes label from $p_1$ to $ap_1$,
and only $\rho_-$ changes label from $p_1$ to $p_1a^{-1}$.

### Every fiber of the mod-four map is dense {#ou-native-angular-fibers}

Use the [uniform mod-four reduction for the heap quotient](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four)
and the [conjugation matrix construction (23)-(25)](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-matrix).
For $h=a+bi+c_0j+dk\ne0$, the matrix of $y\mapsto hyh^{-1}$ in the ordered pure basis is

$$
C(h)=\frac1{\nu(h)}
\begin{pmatrix}
a^2+b^2-c_0^2-d^2&2(bc_0-ad)&2(bd+ac_0)\\
2(bc_0+ad)&a^2-b^2+c_0^2-d^2&2(c_0d-ab)\\
2(bd-ac_0)&2(c_0d+ab)&a^2-b^2-c_0^2+d^2
\end{pmatrix}.
\tag{29}
$$

Each column is a rational pure unit. If its primitive integer presentation had even denominator,
the sum of three squares modulo four would force all three numerators to be even, a contradiction.
Thus we cancel each entry first and invert its odd denominator modulo four, even when the displayed $\nu(h)$ is even.
This works over the ring $\mathbb Z_{(2)}$ of rationals with odd denominator.

Let $W$ be the mod-four image of the 24 signed permutation matrices of determinant one.
The map $f$ is defined by the unique decomposition

$$
\begin{aligned}
B&=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix},\\
C(h)\bmod4&=B^{e(h)}f([h]),\qquad e(h)\in\{0,1\},\quad f([h])\in W.
\end{aligned}
\tag{30}
$$

The cited construction proves this decomposition by the column parities of orthogonal matrices for all nonzero rational inputs.
We have $B^2=I$, and $B$ commutes with $W$. Thus $C(hh')=C(h)C(h')$ and uniqueness give multiplicativity of $f$.
Rescaling leaves conjugation unchanged. The restriction $f|_O:O\to W\cong S_4$ is an isomorphism, with $f(A)$ the alternating subgroup.
The action $(a,b)w=f(a)wf(b)^{-1}$ preserves parity, and left multiplication alone is transitive on each coset.
The two native orbits therefore consist of the twelve even and twelve odd elements.

For the density argument take the signed rational unit group and the joint frame kernel

$$
\begin{aligned}
G&=\{m\in\mathbb H_{\mathbb Q}:\nu(m)=1\},\\
M&=\{m\in G\cap\mathbb Z_{(2)}^4:m\bmod4=\pm1\}.
\end{aligned}
\tag{31}
$$

Multiplication and conjugate inversion preserve these conditions.
For $m\in M$ the scalar residue $\pm1$ fixes each pure basis vector by conjugation modulo four, so $C(m)\equiv I$ and $f([m])=I$.
We need density of the smaller group $M$ itself.
The [joint frame kernel (C79.4) and (C79.16)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)
and the [real density argument (C79.41)](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
give precisely density of the group (31) in the real unit sphere $S^3$.
That proof uses $(1-t^2+2te)/(1+t^2)$ for $t\in2\mathbb Z_{(2)}$, $e=i,j,k$, together with $-1$.
It approximates three circle factors by actual members of $M$ and takes their finite product, allowing arbitrary phases for zero components.
Density of the group generated by the three rational coordinate circles would not imply this step.
Nor would density of the cosets of its normal closure, the aligned frame kernel $N$.

Now take any $w\in W$. By the restriction to $O$ choose $[o]\in O$ with $f([o])=w$ and $o$ a nonzero rational representative.
Multiplicativity gives

$$
\{[om]:m\in M\}\subseteq f^{-1}(w).
\tag{32}
$$

All rays on the left are rational. Their real unit representatives are $(o/\sqrt{\nu(o)})m$.
Left multiplication by this fixed real unit is an orthogonal homeomorphism of $S^3$, so these representatives are still dense.
This includes nonsquare norms, for instance $o=1+i$.
Projectivizing and using (13) proves density in $X$ of every label fiber in both parity orbits.
Each fiber therefore approaches every rational ray.
Given $p$, choose $w\ne f(p)$. By (32) there are rational points of this one differently labeled fiber tending to $p$. By (16),

$$
\rho^o_f(p)=\rho^c_f(p)=0\qquad(p\in P).
\tag{33}
$$

Both zero balls work and every positive radius fails.
This argument assumes no continuity of $f$ and takes no real limit of arithmetic labels.

### Distinguishing the records by actual words and source points {#ou-native-angular-factors}

Consider the [two witnesses using original letters](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-comparison).

- Every [minimum nine-state map](appendix-a-rational-equivariant-set-records.md#ou-set-record-all-maps) reads $*$ on $A$,
  since the stabilizers there project onto both factors.
  Execute $(c,c)$ and then $([u_{++-}],[u^{-1}])$, where $u^{-1}=u_{---}$.
  The accumulated factors are $(u_{++-}u,u^{-1}u)=(i,1)$.
  At $[1]$ this two-letter word gives $[i]$ while the empty word gives $[1]$, yet the records agree.
- At $p_0=[1+2i]$ the single letter $(c,c)$ with address $30030$ gives $p_0'=[1+2j]$,
  distinct from the empty word's output $p_0$.
  For $1+2i$ the $j,k$ block in (29) is $\frac15\left(\begin{smallmatrix}-3&-4\\4&-3\end{smallmatrix}\right)$,
  the identity modulo four, and $i$ is fixed. Thus $f(p_0)=I$, and conjugation gives $f(p_0')=I$.

These older maps therefore fail (4). Even pairing a nine-state map with $f$ fails to separate $p_0,p_0'$,
since the [nine-state parameters (24)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-nine) allow only $*$ on type $2$.
For a surjective equivariant map $\psi$ write $R_\psi$ for equality of its labels.
The [source-commuting factor criterion (F1)-(F2)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-factors) gives

$$
R_\pi\subseteq R_\psi
\quad\Longleftrightarrow\quad
\exists\beta\ \text{with }\beta\pi=\psi.
\tag{34}
$$

For the forward implication define $\beta(\pi(x))=\psi(x)$.
Inclusion gives well-definedness, and the two surjections and equivariance give a unique surjective equivariant factor.
Conversely apply $\beta$ to equal $\pi$-values.
Each witness pair above lies in a single source orbit, so every admissible record separates it.
Consequently none of the older maps determines an admissible record.

The reverse direction depends on the [actual orbit assignments and alignments](appendix-a-rational-native-word-equality.md#ou-native-word-equality-old-factors).
Equation (25) there gives the necessary and sufficient condition for a minimum record to determine a specified nine-state map.
Compatible nine-state families exist.
But the two source orbits in (27) are both of type $3+$, so in a minimum record they cover the same transitive target orbit.
Its equivariant image must lie in one orbit and cannot give both $L$ and $R$ tags.
Thus each fixed relation in (27) is incomparable with every minimum admissible relation.

For $f$ take also $q_0=p_0s=[-1+3i]$.
Both $p_0$ and $q_0$ commute with $[i]$ and send $j$ by conjugation to $(-3j+4k)/5$ and $(-4j-3k)/5$, respectively.
Neither image represents a ray in $A$, so neither base point normalizes $A$.
By (10) both stabilizers contain $([i],[i])$ and therefore have even order.
With order twelve excluded, the only remaining even order in the classification is two.
Thus both stabilizers are exactly $H_2$.
Their norm square classes five and ten differ, and $f(p_0)=I$ is even whereas $f(q_0)=f(s)$ is odd.
For any minimum record, both images lie in the unique orbit of type $2$.
Choose $g\in E$ with $g\pi(p_0)=\pi(q_0)$.
Then $\pi(gp_0)=\pi(q_0)$ while $f(gp_0)$ is still even.
This actual source pair proves the reverse noninclusion, so $R_f$ too is incomparable with every minimum admissible relation.

Finally the fixed point of $Y_9$ has no possible equivariant image in $W$ because a nonidentity pure left translation has no fixed point.
In the opposite direction identify $A$ with $f(A)$.
Since $A\triangleleft W$, the stabilizer of $w\in W$ is $\{(wbw^{-1},b):b\in A\}$.
Both projections are all of $A$, so it fixes only $*$ in $Y_9$.
Thus every equivariant map $W\to Y_9$ is constant at $*$ and cannot be onto.
This gives [incomparability of the nine-state and heap relations themselves](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-incomparable).
Neither state counts nor the sizes of local radii decide (34).

## The scope of finite height and the twelve-reference readout {#ou-native-angular-height}

A different positive separation comes from an external restriction on inputs.
Following the [finite-height definitions](appendix-a-rational-height-separation.md#ou-rational-height-setting),
use the fixed basis on the signed group $G$ of (31) and put

$$
\begin{aligned}
h(q)&=\min\{n\in\mathbb Z_{>0}:nq\in\mathbb Z^4\},\\
S_H&=\{[q]:q\in G,\ h(q)\le H\},\qquad H\in\mathbb Z_{\ge1}.
\end{aligned}
\tag{35}
$$

Here the unit representatives of a ray differ only by sign.
The labels are $qM$ or $qN'$.
The oblique frame kernel $N'=(1+i+j)N(1+i+j)^{-1}$ and the joint kernel $M$ both contain $\pm1$.
On this unit domain $\operatorname{Re}(\bar q r)=q\cdot r$, so (13) gives

$$
\delta_{\mathrm{old}}([q],[r])
=\sqrt{1-\operatorname{Re}(\bar q r)^2}=\sin d([q],[r]).
\tag{36}
$$

For $J=M,N'$ let $\Delta_J(H)$ be the minimum $\delta_{\mathrm{old}}$ between endpoints of $S_H$ with different $J$-labels.
The [separation bounds, sharp heights and full limit](appendix-a-rational-height-separation.md#ou-rational-height-result) give

$$
\Delta_J(H)\ge\frac{\sqrt{2H^2-1}}{H^2},\qquad
\lim_{H\to\infty,\ H\in\mathbb Z}H\Delta_J(H)=\sqrt2.
$$

For a different-label pair $q=a/d_1,r=b/d_2$ with integer vectors $a,b$ and least denominators $d_1,d_2$,
[attainment of the lower bound](appendix-a-rational-height-separation.md#ou-rational-height-gap) holds if and only if
$d_1=d_2=H$ and $|a\cdot b|=H^2-1$.
The [rational witnesses](appendix-a-rational-height-separation.md#ou-rational-height-witnesses) attain equality at every $H=2n^2+1$ for integers $n\ge0$.
The limit holds through all integer heights.

Use the twelve labeled rays of $A$ as equally weighted references, with unit lifts $v$, common calibrated offset $A_0$ and positive gain $D>0$.
For readings $F(q)_v=A_0+D\operatorname{Re}(\bar q v)^2$,
the [twelve-reference identity (24)-(25)](appendix-a-rational-height-separation.md#ou-rational-height-rms) and (36) give

$$
\|F(q)-F(r)\|_{\mathrm{RMS}}
=\frac{D}{\sqrt6}\sin d([q],[r]).
\tag{37}
$$

The root mean square takes the square root of the mean of the twelve squared differences. The offset cancels.
This compares full numerical tables of endpoints. An arithmetic label does not specify a unique table.
For arbitrary reports in $\mathbb R^{12}$ and closed error radius $\varepsilon\ge0$, with both truth and all candidates in $S_H$,
[universal unique-label recovery](appendix-a-rational-height-separation.md#ou-rational-height-decoding) holds exactly when
$2\varepsilon<(D/\sqrt6)\Delta_J(H)$.
Under strict inequality the triangle inequality precludes two different labels fitting one report.
At equality and above, the midpoint of the tables of a closest different-label pair gives ambiguity.

After a known native word acting by $g$ in (3), both truth and candidates move to the
[exact image domain (37)-(40)](appendix-a-rational-height-separation.md#ou-rational-height-native),

$$
S_H^g=g(S_H)=\{[x]:x\in G,\ h(L_W^{-1}xR_W)\le H\}.
\tag{38}
$$

The height is imposed on the preimage, since the inverse acts on $G$ and independent sign changes affect the preimage only by a sign.
Normality of the two kernels in $G$ makes the label transport bijective.
The word acts isometrically and permutes the reference rays, so the different-label minimum and the closed-report criterion persist.
The original set cannot in general replace the image. For example, address $30$ takes $1$ to $u^2$, increasing its least denominator from one to two.
These height promises do not extend to arbitrary representatives in (1).

Returning to the [choice of record](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-decision),
on signed $G$ the twelve-class faithful heap quotient retains projective native word transformations and the 48-class record retains every frame observation.
On $P$ a [globally faithful set record](appendix-a-rational-equivariant-set-records.md#ou-set-record-minimum) needs at least nine states, while (4) needs 336.
For records preserving $xy^{-1}z$, the [greatest normal kernel result (U3)-(U5)](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement)
applies to every abstract normal kernel $L\triangleleft P$, including those of infinite index.
The action is faithful exactly when $L\cap A=1$, equivalently $L\subseteq L_*=\ker f$.
Each such faithful quotient admits a unique source-commuting heap surjection onto $W$.
In the finite case its size is $24[L_*:L]$, equal to 24 exactly for $L=L_*$.
The [exact extensions](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries) of the signed relations of $M$
and the odd-denominator unit subgroup $R=G\cap\mathbb Z_{(2)}^4$ have minima of 192 and six states, respectively.
The 36-class operator projection and the signed operator group of order 288 count operators.
The angular proof uses no normal-kernel theorem.

This is a manual written argument. The projective angle and discrete equality are mathematical choices here.
No identification of (5) with a single Hopf-axis angle, clock reading or instrument error is assumed.
A native letter already cubes to the identity, so retaining (4) does not recover word history.
Sign resolution, ordered sewing over the reals and physical acquisition each have separate conditions.
Heap laws and other Omega axioms apply under their respective hypotheses, and physical interpretations require additional `MODEL` premises.
The proved classical RH and Dirichlet GRH retain their respective arithmetic and axiom scopes. Neither enters the angular argument.
